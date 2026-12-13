# US-021 – Portfolio overview

| Field | Value |
|-------|-------|
| Epic | EP-06 – Portfolio and Reporting |
| Source BR | BR-021 |
| Priority (MoSCoW) | Must |
| Estimate | 5 story points |
| Release | R1 |
| Status | Ready |
| Version | 0.1 |

## 1. Story
**As the** Director (ROLE-02) or PMO Manager (ROLE-03)
**I want** all projects on one page with their status, progress and overdue tasks
**So that** I see the health of the whole portfolio without building a summary by hand

**Preconditions:** signed in as Director or PMO Manager.
**Postconditions:** none (read only).

## 2. Screen Specification
**Screen:** SCR-17 – Portfolio · **Entry point:** main navigation "Portfolio"; home page for Director and PMO Manager.

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| Header | Title "Portfolio"; summary tiles: Active projects, On Hold, Pending Approval, Overdue tasks (total) |
| Filter bar | Status multi-select (default: all except Cancelled), PM select; search by code or name |
| Main | Portfolio list |
| Footer | Pagination, 25 rows per page |

### 2.2 Fields
None (list page). Columns below.

### 2.3 Actions
| Action | Control | Visible to | Enabled when | Result | Message |
|--------|---------|------------|--------------|--------|---------|
| Filter | Filter bar | Director, PMO Manager | Always | List and tiles refresh | MSG-052 if empty |
| Open project | Row click | Director, PMO Manager | Always | Project detail (US-010), read-only except Director actions (US-008, US-009) | – |

### 2.4 Table / list columns
| Column | Source | Format | Sortable | Filterable |
|--------|--------|--------|----------|------------|
| Code | TBL-04.code | Text | Yes (default descending) | Search |
| Name | TBL-04.name | Text | Yes | Search |
| Client | TBL-03.name | Text | Yes | No |
| PM | TBL-01.full_name | Text | Yes | Yes |
| Status | TBL-04.status | Badge | Yes | Yes |
| Start | TBL-04.start_date | dd/mm/yyyy (ASM-36) | Yes | No |
| End | TBL-04.end_date | dd/mm/yyyy (ASM-36) | Yes | No |
| Progress | BRL-042 | Progress bar + "60 %"; "–" if no tasks | Yes | No |
| Overdue tasks | count by BRL-027 | Number; warning style if > 0 | Yes | No |
| (R2) Hours used, Cost used | US-027 | Added in Release 2 | – | – |

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Empty | No projects match | MSG-052 "No projects match the filters." |
| Loading | Loading | Tile and row skeletons |
| Error | Failed | Alert MSG-053 with Retry |
| Success | Loaded | Tiles and list |
| Permission denied | PM, Team Member, Admin | "Portfolio" not in navigation; direct access MSG-029 |

## 4. Acceptance Criteria
```gherkin
Feature: Portfolio overview

  # AC-1 Happy path
  Scenario: Director sees all projects
    Given there are 18 projects, 1 of them Cancelled
    When I open "Portfolio" as Director
    Then 17 projects are listed by default

  # AC-2 Progress and overdue
  Scenario: Progress and overdue count
    Given NW-2027-001 has 10 tasks, 6 Done, and 2 overdue
    Then its row shows Progress "60 %" and Overdue tasks "2"

  # AC-3 No tasks
  Scenario: Project without tasks
    Given NW-2027-005 has no tasks
    Then its Progress shows "–"

  # AC-4 Filters
  Scenario: Filter by PM and status
    When I filter PM = "Daniel Park" and Status = Active
    Then only Daniel Park's Active projects are listed and the tiles count only those

  # AC-5 Permission
  Scenario: PM has no portfolio
    Given I am signed in as Project Manager
    When I open the portfolio address
    Then the system shows "You do not have permission to do this."
```

## 5. Business Rules & Messages
| ID | Summary |
|----|---------|
| BRL-008 | Director and PMO see all projects |
| BRL-027, BRL-042 | Overdue and progress |
| MSG-052 | "No projects match the filters." |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-021 |
| Roles | ROLE-02, ROLE-03 |
| Workflow | WF-01 |
| Entities | TBL-01, TBL-03, TBL-04, TBL-08 |
| NFRs | NFR-001, NFR-018, NFR-014, NFR-015 |
| Screens | SCR-17 (03-ui-prototype/screens) |
| APIs | API-053 |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- Data is current at the moment the page loads (replaces the Friday summary, BO-04).
