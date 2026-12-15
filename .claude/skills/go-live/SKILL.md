---
name: go-live
description: Run the pilot and the launch checklist: pilot design, switching from pilot to main study, final pre-launch checks, monitoring and closing data collection. Use when the researcher says pilot, launch, go live, or collect real data.
---

# Pilot and launch

**Pilot (small, real run):** purpose = check materials, timing, data, and wiring (not effects). Recommend N of roughly 3 per condition (or what the protocol says);
the researcher decides. Use a separate DataPipe experiment, `CONFIG.pilot = true`, a `studyVersion` ending in `-pilot`.
Checklist: ethics OK -> consent/debrief final -> `test-study` all green -> DataPipe pilot experiment + GitHub-connected Vercel site (see `deploy-vercel`) + live test (file deleted) -> Prolific pilot study with a
completion URL -> publish -> after the first 3-5 submissions open the files before letting the rest through (pause/limit places) -> check completion, median time, comments.
Review: timing vs. consent text, comprehension/attention check failure rates, confusing wording, all conditions represented, missing/odd data, participants' messages.

**Switch to the main study:**
1. Decide changes from the pilot with the researcher (log in `materials/decisions.md`); apply and re-test.
2. New DataPipe experiment (conditions = N conditions); ID into `config.js`; `pilot: false`; new `studyVersion`; remove pilot-only items automatically via `CONFIG.pilot`.
3. Update consent/Prolific time and payment if needed; update the data dictionary.
4. Commit, push, wait for the deployment to be Ready; live test run (`?seq=1&pid=LIVETEST-delete-me`) and delete the file; run `node study/test/run-simulation.js` once more.
5. Preregistration done and timestamped **before** data collection (`preregister`).

**Launch checklist (confirm each with the researcher):** neutral URL/title; Prolific URL has no `?test`/`?seq`; completion URL correct; place count; price; DataPipe accepting data;
Drive has room; only completed sessions saved (as consent says); contact email works; someone will watch the first hour.

**While running:** check `data` arrives (count files vs. Prolific completions), per-condition counts (rotation keeps them balanced among starters; dropouts differ), median time, messages.
If something breaks: pause the Prolific study first, then fix, bump `studyVersion`, commit and push (Vercel publishes from GitHub), test, resume. Do not edit data files.

**After:** close the study; download data into `data/raw/`, `node tools/combine-data.js`; approve submissions; back up the data to institutional storage; record N, dates, issues in `PROJECT_STATUS.md`. Pause/disable DataPipe's accepting data.
