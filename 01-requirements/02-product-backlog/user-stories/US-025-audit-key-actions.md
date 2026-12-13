# US-025 – Record key actions in an audit log

| Field | Value |
|-------|-------|
| Epic | EP-08 – Audit |
| Source BR | BR-025 |
| Priority (MoSCoW) | Must |
| Estimate | 2 story points |
| Release | R1 |
| Status | Ready |
| Version | 0.1 |

## 1. Story
**As the** IT Administrator (ROLE-01)
**I want** sign-ins, failed sign-ins, project status changes and timesheet decisions recorded with user and time
**So that** we can prove who did what and investigate problems

**Preconditions:** none.
**Postconditions:** one audit entry per event; entries cannot be changed or deleted through the system.

## 2. Screen Specification
**Screen:** N/A – no user screen in R1. The sources ask for recording only; reading the log is done by IT outside the user interface.

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| – | No screen |

### 2.2 Fields (audit entry)
| # | Label | Control | Mandatory | Validation (exact) | Default | Data source | Editable by |
|---|-------|---------|-----------|--------------------|---------|-------------|-------------|
| 1 | Date-time | – | Yes | UTC timestamp | now | TBL-14.occurred_at | Nobody |
| 2 | User | – | No (unknown for a failed sign-in with an unknown email) | – | – | TBL-14.user_id | Nobody |
| 3 | Action | – | Yes | SIGN_IN, SIGN_IN_FAILED, PROJECT_STATUS_CHANGED, TIMESHEET_APPROVED, TIMESHEET_REJECTED | – | TBL-14.action | Nobody |
| 4 | Affected item | – | No | Type and identifier (project code, block) | – | TBL-14.entity_type, entity_id | Nobody |
| 5 | Details | – | No | For example old → new status, attempted email | – | TBL-14.details | Nobody |

### 2.3 Actions
| Action | Control | Visible to | Enabled when | Result | Message |
|--------|---------|------------|--------------|--------|---------|
| – | – | – | – | – | – |

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Success | Audited event | Nothing visible; entry written |
| Error | Audit write fails | The user action fails too (MSG-053), so no audited action goes unrecorded |
| Permission denied | – | No user can edit or delete entries |

## 4. Acceptance Criteria
```gherkin
Feature: Audit log

  # AC-1 Sign-in events
  Scenario: Successful and failed sign-in
    Given Priya Nair has an Active account
    When she signs in, after one failed attempt
    Then the audit log has a SIGN_IN_FAILED entry with the attempted email and a SIGN_IN entry for Priya Nair, both with date-time

  # AC-2 Project status change
  Scenario: Director approves a project
    Given NW-2027-001 is Pending Approval
    When the Director approves NW-2027-001
    Then the audit log has a PROJECT_STATUS_CHANGED entry: user Martin Hale, item NW-2027-001, "Pending Approval → Active"

  # AC-3 Timesheet decisions
  Scenario: PM rejects hours
    Given Priya Nair's NW-2027-001 block for 2027-W23 is Submitted
    When Daniel Park rejects Priya Nair's NW-2027-001 hours for 2027-W23
    Then the audit log has a TIMESHEET_REJECTED entry with user, block and date-time

  # AC-4 Immutable
  Scenario: Entries cannot be changed
    Given audit entries exist
    When any user, including the Admin, looks for a way to change or delete them
    Then the system offers no such function
```

## 5. Business Rules & Messages
| ID | Summary |
|----|---------|
| BRL-046 | Audited events and data |
| MSG-053 | "Something went wrong. Try again." |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-025 |
| Roles | ROLE-01 |
| Workflow | WF-01, WF-03, WF-04 |
| Entities | TBL-14 |
| NFRs | NFR-011 |
| Screens | – |
| APIs | – (internal) |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- An audit viewer for the Admin could be a later story; it is not requested.
