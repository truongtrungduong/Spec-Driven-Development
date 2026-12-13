# Lesson 1 – CLAUDE.md: standing instructions (project memory)

## What it is
`CLAUDE.md` is a Markdown file that Claude Code loads into its context automatically. It is the place for
rules that should apply to **every** request, so you don't have to repeat them in prompts.

| Location | Loaded when | Use in this project |
|----------|-------------|---------------------|
| `<project>/CLAUDE.md` | Every session in the project | SDD golden rules, folder map, tech stack, ID conventions |
| `<project>/<sub-folder>/CLAUDE.md` | When Claude reads or writes files in that folder | Layer-specific rules (BA writing, prototype, design, backend, frontend) |
| `~/.claude/CLAUDE.md` | Every session for this user | Personal preferences (not used in the course) |
| `CLAUDE.local.md` | Like project, but not shared | Personal notes, git-ignored |

## How this project uses it
```
CLAUDE.md                              ← "No spec, no code", step order, read-only sources
01-requirements/CLAUDE.md              ← BA rules: sources, exact values, no tech words
03-ui-prototype/CLAUDE.md              ← design-system-only, one SCR per file
04-system-design/CLAUDE.md             ← contract-first, DB/API conventions
05-source-code/backend/CLAUDE.md       ← NestJS structure, Swagger must match openapi.yaml
05-source-code/frontend/CLAUDE.md      ← must reproduce the prototype, DS wrappers only
```
**Layering idea:** the root file says *what* the process is. Each folder file says *how* to work at that layer.
Claude gets the right rules at the right moment without one huge file.

## Writing good CLAUDE.md rules
- Imperative and checkable: "Every BR cites a source", not "try to be traceable".
- Short. Long files get skimmed by people and by the model. Link to the detailed docs.
- Explain the *why* for non-obvious rules. The model applies a rule better when it understands its purpose.
- CLAUDE.md is guidance. When a rule **must never** be broken, enforce it with a **hook** as well (Lesson 4).

## Demo
1. Ask: *"Add a priority filter to the task list page."* (No story asks for it.)
2. Observe: Claude cites rule #1 and proposes writing a story first.
3. Temporarily remove rule #1 and repeat. Discuss the difference.

## Exercise
Write a CLAUDE.md for `06-verification/` with 5 rules for the QA work. Test it by asking Claude to write a test case.
