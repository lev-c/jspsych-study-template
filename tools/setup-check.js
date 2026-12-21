// Checks that the tools this template needs are installed.  Run:  node tools/setup-check.js
const { spawnSync } = require("child_process"), fs = require("fs");
const run = (cmd, args) => { const r = spawnSync(cmd, args, { encoding: "utf8", shell: process.platform === "win32" }); return r.status === 0 ? (r.stdout || r.stderr).trim().split("\n")[0] : null; };
const chrome = require("./find-browser.js").findBrowser();
const checks = [
  ["Node.js (required)", run("node", ["-v"]), "Install the LTS version from https://nodejs.org"],
  ["Git (required)", run("git", ["--version"]), process.platform === "darwin"
    ? "Mac: run  xcode-select --install  (installs Apple's Command Line Tools, which include Git)" : "Install from https://git-scm.com"],
  ["Git name and email (required before the first commit)", run("git", ["config", "user.email"]) && run("git", ["config", "user.name"]),
    'Run: git config --global user.name "Your Name"  and  git config --global user.email "you@university.edu"'],
  ["Chrome or Edge (required for tests)", chrome, "Install Google Chrome"],
  ["Vercel CLI (optional; only to publish directly instead of through GitHub)", run("vercel", ["--version"]), "Run: npm install -g vercel, then: vercel login"],
  ["GitHub CLI 'gh' (optional, makes publishing easier)", run("gh", ["--version"]), "Install from https://cli.github.com, then run: gh auth login"],
];
let missing = 0;
for (const [label, found, help] of checks) { console.log(`${found ? "OK     " : "MISSING"}  ${label}${found ? "  -> " + found : "\n         " + help}`); if (!found && label.includes("required")) missing++; }
console.log(missing ? "\nInstall the missing required tools, then run this check again." : "\nAll required tools found.");
process.exit(missing ? 1 : 0);
