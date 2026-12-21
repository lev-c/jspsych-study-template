---
name: go-live
description: Run the pilot and the launch checklist, online or in person: pilot design, switching from pilot to main study, final pre-launch checks, monitoring and closing data collection. Use when the researcher says pilot, launch, go live, start sessions, or collect real data.
---

# Pilot and launch

Check `CONFIG.setting` (`PROJECT_STATUS.md` records the decision): **online** or **local** (in person). The steps below name the ready route
(DataPipe, GitHub + Vercel, Prolific); if the researcher chose another recruitment platform or host, apply the same step there.

**Pilot (small, real run):** purpose = check materials, timing, data, and wiring (not effects). Recommend N of roughly 3 per condition (or what the protocol says);
the researcher decides. `CONFIG.pilot = true`, a `studyVersion` ending in `-pilot`.
- Online checklist: ethics OK -> consent/debrief final -> `test-study` all green -> separate DataPipe pilot experiment + GitHub-connected Vercel site (see `deploy-vercel`) + live test (file deleted)
  -> Prolific pilot study with a completion URL (or the chosen platform) -> publish -> after the first 3-5 submissions open the files before letting the rest through (pause/limit places) -> check completion, median time, comments.
- In-person checklist: ethics OK -> consent/debrief final -> `test-study` all green -> session computers prepared and dry-run (`local-study`) -> session log and
  experimenter sheet ready -> run the pilot sessions -> copy the files the same day and open them -> ask the pilot participants about anything unclear.

Review: timing vs. consent text, comprehension/attention check failure rates, confusing wording, all conditions represented, missing/odd data, participants' comments.

**Switch to the main study:**
1. Decide changes from the pilot with the researcher (log in `materials/decisions.md`); apply and re-test.
2. `pilot: false`; new `studyVersion`; pilot-only items disappear automatically via `CONFIG.pilot`. Online: new DataPipe experiment (conditions = N conditions), its ID into `config.js`.
   In person: decide whether participant numbers continue after the pilot's or start again (record it; the `pilot` column tells the files apart).
3. Update consent and the recruitment text (time, payment) if needed; update the data dictionary.
4. Online: commit, push, wait for the deployment to be Ready; live test run (`?seq=1&pid=LIVETEST-delete-me`) and delete the file. In person: copy the new
   `study/` folder to every session computer and dry-run each. Both: run `node study/test/run-simulation.js` once more.
5. Preregistration done and timestamped **before** data collection (`preregister`).

**Launch checklist (confirm each with the researcher):**
- Online: neutral URL/title; the recruitment link has no `?test`/`?seq`; completion URL correct; place count; price; DataPipe accepting data;
  Drive has room; only completed sessions saved (as consent says); contact email works; someone will watch the first hour.
- In person: every computer runs the same `studyVersion` (run a `?test` session on each and check the `study_version` column in its file);
  downloads go to the noted folder without a dialog; numbering plan and session log ready; experimenters briefed; backup routine agreed.

**While running:**
- Online: check data arrive (count files vs. completions), per-condition counts (rotation keeps them balanced among starters; dropouts differ), median time, messages.
  If something breaks: pause recruitment first, then fix, bump `studyVersion`, commit and push (Vercel publishes from GitHub), test, resume.
- In person: copy and count the files after every session day (`local-study`), check per-condition counts and the session log. To change the study: fix,
  bump `studyVersion`, test, replace `study/` on every computer.
- Never edit data files.

**After:** close the study (online: on Prolific, and turn off DataPipe's accepting data; in person: final copy of all files, then the researcher decides about deleting them from the computers).
Data into `data/raw/`, `node tools/combine-data.js`; online: approve submissions; back up the data to institutional storage; record N, dates, issues in `PROJECT_STATUS.md`.
