---
description: Trace a spec ID (e.g. BR-004, US-012, TBL-04, API-014) – where it is defined and every artifact that references it.
argument-hint: <ID e.g. US-012>
allowed-tools: Grep, Read, Glob
---

Trace the ID **$ARGUMENTS** across the repository.

1. Find where it is **defined**, using the ID catalogue in `docs/process/traceability-conventions.md`.
2. Grep for `\b$ARGUMENTS\b` in all folders, including `05-source-code/` (skip `node_modules`).
3. Present the trace chain upstream and downstream, for example:
   `INT-03 → BR-004 → US-012 → SCR-05 → API-014 → TBL-04 → TC-031`
   with a table: `Artifact type | File | Section / line | Relationship`.
4. Flag broken links: references to IDs that are not defined, or expected links that are missing
   (for example a Must story with no screen or API).
