# 01 Install the tools (once, about 20 minutes)

Works on Windows and macOS. Check at any time which tools are missing: open a terminal in the project folder and run `node tools/setup-check.js`.
**A terminal** is a window for typing commands. Easiest: in VS Code, Terminal -> New Terminal (it opens in the project folder). Outside VS Code:
Windows: PowerShell; Mac: the Terminal app (Applications -> Utilities -> Terminal).

1. **Visual Studio Code**: https://code.visualstudio.com (free). Install, open.
2. **Claude**: you need a Claude subscription (claude.ai). In VS Code open the Extensions panel (square icon), search **Claude Code**, install the one by
   Anthropic, then click the Claude icon in the sidebar and sign in. (Instructions can change; Anthropic's Claude Code documentation has the current steps.)
3. **Node.js** (LTS version): https://nodejs.org. Runs the helper tools and tests. Mac: download the macOS installer (.pkg) and run it.
4. **Git**: Windows: https://git-scm.com (keep the default options; this also installs "Git Bash").
   Mac: type `git --version` in a terminal; if Git is missing, the Mac offers to install Apple's "Command Line Tools": click Install
   (or type `xcode-select --install`). Then tell Git who you are, in a terminal:
   ```
   git config --global user.name "Your Name"
   git config --global user.email "the-email-you-use-on-GitHub@example.edu"
   ```
5. **Google Chrome** (or Edge): used for testing. https://www.google.com/chrome (Mac: drag it into the Applications folder). The tests do not use Safari.
6. *(Optional, online studies: makes publishing easier)* **GitHub CLI**: https://cli.github.com, then `gh auth login`.
   The GitHub CLI lets Claude create the repository for you; without it you create it on github.com (Claude tells you what to click). You do **not** need the Vercel CLI: Vercel publishes from GitHub by itself ([04-github-and-vercel.md](04-github-and-vercel.md)); it is only needed if you want Claude to publish directly to Vercel.

Then read [02-working-with-claude.md](02-working-with-claude.md), and look at [03-accounts.md](03-accounts.md) early: for an online study create the accounts in good time (Prolific funding and ethics approval can take days).
The lab computers of an in-person study need only Chrome or Edge.

## Open your project

1. Copy the whole template folder to where your study should live; rename it. Avoid cloud-synced folders that may lock files (OneDrive often works but can slow Git; on a Mac, Desktop and Documents may be synced by iCloud Drive
   and files can be moved to the cloud: a folder in your home folder, e.g. `~/studies`, is safer).
2. VS Code -> File -> Open Folder -> choose it. Click "Yes, I trust the authors" if asked.
3. Open the Claude panel. Check it works: ask "What is in this project?".
4. In the Claude panel, the **permission mode** controls how much Claude does without asking. Start with the default (it asks before editing files or running commands) until you are comfortable.
