# Data Dictionary – Northwind PMS

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Data dictionary | 0.1 | Draft | 2026-12-10 | BA (Claude, sdd-supplementary-specs skill) | erd.md, user stories (field tables), business-rules.md, INT-02, INT-03, INT-05 |

**Logical types:** Text(n), Integer, Decimal(p,s), Date (calendar date in UTC+7), DateTime (stored in UTC, shown in UTC+7, ISO 8601), Boolean, Enum, Identifier (system-generated, never shown to users).
**Audit columns** (created_at, updated_at) are listed only where the business uses them; Step 5 may add them everywhere.
**Lengths** not stated by the sources follow ASM-06. **Retention:** all project data is kept 5 years after the project is Completed or Cancelled (NFR-007).

## TBL-01 – user
**Description:** A person who can sign in. Never deleted (BRL-003). **PII:** yes (name, email).

| # | Attribute | Logical type | Length | Mandatory | Default | Format / Allowed values | Unique | Description | PII | Source |
|---|-----------|--------------|--------|-----------|---------|-------------------------|--------|-------------|-----|--------|
| 1 | id | Identifier | – | Yes | system | – | Yes | Technical key | No | – |
| 2 | full_name | Text | 100 | Yes | – | 1–100 chars | No | Display name | Yes | INT-05 §3; US-003 |
| 3 | email | Text | 254 | Yes | – | Valid email; compared case-insensitively | Yes | Sign-in name | Yes | BRL-001 |
| 4 | password_hash | Text | 255 | Yes | – | One-way hash (never the plain password) | No | Stored password | Yes | BRL-004 |
| 5 | job_role_id | Identifier → TBL-02 | – | Yes | – | One of 5 job roles | No | Job role | No | BRL-002 |
| 6 | system_role | Enum | – | Yes | Team Member | Admin, Director, PMO Manager, Project Manager, Team Member | No | Rights in the system | No | BRL-002 |
| 7 | status | Enum | – | Yes | Active | Active, Inactive | No | Inactive users cannot sign in; Admin cannot deactivate self | No | BRL-003, BRL-054 |
| 8 | failed_attempts | Integer | – | Yes | 0 | 0–5 | No | Failed sign-ins in a row | No | BRL-005 |
| 9 | locked_until | DateTime | – | No | – | – | No | Locked while in the future | No | BRL-005 |
| 10 | must_change_password | Boolean | – | Yes | true | – | No | Forces change at next sign-in | No | BRL-007 |
| 11 | last_activity_at | DateTime | – | No | – | – | No | For the 30-minute timeout | No | BRL-006 |
| 12 | created_at | DateTime | – | Yes | now | – | No | Creation time | No | – |

## TBL-02 – job_role
**Description:** Job role of staff, with its current hourly cost rate (R2). **PII:** no. Cost rate visible to Admin only (BRL-047).

| # | Attribute | Logical type | Length | Mandatory | Default | Format / Allowed values | Unique | Description | PII | Source |
|---|-----------|--------------|--------|-----------|---------|-------------------------|--------|-------------|-----|--------|
| 1 | id | Identifier | – | Yes | system | – | Yes | Technical key | No | – |
| 2 | name | Text | 50 | Yes | – | Developer, Designer, QA Engineer, Business Analyst, Project Manager | Yes | Job role name | No | BRIEF §1 (3); INT-05 §12 |
| 3 | hourly_cost_rate | Decimal(10,2) | – | No (R1), Yes (R2) | – | ≥ 0, USD per hour | No | Current rate | No | BRL-047 |
| 4 | rate_changed_at | DateTime | – | No | – | – | No | Last change | No | US-026 |

## TBL-03 – client
**Description:** A customer of the agency. **PII:** contact person, email, phone are personal data of the client's staff.

| # | Attribute | Logical type | Length | Mandatory | Default | Format / Allowed values | Unique | Description | PII | Source |
|---|-----------|--------------|--------|-----------|---------|-------------------------|--------|-------------|-----|--------|
| 1 | id | Identifier | – | Yes | system | – | Yes | Technical key | No | – |
| 2 | name | Text | 100 | Yes | – | 1–100 chars | No | Client name | No | INT-02 §4 |
| 3 | contact_person | Text | 100 | Yes | – | 1–100 chars | No | Main contact | Yes | INT-02 §4 |
| 4 | contact_email | Text | 254 | Yes | – | Valid email | No | Contact email | Yes | INT-02 §4 |
| 5 | phone | Text | 30 | No | – | Digits, spaces, + - ( ) | No | Contact phone | Yes | INT-02 §4 |
| 6 | status | Enum | – | Yes | Active | Active, Inactive | No | Inactive clients cannot be chosen | No | BRL-009, BRL-010 |

## TBL-04 – project
**Description:** A client project. Never deleted (BRL-018). **PII:** no.

| # | Attribute | Logical type | Length | Mandatory | Default | Format / Allowed values | Unique | Description | PII | Source |
|---|-----------|--------------|--------|-----------|---------|-------------------------|--------|-------------|-----|--------|
| 1 | id | Identifier | – | Yes | system | – | Yes | Technical key | No | – |
| 2 | code | Text | 11 | Yes | generated | NW-YYYY-NNN, e.g. NW-2027-001 | Yes | Business key; not editable | No | BRL-011 |
| 3 | name | Text | 100 | Yes | – | 1–100 chars | No | Project name | No | BRL-012 |
| 4 | client_id | Identifier → TBL-03 | – | Yes | – | Active client when chosen | No | Client | No | BRL-010 |
| 5 | project_type | Enum | – | Yes | – | Fixed-price, Time & Materials | No | Contract type | No | BRIEF §1 (5); INT-02 §3 |
| 6 | pm_id | Identifier → TBL-01 | – | Yes | creator | System role Project Manager | No | Project Manager | No | ASM-19 |
| 7 | start_date | Date | – | Yes | – | – | No | Planned start | No | INT-02 §3 |
| 8 | end_date | Date | – | Yes | – | ≥ start_date | No | Planned end | No | BRL-013 |
| 9 | budget_hours | Decimal(10,2) | – | Yes | – | > 0 | No | Budget in hours | No | BRL-014 |
| 10 | budget_amount | Decimal(12,2) | – | Yes | – | > 0, USD | No | Budget amount | No | BRL-014 |
| 11 | status | Enum | – | Yes | Draft | Draft, Pending Approval, Active, On Hold, Completed, Cancelled (WF-01) | No | Lifecycle status | No | BRL-015 |
| 12 | budget_warning_sent_at | DateTime | – | No | – | – | No | When the 80 % email was sent (R2) | No | BRL-050 |
| 13 | created_at | DateTime | – | Yes | now | – | No | Creation time; YYYY of the code | No | BRL-011 |

## TBL-05 – project_member
**Description:** Membership of a user in a project. **PII:** no.

| # | Attribute | Logical type | Length | Mandatory | Default | Format / Allowed values | Unique | Description | PII | Source |
|---|-----------|--------------|--------|-----------|---------|-------------------------|--------|-------------|-----|--------|
| 1 | id | Identifier | – | Yes | system | – | Yes | Technical key | No | – |
| 2 | project_id | Identifier → TBL-04 | – | Yes | – | – | Unique with user_id among current members | Project | No | BRL-020 |
| 3 | user_id | Identifier → TBL-01 | – | Yes | – | Active PM or Team Member when added | (see above) | Member | No | BRL-020 |
| 4 | added_at | DateTime | – | Yes | now | – | No | "Member since" | No | US-011 |
| 5 | removed_at | DateTime | – | No | – | Empty = current member | No | Removal time | No | BRL-022 |

## TBL-06 – project_status_history
**Description:** One row per project status change, including creation. **PII:** no.

| # | Attribute | Logical type | Length | Mandatory | Default | Format / Allowed values | Unique | Description | PII | Source |
|---|-----------|--------------|--------|-----------|---------|-------------------------|--------|-------------|-----|--------|
| 1 | id | Identifier | – | Yes | system | – | Yes | Technical key | No | – |
| 2 | project_id | Identifier → TBL-04 | – | Yes | – | – | No | Project | No | BRL-019 |
| 3 | from_status | Enum | – | No | – | Project statuses; empty for creation | No | Old status | No | BRL-019 |
| 4 | to_status | Enum | – | Yes | – | Project statuses | No | New status | No | BRL-019 |
| 5 | changed_by | Identifier → TBL-01 | – | Yes | – | – | No | Who | No | BRL-019 |
| 6 | changed_at | DateTime | – | Yes | now | – | No | When | No | BRL-019 |
| 7 | reason | Text | 500 | Conditional | – | Required (1–500) for reject and cancel (BRL-016); optional (0–500) for put on hold (ASM-29) | No | Reason | No | BRL-016; ASM-29 |

## TBL-07 – milestone
| # | Attribute | Logical type | Length | Mandatory | Default | Format / Allowed values | Unique | Description | PII | Source |
|---|-----------|--------------|--------|-----------|---------|-------------------------|--------|-------------|-----|--------|
| 1 | id | Identifier | – | Yes | system | – | Yes | Technical key | No | – |
| 2 | project_id | Identifier → TBL-04 | – | Yes | – | – | No | Project | No | INT-03 §4 |
| 3 | name | Text | 100 | Yes | – | 1–100 chars | No | Milestone name | No | BRL-023 |
| 4 | due_date | Date | – | Yes | – | Not restricted by project dates (ASM-16) | No | Due date | No | BRL-023 |
| 5 | status | Enum | – | Yes | Open | Open, Achieved | No | Status | No | BRL-023 |
| 6 | achieved_at | Date | – | No | – | Set when Achieved; cleared on reopen | No | Achieved date | No | OBS-03 §1; US-012 |

## TBL-08 – task
| # | Attribute | Logical type | Length | Mandatory | Default | Format / Allowed values | Unique | Description | PII | Source |
|---|-----------|--------------|--------|-----------|---------|-------------------------|--------|-------------|-----|--------|
| 1 | id | Identifier | – | Yes | system | – | Yes | Technical key | No | – |
| 2 | project_id | Identifier → TBL-04 | – | Yes | – | – | No | Project | No | INT-03 §4 |
| 3 | milestone_id | Identifier → TBL-07 | – | No | – | Same project | No | Milestone | No | BRL-024 |
| 4 | title | Text | 150 | Yes | – | 1–150 chars | No | Title | No | BRL-024 |
| 5 | description | Text | 4000 | No | – | – | No | Description | No | INT-03 §5; ASM-06 |
| 6 | assignee_id | Identifier → TBL-01 | – | No | – | Current project member when set | No | Assignee | No | BRL-024 |
| 7 | priority | Enum | – | Yes | Medium | Low, Medium, High, Urgent | No | Priority | No | BRL-025 |
| 8 | status | Enum | – | Yes | To Do | To Do, In Progress, In Review, Done (WF-02) | No | Status | No | BRL-026 |
| 9 | estimate_hours | Decimal(6,2) | – | No | – | > 0, steps of 0.25 | No | Estimate | No | BRL-024 |
| 10 | due_date | Date | – | No | – | – | No | Due date; drives "overdue" (BRL-027) | No | INT-03 §5 |
| 11 | created_at | DateTime | – | Yes | now | – | No | Creation time | No | – |

## TBL-09 – task_comment
| # | Attribute | Logical type | Length | Mandatory | Default | Format / Allowed values | Unique | Description | PII | Source |
|---|-----------|--------------|--------|-----------|---------|-------------------------|--------|-------------|-----|--------|
| 1 | id | Identifier | – | Yes | system | – | Yes | Technical key | No | – |
| 2 | task_id | Identifier → TBL-08 | – | Yes | – | – | No | Task | No | INT-03 §7 |
| 3 | author_id | Identifier → TBL-01 | – | Yes | current user | – | No | Author | No | INT-03 §7 |
| 4 | body | Text | 2000 | Yes | – | 1–2,000 chars | No | Comment text | No | BRL-030 |
| 5 | created_at | DateTime | – | Yes | now | – | No | Posted time | No | INT-03 §7 |
| 6 | updated_at | DateTime | – | No | – | – | No | Set when edited ("(edited)") | No | US-015 |

## TBL-10 – timesheet_week
| # | Attribute | Logical type | Length | Mandatory | Default | Format / Allowed values | Unique | Description | PII | Source |
|---|-----------|--------------|--------|-----------|---------|-------------------------|--------|-------------|-----|--------|
| 1 | id | Identifier | – | Yes | system | – | Yes | Technical key | No | – |
| 2 | user_id | Identifier → TBL-01 | – | Yes | – | PM or Team Member | Unique with week_start | Owner | No | BRL-032 |
| 3 | week_start | Date | – | Yes | – | A Monday; shown as ISO week "2027-W23" | (see above) | Week | No | BRL-031 |
| 4 | status | Enum | – | Yes | Draft | Draft, Submitted, Fully approved | No | Week status | No | BRL-040 |
| 5 | submitted_at | DateTime | – | No | – | First submission | No | Submission time | No | BRL-036 |
| 6 | is_late | Boolean | – | No | – | true if submitted_at > Monday 12:00 of next week | No | Late mark (set once, ASM-10) | No | BRL-036 |

## TBL-11 – timesheet_block
| # | Attribute | Logical type | Length | Mandatory | Default | Format / Allowed values | Unique | Description | PII | Source |
|---|-----------|--------------|--------|-----------|---------|-------------------------|--------|-------------|-----|--------|
| 1 | id | Identifier | – | Yes | system | – | Yes | Technical key | No | – |
| 2 | timesheet_week_id | Identifier → TBL-10 | – | Yes | – | – | Unique with project_id | Week | No | BRL-038 |
| 3 | project_id | Identifier → TBL-04 | – | Yes | – | – | (see above) | Project | No | BRL-038 |
| 4 | status | Enum | – | Yes | Draft | Draft, Submitted, Approved, Rejected (WF-03) | No | Block status | No | BRL-040 |
| 5 | submitted_at | DateTime | – | No | – | Latest (re)submission | No | Submission time | No | US-020 |
| 6 | approver_id | Identifier → TBL-01 | – | No | – | Project's PM, or PMO Manager for the PM's own block | No | Who decided | No | BRL-038 |
| 7 | decided_at | DateTime | – | No | – | – | No | Decision time | No | BRL-041 |
| 8 | decision_comment | Text | 500 | Conditional | – | Required when Rejected | No | Rejection comment | No | BRL-038 |

## TBL-12 – time_entry
| # | Attribute | Logical type | Length | Mandatory | Default | Format / Allowed values | Unique | Description | PII | Source |
|---|-----------|--------------|--------|-----------|---------|-------------------------|--------|-------------|-----|--------|
| 1 | id | Identifier | – | Yes | system | – | Yes | Technical key | No | – |
| 2 | timesheet_block_id | Identifier → TBL-11 | – | Yes | – | – | Unique with task_id, work_date | Block | No | BRL-055 |
| 3 | task_id | Identifier → TBL-08 | – | Yes | – | Task of the block's project | (see above) | Task | No | BRL-035 |
| 4 | work_date | Date | – | Yes | – | Within the week; ≤ today | (see above) | Day | No | BRL-034 |
| 5 | hours | Decimal(4,2) | – | Yes | – | > 0, steps of 0.25; day total ≤ 12 across all projects | No | Hours | No | BRL-033 |

## TBL-13 – timesheet_approval_history
| # | Attribute | Logical type | Length | Mandatory | Default | Format / Allowed values | Unique | Description | PII | Source |
|---|-----------|--------------|--------|-----------|---------|-------------------------|--------|-------------|-----|--------|
| 1 | id | Identifier | – | Yes | system | – | Yes | Technical key | No | – |
| 2 | timesheet_block_id | Identifier → TBL-11 | – | Yes | – | – | No | Block | No | BRL-041 |
| 3 | decision | Enum | – | Yes | – | Approved, Rejected | No | Decision | No | BRL-041 |
| 4 | decided_by | Identifier → TBL-01 | – | Yes | – | – | No | Who | No | BRL-041 |
| 5 | decided_at | DateTime | – | Yes | now | – | No | When | No | BRL-041 |
| 6 | comment | Text | 500 | Conditional | – | Required for Rejected | No | Comment | No | BRL-038 |

## TBL-14 – audit_log
**Description:** Immutable audit entries (BRL-046). **PII:** may contain an attempted email.

| # | Attribute | Logical type | Length | Mandatory | Default | Format / Allowed values | Unique | Description | PII | Source |
|---|-----------|--------------|--------|-----------|---------|-------------------------|--------|-------------|-----|--------|
| 1 | id | Identifier | – | Yes | system | – | Yes | Technical key | No | – |
| 2 | occurred_at | DateTime | – | Yes | now | – | No | When | No | INT-05 §10 |
| 3 | user_id | Identifier → TBL-01 | – | No | – | Empty for failed sign-in with unknown email | No | Who | No | INT-05 §10 |
| 4 | action | Enum | – | Yes | – | SIGN_IN, SIGN_IN_FAILED, PROJECT_STATUS_CHANGED, TIMESHEET_APPROVED, TIMESHEET_REJECTED | No | What | No | BRL-046 |
| 5 | entity_type | Text | 30 | No | – | project, timesheet_block, user | No | Affected item type | No | US-025 |
| 6 | entity_id | Text | 50 | No | – | Project code or identifier | No | Affected item | No | US-025 |
| 7 | details | Text | 1000 | No | – | e.g. "Pending Approval → Active"; attempted email | No | Details | Yes | US-025 |

## TBL-15 – resource_allocation (R2)
| # | Attribute | Logical type | Length | Mandatory | Default | Format / Allowed values | Unique | Description | PII | Source |
|---|-----------|--------------|--------|-----------|---------|-------------------------|--------|-------------|-----|--------|
| 1 | id | Identifier | – | Yes | system | – | Yes | Technical key | No | – |
| 2 | user_id | Identifier → TBL-01 | – | Yes | – | Active PM or Team Member | Unique with project_id, week_start | Person | No | INT-02 §7 |
| 3 | project_id | Identifier → TBL-04 | – | Yes | – | Draft, Pending Approval, Active or On Hold | (see above) | Project | No | INT-02 §7 |
| 4 | week_start | Date | – | Yes | – | A Monday | (see above) | Week | No | INT-02 §7 |
| 5 | percent | Integer | – | Yes | – | 1–100 (ASM-13) | No | Allocation % | No | BRL-051 |

## TBL-16 – status_report (R2)
| # | Attribute | Logical type | Length | Mandatory | Default | Format / Allowed values | Unique | Description | PII | Source |
|---|-----------|--------------|--------|-----------|---------|-------------------------|--------|-------------|-----|--------|
| 1 | id | Identifier | – | Yes | system | – | Yes | Technical key | No | – |
| 2 | project_id | Identifier → TBL-04 | – | Yes | – | – | Unique with week_start | Project | No | INT-03 §11 |
| 3 | week_start | Date | – | Yes | – | A Monday | (see above) | Report week | No | INT-03 §11 |
| 4 | risks_issues | Text | 2000 | No | previous week's text | – | No | "Risks and issues" | No | BRL-053 |
| 5 | next_week_plan | Text | 2000 | No | – | – | No | "Plan for next week" | No | BRL-053 |
| 6 | updated_by | Identifier → TBL-01 | – | Yes | – | The PM | No | Last editor | No | US-031 |
| 7 | updated_at | DateTime | – | Yes | now | – | No | Last change | No | US-031 |

## TBL-17 – job_role_rate_history (R2)
| # | Attribute | Logical type | Length | Mandatory | Default | Format / Allowed values | Unique | Description | PII | Source |
|---|-----------|--------------|--------|-----------|---------|-------------------------|--------|-------------|-----|--------|
| 1 | id | Identifier | – | Yes | system | – | Yes | Technical key | No | – |
| 2 | job_role_id | Identifier → TBL-02 | – | Yes | – | – | Unique with valid_from | Job role | No | ASM-25 |
| 3 | hourly_cost_rate | Decimal(10,2) | – | Yes | – | ≥ 0 USD/h | No | Rate | No | BRL-047 |
| 4 | valid_from | DateTime | – | Yes | now | – | (see above) | Start of validity | No | ASM-25 |
| 5 | changed_by | Identifier → TBL-01 | – | Yes | – | Admin | No | Who changed it | No | US-026 |

## Code Lists
| List | Values | Used by |
|------|--------|---------|
| System role | Admin, Director, PMO Manager, Project Manager, Team Member | TBL-01.system_role |
| Job role | Developer, Designer, QA Engineer, Business Analyst, Project Manager | TBL-02.name |
| Account status | Active, Inactive | TBL-01.status |
| Client status | Active, Inactive | TBL-03.status |
| Project type | Fixed-price, Time & Materials | TBL-04.project_type |
| Project status | Draft, Pending Approval, Active, On Hold, Completed, Cancelled | TBL-04.status, TBL-06 |
| Milestone status | Open, Achieved | TBL-07.status |
| Task priority | Low, Medium, High, Urgent | TBL-08.priority |
| Task status | To Do, In Progress, In Review, Done | TBL-08.status |
| Timesheet week status | Draft, Submitted, Fully approved | TBL-10.status |
| Timesheet block status | Draft, Submitted, Approved, Rejected | TBL-11.status |
| Approval decision | Approved, Rejected | TBL-13.decision |
| Audit action | SIGN_IN, SIGN_IN_FAILED, PROJECT_STATUS_CHANGED, TIMESHEET_APPROVED, TIMESHEET_REJECTED | TBL-14.action |
