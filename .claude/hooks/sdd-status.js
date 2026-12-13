#!/usr/bin/env node
// Helper used by the /sdd-status command (not a hook itself): prints a detailed step checklist.
'use strict';
const { stepStatus, designSystemReady } = require('./lib/sdd-common');

const icon = { done: '[x]', partial: '[~]', todo: '[ ]' };
for (const s of stepStatus()) {
  console.log(`${icon[s.state]} Step ${s.n} – ${s.name}`);
  for (const r of s.results) console.log(`      ${r.ok ? 'ok     ' : 'missing'}  ${r.path}`);
}
console.log(`\nDesign system provided: ${designSystemReady() ? 'yes' : 'no'}`);
