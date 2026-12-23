/**
 * ui-audit.mjs — real-browser audit of every route at phone and desktop width, in the
 * light and the dark theme.
 *
 *   node scripts/ui-audit.mjs http://localhost:4173/portfolio
 *
 * Fails on: runtime errors, horizontal overflow, touch targets under 40px (phone),
 * and axe-core WCAG 2.x A/AA violations of serious/critical impact. Moderate/minor
 * axe findings are listed as warnings.
 *
 * Then walks the bilingual journey by clicking, and reloads pages with the clock
 * moved past the build: neither fault is visible on a freshly loaded page.
 *
 * Needs a browser, so it is NOT part of `npm test` or the deploy path (keeping those
 * fast). The ui-audit workflow installs the extras with `npm i --no-save`:
 *   puppeteer-core @sparticuz/chromium axe-core
 */
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const base = (process.argv[2] || "http://localhost:4173/portfolio").replace(/\/$/, "");
const require = createRequire(import.meta.url);
const puppeteer = (await import("puppeteer-core")).default;
const chromium = (await import("@sparticuz/chromium")).default;
const axeSource = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");

const ROUTES = [
  "/",
  "/works",
  "/works/web-krishiai-live",
  "/topics",
  "/library",
  "/blog",
  "/expertise",
  "/notes",
  "/notes/plantation-tracker-field-system",
  "/about",
  "/bn",
  "/bn/works",
  "/bn/works/web-krishiai-live",
  "/bn/topics",
  "/bn/expertise",
  "/bn/notes/plantation-tracker-field-system",
  "/bn/about",
];
const THEMES = ["light", "dark"];
const VIEWPORTS = [
  { name: "phone", width: 390, height: 844, tap: true },
  { name: "desktop", width: 1280, height: 800, tap: false },
];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({
  args: [...chromium.args, "--no-sandbox"],
  executablePath: await chromium.executablePath(),
  headless: "shell",
});

const failures = [];
const warnings = [];
const origin = new URL(base).origin;

for (const [vp, theme] of VIEWPORTS.flatMap((v) => THEMES.map((s) => [v, s]))) {
  const page = await browser.newPage();
  // The theme boot script in index.html follows the system preference.
  await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: theme }]);
  await page.setViewport({ width: vp.width, height: vp.height });
  const errors = [];
  page.on("pageerror", (e) => errors.push(`runtime error: ${e.message}`));
  // Only first-party failures count: a blocked third-party host is the environment, not the site.
  page.on(
    "requestfailed",
    (r) => r.url().startsWith(origin) && errors.push(`failed request: ${r.url()}`),
  );
  page.on(
    "response",
    (r) =>
      r.url().startsWith(origin) && r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`),
  );

  for (const route of ROUTES) {
    errors.length = 0;
    const where = `${vp.name} ${theme} ${route}`;
    // Trailing slash: vite preview SPA-falls back to the home shell for
    // extension-less URLs, but production (GitHub Pages) serves the prerendered
    // directory file at exactly this URL form. The bare root keeps its slash.
    await page.goto(`${base}${route === "/" ? "/" : `${route}/`}`, {
      waitUntil: "load",
      timeout: 60_000,
    });
    await wait(1200);
    for (const e of errors) failures.push(`${where}: ${e}`);
    const isDark = await page.evaluate(() => document.documentElement.classList.contains("dark"));
    if (isDark !== (theme === "dark")) failures.push(`${where}: the ${theme} theme did not apply`);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    if (overflow > 0) failures.push(`${where}: page scrolls sideways by ${overflow}px`);

    if (vp.tap) {
      const small = await page.evaluate(() =>
        [...document.querySelectorAll("a,button,select,input,textarea")]
          .filter((e) => {
            const r = e.getBoundingClientRect();
            return e.offsetParent !== null && r.width > 0 && !e.classList.contains("u-skip-link");
          })
          .map((e) => {
            // A link stretched over its card by an absolute ::after is as big as the card.
            const stretched = getComputedStyle(e, "::after").position === "absolute";
            const r = (stretched ? e.offsetParent : e).getBoundingClientRect();
            return {
              t: (
                e.innerText ||
                e.getAttribute("aria-label") ||
                e.getAttribute("href") ||
                e.tagName
              )
                .trim()
                .slice(0, 24),
              w: Math.round(r.width),
              h: Math.round(r.height),
            };
          })
          .filter((x) => x.h < 40 || x.w < 40),
      );
      for (const s of small) failures.push(`${where}: touch target "${s.t}" is ${s.w}x${s.h}px`);
    }

    await page.evaluate(axeSource);
    const result = await page.evaluate(() =>
      // eslint-disable-next-line no-undef
      axe.run(document, {
        runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
      }),
    );
    for (const v of result.violations) {
      const line = `${where}: [${v.impact}] ${v.id} — ${v.help} (${v.nodes.length}× e.g. ${v.nodes[0].target.join(" ")})`;
      (v.impact === "serious" || v.impact === "critical" ? failures : warnings).push(line);
    }
    console.log(`${where.padEnd(58)} ok`);
  }
  await page.close();
}

// ── Bilingual journey ────────────────────────────────────────────────────────
const basePath = new URL(base).pathname.replace(/\/$/, "");
{
  const context = await browser.createBrowserContext();
  const page = await context.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  const settle = () => wait(1000);
  const open = async (path, referer) => {
    await page.goto(base + path, { waitUntil: "load", timeout: 60_000, referer });
    await settle();
  };
  const click = async (selector) => {
    await page.$eval(selector, (el) => el.click());
    await settle();
  };
  // The switcher loads a new document, and how long that takes varies: wait for
  // it, not for a fixed delay. A switcher that goes nowhere still "navigates".
  const switchLang = async () => {
    await Promise.all([
      page.waitForNavigation({ waitUntil: "load", timeout: 60_000 }),
      page.$eval("header a[hreflang]", (el) => el.click()),
    ]);
    await settle();
  };
  const expectAt = async (step, path, lang) => {
    // A redirect may still be landing; give it time before judging.
    await page
      .waitForFunction((p) => window.location.pathname === p, { timeout: 10_000 }, basePath + path)
      .catch(() => {});
    const got = await page.evaluate(() => ({
      path: window.location.pathname,
      lang: document.documentElement.lang,
    }));
    const ok = got.path === basePath + path && got.lang === lang;
    if (!ok)
      failures.push(
        `language: ${step} — at ${got.path} [${got.lang}], expected ${basePath + path} [${lang}]`,
      );
    console.log(`language ${step.padEnd(42)} ${ok ? "ok" : "FAILED"}`);
  };

  await open("/bn/");
  await click('header nav a[href$="/works"]');
  await expectAt("menu link stays in Bangla", "/bn/works", "bn");
  if (!(await page.$('header nav a[aria-current="page"]')))
    failures.push("language: the current page is not marked in the Bangla menu");
  // Pages load on demand: the new one must still open at its top, with its heading focused.
  const arrival = await page.evaluate(() => ({
    top: window.scrollY === 0,
    focused: document.activeElement === document.querySelector("main h1"),
  }));
  if (!arrival.top || !arrival.focused)
    failures.push(
      `navigation: page opened at top=${arrival.top}, heading focused=${arrival.focused}`,
    );
  await click('main a[href*="/works/"]');
  const detail = await page.evaluate(() => window.location.pathname);
  if (!detail.startsWith(`${basePath}/bn/works/`))
    failures.push(`language: a project card on the Bangla page opened ${detail}`);

  await open("/bn/");
  await switchLang();
  await expectAt("EN switcher opens English", "/", "en");
  await switchLang();
  await expectAt("বাংলা switcher opens Bangla", "/bn/", "bn");
  await open("/about/");
  await expectAt("choice is remembered on a new visit", "/bn/about/", "bn");
  // GitHub Pages serves 404.html for unknown addresses; it replays the path in the app.
  await open("/404.html");
  await expectAt("an unknown address stays in Bangla", "/bn/404.html", "bn");
  if (!(await page.$eval("main", (el) => el.innerText.includes("এই পাতাটি নেই"))))
    failures.push("language: an unknown address does not show the Bangla not-found page");
  await open("/about/", `${base}/bn/`);
  await expectAt("links inside the site are not redirected", "/about/", "en");
  await open("/bn/");
  await switchLang();
  await open("/about/");
  await expectAt("choosing English is remembered too", "/about/", "en");
  await context.close();
}

// ── Pages viewed long after the build ────────────────────────────────────────
// Anything measured from the visitor's clock disagrees with the prerendered
// HTML, and React throws a hydration error (#418).
for (const days of [1, 400]) {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.evaluateOnNewDocument((ahead) => {
    const RealDate = Date;
    window.Date = class extends RealDate {
      constructor(...args) {
        super(...(args.length ? args : [RealDate.now() + ahead]));
      }
      static now() {
        return RealDate.now() + ahead;
      }
    };
  }, days * 86_400_000);
  for (const route of ["/", "/works/", "/works/web-krishiai-live/", "/about/", "/bn/works/"]) {
    errors.length = 0;
    await page.goto(base + route, { waitUntil: "load", timeout: 60_000 });
    await wait(1000);
    for (const e of errors) failures.push(`${route} viewed ${days}d after the build: ${e}`);
  }
  console.log(`checked pages viewed ${days}d after the build`);
  await page.close();
}
await browser.close();

const uniq = (a) => [...new Set(a)];
if (warnings.length)
  console.log(`\n⚠ ${uniq(warnings).length} warning(s):\n  ` + uniq(warnings).join("\n  "));
if (failures.length) {
  console.error(`\n✖ ${uniq(failures).length} failure(s):\n  ` + uniq(failures).join("\n  "));
  process.exit(1);
}
console.log("\n✔ UI audit passed");
