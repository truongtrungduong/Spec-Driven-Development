---
name: sdd-user-story-writer
description: SDD Step 2. Builds the product backlog, epics (EP-xx) and prototype-ready user stories (US-xxx) with screen specifications, UI states and Gherkin acceptance criteria from the BRD. Use when the user asks for the backlog, epics, user stories or acceptance criteria, or to detail a story for prototyping.
---

# SDD Step 2 – Backlog and user story writer

## Inputs
- `01-requirements/01-brd/BRD.md`.
- Supplementary specs if they already exist (roles, rules, data dictionary) to reuse their IDs.
- Templates: `product-backlog-template.md`, `epic-template.md`, `user-story-template.md`.

## Outputs
- `01-requirements/02-product-backlog/product-backlog.md`
- `01-requirements/02-product-backlog/epics/EP-xx-<slug>.md`
- `01-requirements/02-product-backlog/user-stories/US-xxx-<slug>.md`

## Procedure
1. **Epics:** group the BRs by capability. Each epic lists its source BRs.
2. **Story mapping:** for each epic, walk through the user's journey (from the workflows) and list the stories.
   Split stories by workflow step, by business rule variation, by role, or by CRUD operation if one is too large.
3. **Write each story with the full template.** Detail level, which is mandatory:
   - The field table has exact validations, defaults and the data source (entity.attribute).
   - Every action names the role visibility, the enabling condition, the result and the message ID.
   - All UI states (empty, loading, error, validation, success, permission denied).
   - Gherkin: AC-1 happy path, then ≥ 1 validation AC and ≥ 1 permission AC. Use concrete example data.
4. Reference rules as BRL-xxx and messages as MSG-xxx. If the catalogue does not exist yet, reserve the
   IDs and list them in the story so that Step 3 can consolidate them.
5. Update `product-backlog.md`: epic table, story index, BR coverage table, MoSCoW, points, release plan.
6. Self-check against the Definition of Ready (`docs/process/definition-of-ready-done.md`).

## Quality rules
- INVEST. One user goal per story. No technical tasks disguised as stories.
- Field names and labels are business terms, consistent across all stories (one glossary).
- Every BR must be covered. Report any BR without a story.
- The `validate-spec-ids` hook rejects files that break the naming or section conventions. Fix the file, do not bypass the hook.
