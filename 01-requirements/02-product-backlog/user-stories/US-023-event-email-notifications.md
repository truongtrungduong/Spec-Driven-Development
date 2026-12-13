# US-023 – Email notifications on key events

| Field | Value |
|-------|-------|
| Epic | EP-07 – Notifications |
| Source BR | BR-023 |
| Priority (MoSCoW) | Should |
| Estimate | 5 story points |
| Release | R1 |
| Status | Ready |
| Version | 0.1 |

## 1. Story
**As a** Director, Project Manager, PMO Manager or Team Member (ROLE-02…ROLE-05)
**I want** an email when something needs my attention or concerns my work
**So that** I react quickly without checking the system all the time

**Preconditions:** the recipient's account is Active and has an email address.
**Postconditions:** one email per event and recipient is sent through the company SMTP relay (NFR-017).

## 2. Screen Specification
**Screen:** N/A – no user screen; emails only. Each email contains a link to the related page.

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| Email subject | From the message catalogue (below) |
| Email body | Greeting with the recipient's name; one sentence describing the event; key data (project code and name, week, task title, reason or comment); a link "Open in Northwind PMS"; footer "This is an automatic message." |

### 2.2 Fields (event table)
| # | Event | Recipient | Subject (exact) | Body data | Trigger story |
|---|-------|-----------|-----------------|-----------|---------------|
| 1 | Project submitted for approval | The Director | MSG-061 "[PMS] Project {code} submitted for your approval" | Code, name, client, PM, budget | US-007 |
| 2 | Project approved | PM of the project | MSG-062 "[PMS] Project {code} approved" | Code, name, approver, date-time | US-008 |
| 3 | Project rejected | PM of the project | MSG-063 "[PMS] Project {code} rejected: {reason}" | Code, name, reason | US-008 |
| 4 | Task assigned (new assignee set) | The assignee | MSG-064 "[PMS] Task assigned to you: {title}" | Project, title, due date, priority | US-013 |
| 5 | Hours submitted for a project | PM of the project; PMO Manager when the person is the PM | MSG-065 "[PMS] {full name} submitted hours for {code}, week {week}" | Person, project, week, hours | US-019 |
| 6 | Hours rejected | The person who logged them | MSG-066 "[PMS] Your hours for {code}, week {week}, were rejected: {comment}" | Project, week, approver, comment | US-020 |

### 2.3 Actions
| Action | Control | Visible to | Enabled when | Result | Message |
|--------|---------|------------|--------------|--------|---------|
| Open in Northwind PMS | Link in email | Recipient | Always | Opens the related page after sign-in | – |

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Success | Event happens | Email arrives within 5 minutes (NFR-017) |
| Error | SMTP relay unavailable | No email; the failure is retried and logged; the user action itself still succeeds |
| Permission denied | Recipient Inactive | No email sent |

## 4. Acceptance Criteria
```gherkin
Feature: Email notifications

  # AC-1 Project submitted
  Scenario: Director is told about a submitted project
    When Daniel Park submits NW-2027-001
    Then Martin Hale receives an email with subject "[PMS] Project NW-2027-001 submitted for your approval"
    And the email contains a link to the project

  # AC-2 Rejection carries the reason
  Scenario: PM is told about a rejection
    When the Director rejects NW-2027-001 with reason "Budget hours too low"
    Then Daniel Park receives "[PMS] Project NW-2027-001 rejected: Budget hours too low"

  # AC-3 PM's own hours go to the PMO Manager
  Scenario: PM submits own hours
    When Daniel Park submits week 2027-W23 with hours on NW-2027-001, where he is PM
    Then Sofia Reyes (PMO Manager) receives "[PMS] Daniel Park submitted hours for NW-2027-001, week 2027-W23"
    And Daniel Park does not receive it

  # AC-4 Assignment only when the assignee changes
  Scenario: Editing a task without changing the assignee
    Given task "Checkout page" is assigned to Priya Nair
    When the PM changes only its due date
    Then no assignment email is sent

  # AC-5 Email failure does not block the action
  Scenario: SMTP relay down
    Given the SMTP relay is unavailable
    When a PM approves a project block
    Then the approval is saved and the email is retried later
```

## 5. Business Rules & Messages
| ID | Summary |
|----|---------|
| BRL-044 | Events and recipients |
| MSG-061…MSG-066 | Email subjects |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-023 |
| Roles | ROLE-02, ROLE-03, ROLE-04, ROLE-05 |
| Workflow | WF-01, WF-02, WF-03 |
| Entities | TBL-01, TBL-04, TBL-08, TBL-11 |
| NFRs | NFR-017 |
| Screens | – (email only) |
| APIs | – (internal: emails sent by API-023, API-033, API-035, API-046, API-051; see api-design.md §2) |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- Users cannot switch notifications off in R1 (not requested).
