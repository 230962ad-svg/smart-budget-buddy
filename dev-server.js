const http = require("http");
const fs = require("fs");
const path = require("path");

const host = process.env.HOST || "127.0.0.1";
const preferredPort = Number.parseInt(process.env.PORT || "8000", 10);

const rootDir = process.cwd();

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
};

function send(res, statusCode, body, headers = {}) {
  res.writeHead(statusCode, { "Cache-Control": "no-store", ...headers });
  res.end(body);
}

function safeResolveUrlToPath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0] || "/");
  const rel = decoded === "/" ? "/index.html" : decoded;
  const normalized = path.posix.normalize(rel);
  if (normalized.includes("..")) return null;
  const absPath = path.join(rootDir, normalized);
  if (!absPath.startsWith(rootDir)) return null;
  return absPath;
}

const server = http.createServer((req, res) => {
  if (!req.url) {
    send(res, 400, "Bad Request");
    return;
  }

  const filePath = safeResolveUrlToPath(req.url);
  if (!filePath) {
    send(res, 403, "Forbidden");
    return;
  }

  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      send(res, 404, "Not Found");
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const type = contentTypes[ext] || "application/octet-stream";

    const stream = fs.createReadStream(filePath);
    stream.on("error", () => send(res, 500, "Server Error"));
    res.writeHead(200, {
      "Content-Type": type,
      "Cache-Control": "no-store",
    });
    stream.pipe(res);
  });
});

function listenWithFallback(startPort, attemptsLeft) {
  const portToTry = Number.isFinite(startPort) ? startPort : 8000;

  server.once("error", (err) => {
    if (err && err.code === "EADDRINUSE" && attemptsLeft > 0) {
      listenWithFallback(portToTry + 1, attemptsLeft - 1);
      return;
    }
    // eslint-disable-next-line no-console
    console.error(err);
    process.exit(1);
  });

  server.listen(portToTry, host, () => {
    // eslint-disable-next-line no-console
    console.log(`Serving static files from ${rootDir}`);
    // eslint-disable-next-line no-console
    console.log(`http://${host}:${portToTry}/`);
  });
}

listenWithFallback(preferredPort, 10);

process.on("SIGINT", () => {
  server.close(() => process.exit(0));
});
