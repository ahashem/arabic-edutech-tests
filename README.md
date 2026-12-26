# Arabic EdTech tests

<p dir="rtl" lang="ar">اختبارات مفتوحة تبيّن كيف تظهر الدروس العربية، والمكتوبة من اليمين إلى اليسار، على الويب. نبدأ بالرياضيات.</p>

An open test suite for people who build learning tools: how Arabic and right-to-left content renders, in each browser and maths library. It follows the [Web Platform Tests reftest](https://web-platform-tests.org/writing-tests/reftests.html) pattern.

- **Results:** <https://ahashem.github.io/arabic-edutech-tests/>
- **Run in your browser:** <https://ahashem.github.io/arabic-edutech-tests/browser.html>

## Scope

This suite tests whether browsers and maths libraries draw Arabic maths correctly. Each test is a small page that checks one technical fact, next to a reference page that builds the correct result another way. A test passes when the two look the same.

### What we test

- Direction: the order of terms, powers, roots, tables and braces in right-to-left maths.
- Digits: ٠–٩, ۰–۹ and 0–9, with their decimal, thousands and percent signs.
- Letters: joined function names such as جا, separate variables such as س ص, and the special Arabic maths letter shapes.
- Mirrored symbols: roots, brackets, comparison signs, sums and integrals.
- Stretched words: operators such as نهـــا that widen to match what is written under them.
- Arabic text mixed with maths: equations inside Arabic sentences, and Arabic words inside equations.

Every style counts. A test asks whether a tool can draw a style correctly, never which style a country should use. Country names are only labels for filtering.

### What we leave out because it already works

- Simple stacked fractions. They look the same in both directions, and every tool in our first run drew them correctly.
- Basic bidirectional text and letter joining in ordinary HTML paragraphs. Browsers follow the Unicode and CSS rules, which have their own tests.
- Browser behaviour that Web Platform Tests already checks. We link to those tests and run the same case only on libraries.

### What we leave out because it is not about Arabic or right-to-left

- Maths layout that is the same in every language, such as spacing, line thickness and font size.
- Whether an answer, lesson or translation is right.
- Speed, file size and general accessibility.

### What we leave for later

- Code inside Arabic text, screen readers, answer input fields and general Arabic fonts. Each can become its own folder.

How sure we are. Each test names its reference. Where no standard defines the answer, the test is marked “convention” and does not count in the main score.

Not everything listed here has a test yet. So far no test is marked “convention”.

<div dir="rtl" lang="ar">

## بيان النطاق

تختبر هذه المجموعة هل ترسم المتصفحات ومكتبات الرياضيات المعادلات العربية رسمًا صحيحًا. كل اختبار صفحة صغيرة تتحقق من حقيقة تقنية واحدة، وبجانبها صفحة مرجعية تبني الشكل الصحيح بطريقة أخرى. ينجح الاختبار إذا تطابق الشكلان.

### ما نختبره

- الاتجاه: ترتيب الحدود والأسس والجذور والجداول والأقواس الكبيرة في الرياضيات المكتوبة من اليمين إلى اليسار.
- الأرقام: ٠–٩ و۰–۹ و0–9، مع الفاصلة العشرية وفاصلة الآلاف وعلامة النسبة المئوية.
- الحروف: أسماء الدوال المتصلة مثل جا، والمتغيرات المنفصلة مثل س ص، وأشكال الحروف الرياضية العربية الخاصة.
- الرموز المعكوسة: الجذور والأقواس وعلامات المقارنة والمجاميع والتكاملات.
- الكلمات الممدودة: رموز مثل نهـــا تتسع بقدر ما يُكتب تحتها.
- النص العربي مع الرياضيات: معادلات داخل جملة عربية، وكلمات عربية داخل معادلة.

كل أساليب الكتابة مشمولة. يسأل الاختبار: هل تستطيع الأداة رسم هذا الأسلوب رسمًا صحيحًا؟ ولا يسأل أي أسلوب ينبغي أن يستعمله بلد ما. أسماء البلدان وسوم للتصفية فقط.

### ما نتركه لأنه يعمل أصلًا

- الكسور البسيطة المكتوبة بسطًا فوق مقام. شكلها واحد في الاتجاهين، ورسمتها كل الأدوات رسمًا صحيحًا في تجربتنا الأولى.
- ترتيب النص المختلط واتصال الحروف في فقرات HTML العادية. تتبع المتصفحات فيهما قواعد يونيكود وCSS، ولهذه القواعد اختباراتها.
- ما تختبره Web Platform Tests في المتصفحات. نضع رابطًا إلى اختبارها، ونطبّق الحالة نفسها على المكتبات فقط.

### ما نتركه لأنه لا يخص العربية ولا الكتابة من اليمين

- تنسيق الرياضيات المشترك بين كل اللغات، مثل المسافات وسُمك الخطوط وحجم الخط.
- صحة الإجابة أو الدرس أو الترجمة.
- السرعة وحجم الملفات وسهولة الوصول عمومًا.

### ما نؤجله

- الشيفرة داخل النص العربي، وقارئات الشاشة، وحقول إدخال الإجابة، والخطوط العربية عمومًا. يمكن أن يصبح كل منها مجلدًا مستقلًا.

درجة التأكد. يذكر كل اختبار مرجعه. وإذا لم تحدد أي مواصفة الشكل الصحيح، وسمنا الاختبار بكلمة «عُرف» ولم نحسبه في النتيجة الرئيسية.

لا يوجد بعد اختبار لكل ما ورد هنا. ولا يوجد حتى الآن اختبار موسوم بكلمة «عُرف».

</div>

## Run it

With Docker (nothing else to install). This uses the same Ubuntu release and browser versions as CI:

```sh
docker compose up --build
```

Or with Node 22, with your system's libraries and fonts, so results can differ from the published ones:

```sh
npm ci
npx playwright install --with-deps chromium firefox webkit
npm start
```

Both run every test, then serve the [scoreboard](http://localhost:8000/) and the [your browser page](http://localhost:8000/browser.html) until you press Ctrl+C. The first run downloads the browsers.

- To open only the "your browser" page, without downloading browsers or running tests: `npm ci && npm run preview`. The scoreboard stays empty.
- To run the tests without serving them: `npm test`, or `node tools/run.mjs chromium` for one browser.
- Docker copies the files when it builds, so run the command again after you edit a test.
- If port 8000 is busy, run `PORT=8001 npm start`. With Docker, change the first `8000` in `compose.yaml` to `8001`. Then open port 8001.

A failing test is a result, not a broken build. `npm test` fails only when the run cannot be trusted: a file or font does not load, or the canary passes.

## Add a test

Add files to `tests/maths/`: `name.html`, `name-ref.html` and, where possible, `name-notref.html`. No other file changes.

- `<link rel="match">` names the reference, which shows the correct result built another way. `<link rel="mismatch">` names a page the test must not look like, so that two pages that are wrong in the same way do not pass.
- Each page has one `<math>` in `<div id="box">`. Its `data-tex` attribute is what KaTeX and MathJax draw. For them, `<math>` becomes a `<span>` with the same `dir`.
- `<link rel="help">` is the reference for the behaviour. The `criterion`, `styles` and `countries` metadata label the test.
- `<meta name="review" content="eye">` marks a test where the shape of a glyph matters, which the "your browser" page cannot measure.
- `<meta name="renderers" content="katex mathjax">` limits which of `mathml`, `katex` and `mathjax` run. Without it, all three do. Say why in the note.
- A reference may use `<div id="box" class="pieces">` to place characters in the order written, or `class="flip"` to mirror a left-to-right drawing.
- `<meta name="note">` is shown with the results, for what a reader needs to judge a fail. `<meta name="note-ar">` adds a line in Arabic under it. `<meta name="measure" content="characters">` makes the "your browser" page compare character positions without the `<math>` box. `<meta name="fuzzy" content="maxDifference=255;totalPixels=40">` allows a few anti-aliasing pixels. Only `totalPixels` is read, after ignoring very faint differences.

The native MathML pages need no script, so they can be offered to Web Platform Tests with their support files.

## Limits

- WebKit here is Playwright's build on Linux, not Safari.
- KaTeX and MathJax are run without an Arabic extension.
- The labels for styles and countries are not yet reviewed by a teacher.

## Licence

[MIT](LICENSE) for the code, text and pictures. The bundled fonts and libraries keep their own licences: the fonts in `tests/support/fonts/` are under the SIL Open Font License, included beside them.

<p dir="rtl" lang="ar">الشيفرة والنصوص والصور مرخّصة برخصة MIT. وتبقى الخطوط والمكتبات المرفقة على رخصها الأصلية: خطوط <code>tests/support/fonts/</code> مرخّصة برخصة SIL للخطوط المفتوحة، ونصها مرفق بجانبها.</p>
