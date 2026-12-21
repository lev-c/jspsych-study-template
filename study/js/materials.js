// ALL participant-facing wording lives here (consent, instructions, stimuli, scale items, messages).
// The demo content below is a PLACEHOLDER so the template runs out of the box. Replace it with the exact
// wording from your protocol. Keep this file and the protocol in sync: Claude copies text FROM the protocol,
// it never writes participant-facing text from scratch unless you ask.
//
// Formatting: text is HTML. Use <p>...</p> for paragraphs and <strong>...</strong> for bold.
// Use US or UK spelling to match your participants.

const MATERIALS = (() => {
  const b = (t) => `<strong>${t}</strong>`;

  // --------------------------------------------------------------------------- generic interface messages
  // Adapt the mentions of Prolific to how participants are recruited; in a local (in-person) study, remove them.
  const ui = {
    continue: "Continue",
    finish: "Finish",
    progress: "Progress",
    saving: "Saving your responses. Please do not close this page.",
    thanks: "You have completed the study. Thank you for taking part!",
    localDone: "Please let the experimenter know that you have finished.", // local (in-person) studies only
    redirecting: "You will now be redirected to Prolific.",
    declined: "<p>You chose not to take part. Thank you for your time. You can close this window now " +
              "(on Prolific, please return your submission).</p>",
    notDesktop: "<p>Sorry, this study can only be completed on a desktop or laptop computer. " +
                "Please open the link again on a computer.</p>",
    windowTooSmall: "<p>Sorry, your browser window is too small for this study. Please try again on a larger screen.</p>",
    resizeWindow: "<p>Please make your browser window larger (or maximize it) so that the study is displayed correctly.</p>",
    resizeFail: "I cannot make the window larger",
    startError: "<p>Sorry, the study could not be started. Please do not try again. " +
                "Please contact the researchers (see the study description on Prolific).</p>",
    saveError: "<p>Sorry, your responses could not be saved. Please do not close this page. " +
               "Contact the researchers and mention your Prolific ID.</p>",
  };

  // --------------------------------------------------------------------------- consent
  // PLACEHOLDER. Replace with your ethics-approved consent text (see the consent-debrief skill).
  // The FIRST button must be the "I agree" button.
  const consent =
    `<h2>Information and consent</h2>` +
    `<p>${b("This is placeholder consent text.")} Replace it with the text approved by your ethics committee.</p>` +
    `<p>It should cover: who runs the study and who to contact, what participants will do, how long it takes, ` +
    `payment, that taking part is voluntary and can be stopped at any time, what data are collected and where ` +
    `they are stored, who can access them, and how long they are kept.</p>`;
  const consentOptions = ["Yes, I agree to take part.", "No, I do not agree to take part."];

  // --------------------------------------------------------------------------- instructions
  const instructions =
    "<p>In this study you will read two short situations and answer some questions about each of them. " +
    "There are no right or wrong answers. We are interested in your personal opinion.</p>";

  // --------------------------------------------------------------------------- response scales
  // One label per scale point, shown under the point (HTML allowed).
  const agreePreamble = "<p>Please indicate how much you agree with each statement.</p>";
  const agree7 = [
    "1<br>Strongly disagree", "2", "3", "4", "5", "6", "7<br>Strongly agree",
  ];

  // --------------------------------------------------------------------------- stimuli (demo)
  // One entry per scenario and per "viewpoint" version. Versions should differ ONLY in the manipulated element.
  const scenarios = {
    laptop: {
      self: `<p>You need a new laptop for your studies. Several models would all be suitable. You compare ` +
            `reviews and then ${b("you")} decide to buy a mid-priced model.</p>`,
      other: `<p>A person you know needs a new laptop for their studies. Several models would all be suitable. ` +
             `They compare reviews and then ${b("they")} decide to buy a mid-priced model.</p>`,
    },
    holiday: {
      self: `<p>You are planning a week-long holiday. Several destinations would all be suitable. You read ` +
            `travel blogs and then ${b("you")} decide to go to the coast.</p>`,
      other: `<p>A person you know is planning a week-long holiday. Several destinations would all be suitable. ` +
             `They read travel blogs and then ${b("they")} decide to go to the coast.</p>`,
    },
  };

  // --------------------------------------------------------------------------- measures (demo)
  // Scale items may depend on the condition: pass the factor values (e.g. viewpoint) and return the text.
  const trustItems = (viewpoint) => viewpoint === "self"
    ? ["I trust the decision I made.", "I am confident that my decision is a good one.", "I believe my decision was the right one."]
    : ["I trust the decision this person made.", "I am confident that their decision is a good one.", "I believe their decision was the right one."];

  const demographics = {
    age: "How old are you? (Please enter a whole number.)",
    gender: {
      name: "gender", prompt: "What is your gender?",
      options: ["Woman", "Man", "Non-binary", "Prefer not to say"],
    },
  };

  const attention = {
    prompt: "Attention check: to show that you are reading carefully, please select \"Strongly disagree\" below.",
    options: ["Strongly disagree", "Disagree", "Neither agree nor disagree", "Agree", "Strongly agree"],
    correct: "Strongly disagree",
  };

  // --------------------------------------------------------------------------- debriefing
  // PLACEHOLDER. Explain the real purpose, any deception, and give contacts.
  const debrief =
    `<h2>Thank you</h2><p>${b("This is placeholder debriefing text.")} Explain the purpose of the study and any ` +
    `aspects that were not fully described at the start, and give the researchers' contact details.</p>`;

  return { ui, consent, consentOptions, instructions, agreePreamble, agree7, scenarios, trustItems, demographics, attention, debrief };
})();
