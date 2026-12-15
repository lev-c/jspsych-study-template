---
name: add-measure
description: Add or change a measure, task or response format in the study: a questionnaire scale, a slider, demographics, an attention/comprehension check, a reaction-time task, images, or a new jsPsych plugin. Use when the protocol needs a screen the study does not have yet.
---

# Add a measure

1. **Source of the items.** Use the protocol's wording. If the researcher names a published scale that is not in the protocol,
   ask them for the items (or the paper). If you reproduce it from memory, say so, cite the source, and ask them to verify items,
   anchors, reverse-keying and scoring against the paper. Never silently invent or paraphrase scale items.
2. **Plain jsPsych.** Screens are ordinary jsPsych trials in `buildTimeline` (`study/js/study.js`); wording goes in `materials.js`.
   Loaded plugins: html-button-response, survey-likert, survey-multi-choice, survey-multi-select, survey-text, html-slider-response.
   Check the plugin's page in the jsPsych docs (https://www.jspsych.org/latest/plugins/list-of-plugins/) for its parameters and data fields
   rather than recalling them.
3. **Data conventions:** every trial gets `data: {measure: "<screen name>", ...tags}`; every survey question gets a `name`, which becomes its
   column (the engine copies each answer into it, Likert as 1..N, select-all joined with "; "). Name items `<scale>_<k>` (e.g. `nfc_1`).
   For plugins without a `response` object (slider, keyboard), copy the value into a named column in `on_finish`. Do not compute scale scores
   or reverse-key in the browser: that belongs in the analysis. Add every column to `materials/data-dictionary.md`.
4. **Conditional screens** (follow-ups depending on an earlier answer): keep the earlier answer in a local variable set in `on_finish`, use
   `{timeline: [...], conditional_function: () => ...}`.
5. **A plugin that is not loaded yet** (reaction time, images, audio, etc.): run `node tools/add-plugin.js <plugin-name>`, add the printed
   `<script>` line to `study/index.html`; if it needs images/audio preloaded, add `plugin-preload` the same way.
6. **Images and media** go in `study/img/` (compressed, webp/jpg; keep each well under 1 MB). Reference them as `img/file.webp`.
7. **Answer checks the plugins do not have** (minimum length, number range, exclusive option, follow-up question): use the recipes below.
   They were tested in a browser. Put any message text in `materials.js`.
8. **`on_load` code must start with a guard** such as `if (!box) return;`: the automated test (data-only simulation) runs `on_load`
   without drawing the screen, so the elements are missing there.
9. **Simulation:** if the default random simulated answer would fail a check, give the trial `simulation_options: {data: {response: {...}}}`
   (see the recipes). To test both branches of a follow-up question, make the simulated answer depend on `cond.seq`.
   `?simulate=visual` stalls on survey-likert pages whose questions have names (a bug in jsPsych's plugin, still in 2.2.0): do not use it.
10. Update `study/test/checks.js`, run `node study/test/run-simulation.js`, then `node tools/screenshots.js` and look at the new screen.

## Recipes (plain jsPsych; adapt names and wording)

**Free text with a minimum length** (the browser shows the message when the participant tries to continue):
```js
{ type: jsPsychSurveyText, questions: [{ name: "why", prompt: M.whyPrompt, rows: 4, required: true }],
  button_label: M.ui.continue, data: { measure: "why" },
  on_load: () => {
    const box = document.querySelector("#jspsych-survey-text-form textarea, #jspsych-survey-text-form input");
    if (!box) return;
    const check = () => box.setCustomValidity(box.value.trim().length >= 20 ? "" : M.ui.tooShort);
    box.addEventListener("input", check); check();
  },
  simulation_options: { data: { response: { why: "A simulated answer that is long enough." } } } }
```

**A whole number in a range** (e.g. age; stored as text, convert in the analysis):
```js
{ type: jsPsychSurveyText, questions: [{ name: "age", prompt: M.agePrompt, columns: 5, required: true }],
  button_label: M.ui.continue, data: { measure: "age" },
  on_load: () => {
    const box = document.querySelector("#jspsych-survey-text-form input");
    if (!box) return;
    Object.assign(box, { type: "number", min: 18, max: 99, step: 1 });
  },
  simulation_options: { data: { response: { age: "34" } } } }
```

**Select-all with an exclusive option** ("None of these" clears the others and the others clear it):
```js
const NONE = M.noneOption;
{ type: jsPsychSurveyMultiSelect, questions: [{ name: "items", prompt: M.itemsPrompt, options: [...M.itemOptions, NONE], required: true }],
  button_label: M.ui.continue, data: { measure: "items" },
  on_load: () => {
    const boxes = [...document.querySelectorAll("#jspsych-survey-multi-select-form input[type=checkbox]")];
    boxes.forEach((b) => b.addEventListener("change", () => {
      if (b.checked) boxes.forEach((o) => { if (o !== b && (b.value === NONE || o.value === NONE)) o.checked = false; });
    }));
  },
  simulation_options: { data: { response: { items: cond.seq % 2 ? [NONE] : [M.itemOptions[0]] } } } }
```

**Follow-up question shown only after a given answer** (e.g. "Prefer to self-describe" -> text box):
```js
let gender = null;
timeline.push({ type: jsPsychSurveyMultiChoice, questions: [{ name: "gender", prompt: M.genderPrompt, options: M.genderOptions, required: true }],
  button_label: M.ui.continue, data: { measure: "gender" },
  on_finish: (data) => { gender = data.response.gender; },
  simulation_options: { data: { response: { gender: cond.seq % 2 ? M.selfDescribe : M.genderOptions[0] } } } });
timeline.push({ timeline: [{ type: jsPsychSurveyText, questions: [{ name: "gender_self", prompt: M.selfDescribePrompt, required: true }],
    button_label: M.ui.continue, data: { measure: "gender_self" } }],
  conditional_function: () => gender === M.selfDescribe });
```

**Slider that must be moved before continuing** (the value is not an object, so copy it into a named column):
```js
{ type: jsPsychHtmlSliderResponse, stimulus: M.likelyPrompt, labels: M.likelyLabels, min: 0, max: 100, slider_start: 50,
  require_movement: true, button_label: M.ui.continue, data: { measure: "likely" },
  on_finish: (data) => { data.likely = Number(data.response); } }
```

