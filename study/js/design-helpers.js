// Helpers for describing the design in study.js.

// Builds the list of conditions ("sequences") from the factors you list.
// Between-subjects factors AND counterbalancing orders both go here: every combination becomes one
// condition, and participants are assigned to conditions in rotation (DataPipe) so cells stay balanced.
//
//   fullFactorial({ perspective: ["self", "other"], order: ["AB", "BA"] })
//   -> [{seq:1, perspective:"self", order:"AB", code:"self-AB"}, {seq:2, ...}, ... 4 conditions]
//
// Each factor becomes its own column in the data. The last factor varies fastest.
// Reserved names (columns written by the engine or jsPsych) cannot be factor names or question names.
const RESERVED_FACTOR_NAMES = ["seq", "code", "pid", "prolific_pid", "study_id", "session_id", "test_mode", "pilot",
  "study_version", "assignment", "simulated", "start_time", "consent", "consent_rt", "measure", "phase", "rt",
  "trial_index", "trial_type", "time_elapsed", "response", "stimulus",
  "browser", "browser_version", "os", "mobile", "window_width", "window_height"];

function fullFactorial(factors) {
  const names = Object.keys(factors);
  for (const n of names) {
    if (RESERVED_FACTOR_NAMES.includes(n)) throw new Error(`"${n}" is reserved; choose another factor name.`);
    if (!Array.isArray(factors[n]) || factors[n].length < 1) throw new Error(`Factor "${n}" needs a list of levels.`);
  }
  let cells = [{}];
  for (const n of names) cells = cells.flatMap((c) => factors[n].map((level) => ({ ...c, [n]: level })));
  return cells.map((c, i) => ({ seq: i + 1, ...c, code: names.map((n) => c[n]).join("-") }));
}
