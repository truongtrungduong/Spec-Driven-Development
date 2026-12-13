# US-009 – Put on hold, resume, complete or cancel a project

| Field | Value |
|-------|-------|
| Epic | EP-03 – Project Management |
| Source BR | BR-007, BR-008, BR-025 |
| Priority (MoSCoW) | Must |
| Estimate | 3 story points |
| Release | R1 |
| Status | Ready |
| Version | 0.1 |

## 1. Story
**As a** Project Manager (ROLE-04) or the Director (ROLE-02)
**I want** to change a project's status as delivery progresses: hold, resume, complete, or (Director) cancel
**So that** the project's status always shows its real situation

**Preconditions:** the project exists; the user has the right for the transition (DT-03 in business-rules.md).
**Postconditions:** new status saved; history (BRL-019) and audit (BRL-046) rows written.

## 2. Screen Specification
**Screen:** SCR-08 – Project detail, header actions · **Entry point:** project detail page.

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| Header | Status badge and the actions allowed for the current status and role |
| Modal | Confirmation dialogs; Cancel dialog with Reason |

### 2.2 Fields
| # | Label | Control (DS component) | Mandatory | Validation (exact) | Default | Data source | Editable by |
|---|-------|------------------------|-----------|--------------------|---------|-------------|-------------|
| 1 | Reason (cancel dialog) | Text area | Yes | 1–500 characters (BRL-016) | – | TBL-06.reason | Director |
| 2 | Reason (hold dialog) | Text area | No | 0–500 characters | – | TBL-06.reason | PM |

### 2.3 Actions
| Action | Control | Visible to | Enabled when | Result | Message |
|--------|---------|------------|--------------|--------|---------|
| Put on hold | Secondary button → dialog | PM of the project | Active | On Hold | MSG-026 |
| Resume | Secondary button | PM of the project | On Hold | Active | MSG-026 |
| Mark completed | Primary button → confirm | PM of the project | Active | Completed; project read-only | MSG-026 |
| Cancel project | Danger button → dialog with reason | Director | Draft, Pending Approval, Active, On Hold | Cancelled; project read-only | MSG-027 (confirm), MSG-026, MSG-025 |

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Loading | Action confirmed | Busy indicator |
| Error | Failed | Alert MSG-053 |
| Validation error | Cancel without reason | MSG-025 |
| Success | Status changed | Toast MSG-026; badge updated |
| Final | Completed or Cancelled | No status actions; MSG-028 on any change attempt |
| Permission denied | Role lacks the transition | Action hidden; API refusal MSG-029 |

## 4. Acceptance Criteria
```gherkin
Feature: Change project status

  # AC-1 Hold and resume
  Scenario: PM puts a project on hold and resumes it
    Given NW-2027-001 is Active and I am its PM
    When I press "Put on hold" and confirm
    Then the system shows "Project NW-2027-001 is now On Hold."
    And members cannot log time on it (BRL-035)
    When I press "Resume"
    Then its status is Active

  # AC-2 Complete
  Scenario: PM completes a project
    Given NW-2027-001 is Active
    When I press "Mark completed" and confirm
    Then its status is Completed and the project is read-only

  # AC-3 Cancel needs a reason
  Scenario: Director cancels without reason
    Given I am the Director and NW-2027-002 is On Hold
    When I press "Cancel project" and confirm with an empty reason
    Then the system shows "Enter a reason."

  # AC-4 Completed cannot be cancelled
  Scenario: No actions on a completed project
    Given NW-2027-001 is Completed
    When I open it as Director
    Then "Cancel project" is not shown

  # AC-5 Permission
  Scenario: PM cannot cancel
    Given I am the PM of NW-2027-002
    Then "Cancel project" is not shown
    And a cancel request is refused with "You do not have permission to do this."

  # AC-6 History
  Scenario: Status changes are recorded
    When any status change is made
    Then the project history shows the old status, new status, user, date-time and reason
```

## 5. Business Rules & Messages
| ID | Summary |
|----|---------|
| BRL-015 | Allowed transitions and actors |
| BRL-016 | Reason required for cancel |
| BRL-017, BRL-018 | Read-only final statuses; never deleted |
| BRL-019, BRL-046 | History and audit |
| MSG-026 | "Project {code} is now {status}." |
| MSG-027 | "Cancel project {code}? A cancelled project cannot be reopened." |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-007, BR-008, BR-025 |
| Roles | ROLE-02, ROLE-04 |
| Workflow | WF-01 |
| Entities | TBL-04, TBL-06, TBL-14 |
| NFRs | NFR-011 |
| Screens | SCR-08 (03-ui-prototype/screens) |
| APIs | API-023 |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- The optional hold reason is a BA proposal (ASM-29); only reject and cancel reasons are required by the sources.
