---
description: Propose the next concrete SDD task, with the skill, subagent and exit criteria to use.
allowed-tools: Bash(node .claude/hooks/sdd-status.js), Read, Glob, Grep
---

!`node .claude/hooks/sdd-status.js`

Based on that status:
1. Identify the current step and read its teaching guide in `docs/teaching-guide/`.
2. Check the step's exit criteria in `docs/process/definition-of-ready-done.md` against the files that exist.
3. Propose the **single next task**, with:
   - the skill to invoke and the subagent to delegate to (if any),
   - the input files to read and the output files to produce,
   - the checklist that proves the task is done.
4. Do not start the task. Wait for the user to confirm.
