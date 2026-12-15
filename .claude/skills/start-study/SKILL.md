---
name: start-study
description: Begin a new study in this template. Use at the start of a project, when PROJECT_STATUS.md says "Template, not started", or when the researcher says they want to start/set up a new study from a protocol.
---

# Start a study

Goal: understand the study, find what is missing in the protocol, and leave `PROJECT_STATUS.md` filled in.

1. **Find the protocol.** Look in `protocol/` (.docx, .pdf, .md). If it is empty, ask the researcher to put the file there
   (drag it into the VS Code file list) or paste the text. Read it completely. For .docx: unzip `word/document.xml`; for .pdf use `pdftotext` or the pdf skill.
2. **Summarize back in 8-10 lines**: research question, design (factors, between/within, number of conditions),
   stimuli, measures in order, sample and platform, exclusions, hypotheses/primary outcome. Ask the researcher to correct it.
3. **Gap check** against `guide/protocol-checklist.md`. List everything that is missing or ambiguous as ONE short numbered
   list, each with your recommendation (e.g. "no response scale given for item 3: use the 7-point agreement scale from the other items?").
   Do not start coding on unresolved design questions; do not block on trivia.
4. **Ask only what you cannot find** (one message, numbered): ethics approval status; participant source (Prolific? other?);
   target N and payment/time; who owns the GitHub/Vercel/DataPipe/Prolific accounts; language and country; desktop only?;
   deadline; whether a pilot is planned.
5. **Check tools**: `node tools/setup-check.js`. If something required is missing, walk the researcher through `guide/01-install-tools.md`.
6. **Write `PROJECT_STATUS.md`** (design summary, open items, next step) and record decisions in `materials/decisions.md`.
7. **Propose the plan** in plain words: build the study (`build-study`) -> consent/debrief (`consent-debrief`) -> test (`test-study`) ->
   accounts (`setup-datapipe`, `deploy-vercel`, `setup-prolific`) -> pilot and launch (`go-live`). Ask which to do first; default: `build-study`.
