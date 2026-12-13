# US-020 – Approve or reject submitted hours

| Field | Value |
|-------|-------|
| Epic | EP-05 – Timesheets |
| Source BR | BR-018, BR-020, BR-025 |
| Priority (MoSCoW) | Must |
| Estimate | 8 story points |
| Release | R1 |
| Status | Ready |
| Version | 0.1 |

## 1. Story
**As a** Project Manager (ROLE-04), or the PMO Manager (ROLE-03) for PMs' own hours
**I want** to review each person's submitted hours for my project and approve or reject them
**So that** only checked hours are final, and mistakes go back to the person with a reason

**Preconditions:** a project block is Submitted and the user is its approver (DT-02).
**Postconditions:** approved → locked; rejected → editable by the person, who is emailed (MSG-066). History (BRL-041) and audit (BRL-046) rows written.

## 2. Screen Specification
**Screen:** SCR-16 – Timesheet approvals · **Entry point:** main navigation "Approvals" with a count badge (PMs and PMO Manager); email link.

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| Header | Title "Timesheet approvals"; week selector (default: previous week); deadline text "Approve by Wednesday {date} 18:00" |
| Filter bar | Project select (projects I approve for), Status select (default Submitted) |
| Main | List of project blocks: one row per person and project |
| Side panel | Block detail: task × day grid of the hours (read-only), day totals, the person's other comments |
| Modal | Reject dialog with Comment |

### 2.2 Fields
| # | Label | Control (DS component) | Mandatory | Validation (exact) | Default | Data source | Editable by |
|---|-------|------------------------|-----------|--------------------|---------|-------------|-------------|
| 1 | Comment (reject dialog) | Text area | Yes | 1–500 characters (BRL-038, MSG-050) | – | TBL-11.decision_comment | Approver |

### 2.3 Actions
| Action | Control | Visible to | Enabled when | Result | Message |
|--------|---------|------------|--------------|--------|---------|
| Approve | Primary button (row and panel) | Approver | Block Submitted | Block Approved and locked | MSG-048 |
| Reject | Danger button → dialog | Approver | Block Submitted | Block Rejected, returned with comment | MSG-049; MSG-050 if no comment |
| Approve selected | Bulk action | Approver | ≥ 1 Submitted block selected | All selected blocks Approved | MSG-048 per block (summary toast) |

### 2.4 Table / list columns
| Column | Source | Format | Sortable | Filterable |
|--------|--------|--------|----------|------------|
| Person | TBL-01.full_name | Text | Yes | No |
| Project | TBL-04.code | Text | Yes | Yes |
| Hours | sum TBL-12.hours | 38.5 h | Yes | No |
| Submitted on | TBL-11.submitted_at | dd/mm/yyyy HH:mm (ASM-36); "Late" tag if the week is late | Yes (default oldest first) | No |
| Status | TBL-11.status | Badge; "Overdue" tag if still Submitted after Wednesday 18:00 (BRL-039) | Yes | Yes |

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Empty | Nothing waiting | MSG-054 "No hours are waiting for your approval." |
| Loading | Loading | Skeleton |
| Error | Failed | Alert MSG-053 |
| Validation error | Reject without comment | MSG-050 |
| Success | Decided | Toast MSG-048 / MSG-049; row leaves the Submitted filter |
| Overdue | After Wednesday 18:00 | Rows still Submitted carry an "Overdue" tag |
| Permission denied | Not the approver of the block | Row not listed; API refusal MSG-029 |

## 4. Acceptance Criteria
```gherkin
Feature: Approve or reject hours

  # AC-1 Approve
  Scenario: PM approves a member's hours
    Given Priya Nair submitted 22 h for NW-2027-001 in week 2027-W23 and I am the PM of NW-2027-001
    When I press "Approve" on her row
    Then the system shows "Hours of Priya Nair for NW-2027-001 approved."
    And those hours are locked for everyone
    And the approval with my name and the date-time is in the block history and the audit log

  # AC-2 Reject with comment
  Scenario: PM rejects hours
    When I press "Reject" on Priya Nair's row, enter "Wednesday hours belong to NW-2027-003" and confirm
    Then the system shows "Hours of Priya Nair for NW-2027-001 rejected and returned to them."
    And she receives "[PMS] Your hours for NW-2027-001, week 2027-W23, were rejected: Wednesday hours belong to NW-2027-003"

  # AC-3 Comment required
  Scenario: Reject without comment
    When I reject with an empty comment
    Then the system shows "Enter a comment to explain the rejection."

  # AC-4 Only own project
  Scenario: PM sees only blocks of her projects
    Given Priya Nair also submitted 16 h for NW-2027-003, whose PM is someone else
    Then her NW-2027-003 block is not in my list

  # AC-5 PM's own hours go to the PMO Manager
  Scenario: PMO Manager approves a PM's hours
    Given Daniel Park, PM of NW-2027-001, submitted 6 h for NW-2027-001
    Then his block appears in the PMO Manager's approvals, not in his own
    And the PMO Manager can approve it

  # AC-6 Overdue tag
  Scenario: Approval after Wednesday 18:00
    Given it is Wednesday 2027-06-16 18:01 and a 2027-W23 block is still Submitted
    Then its row shows "Overdue" and can still be approved

  # AC-7 Permission
  Scenario: Team Member cannot approve
    Given I am a Team Member
    Then "Approvals" is not in the navigation
```

## 5. Business Rules & Messages
| ID | Summary |
|----|---------|
| BRL-038 | Approval per block; PMO for PMs; comment on reject |
| BRL-039 | Wednesday 18:00 deadline; Overdue tag |
| BRL-041, BRL-046 | History and audit |
| DT-02 | Who approves |
| MSG-048…MSG-050, MSG-054, MSG-066 | Messages |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-018, BR-020, BR-023, BR-025 |
| Roles | ROLE-03, ROLE-04 |
| Workflow | WF-03 (Submitted → Approved / Rejected) |
| Entities | TBL-10, TBL-11, TBL-12, TBL-13, TBL-14 |
| NFRs | NFR-011, NFR-014, NFR-015, NFR-021 |
| Screens | SCR-16 (03-ui-prototype/screens) |
| APIs | API-048, API-049, API-050, API-051, API-052 |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- ASM-18: no escalation in R1.
