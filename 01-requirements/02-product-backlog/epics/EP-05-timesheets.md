# EP-05 – Timesheets

| Field | Value |
|-------|-------|
| Source BR | BR-016, BR-017, BR-018, BR-019, BR-020 |
| Business objective | BO-01 |
| Priority | Must |
| Release | R1 |
| Owner | Product owner (Sofia Reyes, PMO Manager – BA proposal) |
| Stories / points | 3 / 21 |

## 1. Goal
Replace the shared timesheet file with weekly logging, on-time submission and per-project approval.

## 2. Scope
- In: Weekly grid, submission with deadline, approval per project block, history.
- Out: Payroll and invoicing (BRD §4.2); leave management.

## 3. User Stories
| ID | Title | Role | Priority | Points | Status |
|----|-------|------|----------|--------|--------|
| [US-018](../user-stories/US-018-log-weekly-hours.md) | Log hours in my weekly timesheet | ROLE-04, ROLE-05 | Must | 8 | Ready |
| [US-019](../user-stories/US-019-submit-weekly-timesheet.md) | Submit my weekly timesheet and follow its approval | ROLE-04, ROLE-05 | Must | 5 | Ready |
| [US-020](../user-stories/US-020-approve-or-reject-hours.md) | Approve or reject submitted hours | ROLE-03, ROLE-04 | Must | 8 | Ready |

## 4. Related Specifications
| Type | IDs |
|------|-----|
| Workflows | WF-03 |
| Entities | TBL-10, TBL-11, TBL-12, TBL-13 |
| Business rules | BRL-031…BRL-041 |
| NFRs | NFR-003, NFR-011 |

## 5. Acceptance (epic level)
All stories above meet the Definition of Done, and every acceptance criterion has a passing test.
