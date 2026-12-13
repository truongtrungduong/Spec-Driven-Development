# API Design – Northwind PMS (NestJS REST API)

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| API design | 0.2 | Draft | 2026-12-10 | Solution Architect (Claude, sdd-system-design skill) | US-001…US-031, role-permission-matrix.md, business-rules.md, data-dictionary.md, ADR-002…ADR-004 |

Contract: [`openapi.yaml`](openapi.yaml), which is the source of truth. Swagger UI: `http://localhost:3000/api/docs`.

## 1. Conventions
| Topic | Convention |
|-------|------------|
| Base path | `/api/v1` |
| Resources | Plural nouns, nested one level deep (`/projects/{projectId}/tasks`). Workflow actions are sub-resources (`/transitions`, `/approve`, `/submit`) |
| Current user | `/me/...` for the signed-in user's own data (My tasks, My timesheet) |
| Weeks | ISO week string `YYYY-Www` in paths and queries (BRL-031) |
| JSON | camelCase fields; enums use the DB codes (database-design.md §3); dates `YYYY-MM-DD`; date-times ISO 8601 UTC |
| Authentication | `Authorization: Bearer <JWT>` on everything except `POST /auth/login` (NFR-009, ADR-002) |
| Authorisation | Role check + data scope on every operation (NFR-022). 404 is returned for items outside the data scope |
| Errors | `{ code, message, messageId, details[] }` (ADR-003) |
| Lists | `page`, `pageSize` (≤ 100), `sort`, filters → `{ items, page, pageSize, total }` (ADR-004) |
| Traceability | Every operation has `x-spec-id: API-xxx` and `x-stories: [US-xxx]`; the description lists roles and BRL IDs |
| Validation | DTO rules equal the data dictionary (lengths, enums, steps of 0.25, patterns) |

## 2. Internal Behaviour (no endpoint)
| Story | Implemented as |
|-------|----------------|
| US-023 Event emails | `NotificationsService` called by the project transition, task create/assign, timesheet submit and reject services; messages MSG-061…MSG-066 → `email_outbox` |
| US-024 Reminders | Cron Friday 15:00 and Monday 09:00 UTC+7 (BRL-045) → MSG-067, MSG-068 |
| US-025 Audit | `AuditService.record()` inside API-001, API-023, API-050, API-051 and API-052 (BRL-046) |
| US-028 Budget warning | Hourly cron: approved cost ≥ 80 % and `budget_warning_sent_at` empty → MSG-069 to the PM and the PMO Manager (BRL-050) |

## 3. Endpoint Catalogue
| API | Method | Path | Summary | Roles | Stories | Rules / messages |
|-----|--------|------|---------|-------|---------|------------------|
| API-001 | POST | `/api/v1/auth/login` | Sign in | Public | US-001 | BRL-003, BRL-005, BRL-046 (SIGN_IN, SIGN_IN_FAILED); MSG-001, MSG-002, MSG-003 |
| API-002 | POST | `/api/v1/auth/logout` | Sign out (invalidates the token) | Any signed-in user | US-001 | ADR-002 |
| API-003 | GET | `/api/v1/auth/me` | Current user | Any signed-in user | US-001, US-002 | BRL-006, BRL-007 |
| API-004 | POST | `/api/v1/auth/change-password` | Change own password | Any signed-in user | US-002 | BRL-004, BRL-007; MSG-005, MSG-073 |
| API-005 | GET | `/api/v1/users` | List user accounts | Admin | US-003 | – |
| API-006 | POST | `/api/v1/users` | Create user account | Admin | US-003 | BRL-001, BRL-002, BRL-004, BRL-007; MSG-009, MSG-010 |
| API-007 | GET | `/api/v1/users/{userId}` | Get user account | Admin | US-004 | – |
| API-008 | PATCH | `/api/v1/users/{userId}` | Edit user account | Admin | US-004 | BRL-001, BRL-002 |
| API-009 | POST | `/api/v1/users/{userId}/deactivate` | Deactivate user account | Admin | US-004 | BRL-003, BRL-054 |
| API-010 | POST | `/api/v1/users/{userId}/activate` | Activate user account | Admin | US-004 | – |
| API-011 | POST | `/api/v1/users/{userId}/unlock` | Unlock user account | Admin | US-004 | BRL-005; MSG-012 |
| API-012 | POST | `/api/v1/users/{userId}/reset-password` | Reset password to a temporary password | Admin | US-004 | BRL-004, BRL-007; MSG-011 |
| API-013 | GET | `/api/v1/job-roles` | List job roles (rates only for the Admin) | Admin | US-003, US-026 | BRL-047 |
| API-014 | GET | `/api/v1/clients` | List clients | Admin (all); Project Manager (Active only, for the project form) | US-005, US-006 | BRL-010 |
| API-015 | POST | `/api/v1/clients` | Create client | Admin | US-005 | – |
| API-016 | GET | `/api/v1/clients/{clientId}` | Get client | Admin | US-005 | – |
| API-017 | PATCH | `/api/v1/clients/{clientId}` | Edit, activate or deactivate client | Admin | US-005 | BRL-009, BRL-010; MSG-070, MSG-071 |
| API-018 | DELETE | `/api/v1/clients/{clientId}` | Delete client without projects | Admin | US-005 | BRL-009; MSG-016 |
| API-019 | GET | `/api/v1/projects` | List projects in the user's data scope | Director, PMO Manager (all); Project Manager, Team Member (member) | US-010, US-008 | BRL-008, BRL-042 |
| API-020 | POST | `/api/v1/projects` | Create project (Draft) | Project Manager | US-006 | BRL-010…BRL-014, BRL-019, BRL-021; MSG-019 |
| API-021 | GET | `/api/v1/projects/{projectId}` | Get project detail | Director, PMO Manager; members | US-010 | BRL-008, DT-03 |
| API-022 | PATCH | `/api/v1/projects/{projectId}` | Edit project details | Project Manager (PM-own; Draft, Active, On Hold) | US-006 | BRL-012…BRL-014, BRL-017; MSG-028 |
| API-023 | POST | `/api/v1/projects/{projectId}/transitions` | Change project status (WF-01) | PM: SUBMIT, HOLD, RESUME, COMPLETE (PM-own); Director: APPROVE, REJECT, CANCEL | US-007, US-008, US-009 | BRL-015, BRL-016, BRL-019, BRL-046, DT-03; emails US-023; MSG-025 |
| API-024 | GET | `/api/v1/projects/{projectId}/status-history` | Project status history | Director, PMO Manager; members | US-010 | BRL-019 |
| API-025 | GET | `/api/v1/projects/{projectId}/members` | List current members | Director, PMO Manager; members | US-011, US-010 | – |
| API-026 | GET | `/api/v1/projects/{projectId}/member-candidates` | Users who can be added as members | Project Manager (PM-own) | US-011 | BRL-020 |
| API-027 | POST | `/api/v1/projects/{projectId}/members` | Add members | Project Manager (PM-own) | US-011 | BRL-017, BRL-020; MSG-030 |
| API-028 | DELETE | `/api/v1/projects/{projectId}/members/{userId}` | Remove member | Project Manager (PM-own) | US-011 | BRL-021, BRL-022; MSG-031, MSG-032 |
| API-029 | GET | `/api/v1/projects/{projectId}/milestones` | List milestones | Director, PMO Manager; members | US-012 | – |
| API-030 | POST | `/api/v1/projects/{projectId}/milestones` | Create milestone | Project Manager (PM-own) | US-012 | BRL-017, BRL-023, BRL-028 |
| API-031 | PATCH | `/api/v1/milestones/{milestoneId}` | Edit, achieve or reopen milestone | Project Manager (PM-own) | US-012 | BRL-017, BRL-023 |
| API-032 | GET | `/api/v1/projects/{projectId}/tasks` | List tasks of a project (board) | Director, PMO Manager; members | US-014 | BRL-027 |
| API-033 | POST | `/api/v1/projects/{projectId}/tasks` | Create task | Project Manager (PM-own) | US-013 | BRL-017, BRL-024, BRL-025, BRL-028; email US-023; MSG-035, MSG-041 |
| API-034 | GET | `/api/v1/tasks/{taskId}` | Get task | Director, PMO Manager; members | US-013, US-014, US-015 | – |
| API-035 | PATCH | `/api/v1/tasks/{taskId}` | Edit task details | Project Manager (PM-own) | US-013 | BRL-017, BRL-024, BRL-028 |
| API-036 | PUT | `/api/v1/tasks/{taskId}/status` | Change task status (WF-02) | Assignee (To Do → In Progress → In Review); Project Manager (any) | US-014 | BRL-017, BRL-026 |
| API-037 | DELETE | `/api/v1/tasks/{taskId}` | Delete task without logged hours | Project Manager (PM-own) | US-016 | BRL-017, BRL-029; MSG-038 |
| API-038 | GET | `/api/v1/tasks/{taskId}/comments` | List comments | Director, PMO Manager; members | US-015 | – |
| API-039 | POST | `/api/v1/tasks/{taskId}/comments` | Add comment | Current project members | US-015 | BRL-017, BRL-030 |
| API-040 | PATCH | `/api/v1/comments/{commentId}` | Edit own comment | Author | US-015 | BRL-030 |
| API-041 | DELETE | `/api/v1/comments/{commentId}` | Delete own comment | Author | US-015 | BRL-030 |
| API-042 | GET | `/api/v1/me/tasks` | My assigned tasks | Project Manager, Team Member | US-017 | BRL-027 |
| API-043 | GET | `/api/v1/me/timesheets/{week}` | Get my timesheet week (grid, blocks, status) | Project Manager, Team Member | US-018, US-019 | BRL-031, BRL-032, BRL-036, BRL-040 |
| API-044 | PUT | `/api/v1/me/timesheets/{week}/entries` | Save hours of my week | Project Manager, Team Member | US-018 | BRL-033, BRL-034, BRL-035, BRL-037, BRL-055, BRL-056; MSG-041, MSG-042, MSG-043, MSG-044 |
| API-045 | GET | `/api/v1/me/timesheets/{week}/loggable-tasks` | Tasks I can add as rows | Project Manager, Team Member | US-018 | BRL-035, BRL-056 |
| API-046 | POST | `/api/v1/me/timesheets/{week}/submit` | Submit my week | Project Manager, Team Member | US-019 | BRL-036, BRL-040; email US-023 |
| API-047 | POST | `/api/v1/timesheet-blocks/{blockId}/resubmit` | Resubmit a rejected project block | Owner of the block | US-019 | BRL-037, BRL-040 |
| API-048 | GET | `/api/v1/timesheet-blocks` | Blocks I approve (approvals queue) | Project Manager (members of PM-own projects); PMO Manager (PMs' own blocks) | US-020 | BRL-038, BRL-039 |
| API-049 | GET | `/api/v1/timesheet-blocks/{blockId}` | Get block detail with entries and history | Approver of the block; owner | US-020, US-019 | BRL-038, BRL-041 |
| API-050 | POST | `/api/v1/timesheet-blocks/{blockId}/approve` | Approve block | Approver of the block | US-020 | BRL-038, BRL-040, BRL-041, BRL-046; MSG-048 |
| API-051 | POST | `/api/v1/timesheet-blocks/{blockId}/reject` | Reject block with comment | Approver of the block | US-020 | BRL-037, BRL-038, BRL-041, BRL-046; email US-023 |
| API-052 | POST | `/api/v1/timesheet-blocks/bulk-approve` | Approve selected blocks | Approver of the blocks | US-020 | BRL-038, BRL-041, BRL-046 |
| API-053 | GET | `/api/v1/portfolio` | Portfolio overview with tiles (budget % in R2) | Director, PMO Manager | US-021, US-027 | BRL-042, BRL-027, BRL-049; MSG-052 |
| API-054 | GET | `/api/v1/reports/timesheet-compliance` | Timesheet compliance for a week | PMO Manager | US-022 | BRL-036, BRL-043 |
| API-055 | PATCH | `/api/v1/job-roles/{jobRoleId}` | Change hourly cost rate | Admin | US-026 | BRL-047, BRL-048; MSG-060 |
| API-056 | GET | `/api/v1/projects/{projectId}/budget` | Budget versus actual of a project | Director, PMO Manager | US-027 | BRL-048, BRL-049 |
| API-057 | GET | `/api/v1/allocations` | Allocation grid for a range of weeks | PMO Manager | US-029 | BRL-051, BRL-052 |
| API-058 | PUT | `/api/v1/allocations` | Set or clear one allocation cell | PMO Manager | US-029 | BRL-051, BRL-052; MSG-057, MSG-072 |
| API-059 | GET | `/api/v1/projects/{projectId}/allocations` | Allocations of one project | PMO Manager; Project Manager (PM-own) | US-030 | BRL-052 |
| API-060 | GET | `/api/v1/projects/{projectId}/status-reports/{week}` | Get status report of a week | Project Manager (PM-own) | US-031 | BRL-053, BRL-042, BRL-049 |
| API-061 | PUT | `/api/v1/projects/{projectId}/status-reports/{week}` | Save status report texts | Project Manager (PM-own; Active or On Hold) | US-031 | BRL-053; MSG-020 |
| API-062 | GET | `/api/v1/projects/{projectId}/status-reports/{week}/pdf` | Export status report as PDF | Project Manager (PM-own) | US-031 | BRL-053; MSG-059 |

## 4. Status Transition Endpoint (API-023)
| `action` | From → to | Role | Reason |
|----------|-----------|------|--------|
| SUBMIT | Draft → Pending Approval | PM (own) | – |
| APPROVE | Pending Approval → Active | Director | – |
| REJECT | Pending Approval → Draft | Director | Required 1–500 (BRL-016) |
| HOLD | Active → On Hold | PM (own) | Optional 0–500 (ASM-29) |
| RESUME | On Hold → Active | PM (own) | – |
| COMPLETE | Active → Completed | PM (own) | – |
| CANCEL | Draft, Pending Approval, Active, On Hold → Cancelled | Director | Required 1–500 (BRL-016) |

Any other combination returns 409 with code `BRL-015`. Each success writes TBL-06, an audit entry (BRL-046) and the emails of US-023.

## 5. Coverage
- 62 operations. Each story with a user action has at least one API. US-023, US-024, US-025 and US-028 are internal (§2).
- Every API cites at least one story (`x-stories`). This was checked by script on 2026-12-10: no unknown story IDs, no unresolved `$ref`, unique `operationId` and `x-spec-id`.

## 6. Change log
| Version | Change | Reason |
|---------|--------|--------|
| 0.2 | `Task` schema: added `commentCount` (integer) and `loggedHours` (number), read-only | Found while building the front end (Step 6): SCR-11 shows a comment count on each card (US-016) and SCR-12 shows logged hours (US-014). The contract was changed first, then the backend DTO, then the front end (golden rule 3). |
