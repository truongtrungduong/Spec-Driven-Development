# US-029 – Plan resource allocation

| Field | Value |
|-------|-------|
| Epic | EP-10 – Resource Allocation |
| Source BR | BR-029 |
| Priority (MoSCoW) | Should |
| Estimate | 8 story points |
| Release | R2 |
| Status | Ready |
| Version | 0.1 |

## 1. Story
**As the** PMO Manager (ROLE-03)
**I want** to allocate each person to projects as a percentage of each week in one grid
**So that** I see who is free or overloaded and can plan staffing (BO-06)

**Preconditions:** signed in as PMO Manager.
**Postconditions:** allocations saved; over-allocation is allowed with a warning (BRL-051).

## 2. Screen Specification
**Screen:** SCR-20 – Resource allocation · **Entry point:** main navigation "Resource allocation".

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| Header | Title "Resource allocation"; week range selector (default: current week + next 7 weeks) |
| Filter bar | Job role select; search by person |
| Main | Grid: people down the side (expandable to one sub-row per project), weeks across the top; person row shows the weekly total, project sub-rows show the allocation |
| Below person | "Add project" to add a sub-row for a project in Draft, Pending Approval, Active or On Hold (BRL-052) |
| Footer | Save, Cancel |

### 2.2 Fields
| # | Label | Control (DS component) | Mandatory | Validation (exact) | Default | Data source | Editable by |
|---|-------|------------------------|-----------|--------------------|---------|-------------|-------------|
| 1 | Person (row) | Text | – | Active PMs and Team Members | – | TBL-15.user_id → TBL-01 | – |
| 2 | Project (sub-row) | Select | Yes per sub-row | Projects in Draft, Pending Approval, Active or On Hold | – | TBL-15.project_id → TBL-04 | PMO Manager |
| 3 | Allocation % (cell) | Number input | No | Whole number 1–100 (BRL-051, MSG-072); empty = none | empty | TBL-15.percent, week_start | PMO Manager |
| 4 | Weekly total | Read-only, warning style if > 100 | – | Sum of the person's allocations in the week | 0 | computed | – |

### 2.3 Actions
| Action | Control | Visible to | Enabled when | Result | Message |
|--------|---------|------------|--------------|--------|---------|
| Save | Primary button | PMO Manager | Changes valid | Saved; warning for each person-week above 100 % | MSG-058, or MSG-057 per over-allocated person-week |
| Cancel | Secondary button | PMO Manager | Changes exist | Discard | – |

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Empty | No allocations | Grid with people and empty cells |
| Loading | Loading | Skeleton |
| Error | Failed | Alert MSG-053 |
| Validation error | Not 1–100 | MSG-072 in the cell |
| Success | Saved | Toast MSG-058 |
| Warning | Total > 100 % | Total cell in warning style; toast MSG-057 |
| Permission denied | Any other role | Not in navigation; PMs use US-030 |

## 4. Acceptance Criteria
```gherkin
Feature: Plan resource allocation

  # AC-1 Happy path
  Scenario: Allocate a developer to two projects
    When I allocate Priya Nair 50 % to NW-2027-001 and 50 % to NW-2027-003 in week 2027-W45 and press "Save"
    Then the system shows "Allocations saved."
    And her total for 2027-W45 shows 100 %

  # AC-2 Over-allocation warning
  Scenario: Above 100 % still saves
    Given Priya Nair has 60 % on NW-2027-001 in 2027-W47
    When I add 60 % on NW-2027-005 for 2027-W47 and press "Save"
    Then the allocations are saved
    And the system shows "Saved. Priya Nair is allocated 120 % in week 2027-W47, which is above 100 %."

  # AC-3 Validation
  Scenario: Invalid percentage
    When I enter 0 or 150 or 33.5 in a cell
    Then the cell shows "Enter a whole number from 1 to 100."

  # AC-4 Permission
  Scenario: PM cannot change allocations
    Given I am signed in as Project Manager
    When I send a request to change an allocation
    Then it is refused with "You do not have permission to do this."
```

## 5. Business Rules & Messages
| ID | Summary |
|----|---------|
| BRL-051 | 1–100 %, warn above 100 % per week |
| BRL-052 | Only the PMO Manager edits |
| MSG-057 | "Saved. {full name} is allocated {total} % in week {week}, which is above 100 %." |
| MSG-058 | "Allocations saved." |
| MSG-072 | "Enter a whole number from 1 to 100." |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-029 |
| Roles | ROLE-03 |
| Workflow | – |
| Entities | TBL-01, TBL-04, TBL-15 |
| NFRs | NFR-001 |
| Screens | SCR-20 (03-ui-prototype/screens) |
| APIs | API-057, API-058 |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- Allocations to Draft and Pending projects support planning before approval (ASM-31). Clearing a cell deletes the allocation (BRL-052).
