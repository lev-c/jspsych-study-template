// Finds the Chrome or Edge browser that the automated tests use (run-simulation.js, screenshots.js, setup-check.js).
//   node tools/find-browser.js        shows which browser the tests will use
// To use another Chromium-based browser, set the CHROME environment variable to its path, e.g.
//   Windows (PowerShell):  $env:CHROME = "C:/path/to/chrome.exe"
//   macOS / Linux:         export CHROME="/path/to/Google Chrome"
const fs = require("fs"), os = require("os"), path = require("path");

const CANDIDATES = [
  // Windows (installed for all users, or for this user only)
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, "Google/Chrome/Application/chrome.exe"),
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  // macOS (in Applications, or in the user's own Applications folder)
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  path.join(os.homedir(), "Applications/Google Chrome.app/Contents/MacOS/Google Chrome"),
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  // Linux
  "/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/usr/bin/microsoft-edge",
].filter(Boolean);

function findBrowser() {
  if (process.env.CHROME) return fs.existsSync(process.env.CHROME) ? process.env.CHROME : null;
  return CANDIDATES.find((p) => fs.existsSync(p)) || null;
}

const NOT_FOUND = process.env.CHROME
  ? `The CHROME environment variable is set to "${process.env.CHROME}", but there is no file there. Correct or remove it.`
  : "No Chrome or Edge found. Install Google Chrome, or set the CHROME environment variable to the browser's path (see tools/find-browser.js).";

module.exports = { findBrowser, NOT_FOUND };

if (require.main === module) {
  const browser = findBrowser();
  console.log(browser ? `The tests use: ${browser}` : NOT_FOUND);
  process.exit(browser ? 0 : 1);
}
