// Study settings. Everything you normally change before a pilot or launch is here.
// (Participant-facing wording lives in materials.js; the design and screen order in study.js.)

const CONFIG = {
  studyName: "Demo study",              // internal name, never shown to participants
  filePrefix: "demo",                   // start of every data file name: demo_<pid>_seq<N>_<random>.csv
  studyVersion: "demo-v1",              // stored in every data row; change it whenever the study changes
  pilot: true,                          // true = pilot. study.js can use CONFIG.pilot to add pilot-only items.

  // DataPipe (saves the data). null = test mode (data are downloaded as CSV, nothing is sent anywhere).
  // Use a SEPARATE DataPipe experiment for the pilot and for the main study.
  datapipeExperimentId: null,

  // Prolific completion link, e.g. "https://app.prolific.com/submissions/complete?cc=ABC123".
  // null = no redirect (the participant just sees a thank-you screen).
  completionUrl: null,

  desktopOnly: true,                    // turn away phones/tablets
  minWindow: { width: 1000, height: 600 }, // minimum browser window (pixels) when desktopOnly is true
  redirectDelayMs: 2000,                // pause on the thank-you screen before redirecting to Prolific
};
