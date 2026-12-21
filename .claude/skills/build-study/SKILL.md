---
name: build-study
description: Turn the protocol into the working jsPsych study: write materials.js, study.js and test/checks.js, then test. Use when the researcher asks to build, implement, or update the study from the protocol, or after the protocol changed.
---

# Build (or rebuild) the study from the protocol

Prerequisite: the protocol has been read and the gap check is done (`start-study`). Work in `study/`.

1. **Design -> conditions.** In `study/js/study.js`, set `DESIGN.conditions = fullFactorial({...})`. Between-subjects factors and
   counterbalancing orders (e.g. which stimulus goes with which condition, first/second position) are all factors; every
   combination is one condition. Name factors with short lowercase words (they become data columns). Tell the researcher
   the number of conditions (online: needed in DataPipe; in person with participant numbers: balance is reached every N participants). If the design has random elements within a condition (random item order),
   use `jsPsych.randomization` in `buildTimeline` and store the order in the data via `data` tags.
2. **Wording -> `materials.js`.** Copy consent, instructions, stimuli, item wording, response labels, check questions and
   debriefing verbatim from the protocol. Keep versions identical except for the manipulation. Use `<strong>` where the protocol bolds text.
   Keep the `ui` block (messages) and translate it if the study is not in English; adapt its mentions of Prolific to how participants are
   recruited (remove them for an in-person study). Never leave demo text in.
3. **Screens -> `buildTimeline`.** Follow the protocol's order of screens exactly, written as plain jsPsych trials (the demo shows
   the pattern). Every trial: `data: {measure: "<screen name>", ...tags}`; every survey question: a `name` (it becomes the data column;
   the engine stores Likert as 1..N). Conditional screens: wrap in `{timeline:[...], conditional_function: () => ...}`.
   Repeated blocks (e.g. two vignettes): write a local function that builds one block from its parameters and tags
   (`{phase, position, ...}`) so every row can be traced. Details, other plugins and media: `add-measure`.
4. **Pilot-only items**: guard with `if (CONFIG.pilot)`.
5. **Settings**: `config.js`: `studyName`, `filePrefix` (short, neutral, no spaces), `studyVersion` (date-stamped), `setting` (`"online"` or
   `"local"`, as decided in `start-study`; for local also `localAssignment`, see `local-study`).
6. **Update `study/test/checks.js`** so it verifies: condition-to-stimulus mapping and order for every condition, every
   measure's values within range, conditional screens shown exactly when they should be, required columns present.
   The test must fail if the study is wrong, not just run. (The generic checks in `run-simulation.js` already cover fixed columns,
   unnamed questions, reserved names and Likert coding.)
7. **Run** `node study/test/run-simulation.js`. Fix until it passes. Then `node tools/screenshots.js all`: it clicks through every condition
   in test mode, saves a screenshot of each screen and the test CSV, and reports JavaScript errors, screens that need scrolling on a
   1366x768 laptop, and screens that accept an empty answer. Look at the screenshots (wording, layout, order) and open one CSV.
8. **Sync the documents**: `materials/data-dictionary.md` (every column, coding) and
   `PROJECT_STATUS.md`. Tell the researcher what to look at and what is still a placeholder (consent, debrief; online: completion URL).

Pitfalls: factor and question names must not be engine-reserved (see `RESERVED_FACTOR_NAMES` in `design-helpers.js`); a question `name`
must be unique across the study unless its rows are told apart by tags (`position`/`phase`); a question without a `name` ends up as `Q0`, `Q1`...
(the test flags it); the first consent button must be "I agree".
