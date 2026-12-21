---
name: analyze-data
description: Combine downloaded data files, apply the preregistered exclusions, and run the planned analysis (R or Python). Use after data collection or on pilot data when the researcher asks for analysis, data cleaning or a data check.
---

# Data and analysis

1. Data go in `data/raw/` (online: downloaded from the Drive folder DataPipe saves to; in person: copied from the session computers, see `local-study`). Never print participant-level rows to chat beyond what is needed; never commit them.
2. `node tools/combine-data.js` -> `data/all_rows.csv` (one row per screen, all participants). Then reshape in R or Python (ask which the researcher uses; check what is installed):
   keep screens with the relevant `measure`/`position`, one row per participant (or per participant x block for within-subject designs). Write the script to `analysis/` (create it) and keep it re-runnable from raw to results.
   **Scale scores are computed here, not in the study:** item columns hold raw answers (Likert 1..N); reverse-key items as the protocol says
   (N + 1 - x) and compute each score as the protocol defines it (e.g. mean of items); show the researcher the scoring code to check.
3. **Exclusions** exactly as preregistered/in the protocol (use `pilot`, `test_mode`, `simulated`, `attention_pass`, `age`, etc.). Always drop test runs (`test_mode == TRUE`, `pid` starting `local_` or `LIVETEST`, practice participant numbers listed in the session log). Report counts at each step (a flow table).
4. Check: duplicates of `pid` (in person: also against the session log), condition counts, median duration, missing values, out-of-range values.
5. Run the **preregistered** analyses first and label everything else exploratory. Report effect sizes with confidence intervals, not only p-values. Log any deviation from the plan in `materials/decisions.md`.
6. Reliability for each scale (alpha/omega) and descriptive statistics table; figures with the dataviz skill if available.
7. Save outputs in `analysis/output/`; summarize for the researcher in plain words, with what was checked and what was not.
