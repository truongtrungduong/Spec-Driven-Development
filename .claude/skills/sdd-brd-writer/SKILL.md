---
name: sdd-brd-writer
description: SDD Step 1. Writes or updates the Business Requirements Document (01-requirements/01-brd/BRD.md) from the elicitation results in 00-input, using the BRD template, SMART objectives (BO-xx) and sourced business requirements (BR-xxx). Use when the user asks to write, draft or update the BRD.
---

# SDD Step 1 – BRD writer

## Inputs
- `00-input/*` and `06-verification/reviews/step-00-readiness-review.md` (if present).
- Template: `01-requirements/templates/brd-template.md`.

## Output
`01-requirements/01-brd/BRD.md`. Keep every section heading from the template, because the `validate-spec-ids` hook checks them.

## Procedure
1. Copy the template structure. Fill in the header block (version 0.1, Draft, today, sources).
2. **Problem statement:** pain points with evidence, citing (INT-xx §n).
3. **Business objectives:** each BO-xx is SMART, with a KPI, baseline, target and deadline. If no baseline is given → ASM-xx or OQ-xx.
4. **Scope:** an explicit in-scope list, out-of-scope list and future phases.
5. **Stakeholders and RACI:** derive them from the interviewees and the roles mentioned.
6. **As-Is / To-Be:** a short narrative plus a high-level Mermaid flowchart.
7. **Business requirements:** numbered BR-001…, written as "The business shall be able to …".
   Each BR is linked to a BO and has a priority and a **source**. Group the BRs by business capability
   (these become epics in Step 2).
8. Assumptions, constraints, dependencies, risks, open questions (carry over the OQs from Step 0).
9. Self-check (below), then suggest that the user runs the `spec-reviewer` agent.

## Self-check
- [ ] Every BR has a source and a BO.
- [ ] No technical solution words (database, API, screen, button, table).
- [ ] Every number in the BRD appears in the inputs or is marked ASM/OQ.
- [ ] Out of scope is not empty.
