---
name: deploy-vercel
description: Online studies - put the study online and publish changes. Vercel is connected to the researcher's GitHub repository and deploys automatically on every push; this skill creates the repository, guides the one-time Vercel connection, and handles every later "deploy" as commit + push. Use when the researcher wants to publish/host/deploy/update the live study or a deployment fails. Not needed for in-person studies (local-study).
---

# Deploy = push to GitHub (Vercel does the rest)

Only for online studies. In-person studies run from the `study/` folder on the session computers (`local-study`); there GitHub is optional, as a version history.
GitHub + Vercel is the recommended host. Any static host can serve the `study/` folder (GitHub Pages, Netlify, university web space); if the researcher
prefers one, help with that instead: the study needs no build step, only the files of `study/` at the site's root, and DataPipe works from any address.

`study/` is a static website (no build step). **Vercel watches the GitHub repository and publishes automatically**: a push or merge to the production
branch (`main`) updates the live site; pushes to other branches and pull requests get preview URLs. This is the recommended route: always offer it first.
Deploying directly (Vercel CLI or Vercel tools) is possible when the researcher wants it (see the last section); those commands ask for approval (`.claude/settings.json`). Read `guide/04-github-and-vercel.md`; the researcher has it too.

## One-time setup
Researcher-owned accounts: GitHub, Vercel (sign up with GitHub). Free Hobby plan is for non-commercial use; follow the institution's rules if a team account is required.
1. **Identity:** `git config user.name` / `user.email`; ask the researcher and set repo-local if empty (Vercel can block commits from an unrecognized identity).
2. **Repository:** if not a git repo: `git init -b main`. Check `git status` shows no data/CSV files (`.gitignore` covers `data/` and `*.csv`) and no secrets. Ask, then make the first commit.
3. **Private GitHub repo with a neutral name** (never the hypothesis): `gh repo create <name> --private --source . --push` if `gh` is installed and logged in; otherwise guide:
   github.com -> New repository (Private, no README) -> then `git remote add origin <url>` and `git push -u origin main`. Ask before pushing.
4. **Connect Vercel (researcher, in the browser; guide numbered, one step at a time):** vercel.com -> Add New... -> Project -> select the repo (grant access to this repo only)
   -> **Root Directory = `study`** -> Framework Preset **Other** -> leave build/output empty -> Deploy. Settings -> Git: Production Branch = `main`.
   Project name = the participant-visible address `<name>.vercel.app`: neutral (Settings -> General).
5. **Verify the live site** (private window, `?test` appended): loads without a Vercel login (otherwise Settings -> Deployment Protection: off for production); title neutral; condition picker appears;
   `/lib/jspsych.min.js` returns 200; no console errors. Record the URL in `PROJECT_STATUS.md`.

## Every later change ("deploy")
1. Tests pass (`node study/test/run-simulation.js`) and the change was looked at in test mode.
2. Show the researcher `git status` / `git diff --stat`; make sure nothing sensitive is staged. **Ask**, then commit (clear message; end with the attribution line from the session instructions) and push.
3. Tell the researcher to check Vercel's Deployments tab (or GitHub's commit check mark) until the newest deployment is **Ready**; if Vercel tools are available, check the deployment state and build log yourself. Then re-verify the live URL with `?test`.
4. If it fails: read the build log; typical causes: wrong Root Directory, unrecognized commit author, a missing file. Fix, commit, push again.

## After launch (participants are running)
Pushing to `main` changes the live study immediately. Work on a branch (`git switch -c fix-<topic>`), push it, test the **preview URL** with `?test`, and only after the researcher agrees merge
(pull request on GitHub, or `gh pr create` / `gh pr merge` with their approval). Bump `studyVersion` on the branch **before** merging (otherwise the change goes live with the old version label) and log the change in `materials/decisions.md`. Prefer pausing the Prolific study during a change.
Preview URLs require the researcher's Vercel login; never give a preview URL to participants.

## Rollback
Vercel -> Deployments -> last good deployment -> Promote to Production (researcher clicks). Then revert the bad commit on `main` (ask first) so the repository matches the live site.

## Direct deploy (only when the researcher asks for it)
Possible, but explain first: the live site will not match GitHub; the next push to `main` replaces it; there is no commit recording what participants saw.
Prefer it only for a quick one-off (e.g. no GitHub account yet). Steps: tests pass -> ask -> `vercel login` (researcher, in the terminal) -> `vercel link` to the
existing project -> `vercel` for a preview, `vercel --prod` for the live site (deploy the `study` folder: check the project's Root Directory setting and that the
preview shows the study, not a file list) -> verify with `?test` -> commit and push the same files so GitHub matches. After launch, never deploy directly to production
without the researcher's explicit go-ahead for that specific change.
