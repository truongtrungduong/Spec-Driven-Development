#!/usr/bin/env node
// Stop
// Teaching point: a Stop hook can stop Claude from finishing too early. If backend controllers or DTOs
// were changed after the API contract, Claude must confirm the implementation still matches openapi.yaml.
// Exit 2 on Stop = Claude continues working with the stderr message as its instruction.
'use strict';
const fs = require('fs');
const path = require('path');
const { ROOT, readStdinJson } = require('./lib/sdd-common');

const input = readStdinJson();
if (input.stop_hook_active) process.exit(0); // already continued once because of this hook: avoid loops

const contract = path.join(ROOT, '04-system-design', 'backend', 'openapi.yaml');
const src = path.join(ROOT, '05-source-code', 'backend', 'src');
if (!fs.existsSync(contract) || !fs.existsSync(src)) process.exit(0);

const contractTime = fs.statSync(contract).mtimeMs;
const WINDOW_MS = 30 * 60 * 1000; // only consider files touched in the last 30 minutes (this session)
const changed = [];
const stack = [src];
while (stack.length) {
  const d = stack.pop();
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { stack.push(p); continue; }
    if (!/\.(controller|dto)\.ts$|[\\/]dto[\\/].+\.ts$/.test(p)) continue;
    const t = fs.statSync(p).mtimeMs;
    if (t > contractTime && Date.now() - t < WINDOW_MS) changed.push(path.relative(ROOT, p).split(path.sep).join('/'));
  }
}

if (changed.length) {
  process.stderr.write(`[SDD sync-openapi-check] Backend API files changed after 04-system-design/backend/openapi.yaml:
${changed.slice(0, 10).map((f) => '  - ' + f).join('\n')}
Before finishing: compare the paths, DTO fields, status codes and x-spec-id of these controllers with openapi.yaml.
If they differ, either fix the code or (if the requirement changed) update openapi.yaml FIRST and say so.
Then confirm "Contract checked" in your final answer.
`);
  process.exit(2);
}
process.exit(0);
