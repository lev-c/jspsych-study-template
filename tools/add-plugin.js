// Adds a jsPsych plugin/extension to study/lib/ (downloaded once from npm via unpkg, then served by your own site).
//   node tools/add-plugin.js plugin-html-keyboard-response
//   node tools/add-plugin.js plugin-image-keyboard-response 2.1.0     (optional version)
// Then add the printed <script> line to study/index.html. Look up plugin names/versions at https://www.jspsych.org
// (all plugins: https://www.npmjs.com/search?q=%40jspsych). Packages must start with plugin- or extension-.
const https = require("https"), fs = require("fs"), path = require("path");
const [name, version = "latest"] = process.argv.slice(2);
if (!name || !/^(plugin|extension)-[a-z0-9-]+$/.test(name)) { console.error("Usage: node tools/add-plugin.js plugin-<name> [version]"); process.exit(1); }
const url = `https://unpkg.com/@jspsych/${name}@${version}/dist/index.browser.min.js`;
const get = (u, cb) => https.get(u, (r) => {
  if ([301, 302, 307, 308].includes(r.statusCode)) return get(new URL(r.headers.location, u).href, cb);
  if (r.statusCode !== 200) { console.error(`Download failed (${r.statusCode}) for ${u}`); process.exit(1); }
  const chunks = []; r.on("data", (c) => chunks.push(c)); r.on("end", () => cb(Buffer.concat(chunks)));
}).on("error", (e) => { console.error(e.message); process.exit(1); });
get(url, (buf) => {
  const out = path.resolve(__dirname, "..", "study", "lib", `${name}.min.js`);
  fs.writeFileSync(out, buf);
  console.log(`Saved ${out} (${buf.length} bytes).\nNow add to study/index.html:\n  <script src="lib/${name}.min.js"></script>`);
});
