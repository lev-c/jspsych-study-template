// THE STUDY-SPECIFIC FILE: the design (conditions) and the order of screens, written in plain jsPsych
// (https://www.jspsych.org). This is the file Claude rewrites when it turns your protocol into a study.
// The demo below is a 2 (viewpoint: self vs. other, BETWEEN subjects) x 2 (order of two scenarios,
// counterbalanced WITHIN subjects) design = 4 conditions. Each participant rates both scenarios.
//
// Contract with the engine (engine.js): this file must define the global constant DESIGN with
//   conditions      list of conditions (use fullFactorial); each has seq (1..N), code, and one property per factor
//   describe(cond)  (optional) readable label, used in the test-mode condition picker
//   buildTimeline({cond, jsPsych, pid, M, CONFIG})  returns the array of jsPsych trials for this participant
// In DataPipe, set the number of conditions to DESIGN.conditions.length.
//
// Data conventions: give every trial data.measure (the screen's name) and give every survey question a
// `name`: the engine then stores each answer in a column of that name (Likert as 1..N). Use extra data
// fields (phase, position, scenario...) so every row can be traced to what the participant saw.

const DESIGN = {
  conditions: fullFactorial({
    viewpoint: ["self", "other"],   // between subjects
    order: ["laptop_first", "holiday_first"], // counterbalancing of the two scenarios
  }),

  describe: (c) => `${c.viewpoint} · ${c.order}`,

  buildTimeline({ cond, M }) {
    const timeline = [];
    const page = (measure, html, data = {}) => ({
      type: jsPsychHtmlButtonResponse, stimulus: html, choices: [M.ui.continue], data: { ...data, measure },
    });

    // 1. Instructions
    timeline.push(page("instructions", M.instructions, { phase: "intro" }));

    // 2. Two scenarios, in the order given by the condition, each followed by the trust items
    const scenarioOrder = cond.order === "laptop_first" ? ["laptop", "holiday"] : ["holiday", "laptop"];
    scenarioOrder.forEach((scenario, i) => {
      const tags = { phase: "scenario", position: i + 1, scenario };
      timeline.push(page("scenario", M.scenarios[scenario][cond.viewpoint], tags));
      timeline.push({
        type: jsPsychSurveyLikert,
        preamble: M.agreePreamble,
        questions: M.trustItems(cond.viewpoint).map((prompt, k) => ({ prompt, name: `trust_${k + 1}`, labels: M.agree7, required: true })),
        button_label: M.ui.continue,
        data: { ...tags, measure: "trust" },
      });
    });

    // 3. Attention check and demographics
    timeline.push({
      type: jsPsychSurveyMultiChoice,
      questions: [{ name: "attention", prompt: M.attention.prompt, options: M.attention.options, required: true }],
      button_label: M.ui.continue,
      data: { phase: "end", measure: "attention" },
      on_finish: (data) => { data.attention_pass = data.response.attention === M.attention.correct; },
    });
    timeline.push({
      type: jsPsychSurveyText,
      questions: [{ name: "age", prompt: M.demographics.age, columns: 5, required: true }],
      button_label: M.ui.continue,
      data: { phase: "end", measure: "age" },
      simulation_options: { data: { response: { age: "34" } } },
    });
    timeline.push({
      type: jsPsychSurveyMultiChoice,
      questions: [{ name: "gender", prompt: M.demographics.gender.prompt, options: M.demographics.gender.options, required: true }],
      button_label: M.ui.continue,
      data: { phase: "end", measure: "gender" },
    });

    // 4. Debriefing (last screen; the engine saves the data when the study finishes)
    timeline.push({ type: jsPsychHtmlButtonResponse, stimulus: M.debrief, choices: [M.ui.finish], data: { phase: "debrief", measure: "debrief" } });
    return timeline;
  },
};
