// Automated test: runs EVERY condition through jsPsych's "data-only" simulation in headless Chrome/Edge and
// checks the recorded data (generic checks here + study-specific checks in test/checks.js).
// Run from the project root:   node study/test/run-simulation.js
// Optional: CHROME="path/to/chrome.exe" node study/test/run-simulation.js
const { execFileSync } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { pathToFileURL } = require("url");
const vm = require("vm");
const check = require("./checks.js");

const CHROME = process.env.CHROME || [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser",
].find((p) => fs.existsSync(p));
if (!CHROME) { console.error("No Chrome/Edge found. Set the CHROME environment variable to its path."); process.exit(2); }

const root = path.resolve(__dirname, "..");
const indexUrl = pathToFileURL(path.join(root, "index.html")).href;
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "study-chrome-"));
const cleanup = () => fs.rmSync(profile, { recursive: true, force: true });
const decode = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
  .replace(/&#39;/g, "'").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");

function run(query) {
  const html = execFileSync(CHROME, [
    "--headless=new", "--disable-gpu", "--no-first-run", `--user-data-dir=${profile}`,
    "--window-size=1366,768", // the default headless window (800x600) is smaller than the desktop minimum
    "--allow-file-access-from-files", "--virtual-time-budget=30000", "--dump-dom", `${indexUrl}?${query}`,
  ], { encoding: "utf8", maxBuffer: 128 * 1024 * 1024, stdio: ["ignore", "pipe", "ignore"] });
  const tag = html.match(/<pre id="sim-output"([^>]*)>([\s\S]*?)<\/pre>/);
  const n = tag && (tag[1].match(/data-n-conditions="(\d+)"/) || [])[1];
  const err = tag && (tag[1].match(/data-error="([^"]*)"/) || [])[1];
  return { n: n ? Number(n) : null, done: Boolean(tag && /data-done="true"/.test(tag[1])), text: tag ? decode(tag[2]) : "",
    error: err ? decode(err) : null };
}

// Generic checks of the data conventions (see materials/data-dictionary.md); they hold for every study.
const FIXED = ["pid", "prolific_pid", "study_id", "session_id", "study_version", "pilot", "test_mode", "seq", "code",
  "assignment", "simulated", "start_time", "consent", "measure"];
const RESERVED = vm.runInNewContext(
  fs.readFileSync(path.join(__dirname, "..", "js", "design-helpers.js"), "utf8") + ";RESERVED_FACTOR_NAMES");
function genericChecks(rows, seq) {
  const problems = [];
  const first = rows[0];
  if (first.seq !== seq) problems.push(`seq recorded as ${first.seq}`);
  if (first.consent !== true) problems.push("consent not recorded");
  if (!rows.some((r) => r.measure === "debrief")) problems.push("debrief screen missing");
  rows.forEach((r, i) => {
    const where = `row ${i + 1} (measure ${r.measure})`;
    for (const c of FIXED) if (r[c] === undefined) problems.push(`${where}: no column ${c}`);
    const resp = r.response;
    if (resp && typeof resp === "object" && !Array.isArray(resp)) {
      for (const [name, v] of Object.entries(resp)) {
        if (RESERVED.includes(name)) problems.push(`${where}: question name "${name}" is reserved (used by the engine); rename it`);
        else if (/^Q\d+$/.test(name)) problems.push(`${where}: a question has no name (stored as ${name}); give every question a name`);
        else if (r[name] === undefined) problems.push(`${where}: answer "${name}" has no column of its own (reserved name?)`);
        else if (r.trial_type === "survey-likert" && typeof v === "number" && r[name] !== v + 1) problems.push(`${where}: ${name} not stored as 1..N`);
      }
    }
  });
  return problems;
}

let failures = 0;
const fail = (seq, msg) => { failures++; console.log(`  FAIL condition ${seq}: ${msg}`); };
const all = [];

const probe = run("simulate=data-only&seq=1&pid=probe");
const N = probe.n;
if (!N) {
  cleanup();
  console.error("Could not read the number of conditions: the study did not start." +
    (probe.error ? `\nJavaScript error: ${probe.error}` : " Open the study in a browser and look at the console (F12)."));
  process.exit(1);
}

for (let seq = 1; seq <= N; seq++) {
  const r = seq === 1 ? probe : run(`simulate=data-only&seq=${seq}&pid=sim${seq}`);
  if (!r.done || !r.text.trim()) { fail(seq, "study did not finish (no data produced)" + (r.error ? `. JavaScript error: ${r.error}` : "")); continue; }
  if (r.error) fail(seq, `JavaScript error: ${r.error}`);
  const rows = JSON.parse(r.text);
  all.push(...rows);
  const cond = rows[0]; // every row carries seq, code and one column per design factor
  for (const p of [...genericChecks(rows, seq), ...check(rows, cond)]) fail(seq, p);
  console.log(`condition ${seq} (${cond.code}): ${rows.length} rows`);
}

const outDir = path.join(__dirname, "output");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "simulated_data.json"), JSON.stringify(all, null, 1));
cleanup();
console.log(failures ? `\n${failures} check(s) failed.` : `\nAll checks passed for all ${N} conditions.`);
console.log(`Simulated data: ${path.join(outDir, "simulated_data.json")}`);
process.exit(failures ? 1 : 0);
