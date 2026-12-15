// Tiny local web server for the study (no installation needed).  Run:  node tools/serve.js [port]
// Then open http://localhost:8000/?test   (test mode: nothing is sent anywhere)
const http = require("http"), fs = require("fs"), path = require("path");
const root = path.resolve(__dirname, "..", "study");
const port = Number(process.argv[2]) || 8000;
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp",
  ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".json": "application/json", ".txt": "text/plain" };
http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p.endsWith("/")) p += "index.html";
  const file = path.join(root, p);
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end("Not found"); }
  res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-store" });
  fs.createReadStream(file).pipe(res);
}).on("error", (e) => {
  if (e.code !== "EADDRINUSE") throw e;
  console.error(`Port ${port} is already in use: the study server is probably already running in another terminal.\n` +
    `Open http://localhost:${port}/?test, or start a second server on another port: node tools/serve.js ${port + 1}`);
  process.exit(1);
}).listen(port, () => console.log(`Study running at http://localhost:${port}/?test   (keep this terminal open; Ctrl+C to stop)`));
