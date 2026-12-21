# 05 Step by step: from protocol to running study

Each step names the Claude skill that does it. You can just describe what you want; Claude finds the right procedure. Typical total time: a few days of back-and-forth
(waiting for ethics and Prolific is usually the longest part).

**Step 1. Prepare the protocol** ([protocol-checklist.md](protocol-checklist.md)). Put it in `protocol/`. The more exact (wording, scales, order of screens), the better.

**Step 2. Start the project** (`start-study`). Claude summarizes your study back to you, lists gaps and open decisions, and fills `PROJECT_STATUS.md`. Answer its numbered questions,
including whether the study runs online or in person.

**Step 3. Build the study** (`build-study`, `add-measure`). Claude writes the study, runs the automated test for all conditions and shows you the result.
You check the wording and layout in the browser, in every condition. Ask for changes until you are satisfied.

**Step 4. Consent, debrief, recruitment text** (`consent-debrief`). Claude adapts your institution's template. You obtain ethics approval; put the approved text in.

**Step 5. Test** (`test-study`). Automated tests, visual check, test CSV, timing.

**Step 6, in person** (`local-study`). Claude tells you how to set the study to local, prepare each lab computer (copy the `study` folder, browser download
settings, a dry run) and run a session; you keep a session log of participant numbers. No accounts needed. Then continue with step 7 (the pilot in the lab).

**Step 6, online: accounts and wiring** (`setup-datapipe`, `deploy-vercel`, `setup-prolific`). Claude tells you what to click; you paste back the IDs and the completion link.
The order that works: private GitHub repo -> connect Vercel to the repo (Root Directory `study`; see [04-github-and-vercel.md](04-github-and-vercel.md)) -> DataPipe experiment (ID into config, commit + push) -> live test -> Prolific draft (completion link into config, commit + push).

**Step 7. Pilot** (`go-live`). A small real run (online on Prolific, or a few lab sessions). Check the first few data files, timing and comments before letting the rest through. Fix, then commit and push (Vercel publishes the change).

**Step 8. Preregister** (`preregister`). Before main data collection. You submit it.

**Step 9. Main study** (`go-live`): pilot switch off, launch checklist; online: a new DataPipe experiment, publish on Prolific, monitor; in person: update the lab computers, run sessions, copy the files every day.

**Step 10. Data** (`analyze-data`). Download (online) or copy (in person) the files into `data/raw/`, combine, apply the preregistered exclusions, analyze. Keep the raw data backed up.

## Quick commands (for you; Claude uses the same)
| Command (run in the project folder) | What it does |
|---|---|
| `node tools/setup-check.js` | Which required tools are installed |
| `node tools/serve.js` | Local copy of the study at http://localhost:8000/?test |
| `node study/test/run-simulation.js` | Automated test of every condition |
| `node tools/screenshots.js all` | Screenshots of every screen in every condition (in `study/test/output/screens/`) |
| `node tools/add-plugin.js plugin-<name>` | Add a jsPsych plugin |
| `node tools/combine-data.js` | Merge downloaded CSVs into `data/all_rows.csv` |

Publishing (online) is not a command: you approve a commit and push (Claude does the typing), and Vercel publishes from GitHub.

## Study address parameters
| Add to the address | Effect |
|---|---|
| `?test` | Test mode: condition picker, nothing sent, CSV downloaded |
| `?test&seq=3` | Test mode, condition 3 |
| `?seq=3&pid=LIVETEST-delete-me` | Online: **real save** into DataPipe for condition 3 (live end-to-end check; delete the file afterwards) |
| (nothing) | In person: a real session (start screen for the participant number) |
