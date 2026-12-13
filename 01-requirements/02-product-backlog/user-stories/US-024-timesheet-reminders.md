# US-024 – Timesheet reminder emails

| Field | Value |
|-------|-------|
| Epic | EP-07 – Notifications |
| Source BR | BR-024 |
| Priority (MoSCoW) | Should |
| Estimate | 3 story points |
| Release | R1 |
| Status | Ready |
| Version | 0.1 |

## 1. Story
**As a** Team Member (ROLE-05) or Project Manager (ROLE-04)
**I want** a reminder on Friday afternoon and on Monday morning if I have not submitted my week
**So that** I submit on time without the PMO chasing me

**Preconditions:** the person's account is Active and their system role is Team Member or Project Manager.
**Postconditions:** reminder emails sent at the scheduled times (UTC+7).

## 2. Screen Specification
**Screen:** N/A – no user screen; scheduled emails only.

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| Email body | Greeting; the week and its deadline; hours saved so far; link "Open my timesheet" |

### 2.2 Fields (schedule)
| # | When | Condition | Recipient | Subject (exact) |
|---|------|-----------|-----------|-----------------|
| 1 | Every Friday 15:00 | The current week is not submitted | The person | MSG-067 "[PMS] Reminder: please submit your timesheet for week {week}" |
| 2 | Every Monday 09:00 | The previous week is not submitted | The person | MSG-068 "[PMS] Your timesheet for week {week} was due Monday 12:00" |

### 2.3 Actions
| Action | Control | Visible to | Enabled when | Result | Message |
|--------|---------|------------|--------------|--------|---------|
| Open my timesheet | Link in email | Recipient | Always | Opens US-018 for that week | – |

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Success | Scheduled time | Email in the inbox |
| Error | SMTP relay unavailable | Retried; logged |
| Not sent | Week already submitted, user Inactive, or role not PM/Team Member | No email |

## 4. Acceptance Criteria
```gherkin
Feature: Timesheet reminders

  # AC-1 Friday reminder
  Scenario: Friday reminder for an unsubmitted week
    Given Priya Nair has not submitted week 2027-W23
    When the clock reaches Friday 2027-06-11 15:00
    Then she receives "[PMS] Reminder: please submit your timesheet for week 2027-W23"

  # AC-2 Monday reminder
  Scenario: Monday reminder for last week
    Given Priya Nair has still not submitted week 2027-W23
    When the clock reaches Monday 2027-06-14 09:00
    Then she receives "[PMS] Your timesheet for week 2027-W23 was due Monday 12:00"

  # AC-3 No reminder after submission
  Scenario: Already submitted
    Given Lan Tran submitted week 2027-W23 on Friday 2027-06-11 at 14:00
    When the Friday 15:00 and Monday 09:00 reminders run
    Then she receives no reminder for that week

  # AC-4 Roles that do not log time
  Scenario: Director gets no reminder
    Given the Director, the PMO Manager and the Admin have no submitted timesheets
    When any reminder runs
    Then none of them receives a timesheet reminder
```

## 5. Business Rules & Messages
| ID | Summary |
|----|---------|
| BRL-045 | Reminder times, condition and recipients |
| MSG-067 | "[PMS] Reminder: please submit your timesheet for week {week}" |
| MSG-068 | "[PMS] Your timesheet for week {week} was due Monday 12:00" |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-024 |
| Roles | ROLE-04, ROLE-05 |
| Workflow | WF-03 |
| Entities | TBL-01, TBL-10 |
| NFRs | NFR-017, NFR-021 |
| Screens | – (email only) |
| APIs | – (scheduled job, Step 5) |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- Public holidays are not considered (not requested).
