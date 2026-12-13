#!/usr/bin/env node
// PostToolUse (Write|Edit|MultiEdit)
// Teaching point: specs are machine-checkable. File names carry IDs, and documents keep the template's
// sections, so traceability tools (and other agents) can rely on them.
// Exit 2 after a write = the file stays, but stderr is fed back to Claude so it fixes the problem.
'use strict';
const fs = require('fs');
const path = require('path');
const { ROOT, readStdinJson, rel, block } = require('./lib/sdd-common');

const input = readStdinJson();
const file = rel(input.tool_input && input.tool_input.file_path);
if (!file || !file.startsWith('01-requirements/') || !file.endsWith('.md')) process.exit(0);
if (file.startsWith('01-requirements/templates/') || /(README|CLAUDE)\.md$/.test(file)) process.exit(0);

let text = '';
try { text = fs.readFileSync(path.join(ROOT, file), 'utf8'); } catch { process.exit(0); }
const base = file.split('/').pop();
const problems = [];

const hasHeading = (name) => new RegExp('^##\\s+(\\d+(\\.\\d+)*\\.?\\s+)?' + name, 'im').test(text);
const requireHeadings = (names) => names.forEach((h) => { if (!hasHeading(h)) problems.push(`missing section "## ${h}"`); });
const requireIds = (re, label) => { if (!re.test(text)) problems.push(`no ${label} IDs found`); };

if (file.includes('/user-stories/')) {
  const m = base.match(/^(US-\d{3})-[a-z0-9]+(-[a-z0-9]+)*\.md$/);
  if (!m) problems.push('file name must be US-xxx-kebab-slug.md (e.g. US-012-create-task.md)');
  else if (!new RegExp('^#\\s+' + m[1] + '\\b', 'm').test(text)) problems.push(`title must start with "# ${m[1]}"`);
  requireHeadings(['Story', 'Screen Specification', 'UI States', 'Acceptance Criteria', 'Business Rules', 'Traceability']);
  if (!/\bGiven\b[\s\S]*\bWhen\b[\s\S]*\bThen\b/.test(text)) problems.push('acceptance criteria must use Gherkin Given/When/Then');
  if (!/\bAC-\d+\b/.test(text)) problems.push('acceptance criteria must be numbered AC-1, AC-2, ...');
  if (!/\bEP-\d{2}\b/.test(text)) problems.push('parent epic EP-xx not referenced');
  if (!/\bBR-\d{3}\b/.test(text)) problems.push('source business requirement BR-xxx not referenced');
} else if (file.includes('/epics/')) {
  if (!/^EP-\d{2}-[a-z0-9-]+\.md$/.test(base)) problems.push('file name must be EP-xx-kebab-slug.md');
  requireHeadings(['Goal', 'User Stories']);
} else if (file.includes('/business-workflows/')) {
  if (!/^WF-\d{2}-[a-z0-9-]+\.md$/.test(base)) problems.push('file name must be WF-xx-kebab-slug.md');
  if (!/```mermaid/.test(text)) problems.push('workflow needs a Mermaid diagram');
} else {
  const RULES = {
    'BRD.md': () => { requireHeadings(['Business Objectives', 'Scope', 'Stakeholders', 'Business Requirements']); requireIds(/\bBO-\d{2}\b/, 'BO-xx'); requireIds(/\bBR-\d{3}\b/, 'BR-xxx'); },
    'product-backlog.md': () => { requireIds(/\bEP-\d{2}\b/, 'EP-xx'); requireIds(/\bUS-\d{3}\b/, 'US-xxx'); },
    'business-rules.md': () => { requireIds(/\bBRL-\d{3}\b/, 'BRL-xxx'); requireIds(/\bMSG-\d{3}\b/, 'MSG-xxx'); },
    'non-functional-requirements.md': () => requireIds(/\bNFR-\d{3}\b/, 'NFR-xxx'),
    'role-permission-matrix.md': () => requireIds(/\bROLE-\d{2}\b/, 'ROLE-xx'),
    'erd.md': () => { requireIds(/\bTBL-\d{2}\b/, 'TBL-xx'); if (!/erDiagram/.test(text)) problems.push('ERD needs a Mermaid erDiagram'); },
    'data-dictionary.md': () => requireIds(/\bTBL-\d{2}\b/, 'TBL-xx'),
  };
  if (RULES[base]) RULES[base]();
}

// Malformed IDs anywhere (e.g. US-12, BR-4) break traceability.
const malformed = text.match(/\b(US|BR|BRL|NFR|MSG)-\d{1,2}\b(?!\d)|\b(EP|TBL|ROLE|WF|SCR|BO)-\d\b(?!\d)/g);
if (malformed) problems.push(`malformed IDs (wrong digit count): ${[...new Set(malformed)].slice(0, 8).join(', ')}. See docs/process/traceability-conventions.md`);

if (problems.length) {
  block(`[SDD validate-spec-ids] "${file}" does not meet the spec conventions:
${problems.map((p) => '  - ' + p).join('\n')}
Fix the file using the template in 01-requirements/templates/.`);
}
process.exit(0);
