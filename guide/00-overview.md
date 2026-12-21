# 00 Overview: how the pieces fit

## The idea in one picture

Your study runs **online** (participants use their own computer) or **in person** (on computers you control: lab, classroom, field laptop).
Claude asks which at the start. For an in-person study you need only the first two rows of this table: no DataPipe, GitHub, Vercel or Prolific,
and no internet; the study runs from the `study` folder and each participant's data file is saved on that computer (Claude guides the setup).
For an online study the template is ready for all of them (Claude recommends them; tell it if you prefer another platform).

| Piece | What it is | Why you need it | Cost |
|---|---|---|---|
| **Claude Code in VS Code** | An AI assistant that can read your protocol, write and test the study files, and run commands for you | Builds the study | Claude subscription |
| **jsPsych** | A free JavaScript library for behavioral experiments (included in `study/lib/`) | The study runs in the participant's browser | free |
| **DataPipe** | A free service by the jsPsych team: your study sends the finished data file to it, and it stores the file in your **university Google Drive**. It also assigns participants to conditions in rotation | Saves the data without you running a server | free |
| **GitHub** | A website that stores your project files and their history | Keeps every version of your study files (and is your backup of them, not of the data). **It is the recommended way the study gets to Vercel** | free |
| **Vercel** | A hosting service connected to your GitHub repository: whenever a new version arrives on GitHub it publishes it automatically as a web address | Participants open this address | free plan is enough |
| **Prolific** | A participant recruitment platform | Finds, screens and pays participants; sends them to your web address | per participant |

How a change goes live (online): Claude edits files -> you test -> you approve **commit + push to GitHub** -> Vercel publishes automatically (see [04-github-and-vercel.md](04-github-and-vercel.md)). This is the recommended way; Claude can also publish directly to Vercel if you ask for it (see page 04).

What happens when a participant takes part online: Prolific sends them to your Vercel address with their ID -> device check and consent ->
DataPipe assigns a condition -> they complete the study -> the data file goes to DataPipe -> it lands in your university Google Drive folder -> they are sent back to Prolific to be paid.

In person: the experimenter opens the study and types the participant number -> device check and consent -> the number sets the condition ->
the participant completes the study -> the data file is saved on that computer -> the experimenter copies the files to your data folder and backs them up.

## Words you will meet

- **Terminal**: a text window where commands are typed. In VS Code: Terminal -> New Terminal. Claude usually runs commands for you.
- **Repository ("repo")**: a project folder tracked by Git, usually also stored on GitHub.
- **Commit**: save a snapshot of your files in the project's history. **Push**: upload the commits to GitHub.
- **Deploy**: publish the current version of the study on the internet (Vercel does it automatically after you push to GitHub).
- **Condition / sequence**: one cell of your design (e.g. "self, laptop first"). Participants are numbered into conditions 1..N.
- **Test mode**: opening the study with `?test` at the end of the address: a condition picker and a yellow "Test mode" label; nothing is sent to DataPipe; a data file is downloaded to your computer.
- **Simulation**: the study answers itself, used for automated checks.
- **Pilot**: a small real run to check materials, timing and data before the main study.
- **Skill**: a step-by-step procedure for Claude stored in `.claude/skills/`. Claude picks them up automatically; you can also name one ("use the setup-datapipe skill").

## What Claude does, what you do

| Claude | You |
|---|---|
| Reads the protocol, finds gaps, asks questions | Answer the questions, make design decisions |
| Writes and tests the study, keeps documents in sync | Look at the study in the browser and check the wording |
| Drafts consent, debrief, recruitment text, preregistration | Get ethics approval and finalize the texts |
| Online: tells you exactly what to click in DataPipe, Vercel, Prolific | Create the accounts, click, paste back IDs (never passwords) |
| Online: commits and pushes to GitHub when you say yes (Vercel then publishes by itself) | Decide when to publish and when to pay for participants |
| In person: tells you how to set up the lab computers and run a session | Prepare the computers, run the sessions, copy the data files |
