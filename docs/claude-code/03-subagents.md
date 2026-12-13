# Lesson 3 – Subagents: role-based specialists

## What it is
A **subagent** is defined in `.claude/agents/<name>.md` (front matter: `name`, `description`, `tools`,
optional `model`, followed by a system prompt). The main Claude session can delegate a task to it. The
subagent works in **its own context window** with **only the tools you allow**, then returns a summary.

Why this matters in SDD:
- **Separation of duties:** the person or agent who writes a spec should not be the only one who reviews it.
- **Least privilege:** a reviewer with only `Read, Grep, Glob` *cannot* "fix" things silently.
- **Clean context:** long document reviews do not fill up the main conversation.

## Subagents in this project
| Agent | Tools | Writes to | Used in steps |
|-------|-------|-----------|---------------|
| `business-analyst` | Read, Grep, Glob, Write, Edit | `01-requirements/`, OQ log | 0–4 |
| `solution-architect` | Read, Grep, Glob, Write, Edit | `04-system-design/` | 5 |
| `spec-reviewer` | **Read, Grep, Glob only** | nothing | every step (quality gate) |
| `qa-engineer` | Read, Grep, Glob, Write, Edit | `06-verification/` | 2 (AC review), 7 |

## How to use
- Explicit: *"Ask the spec-reviewer agent to audit US-012 against the prototype and openapi.yaml."*
- Automatic: Claude may delegate on its own when the task matches an agent's description. "Use proactively"
  in the description encourages this.
- `/agents` in Claude Code lists, creates and edits agents.

## Pattern: maker / checker loop
```mermaid
sequenceDiagram
    participant U as Student
    participant M as Main Claude
    participant BA as business-analyst
    participant R as spec-reviewer
    U->>M: Write stories for EP-02
    M->>BA: sdd-user-story-writer for EP-02
    BA-->>M: 8 stories written
    M->>R: Review EP-02 stories vs BRD + DoR
    R-->>M: FAIL – 3 findings
    M->>BA: Fix findings 1–3
    BA-->>M: Fixed
    M-->>U: Stories ready + review report
```

## Exercise
Create a `ux-reviewer` agent (read-only) that checks a prototype screen against the design-system guidelines and WCAG basics.
