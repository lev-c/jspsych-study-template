---
name: setup-prolific
description: Create and configure the Prolific study (screening, link with participant ID, completion redirect, payment, time) and connect it to the study site. Use when the researcher wants to recruit through Prolific, pilot or launch on Prolific, or fix participant ID / completion problems. Prolific is one option for online studies, not a requirement.
---

# Prolific setup

Only when the researcher recruits through Prolific (the recommended platform for online studies; the engine reads its IDs automatically).
Other sources work too: a participant pool (e.g. SONA), a mailing list or another panel gets the plain study link; add `?pid=<their ID>` if the platform
can insert an ID into the link, and set `completionUrl` if it gives a fixed return link. A return link that must contain the participant's ID needs a
small change to `engine.js`: ask first. In-person studies need no recruitment platform in the study (`local-study`).

The researcher does the clicks in app.prolific.com (a researcher account with funds is needed); you prepare the texts and values and verify the wiring.
Prolific's interface and policies change: check their current help pages (researcher help center) for payment minimums, attention-check/rejection
policy and how to pause/stop a study, and follow the screen if it differs.

1. **Prepare** `materials/prolific-description.md` with the `consent-debrief` skill: neutral internal title vs. public title, short description,
   real time estimate (from the pilot), payment, requirements (device: desktop/laptop; language; any screeners from the protocol).
2. **Create the study** (New study -> "My study is hosted on another website"). Public title/description as prepared. **Study URL**: the Vercel production URL
   (`https://<name>.vercel.app/`). In the URL-parameters option choose "I'll use URL parameters": Prolific then appends `PROLIFIC_PID`, `STUDY_ID`
   and `SESSION_ID`; the engine reads them automatically and stores them (`prolific_pid`, `study_id`, `session_id`; `pid` = PROLIFIC_PID).
   Never put `?test` or `?seq=` in the Prolific URL.
3. **Completion:** choose redirect with a completion URL ("We'll redirect them using a URL"). Prolific shows a link like
   `https://app.prolific.com/submissions/complete?cc=XXXXXXX`. Put it in `study/js/config.js` -> `completionUrl`, commit and push (Vercel then publishes it). The study redirects
   only after the data are saved.
4. **Audience:** screeners from the protocol (country, age, language, device), sample size (a few more than the analysis target to cover exclusions), allowed
   participation (exclude participants of earlier related studies: use Prolific's "previous studies" filter), device compatibility = desktop.
5. **Pricing and time:** Prolific enforces a minimum hourly pay; use the pilot's median time, not a guess. Prolific shows the cost including fees and VAT before publishing.
6. **Preview** the study from Prolific (it opens the link); check the ID arrives (use a test run on the live URL with
   `?test&PROLIFIC_PID=TEST123`, which stays in test mode and shows `pid` in the CSV).
7. **Pilot first** (see `go-live`). Publish only after the researcher confirms. After publishing, watch the first submissions: completion rate, median time, data files arriving.
8. **Approving/rejecting**: decide the rules in advance (prefer the preregistered exclusions; Prolific restricts rejection to clear cases such as failed pre-announced attention checks).
   Reject nobody automatically from this template's data; the researcher decides.
9. Record study IDs, price, N, and date in `PROJECT_STATUS.md`. Never store participant IDs in git.
