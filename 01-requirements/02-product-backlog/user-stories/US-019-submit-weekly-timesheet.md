# US-019 – Submit my weekly timesheet and follow its approval

| Field | Value |
|-------|-------|
| Epic | EP-05 – Timesheets |
| Source BR | BR-017, BR-019 |
| Priority (MoSCoW) | Must |
| Estimate | 5 story points |
| Release | R1 |
| Status | Ready |
| Version | 0.1 |

## 1. Story
**As a** Team Member (ROLE-05) or Project Manager (ROLE-04)
**I want** to submit all hours of a week at once and see the approval status per project
**So that** my week counts as on time and I know when it is approved or must be fixed

**Preconditions:** signed in as Team Member or Project Manager; the week's grid is valid.
**Postconditions:** the week is Submitted (on time or late, BRL-036); each project block with hours becomes Submitted; the approvers are emailed (MSG-065, US-023).

## 2. Screen Specification
**Screen:** SCR-15 – My timesheet (same as US-018) · **Entry point:** "Submit week" in the timesheet header.

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| Header | Week status badge: Draft, Submitted, Submitted (late), Fully approved; action "Submit week" |
| Side panel | "Approval by project": one line per project block – project code and name, hours, status badge (Draft, Submitted, Approved, Rejected), approver, decision date-time, rejection comment |
| Modal | Submit confirmation MSG-045 (shows week total; a zero-hour week shows "0 h – for example leave") |

### 2.2 Fields
| # | Label | Control (DS component) | Mandatory | Validation (exact) | Default | Data source | Editable by |
|---|-------|------------------------|-----------|--------------------|---------|-------------|-------------|
| 1 | Week status | Badge | – | Draft / Submitted / Submitted (late) / Fully approved (BRL-040) | Draft | TBL-10.status, is_late | – |
| 2 | Block status | Badge per project | – | Draft / Submitted / Approved / Rejected | Draft | TBL-11.status | – |
| 3 | Rejection comment | Alert text | – | – | – | TBL-11.decision_comment | – |

### 2.3 Actions
| Action | Control | Visible to | Enabled when | Result | Message |
|--------|---------|------------|--------------|--------|---------|
| Submit week | Primary button → confirm | Owner | Week not yet submitted, no validation errors (zero hours allowed) | All Draft blocks Submitted; week Submitted | MSG-045, MSG-046 or MSG-047 |
| Resubmit | Primary button "Resubmit {code}" in the side panel | Owner | A block is Rejected | That block Submitted again | MSG-046 |

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Loading | Submit pressed | Busy indicator |
| Error | Failed | Alert MSG-053 |
| Success | Submitted on time | Toast MSG-046 |
| Late | Submitted after Monday 12:00 | Warning toast MSG-047; badge "Submitted (late)" |
| Rejected | A block rejected | Danger alert in the side panel with the comment; cells editable; "Resubmit" |
| Fully approved | All blocks Approved | Badge "Fully approved"; grid read-only |
| Permission denied | Not PM/Team Member | No access (BRL-032) |

## 4. Acceptance Criteria
```gherkin
Feature: Submit weekly timesheet

  # AC-1 On time
  Scenario: Submit before the deadline
    Given my week 2027-W23 has 38 h on two projects
    And it is Monday 2027-06-14 10:30
    When I press "Submit week" and confirm
    Then the system shows "Week 2027-W23 submitted."
    And both project blocks show Submitted
    And each project's approver receives "[PMS] Priya Nair submitted hours for {code}, week 2027-W23"

  # AC-2 Late
  Scenario: Submit after Monday 12:00
    Given it is Monday 2027-06-14 12:01
    When I submit week 2027-W23
    Then the system shows "Week 2027-W23 submitted after the deadline (Monday 12:00) and is marked late."

  # AC-3 Zero-hour week
  Scenario: Leave week
    Given I was on leave all of week 2027-W24 and logged no hours
    When I submit week 2027-W24
    Then the week is Submitted and counts as submitted in the compliance report

  # AC-4 Rejected block is fixed and resubmitted
  Scenario: Fix and resubmit
    Given my NW-2027-001 block for 2027-W23 is Rejected with comment "Wednesday hours belong to NW-2027-003"
    When I correct the hours and press "Resubmit NW-2027-001"
    Then that block is Submitted
    And the week keeps its original on-time mark (ASM-10)

  # AC-5 Fully approved
  Scenario: All blocks approved
    Given both project blocks of 2027-W23 are Approved
    Then the week shows "Fully approved"

  # AC-6 No change after submit
  Scenario: Submitted hours cannot be changed
    Given week 2027-W23 is Submitted
    When a request changes a Submitted entry
    Then it is refused with "This item is Submitted and cannot be changed."
```

## 5. Business Rules & Messages
| ID | Summary |
|----|---------|
| BRL-036 | Deadline Monday 12:00; late mark; zero-hour week |
| BRL-037 | Locked unless rejected |
| BRL-040 | Block statuses; fully approved |
| MSG-045 | "Submit week {week}? You cannot change submitted hours unless they are rejected." |
| MSG-046 | "Week {week} submitted." |
| MSG-047 | "Week {week} submitted after the deadline (Monday 12:00) and is marked late." |
| MSG-065 | "[PMS] {full name} submitted hours for {code}, week {week}" |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-017, BR-019, BR-023 |
| Roles | ROLE-04, ROLE-05 |
| Workflow | WF-03 |
| Entities | TBL-10, TBL-11, TBL-12 |
| NFRs | NFR-003, NFR-021 |
| Screens | SCR-15 (03-ui-prototype/screens) |
| APIs | API-043, API-046, API-047, API-049 |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- A week can be submitted before Sunday (the Friday reminder in INT-04 §7 implies this); days after the submission date simply stay empty.
