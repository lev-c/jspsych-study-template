# From research protocol to running study

A ready-to-use folder for psychology researchers: you bring a **research protocol**, **Claude** (in VS Code) builds and tests the study in **jsPsych**.
You run it **online** or **in person** (in the lab, a classroom, on a field laptop).
It works for surveys, vignette and decision studies, questionnaires and simple experiments. You do not need to know how to program.

```
online:    your protocol -> Claude builds the study -> you test it -> you commit + push to GitHub -> Vercel publishes it by itself -> participants arrive from Prolific -> data saved by DataPipe
in person: your protocol -> Claude builds the study -> you test it -> copy the study folder to the lab computers -> an experimenter starts each session -> data saved on that computer
```

For online studies the template is ready for DataPipe, GitHub, Vercel and Prolific (Claude recommends them, and can help with other platforms).
In-person studies need none of these accounts and no internet.

## Start in 5 steps

1. **Read the overview** ([guide/00-overview.md](guide/00-overview.md), 10 minutes), then **install the tools** (about 20 minutes, once): [guide/01-install-tools.md](guide/01-install-tools.md).
   You need VS Code, the Claude Code extension (and a Claude subscription), Node.js, Git and Google Chrome.
2. **Copy this whole folder** to a new place for your study (e.g. `Documents/my-study`) and rename it. Do not work inside the original template.
3. **Open the folder in VS Code** (File -> Open Folder), open the Claude panel (the Claude icon in the sidebar).
4. **Put your protocol into the `protocol/` folder** (drag the file in).
5. **Type to Claude:** `Start a new study from the protocol in the protocol folder.`
   Claude reads the protocol, tells you what is missing, and guides you through the rest.

Before your first session with Claude, read [guide/02-working-with-claude.md](guide/02-working-with-claude.md). Online studies: how GitHub and Vercel work together: [guide/04-github-and-vercel.md](guide/04-github-and-vercel.md).

## What is in the folder

| Folder / file | For | What it is |
|---|---|---|
| `README.md`, `guide/` | you | The human guide: overview, installation, working with Claude, accounts, GitHub + Vercel, step by step, troubleshooting |
| `protocol/` | you | Put your protocol here. [guide/protocol-checklist.md](guide/protocol-checklist.md) lists what a protocol should contain |
| `materials/` | you + Claude | Consent, debriefing, preregistration, decision log, data dictionary |
| `PROJECT_STATUS.md` | Claude + you | Where the project stands. Claude reads it at the start of every session, so work can continue across days or accounts |
| `CLAUDE.md`, `.claude/` | Claude | Instructions, rules and step-by-step skills for Claude. You normally never edit these |
| `study/` | participants | The study itself (what participants see): the website online, the folder on the lab computers in person. Claude edits `study/js/study.js`, `materials.js`, `config.js` |
| `tools/` | Claude + you | Small helper programs (setup check, local server, add plugins, combine data) |
| `data/` | you | Downloaded participant data (never uploaded to GitHub) |

## The demo study

The template contains a small working demo (two short scenarios, a trust scale, an attention check, age and gender, 4 conditions).
Try it before you start: in a terminal in this folder run `node tools/serve.js` (it keeps running in that terminal; stop it with Ctrl+C) and open <http://localhost:8000/?test>.
Run the automated test with `node study/test/run-simulation.js`. Claude replaces the demo with your study.

## What the template handles for you

- Device check (desktop only, optional) and consent **before** anything is saved; people who decline leave no data and use up no condition slot
- Balanced assignment to conditions (any between-subjects design, any counterbalancing): online through DataPipe, in person by participant number
- Only completed sessions are saved, one CSV file per participant, one row per screen, every answer in its own column
- Online with Prolific: participant ID, study ID and session ID are read from the link and stored; redirect to the completion page after saving
- In person: a start screen for the experimenter (participant number), the data file saved on the computer, no internet needed
- Test mode (nothing is sent anywhere), simulation of every condition, and an automated check of the data
- Screens are plain jsPsych (Likert, multiple choice, select-all, free text, slider are included; more plugins such as reaction times or images
  can be added with one command), so jsPsych's own documentation applies

## Privacy and responsibility

You are responsible for ethics approval, consent wording, data protection and the correctness of your materials; Claude drafts and checks, you decide.
Keep the GitHub repository (if you use one) **private**, never commit participant data (the `.gitignore` protects `data/`), and do not paste participant data into chats.

## Credits

Built on [jsPsych](https://www.jspsych.org) (MIT), [DataPipe](https://pipe.jspsych.org), Vercel and Prolific. jsPsych files in `study/lib/` are unmodified
(see `study/lib/LICENSE.txt`).
