# Definition of Ready (DoR) and Definition of Done (DoD)

## 1. User story – Definition of Ready (before prototyping or design)
A story is **Ready** when all of these are true:

- [ ] Has an ID `US-xxx`, a parent epic `EP-xx`, and at least one source `BR-xxx`.
- [ ] Story statement: *As a `<role>`, I want `<capability>` so that `<benefit>`*. The role exists in the role/permission matrix.
- [ ] Meets INVEST: Independent, Negotiable, Valuable, Estimable, Small, Testable.
- [ ] **Screen specification** complete: layout regions, a field table (label, type, mandatory, validation, default, data source), actions, and role visibility.
- [ ] **UI states** described: empty, loading, error, success, and permission-denied if relevant.
- [ ] Acceptance criteria in Gherkin (Given/When/Then): ≥ 1 happy path, ≥ 1 validation failure, ≥ 1 permission rule.
- [ ] Business rules referenced by ID (`BRL-xxx`), not restated loosely.
- [ ] Messages referenced by ID (`MSG-xxx`) with their exact text.
- [ ] Related entities (`TBL-xx`) and NFRs (`NFR-xxx`) listed.
- [ ] No unresolved `OQ-xx` that blocks the story.
- [ ] Priority (MoSCoW) and estimate (story points) set.

## 2. Exit criteria per step (phase gates)

| Step | Gate checklist |
|------|----------------|
| 0 Input | Every input file has a source ID; open questions logged; readiness review ≥ 70 % with no "Missing – core" item |
| 1 BRD | Objectives are SMART with KPIs; scope in/out explicit; every BR cites a source; stakeholder sign-off section filled |
| 2 Backlog | Every BR covered by ≥ 1 story; Must stories meet DoR; release plan drafted |
| 3 Supplementary | Permission matrix covers every story action; every entity in the ERD is in the data dictionary; every rule has a unique ID and exact values; NFRs are measurable |
| 4 Prototype | Every Must story has ≥ 1 screen; only design-system tokens and components used (lint hook clean); walkthrough feedback logged |
| 5 Design | `schema.sql` runs on a clean PostgreSQL; `openapi.yaml` validates; every API has `x-spec-id` and `x-stories`; screen-to-API mapping complete; ADRs for key decisions |
| 6 Code | Every implemented story meets the DoD below |
| 7 Verification | Traceability matrix has no orphans; all Must TCs pass |

## 3. Definition of Done (implemented story)
- [ ] DB changes applied through a Prisma migration consistent with `schema.sql`.
- [ ] API endpoints implemented exactly as in `openapi.yaml` (paths, DTOs, status codes, error model) and visible in Swagger at `/api/docs`.
- [ ] Business rules enforced in the backend, not only in the UI.
- [ ] Permissions enforced according to the role/permission matrix.
- [ ] UI matches the prototype screen (layout, fields, labels, states) and uses design-system components only.
- [ ] Every acceptance criterion has a passing automated test, named by `US-xxx/AC-n`.
- [ ] Code comments carry `Implements:` IDs.
- [ ] `spec-reviewer` subagent reports no deviations.
- [ ] Traceability matrix row updated.
