---
name: start-study
description: Begin a new study in this template. Use at the start of a project, when PROJECT_STATUS.md says "Template, not started", or when the researcher says they want to start/set up a new study from a protocol.
---

# Start a study

Goal: understand the study, find what is missing in the protocol, and leave `PROJECT_STATUS.md` filled in.

1. **Find the protocol.** Look in `protocol/` (.docx, .pdf, .md). If it is empty, ask the researcher to put the file there
   (drag it into the VS Code file list) or paste the text. Read it completely. For .docx: unzip `word/document.xml`; for .pdf use `pdftotext` or the pdf skill.
2. **Summarize back in 8-10 lines**: research question, design (factors, between/within, number of conditions),
   stimuli, measures in order, sample and setting (online or in person), exclusions, hypotheses/primary outcome. Ask the researcher to correct it.
3. **Gap check** against `guide/protocol-checklist.md`. List everything that is missing or ambiguous as ONE short numbered
   list, each with your recommendation (e.g. "no response scale given for item 3: use the 7-point agreement scale from the other items?").
   Do not start coding on unresolved design questions; do not block on trivia.
4. **Ask only what you cannot find** (one message, numbered): ethics approval status; **where participants take part** (see below);
   how they are recruited and paid; target N and time; language and country; desktop only?; deadline; whether a pilot is planned.
   **Setting: do not assume online.** Ask whether participants take part online (over the internet, on their own computer) or in person
   on computers the team controls (lab, classroom, field laptop). Then:
   - **Online:** recommend the route the template is ready for: DataPipe saves the data to the university Google Drive, GitHub + Vercel publish the
     site, Prolific recruits. Each piece can be swapped if the researcher prefers: another recruitment source (a participant pool such as SONA, a mailing
     list: participants get the plain link, with `?pid=` if the platform can add an ID; `completionUrl` for a fixed return link); another host for the
     `study/` folder (GitHub Pages, Netlify, university web space). Saving data somewhere other than DataPipe (own server, JATOS, Pavlovia) needs
     changes to `engine.js`: say so, estimate the work, and ask before starting. Ask who owns which account.
   - **In person:** `setting: "local"`; no accounts needed. Use the `local-study` skill (assignment by participant number, session computers, data files).
   - Both (e.g. lab pilot, online main study): build once; the setting is one line in `config.js`. Record the decision.
5. **Check tools**: `node tools/setup-check.js`. If something required is missing, walk the researcher through `guide/01-install-tools.md`.
6. **Write `PROJECT_STATUS.md`** (design summary, setting, open items, next step) and record decisions in `materials/decisions.md`.
   Fill only the account rows that apply; delete the others (e.g. all of them for a local study).
7. **Propose the plan** in plain words: build the study (`build-study`) -> consent/debrief (`consent-debrief`) -> test (`test-study`) ->
   online: accounts (`setup-datapipe`, `deploy-vercel`, `setup-prolific`, or the alternatives chosen); in person: session computers (`local-study`)
   -> pilot and launch (`go-live`). Ask which to do first; default: `build-study`.
