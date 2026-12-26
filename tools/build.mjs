// Assembles the static site in site/: pages, tests, libraries and the list of tests.
import { cp, readdir, readFile, rm, writeFile } from "node:fs/promises";

const copy = (from, to) => cp(from, to, { recursive: true });
await rm("site", { recursive: true, force: true });
await copy("web", "site");
await copy("tests", "site/tests");
await copy("node_modules/katex/dist", "site/vendor/katex");
await copy("node_modules/mathjax", "site/vendor/mathjax");
await copy("node_modules/@mathjax/mathjax-newcm-font", "site/vendor/mathjax-newcm-font");

// The licence texts travel with the libraries. These two packages do not ship theirs where we copy from.
await copy("node_modules/katex/LICENSE", "site/vendor/katex/LICENSE");
await copy("node_modules/mathjax/LICENSE", "site/vendor/mathjax-newcm-font/LICENSE");

// A test is any page with a match link, so adding a test is adding files.
const tests = [];
for (const path of (await readdir("tests", { recursive: true })).sort()) {
  if (!path.endsWith(".html")) continue;
  const html = await readFile(`tests/${path}`, "utf8");
  const link = (rel) => html.match(new RegExp(`<link rel="${rel}" href="([^"]*)"`))?.[1];
  const meta = (name) => html.match(new RegExp(`<meta name="${name}" content="([^"]*)"`))?.[1] ?? "";
  if (!link("match")) continue;
  const beside = (file) => file && `${path.slice(0, path.lastIndexOf("/") + 1)}${file}`;
  tests.push({
    id: path.replace(/\.html$/, ""),
    title: html.match(/<title>(.*)<\/title>/)[1],
    assert: meta("assert"),
    criterion: meta("criterion"),
    help: link("help"),
    styles: meta("styles").split(" ").filter(Boolean),
    countries: meta("countries").split(" ").filter(Boolean),
    review: meta("review"),
    // Empty means every renderer.
    renderers: meta("renderers").split(" ").filter(Boolean),
    note: meta("note"),
    noteAr: meta("note-ar"),
    measure: meta("measure"),
    maxPixels: Number(meta("fuzzy").match(/totalPixels=(\d+)/)?.[1] ?? 0),
    test: path,
    match: beside(link("match")),
    mismatch: beside(link("mismatch")),
  });
}
await writeFile("site/tests.json", JSON.stringify(tests, null, 1));
