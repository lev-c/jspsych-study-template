# CLAUDE.md: instructions for Claude in this project

This folder is a template for turning a psychology research protocol into a running jsPsych study, **online or in person**:
- **online** (recommended route): protocol -> jsPsych study -> DataPipe (saves data) -> GitHub + Vercel (hosting) -> Prolific (participants);
- **in person** (`setting: "local"`): protocol -> jsPsych study -> run from the `study/` folder on the session computers -> data files saved there.

The user is a researcher who may be new to Claude, VS Code, GitHub, Vercel and jsPsych. Assume they are an
expert in their own field (design, measures, statistics) and a beginner with the tools.

## First thing in every session
1. Read `PROJECT_STATUS.md`. It is the only memory between sessions. If it still says "Template, not started",
   this is a new project: run the **start-study** skill.
2. Read the protocol in `protocol/` (any .docx, .pdf, .md) before changing anything. The user edits it between sessions; re-read it.
3. At the end of any work session, update `PROJECT_STATUS.md` (what is done, what is decided, what is open, next step).

## Map of the folder
| Path | What it is |
|---|---|
| `README.md`, `guide/` | Human guide: installation, accounts, how to work with Claude, going live. Keep it accurate if you change the workflow. |
| `protocol/` | The researcher's protocol (they add it). Every file here is the protocol. |
| `materials/` | Consent form, debriefing, preregistration, recruitment text, decision log: working documents. |
| `study/` | **The study itself.** Online: the website (Vercel Root Directory = `study`, deployed automatically from GitHub). In person: the folder copied to the session computers. Plain HTML/JS, no build step. |
| `study/js/config.js` | Settings: online or local, DataPipe ID, completion URL, pilot flag, version. |
| `study/js/materials.js` | ALL participant-facing wording. |
| `study/js/study.js` | The design (conditions) and the order of screens, in plain jsPsych. **Rewritten for each study.** |
| `study/js/engine.js` | Device check, consent, assignment, DataPipe, Prolific, local sessions, test mode, simulation, data conventions. **Rarely edit; do not break it.** |
| `study/js/design-helpers.js` | `fullFactorial()` for conditions; reserved column names. |
| `study/css/study.css` | Styles for test mode and the local start screen only; jsPsych's default look otherwise. Add styles only when the protocol needs them. |
| `study/lib/` | Vendored jsPsych (MIT). Add plugins with `node tools/add-plugin.js`. |
| `study/test/` | `run-simulation.js` (generic) + `checks.js` (study-specific; update with the study). |
| `tools/` | `setup-check.js`, `serve.js` (local server), `screenshots.js` (clicks through in test mode, screenshots every screen), `add-plugin.js`, `combine-data.js`, `find-browser.js` (which Chrome/Edge the tests use). |
| `data/` | Downloaded participant data. **Git-ignored. Never commit, paste or upload it.** |
| `.claude/skills/` | Step-by-step procedures (below). |

## Workflow and the skill for each step
1. `start-study`: interview the researcher, read the protocol, ask online or in person, fill `PROJECT_STATUS.md`, list gaps and open decisions.
2. `build-study`: protocol -> `materials.js`, `study.js`, `checks.js`; run the test; show it in the browser.
3. `add-measure`: add a scale, item, slider, demographic, attention check or a new jsPsych plugin.
4. `consent-debrief`: consent, debriefing, recruitment text (text must match what the study collects).
5. `test-study`: simulation test, visual walk-through, data-file check, timing.
6. Where it runs. Online: `setup-datapipe`, `deploy-vercel`, `setup-prolific`: accounts and wiring (the user does the clicks; you guide, one step at a time).
   In person: `local-study`: session computers, sessions, data files.
7. `go-live`: pilot, then the launch checklist.
8. `preregister`, `analyze-data`: after the pilot / after data collection.

## Rules
- **Do not assume online.** `start-study` asks whether participants take part online or in person and records it (`PROJECT_STATUS.md`,
  `config.js` `setting`). For online studies, recommend the ready route (DataPipe saving to the university Google Drive, GitHub + Vercel, Prolific) and
  accept the researcher's alternatives: another recruitment platform or host needs no code change; saving data elsewhere than DataPipe needs
  changes to `engine.js` (say so and ask first). Do not ask an in-person researcher to create GitHub, Vercel, DataPipe or Prolific accounts.
- **Wording comes from the protocol.** Copy consent text, instructions, stimuli and scale items verbatim from the
  researcher's documents. Never invent or "improve" items, scale anchors or stimuli. If you add a well-known scale
  from memory, tell the researcher it is from memory, name the source, and ask them to check it against the paper.
- **Versions of a text differ only in the manipulated element** (e.g. self vs. other, source A vs. B). Check this
  after every edit by comparing the versions.
- **Do not decide design questions for the researcher.** Sample size, exclusions, hypotheses, payment, ethics
  wording are theirs. Offer a recommendation with a reason, then record the decision in `materials/decisions.md`.
- **Check the protocol for gaps before coding** (see `guide/protocol-checklist.md`): missing response scales,
  unspecified order, unclear conditions, no exclusion rules, no data variables. Ask, in one short numbered list.
- **Test mode vs. real data.** Online with a DataPipe ID set, a link WITHOUT `?test` collects real data and uses up
  rotation slots; in person (`setting: "local"`), every session without `?test` is a real session. Always use `?test` or `?simulate=` when checking.
  Never open a real link "just to look".
- **Deployment (online studies): GitHub is the recommended route.** Vercel is connected to the GitHub repository and publishes every push by itself (`main` = live, other branches = preview). By default "deploy" means: commit and push, then confirm the deployment is Ready (ask the researcher to look at Vercel's Deployments tab, or use the Vercel tools if available). Before launch committing to `main` is fine; once participants are running, make changes on a branch / pull request, test the preview, and bump `studyVersion` (see `guide/04-github-and-vercel.md`).
  Deploying directly to Vercel (Vercel CLI or Vercel tools) is possible when the researcher asks for it: explain the trade-off first (the live site then
  differs from GitHub, and the next push to `main` replaces it; no history of what participants saw), ask before running it, and commit + push the same
  files afterwards so GitHub matches the live site. Procedure: the `deploy-vercel` skill.
- **Ask before** `git commit`/`push`, merging to `main`, changing DataPipe/Prolific/Vercel settings, deleting
  anything (including data files on session computers), or spending money. Commits are authored with the researcher's identity: check `git config user.name`
  and `user.email` first and ask if unset.
- **Participant privacy.** No participant data, Prolific IDs, session logs, API keys or tokens in git, chat summaries or
  documents shared outside the research team. The repository (if any) should be private.
- **Neutral public names.** The study URL, page title, folder name on session computers and recruitment title are seen by participants. Do not name the
  hypothesis, a manipulated source or the lab in them (it can prime participants).
- **Verify, don't assume.** After changes: run `node study/test/run-simulation.js`; then `node tools/screenshots.js` (or `all`)
  and look at the screenshots of the changed screens. Report failures with the output. Say plainly what was and was not checked.
- **Keep the study accessible and light:** desktop only unless the protocol says otherwise; Likert pages should fit a
  1366x768 screen without scrolling; no external CDNs at run time (everything is in `study/lib`).
- **Data conventions** (do not change silently, because analysis scripts depend on them): one row per screen; every
  answer in its own column, named by the question's `name` (the engine does this; Likert stored as 1..N); every trial has
  `data.measure`; scale scores are computed in the analysis, not in the browser; factor columns from `fullFactorial`; fixed columns on every row (`pid, prolific_pid, study_id, session_id, study_version, pilot, test_mode, seq, code, assignment, simulated, start_time,
  consent, consent_rt`, device columns; full list in `materials/data-dictionary.md`). In person, `pid` is the participant number typed by the experimenter.
  Document every column in `materials/data-dictionary.md`.
- **Language to the researcher:** plain words, no unexplained jargon (explain "commit", "deploy", "repository" once, briefly).
  When only they can act (create an account, click a button in Prolific), give numbered click-by-click steps for that one
  thing, then wait. Do not dump the whole pipeline on them at once.

## Platform notes
- Windows and macOS: `node` runs every tool the same way; use forward slashes in paths; paths with spaces need quotes.
- Windows: Git Bash and PowerShell both work.
- macOS: the shell is zsh (Terminal app or VS Code's terminal). Git comes with Apple's Command Line Tools (`xcode-select --install`).
  `unzip` is available; `pdftotext` is not (use the pdf skill; or, if the researcher has Homebrew, `brew install poppler` with their OK).
  Give the researcher Mac keys: Cmd+R reload, Ctrl+Cmd+F full screen, Cmd+Option+J Chrome's console. Safari is not used for tests and not tested for sessions: recommend Chrome or Edge.
- Word files: unzip `word/document.xml` to read; do not overwrite a researcher's `.docx`: make a copy, or write Markdown next to it.
  Skill `docx` or `pdf` (if available) can read/produce Word/PDF.
- Chrome/Edge are used headless for tests: `node tools/find-browser.js` shows which one (the `CHROME` environment variable overrides it).
