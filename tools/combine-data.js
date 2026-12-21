// Combines all participant CSV files in data/raw/ into one file: data/all_rows.csv (one row per screen).
//   node tools/combine-data.js
// Put the files into data/raw/ first (online: downloaded from DataPipe's Google Drive folder; in person: copied from the session computers).
// data/ is excluded from git: participant data must never be committed or uploaded to GitHub.
const fs = require("fs"), path = require("path");
const dir = path.resolve(__dirname, "..", "data", "raw");
fs.mkdirSync(dir, { recursive: true });
const files = fs.readdirSync(dir).filter((f) => f.toLowerCase().endsWith(".csv"));
if (!files.length) { console.log(`No CSV files in ${dir}`); process.exit(0); }
const parse = (text) => { // minimal RFC-4180 parser
  const rows = []; let row = [], cur = "", q = false;
  for (let i = 0; i < text.length; i++) { const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
    else if (c === '"') q = true; else if (c === ",") { row.push(cur); cur = ""; }
    else if (c === "\n") { row.push(cur); rows.push(row); row = []; cur = ""; } else if (c !== "\r") cur += c; }
  if (cur || row.length) { row.push(cur); rows.push(row); } return rows; };
const esc = (v) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
const header = []; const data = [];
for (const f of files) { const [h, ...rest] = parse(fs.readFileSync(path.join(dir, f), "utf8")); h.forEach((c) => { if (!header.includes(c)) header.push(c); });
  for (const r of rest) { if (r.length < 2) continue; const o = {}; h.forEach((c, i) => (o[c] = r[i] ?? "")); o.source_file = f; data.push(o); } }
header.push("source_file");
const out = [header.map(esc).join(","), ...data.map((o) => header.map((c) => esc(o[c] ?? "")).join(","))].join("\n");
fs.writeFileSync(path.resolve(__dirname, "..", "data", "all_rows.csv"), out);
console.log(`Combined ${files.length} file(s), ${data.length} rows, ${header.length} columns -> data/all_rows.csv`);
