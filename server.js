const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const INDEX = fs.readFileSync(path.join(ROOT, "index.html"));

const CONTENT_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
};

// Central @autoflow/* 0.2.5 CSS + self-hosted IBM Plex, served straight from
// the vendored packages / node_modules — there are NO local copies under
// assets/ (the old assets/shared/* generated copies were deleted; update
// vendor/ via the central sync-vendor and these routes follow).
const SHARED_CSS = (() => {
  const routes = {};
  try {
    routes["/assets/shared/tokens.css"] = fs.readFileSync(
      path.join(ROOT, "vendor", "autoflow-design-tokens", "tokens.css"), "utf8");
    // ui.css @imports the tokens for bundler consumers; here tokens.css is a
    // separate <link> loaded before ui.css, and the browser cannot resolve
    // the package specifier — strip that one line from the central source.
    routes["/assets/shared/ui.css"] = fs.readFileSync(
      path.join(ROOT, "vendor", "autoflow-ui", "ui.css"), "utf8")
      .replace(/^@import "@autoflow\/design-tokens\/tokens\.css";\n/m, "");
    // IBM Plex Sans Arabic + IBM Plex Sans 400/500/600/700 (@fontsource,
    // same packages/weights the Next systems import) — no Google Fonts.
    const fontCss = [];
    for (const w of [400, 500, 600, 700]) {
      fontCss.push(fs.readFileSync(path.join(ROOT, "node_modules", "@fontsource",
        "ibm-plex-sans-arabic", `arabic-${w}.css`), "utf8")
        .replaceAll("./files/", "/assets/fonts/ibm-plex-sans-arabic/"));
      fontCss.push(fs.readFileSync(path.join(ROOT, "node_modules", "@fontsource",
        "ibm-plex-sans", `${w}.css`), "utf8")
        .replaceAll("./files/", "/assets/fonts/ibm-plex-sans/"));
    }
    routes["/assets/shared/fonts.css"] = fontCss.join("\n");
  } catch (e) {
    // Missing vendor/node_modules: routes 404, pages still serve.
  }
  return routes;
})();
const FONT_DIRS = {
  "ibm-plex-sans": path.join(ROOT, "node_modules", "@fontsource", "ibm-plex-sans", "files"),
  "ibm-plex-sans-arabic": path.join(ROOT, "node_modules", "@fontsource", "ibm-plex-sans-arabic", "files"),
};

// Central BrandLogo artwork: binary .webp files cannot travel through the
// UTF-8-only GitHub snapshot push, so @autoflow/ui embeds them as base64
// data URIs (vendor/autoflow-ui/dist/brand-logo-data.js). Decode those exact
// bytes and serve them at the /assets/shared/logo-*.webp URLs the pages use.
const LOGO_ROUTES = (() => {
  const routes = {};
  try {
    const src = fs.readFileSync(
      path.join(ROOT, "vendor", "autoflow-ui", "dist", "brand-logo-data.js"),
      "utf8"
    );
    const grab = (re) => {
      const m = src.match(re);
      return m ? Buffer.from(m[1], "base64") : null;
    };
    const fullDark = grab(/LOGO_FULL_SM = "data:image\/webp;base64,([^"]+)"/);
    const markDark = grab(/LOGO_MARK = "data:image\/webp;base64,([^"]+)"/);
    const fullLight = grab(/fullSm: "data:image\/webp;base64,([^"]+)"/);
    const markLight = grab(/\bmark: "data:image\/webp;base64,([^"]+)"/);
    if (fullDark) routes["/assets/shared/logo-full-on-dark.webp"] = fullDark;
    if (fullLight) routes["/assets/shared/logo-full-on-light.webp"] = fullLight;
    if (markDark) routes["/assets/shared/logo-mark-on-dark.webp"] = markDark;
    if (markLight) routes["/assets/shared/logo-mark-on-light.webp"] = markLight;
  } catch (e) {
    // Fall through to static files if the vendored data is unavailable.
  }
  return routes;
})();

// Only these directories are web-served; everything else 404s.
const STATIC_DIRS = ["assets", "systems"];
// Canonical public order (Mohamed 2026-12-30): USA, Showroom, Rent,
// Car Service (Next) — /systems/car-service is the Next landing, the old
// car-service system is cancelled — Legal, Edu, Cont.
const SYSTEM_SLUGS = ["usa", "showroom", "rent", "car-service", "legal", "edu", "cont"];

function send(res, status, type, body, method) {
  res.writeHead(status, {
    "Content-Type": type,
    "Cache-Control": type.startsWith("text/html") ? "no-cache" : "public, max-age=3600",
  });
  res.end(method === "HEAD" ? undefined : body);
}

function serveFile(res, filePath, method) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      send(res, 404, "text/plain; charset=utf-8", "Not found", method);
      return;
    }
    const type = CONTENT_TYPES[path.extname(filePath)] || "application/octet-stream";
    send(res, 200, type, data, method);
  });
}

http
  .createServer((req, res) => {
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    } catch (e) {
      send(res, 400, "text/plain; charset=utf-8", "Bad request", req.method);
      return;
    }

    if (pathname === "/" || pathname === "/index.html") {
      send(res, 200, "text/html; charset=utf-8", INDEX, req.method);
      return;
    }

    if (SHARED_CSS[pathname]) {
      send(res, 200, "text/css; charset=utf-8", SHARED_CSS[pathname], req.method);
      return;
    }

    const fontMatch = pathname.match(/^\/assets\/fonts\/(ibm-plex-sans(?:-arabic)?)\/([\w.-]+\.woff2?)$/);
    if (fontMatch && FONT_DIRS[fontMatch[1]]) {
      serveFile(res, path.join(FONT_DIRS[fontMatch[1]], fontMatch[2]), req.method);
      return;
    }

    if (LOGO_ROUTES[pathname]) {
      send(res, 200, "image/webp", LOGO_ROUTES[pathname], req.method);
      return;
    }

    // Clean landing routes: /systems/<slug> (and .html variant)
    const systemMatch = pathname.match(/^\/systems\/([a-z-]+?)(\.html)?$/);
    if (systemMatch && SYSTEM_SLUGS.includes(systemMatch[1])) {
      serveFile(res, path.join(ROOT, "systems", systemMatch[1] + ".html"), req.method);
      return;
    }

    // Static assets, confined to the allowlisted directories.
    const parts = pathname.split("/").filter(Boolean);
    if (parts.length >= 2 && STATIC_DIRS.includes(parts[0]) && !parts.includes("..")) {
      const filePath = path.join(ROOT, ...parts);
      if (filePath.startsWith(path.join(ROOT, parts[0]) + path.sep)) {
        serveFile(res, filePath, req.method);
        return;
      }
    }

    send(res, 404, "text/plain; charset=utf-8", "Not found", req.method);
  })
  .listen(process.env.PORT || 3000);
