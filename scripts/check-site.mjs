// Site checks (npm test): central CSS served from vendor (no local copies), stylesheet load order,
// no pre-unification drift blues, no local copies/overrides of central
// @autoflow/* classes, Rent stays unannounced on public pages,
// the six public systems stay present, and no broken internal links/anchors.
// Rent is the internal seventh system: systems/rent.html exists on disk but
// must not be linked or listed from index.html or the six public landings.
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p), "utf8");
let failures = 0;
const fail = (msg) => { failures++; console.error("FAIL", msg); };
const ok = (msg) => console.log("ok  ", msg);

// 1. No local copies of central CSS/logos: server.js serves
// /assets/shared/{tokens,ui,fonts}.css + logo-*.webp straight from
// vendor/autoflow-*/ (+ @fontsource); assets/shared/ must not exist.
if (existsSync(join(root, "assets", "shared"))) fail("assets/shared/ local central copies are back — server.js serves vendor directly");
else ok("no assets/shared/ copies; central CSS/logos served from vendor");
for (const pkg of ["design-tokens", "ui"]) {
  const v = JSON.parse(read(`vendor/autoflow-${pkg}/package.json`)).version;
  if (v !== "0.2.5") fail(`@autoflow/${pkg} vendor version ${v} != 0.2.5`);
}
ok("vendor @autoflow/design-tokens + ui at 0.2.5");

// 2. Canonical USA tokens are the ones being served.
const tokens = read("vendor/autoflow-design-tokens/tokens.css");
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
  const own = page === "index.html" ? html.indexOf("/assets/home.css") : html.indexOf("/assets/landing.css");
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
    } else if (url.startsWith("/assets/shared/")) {
      // served by server.js from vendor/@fontsource, not from disk
      if (!/^\/assets\/shared\/(tokens|ui|fonts)\.css$|^\/assets\/shared\/logo-(full|mark)-on-(light|dark)\.webp$/.test(url))
        fail(`${page}: unknown shared route ${url}`);
    } else if (url.startsWith("/assets/")) {
      if (!existsSync(join(root, url.slice(1)))) fail(`${page}: broken asset ${url}`);
    } else {
      fail(`${page}: unexpected internal link ${url}`);
    }
  }
}
ok(`${links} internal links/anchors resolve`);


// 7. No local copies/overrides of central @autoflow/*: page CSS (home.css + landing.css) must not select .af-* classes, define token
// aliases, or redefine header/hero/footer/button/field classes; markup
// must not use the pre-unification class tokens. Content classes remain.
const OLD_TOKENS = new Set(("lp-top lp-wrap lp-top-in lp-logo lp-links lp-btn lp-btn-primary " +
  "lp-top-actions btn btn-primary btn-light btn-outline btn-ghost btn-sm hero hero-in hero-sub " +
  "hero-ctas hero-points hero-kicker footer-in footer-top footer-col footer-brand footer-brand-name " +
  "footer-links footer-ai footer-bottom footer-contact footer-note site-header site-footer header-in " +
  "header-nav header-tools header-cta tool-btn lang-btn field wrap brand brand-mark brand-name " +
  "brand-sub logo-light logo-dark icon-circle cta-row").split(" "));
const localCss = read("assets/home.css") + "\n" + read("assets/landing.css");
const cssNoComments = localCss.replace(/\/\*[\s\S]*?\*\//g, "");
// Every class central ui.css/tokens.css defines (.af-* plus legacy USA names
// like .icon-badge/.lang-pill/.theme-btn/.btn-ink) is central-only: local CSS
// may use the classes in markup but must never select/redefine them.
const centralCss = read("vendor/autoflow-ui/ui.css") + "\n" + read("vendor/autoflow-design-tokens/tokens.css");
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

// 8. Unified chrome (0.2.5): central logo assets only (no embedded logo
//    copies), LangPill EN | عربي on every page (never English/العربية/AR
//    toggle labels), theme button, dynamic footer year + developed-by.
for (const page of pages) {
  const html = read(page);
  if (!html.includes('class="lang-pill"') || !html.includes('data-af-lang="ar"') || !html.includes(">عربي</button>"))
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
  // ONE logo img only (Mohamed 2026-12-30: the light+dark+mark img set
  // rendered repeated and pushed the menu off the edge). Central BrandLogo
  // classes/artwork on a single img; JS swaps src (light/dark, full/mark
  // <400px) from its data-logo-* attrs. No af-v-lt/af-v-dk pair imgs.
  // Menu button is the LAST header child (inline-end edge in RTL and LTR),
  // outside the actions cluster. No hard-coded footer year.
  const logoAnchor = html.match(/<a class="af-site-logo"[^>]*>([\s\S]*?)<\/a>/)?.[1] ?? "";
  if ((logoAnchor.match(/<img/g) ?? []).length !== 1)
    fail(`${page}: header logo is not exactly one img`);
  if (/af-v-(lt|dk)/.test(html)) fail(`${page}: paired light/dark logo imgs remain`);
  for (const attr of ["data-logo-light", "data-logo-dark", "data-logo-mark-light", "data-logo-mark-dark"])
    if (!logoAnchor.includes(attr)) fail(`${page}: single logo missing ${attr} artwork`);
  const header = html.slice(html.indexOf("<header"), html.indexOf("</header>"));
  if (!(header.indexOf('class="af-menu-btn"') > header.indexOf("af-site-top-actions") &&
        header.lastIndexOf("</button>") === header.indexOf("</button>", header.indexOf('class="af-menu-btn"'))))
    fail(`${page}: .af-menu-btn is not the last header element (inline-end edge)`);
  if (/<span data-year>\d{4}<\/span>/.test(html)) fail(`${page}: hard-coded footer year remains`);
}
ok("unified chrome: central logo assets, EN | عربي pill, theme button, dynamic year");


// 9. Literal central chrome, no local alternative components: header nav
//    is plain links only (central SiteHeader), no header CTA (it overflowed
//    phone + EN desktop), hamburger opens the central drawer shell on
//    every page, exact LOCALE_BOOT_SCRIPT, and no unlayered global element
//    selectors in local CSS (they beat central @layer components and broke
//    logo full/mark switching).
const BOOT = "LOCALE_BOOT_SCRIPT (exact)";
for (const page of pages) {
  const html = read(page);
  if (!html.includes(BOOT)) fail(`${page}: exact central LOCALE_BOOT_SCRIPT missing`);
  for (const cls of ["af-drawer-backdrop", "af-drawer af-drawer-end", "af-modal-head", "af-drawer-body", "menu-nav"])
    if (!html.includes(cls)) fail(`${page}: central drawer ${cls} missing`);
  for (const dead of ["productsDrop", "drop-menu", "landing-menu", "drawer-overlay", 'class="drawer"'])
    if (html.includes(dead)) fail(`${page}: local alternative component remains: ${dead}`);
  const header = html.slice(html.indexOf("<header"), html.indexOf("</header>"));
  if (header.includes("af-lp-btn")) fail(`${page}: header CTA remains (overflows phone/EN)`);
  const nav = header.slice(header.indexOf("af-site-links"), header.indexOf("</nav>"));
  if (/<(div|button)[ >]/.test(nav)) fail(`${page}: header nav is not plain central links`);
  if (!header.includes('data-af-lang="en"') || !header.includes('data-af-lang="ar"'))
    fail(`${page}: central langPillHTML data-af-lang wiring missing`);
}
for (const f of ["assets/home.css", "assets/landing.css", "assets/home.js", "assets/landing.js", "tools/build-landings.py"])
  for (const dead of ["productsDrop", "drop-menu", "landing-menu", "drawer-overlay"])
    if (read(f).includes(dead)) fail(`${f}: local alternative component remains: ${dead}`);
for (const f of ["assets/home.css", "assets/landing.css"]) {
  const css = read(f).replace(/\/\*[\s\S]*?\*\//g, "");
  // strip @layer base { ... } blocks (brace-matched), then no bare
  // element/universal selector may remain outside a layer.
  let rest = "", i = 0;
  while (i < css.length) {
    const at = css.indexOf("@layer base", i);
    if (at < 0) { rest += css.slice(i); break; }
    rest += css.slice(i, at);
    let depth = 0, j = css.indexOf("{", at);
    for (; j < css.length; j++) {
      if (css[j] === "{") depth++;
      else if (css[j] === "}" && --depth === 0) { j++; break; }
    }
    i = j;
  }
  for (const m of rest.matchAll(/(^|[}\n])\s*(\*|img|svg|button|a|body|:focus-visible)(?=[\s{,:.\[])\s*([^{]*)\{/g))
    if (!m[3].includes(".")) fail(`${f}: unlayered global selector "${m[2]}" overrides central @layer components`);
}
ok("literal central chrome: plain-link header, central drawer, exact boot, layered globals");

// 10. Visual-defect regressions (2026-12-30): central .af-ico carries no
//     size — the icon contract is width/height attributes (as the landing
//     generator's icon() emits). Hand-written homepage SVGs without them
//     rendered at the 300x150 default (huge hero checks / CTA arrow, CTA
//     text wrapping at 500px). Every inline SVG except the locally-sized
//     .flow-art backdrop must carry explicit width+height. Directional
//     .flip arrows (drawn left = RTL forward) must flip in LTR via the
//     local content rule. The hamburger is central .af-menu-btn: hidden by
//     default, shown only <=959px (or 960-1099px heavy headers) — never
//     beside the full nav on desktop; local CSS must not select it
//     (section 7) and the central rules must stay as synced. Landing
//     WhatsApp CTA is the outline variant (ghost white-on-tint read as a
//     plain link), and no tanween in hero h1 (clipped at central 1.15
//     line-height). Footer year is filled by JS on every page.
for (const page of pages) {
  const html = read(page);
  for (const m of html.matchAll(/<svg([^>]*)>/g)) {
    if (m[1].includes("flow-art")) continue;
    if (!/(?<!-)\bwidth="\d+"/.test(m[1]) || !/(?<!-)\bheight="\d+"/.test(m[1]))
      fail(`${page}: inline SVG without width/height (renders huge): <svg${m[1].slice(0, 80)}...>`);
  }
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? "";
  if (/[ً-ٍ]/.test(h1)) fail(`${page}: tanween in hero h1 (clipped)`);
  const js = page === "index.html" ? read("assets/home.js") : read("assets/landing.js");
  if (!js.includes("[data-year]") || !js.includes("getFullYear"))
    fail(`${page}: footer year not filled by JS`);
  if (!js.includes("syncLogos") || !html.includes("One-logo artwork before first paint"))
    fail(`${page}: single-logo artwork sync missing`);
}
if (!read("index.html").includes('class="af-ico flip" width="18"'))
  fail("hero CTA arrow is not a sized central .af-ico");
if (!/html\[dir="ltr"\] \.flip\{transform:scaleX\(-1\)\}/.test(read("assets/home.css")))
  fail("local .flip LTR rule missing (arrows point left in English)");
const ui = read("vendor/autoflow-ui/ui.css");
if (!/\.af-menu-btn\{display:none/.test(ui) ||
    !/@media \(max-width:959px\)\{\.af-menu-btn\{display:inline-flex\}\}/.test(ui))
  fail("central .af-menu-btn desktop-hidden rules changed — re-audit hamburger");
for (const page of [...PUBLIC.map((s) => `systems/${s}.html`), "systems/rent.html"])
  if (!read(page).includes('class="af-lp-btn af-lp-btn-outline" href="https://wa.me/'))
    fail(`${page}: WhatsApp CTA is not the central outline button`);
ok("visual regressions: sized icons, LTR flip, desktop-hidden hamburger, outline CTA, no h1 tanween, JS footer year");

if (failures) { console.error(`check-site: ${failures} failure(s)`); process.exit(1); }
console.log("check-site: all checks passed");
