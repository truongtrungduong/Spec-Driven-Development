#!/usr/bin/env node
// PostToolUse (Write|Edit|MultiEdit)
// Teaching point: "follow the design system strictly" can be checked automatically. Hard-coded colours
// and pixel sizes in the prototype or front-end mean someone bypassed the design tokens.
'use strict';
const fs = require('fs');
const path = require('path');
const { ROOT, readStdinJson, rel, block } = require('./lib/sdd-common');

const input = readStdinJson();
const file = rel(input.tool_input && input.tool_input.file_path);
const inScope = /^03-ui-prototype\/screens\/.+\.html$/.test(file) ||
  (/^05-source-code\/frontend\/src\/.+\.(tsx|ts|jsx|js|css|scss)$/.test(file) && !file.includes('/components/ds/tokens'));
if (!inScope) process.exit(0);

let text = '';
try { text = fs.readFileSync(path.join(ROOT, file), 'utf8'); } catch { process.exit(0); }

const findings = [];
text.split(/\r?\n/).forEach((rawLine, i) => {
  if (/sdd-lint-ignore/.test(rawLine)) return; // explicit, reviewable escape hatch
  const line = rawLine.replace(/\b(href|to|id)\s*=\s*["'{][^"'}]*["'}]/g, ''); // anchors like href="#add" are not colours
  const checks = [
    [/(?:[:=(,]\s*["'`]?)(#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8}))\b/g, 'hard-coded colour'],
    [/\b(rgba?|hsla?)\s*\(/g, 'hard-coded colour function'],
    [/(?<![\w-])(?:[2-9]|\d{2,})(?:\.\d+)?px\b/g, 'hard-coded pixel size'],
    [/font-family\s*:\s*(?!var\()/g, 'hard-coded font-family'],
  ];
  for (const [re, label] of checks) {
    const m = line.match(re);
    if (m) findings.push(`  line ${i + 1}: ${label} → ${m[0].trim().slice(0, 40)}`);
  }
});

if (findings.length) {
  block(`[SDD lint-design-tokens] "${file}" uses values outside the design system:
${findings.slice(0, 15).join('\n')}${findings.length > 15 ? `\n  … and ${findings.length - 15} more` : ''}
Replace them with design-system tokens (var(--…)) or design-system components from 02-design-system/.
If a value is truly unavoidable, add the comment "sdd-lint-ignore" on that line and explain why.`);
}
process.exit(0);
