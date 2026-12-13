# US-022 – Timesheet compliance report

| Field | Value |
|-------|-------|
| Epic | EP-06 – Portfolio and Reporting |
| Source BR | BR-022 |
| Priority (MoSCoW) | Should |
| Estimate | 3 story points |
| Release | R1 |
| Status | Ready |
| Version | 0.1 |

## 1. Story
**As the** PMO Manager (ROLE-03)
**I want** to see, for a chosen week, who submitted on time, who submitted late and who has not submitted
**So that** I can follow up and measure the on-time KPI (BO-01)

**Preconditions:** signed in as PMO Manager.
**Postconditions:** none (read only).

## 2. Screen Specification
**Screen:** SCR-18 – Timesheet compliance · **Entry point:** main navigation "Reports → Timesheet compliance".

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| Header | Title "Timesheet compliance"; week selector (default previous week) |
| Summary | Tiles: On time n (x %), Late n, Not submitted n; on-time % against the target 95 % |
| Filter bar | Result select (All, On time, Late, Not submitted); Job role select |
| Main | People list |

### 2.2 Fields
None (report page). Columns below.

### 2.3 Actions
| Action | Control | Visible to | Enabled when | Result | Message |
|--------|---------|------------|--------------|--------|---------|
| Change week | Week selector | PMO Manager | Weeks up to the previous week | Report refreshes | – |
| Filter | Filter bar | PMO Manager | Always | List refreshes | – |

### 2.4 Table / list columns
| Column | Source | Format | Sortable | Filterable |
|--------|--------|--------|----------|------------|
| Person | TBL-01.full_name | Text | Yes (default A–Z) | No |
| Job role | TBL-02.name | Text | Yes | Yes |
| System role | TBL-01.system_role | Text | Yes | No |
| Result | BRL-043 | Badge On time / Late / Not submitted | Yes | Yes |
| Submitted on | TBL-10.submitted_at | dd/mm/yyyy HH:mm (ASM-36) or "–" | Yes | No |
| Hours | sum TBL-12.hours | 40 h | Yes | No |

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Empty | No one in scope | "No people to report for this week." |
| Loading | Loading | Skeleton |
| Error | Failed | Alert MSG-053 |
| Success | Loaded | Tiles and list |
| Permission denied | Any other role | Not in navigation; MSG-029 |

## 4. Acceptance Criteria
```gherkin
Feature: Timesheet compliance report

  # AC-1 Happy path
  Scenario: Report for a week
    Given 56 Active PMs and Team Members
    And for week 2027-W23, 50 submitted by Monday 12:00, 4 after, 2 not at all
    When I open the report for 2027-W23
    Then the tiles show On time 50 (89.3 %), Late 4, Not submitted 2

  # AC-2 Zero-hour week counts
  Scenario: Leave week counts as submitted
    Given Lan Tran submitted week 2027-W23 with 0 hours on time
    Then she is listed as On time

  # AC-3 Late is kept after resubmission
  Scenario: Rejected and resubmitted
    Given Priya Nair submitted on time and one block was later rejected and resubmitted
    Then she is listed as On time (ASM-10)

  # AC-4 Scope
  Scenario: Director, PMO Manager and Admin are not counted
    Then they do not appear in the list

  # AC-5 Permission
  Scenario: PM cannot open the report
    Given I am signed in as Project Manager
    When I open the report address
    Then the system shows "You do not have permission to do this."
```

## 5. Business Rules & Messages
| ID | Summary |
|----|---------|
| BRL-036 | On-time/late definition |
| BRL-043 | Compliance population and percentage |
| MSG-053 | "Something went wrong. Try again." |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-022 |
| Roles | ROLE-03 |
| Workflow | WF-03 |
| Entities | TBL-01, TBL-02, TBL-10, TBL-12 |
| NFRs | NFR-001, NFR-021 |
| Screens | SCR-18 (03-ui-prototype/screens) |
| APIs | API-054 |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- People are counted if their account is Active at the time the report is viewed (ASM-30).
