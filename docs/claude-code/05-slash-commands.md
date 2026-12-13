# Lesson 5 – Slash commands: shortcuts for common prompts

## What it is
A Markdown file in `.claude/commands/<name>.md` becomes the command `/<name>`. The file body is the prompt.
Front matter can set `description`, `argument-hint` and `allowed-tools`. Inside the body:
- `$ARGUMENTS` is the text typed after the command.
- `` !`command` `` runs a shell command first and inserts its output, which needs a matching `allowed-tools` entry.
- `@path/to/file` includes a file's content.

> Note: skills can also be invoked as `/skill-name`. Use a **command** for a short, fixed prompt, and a
> **skill** for a longer procedure with supporting files.

## Commands in this project
| Command | What it does |
|---------|--------------|
| `/sdd-status` | Runs `node .claude/hooks/sdd-status.js` and summarises the step progress |
| `/sdd-next-step` | Reads the status and the teaching guide, then proposes the single next task with its skill, agent and checklist |
| `/trace US-012` | Shows where an ID is defined and every artifact that references it, upstream and downstream |

## Exercise
Create `/dor-check US-012`: checks one story against the Definition of Ready and prints a ✅/❌ checklist.
