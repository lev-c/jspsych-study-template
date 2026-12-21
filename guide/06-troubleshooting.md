# 06 Troubleshooting

| Problem | Likely cause / what to do |
|---|---|
| Blank page when opening the study | A JavaScript error. Open the browser console (F12, on a Mac Cmd+Option+J -> Console) and give Claude the red message. Opening `index.html` directly from the folder works for simulation but use `node tools/serve.js` for normal checks |
| "The study could not be started" | DataPipe could not assign a condition: wrong experiment ID, DataPipe experiment not accepting new data or condition assignment off, or no internet. Check the dashboard |
| "Your responses could not be saved" | DataPipe upload failed: Google Drive not connected/full or access revoked, validation (CSV not allowed), file too large, or experiment inactive |
| Study works locally but not online | Changes are not pushed to GitHub yet, Vercel Root Directory is not `study`, or the newest deployment is not "Ready". Check GitHub shows your commit on `main`, then Vercel's Deployments tab and its log |
| I pushed but the live study did not change | Vercel is connected to a different branch or repository (Settings -> Git: Production Branch must be `main`), or the deployment failed. Open Deployments |
| Vercel asks to log in when participants open the link | Deployment Protection is on for production. Turn it off in Vercel project settings |
| Prolific participants have `local_xxxx` IDs | The Prolific link lacks the URL parameters option, or `?test` was in the link. Fix the Prolific study URL (see `setup-prolific`) |
| Participants not redirected back to Prolific | `completionUrl` empty or wrong in `config.js`, not pushed to GitHub yet, or running in test mode |
| Conditions unbalanced | Rotation balances people who start; dropouts and exclusions unbalance completed counts slightly. Large imbalance: check that DataPipe's number of conditions equals the number of conditions in the study |
| Simulation test fails: "did not finish" | JS error or a screen that cannot be answered by the simulation (e.g. a custom plugin). Ask Claude to look at the console and add `simulation_options` |
| Claude forgot what we did | Say: "Read CLAUDE.md and PROJECT_STATUS.md". If the status is outdated, ask Claude to update it from the project files |
| Vercel blocks the deployment (commit author) | The git identity does not match your GitHub/Vercel account: `git config user.email` in the project, then ask Claude to re-author the commit and push again |
| Vercel preview address asks me to log in | Normal for preview (branch / pull request) addresses; log in to Vercel. The production address must not ask |
| I pushed a mistake to `main` | Vercel -> Deployments -> choose the last good deployment -> Promote to Production; then ask Claude to revert the commit |
| In person: no data file after a session | The participant did not reach the last screen (only completed sessions are saved), or the browser asks where to save files: turn off "Ask where to save each file" in the browser's download settings and check the download folder (see Claude's `local-study` procedure) |
| In person: the start screen refuses the participant number | With assignment by participant number it must be a whole number from 1 up |
| In person: a yellow "Test mode" label appears | The address ends with `?test`: open `index.html` without it for real sessions |
| Participant complains of a problem | Pause the Prolific study, ask them for details (browser, screenshot of the error), check the data file; never ask for passwords |

## Last resort
Ask Claude: "Run the diagnostics: setup check, simulation test, and tell me what fails." Then follow its explanation.
