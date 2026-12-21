---
name: setup-datapipe
description: Online studies - guide the researcher through setting up DataPipe (pipe.jspsych.org), which saves the study's data files and assigns conditions, and wire the experiment ID into the study. Use when an online study needs to save data, or the researcher asks about DataPipe, online data storage or online condition assignment. Not needed for in-person studies (local-study).
---

# DataPipe setup

Only for online studies (`setting: "online"`). In-person studies save files on the session computer instead (`local-study`). DataPipe is the
recommended way for an online study to save data; if the researcher wants another (own server, JATOS, Pavlovia), that needs changes to `engine.js`:
explain the work and ask first.

DataPipe is a free service from the jsPsych team that receives each participant's finished data file from the browser and writes it to the researcher's **university Google Drive**, and also hands out conditions in rotation. The researcher does the clicks; you guide one step at a time and
verify the result. Dashboard options change over time: if the screen differs from these steps, follow the screen and tell the researcher.

1. Ask who owns the account (use the researcher's institutional account, not a personal one if the lab will need access later).
2. Go to https://pipe.jspsych.org, sign in. **Connect Google Drive, using the researcher's UNIVERSITY Google account** (not a personal Gmail): this keeps the data under the institution's
   data-protection rules and lets the lab keep access. Before connecting, have them create a study folder in that Drive. The consent form must state that data are stored on the
   university's Google Drive. If their university blocks third-party app access to Drive, they may need IT to allow it; tell them to ask IT rather than switch to a personal account.
3. **Create an experiment** (name it neutrally, e.g. "<short name> pilot"). Choose the Drive folder.
4. On the experiment page (labels as in DataPipe's docs; they may change): **Accept new data** on; **Data validation**: allow CSV;
   **Condition assignment** on, with the number of conditions = `DESIGN.conditions.length` (tell them the number from `study.js`). If the
   dashboard has no number-of-conditions field, stop and check DataPipe's docs: the engine maps DataPipe's number onto the study's conditions
   with `% N`, which is balanced only if DataPipe counts through a multiple of N.
5. Copy the **experiment ID** into `study/js/config.js` -> `datapipeExperimentId`. Ask the researcher to paste it to you; it is not a password but treat it as private.
6. **Pilot and main study use separate experiments** (separate counters and folders). After the pilot: create a new experiment, put its ID in config.
7. **Check the flow after the Vercel site is live (pushed to GitHub)** (see `deploy-vercel`): live run with `?seq=1&pid=LIVETEST-delete-me`; the file `<prefix>_LIVETEST-delete-me_seq1_xxxxxx.csv`
   must appear in the Drive folder; open it; delete it afterwards. Note: a run WITHOUT `?seq=` uses one rotation slot.
8. Behavior to know: data are sent only when the participant finishes (`stream:false`); dropouts leave no file. If the upload fails, the participant sees an
   error screen; if assignment fails the study does not start (deliberate). DataPipe has usage/rate limits: check the dashboard for the current limits
   against the planned N.
9. Record in `PROJECT_STATUS.md`: experiment name/ID (pilot/main), Drive folder, who has access.
