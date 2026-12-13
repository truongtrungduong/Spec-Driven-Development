# Lesson 2 – Skills: repeatable procedures

## What it is
A **skill** is a folder in `.claude/skills/<name>/` containing a `SKILL.md`. The file has YAML front matter
(`name`, `description`) and step-by-step instructions, and can include extra files (templates, checklists, scripts).
Claude sees every skill's *description* and loads the full instructions only when a task matches. You can
also invoke one explicitly: *"Use the sdd-brd-writer skill …"* or `/sdd-brd-writer`.

**CLAUDE.md vs skill:** CLAUDE.md = rules that always apply. Skill = a procedure for one kind of task, loaded on demand.

## Skills in this project (one per SDD step)
| Step | Skill | Produces |
|------|-------|----------|
| 0 | `sdd-elicitation-review` | Concept list, OQ log, readiness score |
| 1 | `sdd-brd-writer` | `BRD.md` |
| 2 | `sdd-user-story-writer` | Backlog, epics, prototype-ready stories |
| 3 | `sdd-supplementary-specs` | Roles, workflows, ERD, data dictionary, NFR, rules |
| 4 | `sdd-ui-prototype` | Screen inventory + HTML screens |
| 5 | `sdd-system-design` | ADRs, architecture, DDL, OpenAPI, FE design |
| 6 | `sdd-implement-story` | One story across DB → API → UI + tests |
| 7 | `sdd-traceability-check` | Traceability matrix + gap report |

## Anatomy (see `.claude/skills/sdd-implement-story/SKILL.md`)
```markdown
---
name: sdd-implement-story
description: SDD Step 6. Implements one user story ... Use when the user asks to implement ... Argument - the story ID.
---
# Steps
0. Gather spec context (do not skip) ...
1. Database ... 2. Backend ... 3. Front-end ... 4. Definition of Done
## Never ...
```
- **The description decides when the skill is used.** Say what it does *and* when to use it.
- **The procedure is ordered and verifiable**: inputs, outputs, steps, self-check.
- **"Never" section:** explicit anti-patterns.
- `$ARGUMENTS` receives the text after the skill name when it is invoked as a command.

## Demo
Ask *"Write the user stories for task management"* without naming a skill. Check that Claude picks
`sdd-user-story-writer` from its description. Then rename the description to something vague and repeat.

## Exercise
Create `.claude/skills/sdd-change-request/SKILL.md`: a procedure to process a change request (log CR-xx →
find the impacted IDs with `/trace` → update the specs in order → re-run the reviewer).
