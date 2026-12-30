// Site checks (npm test): shared-CSS hash drift, stylesheet load order,
// no pre-unification drift blues, no local copies/overrides of central
// @autoflow/* classes, Rent stays unannounced on public pages,
// the six public systems stay present, and no broken internal links/anchors.
// Rent is the internal seventh system: systems/rent.html exists on disk but
// must not be linked or listed from index.html or the six public landings.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p), "utf8");
let failures = 0;
const fail = (msg) => { failures++; console.error("FAIL", msg); };
const ok = (msg) => console.log("ok  ", msg);

// 1. Hash-drift: assets/shared/*.css must equal the vendored folders.
execFileSync(process.execPath, [join(root, "scripts", "sync-shared.mjs"), "--check"], {
  stdio: "inherit",
});

// 2. Canonical USA tokens are the ones being served.
const tokens = read("assets/shared/tokens.css");
for (const v of ["--af-navy: #0a2a6b", "--af-brand: #1d4ed8", "--af-brand-2: #2563eb",
  '"IBM Plex Sans Arabic"', "--navy: var(--af-navy)", "--brand: var(--af-brand)"])
  if (!tokens.includes(v)) fail(`tokens.css missing ${v}`);
ok("canonical tokens present (navy #0a2a6b, brand #1d4ed8, IBM Plex)");

// 3. Load order on every page: tokens.css, then ui.css, then page CSS.
const PUBLIC = ["usa", "showroom", "edu", "car-service", "legal", "cont"];
const pages = ["index.html", ...PUBLIC.map((s) => `systems/${s}.html`), "systems/rent.html"];
for (const page of pages) {
  const html = read(page);
  const t = html.indexOf("/assets/shared/tokens.css");
  const u = html.indexOf("/assets/shared/ui.css");
  const own = page === "index.html" ? html.indexOf("<style>") : html.indexOf("/assets/landing.css");
  if (!(t >= 0 && u > t && own > u)) fail(`${page}: expected tokens.css < ui.css < page CSS`);
}
ok(`load order tokens < ui < page CSS on ${pages.length} pages`);

// 4. No pre-unification drift blues outside the generated shared CSS.
const DRIFT = /#002760|#007bf7|#001748|#38b6ff|#005fd0|#0046a8|#0069d6|#003a8c|#00409c|rgba\(0,\s*123,\s*247|rgba\(56,\s*182,\s*255|rgba\(0,\s*39,\s*96/i;
for (const f of [...pages, "assets/landing.css", "tools/build-landings.py"])
  if (DRIFT.test(read(f))) fail(`drift blue in ${f}`);
ok("no drift blues in pages / landing.css / landing generator");

// 5. Rent unannounced: no Rent link, card, option or copy on public pages,
//    and the six public systems are all still listed on the homepage.
const RENT = /autoflow-rent|\/systems\/rent|data-system="rent"|AutoFlow Rent|product-rent|optRent|pRent|data-console="rent"/;
for (const page of ["index.html", ...PUBLIC.map((s) => `systems/${s}.html`)])
  if (RENT.test(read(page))) fail(`Rent exposed on public page ${page}`);
if (!existsSync(join(root, "systems/rent.html"))) fail("systems/rent.html missing (must stay, unlinked)");
const index = read("index.html");
for (const slug of PUBLIC)
  if (!index.includes(`id="product-${slug === "car-service" ? "carservice" : slug}"`))
    fail(`homepage missing product card ${slug}`);
if (/سبعة|السبعة|seven/i.test(index)) fail("homepage still claims seven public products");
ok("Rent unlinked from public pages; six public systems present");

// 6. Internal links and anchors resolve.
let links = 0;
for (const page of pages) {
  const html = read(page);
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  for (const m of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const url = m[1];
    if (/^(https?:|mailto:|tel:|data:)/.test(url)) continue;
    links++;
    if (url.startsWith("#")) {
      if (url.length > 1 && !ids.has(url.slice(1))) fail(`${page}: broken anchor ${url}`);
    } else if (url === "/") {
      /* homepage */
    } else if (url.startsWith("/systems/")) {
      if (!existsSync(join(root, "systems", url.slice(9) + ".html")))
        fail(`${page}: broken system link ${url}`);
    } else if (url.startsWith("/assets/")) {
      if (!existsSync(join(root, url.slice(1)))) fail(`${page}: broken asset ${url}`);
    } else {
      fail(`${page}: unexpected internal link ${url}`);
    }
  }
}
ok(`${links} internal links/anchors resolve`);


// 7. No local copies/overrides of central @autoflow/*: page CSS (index
// <style> + landing.css) must not select .af-* classes, define token
// aliases, or redefine header/hero/footer/button/field classes; markup
// must not use the pre-unification class tokens. Content classes remain.
const OLD_TOKENS = new Set(("lp-top lp-wrap lp-top-in lp-logo lp-links lp-btn lp-btn-primary " +
  "lp-top-actions btn btn-primary btn-light btn-outline btn-ghost btn-sm hero hero-in hero-sub " +
  "hero-ctas hero-points hero-kicker footer-in footer-top footer-col footer-brand footer-brand-name " +
  "footer-links footer-ai footer-bottom footer-contact footer-note site-header site-footer header-in " +
  "header-nav header-tools header-cta tool-btn lang-btn field wrap brand brand-mark brand-name " +
  "brand-sub logo-light logo-dark icon-circle cta-row").split(" "));
const localCss = (index.match(/<style>([\s\S]*?)<\/style>/)?.[1] ?? "") + "\n" + read("assets/landing.css");
const cssNoComments = localCss.replace(/\/\*[\s\S]*?\*\//g, "");
// Every class central ui.css/tokens.css defines (.af-* plus legacy USA names
// like .icon-badge/.lang-pill/.theme-btn/.btn-ink) is central-only: local CSS
// may use the classes in markup but must never select/redefine them.
const centralCss = read("assets/shared/ui.css") + "\n" + read("assets/shared/tokens.css");
const centralClasses = new Set();
for (const chunk of centralCss.replace(/\/\*[\s\S]*?\*\//g, "").split("}")) {
  const selector = chunk.split("{")[0];
  if (selector.includes(";")) continue; // declaration fragment, not a selector
  for (const c of selector.matchAll(/\.([A-Za-z][\w-]*)/g)) centralClasses.add(c[1]);
}
for (const m of cssNoComments.matchAll(/^\s*([^{@]+)\{/gm)) {
  if (m[1].includes(".af-")) fail(`local CSS overrides central class: ${m[1].trim()}`);
  for (const c of m[1].matchAll(/\.([\w-]+)/g))
    if (centralClasses.has(c[1])) fail(`local CSS selects central class .${c[1]}: ${m[1].trim()}`);
  for (const c of m[1].matchAll(/\.([\w-]+)/g))
    if (OLD_TOKENS.has(c[1])) fail(`local CSS redefines unified class .${c[1]}`);
}
if (/^\s*(?::root|--(?:blue|sky|deep|surface|header-bg|glass|shadow|radius|color-)[\w-]*\s*:)/m.test(cssNoComments))
  fail("local CSS defines token aliases (unified properties live centrally only)");
for (const page of [...pages, "tools/build-landings.py"])
  for (const m of read(page).matchAll(/class="([^"]+)"/g))
    for (const tok of m[1].split(/\s+/))
      if (OLD_TOKENS.has(tok)) fail(`${page}: pre-unification class token "${tok}"`);
ok("no local @autoflow/* copies, aliases or overrides; central classes only");

// 8. Unified chrome (0.2.3): central logo assets only (no embedded logo
//    copies), LangPill EN | عربي on every page (never English/العربية/AR
//    toggle labels), theme button, dynamic footer year + developed-by.
for (const page of pages) {
  const html = read(page);
  if (!html.includes('class="lang-pill"') || !html.includes('data-lang="ar"') || !html.includes(">عربي</button>"))
    fail(`${page}: central LangPill (EN | عربي) missing`);
  if (/id="langBtn"|>English<\/button>|>العربية<\/button>/.test(html))
    fail(`${page}: old single-button language toggle remains`);
  if (!html.includes("theme-btn")) fail(`${page}: central theme button missing`);
  if (!html.includes("data-year")) fail(`${page}: dynamic footer year missing`);
  if (/class="af-logo[^"]*" src="data:/.test(html)) fail(`${page}: embedded local logo copy remains`);
  if (!html.includes("/assets/shared/logo-full-on-light.webp") ||
      !html.includes("/assets/shared/logo-full-on-dark.webp"))
    fail(`${page}: central light/dark logo assets missing`);
  if (html.includes("af-brand-mark")) fail(`${page}: local text brand-mark logo remains`);
}
ok("unified chrome: central logo assets, EN | عربي pill, theme button, dynamic year");

if (failures) { console.error(`check-site: ${failures} failure(s)`); process.exit(1); }
console.log("check-site: all checks passed");
