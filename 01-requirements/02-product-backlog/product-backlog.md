# Product Backlog – Northwind PMS

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Product backlog | 0.1 | Draft | 2026-12-10 | BA (Claude, sdd-user-story-writer skill) | BRD v0.3; WS-02 §2 (MoSCoW) |

Priorities follow WS-02 §2. Estimates are relative story points (Fibonacci), proposed by the BA for planning; the build team re-estimates in refinement.

## 1. Epics
| ID | Epic | Source BR | Priority | Release | Stories | Points |
|----|------|-----------|----------|---------|---------|--------|
| [EP-01](epics/EP-01-user-access-administration.md) | User and Access Administration | BR-001, BR-002, BR-003 | Must | R1 | 4 | 17 |
| [EP-02](epics/EP-02-client-management.md) | Client Management | BR-004 | Must | R1 | 1 | 3 |
| [EP-03](epics/EP-03-project-management.md) | Project Management | BR-005, BR-006, BR-007, BR-008, BR-009 | Must | R1 | 6 | 19 |
| [EP-04](epics/EP-04-milestones-and-tasks.md) | Milestones and Tasks | BR-010, BR-011, BR-012, BR-013, BR-014, BR-015 | Must | R1 | 6 | 20 |
| [EP-05](epics/EP-05-timesheets.md) | Timesheets | BR-016, BR-017, BR-018, BR-019, BR-020 | Must | R1 | 3 | 21 |
| [EP-06](epics/EP-06-portfolio-and-reporting.md) | Portfolio and Reporting | BR-021, BR-022 | Must | R1 | 2 | 8 |
| [EP-07](epics/EP-07-notifications.md) | Notifications | BR-023, BR-024 | Should | R1 | 2 | 8 |
| [EP-08](epics/EP-08-audit.md) | Audit | BR-025 | Must | R1 | 1 | 2 |
| [EP-09](epics/EP-09-budget-control.md) | Budget Control | BR-026, BR-027, BR-028 | Must | R2 | 3 | 10 |
| [EP-10](epics/EP-10-resource-allocation.md) | Resource Allocation | BR-029 | Should | R2 | 2 | 10 |
| [EP-11](epics/EP-11-client-status-report.md) | Client Status Report | BR-030 | Should | R2 | 1 | 8 |
| | **Total** | | | | **31** | **126** |

## 2. Story Index
| ID | Title | Epic | Role | MoSCoW | Points | Release | Status (DoR) |
|----|-------|------|------|--------|--------|---------|--------------|
| [US-001](user-stories/US-001-sign-in-and-sign-out.md) | Sign in and sign out | EP-01 | All roles | Must | 5 | R1 | Ready |
| [US-002](user-stories/US-002-change-password.md) | Change password | EP-01 | All roles | Must | 2 | R1 | Ready |
| [US-003](user-stories/US-003-manage-user-accounts.md) | View and create user accounts | EP-01 | ROLE-01 | Must | 5 | R1 | Ready |
| [US-004](user-stories/US-004-maintain-user-account.md) | Edit, deactivate, unlock and reset a user account | EP-01 | ROLE-01 | Must | 5 | R1 | Ready |
| [US-005](user-stories/US-005-manage-clients.md) | Manage the client list | EP-02 | ROLE-01 | Must | 3 | R1 | Ready |
| [US-006](user-stories/US-006-create-and-edit-project.md) | Create and edit a project | EP-03 | ROLE-04 | Must | 5 | R1 | Ready |
| [US-007](user-stories/US-007-submit-project-for-approval.md) | Submit a project for approval | EP-03 | ROLE-04 | Must | 2 | R1 | Ready |
| [US-008](user-stories/US-008-approve-or-reject-project.md) | Approve or reject a project | EP-03 | ROLE-02 | Must | 3 | R1 | Ready |
| [US-009](user-stories/US-009-change-project-status.md) | Put on hold, resume, complete or cancel a project | EP-03 | ROLE-02, ROLE-04 | Must | 3 | R1 | Ready |
| [US-010](user-stories/US-010-view-projects.md) | View my projects and a project's details | EP-03 | ROLE-04, ROLE-05 | Must | 3 | R1 | Ready |
| [US-011](user-stories/US-011-manage-project-members.md) | Manage project members | EP-03 | ROLE-04 | Must | 3 | R1 | Ready |
| [US-012](user-stories/US-012-manage-milestones.md) | Manage milestones | EP-04 | ROLE-04 | Must | 3 | R1 | Ready |
| [US-013](user-stories/US-013-create-and-edit-task.md) | Create and edit a task | EP-04 | ROLE-04 | Must | 5 | R1 | Ready |
| [US-014](user-stories/US-014-task-board-and-status.md) | View project tasks and move their status | EP-04 | ROLE-04, ROLE-05 | Must | 5 | R1 | Ready |
| [US-015](user-stories/US-015-comment-on-task.md) | Comment on a task | EP-04 | ROLE-04, ROLE-05 | Must | 3 | R1 | Ready |
| [US-016](user-stories/US-016-delete-task.md) | Delete a task | EP-04 | ROLE-04 | Must | 1 | R1 | Ready |
| [US-017](user-stories/US-017-my-tasks.md) | My tasks across projects | EP-04 | ROLE-04, ROLE-05 | Must | 3 | R1 | Ready |
| [US-018](user-stories/US-018-log-weekly-hours.md) | Log hours in my weekly timesheet | EP-05 | ROLE-04, ROLE-05 | Must | 8 | R1 | Ready |
| [US-019](user-stories/US-019-submit-weekly-timesheet.md) | Submit my weekly timesheet and follow its approval | EP-05 | ROLE-04, ROLE-05 | Must | 5 | R1 | Ready |
| [US-020](user-stories/US-020-approve-or-reject-hours.md) | Approve or reject submitted hours | EP-05 | ROLE-03, ROLE-04 | Must | 8 | R1 | Ready |
| [US-021](user-stories/US-021-portfolio-overview.md) | Portfolio overview | EP-06 | ROLE-02, ROLE-03 | Must | 5 | R1 | Ready |
| [US-022](user-stories/US-022-timesheet-compliance-report.md) | Timesheet compliance report | EP-06 | ROLE-03 | Should | 3 | R1 | Ready |
| [US-023](user-stories/US-023-event-email-notifications.md) | Email notifications on key events | EP-07 | ROLE-02…ROLE-05 | Should | 5 | R1 | Ready |
| [US-024](user-stories/US-024-timesheet-reminders.md) | Timesheet reminder emails | EP-07 | ROLE-04, ROLE-05 | Should | 3 | R1 | Ready |
| [US-025](user-stories/US-025-audit-key-actions.md) | Record key actions in an audit log | EP-08 | ROLE-01 | Must | 2 | R1 | Ready |
| [US-026](user-stories/US-026-maintain-cost-rates.md) | Maintain hourly cost rates per job role | EP-09 | ROLE-01 | Must | 2 | R2 | Ready |
| [US-027](user-stories/US-027-budget-versus-actual.md) | Budget versus actual in the portfolio | EP-09 | ROLE-02, ROLE-03 | Must | 5 | R2 | Ready |
| [US-028](user-stories/US-028-budget-warning.md) | 80 % budget warning | EP-09 | ROLE-03, ROLE-04 | Must | 3 | R2 | Ready |
| [US-029](user-stories/US-029-plan-resource-allocation.md) | Plan resource allocation | EP-10 | ROLE-03 | Should | 8 | R2 | Ready |
| [US-030](user-stories/US-030-view-project-allocations.md) | View allocations for my projects | EP-10 | ROLE-04 | Should | 2 | R2 | Ready |
| [US-031](user-stories/US-031-client-status-report.md) | Prepare and export the weekly client status report | EP-11 | ROLE-04 | Should | 8 | R2 | Ready |

## 3. BR Coverage
| BR | Covered by stories |
|----|--------------------|
| BR-001 | US-003, US-004 |
| BR-002 | US-001, US-002, US-004 |
| BR-003 | US-001, US-003, US-010 (+ permission ACs in every story; role-permission-matrix.md) |
| BR-004 | US-005 |
| BR-005 | US-006 |
| BR-006 | US-007, US-008 |
| BR-007 | US-006, US-009 |
| BR-008 | US-007, US-008, US-009, US-010 |
| BR-009 | US-010, US-011 |
| BR-010 | US-012 |
| BR-011 | US-013 |
| BR-012 | US-014 |
| BR-013 | US-015 |
| BR-014 | US-016 |
| BR-015 | US-017 |
| BR-016 | US-018 |
| BR-017 | US-019 |
| BR-018 | US-020 |
| BR-019 | US-019 |
| BR-020 | US-020 |
| BR-021 | US-021 |
| BR-022 | US-022 |
| BR-023 | US-023 |
| BR-024 | US-024 |
| BR-025 | US-001, US-008, US-009, US-020, US-025 |
| BR-026 | US-026 |
| BR-027 | US-027 |
| BR-028 | US-028 |
| BR-029 | US-029, US-030 |
| BR-030 | US-031 |

## 4. Release Plan
| Release | Go-live | Goal | Epics / Stories | Total points |
|---------|---------|------|-----------------|--------------|
| R1 | 2027-06-01 | Projects, tasks, timesheets with approval, portfolio, notifications | EP-01…EP-08 / US-001…US-025 | 98 (Must 87, Should 11) |
| R2 | 2027-10-01 | Budget versus actual, resource allocation, client status report | EP-09…EP-11 / US-026…US-031 | 28 |

If R1 capacity is short, the Should stories (US-022, US-023, US-024) move first (RSK-02).

## 5. Definition of Ready / Done
See `docs/process/definition-of-ready-done.md`. All 31 stories were written to the Definition of Ready: screen specification, UI states, Gherkin acceptance criteria (happy path, validation, permission), rule and message IDs. Screen (SCR-xx) and API (API-xxx) links are added in Steps 4 and 5.
