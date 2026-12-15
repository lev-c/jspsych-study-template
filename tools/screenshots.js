// Clicks through the study in TEST MODE in headless Chrome/Edge and saves a screenshot of every screen, plus the
// test CSV. Also reports JavaScript errors, screens that need scrolling on a 1366x768 laptop, screens that accept an
// empty answer, and screens it could not get past.
//   node tools/screenshots.js            condition 1
//   node tools/screenshots.js 2 4        conditions 2 and 4
//   node tools/screenshots.js all        every condition
// Output: study/test/output/screens/condition-<N>/  (git-ignored). Needs Node 22+ and Chrome or Edge.
// The answers are generic (middle option of each scale or choice, first checkbox, a sentence or "42" in text boxes,
// slider moved to 70%), so a conditional screen appears only if these answers trigger it. Nothing is sent anywhere.
const { spawn } = require("child_process");
const fs = require("fs"), os = require("os"), path = require("path");
const { pathToFileURL } = require("url");

if (typeof WebSocket === "undefined") { console.error("This tool needs Node.js 22 or newer (node -v)."); process.exit(2); }
const CHROME = process.env.CHROME || [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser",
].find((p) => fs.existsSync(p));
if (!CHROME) { console.error("No Chrome/Edge found. Set the CHROME environment variable to its path."); process.exit(2); }

const VIEW = { width: 1366, height: 657 }; // a 1366x768 laptop screen minus the browser's toolbars
const root = path.resolve(__dirname, "..");
const indexUrl = pathToFileURL(path.join(root, "study", "index.html")).href;
const outRoot = path.join(root, "study", "test", "output", "screens");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ------------------------------------------------------------------ Chrome DevTools connection
let ws, msgId = 0;
const pending = {}, jsErrors = [];
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const id = ++msgId; pending[id] = { resolve, reject };
  ws.send(JSON.stringify({ id, method, params }));
});
async function evaluate(expression) {
  const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
  return r.result.value;
}

async function connect(profile) {
  const chrome = spawn(CHROME, ["--headless=new", "--disable-gpu", "--no-first-run", `--user-data-dir=${profile}`,
    "--allow-file-access-from-files", "--remote-debugging-port=0", "about:blank"], { stdio: "ignore" });
  const portFile = path.join(profile, "DevToolsActivePort");
  let port;
  for (let k = 0; k < 100 && !port; k++) { await sleep(100); if (fs.existsSync(portFile)) port = fs.readFileSync(portFile, "utf8").split("\n")[0]; }
  if (!port) { chrome.kill(); throw new Error("Chrome did not start."); }
  const page = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === "page");
  ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r, j) => { ws.addEventListener("open", r); ws.addEventListener("error", j); });
  ws.addEventListener("message", (m) => {
    const d = JSON.parse(m.data);
    if (d.id && pending[d.id]) { d.error ? pending[d.id].reject(new Error(d.error.message)) : pending[d.id].resolve(d.result); delete pending[d.id]; }
    else if (d.method === "Runtime.exceptionThrown") jsErrors.push(d.params.exceptionDetails.exception?.description?.split("\n").slice(0, 2).join(" ") || d.params.exceptionDetails.text);
  });
  await send("Runtime.enable");
  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", { ...VIEW, deviceScaleFactor: 1, mobile: false });
  return chrome;
}

// ------------------------------------------------------------------ code run inside the page
// The current screen: its kind, a signature (to see when it changes) and whether it needs scrolling.
const READ_SCREEN = `(() => {
  const c = [...document.querySelectorAll(".jspsych-content")].filter((x) => x.innerHTML.trim()).pop();
  const text = c ? c.innerText.replace(/\\s+/g, " ").trim() : "";
  const plain = (h) => String(h || "").replace(/<[^>]+>/g, "").replace(/\\s+/g, " ").trim().slice(0, 40);
  const ui = (typeof MATERIALS !== "undefined" && MATERIALS.ui) || {};
  const q = (s) => c && c.querySelector(s);
  let kind = "screen";
  if (!c) kind = "blank";
  else if (ui.thanks && text.includes(plain(ui.thanks))) kind = "end";
  else if ([ui.declined, ui.startError, ui.saveError, ui.notDesktop, ui.windowTooSmall].some((m) => m && text.includes(plain(m)))) kind = "stopped";
  else if (q("#jspsych-survey-likert-form")) kind = "likert";
  else if (q("#jspsych-survey-multi-choice_form, #jspsych-survey-multi-choice-form")) kind = "choice";
  else if (q("#jspsych-survey-multi-select-form")) kind = "select-all";
  else if (q("#jspsych-survey-text-form")) kind = "text";
  else if (q(".jspsych-slider")) kind = "slider";
  else if (q("#jspsych-html-button-response-btngroup")) kind = "page";
  return { kind, sig: c ? c.innerHTML.length + ":" + text.slice(0, 200) : "",
    scroll: document.documentElement.scrollHeight > window.innerHeight + 2 ? document.documentElement.scrollHeight : 0,
    survey: !!(c && c.querySelector("form")) };
})()`;

// Clicks the screen's continue button (or the first button, e.g. "I agree"); presses Space if there is none.
const CONTINUE = `(() => {
  const c = [...document.querySelectorAll(".jspsych-content")].filter((x) => x.innerHTML.trim()).pop();
  const b = c && (c.querySelector('[id$="-next"]:not([disabled])') || c.querySelector("button:not([disabled])"));
  if (b) { b.click(); return true; }
  return false;
})()`;

// Gives a generic valid-looking answer to every question on the screen.
const ANSWER = `(() => {
  const c = [...document.querySelectorAll(".jspsych-content")].filter((x) => x.innerHTML.trim()).pop();
  if (!c) return;
  const fire = (el, ...names) => names.forEach((n) => el.dispatchEvent(new Event(n, { bubbles: true })));
  const groups = {};
  c.querySelectorAll("input[type=radio]").forEach((r) => (groups[r.name] = groups[r.name] || []).push(r));
  Object.values(groups).forEach((g) => g[Math.floor((g.length - 1) / 2)].click());
  const boxes = c.querySelectorAll("input[type=checkbox]");
  if (boxes.length && ![...boxes].some((b) => b.checked)) boxes[0].click();
  c.querySelectorAll("textarea, input[type=text], input[type=number], input:not([type])").forEach((t) => {
    t.value = t.type === "number" ? "42" : "This is an automatic answer written by the screenshot tool.";
    fire(t, "input", "change");
  });
  c.querySelectorAll("input[type=range]").forEach((s) => {
    fire(s, "pointerdown", "mousedown", "touchstart");
    s.value = String(Number(s.min || 0) + 0.7 * (Number(s.max || 100) - Number(s.min || 0)));
    fire(s, "input", "change", "pointerup", "mouseup");
  });
})()`;

async function waitForChange(oldSig, ms = 5000) {
  const t0 = Date.now();
  let last = null, stableSince = 0;
  while (Date.now() - t0 < ms) {
    const s = await evaluate(READ_SCREEN);
    if (s.sig !== oldSig && s.kind !== "blank") {
      if (last && last.sig === s.sig) { if (Date.now() - stableSince > 300) return s; }
      else { last = s; stableSince = Date.now(); }
    }
    await sleep(100);
  }
  return null;
}

// ------------------------------------------------------------------ one condition
async function runCondition(seq) {
  const dir = path.join(outRoot, `condition-${seq}`);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  await send("Browser.setDownloadBehavior", { behavior: "allow", downloadPath: dir });
  jsErrors.length = 0;
  const notes = [];
  await send("Page.navigate", { url: `${indexUrl}?test&seq=${seq}&pid=screens${seq}` });
  let screen = await waitForChange("", 10000), n = 0, ok = false;
  while (screen && n < 300) {
    const name = `${String(++n).padStart(2, "0")}-${screen.kind}`;
    const shot = await send("Page.captureScreenshot", { format: "png" });
    fs.writeFileSync(path.join(dir, `${name}.png`), Buffer.from(shot.data, "base64"));
    if (screen.kind === "end") { ok = true; break; }
    if (screen.kind === "stopped") { notes.push(`screen ${n}: the study stopped with a message (see ${name}.png)`); break; }
    if (screen.scroll) notes.push(`screen ${n} (${screen.kind}) needs scrolling: page is ${screen.scroll}px high, the laptop window shows ${VIEW.height}px`);
    if (screen.survey && await evaluate(CONTINUE)) { // empty submit: a required question should block it
      const moved = await waitForChange(screen.sig, 700);
      if (moved) { notes.push(`screen ${n} (${screen.kind}) accepted an empty answer (fine only if answering is optional)`); screen = moved; continue; }
    }
    await evaluate(ANSWER);
    if (!(await evaluate(CONTINUE))) await send("Input.dispatchKeyEvent", { type: "keyDown", key: " ", code: "Space", windowsVirtualKeyCode: 32, text: " " });
    const next = await waitForChange(screen.sig);
    if (!next) { notes.push(`stuck on screen ${n} (${screen.kind}): the automatic answers did not pass this screen's checks (see ${name}.png)`); break; }
    screen = next;
  }
  await sleep(1500); // let the test-mode CSV download finish
  const simError = await evaluate(`document.getElementById("sim-output").dataset.error || ""`);
  const errors = [...new Set([...jsErrors, ...(simError ? [simError] : [])])];
  const csv = fs.readdirSync(dir).filter((f) => f.endsWith(".csv"));
  return { seq, dir, n, ok, notes, errors, csv };
}

// ------------------------------------------------------------------ main
(async () => {
  const args = process.argv.slice(2);
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "study-screens-"));
  const chrome = await connect(profile);
  let problems = 0;
  try {
    // The engine writes the number of conditions into the page as soon as it loads.
    await send("Page.navigate", { url: `${indexUrl}?test&seq=1` });
    let nConditions = 0;
    for (let k = 0; k < 50 && !nConditions; k++) { await sleep(100); nConditions = Number(await evaluate(`(document.getElementById("sim-output") || {dataset: {}}).dataset.nConditions || 0`)); }
    if (!nConditions) throw new Error("The study did not start. Run node study/test/run-simulation.js to see the error.");
    const seqs = args[0] === "all" ? Array.from({ length: nConditions }, (_, i) => i + 1) : (args.length ? args.map(Number) : [1]);
    if (seqs.some((s) => !Number.isInteger(s) || s < 1 || s > nConditions)) throw new Error(`Usage: node tools/screenshots.js [condition numbers 1..${nConditions} | all]`);
    for (const seq of seqs) {
      const r = await runCondition(seq);
      console.log(`\ncondition ${seq}: ${r.n} screens ${r.ok ? "to the end" : "(did NOT reach the end)"} -> ${path.relative(root, r.dir)}`);
      if (r.csv.length) console.log(`  test data file: ${r.csv[0]}`);
      for (const e of r.errors) console.log(`  JAVASCRIPT ERROR: ${e}`);
      for (const note of r.notes) console.log(`  ${note}`);
      if (!r.ok || r.errors.length) problems++;
    }
  } finally {
    ws.close(); chrome.kill(); await sleep(500);
    fs.rmSync(profile, { recursive: true, force: true });
  }
  console.log(problems ? `\n${problems} condition(s) with problems.` : "\nDone. Look at every screenshot: wording, layout, order.");
  process.exit(problems ? 1 : 0);
})().catch((e) => { console.error(e.message); process.exit(1); });
