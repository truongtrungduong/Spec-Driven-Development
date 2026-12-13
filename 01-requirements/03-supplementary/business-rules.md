# Business Rules Catalogue – Northwind PMS

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Business rules catalogue | 0.1 | Draft | 2026-12-10 | BA (Claude, sdd-supplementary-specs skill) | BRD v0.2, INT-01…INT-05, WS-01, WS-02, user stories US-001…US-031 |

Rule types: **Constraint**, **Computation**, **Inference**, **Authorisation**, **Timing**.
Enforcement: UI = shown/validated in the user interface; API = enforced by the server; DB = enforced by data constraints.
All times are in the agency time zone, UTC+7 (BRIEF §1 (2)).

## 1. Rules

### 1.1 Accounts and access
| ID | Type | Rule statement (exact values) | Applies to | Enforced at | Message | Source |
|----|------|-------------------------------|------------|-------------|---------|--------|
| BRL-001 | Constraint | A user's email is the sign-in name and is unique across all accounts (compared without regard to letter case). | TBL-01.email | UI + API + DB | MSG-009 | INT-05 §3 |
| BRL-002 | Constraint | Each user has exactly one system role: Admin, Director, PMO Manager, Project Manager or Team Member; and one job role: Developer, Designer, QA Engineer, Business Analyst or Project Manager. | TBL-01 | UI + API + DB | MSG-013 | INT-05 §3; BRIEF §1 (3) |
| BRL-003 | Constraint | User accounts are never deleted. An account is Active or Inactive; an Inactive user cannot sign in. | TBL-01.status | API | MSG-003 | INT-05 §3 |
| BRL-004 | Constraint | A password has at least 10 characters, with at least one letter and at least one digit. Passwords are stored hashed, never in plain text. | Password | UI + API | MSG-005 | INT-05 §4 |
| BRL-005 | Timing | After 5 failed sign-in attempts in a row, the account is locked for 15 minutes. A successful sign-in resets the count. The Admin can unlock an account at any time. | TBL-01.failed_attempts, locked_until | API | MSG-002, MSG-012 | INT-05 §4 |
| BRL-006 | Timing | A session ends after 30 minutes without activity. | Session | API + UI | MSG-004 | INT-05 §4 |
| BRL-007 | Inference | When the Admin creates an account or resets a user's password, the user must change it at the next sign-in before doing anything else (new accounts: ASM-27). There is no self-service password reset in R1. | TBL-01.must_change_password | API + UI | MSG-006, MSG-011 | INT-05 §4; ASM-27 |
| BRL-008 | Authorisation | Project visibility: Directors and PMO Managers see all projects; Project Managers and Team Members see only projects they are a current member of. The Admin does not see projects. | All project data | API | MSG-029 | INT-05 §10; INT-03 §3; INT-01 §6; INT-02 §5 |
| BRL-054 | Constraint | The Admin cannot deactivate their own account. | TBL-01.status | API + UI | – | ASM-28 |

### 1.2 Clients
| ID | Type | Rule statement | Applies to | Enforced at | Message | Source |
|----|------|----------------|------------|-------------|---------|--------|
| BRL-009 | Constraint | A client that has at least one project cannot be deleted; it can only be deactivated. A client with no projects can be deleted. | TBL-03 | API + DB | MSG-016 | INT-02 §4 |
| BRL-010 | Constraint | Only Active clients can be chosen when a project is created or its client is changed (ASM-07). | TBL-04.client_id | UI + API | MSG-071 | INT-02 §4; ASM-07 |

### 1.3 Projects
| ID | Type | Rule statement | Applies to | Enforced at | Message | Source |
|----|------|----------------|------------|-------------|---------|--------|
| BRL-011 | Computation | The project code is generated when the project is first saved, in the format **NW-YYYY-NNN**: YYYY = the year the project is created; NNN = a 3-digit sequence that restarts at 001 each year. Codes are unique and cannot be edited. Example: NW-2027-001. | TBL-04.code | API + DB | MSG-018 | INT-02 §3; WS-01 §5 |
| BRL-012 | Constraint | Project name is required and has at most 100 characters. | TBL-04.name | UI + API + DB | MSG-013, MSG-020 | INT-02 §3 |
| BRL-013 | Constraint | Project end date must not be earlier than the start date. | TBL-04.start_date, end_date | UI + API + DB | MSG-019 | INT-02 §3 |
| BRL-014 | Constraint | Budget hours and budget amount (USD) are required for every project type, and must be greater than 0 (ASM-08). | TBL-04.budget_hours, budget_amount | UI + API + DB | MSG-013 | INT-02 §3; ASM-08 |
| BRL-015 | Authorisation | Project status transitions (WF-01): **PM** submits Draft → Pending Approval; **Director** approves Pending Approval → Active, or rejects it → Draft; **PM** puts Active → On Hold and On Hold → Active; **PM** marks Active → Completed; **Director** cancels Draft, Pending Approval, Active or On Hold → Cancelled. Completed and Cancelled are final. | TBL-04.status | API | MSG-026, MSG-029 | INT-01 §4–§5; INT-02 §2 |
| BRL-016 | Constraint | Rejecting and cancelling a project require a reason (1–500 characters). | TBL-06.reason | UI + API | MSG-025 | INT-01 §4–§5 |
| BRL-017 | Authorisation | Only the project's PM edits project details, and only while the status is Draft, Active or On Hold. Pending Approval, Completed and Cancelled projects are read-only, including their members, milestones, tasks and task comments. | TBL-04, TBL-05, TBL-07, TBL-08, TBL-09 | API + UI | MSG-028 | INT-03 §2 |
| BRL-018 | Constraint | Projects are never deleted. | TBL-04 | API | – | INT-01 §5 |
| BRL-019 | Inference | Every project status change is recorded with the old status, new status, user, date-time and reason (if any). | TBL-06 | API | – | INT-02 §10 |

### 1.4 Project members
| ID | Type | Rule statement | Applies to | Enforced at | Message | Source |
|----|------|----------------|------------|-------------|---------|--------|
| BRL-020 | Constraint | Members are chosen from Active users whose system role is Project Manager or Team Member (the roles that log time). A user can be a current member of a project only once. | TBL-05 | UI + API + DB | MSG-030 | INT-03 §3; INT-01 §9 |
| BRL-021 | Inference | The project's PM is automatically a member of the project and cannot be removed from it (ASM-01). | TBL-05 | API | MSG-032 | ASM-01 (OQ-01) |
| BRL-022 | Inference | Removing a member keeps all hours they already logged; from then on they cannot see the project, be assigned its tasks or log new time on it. | TBL-05.removed_at | API | MSG-031 | INT-03 §3 |

### 1.5 Milestones and tasks
| ID | Type | Rule statement | Applies to | Enforced at | Message | Source |
|----|------|----------------|------------|-------------|---------|--------|
| BRL-023 | Constraint | A milestone has a name (required, at most 100 characters, ASM-06), a due date (required) and a status Open or Achieved (default Open). Only the PM marks a milestone Achieved, or sets it back to Open (ASM-15). Due dates are not restricted by the project dates (ASM-16). | TBL-07 | UI + API + DB | MSG-013 | INT-03 §4; ASM-15 |
| BRL-024 | Constraint | A task has a title (required, at most 150 characters). Assignee, estimate, due date and milestone are optional (ASM-09). The assignee must be a current member of the project. The milestone must belong to the same project. The estimate is a number of hours greater than 0, in steps of 0.25. | TBL-08 | UI + API + DB | MSG-013, MSG-020, MSG-035, MSG-041 | INT-03 §4–§5; ASM-09 |
| BRL-025 | Constraint | Task priority is Low, Medium, High or Urgent; the default is Medium. | TBL-08.priority | UI + DB | – | INT-03 §5 |
| BRL-026 | Authorisation | Task status transitions (WF-02): the **assignee** moves To Do → In Progress and In Progress → In Review; the **PM** moves In Review → Done or In Review → In Progress, and can set any status. There is no "Blocked" status. A new task starts in To Do. | TBL-08.status | API + UI | MSG-036, MSG-029 | INT-03 §6 |
| BRL-027 | Computation | A task is **overdue** when its due date is earlier than today and its status is not Done. | TBL-08 | API + UI | – | INT-03 §6 |
| BRL-028 | Authorisation | Only the PM creates and edits tasks and milestones; the assignee changes only the task status (ASM-14). | TBL-07, TBL-08 | API + UI | MSG-029 | INT-03 §4; ASM-14 |
| BRL-029 | Authorisation | Only the PM deletes a task, and only if no hours have been logged on it. | TBL-08 | API | MSG-038 | INT-03 §8 |
| BRL-030 | Authorisation | Any current project member can comment on a task. Comment text is 1–2,000 characters (ASM-06). A user can edit or delete only their own comments. | TBL-09 | UI + API | MSG-013, MSG-029 | INT-03 §7 |

### 1.6 Timesheets
| ID | Type | Rule statement | Applies to | Enforced at | Message | Source |
|----|------|----------------|------------|-------------|---------|--------|
| BRL-031 | Constraint | A timesheet week runs Monday 00:00 to Sunday 24:00 and is identified as YYYY-Www (ISO week), for example 2027-W23. | TBL-10 | API + DB | – | INT-02 §6 |
| BRL-032 | Authorisation | Only users with system role Project Manager or Team Member log time. Directors, PMO Managers and Admins do not. | TBL-10 | API + UI | MSG-029 | INT-01 §9 |
| BRL-033 | Constraint | Hours per entry are greater than 0 and in steps of 0.25. The total for one day across all projects is at most 12 hours. | TBL-12.hours | UI + API + DB | MSG-041, MSG-042 | INT-04 §5 |
| BRL-034 | Constraint | Hours cannot be logged on a day later than today. | TBL-12.work_date | UI + API | MSG-043 | INT-04 §5 |
| BRL-035 | Constraint | Hours can be logged only on tasks of Active projects where the user is a current member. The task's status does not matter (ASM-17). | TBL-12 | UI + API | MSG-029 | INT-04 §5; INT-01 §4; ASM-17 |
| BRL-036 | Timing | A person submits all hours of a week at once. The deadline is **Monday 12:00 of the following week**. Submission after the deadline is allowed and marked **Late**. A week with zero hours can be submitted and counts as submitted. The on-time/late mark is set by the first submission of the week and does not change on resubmission after a rejection (ASM-10). | TBL-10.submitted_at, is_late | API | MSG-046, MSG-047 | INT-02 §6; INT-04 §6; ASM-10 |
| BRL-037 | Constraint | Submitted and Approved hours cannot be changed. When a project block is Rejected, its hours become editable again and the person resubmits that block. | TBL-11.status | API + UI | MSG-028 | INT-04 §6; INT-03 §9 |
| BRL-038 | Authorisation | Hours are approved per person, per project, per week ("project block"). The project's PM approves the blocks of the project's members; the **PMO Manager** approves the PM's own block. Rejection needs a comment (1–500 characters). Approved blocks are locked. | TBL-11 | API + UI | MSG-048, MSG-049, MSG-050 | INT-03 §9; INT-02 §9 |
| BRL-039 | Timing | Approvals for a week are due by **Wednesday 18:00** of the following week. The system shows the deadline and does not block late approvals; blocks still Submitted after the deadline are marked **Overdue** in the approver's list. There is no escalation in R1 (ASM-18). | TBL-11 | UI | – | INT-03 §9; ASM-18 |
| BRL-040 | Computation | Project block status: Draft → Submitted → Approved or Rejected → (resubmitted) Submitted. A week that has at least one project block is **fully approved** when all its project blocks are Approved; a zero-hour week has no blocks and stays Submitted. Blocks already Submitted can still be approved or rejected after the project becomes On Hold, Completed or Cancelled (ASM-34). | TBL-11.status | API | – | INT-04 §8 |
| BRL-041 | Inference | Every approval and rejection is recorded with the block, decision, user, date-time and comment. | TBL-13 | API | – | INT-02 §10; INT-05 §10 |
| BRL-055 | Constraint | A person has at most one time entry per task and day (one grid cell); entering hours again replaces the value. | TBL-12 | API (unique key) | – | US-018 |
| BRL-056 | Constraint | After a week is Submitted, new rows can be added only for projects whose block is Rejected; no new block is created after submission. | TBL-11, TBL-12 | API + UI | – | ASM-33 |

### 1.7 Portfolio, reporting, notifications, audit
| ID | Type | Rule statement | Applies to | Enforced at | Message | Source |
|----|------|----------------|------------|-------------|---------|--------|
| BRL-042 | Computation | Project progress = number of Done tasks ÷ total number of tasks × 100, rounded to the nearest whole percent. A project with no tasks shows "–" (ASM-11). | Portfolio | API | – | INT-01 §6; ASM-11 |
| BRL-043 | Computation | Timesheet compliance for a week covers all Active users with system role Project Manager or Team Member. Each person is **On time** (submitted by Monday 12:00), **Late** (submitted after) or **Not submitted**. On-time % = On time ÷ people covered × 100, one decimal. | Compliance report | API | – | INT-02 §5–§6; BRIEF §4 |
| BRL-044 | Inference | Email notifications are sent for the events and recipients in WS-02 §3 (see US-023). | Notifications | API | MSG-061…MSG-066 | WS-02 §3 |
| BRL-045 | Timing | Timesheet reminders go to every Active Project Manager and Team Member who has not submitted: **Friday 15:00** for the current week and **Monday 09:00** for the previous week. | Reminders | API | MSG-067, MSG-068 | INT-04 §7; WS-02 §3 |
| BRL-046 | Inference | These actions are recorded in the audit log with user, date-time, action and affected item: sign-in, failed sign-in, project status change, timesheet approval, timesheet rejection. | TBL-14 | API | – | INT-05 §10 |

### 1.8 Release 2
| ID | Type | Rule statement | Applies to | Enforced at | Message | Source |
|----|------|----------------|------------|-------------|---------|--------|
| BRL-047 | Authorisation | Each job role has one hourly cost rate in USD, 0 or more. Only the Admin sees and changes the rates. | TBL-02.hourly_cost_rate | UI + API | MSG-060, MSG-029 | INT-05 §12; INT-02 §8 |
| BRL-048 | Computation | Actual cost of a project = Σ (approved hours × hourly cost rate of the person's job role). Only Approved hours count. The rate used is the one valid at the date-time the hours were approved; later rate changes do not alter past costs (ASM-25). | Budget | API | – | INT-02 §8; ASM-25 |
| BRL-049 | Computation | Hours used % = approved hours ÷ budget hours × 100; Cost used % = actual cost ÷ budget amount × 100; both rounded to the nearest whole percent. | Budget | API | – | INT-02 §8; INT-03 §11 |
| BRL-050 | Timing | When a project's hours used % or cost used % reaches 80 % or more, the system emails the PM and the PMO Manager once per project (ASM-12) and highlights the project in the portfolio for as long as it stays at 80 % or more. | Budget warning | API + UI | MSG-069 | INT-02 §8; WS-02 §3; ASM-12 |
| BRL-051 | Constraint | An allocation is a whole percent from 1 to 100 per person, project and week (ASM-13). If a person's total for a week exceeds 100 %, the system warns but still saves. | TBL-15 | UI + API | MSG-057, MSG-072 | INT-02 §7; ASM-13 |
| BRL-052 | Authorisation | Only the PMO Manager creates, changes and clears allocations (clearing a cell deletes the allocation). Allocations can be made for projects in Draft, Pending Approval, Active or On Hold (ASM-31). A PM can view the allocations of their own projects. | TBL-15 | API + UI | MSG-029 | INT-02 §7 |
| BRL-053 | Constraint | The client status report's two texts, "Risks and issues" and "Plan for next week", are typed by the PM of an Active or On Hold project; each is 0–2,000 characters (ASM-06). "Risks and issues" is pre-filled with the previous week's text (ASM-32). All other report content comes from system data. | TBL-16 | UI + API | MSG-020 | INT-03 §11 |

## 2. Decision Tables

### DT-01 – Can this user log hours on this task on this day? (BRL-032…BRL-035, BRL-037)
| System role PM or Team Member | Current member of the project | Project Active | Day ≤ today | Block not Submitted/Approved | → Outcome |
|---|---|---|---|---|---|
| No | – | – | – | – | Not allowed (MSG-029) |
| Yes | No | – | – | – | Not allowed (MSG-029) |
| Yes | Yes | No | – | – | Not allowed (MSG-029) |
| Yes | Yes | Yes | No | – | Not allowed (MSG-043) |
| Yes | Yes | Yes | Yes | No | Read-only (MSG-028) |
| Yes | Yes | Yes | Yes | Yes | Allowed, then the 0.25 h and 12 h checks apply (BRL-033) |

### DT-02 – Who approves a project block? (BRL-038)
| Person who logged the hours is the project's PM | → Approver |
|---|---|
| No | The project's PM |
| Yes | The PMO Manager |

### DT-03 – Project actions by status (BRL-015, BRL-017)
| Status | Edit details (PM) | Submit (PM) | Approve / Reject (Director) | Hold / Resume (PM) | Complete (PM) | Cancel (Director) |
|---|---|---|---|---|---|---|
| Draft | Yes | Yes | – | – | – | Yes |
| Pending Approval | – | – | Yes | – | – | Yes |
| Active | Yes | – | – | Hold | Yes | Yes |
| On Hold | Yes | – | – | Resume | – | Yes |
| Completed | – | – | – | – | – | – |
| Cancelled | – | – | – | – | – | – |

## 3. Message Catalogue
`{…}` marks a value inserted by the system.

| ID | Type | Text | Used by |
|----|------|------|---------|
| MSG-001 | error | Email or password is incorrect. | US-001 |
| MSG-002 | error | Your account is locked for 15 minutes after 5 failed sign-in attempts. Try again later or contact the Admin. | BRL-005, US-001 |
| MSG-003 | error | Your account is inactive. Contact the Admin. | BRL-003, US-001 |
| MSG-004 | info | Your session ended after 30 minutes without activity. Please sign in again. | BRL-006, US-001 |
| MSG-005 | error | Password must have at least 10 characters, including at least one letter and one digit. | BRL-004, US-002 |
| MSG-006 | info | You must change your password before you continue. | BRL-007, US-002 |
| MSG-007 | success | Your password has been changed. | US-002 |
| MSG-008 | error | The new password and the confirmation do not match. | US-002 |
| MSG-009 | error | This email is already used by another account. | BRL-001, US-003 |
| MSG-010 | success | User {full name} saved. | US-003, US-004 |
| MSG-011 | success | Password reset. {full name} must change it at the next sign-in. | BRL-007, US-004 |
| MSG-012 | success | Account of {full name} unlocked. | BRL-005, US-004 |
| MSG-013 | error | This field is required. | many |
| MSG-014 | error | Enter a valid email address. | US-003, US-005 |
| MSG-015 | success | Client {name} saved. | US-005 |
| MSG-016 | error | This client has projects and cannot be deleted. You can deactivate it instead. | BRL-009, US-005 |
| MSG-017 | confirm | Delete client {name}? This cannot be undone. | US-005 |
| MSG-018 | success | Project saved as Draft with code {code}. | BRL-011, US-006 |
| MSG-019 | error | End date cannot be before start date. | BRL-013, US-006 |
| MSG-020 | error | This field can have at most {n} characters. | many |
| MSG-021 | confirm | Submit project {code} for approval? You cannot edit it while it waits for the Director. | US-007 |
| MSG-022 | success | Project {code} submitted for approval. | US-007 |
| MSG-023 | success | Project {code} approved. It is now Active. | US-008 |
| MSG-024 | success | Project {code} rejected and returned to Draft. | US-008 |
| MSG-025 | error | Enter a reason. | BRL-016, US-008, US-009 |
| MSG-026 | success | Project {code} is now {status}. | BRL-015, US-009 |
| MSG-027 | confirm | Cancel project {code}? A cancelled project cannot be reopened. | US-009 |
| MSG-028 | info | This item is {status} and cannot be changed. | BRL-017, BRL-037 |
| MSG-029 | error | You do not have permission to do this. | many |
| MSG-030 | success | {full name} added to the project. | US-011 |
| MSG-031 | confirm | Remove {full name} from the project? Hours already logged are kept. | BRL-022, US-011 |
| MSG-032 | error | The project manager cannot be removed from the project. | BRL-021, US-011 |
| MSG-033 | success | Milestone {name} saved. | US-012 |
| MSG-034 | success | Task saved. | US-013 |
| MSG-035 | error | The assignee must be a member of this project. | BRL-024, US-013 |
| MSG-036 | success | Task moved to {status}. | BRL-026, US-014 |
| MSG-037 | confirm | Delete task {title}? This cannot be undone. | US-016 |
| MSG-038 | error | This task has logged hours and cannot be deleted. | BRL-029, US-016 |
| MSG-039 | success | Comment added. | US-015 |
| MSG-040 | confirm | Delete this comment? | US-015 |
| MSG-041 | error | Hours must be in steps of 0.25 (for example 0.25, 0.5, 1.75). | BRL-033, BRL-024 |
| MSG-042 | error | You cannot log more than 12 hours on {date} across all projects. | BRL-033, US-018 |
| MSG-043 | error | You cannot log hours on a future day. | BRL-034, US-018 |
| MSG-044 | success | Timesheet saved. | US-018 |
| MSG-045 | confirm | Submit week {week}? You cannot change submitted hours unless they are rejected. | US-019 |
| MSG-046 | success | Week {week} submitted. | BRL-036, US-019 |
| MSG-047 | warning | Week {week} submitted after the deadline (Monday 12:00) and is marked late. | BRL-036, US-019 |
| MSG-048 | success | Hours of {full name} for {code} approved. | BRL-038, US-020 |
| MSG-049 | success | Hours of {full name} for {code} rejected and returned to them. | BRL-038, US-020 |
| MSG-050 | error | Enter a comment to explain the rejection. | BRL-038, US-020 |
| MSG-051 | info | No tasks are assigned to you. | US-017 |
| MSG-052 | info | No projects match the filters. | US-010, US-021 |
| MSG-053 | error | Something went wrong. Try again. | all |
| MSG-054 | info | No hours are waiting for your approval. | US-020 |
| MSG-055 | info | This project has no tasks yet. | US-014 |
| MSG-056 | success | Hourly cost rates saved. | US-026 |
| MSG-057 | warning | Saved. {full name} is allocated {total} % in week {week}, which is above 100 %. | BRL-051, US-029 |
| MSG-058 | success | Allocations saved. | US-029 |
| MSG-059 | success | Status report for {code}, week {week}, exported as PDF. | US-031 |
| MSG-060 | error | The hourly cost rate must be 0 or more. | BRL-047, US-026 |
| MSG-061 | email subject | [PMS] Project {code} submitted for your approval | US-023 |
| MSG-062 | email subject | [PMS] Project {code} approved | US-023 |
| MSG-063 | email subject | [PMS] Project {code} rejected: {reason} | US-023 |
| MSG-064 | email subject | [PMS] Task assigned to you: {title} | US-023 |
| MSG-065 | email subject | [PMS] {full name} submitted hours for {code}, week {week} | US-023 |
| MSG-066 | email subject | [PMS] Your hours for {code}, week {week}, were rejected: {comment} | US-023 |
| MSG-067 | email subject | [PMS] Reminder: please submit your timesheet for week {week} | BRL-045, US-024 |
| MSG-068 | email subject | [PMS] Your timesheet for week {week} was due Monday 12:00 | BRL-045, US-024 |
| MSG-069 | email subject | [PMS] Project {code} has used {n} % of its budget | BRL-050, US-028 |
| MSG-070 | success | Client {name} is now {Active/Inactive}. | US-005 |
| MSG-071 | error | This client is inactive and cannot be chosen. | BRL-010, US-006 |
| MSG-072 | error | Enter a whole number from 1 to 100. | BRL-051, US-029 |
| MSG-073 | error | The current password is incorrect. | US-002 |

## 4. Assumptions introduced in Steps 2–3
These continue the BRD numbering (ASM-01…ASM-05 are in the BRD). Each needs confirmation by its owner.

| ID | Assumption | Owner to confirm | Used by |
|----|------------|------------------|---------|
| ASM-06 | Text lengths not stated in the inputs are BA-proposed: milestone name 100, client name 100, full name 100, email 254, phone 30, reasons and rejection comments 500, comments and report texts 2,000, task description 4,000 characters. | PMO Manager | Data dictionary |
| ASM-07 | An Inactive client cannot be chosen for a project. | PMO Manager | BRL-010 |
| ASM-08 | Budget hours and budget amount must be greater than 0. | PMO Manager | BRL-014 |
| ASM-09 | For a task, only the title is mandatory; assignee, estimate, due date and milestone are optional. | Project Manager | BRL-024 |
| ASM-10 | The on-time/late mark of a week is set by its first submission and is not changed by a resubmission after rejection. | PMO Manager | BRL-036 |
| ASM-11 | Progress is rounded to a whole percent; a project with no tasks shows "–". | Director | BRL-042 |
| ASM-12 | The 80 % budget email is sent once per project. | PMO Manager | BRL-050 |
| ASM-13 | Allocations are whole percents from 1 to 100. | PMO Manager | BRL-051 |
| ASM-14 | Only the PM creates and edits tasks and milestones; assignees change only task status (OQ-02). | Project Manager | BRL-028 |
| ASM-15 | The PM can set an Achieved milestone back to Open (OQ-03). | Project Manager | BRL-023 |
| ASM-16 | Task and milestone due dates are not restricted by the project dates (OQ-04). | PMO Manager | BRL-023, BRL-024 |
| ASM-17 | Task status does not restrict time logging; hours can be logged on Done tasks (OQ-05). | Project Manager | BRL-035 |
| ASM-18 | No escalation for late approvals in R1; blocks waiting after Wednesday 18:00 are marked Overdue in the approval list (OQ-06). | PMO Manager | BRL-039 |
| ASM-19 | The PM who creates a project is its PM; changing the PM is not supported in R1 (OQ-07). | Director | US-006 |
| ASM-22 | "Status" in the client status report is the project lifecycle status (OQ-11). | Project Manager | US-031 |
| ASM-23 | The PMO's monthly hours report is out of scope (OQ-12). | PMO Manager | BRD §4.2 |
| ASM-24 | BO-06 KPI: % of Active PMs and Team Members with allocations entered for each of the next 4 weeks; target 90 % (OQ-13). | PMO Manager | BRD §3 |
| ASM-25 | Actual cost uses the hourly rate valid at the date-time the hours were approved (OQ-14). | PMO Manager | BRL-048 |
| ASM-26 | The NFR-023 learnability target (< 10 minutes, no training) is BA-proposed. | Director | NFR-023 |
| ASM-27 | A new account must change its temporary password at the first sign-in (INT-05 §4 states it only for resets). | IT Manager | BRL-007, US-003 |
| ASM-28 | The Admin cannot deactivate their own account, so the only Admin is never lost (BRIEF §6: 1 Admin). | IT Manager | BRL-054, US-004 |
| ASM-29 | Putting a project On Hold takes an optional reason of 0–500 characters. | PMO Manager | US-009, TBL-06.reason |
| ASM-30 | The compliance report counts people whose account is Active at the time the report is viewed. | PMO Manager | US-022 |
| ASM-31 | Allocations can be made for projects in Draft, Pending Approval, Active or On Hold, to plan before approval. | PMO Manager | BRL-052, US-029 |
| ASM-32 | "Risks and issues" in the status report is pre-filled with the previous week's text. | Project Manager | BRL-053, US-031 |
| ASM-33 | After a week is Submitted, new rows can be added only for projects whose block is Rejected (no new blocks after submission). | PMO Manager | BRL-056, US-018, WF-03 |
| ASM-34 | Submitted blocks can still be approved or rejected after the project becomes On Hold, Completed or Cancelled. | PMO Manager | BRL-040, WF-03 EX-04 |
| ASM-35 | PMS statuses (project, task, week, block, milestone, compliance, account) reuse the ACME Expense DS claim badge styles with the PMS label and an icon; priority is shown as text and icon, and "Overdue"/"Late" tags use warning text (design system has claim statuses only). | Product Owner | 03-ui-prototype/screen-inventory.md §3, NFR-014 |
| ASM-36 | Dates are displayed as dd/mm/yyyy and date-times as dd/mm/yyyy HH:mm, following the design system; stories that say "YYYY-MM-DD" refer to the stored value. | Product Owner | all screens; US-008, US-010, US-011, US-012, US-014, US-017, US-020, US-021, US-022 |
| ASM-37 | USD amounts and rates use a TextInput with a "USD" or "USD/h" suffix, because the design system's AmountInput supports VND only. | Product Owner | US-006, US-026; SCR-07, SCR-19 |
| ASM-38 | Until a text area exists (OQ-15), multi-line fields (descriptions, reasons, comments, report texts) use the single-line TextInput with the same length limits. | Product Owner | US-008, US-009, US-013, US-015, US-020, US-031 |
| ASM-39 | Until a Tabs component exists (OQ-17), project sections are shown as a row of design-system Buttons used as links. | Product Owner | US-010; SCR-08 to SCR-12, SCR-21, SCR-22 |
| ASM-40 | Multi-select filters and pickers (status filters, add members) use checkbox groups, because the design system Select is single-choice. | Product Owner | US-010, US-011, US-017, US-021 |

ASM-01…ASM-05, ASM-20 and ASM-21 are defined in BRD §11. ASM-26 is used by non-functional-requirements.md. This table is the register for all other ASMs.
