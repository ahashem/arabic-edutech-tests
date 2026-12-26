// Serves site/ on this computer. HOST and PORT change where it listens.
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, resolve, sep } from "node:path";

const ROOT = resolve("site");
const { HOST = "127.0.0.1", PORT = "8000" } = process.env;
// Browsers refuse to run module scripts that arrive without a JavaScript type.
const TYPES = {
  ".css": "text/css",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".json": "application/json",
  ".mjs": "text/javascript",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};

createServer(async (request, response) => {
  try {
    let path = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    if (path.endsWith("/")) path += "index.html";
    const file = join(ROOT, path);
    if (!file.startsWith(ROOT + sep)) throw new Error("Outside the site");
    const body = await readFile(file);
    response.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
    response.end(body);
  } catch {
    response.writeHead(404).end("Not found");
  }
}).listen(Number(PORT), HOST, () => {
  console.log(`\nScoreboard:   http://localhost:${PORT}/\nYour browser: http://localhost:${PORT}/browser.html\nStop with Ctrl+C.`);
});
