# Business Requirements Document – Northwind Project Management System

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| BRD – Northwind PMS | 0.3 | Draft | 2026-12-10 | BA (Claude, sdd-brd-writer skill) | BRIEF, INT-01…INT-05, WS-01, WS-02, OBS-01…OBS-03, OQ log (all in `00-input/`); Step 0 readiness review (`06-verification/reviews/`) |

**Citation format:** `INT-03 §9` = section 9 of interview 03; `BRIEF §2 (4)` = section 2, item 4.

| Version | Date | Change |
|---------|------|--------|
| 0.1 | 2026-12-09 | First draft |
| 0.2 | 2026-12-09 | Fixes from the spec-reviewer review (`06-verification/reviews/step-01-brd-review.md`): SMART objectives, quality constraints, wording, new OQ-11…OQ-13 |
| 0.3 | 2026-12-10 | Product owner instructed to proceed on assumptions: all OQs answered by ASM-xx (see `00-input/open-questions-log.md` and `03-supplementary/business-rules.md` §4); BO-06 defined (ASM-24) |

## 1. Executive Summary
Northwind Digital Agency (about 60 staff, 15–20 client projects at a time) tracks projects, tasks and
working hours in personal spreadsheets, a shared timesheet file, email and chat (BRIEF §1–§2). As a result,
timesheets are late, PMs build status reports by hand, and budget overruns are found too late.
The agency will introduce one Project Management System (PMS) in two releases. **Release 1** (go-live
2027-06-01) covers projects with Director approval, milestones, tasks, weekly timesheets with PM approval,
a portfolio overview and email notifications. **Release 2** (go-live 2027-10-01) adds budget versus actual,
resource allocation and the client status report (BRIEF §5; WS-02 §4).
Expected value: on-time timesheets rise from 65 % to 95 %, PM reporting time falls from 3 h to 0.5 h per
week, and no overrun is discovered after a project closes (BRIEF §4).

## 2. Business Context & Problem Statement
**Context.** Northwind builds websites and mobile apps for business clients. Projects last 1–12 months
and are sold as Fixed-price or Time & Materials, in USD. Staff work hybrid, in one time zone (UTC+7) (BRIEF §1).

**Problems, with evidence:**
| # | Problem | Evidence |
|---|---------|----------|
| P1 | Timesheets are late and not formally approved. Only 65 % arrive by Monday 12:00; hours are changed after checking; nobody records who approved what. | BRIEF §2 (2); WS-01 §4; OBS-01 §2; WS-02 §1 (rank 1, 9 votes) |
| P2 | Management has no single view of all projects. The PMO spends half a day every Friday merging PM spreadsheets, and the result is out of date by Monday. | BRIEF §2 (4); INT-02 §1; WS-01 §3; WS-02 §1 (rank 2) |
| P3 | Budget overruns are found too late: in 4 of the last 10 closed projects, only after closing. | BRIEF §2 (4); INT-01 §1; WS-02 §1 (rank 3) |
| P4 | Team members cannot see their tasks across projects; they rely on chat, email and several spreadsheets. | INT-04 §1; WS-01 §3; WS-02 §1 (rank 4) |
| P5 | Each PM spends about 3 hours a week building client status reports by hand. | BRIEF §2 (3); INT-03 §12; OBS-03 §1; WS-02 §1 (rank 5) |
| P6 | Nobody sees quickly who is free or overloaded; over-allocation is not flagged. | BRIEF §2 (5); OBS-03 §2; WS-02 §1 (rank 6) |
| P7 | Each PM uses different project codes, statuses and priorities; codes are typed by hand and sometimes duplicated; approval emails get lost. | OBS-02 §3; WS-01 §2; WS-02 §1 (rank 7) |

## 3. Business Objectives
| ID | Objective (SMART) | KPI | Baseline | Target | Deadline | Source |
|----|-------------------|-----|----------|--------|----------|--------|
| BO-01 | Get weekly timesheets submitted on time through a weekly submit-and-approve cycle | % of timesheets submitted by Monday 12:00 | 65 % | 95 % | 2027-12-01 (6 months after R1 go-live) | BRIEF §4; INT-01 §3 |
| BO-02 | Cut the time PMs spend preparing weekly client status reports | Hours per PM per week | 3 h | 0.5 h | 2028-04-01 (6 months after R2 go-live) | BRIEF §4; INT-01 §3 |
| BO-03 | Detect budget overruns while a project is still running | Closed projects whose overrun was found only after closing | 4 of the last 10 | 0 | 2028-04-01 (6 months after R2 go-live) | BRIEF §4; INT-01 §3 |
| BO-04 | Give the Director and PMO one up-to-date view of the whole portfolio, replacing the manual Friday summary | Hours per week the PMO spends consolidating the portfolio summary by hand | Half a day per week | 0 h per week (replaced by the portfolio view) | 2027-07-01 (1 month after R1 go-live, ASM-05) | BRIEF §3 (4); INT-02 §1; WS-01 §5 (5) |
| BO-05 | Plan and track all projects, milestones and tasks in one system with standard codes and statuses | % of running projects tracked in the PMS | 0 % (personal spreadsheets) | 100 % (ASM-02) | 2027-07-01 (1 month after R1 go-live, ASM-05) | BRIEF §3 (2); OBS-02 §3; WS-01 §5 |
| BO-06 | Make staff availability and over-allocation visible across projects | % of Active PMs and Team Members with allocations entered for each of the next 4 weeks (ASM-24) | Plan kept irregularly in one spreadsheet; over-allocation not flagged | 90 % (ASM-24) | 2028-04-01 (6 months after R2 go-live) | BRIEF §2 (5); INT-02 §7; OBS-03 §2 |

BO-01…BO-03 are fully defined by the sponsor (BRIEF §4). BO-04 and BO-05 use BA-proposed measurement
dates (ASM-05) and BO-05 a BA-proposed target (ASM-02). BO-06 uses a BA-proposed KPI and target (ASM-24).

## 4. Scope
### 4.1 In scope
**Release 1 – go-live 2027-06-01** (BRIEF §5; WS-02 §2, §4)
- User accounts, login and system roles.
- Client list.
- Projects with Director approval and a controlled lifecycle; project members.
- Milestones.
- Tasks with statuses, comments, and a personal "My tasks" list.
- Weekly timesheets with submission and approval per project.
- Portfolio overview for the Director and PMO Manager.
- Timesheet compliance report.
- Email notifications and timesheet reminders.
- Audit history of key actions (IT requirement, INT-05 §10).

### 4.2 Out of scope
(BRIEF §5; INT-01 §8; INT-05 §8; WS-02 §2)
- Invoicing and payroll (they stay in the accounting software).
- Integration with the accounting software.
- A client login or client portal.
- A mobile app, and tablet or mobile browser support.
- Self-service password reset in Release 1 (INT-05 §4).
- Migration of historical spreadsheet data (ASM-04).
- The PMO's monthly hours report (ASM-23).

### 4.3 Future phases
**Release 2 – go-live 2027-10-01** (BRIEF §5; WS-02 §2, §4)
- Hourly cost rates per job role.
- Budget versus actual per project, with an 80 % budget warning.
- Resource allocation planning.
- Weekly client status report exported as PDF.

## 5. Stakeholders
| Stakeholder | Role | Interest / Influence | Key needs | Source |
|-------------|------|----------------------|-----------|--------|
| Martin Hale | CEO / Director, **sponsor** | High / High | Approve projects; see the whole portfolio; catch overruns early; simple system | INT-01 |
| Sofia Reyes | PMO Manager | High / High | Portfolio view, compliance report, approve PMs' own hours, plan resources | INT-02 |
| Project Managers (6), represented by Daniel Park | Project Manager | High / Medium | Create and run projects, plan tasks, approve hours, status report | INT-03 |
| Team Members (~50: Developers, Designers, QA Engineers, BAs), represented by Priya Nair | Team Member | High / Low | See own tasks, log time quickly, get reminders | INT-04 |
| Tom Becker | IT Administrator (Admin) | Medium / High | Manage accounts and clients, security, hosting, backups, cost rates | INT-05 |
| Sales | Hands over signed contracts to PMs | Low / Low | None in the system | WS-01 §2 |
| Clients | Receive the weekly status report from the PM | Medium / Low | Accurate weekly report (R2); no system access | INT-01 §8; INT-03 §11 |
| Build team (4 developers, 1 BA) | Deliver the system | High / Medium | Clear, stable requirements | BRIEF §7 |

*The Interest / Influence ratings above are a BA proposal, to be confirmed at sign-off.*

### 5.1 RACI
R = Responsible, A = Accountable, C = Consulted, I = Informed. *BA proposal, to be confirmed at sign-off;
no input states it.*

| Activity / Deliverable | Sponsor (Director) | PMO Manager | PMs | Team Members | IT (Admin) | BA / Build team |
|------------------------|--------------------|-------------|-----|--------------|------------|-----------------|
| Approve the BRD and scope | A | C | C | I | C | R |
| Provide and confirm requirements | A | R | R | C | R | R |
| Prioritise backlog and releases | A | R | C | I | C | R |
| Provide hosting, email relay, accounts | I | I | I | I | A/R | C |
| User acceptance testing | A | R | R | C | C | R |
| Go-live and roll-out | A | R | C | I | R | R |
| Measure KPIs after go-live | A | R | C | I | C | I |

## 6. Current State (As-Is) Summary
Today four loosely connected manual processes exist (WS-01 §2–§4; OBS-03):
- **Project intake:** Sales emails the contract to a PM, who copies it into a personal spreadsheet and asks the Director for approval by email. Codes are typed by hand.
- **Task tracking:** each PM keeps tasks in a personal spreadsheet with their own statuses (OBS-02) and tells people their tasks in chat. On Friday the PMO merges all spreadsheets by hand.
- **Timesheets:** staff type hours into one shared Excel file (OBS-01), usually on Monday. The PMO chases missing hours. PMs check informally; there is no approval and no lock.
- **Status reports and resource plan:** PMs write client emails by hand (OBS-03 §1); the PMO keeps an irregular resource sheet (OBS-03 §2).

```mermaid
flowchart LR
  S[Sales: contract email] --> PM1[PM: personal spreadsheet]
  PM1 --> E[PM: email Director for approval]
  PM1 --> CH[PM: assign tasks in chat]
  ST[Staff: hours in shared Excel] --> PMO1[PMO: chase missing hours]
  PM1 --> PMO2[PMO: merge spreadsheets every Friday]
  ST --> PM2[PM: check hours informally]
  PM1 --> REP[PM: write client status email by hand]
  ST --> REP
```

## 7. Future State (To-Be) Vision
One system holds projects, milestones, tasks and hours (WS-01 §5):
- The PM creates a project as Draft; the system generates its code; the Director approves or rejects it in the system.
- All tasks use the same four statuses; every team member sees their tasks across projects.
- Staff log hours against tasks during the week and submit by Monday 12:00; each PM approves the hours for their project by Wednesday 18:00; approved hours are locked.
- The portfolio overview replaces the Friday summary. Email notifications and reminders replace chasing.
- In Release 2, approved hours turn into actual cost against budget, the PMO plans allocations, and the PM generates the client status report.

```mermaid
flowchart LR
  PM[PM: create Draft project] --> D{Director: approve?}
  D -- Rejected with reason --> PM
  D -- Approved --> A[Project Active]
  A --> T[PM: milestones and tasks]
  T --> TM[Team: work tasks, log hours]
  TM --> SUB[Team: submit week by Mon 12:00]
  SUB --> APR{PM: approve hours by Wed 18:00}
  APR -- Rejected with comment --> TM
  T --> PF[Portfolio overview: task progress, overdue tasks]
  APR -- Approved, locked --> R2[R2: budget vs actual, status report]
  R2 --> PF
```

## 8. Gap Analysis
| Area | As-Is | To-Be | Gap | Addressed by BR |
|------|-------|-------|-----|-----------------|
| Project intake | Email approval, hand-typed codes | In-system approval with generated codes and history | Approval workflow, code generation, status history | BR-005, BR-006, BR-008 |
| Project data | Different columns and statuses per PM | One standard project record and lifecycle | Standard data and statuses | BR-005, BR-007 |
| Tasks | Spreadsheet rows, chat assignment | Standard tasks, statuses, comments, My tasks | Shared task tracking | BR-010…BR-015 |
| Timesheets | Shared Excel, no limits, no approval, no lock | Weekly entry with limits, deadline, approval, lock | Entry rules, submission, approval | BR-016…BR-020 |
| Portfolio | Half-day manual summary on Friday | Always-current portfolio overview | Consolidated view | BR-021 |
| Compliance | PMO checks manually on Monday | Compliance report and automatic reminders | Reporting and reminders | BR-022, BR-024 |
| Communication | Chat and email by hand | Automatic notifications | Event notifications | BR-023 |
| Budget (R2) | Overrun found after closing | Actual cost vs budget with 80 % warning | Cost rates, actuals, warnings | BR-026…BR-028 |
| Resources (R2) | Irregular spreadsheet, no over-allocation flag | Allocation plan with warning above 100 % | Allocation planning | BR-029 |
| Status report (R2) | Built by hand in 3 h | Generated from system data plus two texts | Report generation | BR-030 |

## 9. Business Requirements
Grouped by business capability. Each group is expected to become an epic in Step 2.
BR-001…BR-004 (accounts, access, clients) are **enablers**: they do not move a KPI by themselves, but every
other requirement depends on them. They are linked to BO-05.

### 9.1 User and access administration
| ID | Requirement (the business shall be able to …) | Objective | Priority | Release | Source |
|----|-----------------------------------------------|-----------|----------|---------|--------|
| BR-001 | … let the Admin create and maintain user accounts with full name, email (unique login name), job role and exactly one system role (Admin, Director, PMO Manager, Project Manager, Team Member), and set an account Active or Inactive; accounts are never deleted. | BO-05 | Must | R1 | INT-05 §3; BRIEF §6 |
| BR-002 | … let users sign in with email and password under the agreed password policy (≥ 10 characters, ≥ 1 letter, ≥ 1 digit), lock an account for 15 minutes after 5 failed attempts in a row, end a session after 30 minutes of inactivity, and let the Admin unlock accounts and reset passwords with a forced change at next sign-in; inactive users cannot sign in. | BO-05 | Must | R1 | INT-05 §3–§4 |
| BR-003 | … restrict what each user sees and does to what their system role allows; a Team Member sees only the projects they are a member of. | BO-05 | Must | R1 | INT-05 §10; INT-03 §3 |

### 9.2 Client management
| ID | Requirement | Objective | Priority | Release | Source |
|----|-------------|-----------|----------|---------|--------|
| BR-004 | … let the Admin maintain the client list (client name, contact person, contact email, phone); a client that has projects can only be deactivated, not deleted. | BO-05 | Must | R1 | INT-02 §4 |

### 9.3 Project management
| ID | Requirement | Objective | Priority | Release | Source |
|----|-------------|-----------|----------|---------|--------|
| BR-005 | … let a PM create a project as Draft with name (≤ 100 characters), client (chosen from the Admin's client list), type (Fixed-price or T&M), start and end date (end not before start), PM, budget hours and budget amount in USD (both required), and receive a generated code NW-YYYY-NNN (YYYY = the year the project is created; NNN restarts at 001 each year). | BO-05 | Must | R1 | INT-02 §3–§4; INT-03 §1; WS-01 §5 |
| BR-006 | … let the PM submit a Draft project for approval, and let the Director approve it (it becomes Active) or reject it with a mandatory reason (it returns to Draft for correction and resubmission). | BO-05 | Must | R1 | INT-01 §4; INT-02 §2; WS-01 §5 |
| BR-007 | … control the project lifecycle with six statuses (Draft, Pending Approval, Active, On Hold, Completed, Cancelled): the PM puts an Active project On Hold and resumes it, and marks an Active project Completed; only the Director cancels a project, with a reason, at any time before Completed; the PM edits project details only in Draft, Active or On Hold; projects are never deleted. | BO-05 | Must | R1 | INT-01 §5; INT-02 §2; INT-03 §2 |
| BR-008 | … keep the history of every project status change: who, when and the reason if given. | BO-05 | Must | R1 | INT-02 §10 |
| BR-009 | … let the PM add project members from the active users and remove them; a removed member keeps the hours already logged but cannot log new time; among PMs and Team Members, only members of a project see it and log time on it (the Director and PMO Manager see all projects, BR-021). | BO-05 | Must | R1 | INT-03 §3 |

### 9.4 Milestones and tasks
| ID | Requirement | Objective | Priority | Release | Source |
|----|-------------|-----------|----------|---------|--------|
| BR-010 | … let the PM plan milestones with a name, a due date and a status (Open or Achieved), and mark them Achieved. | BO-05 | Must | R1 | INT-03 §4 |
| BR-011 | … plan tasks within a project with a title (≤ 150 characters), description, one assignee who is a project member, an estimate in hours, a due date, a priority (Low, Medium, High, Urgent; default Medium) and an optional milestone. | BO-05 | Must | R1 | INT-03 §4–§5 |
| BR-012 | … move tasks through four statuses (To Do, In Progress, In Review, Done): the assignee moves To Do → In Progress → In Review; the PM moves In Review → Done or back to In Progress, and can set any status; there is no "Blocked" status (a blocked task gets a comment instead); a task is overdue when its due date has passed and it is not Done. | BO-05 | Must | R1 | INT-03 §6; OBS-02 §4 |
| BR-013 | … let any project member comment on a task, showing author and time; people edit or delete only their own comments. | BO-05 | Must | R1 | INT-03 §7; INT-04 §3 |
| BR-014 | … let only the PM delete a task, and only if no time has been logged on it. | BO-05 | Must | R1 | INT-03 §8 |
| BR-015 | … give each user one list of all tasks assigned to them across their projects, showing project, title, status, priority and due date, sorted by due date, with overdue tasks clearly marked and filters by project and status. | BO-05 | Must | R1 | INT-04 §2; WS-02 §2 |

### 9.5 Timesheets
| ID | Requirement | Objective | Priority | Release | Source |
|----|-------------|-----------|----------|---------|--------|
| BR-016 | … let Project Managers and Team Members log hours per task per day in a weekly view (Monday–Sunday), in steps of 0.25 h, at most 12 h per day across all projects, not on future days, and only on tasks of Active projects where they are a member; the Director and PMO Manager do not log time. | BO-01 | Must | R1 | INT-04 §5; INT-01 §4, §9 |
| BR-017 | … let a person save and change hours during the week and submit all hours of the week at once (and resubmit after a rejection); the week is due by Monday 12:00 of the following week, later submission is allowed but marked late; a week with zero hours can be submitted; submitted hours cannot be changed unless they are rejected. | BO-01 | Must | R1 | INT-04 §6; INT-02 §6 |
| BR-018 | … let each PM approve or reject, per person, the block of submitted hours for their project, with a mandatory comment on rejection (the block returns to the person to fix and resubmit); approved hours are locked; the PMO Manager approves a PM's own hours; approvals are due by Wednesday 18:00. | BO-01 | Must | R1 | INT-03 §9; INT-02 §9; WS-01 §5 |
| BR-019 | … show each person the status of every project block in a week (Draft, Submitted, Approved, Rejected); a week is fully approved when all its project blocks are approved. | BO-01 | Must | R1 | INT-04 §8 |
| BR-020 | … keep the history of timesheet approvals and rejections: who and when. | BO-01 | Must | R1 | INT-02 §10; INT-05 §10 |

### 9.6 Portfolio and reporting
| ID | Requirement | Objective | Priority | Release | Source |
|----|-------------|-----------|----------|---------|--------|
| BR-021 | … give the Director and PMO Manager a portfolio overview of all projects with code, name, client, PM, status, start and end dates, percentage of tasks done and number of overdue tasks, filtered by status and PM. | BO-04 | Must | R1 | INT-01 §6; INT-02 §5; WS-01 §5 |
| BR-022 | … give the PMO Manager a timesheet compliance report for a chosen week: who submitted on time, who submitted late and who has not submitted. | BO-01 | Should | R1 | INT-02 §5–§6; WS-02 §2 |

### 9.7 Notifications
| ID | Requirement | Objective | Priority | Release | Source |
|----|-------------|-----------|----------|---------|--------|
| BR-023 | … send email notifications for: project submitted (to the Director); project approved or rejected with reason (to the PM); task assigned (to the assignee); hours submitted for a project (to its PM, or to the PMO Manager for a PM's own hours); hours rejected with comment (to the person). | BO-01, BO-05 | Should | R1 | WS-02 §3; INT-03 §10; INT-04 §3, §7 |
| BR-024 | … send timesheet reminders by email: Friday 15:00 if the current week is not submitted, and Monday 09:00 if the previous week is still not submitted. | BO-01 | Should | R1 | INT-04 §7; WS-02 §3 |

### 9.8 Audit
| ID | Requirement | Objective | Priority | Release | Source |
|----|-------------|-----------|----------|---------|--------|
| BR-025 | … record key actions with user and time: sign-in, failed sign-in, project status changes, and timesheet approvals and rejections. | BO-05 | Must (BA-derived from IT's security requirement; not in the WS-02 §2 voting; confirm at sign-off) | R1 | INT-05 §10 |

### 9.9 Budget control (Release 2)
| ID | Requirement | Objective | Priority | Release | Source |
|----|-------------|-----------|----------|---------|--------|
| BR-026 | … let the Admin maintain one hourly cost rate per job role (Developer, Designer, QA Engineer, Business Analyst, Project Manager); only the Admin sees and changes the rates. | BO-03 | Must | R2 | INT-05 §12; INT-02 §8 |
| BR-027 | … calculate each project's actual cost as approved hours × the hourly cost rate of the person's job role (only approved hours count), and show hours used and cost used against budget in the portfolio overview. | BO-03 | Must | R2 | INT-02 §8; INT-01 §6 |
| BR-028 | … warn when a project reaches 80 % of its budget amount or budget hours: email the PM and the PMO Manager, and highlight the project in the portfolio overview. | BO-03 | Must | R2 | INT-02 §8; WS-02 §3; INT-03 §10 |

### 9.10 Resource allocation (Release 2)
| ID | Requirement | Objective | Priority | Release | Source |
|----|-------------|-----------|----------|---------|--------|
| BR-029 | … let the PMO Manager plan allocations as a percentage of a full week per person, project and week, in a people-by-weeks view with weekly totals; warn when a person's weekly total exceeds 100 % but still allow saving; PMs view the allocations of their own projects but cannot change them. | BO-06 | Should | R2 | INT-02 §7; OBS-03 §2 |

### 9.11 Client status report (Release 2)
| ID | Requirement | Objective | Priority | Release | Source |
|----|-------------|-----------|----------|---------|--------|
| BR-030 | … let the PM produce a weekly client status report containing project code, name, client and dates, project lifecycle status (ASM-22), progress (% of tasks done), each milestone with due date and status, budget used in hours and USD as a percentage, plus "Risks and issues" and "Plan for next week" texts typed by the PM, and export it as PDF for the PM to email to the client. | BO-02 | Should | R2 | INT-03 §11; OBS-03 §1 |

**Coverage:** BO-01 → BR-016…BR-020, BR-022…BR-024 · BO-02 → BR-030 · BO-03 → BR-026…BR-028 ·
BO-04 → BR-021 · BO-05 → BR-001…BR-015, BR-023, BR-025 · BO-06 → BR-029.

## 10. Business Policies & High-level Rules
| # | Policy | Source |
|---|--------|--------|
| POL-1 | Only the Director decides whether a project starts and whether it is cancelled. | INT-01 §4–§5 |
| POL-2 | Projects, user accounts and clients with projects are never deleted; history is kept. | INT-01 §5; INT-05 §3; INT-02 §4 |
| POL-3 | Nobody logs time on a project before it is approved. | INT-01 §4 |
| POL-4 | Approved hours are final and locked. | INT-03 §9 |
| POL-5 | The timesheet week runs Monday–Sunday; the deadline is Monday 12:00; PM approval is due Wednesday 18:00. | INT-02 §6; INT-03 §9 |
| POL-6 | Project data, including tasks and hours, is kept for 5 years after the project is Completed or Cancelled. | INT-05 §7 |
| POL-7 | Staff see only the data their role allows. | INT-05 §10 |

Detailed rules with exact values are catalogued in Step 3 (`business-rules.md`).

## 11. Assumptions, Constraints, Dependencies
| ID | Type | Description | Impact if wrong |
|----|------|-------------|-----------------|
| ASM-01 | Assumption | The PM of a project is automatically a member of it (needed so PMs can log time on their own projects). Pending OQ-01. | Permission and timesheet rules change |
| ASM-02 | Assumption | Target for BO-05 is 100 % of running projects tracked in the PMS at R1 go-live (proposed by the BA; no source states it). | KPI target changes |
| ASM-03 | Assumption | Withdrawn – replaced by ASM-24 (BO-06 KPI and target). | – |
| ASM-04 | Assumption | Historical spreadsheet data is not migrated; projects running at go-live are entered by hand. Pending OQ-10. | Extra migration work in R1 |
| ASM-05 | Assumption | BO-04 and BO-05 are measured 1 month after R1 go-live (2027-07-01), to allow for roll-out. BA proposal; the sponsor confirms at sign-off. | KPI dates change |
| ASM-20 | Assumption | The draft risk list in §12 is accepted by the sponsor (OQ-08). | Risk list changes |
| ASM-21 | Assumption | The cost/benefit view stays qualitative; no figures are given (OQ-09). | A business case with numbers is needed |
| CON-01 | Constraint | Web application on the agency's own Linux server, reached over HTTPS from office and home; no public cloud. | – |
| CON-02 | Constraint | Technology fixed by IT: PostgreSQL 16, NestJS REST/JSON back end with Swagger documentation, React front end. | – |
| CON-03 | Constraint | The user interface must use the company design system. | – |
| CON-04 | Constraint | Built by an internal team of 4 developers and 1 BA. | – |
| CON-05 | Constraint | Fixed go-live dates: R1 2027-06-01, R2 2027-10-01. | – |
| CON-06 | Constraint | Desktop and laptop only (≥ 1366 px wide), latest Chrome and Edge. | – |
| CON-07 | Constraint | Quality expectations stated by stakeholders, detailed as measurable NFRs in Step 3: 95 % of pages and responses in < 2 s with up to 40 concurrent users (INT-05 §5); logging a week takes < 2 minutes (INT-04 §9); 99 % availability Mon–Fri 08:00–19:00 (INT-05 §6); nightly full backup, at most 24 h data loss, restore within 4 h (INT-05 §7); access only after sign-in, passwords stored hashed (INT-05 §4, §10); WCAG 2.1 AA for main pages and full keyboard use (INT-05 §11). | – |
| DEP-01 | Dependency | IT provides a Microsoft 365 SMTP relay service account for email. | Notifications and reminders blocked |
| DEP-02 | Dependency | The design system is available to the build team before UI work starts. | UI work delayed |
| DEP-03 | Dependency | IT provides the Linux virtual machine, nightly backups and HTTPS. | Go-live delayed |

## 12. Risks
Risk list prepared by the BA from indirect evidence; accepted as drafted (ASM-20).

| ID | Risk | Probability | Impact | Mitigation |
|----|------|-------------|--------|-----------|
| RSK-01 | Staff find the system slow or complicated and return to Excel (INT-01 §10). | Medium | High | Keep flows simple; meet the < 2 s and < 2 min targets (INT-05 §5; INT-04 §9); involve users in prototype walkthroughs |
| RSK-02 | Fixed dates with a 4-developer team leave little room for scope growth (CON-04, CON-05). | Medium | High | Strict MoSCoW; defer Should items before Musts |
| RSK-03 | PMs do not finish approvals by Wednesday 18:00, delaying approved hours (OQ-06). | Medium | Medium | Clarify escalation in Step 2/3 |
| RSK-04 | The design system lacks components the system needs (DEP-02). | Low | Medium | Check the design system against the screens early in Step 4 |
| RSK-05 | Open rule questions (OQ-01…OQ-07) are answered late and cause rework. | Medium | Medium | Resolve them before the affected stories reach Ready |

## 13. Cost / Benefit (high level)
**Costs:** internal build team of 4 developers and 1 BA (BRIEF §7) on existing agency infrastructure
(INT-05 §1). No monetary estimate was provided (OQ-09).

**Benefits** (derived from the inputs):
- PM time: 6 PMs × (3 h − 0.5 h) = about 15 hours per week freed after R2 (BRIEF §4, §6).
- PMO time: half a day per week of manual portfolio consolidation removed after R1 (INT-02 §1).
- Less chasing: on-time timesheets from 65 % to 95 % (BRIEF §4).
- Earlier overrun detection: target zero overruns found after closing (BRIEF §4).
- Reliable data: standard codes, statuses and locked approved hours (OBS-01 §2, OBS-02 §3).

## 14. Open Questions
| ID | Question | Owner | Status |
|----|----------|-------|--------|
| OQ-01 | Is the PM automatically a project member? (ASM-01) | PMO Manager | Assumed (ASM-01) |
| OQ-02 | Who may create and edit tasks: only the PM, or members too? | Project Manager | Assumed (ASM-14) |
| OQ-03 | Can an Achieved milestone be set back to Open? | Project Manager | Assumed (ASM-15) |
| OQ-04 | Must task and milestone due dates fall within the project dates? | PMO Manager | Assumed (ASM-16) |
| OQ-05 | Can time be logged on a Done task? | Project Manager | Assumed (ASM-17) |
| OQ-06 | What happens when PM approvals are not finished by Wednesday 18:00? | PMO Manager | Assumed (ASM-18) |
| OQ-07 | Can a project's PM be changed, and by whom? | Director | Assumed (ASM-19) |
| OQ-08 | Confirm the draft risk list in §12. | Director | Assumed (ASM-20) |
| OQ-09 | Is there a cost estimate for building the PMS? | Director | Assumed (ASM-21) |
| OQ-10 | Must existing spreadsheet data be migrated? (ASM-04) | PMO Manager | Assumed (ASM-04) |
| OQ-11 | In the client status report, is "status" the lifecycle status or a health status ("On track")? (BR-030) | Project Manager | Assumed (ASM-22) |
| OQ-12 | Does the PMO's monthly hours report stay, get dropped, or need replacing by the system? | PMO Manager | Assumed (ASM-23) |
| OQ-13 | KPI, target and planning horizon for BO-06. | PMO Manager | Assumed (ASM-24) |
| OQ-14 | Which hourly rate applies to actual cost when a rate changes? | PMO Manager | Assumed (ASM-25) |
| OQ-15 | The design system has no multi-line text area. Will one be added, or is a single-line input acceptable for reasons, comments and descriptions? (raised in Step 4) | Design-system owner | Assumed (ASM-38) |
| OQ-16 | The design system's SideNav always shows the brand "ACME Expense". Can it show "Northwind PMS"? (raised in Step 4) | Design-system owner | Open |
| OQ-17 | The design system has no Tabs component. Will one be added for project sections? (raised in Step 4) | Design-system owner | Assumed (ASM-39) |

## 15. Approval / Sign-off
| Name | Role | Decision | Date |
|------|------|----------|------|
| Martin Hale | CEO / Director (sponsor) | Pending | |
| Sofia Reyes | PMO Manager | Pending | |
| Daniel Park | Project Manager (PM representative) | Pending | |
| Tom Becker | IT Administrator | Pending | |
