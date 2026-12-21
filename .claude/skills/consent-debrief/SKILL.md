---
name: consent-debrief
description: Prepare the consent form, debriefing text and participant-facing study description (Prolific or other recruitment text). Use when the researcher needs consent/debrief text, ethics wording, a data-protection statement, or when the study's data collection has changed.
---

# Consent, debriefing and study description

The ethics committee's wording rules. Your job is to draft from the researcher's institutional template and make the text
**match what the study really collects**; the researcher gets approval.

1. Ask for the institution's consent template and the ethics approval status. Work from that, not from scratch. Save drafts in `materials/`
   (Markdown, or a Word copy: never overwrite the researcher's original). Mark changed passages and open decisions clearly.
2. **Consent must state:** who runs the study (institution, contacts, ethics committee and number); purpose in neutral terms; what participants
   do and how long it takes; payment; voluntary participation and right to stop at any time (and what happens to data from stopped sessions:
   this template saves only COMPLETED sessions); risks/benefits; every data type collected (Prolific ID if recruited there, demographics, sensitive categories such as
   political views or ethnicity, device information the engine records: browser, OS, window size); where data are stored (online: DataPipe -> the
   university Google Drive; in person: a file on the session computer, then institutional storage), who can access them, how long, whether they will be anonymized and shared (and where); how to request deletion;
   data-protection officer and privacy notice if GDPR or similar applies; contact for complaints.
3. **Neutral titles.** The consent title, recruitment title and page title should not reveal the manipulation (e.g. do not name the manipulated factor or the expected effect).
4. The first button in `MATERIALS.consentOptions` is "I agree"; the second ends the study with `ui.declined`. Put the final text into
   `study/js/materials.js` and keep one copy in `materials/consent.md`.
5. **Debriefing:** explain the real purpose and any aspect not disclosed, state that data will not be used if participants object (if true),
   give contacts and, if relevant, resources. Keep the consent's time estimate consistent with the pilot's measured median time.
6. **Recruitment text**: for Prolific `materials/prolific-description.md`; for a participant pool, poster or email, the same content in the form it needs:
   short neutral description, real time estimate, payment or credit, requirements (and for in-person studies: place and how to book a session).
7. Anything that changes data collection later (new questions) requires updating consent AND ethics: flag it.
