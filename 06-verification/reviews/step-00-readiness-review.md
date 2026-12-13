# Step 0 – Readiness Review of the Elicitation Results

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Step 0 readiness review – Northwind PMS | 1.0 | Reviewed | 2026-12-09 | BA (Claude, sdd-elicitation-review skill) | BRIEF, INT-01…INT-05, WS-01, WS-02, OBS-01…OBS-03 |

## 1. Verdict
**GO, ready to write the BRD.** Readiness score: **95 %** (9 Present, 1 Partial, 0 Missing). No core section is missing.

- All 11 inputs are confirmed by their interviewees or participants, and WS-02 §4 records that no conflicts
  were found between INT-01 and INT-05. This review found **no conflicts** either.
- 9 open questions are logged in `00-input/open-questions-log.md` (OQ-01…OQ-09). **None blocks the BRD.**
  They become assumptions (ASM-xx) or carry over into Step 2/3, where they affect detailed rules.

## 2. BRD section checklist
| Section | Core | Status | Evidence (source §) | Gap |
|---------|------|--------|---------------------|-----|
| Problem statement | Yes | Present | BRIEF §2; INT-01 §1; WS-01 §2–§4; WS-02 §1; OBS-01 §2, OBS-02 §3, OBS-03 §2 | – |
| Business objectives and KPIs | Yes | Present | BRIEF §3–§4; INT-01 §2–§3 (3 KPIs with baseline, target, date) | – |
| Scope (in / out / phasing) | Yes | Present | BRIEF §5; INT-01 §7–§8; WS-02 §2, §4 | – |
| Stakeholders and roles | Yes | Present | BRIEF §6, §8; INT-05 §3 | RACI not stated, but derivable from the roles |
| As-Is process | No | Present | WS-01 §2–§4; OBS-01…OBS-03 | – |
| To-Be vision | No | Present | WS-01 §5; INT-01 §4–§6; INT-03 §1–§11; INT-04 §2–§8 | – |
| Business requirements | Yes | Present | WS-02 §2 (capabilities with MoSCoW); all interviews | – |
| Policies and business rules | No | Present | INT-02 §2–§10; INT-03 §2–§9; INT-04 §5–§6; INT-05 §3–§4, §7, §10 | Minor rule gaps: OQ-01…OQ-07 |
| Constraints and NFRs | No | Present | BRIEF §7; INT-05 §1–§11 | – |
| Risks | No | Partial | Implied only: adoption risk (INT-01 §10), fixed dates (INT-01 §7), small team (BRIEF §7) | No explicit risk list (OQ-08); no project cost (OQ-09) |

Score = (9 + 0.5 × 1) / 10 = **95 %**.

## 3. Concept list

### 3.1 Roles / actors
| Candidate role | Who | Key responsibilities | Source |
|----------------|-----|----------------------|--------|
| Admin | IT Administrator (1) | User accounts, password resets and unlocks, client list, cost rates (R2) | INT-05 §3–§4, §12; INT-02 §4 |
| Director | CEO (1), sponsor | Approves/rejects projects, cancels projects, portfolio view; does not log time | INT-01 §4–§6, §9 |
| PMO Manager | Head of PMO (1) | Portfolio view, compliance report, approves PMs' own hours, resource allocation (R2); does not log time | INT-02 §1, §5, §7, §9; INT-01 §9 |
| Project Manager | PMs (6) | Creates/edits projects, members, milestones, tasks; approves hours for own project; logs time | INT-03 §1–§10 |
| Team Member | Developers, Designers, QA, BAs (~50) | Works on assigned tasks, comments, logs and submits weekly time | INT-04 §1–§8 |
| Sales (external to system) | Sales staff | Sends signed contract to PM (as-is trigger only) | WS-01 §2 |

### 3.2 Business objects (candidate entities)
| Object | Key attributes mentioned | Source |
|--------|--------------------------|--------|
| User | Full name, email (unique login), job role, system role, Active/Inactive, password | INT-05 §3–§4 |
| Job role | Developer, Designer, QA Engineer, Business Analyst, Project Manager; hourly cost rate (R2) | BRIEF §1; INT-05 §12 |
| Client | Name, contact person, contact email, phone; active/inactive | INT-02 §4 |
| Project | Code NW-YYYY-NNN, name (≤ 100 chars), client, type (Fixed-price/T&M), start/end date, PM, budget hours, budget amount USD, status | INT-02 §3 |
| Project member | Project, user; removed members keep their logged hours | INT-03 §3 |
| Project status history | Status change, who, when, reason | INT-02 §10 |
| Milestone | Name, due date, status Open/Achieved | INT-03 §4 |
| Task | Title (≤ 150 chars), description, assignee, estimate hours, due date, priority, status, optional milestone | INT-03 §4–§6 |
| Comment | Task, author, time, text | INT-03 §7 |
| Timesheet (week) | User, week (Mon–Sun), status per project block, on-time/late | INT-04 §5–§8; INT-02 §6 |
| Time entry | Task, day, hours (0.25 steps) | INT-04 §5 |
| Approval record | Project block, approver, decision, comment, time | INT-03 §9; INT-02 §10 |
| Notification (email) | Event, recipient | WS-02 §3 |
| Audit log entry | User, action, time | INT-05 §10 |
| Resource allocation (R2) | Person, project, week, percent | INT-02 §7 |
| Client status report (R2) | Project data + "Risks and issues" + "Plan for next week" texts | INT-03 §11 |

### 3.3 Processes (candidate workflows)
| Process | Statuses / steps | Source |
|---------|------------------|--------|
| Project lifecycle | Draft → Pending Approval → Active ⇄ On Hold → Completed; rejection → Draft; Director cancels any non-Completed → Cancelled | INT-02 §2; INT-01 §4–§5 |
| Task lifecycle | To Do → In Progress → In Review → Done; In Review → In Progress; PM can set any status | INT-03 §6 |
| Weekly timesheet | Draft → Submitted → Approved / Rejected (per project block) → resubmit | INT-04 §6, §8; INT-03 §9 |
| Milestone | Open → Achieved | INT-03 §4 |
| User account | Active ⇄ Inactive; locked 15 min after 5 failures | INT-05 §3–§4 |
| Resource allocation (R2) | Plan per person/project/week | INT-02 §7 |
| Client status report (R2) | Generate → add texts → export PDF → PM emails | INT-03 §11 |

### 3.4 Business rules (candidates)
| # | Rule | Source |
|---|------|--------|
| 1 | Project code generated as NW-YYYY-NNN; NNN restarts at 001 each year | INT-02 §3; WS-01 §5 |
| 2 | Project end date ≥ start date; name ≤ 100 chars; budget hours and amount required for all types | INT-02 §3 |
| 3 | Rejecting a project requires a reason; cancelling requires a reason; only the Director approves, rejects or cancels | INT-01 §4–§5 |
| 4 | No time can be logged until the project is approved; time only on Active projects where the user is a member | INT-01 §4; INT-04 §5 |
| 5 | PM edits a project only in Draft, Active or On Hold; Completed and Cancelled are read-only | INT-03 §2 |
| 6 | Projects, users are never deleted; clients with projects are only deactivated | INT-01 §5; INT-05 §3; INT-02 §4 |
| 7 | Task assignee must be a project member; default priority Medium; title ≤ 150 chars | INT-03 §5 |
| 8 | Task is overdue when the due date has passed and status is not Done | INT-03 §6 |
| 9 | Only the PM deletes tasks, and only if no time is logged on them | INT-03 §8 |
| 10 | Users edit/delete only their own comments | INT-03 §7 |
| 11 | Time in 0.25 h steps; max 12 h per day across all projects; no future days | INT-04 §5 |
| 12 | Week = Mon–Sun; due Monday 12:00 of the following week; later submission is allowed but marked late | INT-02 §6; INT-04 §6 |
| 13 | Submitted hours cannot be changed unless rejected; approved hours are locked | INT-04 §6; INT-03 §9 |
| 14 | A zero-hour week can be submitted (leave) and counts as submitted | INT-04 §6 |
| 15 | PM approves per person per project block; rejection needs a comment; PMO Manager approves PMs' own hours | INT-03 §9; INT-02 §9 |
| 16 | PM approvals due by Wednesday 18:00 | INT-03 §9 |
| 17 | Week fully approved when all project blocks are approved | INT-04 §8 |
| 18 | Password ≥ 10 chars with ≥ 1 letter and ≥ 1 digit; lock 15 min after 5 failures; 30 min idle timeout; admin reset forces change | INT-05 §4 |
| 19 | One system role per user; inactive users cannot log in | INT-05 §3 |
| 20 | Team Member sees only projects they are a member of | INT-05 §10; INT-03 §3 |
| 21 | (R2) Actual cost = approved hours × job-role hourly rate; only approved hours count | INT-02 §8 |
| 22 | (R2) 80 % of budget amount or hours → email PM and PMO, highlight in portfolio | INT-02 §8 |
| 23 | (R2) Allocation > 100 % per person-week → warning, save allowed; PMs view own projects only | INT-02 §7 |
| 24 | (R2) Only the Admin sees and changes cost rates | INT-05 §12 |

### 3.5 Quality expectations (candidate NFRs)
| Category | Expectation | Source |
|----------|-------------|--------|
| Performance | 95 % of pages and API calls < 2 s; 40 concurrent users; ~20 active projects × 300 tasks | INT-05 §5 |
| Usability | Logging a week takes < 2 minutes; "simple" | INT-04 §9; INT-01 §10 |
| Availability | 99 % Mon–Fri 08:00–19:00 | INT-05 §6 |
| Backup / recovery | Nightly full backup; RPO 24 h; RTO 4 h | INT-05 §7 |
| Retention | Project data kept 5 years after Completed/Cancelled | INT-05 §7 |
| Security | HTTPS; token on every API call except login; hashed passwords; role-based data access | INT-05 §1, §4, §10 |
| Audit | Log login, failed login, project status changes, timesheet approvals/rejections | INT-05 §10; INT-02 §10 |
| Compatibility | Desktop ≥ 1366 px; latest Chrome and Edge; no mobile/tablet | INT-05 §8 |
| Accessibility | WCAG 2.1 AA on main screens; full keyboard use | INT-05 §11 |
| Hosting / tech | Own Linux VM, no public cloud; PostgreSQL 16, NestJS REST + Swagger, React; company design system; M365 SMTP | INT-05 §1–§2, §9; BRIEF §7 |

### 3.6 KPIs
| KPI | Baseline | Target | Measured | Source |
|-----|----------|--------|----------|--------|
| Timesheets on time (Monday 12:00) | 65 % | 95 % | 6 months after R1 | BRIEF §4; INT-01 §3 |
| PM weekly status-report time | 3 h/PM/week | 0.5 h | 6 months after R2 | BRIEF §4; INT-01 §3 |
| Overruns found only after closing | 4 of last 10 | 0 | 6 months after R2 | BRIEF §4; INT-01 §3 |

## 4. Open questions (all non-blocking)
| ID | Question | Owner | Affects step |
|----|----------|-------|--------------|
| OQ-01 | Is the PM automatically a project member? | PMO Manager | 2, 3 (permissions) |
| OQ-02 | Who may create and edit tasks? | Project Manager | 2, 3 |
| OQ-03 | Can an Achieved milestone be reopened? | Project Manager | 3 (workflow) |
| OQ-04 | Must task/milestone due dates fall within project dates? | PMO Manager | 3 (rules) |
| OQ-05 | Can time be logged on a Done task? | Project Manager | 3 (rules) |
| OQ-06 | What if PM approvals are not done by Wednesday 18:00? | PMO Manager | 2, 3 |
| OQ-07 | Can a project's PM be changed, and by whom? | Director | 2, 3 |
| OQ-08 | Which delivery risks should the BRD record? | Director | 1 (risks) |
| OQ-09 | Is there a cost estimate for building the PMS? | Director | 1 (cost/benefit) |

## 5. Recommendation
Proceed to **Step 1 – BRD** with the `sdd-brd-writer` skill. Record OQ-01 as an assumption in the BRD and
OQ-08/OQ-09 as draft items for the sponsor to confirm. Carry OQ-02…OQ-07 into Steps 2 and 3, where they
affect detailed rules.
