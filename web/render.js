// Redraws a test page's maths with a library. The runner and the "your browser" page both use it.
// "mathml" leaves the page as the browser drew it.
window.renderWith = async (renderer) => {
  const site = new URL(".", document.querySelector("script[src$='render.js']").src).href;
  const load = (tag, props) =>
    new Promise((resolve, reject) => {
      const element = Object.assign(document.createElement(tag), props);
      element.onload = resolve;
      element.onerror = () => reject(new Error(`Could not load ${element.src || element.href}`));
      document.head.append(element);
    });
  // A missing font would make different pages look alike, so it stops the run.
  // Loaded before rendering: MathJax measures text while it draws.
  for (const [font, sample] of [["TestArabic", "س"], ["TestMath", "+"]]) {
    const faces = await document.fonts.load(`40px ${font}`, sample);
    if (!faces.length) throw new Error(`Font ${font} did not load`);
  }
  const math = document.querySelector("math");
  const target = document.createElement("span");
  // getAttribute, because MathML elements have no dir property in every browser.
  const direction = math.getAttribute("dir");
  // No dir means the page leaves the direction to the tool, which is itself what some tests check.
  if (direction) target.setAttribute("dir", direction);
  let problem = "";
  if (renderer === "katex") {
    await load("link", { rel: "stylesheet", href: `${site}vendor/katex/katex.min.css` });
    await load("script", { src: `${site}vendor/katex/katex.min.js` });
    // Arabic letters are not in KaTeX's fonts, so name the bundled font as the fallback.
    const style = document.createElement("style");
    style.textContent = ".katex{font-family:KaTeX_Main,TestArabic}.katex .mathnormal{font-family:KaTeX_Math,TestArabic}";
    document.head.append(style);
    try {
      window.katex.render(math.dataset.tex, target, { output: "html", strict: "ignore" });
    } catch (error) {
      problem = error.message;
    }
    math.replaceWith(target);
  } else if (renderer === "mathjax") {
    window.MathJax = {
      loader: { paths: { "mathjax-newcm": `${site}vendor/mathjax-newcm-font` } },
      startup: { typeset: false },
      options: { enableMenu: false },
      svg: { fontCache: "none", unknownFamily: "TestArabic" },
    };
    await load("script", { src: `${site}vendor/mathjax/tex-svg.js` });
    await window.MathJax.startup.promise;
    const output = await window.MathJax.tex2svgPromise(math.dataset.tex, { display: false });
    document.head.append(window.MathJax.svgStylesheet());
    if (output.querySelector("[data-mml-node='merror']")) problem = "MathJax reported an error";
    target.append(output);
    math.replaceWith(target);
  }
  await document.fonts.ready;
  if (target.isConnected && direction && getComputedStyle(target).direction !== direction)
    throw new Error(`The ${direction} direction was not applied`);
  return problem;
};
