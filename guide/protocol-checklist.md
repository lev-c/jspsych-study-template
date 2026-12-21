# What an implementation-ready protocol contains

Claude can build your study from any protocol, but every item below that is missing becomes a question (or a guess).
You do not need this exact format: Word, PDF or Markdown are all fine. Put your protocol in the `protocol/` folder.
Claude uses this checklist to find gaps in your protocol (the `start-study` step).

## 1. Overview
- Research question, hypotheses (which is the primary/confirmatory test), design in one sentence
  (e.g. "2 (Perspective: self vs. other, between) x 2 (Source: A vs. B, within)").

## 2. Design and conditions
- Every factor, its levels, between or within subjects.
- How participants are assigned (balanced rotation is the default), counterbalancing of order and of stimulus-to-condition pairing.
- The resulting list of conditions (the template turns every combination into one numbered condition).

## 3. Participants
- Population, setting (online or in person) and recruitment (Prolific? participant pool?), country, age, language, device (desktop only?), target N analyzed and N recruited, payment, expected duration.
- Exclusion rules (operational: "failed attention check item", "age outside ...", "incomplete").

## 4. Materials: exact wording
- Consent text (or the institution template), general instructions, every stimulus (vignette, image, text) in **each condition version**,
  and the debriefing. Mark bold/italic text. Versions should differ only in the manipulation.

## 5. Measures
For every measure: name, exact item wording, response format (scale length and anchor labels / slider range / free text / select-all / minimum length),
whether items are reverse-keyed, how the score is computed, and whether it is primary, secondary or exploratory.
Include manipulation checks, comprehension checks, attention checks (with the correct answer), demographics (exact question wording and options), and closing items.
Also say, where relevant:
- the instruction line shown above a scale, and labels for every scale point (or only the ends);
- sliders: end labels, start position, whether the number is shown, whether it must be moved before continuing;
- select-all questions: whether an option such as "None of these" excludes the others;
- options that need a follow-up (e.g. "Prefer to self-describe" with a text box);
- which answers are required, minimum lengths or allowed ranges (e.g. age 18-99), and the wording of the message shown when an answer is not accepted;
- what happens when someone fails an attention check (continue, end the study, or exclude/reject later).

## 6. Order of screens
A numbered list from the first screen to the last (device check, consent, instructions, blocks, checks, demographics, debrief), including
which screens appear only in some conditions or only in the pilot. Fixed or randomized item order.

## 7. Data and analysis plan
- Which variables you need in the data file, the planned models/tests, effect sizes, alpha, and how exclusions are applied.

## 8. Practicalities
- Ethics approval (committee, number, status), contact persons, data storage place and retention, online: who owns the accounts
  (GitHub, Vercel, DataPipe, Prolific); in person: which computers, who runs the sessions; planned dates, whether a pilot is planned and how large.
