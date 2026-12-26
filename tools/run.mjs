// Runs every test in each browser with each renderer and saves the results in site/results/.
// A failing test is a result. The process fails only when the run itself cannot be trusted.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import pixelmatch from "pixelmatch";
import playwright from "playwright";
import { PNG } from "pngjs";
import "./build.mjs";

const ORIGIN = "http://tests.invalid/";
const RENDERERS = ["mathml", "katex", "mathjax"];
const BROWSERS = process.argv.length > 2 ? process.argv.slice(2) : ["chromium", "firefox", "webkit"];
const json = async (path) => JSON.parse(await readFile(path, "utf8"));
const tests = await json("site/tests.json");
const results = {
  date: new Date().toISOString(),
  platform: process.platform,
  browsers: {},
  renderers: {
    mathml: "browser's own",
    katex: (await json("node_modules/katex/package.json")).version,
    mathjax: (await json("node_modules/mathjax/package.json")).version,
  },
  tests,
  results: Object.fromEntries(tests.map((test) => [test.id, {}])),
};
await mkdir("site/results/img", { recursive: true });

async function draw(context, path, renderer) {
  const page = await context.newPage();
  const failures = [];
  page.on("requestfailed", (request) => failures.push(request.url()));
  await page.goto(`${ORIGIN}tests/${path}`);
  await page.addScriptTag({ url: `${ORIGIN}render.js` });
  const problem = await page.evaluate((name) => window.renderWith(name), renderer);
  const png = await page.locator("#box").screenshot();
  if (failures.length) throw new Error(`Requests failed: ${failures.join(", ")}`);
  await page.close();
  return { png, image: PNG.sync.read(png), problem };
}

const differing = (a, b) =>
  pixelmatch(a.image.data, b.image.data, null, a.image.width, a.image.height, { threshold: 0.1 });
const blank = ({ image }) => image.data.every((value) => value === 255);

for (const name of BROWSERS) {
  const browser = await playwright[name].launch();
  results.browsers[name] = browser.version();
  const context = await browser.newContext({ viewport: { width: 400, height: 200 } });
  await context.route(`${ORIGIN}**`, (route) =>
    route.fulfill({ path: `site/${decodeURIComponent(new URL(route.request().url()).pathname.slice(1))}` }),
  );
  for (const renderer of RENDERERS) {
    for (const test of tests) {
      if (test.renderers.length && !test.renderers.includes(renderer)) continue;
      const shot = await draw(context, test.test, renderer);
      const ref = await draw(context, test.match, renderer);
      const notref = test.mismatch && (await draw(context, test.mismatch, renderer));
      const pixels = differing(shot, ref);
      let note = shot.problem || ref.problem;
      if (!note && (blank(shot) || blank(ref))) note = "Nothing was drawn";
      if (!note && pixels > test.maxPixels) note = `${pixels} pixels differ from the reference`;
      if (!note && notref && differing(shot, notref) <= test.maxPixels)
        note = "Looks the same as the page it must differ from";
      const stem = `img/${name}-${renderer}-${test.id.replaceAll("/", "-")}`;
      await writeFile(`site/results/${stem}-test.png`, shot.png);
      await writeFile(`site/results/${stem}-ref.png`, ref.png);
      results.results[test.id][`${name}/${renderer}`] = { pass: !note, note, image: stem };
      console.log(`${note ? "FAIL" : "PASS"} ${name}/${renderer} ${test.id} ${note}`);
    }
  }
  await browser.close();
}

await writeFile("site/results/results.json", JSON.stringify(results, null, 1));
for (const [column, result] of Object.entries(results.results["maths/canary-must-fail"]))
  if (result.pass) throw new Error(`The canary passed in ${column}, so the comparison proves nothing`);
