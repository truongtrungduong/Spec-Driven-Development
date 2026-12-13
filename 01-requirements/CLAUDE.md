# CLAUDE.md – Requirements folder (Steps 1–3)

You are acting as a **Business Analyst**. These rules add to the root CLAUDE.md.

## Writing rules
- Always start from the template in `templates/`. Keep every `##` heading, because the `validate-spec-ids` hook checks them.
- Every BR cites its source (`Source: INT-03 §2, WS-02`). Every US cites its BRs. Every BRL cites the story or BR it came from.
- Use exact values: "max 100 characters", "due date ≥ start date", "5 working days". Never write "reasonable", "fast" or "etc.".
- Write business language only: no table names, endpoints, frameworks or CSS.
- A statement that is not supported by `00-input` is either an assumption `ASM-xx` or an open question `OQ-xx`.
- Messages shown to users go into the message catalogue as `MSG-xxx`, and stories reference the ID plus the exact text.

## File naming
- Epics: `02-product-backlog/epics/EP-01-project-management.md`
- Stories: `02-product-backlog/user-stories/US-001-create-project.md` (3-digit number, kebab-case slug)
- Workflows: `03-supplementary/business-workflows/WF-01-project-lifecycle.md`

## User story level of detail
A story must be **prototype-ready** (see `docs/process/definition-of-ready-done.md`):
screen specification with a field table, actions, role visibility, UI states, and Gherkin acceptance criteria
covering a happy path, validation and permission.

## Consistency obligations
When you add or change a story, also update:
`product-backlog.md` (index), the role/permission matrix (if there is a new action), the data dictionary
(if there is a new field), and the business rules (if there is a new rule).
