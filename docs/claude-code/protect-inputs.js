#!/usr/bin/env node
// PreToolUse (Write|Edit|MultiEdit)
// Teaching point: some artifacts are SOURCES, not work products. The agent must never "improve" the
// elicitation results (00-input) or the pre-defined design system (02-design-system).
// Exit 2 = block the tool call; stderr is shown to Claude so it can explain/adjust.
'use strict';
const { readStdinJson, rel, instructorMode, block } = require('./lib/sdd-common');

const input = readStdinJson();
const file = rel(input.tool_input && input.tool_input.file_path);
if (!file || instructorMode()) process.exit(0);

// The open-questions log is the one input file the BA maintains during Step 0.
const ALLOWED = ['00-input/open-questions-log.md'];
const PROTECTED = [
  { prefix: '00-input/', why: 'it holds the original requirement-elicitation results (the evidence every requirement cites)' },
  { prefix: '02-design-system/', why: 'it is the pre-defined design system provided by the instructor' },
];

if (ALLOWED.includes(file)) process.exit(0);
const hit = PROTECTED.find((p) => file.startsWith(p.prefix));
if (hit) {
  block(`[SDD protect-inputs] BLOCKED: "${file}" is read-only because ${hit.why}.
- If information is missing or wrong, log it in 00-input/open-questions-log.md as an OQ-xx instead.
- If a design-system component is missing, report it to the user; do not invent it.
- Instructors can override by starting Claude Code with SDD_INSTRUCTOR_MODE=1.`);
}
process.exit(0);
