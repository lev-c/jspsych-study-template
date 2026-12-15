// Study-specific checks, run by test/run-simulation.js for EVERY condition (generic checks of the data
// conventions are in run-simulation.js). Claude updates this file whenever the study changes, so that the test
// knows what a correct data set looks like.
// rows = all data rows of one simulated participant; cond = {seq, code, ...factors}.
// Return a list of problem descriptions (an empty list = OK).

const likert7 = (v) => Number.isInteger(v) && v >= 1 && v <= 7;
const val = (rows, key, where = () => true) => rows.filter(where).find((r) => r[key] !== undefined && r[key] !== null)?.[key];

module.exports = function check(rows, cond) {
  const problems = [];
  const scenarios = rows.filter((r) => r.measure === "scenario").map((r) => r.scenario);
  const expected = cond.order === "laptop_first" ? ["laptop", "holiday"] : ["holiday", "laptop"];
  if (JSON.stringify(scenarios) !== JSON.stringify(expected)) problems.push(`scenario order ${scenarios} != ${expected}`);

  for (const pos of [1, 2]) {
    for (const k of ["trust_1", "trust_2", "trust_3"]) {
      const v = val(rows, k, (r) => r.position === pos);
      if (!likert7(v)) problems.push(`position ${pos}: ${k} = ${v}`);
    }
  }
  for (const k of ["attention", "age", "gender"]) if (val(rows, k) === undefined) problems.push(`missing ${k}`);
  if (typeof val(rows, "attention_pass") !== "boolean") problems.push("missing attention_pass");
  return problems;
};
