---
name: test-study
description: Test the study: automated simulation of every condition, visual walk-through, data-file check and timing. Use after any change to the study, before a pilot, and before launch.
---

# Test the study

1. **Automated:** `node study/test/run-simulation.js`. All conditions must pass; a JavaScript error is printed with its file and line.
2. **Screenshots:** `node tools/screenshots.js all` (screens in `study/test/output/screens/`). Fix every JavaScript error, screen that needs
   scrolling and screen that accepts an empty answer it should not. It answers generically, so a follow-up screen appears only if its
   answers trigger it: check those by hand.
3. **Walk through** at least one condition per between-subjects cell yourself or with the researcher in test mode (`?test&seq=N`). Look at: wording vs. protocol, bolding,
   button labels, screen order, progress bar, layout at 1366x768, the conditional screens, validation messages (try submitting an empty answer),
   the consent "No" path, and the thank-you screen. In person (`setting: "local"`): also one session without `?test` (start screen, participant number, end screen, file). The researcher's own look in a real browser is the final check.
   (Do not rely on `?simulate=visual`: jsPsych's survey-likert plugin cannot click through pages whose questions have names.)
4. **Compare versions:** diff the texts of conditions that should differ only in the manipulation.
5. **Data file:** run test mode to the end (a CSV downloads). Open it: one row per screen, every answer in its own column, factor columns correct,
   no `undefined`/empty where a value is expected. Compare with `materials/data-dictionary.md`.
6. **Timing:** time a careful read-through and compute `time_elapsed` from the CSV; compare with the time promised in consent and on Prolific.
7. **End-to-end where it will run.** Online (after DataPipe and the site are set up, see `go-live`): one real run on the live URL with
   `?seq=1&pid=LIVETEST-delete-me`, confirm the file appears in the Drive folder, then delete it. In person: the dry run on every session computer (`local-study`).
8. Report what you tested, what passed, what you did not test. Update `PROJECT_STATUS.md`.
