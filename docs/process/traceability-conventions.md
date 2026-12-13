# Traceability Conventions (ID scheme)

Every specification item has a **stable ID**. IDs are never reused. If an item is deleted, its ID is
marked `Withdrawn`.

## 1. ID catalogue

| Prefix | Item | Format | Defined in | Example |
|--------|------|--------|------------|---------|
| `INT` | Interview / input source | `INT-01` | `00-input/interviews/` | INT-03 (Project Manager interview) |
| `WS` | Workshop | `WS-01` | `00-input/workshops/` | WS-02 |
| `OQ` | Open question | `OQ-01` | `00-input/open-questions-log.md` | OQ-07 |
| `ASM` | Assumption | `ASM-01` | BRD §Assumptions | ASM-02 |
| `BO` | Business objective | `BO-01` | BRD | BO-01 Reduce late projects by 30 % |
| `BR` | Business requirement | `BR-001` | BRD | BR-004 |
| `EP` | Epic | `EP-01` | `02-product-backlog/epics/EP-01-<slug>.md` | EP-02 Task Management |
| `US` | User story | `US-001` | `02-product-backlog/user-stories/US-001-<slug>.md` | US-012 Create task |
| `ROLE` | User role | `ROLE-01` | `role-permission-matrix.md` | ROLE-03 Project Manager |
| `WF` | Business workflow | `WF-01` | `business-workflows/WF-01-<slug>.md` | WF-02 Task lifecycle |
| `TBL` | Entity / table | `TBL-01` | `erd.md`, `data-dictionary.md` | TBL-04 task |
| `BRL` | Business rule | `BRL-001` | `business-rules.md` | BRL-010 |
| `NFR` | Non-functional requirement | `NFR-001` | `non-functional-requirements.md` | NFR-003 |
| `MSG` | UI / API message | `MSG-001` | `business-rules.md` §Messages | MSG-021 |
| `SCR` | Screen | `SCR-01` | `03-ui-prototype/screen-inventory.md` | SCR-05 Kanban board |
| `API` | API operation | `API-001` | `04-system-design/backend/openapi.yaml` (`x-spec-id`) | API-014 `POST /projects/{id}/tasks` |
| `ADR` | Architecture decision | `ADR-001` | `04-system-design/adr/` | ADR-001 Tech stack |
| `TC` | Test case | `TC-001` | `06-verification/test-cases/` | TC-031 |
| `CR` | Change request | `CR-01` | `06-verification/change-log.md` | CR-02 |

## 2. Trace chain

```mermaid
flowchart LR
    INT --> BR --> US --> SCR --> API --> TBL
    BO --> BR
    US --> BRL
    US --> NFR
    US --> TC
    ROLE --> US
    WF --> US
```

Every **BR** cites at least one input source (INT/WS). Every **US** cites at least one BR. Every **SCR**
cites at least one US. Every **API** operation cites at least one US. Every **TC** cites exactly one
acceptance criterion (`US-012/AC-3`).

## 3. How to write IDs in each artifact

| Artifact | Convention |
|----------|-----------|
| Markdown specs | The ID is the start of the heading or the first table column: `### BRL-004 – Task due date` |
| File names | `US-012-create-task.md`, `EP-02-task-management.md`, `WF-02-task-lifecycle.md` |
| Acceptance criteria | `AC-1`, `AC-2` … scoped by story: `US-012/AC-2` |
| HTML prototype | `<main data-screen="SCR-05" data-stories="US-012,US-013">` |
| OpenAPI | `x-spec-id: API-014` and `x-stories: [US-012]` on each operation |
| SQL DDL | `COMMENT ON TABLE task IS 'TBL-04';` |
| Source code | Header comment `// Implements: US-012, BRL-004 | API-014` |
| Tests | `describe('US-012 Create task', …)` / `it('AC-2 rejects past due date', …)` |

## 4. Automated checks
- The `validate-spec-ids` hook checks file names and required sections when requirement files are written.
- The `/trace <ID>` command lists every place an ID appears.
- The `sdd-traceability-check` skill builds `06-verification/traceability-matrix.md` and reports orphans:
  stories with no screen, APIs with no story, and so on.
