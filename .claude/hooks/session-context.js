#!/usr/bin/env node
// SessionStart
// Teaching point: hooks can INJECT context. Whatever this script prints to stdout is added to Claude's
// context at the start of every session, so the agent always knows where the project stands.
'use strict';
const fs = require('fs');
const path = require('path');
const { ROOT, stepStatus, designSystemReady, instructorMode } = require('./lib/sdd-common');

const steps = stepStatus();
const current = steps.find((s) => s.state !== 'done');
const icon = { done: '[x]', partial: '[~]', todo: '[ ]' };

const lines = ['## SDD project status (from the session-context hook)'];
steps.forEach((s) => lines.push(`${icon[s.state]} Step ${s.n} – ${s.name}`));
lines.push('');
lines.push(current
  ? `Current step: ${current.n} – ${current.name}. Missing: ${current.results.filter((r) => !r.ok).map((r) => r.path).join(', ')}`
  : 'All steps have artifacts. Run the sdd-traceability-check skill to verify.');
lines.push(`Design system provided: ${designSystemReady() ? 'yes' : 'NO – 02-design-system/ is empty (needed before Step 4)'}`);

const oqFile = path.join(ROOT, '00-input', 'open-questions-log.md');
if (fs.existsSync(oqFile)) {
  const open = fs.readFileSync(oqFile, 'utf8').split(/\r?\n/).filter((l) => /\bOQ-\d+/.test(l) && /\|\s*Open\s*\|/i.test(l));
  lines.push(`Open questions: ${open.length}`);
}
if (instructorMode()) lines.push('INSTRUCTOR MODE is ON: input protection and the step-order guard are disabled.');
lines.push('Rule reminder: no spec, no code. Use the sdd-* skill for the current step.');

process.stdout.write(lines.join('\n') + '\n');
process.exit(0);
