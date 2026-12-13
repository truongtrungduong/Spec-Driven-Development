# Role / Permission Matrix – Northwind PMS

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Role / permission matrix | 0.1 | Draft | 2026-12-10 | BA (Claude, sdd-supplementary-specs skill) | BRIEF §6, INT-01…INT-05, user stories US-001…US-031, business-rules.md |

## 1. Roles
| ID | Role | Description | Typical user | Approx. number | Source |
|----|------|-------------|--------------|----------------|--------|
| ROLE-01 | Admin | Manages accounts, clients and (R2) cost rates. Does not see projects. | IT Administrator | 1 | INT-05 §3, §12; INT-02 §4 |
| ROLE-02 | Director | Approves, rejects and cancels projects; sees the whole portfolio. Does not log time. | CEO | 1 | INT-01 §4–§6, §9 |
| ROLE-03 | PMO Manager | Sees the whole portfolio; approves PMs' own hours; compliance report; (R2) resource allocation. Does not log time. | Head of PMO | 1 | INT-02 §5, §7, §9 |
| ROLE-04 | Project Manager | Creates and runs own projects, plans tasks, approves members' hours; logs own time. | PMs | 6 | INT-03 |
| ROLE-05 | Team Member | Works on assigned tasks, comments, logs and submits time. | Developers, Designers, QA Engineers, BAs | ~50 | INT-04 |

Each user has exactly one role (BRL-002). Every function requires sign-in (NFR-009).

## 2. Permission Matrix
Legend: **C** create · **R** read · **U** update · **D** delete · **A** approve/decide · **–** none.
Scope: **All** = all records · **Own** = records the user owns or authored · **Member** = projects where the user is a current member · **PM-own** = projects where the user is the PM.

### 2.1 Administration (R1)
| Feature / Action | Story | ROLE-01 Admin | ROLE-02 Director | ROLE-03 PMO | ROLE-04 PM | ROLE-05 Team Member |
|------------------|-------|---------------|------------------|-------------|------------|---------------------|
| Sign in, sign out, change own password | US-001, US-002 | Own | Own | Own | Own | Own |
| User accounts – list, view | US-003 | R (All) | – | – | – | – |
| User accounts – create | US-003 | C | – | – | – | – |
| User accounts – edit, activate/deactivate | US-004 | U (All except own deactivation) | – | – | – | – |
| User accounts – unlock, reset password | US-004 | U (All) | – | – | – | – |
| Clients – list, view | US-005 | R (All) | – | – | R (Active, in project form) | – |
| Clients – create, edit, activate/deactivate | US-005 | C, U | – | – | – | – |
| Clients – delete (no projects only) | US-005 | D | – | – | – | – |

### 2.2 Projects (R1)
| Feature / Action | Story | ROLE-01 | ROLE-02 | ROLE-03 | ROLE-04 | ROLE-05 |
|------------------|-------|---------|---------|---------|---------|---------|
| Project – create (Draft) | US-006 | – | – | – | C | – |
| Project – edit details (Draft/Active/On Hold) | US-006 | – | – | – | U (PM-own) | – |
| Project – view detail, members, milestones, tasks, history | US-010 | – | R (All) | R (All) | R (Member) | R (Member) |
| Project – submit for approval | US-007 | – | – | – | A (PM-own) | – |
| Project – approve / reject | US-008 | – | A (All) | – | – | – |
| Project – hold / resume / complete | US-009 | – | – | – | A (PM-own) | – |
| Project – cancel | US-009 | – | A (All) | – | – | – |
| Project – delete | – | – | – | – | – | – (never, BRL-018) |
| Members – add / remove | US-011 | – | – | – | C, D (PM-own) | – |

### 2.3 Milestones and tasks (R1)
| Feature / Action | Story | ROLE-01 | ROLE-02 | ROLE-03 | ROLE-04 | ROLE-05 |
|------------------|-------|---------|---------|---------|---------|---------|
| Milestone – create, edit, achieve, reopen | US-012 | – | – | – | C, U (PM-own) | – |
| Milestone – view | US-012 | – | R (All) | R (All) | R (Member) | R (Member) |
| Task – create, edit details | US-013 | – | – | – | C, U (PM-own) | – |
| Task – view | US-014 | – | R (All) | R (All) | R (Member) | R (Member) |
| Task – move status To Do → In Progress → In Review | US-014 | – | – | – | U (PM-own, any task; own assigned tasks on other projects) | U (Own assigned tasks) |
| Task – In Review → Done / back; set any status | US-014 | – | – | – | U (PM-own) | – |
| Task – delete (no logged hours) | US-016 | – | – | – | D (PM-own) | – |
| Comment – add | US-015 | – | – | – | C (Member) | C (Member) |
| Comment – edit / delete | US-015 | – | – | – | U, D (Own) | U, D (Own) |
| My tasks | US-017 | – | – | – | R (Own assigned) | R (Own assigned) |

### 2.4 Timesheets (R1)
| Feature / Action | Story | ROLE-01 | ROLE-02 | ROLE-03 | ROLE-04 | ROLE-05 |
|------------------|-------|---------|---------|---------|---------|---------|
| Timesheet – log / edit hours (Draft or Rejected blocks) | US-018 | – | – | – | C, U (Own) | C, U (Own) |
| Timesheet – submit / resubmit | US-019 | – | – | – | A (Own) | A (Own) |
| Timesheet – view own status | US-019 | – | – | – | R (Own) | R (Own) |
| Hours – approve / reject blocks of members | US-020 | – | – | – | A (PM-own projects, other people) | – |
| Hours – approve / reject PMs' own blocks | US-020 | – | – | A (All PMs) | – | – |
| Hours – view blocks to approve | US-020 | – | – | R (PMs' blocks) | R (PM-own projects) | – |

### 2.5 Portfolio, reports, notifications, audit (R1)
| Feature / Action | Story | ROLE-01 | ROLE-02 | ROLE-03 | ROLE-04 | ROLE-05 |
|------------------|-------|---------|---------|---------|---------|---------|
| Portfolio overview | US-021 | – | R (All) | R (All) | – | – |
| Timesheet compliance report | US-022 | – | – | R (All) | – | – |
| Receive event emails | US-023 | – | Project submitted | PMs' hours submitted | Own project events, assigned tasks, own rejected hours | Assigned tasks, own rejected hours |
| Receive timesheet reminders | US-024 | – | – | – | Own | Own |
| Audit log – written for own actions | US-025 | Yes | Yes | Yes | Yes | Yes |
| Audit log – change / delete | US-025 | – | – | – | – | – |

### 2.6 Release 2
| Feature / Action | Story | ROLE-01 | ROLE-02 | ROLE-03 | ROLE-04 | ROLE-05 |
|------------------|-------|---------|---------|---------|---------|---------|
| Cost rates – view, edit | US-026 | R, U | – | – | – | – |
| Budget versus actual (portfolio, budget panel) | US-027 | – | R (All) | R (All) | – (sees % in own status report) | – |
| 80 % budget warning email | US-028 | – | – | Receives | Receives (PM-own) | – |
| Resource allocation – edit (clearing a cell deletes) | US-029 | – | – | C, U, D (All) | – | – |
| Resource allocation – view | US-029, US-030 | – | – | R (All) | R (PM-own projects) | – |
| Client status report – edit, export PDF | US-031 | – | – | – | C, U (PM-own; project Active or On Hold) | – |

## 3. Data-scope Rules
| ID | Rule |
|----|------|
| BRL-008 | Directors and PMO Managers see all projects; PMs and Team Members see only projects they are a current member of; the Admin sees no projects. |
| BRL-021 | The PM of a project is automatically a member and cannot be removed. |
| BRL-022 | A removed member loses access immediately but keeps the hours already logged. |
| BRL-032 | Only PMs and Team Members log time. |
| BRL-038 | Members' blocks are approved by the project's PM; a PM's own block by the PMO Manager. |
| BRL-047 | Only the Admin sees cost rates. |
| BRL-052 | Only the PMO Manager edits allocations; PMs view their own projects' allocations. |

## 4. Special Cases
| Case | Handling |
|------|----------|
| User deactivated while a member of projects | Stays in member lists (historical); cannot sign in; open tasks stay assigned until the PM reassigns them. |
| User's system role changes (for example Team Member → PM) | New rights apply at the next sign-in (US-004). Memberships are kept. |
| PM is also a member of another PM's project | Acts as a regular member there: logs time, which that project's PM approves (DT-02 applies per project). |
| The only Admin | Cannot deactivate their own account (BRL-054, US-004 AC-6). |
| Delegation of approvals | Not supported in R1 (not requested). |
