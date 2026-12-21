# 02 Working with Claude in VS Code

## The basics
- You type in the Claude panel in plain language. Claude can read files, edit them, run commands, and show you what it did. You approve actions when it asks.
- Claude does **not** remember previous conversations. This project's memory is the file `PROJECT_STATUS.md` (and `CLAUDE.md`, the rules). Claude reads them at the
  start of every session and updates the status at the end. If you start a new chat, say: "Read CLAUDE.md and PROJECT_STATUS.md and continue."
- One task per request works best. Review each result before the next step.
- You can interrupt Claude at any time (stop button) and correct it. Corrections that should apply from now on: say "from now on ..." and ask it to write it to `CLAUDE.md`.

## Good first messages
- `Start a new study from the protocol in the protocol folder.`  (runs the start-study procedure)
- `Build the study from the protocol.`
- `Something is wrong on the second screen: <describe or paste a screenshot>.`
- `Change the wording of item 3 to: "..." in all versions, and re-run the test.`
- `Explain what you just did in plain words.`
- `Set up DataPipe with me. I have never used it.`  (online; Claude guides click by click)
- `We run this study in the lab. Help me set up the lab computers.`  (in person)

## How to check Claude's work (you are the expert on the content)
1. **Read the wording on screen**, not in the code: open the study in test mode (ask Claude to start the local server, or run `node tools/serve.js` yourself; then open `http://localhost:8000/?test`). Claude can also show you screenshots of every screen (`node tools/screenshots.js`). Compare against your protocol.
2. Click through **every between-subjects condition** at least once (`?test&seq=1`, `?test&seq=2`, ...).
3. Open the downloaded test CSV and check the columns make sense for your analysis.
4. Ask: "Which parts did you not test?" and "Which parts of my protocol were ambiguous and what did you assume?"

## Things Claude will ask you before doing
Committing and pushing to GitHub, merging a change into `main` after launch (that changes the live study), changing DataPipe/Prolific/Vercel settings, deleting files. Say yes only when you understand what it will do;
ask "what will this do?" if unsure.

## Never
- Paste passwords, API keys or participant data into the chat. IDs like a DataPipe experiment ID are fine; passwords are not (log in yourself in the browser).
- Use the live study link (online) or the study on a lab computer (in person) without `?test` for "just looking": it collects real data.
- Edit files in `study/lib/` or `study/js/engine.js` by hand.

## Saving credit and keeping control
- Claude is fast but not infallible: it can misread a protocol or mistype an item. Spot-check items, anchors and reverse-keyed items yourself.
- Keep the protocol as the source of truth: change the protocol first (or tell Claude the change and have it logged in `materials/decisions.md`), then the study.
