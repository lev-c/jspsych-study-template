---
name: local-study
description: Run the study in person on computers the research team controls (lab, classroom, field laptop) instead of online: set the study to local, prepare the session computers, run sessions, collect and back up the data files. Use when participants take part in person, or when the researcher mentions a lab, an experimenter, sessions, or running without internet.
---

# Local (in-person) study

With `setting: "local"` in `study/js/config.js` the study runs from the `study/` folder on the session computer. No website, DataPipe, GitHub,
Vercel or Prolific is needed, and no internet (everything is in `study/lib`). What happens in a session:
the experimenter types the participant number on a start screen -> device check and consent -> the condition comes from the participant number
(`localAssignment: "participant-number"`: participants 1, 2, 3 ... go through conditions 1..N in turn) or is random (`"random"`, any ID) -> the study ->
the data file `<filePrefix>_<number>_seq<N>_<time>.csv` is downloaded into the computer's download folder, and the screen asks the participant to
call the experimenter (and shows the file name). As online, only completed sessions leave a file. `?test` still means test mode (condition picker, yellow label).

## 1. Decide with the researcher (log in `materials/decisions.md`)
- **Assignment:** by participant number (recommended: balanced across consecutive participants, and the condition can be traced from the session log)
  or random (if the protocol says so). With participant numbers, N conditions means balance is reached every N participants.
- **Numbering:** every number is used once, across all computers (e.g. computer A uses 1-200, computer B 201-400, or one shared session log).
  Keep a session log (paper or spreadsheet): number, date, time, computer, experimenter, notes. No names next to numbers unless the ethics approval allows it.
- **Interrupted sessions** (participant stops, computer crashes) leave no file. Decide in advance whether the number is reused or skipped, and log it.
- **Consent:** on screen (default) or on paper. If on paper, the protocol's on-screen consent screen can become a short confirmation
  (e.g. "The participant has signed the consent form", first button continues); keep the first button the "agree" button.
- **Device check:** usually `desktopOnly: true` is fine for lab computers; check the lab screens are at least `minWindow`.

## 2. Set the study to local
1. `config.js`: `setting: "local"`, `localAssignment`, `filePrefix` (short, neutral), `studyVersion`, `pilot`. `datapipeExperimentId` and `completionUrl` are ignored; leave them `null`.
2. `materials.js`: remove online wording from the `ui` messages (Prolific mentions in `declined`, `startError`, `saveError`, `notDesktop`) and from
   consent; translate `localDone` if the study is not in English. The start screen and the experimenter note on the last screen are in English (`engine.js`).
3. Test as usual (`test-study`); the tools use `?test`, which works the same in a local study. Then one real local session yourself
   (open `study/index.html` without `?test`, type a practice number such as 999, finish): check the start screen, the end screen and the file. Delete the file.

## 3. Prepare each session computer (the researcher or lab staff do this; give numbered click-by-click steps, one computer at a time)
1. Copy the **`study/` folder** (only that folder) to the computer, e.g. to the desktop, with a neutral folder name.
2. Open `index.html` in Chrome or Edge (the browsers the study was tested in), **also on Macs**: drag the file into the browser window
   (double-clicking opens the default browser, which is Safari on a Mac; Safari is not tested and may ask before saving the data file). Make a bookmark or desktop shortcut.
   If the lab's computers block opening local files, use `node tools/serve.js` from the template folder instead (needs Node.js on that computer) and open http://localhost:8000/.
3. **Downloads:** browser Settings -> Downloads: turn **off** "Ask where to save each file" (otherwise a save dialog appears in front of the participant
   and the file can be lost); choose the download folder (a dedicated folder for the study is best). Note the folder in `PROJECT_STATUS.md`.
4. **Dry run on that computer:** open `index.html?test`, go to the end, check the CSV appears in the folder and opens. Delete it.
5. Before each session: close other programs, turn off notifications and sound alerts, full screen (F11; on a Mac Ctrl+Cmd+F). Use headphones if the study plays sound.

## 4. Each session (for the experimenter; put these lines in a one-page sheet next to the computer)
1. Open the study (or reload on the last screen: F5, on a Mac Cmd+R), type the next participant number from the session log, press Start,
   go full screen (F11, on a Mac Ctrl+Cmd+F), hand over.
2. When the participant calls: check the last screen names the data file; reload for the next participant; write the session in the log.
3. Problem during a session: note it in the log with the number and time; do not reuse the number unless that was decided in advance.

## 5. Data
1. At the end of every session day: copy the new CSV files from each computer's download folder into `data/raw/` on the researcher's computer
   (or straight to institutional storage). Check the number of files matches the session log; flag duplicate participant numbers and missing files.
2. Back up to institutional storage. Delete files from the session computers only after the backup is checked, and only with the researcher's OK.
3. `data/` is git-ignored: never commit data, never upload it elsewhere. Then the `analyze-data` skill.

## Changing the study during data collection
Change and test it in the template folder, bump `studyVersion`, log the change in `materials/decisions.md`, then replace the `study/` folder on
**every** session computer (delete the old one first). Check the `study_version` column in the next files: all computers must run the same version.

## Version history (optional)
GitHub, Vercel and DataPipe are not needed. Offer git (local commits) or a private GitHub repository as a history of the study files, so it is
always clear which version participants saw. Never data.
