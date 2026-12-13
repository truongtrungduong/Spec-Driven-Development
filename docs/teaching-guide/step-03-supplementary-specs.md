# Step 3 – Supplementary Specifications

## Objective
Capture the cross-cutting information that individual user stories do not hold well: who can do what, how
work flows, what data exists, which rules apply everywhere, and what quality the system must have.

## Inputs
- BRD, backlog and user stories.
- Templates in `01-requirements/templates/`.

## Outputs (in `01-requirements/03-supplementary/`)
| Document | Content |
|----------|---------|
| `role-permission-matrix.md` | ROLE-xx × feature/action (C/R/U/D/Approve), with data-scope rules ("own projects only") |
| `business-workflows/WF-xx-*.md` | BPMN-style Mermaid flows (project lifecycle, task lifecycle, timesheet approval) with state machines |
| `erd.md` | Mermaid `erDiagram`: entities (TBL-xx), relationships, cardinality |
| `data-dictionary.md` | Per entity: attribute, type, length, mandatory, default, format, allowed values, description, PII flag |
| `non-functional-requirements.md` | NFR-xxx by ISO 25010 category, each with a measurable target |
| `business-rules.md` | BRL-xxx catalogue (exact values), decision tables, and the message catalogue MSG-xxx |

## Activities
1. Derive the roles from the BRD stakeholders, then build the permission matrix from every story action.
2. Model each end-to-end workflow and its status transitions.
3. Extract the nouns from the stories into entities, then normalise to 3NF and draw the ERD.
4. Write the data dictionary so that every field in every screen spec appears in it.
5. Collect the rules from the stories into one catalogue, and replace the duplicated wording in stories with BRL IDs.
6. Write NFRs with numbers: "p95 API response < 500 ms with 50 concurrent users", not "fast".

## Checklist
- [ ] Every story action appears in the permission matrix.
- [ ] Every status used in the stories appears in a workflow state machine.
- [ ] ERD entities = data dictionary entities; screen fields ⊆ data dictionary attributes.
- [ ] Every BRL has exact values and is referenced by ≥ 1 story.
- [ ] Every NFR is measurable and testable.

## Claude Code in this step
| Feature | How it is used |
|---------|----------------|
| Skill | `sdd-supplementary-specs`: one procedure per document, with cross-check rules |
| Subagent | `spec-reviewer` runs the consistency checks: fields vs data dictionary, statuses vs workflows |
| Hook | `validate-spec-ids` checks the BRL-xxx, NFR-xxx and TBL-xx IDs |
| Command | `/trace TBL-04` shows every story and screen that uses the task entity |

**Example prompt:** `Use the sdd-supplementary-specs skill to produce the ERD and data dictionary, then ask the spec-reviewer agent to cross-check them against all user stories.`

## Student exercise
Find one field in a user story that is missing from the data dictionary. Decide which document is wrong and fix it.
