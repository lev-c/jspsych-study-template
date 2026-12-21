# Data dictionary

Every column in the data files. Claude keeps this in sync with `study/js/study.js` (see `build-study`).
Fixed columns on every row: pid, prolific_pid, study_id, session_id, study_version, pilot, test_mode, seq, code,
one column per design factor, assignment (url | datapipe | participant-number | test-picked | test-random | random), simulated,
start_time, consent, consent_rt, browser, browser_version, os, mobile, window_width, window_height.
In person (`setting: "local"`), `pid` is the participant number (or ID) typed by the experimenter; `prolific_pid`, `study_id`, `session_id` are empty.
Per screen (added by jsPsych): `measure` (screen name), `phase`, `rt`, `time_elapsed`, `trial_index`, `trial_type`, `plugin_version`, `stimulus`,
`response` (the plugin's raw answer), and plugin-specific columns such as `question_order`, `slider_start`.
**Use the named answer columns, not `response`:** in `response` Likert answers are 0..N-1 (jsPsych's coding); the named columns are 1..N.
Every named survey question also has its own column (Likert stored 1..N, select-all joined with "; "). Scale scores are computed in the analysis, not stored.

| Column | Screen (measure) | Values / coding | Notes |
|---|---|---|---|
| trust_1 .. trust_3 | trust | 1-7 (1 = strongly disagree) | demo |
| attention, attention_pass | attention | option text; true if the instructed option was chosen | demo |
| age | age | text as typed | demo |
| gender | gender | option text | demo |
