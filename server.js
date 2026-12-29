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
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

// Only these directories are web-served; everything else 404s.
const STATIC_DIRS = ["assets", "systems"];
const SYSTEM_SLUGS = ["usa", "showroom", "edu", "car-service", "legal", "cont", "rent"];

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
