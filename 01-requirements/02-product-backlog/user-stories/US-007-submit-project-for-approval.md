# US-007 – Submit a project for approval

| Field | Value |
|-------|-------|
| Epic | EP-03 – Project Management |
| Source BR | BR-006, BR-008 |
| Priority (MoSCoW) | Must |
| Estimate | 2 story points |
| Release | R1 |
| Status | Ready |
| Version | 0.1 |

## 1. Story
**As a** Project Manager (ROLE-04)
**I want** to submit my Draft project to the Director
**So that** the Director can approve it and work can start

**Preconditions:** the project is Draft and the user is its PM.
**Postconditions:** status Pending Approval; history row written (BRL-019); the Director is emailed (MSG-061, US-023).

## 2. Screen Specification
**Screen:** SCR-08 – Project detail, header actions · **Entry point:** project detail page.

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| Header | Project code and name, status badge, action "Submit for approval" |
| Modal | Confirmation dialog MSG-021 |
| Main | Project detail (US-010); when the project returned from rejection, an alert shows the Director's reason |

### 2.2 Fields
| # | Label | Control (DS component) | Mandatory | Validation (exact) | Default | Data source | Editable by |
|---|-------|------------------------|-----------|--------------------|---------|-------------|-------------|
| 1 | Last rejection reason | Alert (read-only) | – | Shown only if the latest history row is a rejection | – | TBL-06.reason | Nobody |

### 2.3 Actions
| Action | Control | Visible to | Enabled when | Result | Message |
|--------|---------|------------|--------------|--------|---------|
| Submit for approval | Primary button | PM of the project | Status Draft | Confirmation dialog | MSG-021 |
| Confirm | Primary button (dialog) | PM | – | Status Pending Approval; project read-only | MSG-022 |
| Cancel | Secondary button (dialog) | PM | – | Dialog closes | – |

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Loading | Confirm pressed | Busy indicator in the dialog |
| Error | Failed | Alert MSG-053 |
| Success | Submitted | Toast MSG-022; badge "Pending Approval"; Edit hidden |
| Returned | Rejected earlier | Warning alert "Rejected by {Director} on {date}: {reason}" |
| Permission denied | Not the PM | Action hidden; API refusal MSG-029 |

## 4. Acceptance Criteria
```gherkin
Feature: Submit a project for approval

  # AC-1 Happy path
  Scenario: PM submits a Draft project
    Given project NW-2027-001 is Draft and I am its PM
    When I press "Submit for approval" and confirm
    Then the system shows "Project NW-2027-001 submitted for approval."
    And its status is Pending Approval
    And the Director receives the email "[PMS] Project NW-2027-001 submitted for your approval"

  # AC-2 Read-only while pending
  Scenario: Pending project cannot be edited
    Given project NW-2027-001 is Pending Approval
    Then the "Edit" action is not shown

  # AC-3 Resubmit after rejection
  Scenario: Rejected project is corrected and resubmitted
    Given the Director rejected NW-2027-001 with reason "Budget hours too low"
    When I open the project
    Then I see "Rejected by Martin Hale on 2027-01-05: Budget hours too low"
    And after editing I can submit it again

  # AC-4 Permission
  Scenario: Another PM cannot submit
    Given I am a PM but not the PM of NW-2027-001
    Then "Submit for approval" is not shown
```

## 5. Business Rules & Messages
| ID | Summary |
|----|---------|
| BRL-015 | Draft → Pending Approval by the PM |
| BRL-017 | Pending projects are read-only |
| BRL-019 | Status history |
| MSG-021 | "Submit project {code} for approval? You cannot edit it while it waits for the Director." |
| MSG-022 | "Project {code} submitted for approval." |
| MSG-061 | "[PMS] Project {code} submitted for your approval" |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-006, BR-008 |
| Roles | ROLE-04 |
| Workflow | WF-01 (Draft → Pending Approval) |
| Entities | TBL-04, TBL-06 |
| NFRs | – |
| Screens | SCR-08 (03-ui-prototype/screens) |
| APIs | API-023 |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- None.
