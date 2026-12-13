# US-010 – View my projects and a project's details

| Field | Value |
|-------|-------|
| Epic | EP-03 – Project Management |
| Source BR | BR-003, BR-008, BR-009 |
| Priority (MoSCoW) | Must |
| Estimate | 3 story points |
| Release | R1 |
| Status | Ready |
| Version | 0.1 |

## 1. Story
**As a** Project Manager (ROLE-04) or Team Member (ROLE-05)
**I want** to see the projects I belong to and open a project's details, members, milestones, tasks and history
**So that** I have one place for everything about my projects

**Preconditions:** signed in. Directors and PMO Managers use the Portfolio (US-021) and can open the same detail page.
**Postconditions:** none (read only).

## 2. Screen Specification
**Screen:** SCR-06 – Projects list; SCR-08 – Project detail · **Entry point:** main navigation "Projects".

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| Header (list) | Title "My projects"; "New project" (PM only, US-006) |
| Filter bar (list) | Status select (default: Draft, Pending Approval, Active, On Hold); search by code or name |
| Main (list) | Project cards or rows |
| Header (detail) | Code, name, status badge, actions (US-006, US-007, US-009) |
| Main (detail) | Tabs: Overview (project data), Tasks (US-014), Milestones (US-012), Members (US-011), History |

### 2.2 Fields (detail – Overview tab, read only)
| # | Label | Control (DS component) | Mandatory | Validation (exact) | Default | Data source | Editable by |
|---|-------|------------------------|-----------|--------------------|---------|-------------|-------------|
| 1 | Code | Text | – | – | – | TBL-04.code | – |
| 2 | Client | Text | – | – | – | TBL-03.name | – |
| 3 | Type | Text | – | – | – | TBL-04.project_type | – |
| 4 | Project Manager | Text | – | – | – | TBL-01.full_name | – |
| 5 | Start – End | Date range | – | – | – | TBL-04.start_date, end_date | – |
| 6 | Budget | "1,200 h · 66,000 USD" | – | – | – | TBL-04.budget_hours, budget_amount | – |
| 7 | Progress | Progress bar + % | – | BRL-042 | – | computed | – |
| 8 | Overdue tasks | Number badge | – | BRL-027 | – | computed | – |

### 2.3 Actions
| Action | Control | Visible to | Enabled when | Result | Message |
|--------|---------|------------|--------------|--------|---------|
| Open project | Row/card click | Members; Director; PMO Manager | Always | Detail opens | – |
| Filter / search | Filter bar | All | Always | List refreshes | MSG-052 if empty |

### 2.4 Table / list columns (list)
| Column | Source | Format | Sortable | Filterable |
|--------|--------|--------|----------|------------|
| Code | TBL-04.code | Text | Yes | Search |
| Name | TBL-04.name | Text | Yes (default A–Z) | Search |
| Client | TBL-03.name | Text | Yes | No |
| PM | TBL-01.full_name | Text | Yes | No |
| Status | TBL-04.status | Badge | Yes | Yes |
| End date | TBL-04.end_date | dd/mm/yyyy (ASM-36) | Yes | No |
| Progress | BRL-042 | % | No | No |

### 2.5 History tab columns
| Column | Source | Format |
|--------|--------|--------|
| Date-time | TBL-06.changed_at | dd/mm/yyyy HH:mm (ASM-36) |
| From → To | TBL-06.from_status, to_status | Badges |
| By | TBL-01.full_name | Text |
| Reason | TBL-06.reason | Text or "–" |

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Empty | Member of no project | "You are not a member of any project yet." |
| Empty (filtered) | No match | MSG-052 |
| Loading | Loading | Skeleton |
| Error | Failed | Alert MSG-053 |
| Success | Loaded | List / detail |
| Permission denied | Opening a project the user is not a member of | MSG-029 page |

## 4. Acceptance Criteria
```gherkin
Feature: View my projects

  # AC-1 Happy path
  Scenario: Team Member sees only her projects
    Given Priya Nair is a member of NW-2027-001 and NW-2027-003 only
    When she opens "Projects"
    Then exactly those 2 projects are listed

  # AC-2 Default filter hides finished projects
  Scenario: Completed projects hidden by default
    Given NW-2026-010 is Completed and I am a member
    When I open "Projects"
    Then NW-2026-010 is not listed until I add "Completed" to the Status filter

  # AC-3 History
  Scenario: History tab shows status changes
    Given NW-2027-001 was rejected once and then approved
    When I open its History tab
    Then I see 4 rows: created (Draft), submitted, rejected with reason, approved – newest first

  # AC-4 Permission
  Scenario: Non-member cannot open a project
    Given Priya Nair is not a member of NW-2027-002
    When she opens its address
    Then the system shows "You do not have permission to do this."

  # AC-5 Removed member loses access
  Scenario: Removed member
    Given Priya Nair was removed from NW-2027-003
    When she opens "Projects"
    Then NW-2027-003 is no longer listed
```

## 5. Business Rules & Messages
| ID | Summary |
|----|---------|
| BRL-008 | Project visibility by role and membership |
| BRL-022 | Removed members lose access |
| BRL-027, BRL-042 | Overdue and progress |
| MSG-052 | "No projects match the filters." |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-003, BR-008, BR-009 |
| Roles | ROLE-02, ROLE-03, ROLE-04, ROLE-05 |
| Workflow | WF-01 |
| Entities | TBL-03, TBL-04, TBL-05, TBL-06 |
| NFRs | NFR-001 |
| Screens | SCR-06, SCR-08 (03-ui-prototype/screens) |
| APIs | API-019, API-021, API-024, API-025 |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- None.
