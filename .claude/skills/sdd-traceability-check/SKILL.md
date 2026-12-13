---
name: sdd-traceability-check
description: SDD Step 7 (and any time). Scans all artifacts for traceability IDs (BR, US, SCR, API, TBL, BRL, NFR, TC), builds 06-verification/traceability-matrix.md and a gap report of orphans, missing links and untested acceptance criteria. Use when the user asks for traceability, coverage, a gap report, or verification of specs versus code.
---

# SDD Step 7 – Traceability check

## Procedure
1. **Collect the definitions** (where each ID is defined):
   - BR: `BRD.md` §Business Requirements · EP/US: backlog folders · BRL/MSG: `business-rules.md` · NFR · TBL: `erd.md` ·
     SCR: `screen-inventory.md` · API: `x-spec-id` in `openapi.yaml` · TC: `06-verification/test-cases/`.
2. **Collect the references** (where IDs are used): search the whole repo with Grep for `\b(BR|US|SCR|API|TBL|BRL|NFR|TC)-\d+`,
   including `05-source-code/**` (comments `Implements:` and test names `US-xxx/AC-n`).
3. **Build the matrix** `06-verification/traceability-matrix.md`:
   `| BR | US | AC count | SCR | API | TBL | Backend code | Frontend code | Tests (AC covered/total) | Status |`
4. **Gap report** `06-verification/gap-report.md`, with these sections:
   - BRs without stories · Must stories without screen / API / code / tests.
   - Screens or APIs without a story (scope creep) · References to undefined IDs (broken links).
   - ACs without a test · NFRs without a verification method or result.
   - IDs that are defined but never used.
5. Summarise the coverage percentages in your answer, and list the top 5 gaps with the step that owns each fix.

## Rules
- Read-only with respect to specs and code. Write only the two reports.
- Report facts with file paths. Do not guess coverage.
