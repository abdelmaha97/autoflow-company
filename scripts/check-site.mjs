// Site checks (npm test): shared-CSS hash drift, stylesheet load order,
// no pre-unification drift blues, Rent stays unannounced on public pages,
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

if (failures) { console.error(`check-site: ${failures} failure(s)`); process.exit(1); }
console.log("check-site: all checks passed");
