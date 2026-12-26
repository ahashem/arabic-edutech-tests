# Arabic EdTech tests

<p dir="rtl" lang="ar">اختبارات مفتوحة تبيّن كيف تظهر الدروس العربية، والمكتوبة من اليمين إلى اليسار، على الويب. نبدأ بالرياضيات.</p>

An open test suite for people who build learning tools: how Arabic and right-to-left content renders, in each browser and maths library. It follows the [Web Platform Tests reftest](https://web-platform-tests.org/writing-tests/reftests.html) pattern.

- **Results:** <https://ahashem.github.io/arabic-edutech-tests/>
- **Run in your browser:** <https://ahashem.github.io/arabic-edutech-tests/browser.html>

## Run it

```sh
npm ci
npx playwright install --with-deps chromium firefox webkit
npm test            # or: node tools/run.mjs chromium
python3 -m http.server -d site 8000
```

A failing test is a result, not a broken build. `npm test` fails only when the run cannot be trusted: a file or font does not load, or the canary passes.

## Add a test

Add files to `tests/maths/`: `name.html`, `name-ref.html` and, where possible, `name-notref.html`. No other file changes.

- `<link rel="match">` names the reference, which shows the correct result built another way. `<link rel="mismatch">` names a page the test must not look like, so that two pages that are wrong in the same way do not pass.
- Each page has one `<math>` in `<div id="box">`. Its `data-tex` attribute is what KaTeX and MathJax draw. For them, `<math>` becomes a `<span>` with the same `dir`.
- `<link rel="help">` is the reference for the behaviour. The `criterion`, `styles` and `countries` metadata label the test.
- `<meta name="review" content="eye">` marks a test where the shape of a glyph matters, which the "your browser" page cannot measure.
- `<meta name="note">` is shown with the results, for what a reader needs to judge a fail. `<meta name="fuzzy" content="maxDifference=255;totalPixels=40">` allows a few anti-aliasing pixels. Only `totalPixels` is read, after ignoring very faint differences.

The native MathML pages need no script, so they can be offered to Web Platform Tests with their support files.

## Limits

- WebKit here is Playwright's build on Linux, not Safari.
- KaTeX and MathJax are run without an Arabic extension.
- The labels for styles and countries are not yet reviewed by a teacher.

## Licence

Not decided yet. The fonts in `tests/support/fonts/` are under the SIL Open Font License, included beside them.
