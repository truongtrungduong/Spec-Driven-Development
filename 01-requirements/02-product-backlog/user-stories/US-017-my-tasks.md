# US-017 – My tasks across projects

| Field | Value |
|-------|-------|
| Epic | EP-04 – Milestones and Tasks |
| Source BR | BR-015 |
| Priority (MoSCoW) | Must |
| Estimate | 3 story points |
| Release | R1 |
| Status | Ready |
| Version | 0.1 |

## 1. Story
**As a** Team Member (ROLE-05) or Project Manager (ROLE-04)
**I want** one list of all tasks assigned to me across my projects
**So that** I know what to work on today without checking several places

**Preconditions:** signed in as Team Member or Project Manager.
**Postconditions:** none (read only; opening a task leads to US-014).

## 2. Screen Specification
**Screen:** SCR-14 – My tasks · **Entry point:** main navigation "My tasks"; home page for PMs and Team Members.

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| Header | Title "My tasks"; counters "Overdue: n", "Due this week: n" |
| Filter bar | Project select (my projects), Status multi-select (default To Do, In Progress, In Review) |
| Main | Task list |
| Side panel | Task detail (US-014, US-015) |

### 2.2 Fields
None (list page). Columns below.

### 2.3 Actions
| Action | Control | Visible to | Enabled when | Result | Message |
|--------|---------|------------|--------------|--------|---------|
| Filter | Filter bar | User | Always | List refreshes | MSG-051 if empty |
| Open task | Row click | User | Always | Task detail opens in the side panel | – |

### 2.4 Table / list columns
| Column | Source | Format | Sortable | Filterable |
|--------|--------|--------|----------|------------|
| Project | TBL-04.code + name | "NW-2027-001 Acme web shop" | Yes | Yes |
| Title | TBL-08.title | Text | Yes | No |
| Status | TBL-08.status | Badge | Yes | Yes |
| Priority | TBL-08.priority | Badge | Yes | No |
| Due date | TBL-08.due_date | dd/mm/yyyy (ASM-36); overdue rows marked with an "Overdue" tag and warning style (BRL-027); no date shown last | Yes (default ascending) | No |

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Empty | No assigned tasks | MSG-051 "No tasks are assigned to you." |
| Loading | Loading | Skeleton rows |
| Error | Failed | Alert MSG-053 with Retry |
| Success | Loaded | List sorted by due date |
| Permission denied | Director, PMO Manager, Admin | "My tasks" is not in their navigation |

## 4. Acceptance Criteria
```gherkin
Feature: My tasks

  # AC-1 Happy path
  Scenario: Tasks from two projects in one list
    Given Priya Nair is assigned 3 open tasks in NW-2027-001 and 2 in NW-2027-003
    When she opens "My tasks"
    Then 5 tasks are listed, sorted by due date, earliest first

  # AC-2 Overdue marking
  Scenario: Overdue task is marked
    Given today is 2027-03-22 and one task is due 2027-03-19 and In Progress
    Then that row shows the tag "Overdue"
    And the header shows "Overdue: 1"

  # AC-3 Filters
  Scenario: Filter by project and status
    When she filters Project = NW-2027-003 and Status = Done
    Then only her Done tasks of NW-2027-003 are listed

  # AC-4 Removed membership
  Scenario: Tasks of a project she was removed from
    Given Priya Nair was removed from NW-2027-003
    Then tasks of NW-2027-003 no longer appear in her list

  # AC-5 Permission
  Scenario: Director has no My tasks page
    Given I am signed in as Director
    Then "My tasks" is not in the navigation
```

## 5. Business Rules & Messages
| ID | Summary |
|----|---------|
| BRL-008, BRL-022 | Only current memberships |
| BRL-027 | Overdue definition |
| MSG-051 | "No tasks are assigned to you." |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-015 |
| Roles | ROLE-04, ROLE-05 |
| Workflow | WF-02 |
| Entities | TBL-04, TBL-08 |
| NFRs | NFR-001, NFR-014, NFR-015 |
| Screens | SCR-14, SCR-12 (03-ui-prototype/screens) |
| APIs | API-042 |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- None.
