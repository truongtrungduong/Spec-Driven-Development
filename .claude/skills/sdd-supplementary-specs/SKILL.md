---
name: sdd-supplementary-specs
description: SDD Step 3. Produces the supplementary requirement specs – role/permission matrix, business workflows (WF-xx), ERD (TBL-xx), data dictionary, non-functional requirements (NFR-xxx) and business rules catalogue (BRL-xxx, MSG-xxx) – and cross-checks them against the user stories. Use when the user asks for any of these documents or a consistency check between them.
---

# SDD Step 3 – Supplementary specifications

## Inputs
BRD, backlog, user stories, and the templates in `01-requirements/templates/`.

## Outputs (`01-requirements/03-supplementary/`)
`role-permission-matrix.md`, `business-workflows/WF-xx-<slug>.md`, `erd.md`, `data-dictionary.md`,
`non-functional-requirements.md`, `business-rules.md`.

## Procedure (in this order, because each feeds the next)
1. **Roles:** derive ROLE-xx from the BRD stakeholders. Build the matrix with one row per story action and data-scope rules.
2. **Workflows:** for each lifecycle (project, task, timesheet, …) write a Mermaid flowchart, a step table,
   a `stateDiagram-v2` and a transition table with guards (BRL) and actors (ROLE).
3. **ERD:** extract the nouns from the field tables of the stories, normalise to 3NF, assign TBL-xx, and draw a Mermaid `erDiagram` with cardinalities.
4. **Data dictionary:** one section per TBL-xx. Every field in every story's field table must appear,
   with type, length, mandatory flag, default, allowed values (status values = workflow states), PII flag and source.
5. **Business rules:** collect every rule from the stories and workflows into BRL-xxx with exact values,
   the enforcement layer (UI/API/DB) and a message. Add decision tables for multi-condition rules. Build the MSG-xxx catalogue.
6. **NFRs:** use the ISO 25010 categories, each with a metric, a target and a verification method. Source them from INT-05 (IT) and the other interviews.

## Cross-checks (report them in your answer)
- [ ] Each story action ↔ a permission matrix row.
- [ ] Each status in the stories ↔ a workflow state.
- [ ] Each story field ↔ a data dictionary attribute; each ERD entity ↔ a dictionary section.
- [ ] Each BRL/MSG referenced in the stories exists in the catalogue, and each catalogue entry is used.
- [ ] Each NFR is measurable.
Update the stories when IDs are consolidated, so that they point to the catalogue IDs.
