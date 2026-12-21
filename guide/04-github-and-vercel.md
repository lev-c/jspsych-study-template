# 04 GitHub and Vercel: how your study goes online

> Online studies only. In-person studies run from the `study` folder on the lab computers; Claude's `local-study` procedure covers them.

**The recommended way: Vercel watches your GitHub repository. When a new version arrives on GitHub, Vercel publishes it automatically.**
Claude edits files on your computer; **you** approve the commit and push to GitHub; Vercel does the rest.

```
Claude edits files  ->  you test locally  ->  commit + push to GitHub  ->  Vercel builds and publishes by itself  ->  the live address updates (about a minute)
        (your computer)                          (you say "yes")                  (no action needed)
```

## Words
- **Commit**: save a snapshot of your changes with a short message ("Fix wording of item 3").
- **Push**: send the commits from your computer to GitHub.
- **Branch**: a separate line of work. `main` is the main one: **whatever is on `main` is the live study.**
- **Pull request (PR)**: a request on GitHub to merge a branch into `main`. Merging it = going live.
- **Preview deployment**: Vercel also publishes every other branch / pull request at its own temporary address, so you can try changes before they go live.

## One-time setup (Claude guides you; about 15 minutes)
1. Create the accounts ([03-accounts.md](03-accounts.md)). On Vercel use **Continue with GitHub**.
2. **Put the project on GitHub as a private repository** with a neutral name (not your hypothesis). Ask Claude: "Create the git repository and push it to a new private GitHub repository."
   Claude checks that no participant data is included, asks you before committing and pushing, and checks that your Git name and email are set.
3. **Connect Vercel to the repository** (only you can do this, in the browser):
   - vercel.com -> **Add New... -> Project** -> pick your repository -> Import (Vercel will ask for permission to read your GitHub repositories; you can limit it to this one).
   - **Root Directory: `study`** (click Edit next to it). This matters: only the `study` folder is the website.
   - Framework Preset: **Other**. Leave build command and output directory empty. Click **Deploy**.
   - **Production Branch** = `main` (the default; Settings -> Git shows it).
4. Choose a **neutral project name** (Settings -> General): it becomes the address participants see (`<name>.vercel.app`).
5. Check the live address **in a private/incognito window** with `?test` at the end: it must open without a Vercel login and show the condition picker. If it asks for a login,
   turn off Deployment Protection for production (Project -> Settings -> Deployment Protection).

## Daily routine
1. Ask Claude for a change; Claude edits and runs the tests.
2. You look at it locally (`?test`).
3. Say: "Commit this with a clear message and push." Claude shows what changed and asks you to confirm.
4. Open the project's **Deployments** tab on vercel.com. When the newest deployment says **Ready**, the live study has changed. (Claude can also check this for you if you tell it.)

## Before the study goes live: just use `main`
While you are still building, committing straight to `main` is fine: nobody is taking part yet.

## Once participants are taking part: use a branch
A push to `main` changes the live study **immediately**, even in the middle of someone's session. After launch:
1. Ask Claude: "Make this change on a new branch called fix-wording and push it."
2. Vercel publishes the branch at a **preview address** (shown on GitHub's pull request and in Vercel's Deployments). Open it with `?test` and check.
   Preview addresses are protected by your Vercel login; that is normal. Do **not** use a preview address with a real DataPipe experiment for real participants.
3. **Before merging**, change `studyVersion` in `config.js` on the branch (Claude does this), so the data show which version each participant saw.
4. Only when it is right: on GitHub open the pull request and **Merge**; Vercel publishes it.
Mid-study changes to anything participants see should be rare, logged in `materials/decisions.md`, and ideally paused in Prolific first.

## Undo a mistake
Vercel keeps every earlier deployment: Deployments tab -> pick the last good one -> **Promote to Production** (or "Instant Rollback"). Then ask Claude to revert the bad commit on `main` so GitHub and the live site agree again.

## Publishing directly to Vercel (possible, not recommended)
You can ask Claude to publish straight to Vercel, without GitHub (it needs the Vercel command-line tool and your Vercel login, and asks you first).
The catch: the live study then differs from what is on GitHub, the next push to `main` replaces it, and there is no record of which version participants saw.
Use it only for a quick one-off, and ask Claude to commit and push the same files afterwards.

## What goes to GitHub, what does not
- Goes: the study files, protocol, consent, guide, tools.
- Never: participant data (`data/` is excluded by `.gitignore`), passwords or tokens. The repository must stay **private**.
- The Prolific completion link and DataPipe experiment ID are in `study/js/config.js` and therefore in the repository: they are not passwords, but keep the repository private.

## Common problems
See [06-troubleshooting.md](06-troubleshooting.md): deployment not "Ready", Vercel blocked because the commit author is unknown, wrong Root Directory.
