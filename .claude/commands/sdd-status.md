---
description: Show SDD progress – which steps have their artifacts and what is missing.
allowed-tools: Bash(node .claude/hooks/sdd-status.js), Read, Glob
---

Here is the current artifact checklist:

!`node .claude/hooks/sdd-status.js`

Using that output:
1. Summarise in a short table: Step | Status | Missing artifacts.
2. Name the **current step** (the first step that is not done) and the skill to use for it.
3. If the design system is missing and Step 4 is close, warn the user.
