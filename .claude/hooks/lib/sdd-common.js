// Shared helpers for the SDD hooks.
// Hooks receive a JSON payload on stdin (see docs/claude-code/04-hooks.md).
'use strict';
const fs = require('fs');
const path = require('path');

// .claude/hooks/lib -> project root
const ROOT = path.resolve(__dirname, '..', '..', '..');

function readStdinJson() {
  try {
    const raw = fs.readFileSync(0, 'utf8');
    return raw.trim() ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

/** Project-relative path with forward slashes ('' if outside the project). */
function rel(filePath) {
  if (!filePath) return '';
  const r = path.relative(ROOT, path.resolve(filePath)).split(path.sep).join('/');
  return r.startsWith('..') ? '' : r;
}

function exists(relPath) {
  return fs.existsSync(path.join(ROOT, relPath));
}

/** True if a directory holds at least one file with one of the extensions (recursively). */
function hasFiles(relDir, exts = null, ignore = ['README.md', 'CLAUDE.md', '.gitkeep']) {
  const dir = path.join(ROOT, relDir);
  if (!fs.existsSync(dir)) return false;
  const stack = [dir];
  while (stack.length) {
    const d = stack.pop();
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      if (e.name === 'node_modules' || e.name.startsWith('.')) continue;
      const p = path.join(d, e.name);
      if (e.isDirectory()) stack.push(p);
      else if (!ignore.includes(e.name) && (!exts || exts.some((x) => e.name.toLowerCase().endsWith(x)))) return true;
    }
  }
  return false;
}

function listFiles(relDir, regex) {
  const dir = path.join(ROOT, relDir);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => !regex || regex.test(f));
}

/** Text the tool is about to write (Write / Edit / MultiEdit). */
function newContent(toolInput = {}) {
  if (typeof toolInput.content === 'string') return toolInput.content;
  if (typeof toolInput.new_string === 'string') return toolInput.new_string;
  if (Array.isArray(toolInput.edits)) return toolInput.edits.map((e) => e.new_string || '').join('\n');
  return '';
}

function instructorMode() {
  return process.env.SDD_INSTRUCTOR_MODE === '1';
}

/** Blocks a PreToolUse call / feeds a problem back to Claude (exit code 2 + stderr). */
function block(message) {
  process.stderr.write(message.trim() + '\n');
  process.exit(2);
}

// ---- SDD step status -------------------------------------------------------
const STEPS = [
  { n: 0, name: 'Elicitation input', checks: [['file', '00-input/project-brief.md'], ['dir', '00-input/interviews', ['.md']]] },
  { n: 1, name: 'BRD', checks: [['file', '01-requirements/01-brd/BRD.md']] },
  { n: 2, name: 'Product backlog & user stories', checks: [['file', '01-requirements/02-product-backlog/product-backlog.md'], ['dir', '01-requirements/02-product-backlog/user-stories', ['.md']]] },
  { n: 3, name: 'Supplementary specs', checks: [
    ['file', '01-requirements/03-supplementary/role-permission-matrix.md'],
    ['dir', '01-requirements/03-supplementary/business-workflows', ['.md']],
    ['file', '01-requirements/03-supplementary/erd.md'],
    ['file', '01-requirements/03-supplementary/data-dictionary.md'],
    ['file', '01-requirements/03-supplementary/non-functional-requirements.md'],
    ['file', '01-requirements/03-supplementary/business-rules.md'] ] },
  { n: 4, name: 'UI prototype', checks: [['file', '03-ui-prototype/screen-inventory.md'], ['dir', '03-ui-prototype/screens', ['.html']]] },
  { n: 5, name: 'System design', checks: [
    ['file', '04-system-design/architecture-overview.md'],
    ['file', '04-system-design/database/ddl/schema.sql'],
    ['file', '04-system-design/backend/openapi.yaml'],
    ['file', '04-system-design/frontend/frontend-design.md'] ] },
  { n: 6, name: 'Development', checks: [['file', '05-source-code/backend/package.json'], ['file', '05-source-code/frontend/package.json']] },
  { n: 7, name: 'Verification', checks: [['file', '06-verification/traceability-matrix.md']] },
];

function stepStatus() {
  return STEPS.map((s) => {
    const results = s.checks.map(([kind, p, exts]) => ({ path: p, ok: kind === 'file' ? exists(p) : hasFiles(p, exts) }));
    const done = results.filter((r) => r.ok).length;
    return { ...s, results, state: done === results.length ? 'done' : done === 0 ? 'todo' : 'partial' };
  });
}

function designSystemReady() {
  return hasFiles('02-design-system', ['.css', '.json', '.md', '.scss']);
}

module.exports = { ROOT, readStdinJson, rel, exists, hasFiles, listFiles, newContent, instructorMode, block, stepStatus, designSystemReady };
