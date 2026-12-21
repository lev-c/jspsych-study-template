// Study settings. Everything you normally change before a pilot or launch is here.
// (Participant-facing wording lives in materials.js; the design and screen order in study.js.)

const CONFIG = {
  studyName: "Demo study",              // internal name, never shown to participants
  filePrefix: "demo",                   // start of every data file name: demo_<pid>_seq<N>_<random>.csv
  studyVersion: "demo-v1",              // stored in every data row; change it whenever the study changes
  pilot: true,                          // true = pilot. study.js can use CONFIG.pilot to add pilot-only items.

  // Where participants take part:
  //   "online" = over the internet: the study is published on a website and DataPipe saves the data (settings below).
  //   "local"  = in person, on a computer you control (lab, classroom, field laptop): the study is opened from this
  //              folder, an experimenter types the participant number, and the data file is saved in that computer's
  //              download folder. No internet, DataPipe, GitHub, Vercel or Prolific needed.
  setting: "online",

  // Local studies only: how conditions are assigned.
  //   "participant-number" = participants 1, 2, 3 ... go through conditions 1..N in turn (balanced); the experimenter types the number.
  //   "random"             = a random condition for each participant; the experimenter types any participant ID.
  localAssignment: "participant-number",

  // Online studies: DataPipe (saves the data). null = test mode (data are downloaded as CSV, nothing is sent anywhere).
  // Use a SEPARATE DataPipe experiment for the pilot and for the main study.
  datapipeExperimentId: null,

  // Online studies: completion link of the recruitment platform, e.g. Prolific's "https://app.prolific.com/submissions/complete?cc=ABC123".
  // null = no redirect (the participant just sees a thank-you screen).
  completionUrl: null,

  desktopOnly: true,                    // turn away phones/tablets
  minWindow: { width: 1000, height: 600 }, // minimum browser window (pixels) when desktopOnly is true
  redirectDelayMs: 2000,                // pause on the thank-you screen before the completion redirect
};
