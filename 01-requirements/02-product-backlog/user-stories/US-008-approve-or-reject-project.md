# US-008 – Approve or reject a project

| Field | Value |
|-------|-------|
| Epic | EP-03 – Project Management |
| Source BR | BR-006, BR-008, BR-025 |
| Priority (MoSCoW) | Must |
| Estimate | 3 story points |
| Release | R1 |
| Status | Ready |
| Version | 0.1 |

## 1. Story
**As the** Director (ROLE-02)
**I want** to see projects waiting for my approval and approve or reject each one with a reason
**So that** only projects I agree with start, and nobody logs time before that

**Preconditions:** signed in as Director; the project is Pending Approval.
**Postconditions:** approved → Active; rejected → Draft with the reason. History (BRL-019) and audit (BRL-046) rows are written; the PM is emailed (MSG-062 / MSG-063).

## 2. Screen Specification
**Screen:** SCR-13 – Project approvals (list with decision panel); project detail SCR-08 also offers Approve / Reject · **Entry point:** main navigation "Project approvals" (Director) with a count badge; email link.

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| Header | Title "Project approvals" |
| Main | List of Pending Approval projects; selecting one opens its detail |
| Side panel | Project summary (code, name, client, type, PM, dates, budget hours and amount, members) and actions Approve / Reject |
| Modal | Reject dialog with Reason |

### 2.2 Fields
| # | Label | Control (DS component) | Mandatory | Validation (exact) | Default | Data source | Editable by |
|---|-------|------------------------|-----------|--------------------|---------|-------------|-------------|
| 1 | Reason (reject dialog) | Text area | Yes | 1–500 characters (BRL-016) | – | TBL-06.reason | Director |

### 2.3 Actions
| Action | Control | Visible to | Enabled when | Result | Message |
|--------|---------|------------|--------------|--------|---------|
| Approve | Primary button | Director | Status Pending Approval | Status Active | MSG-023 |
| Reject | Secondary (danger) button → dialog | Director | Status Pending Approval | Status Draft with reason | MSG-024; MSG-025 if no reason |

### 2.4 Table / list columns
| Column | Source | Format | Sortable | Filterable |
|--------|--------|--------|----------|------------|
| Code | TBL-04.code | Text | Yes | No |
| Project name | TBL-04.name | Text | Yes | No |
| Client | TBL-03.name | Text | Yes | No |
| PM | TBL-01.full_name | Text | Yes | No |
| Budget amount | TBL-04.budget_amount | 66,000 USD | Yes | No |
| Submitted on | TBL-06.changed_at | dd/mm/yyyy HH:mm (ASM-36) | Yes (default oldest first) | No |

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Empty | Nothing waiting | "No projects are waiting for your approval." |
| Loading | Loading | Skeleton |
| Error | Failed | Alert MSG-053 |
| Validation error | Reject without reason | MSG-025 under Reason |
| Success | Decided | Toast MSG-023 / MSG-024; the project leaves the list |
| Permission denied | Not Director | Menu hidden; actions refused MSG-029 |

## 4. Acceptance Criteria
```gherkin
Feature: Approve or reject a project

  # AC-1 Approve
  Scenario: Director approves a project
    Given NW-2027-001 is Pending Approval
    When I press "Approve"
    Then the system shows "Project NW-2027-001 approved. It is now Active."
    And its members can now log time on it
    And the PM receives "[PMS] Project NW-2027-001 approved"
    And the status change is in the project history and the audit log

  # AC-2 Reject with reason
  Scenario: Director rejects a project
    When I press "Reject", enter "Budget hours too low" and confirm
    Then the system shows "Project NW-2027-001 rejected and returned to Draft."
    And the PM receives "[PMS] Project NW-2027-001 rejected: Budget hours too low"

  # AC-3 Reason required
  Scenario: Reject without reason
    When I press "Reject" and confirm with an empty reason
    Then the system shows "Enter a reason."
    And the status stays Pending Approval

  # AC-4 Permission
  Scenario: PMO Manager cannot approve projects
    Given I am signed in as PMO Manager
    Then "Project approvals" is not in the navigation
    And an approve request is refused with "You do not have permission to do this."
```

## 5. Business Rules & Messages
| ID | Summary |
|----|---------|
| BRL-015 | Only the Director approves or rejects |
| BRL-016 | Reason required on rejection |
| BRL-019, BRL-046 | History and audit |
| MSG-023 | "Project {code} approved. It is now Active." |
| MSG-024 | "Project {code} rejected and returned to Draft." |
| MSG-025 | "Enter a reason." |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-006, BR-008, BR-025 |
| Roles | ROLE-02 |
| Workflow | WF-01 (Pending Approval → Active / Draft) |
| Entities | TBL-04, TBL-06, TBL-14 |
| NFRs | NFR-011 |
| Screens | SCR-13, SCR-08 (03-ui-prototype/screens) |
| APIs | API-019, API-023 |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- None.
