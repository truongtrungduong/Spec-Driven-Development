#!/usr/bin/env node
// PreToolUse (Write|Edit|MultiEdit)
// Teaching point: "No spec, no code". A downstream artifact cannot be written before the upstream specs
// it depends on exist, and code may not cite a user story that does not exist.
'use strict';
const { readStdinJson, rel, exists, hasFiles, listFiles, newContent, instructorMode, block, designSystemReady } = require('./lib/sdd-common');

const input = readStdinJson();
const file = rel(input.tool_input && input.tool_input.file_path);
if (!file || instructorMode()) process.exit(0);

// Documentation files inside layer folders are always allowed.
const base = file.split('/').pop();
if (['README.md', 'CLAUDE.md', '.gitkeep'].includes(base) || file.includes('/adr/')) process.exit(0);

const STORIES_DIR = '01-requirements/02-product-backlog/user-stories';
const need = (cond, label) => (cond ? null : label);

// Upstream prerequisites per target area (first matching prefix wins).
const RULES = [
  { prefix: '05-source-code/backend/', area: 'backend code', prereqs: () => [
    need(exists('04-system-design/backend/openapi.yaml'), '04-system-design/backend/openapi.yaml (API contract)'),
    need(exists('04-system-design/database/ddl/schema.sql'), '04-system-design/database/ddl/schema.sql (DB design)') ] },
  { prefix: '05-source-code/frontend/', area: 'front-end code', prereqs: () => [
    need(hasFiles('03-ui-prototype/screens', ['.html']), '03-ui-prototype/screens/*.html (UI prototype)'),
    need(exists('04-system-design/frontend/frontend-design.md'), '04-system-design/frontend/frontend-design.md'),
    need(exists('04-system-design/backend/openapi.yaml'), '04-system-design/backend/openapi.yaml') ] },
  { prefix: '05-source-code/database/', area: 'database code', prereqs: () => [
    need(exists('04-system-design/database/ddl/schema.sql'), '04-system-design/database/ddl/schema.sql') ] },
  { prefix: '04-system-design/', area: 'system design', prereqs: () => [
    need(exists('01-requirements/02-product-backlog/product-backlog.md'), 'product-backlog.md (Step 2)'),
    need(exists('01-requirements/03-supplementary/erd.md'), '03-supplementary/erd.md (Step 3)'),
    need(exists('01-requirements/03-supplementary/data-dictionary.md'), '03-supplementary/data-dictionary.md (Step 3)') ] },
  { prefix: '03-ui-prototype/', area: 'UI prototype', prereqs: () => [
    need(hasFiles(STORIES_DIR, ['.md']), 'user stories in ' + STORIES_DIR + ' (Step 2)'),
    need(designSystemReady(), 'design system files in 02-design-system/ (provided by the instructor)') ] },
  { prefix: '01-requirements/02-product-backlog/', area: 'product backlog', prereqs: () => [
    need(exists('01-requirements/01-brd/BRD.md'), '01-requirements/01-brd/BRD.md (Step 1)') ] },
  { prefix: '01-requirements/03-supplementary/', area: 'supplementary specs', prereqs: () => [
    need(exists('01-requirements/01-brd/BRD.md'), '01-requirements/01-brd/BRD.md (Step 1)') ] },
  { prefix: '01-requirements/01-brd/', area: 'BRD', prereqs: () => [
    need(exists('00-input/project-brief.md'), '00-input/project-brief.md (Step 0 input)') ] },
];

const rule = RULES.find((r) => file.startsWith(r.prefix));
if (rule) {
  const missing = rule.prereqs().filter(Boolean);
  if (missing.length) {
    block(`[SDD guard-step-order] BLOCKED: cannot write ${rule.area} ("${file}") yet. No spec, no code.
Missing upstream specification(s):
${missing.map((m) => '  - ' + m).join('\n')}
Complete the earlier SDD step first (run /sdd-status to see progress).`);
  }
}

// Any code or design file that cites a US-xxx must cite an existing story.
if (/^0[3-6]-/.test(file)) {
  const cited = [...new Set((newContent(input.tool_input).match(/\bUS-\d{3}\b/g) || []))];
  if (cited.length) {
    const existing = new Set(listFiles(STORIES_DIR, /^US-\d{3}/).map((f) => f.slice(0, 6)));
    const unknown = cited.filter((id) => !existing.has(id));
    if (unknown.length) {
      block(`[SDD guard-step-order] BLOCKED: "${file}" cites user stories that do not exist: ${unknown.join(', ')}.
Write the story first (sdd-user-story-writer skill), or fix the reference.`);
    }
  }
}
process.exit(0);
