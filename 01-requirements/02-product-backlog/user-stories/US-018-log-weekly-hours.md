# US-018 – Log hours in my weekly timesheet

| Field | Value |
|-------|-------|
| Epic | EP-05 – Timesheets |
| Source BR | BR-016 |
| Priority (MoSCoW) | Must |
| Estimate | 8 story points |
| Release | R1 |
| Status | Ready |
| Version | 0.1 |

## 1. Story
**As a** Team Member (ROLE-05) or Project Manager (ROLE-04)
**I want** to enter my hours per task per day in a weekly grid and save them during the week
**So that** I record my time while I still remember it, in under two minutes a week

**Preconditions:** signed in as Team Member or Project Manager.
**Postconditions:** entries saved in the week's Draft (or Rejected) project blocks.

## 2. Screen Specification
**Screen:** SCR-15 – My timesheet · **Entry point:** main navigation "Timesheet" (opens the current week).

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| Header | Week selector "‹ 2027-W23 (07 Jun – 13 Jun 2027) ›"; week status badge; deadline text "Due Monday 14 Jun 12:00"; actions Save, Submit week (US-019) |
| Main | Grid: one row per task (grouped by project), columns Mon–Sun, row total; footer row with day totals and week total |
| Below grid | "Add row": select a task from my Active projects |
| Side panel | Per-project block status (US-019) and rejection comments |

### 2.2 Fields
| # | Label | Control (DS component) | Mandatory | Validation (exact) | Default | Data source | Editable by |
|---|-------|------------------------|-----------|--------------------|---------|-------------|-------------|
| 1 | Task (row) | Select (searchable), grouped by project | Yes per row | Tasks of Active projects where I am a current member (BRL-035); any task status (ASM-17) | – | TBL-12.task_id → TBL-08 | Owner |
| 2 | Hours (cell, one per day) | Number input | No | > 0, steps of 0.25 (BRL-033, MSG-041); day total across all projects ≤ 12 (MSG-042); not a future day (BRL-034, MSG-043) | empty | TBL-12.hours, work_date | Owner, while block Draft or Rejected |
| 3 | Day total | Read-only number | – | ≤ 12 | 0 | computed | – |
| 4 | Week total | Read-only number | – | – | 0 | computed | – |

### 2.3 Actions
| Action | Control | Visible to | Enabled when | Result | Message |
|--------|---------|------------|--------------|--------|---------|
| Previous / next week | Icon buttons | Owner | Next week disabled beyond the current week | Grid shows that week | – |
| Add row | Button + task select | Owner | Week is Draft; after submission only for tasks of projects whose block is Rejected (BRL-056) | Empty row added | – |
| Remove row | Row icon | Owner | All the row's cells editable | Row and its hours removed on save | – |
| Save | Secondary button (also auto-hint "Unsaved changes") | Owner | Changes exist and valid | Entries saved | MSG-044 |

Keyboard: Tab moves across cells day by day; typing a number replaces the cell (NFR-003, NFR-015).

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Empty | No hours this week | Empty grid with the rows used last week pre-listed (no hours) and text "Add your hours for this week." |
| Loading | Loading | Grid skeleton |
| Error | Save failed | Alert MSG-053; unsaved values kept |
| Validation error | Rule broken | Cell outlined with error text MSG-041, MSG-042 or MSG-043; Save disabled |
| Success | Saved | Toast MSG-044 |
| Locked | Block Submitted or Approved | Cells of that project read-only, with status badge (MSG-028 on attempt) |
| Rejected | Block Rejected | Cells of that project editable again; alert with the approver's comment |
| Permission denied | Director, PMO Manager, Admin | "Timesheet" not in navigation (BRL-032) |

## 4. Acceptance Criteria
```gherkin
Feature: Log weekly hours

  # AC-1 Happy path
  Scenario: Log hours on two projects
    Given today is Thursday 2027-06-10 and I am a member of active projects NW-2027-001 and NW-2027-003
    When I enter 4 h on "Checkout page" (NW-2027-001) and 3.5 h on "Login API" (NW-2027-003) for Wednesday 2027-06-09 and press "Save"
    Then the system shows "Timesheet saved."
    And Wednesday's day total shows 7.5

  # AC-2 Quarter hours
  Scenario: Hours not in steps of 0.25
    When I enter 1.3 in a cell
    Then the cell shows "Hours must be in steps of 0.25 (for example 0.25, 0.5, 1.75)."

  # AC-3 Twelve-hour limit across projects
  Scenario: More than 12 hours in one day
    Given I have 8 h on Wednesday 2027-06-09 for NW-2027-001
    When I enter 4.25 h on Wednesday for NW-2027-003
    Then the system shows "You cannot log more than 12 hours on 2027-06-09 across all projects."

  # AC-4 No future days
  Scenario: Hours on a future day
    Given today is Thursday 2027-06-10
    When I enter hours for Friday 2027-06-11
    Then the system shows "You cannot log hours on a future day."

  # AC-5 Only Active projects where I am a member
  Scenario: Project on hold
    Given NW-2027-002 is On Hold
    When I add a row
    Then tasks of NW-2027-002 are not offered
    And a request to log hours on them is refused with "You do not have permission to do this."

  # AC-6 Locked after submit
  Scenario: Submitted block is read-only
    Given my NW-2027-001 hours for 2027-W23 are Submitted
    Then their cells cannot be edited

  # AC-7 Permission
  Scenario: Director does not log time
    Given I am signed in as Director
    Then "Timesheet" is not in the navigation
```

## 5. Business Rules & Messages
| ID | Summary |
|----|---------|
| BRL-031 | Week Mon–Sun, ISO week ID |
| BRL-032 | Only PMs and Team Members log time |
| BRL-033 | 0.25 steps; ≤ 12 h per day |
| BRL-034 | No future days |
| BRL-035 | Active projects where member |
| BRL-037 | Submitted/Approved locked; Rejected editable |
| DT-01 | Can I log here? |
| MSG-041…MSG-044 | Validation and save messages |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-016 |
| Roles | ROLE-04, ROLE-05 |
| Workflow | WF-03 (Draft) |
| Entities | TBL-08, TBL-10, TBL-11, TBL-12 |
| NFRs | NFR-001, NFR-003, NFR-014, NFR-015, NFR-021 |
| Screens | SCR-15 (03-ui-prototype/screens) |
| APIs | API-043, API-044, API-045 |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- Hours are stored per task and day; project blocks group them per project for approval (TBL-11).
