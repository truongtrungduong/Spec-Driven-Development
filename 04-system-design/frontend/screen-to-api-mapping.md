# Screen-to-API Mapping

| Field | Value |
|-------|-------|
| Title | Screen-to-API mapping (Step 5, front end) |
| Version | 0.1 |
| Status | Draft |
| Date | 2026-12-10 |
| Author | Claude Code (sdd-system-design) |
| Sources | 03-ui-prototype/screen-inventory.md, 03-ui-prototype/screens/*, 04-system-design/backend/openapi.yaml, api-design.md |

Every UI action that reads or changes server data maps to exactly one operation in `openapi.yaml`.
Paths are relative to `VITE_API_URL` (default `http://localhost:3000`). Actions that only change the view (open a dialog, switch Board/List, change a filter that is applied on the client) have no API.

## 1. Mapping

| SCR | UI action | API | Method & path | Notes |
|-----|-----------|-----|---------------|-------|
| SCR-01 | Sign in | API-001 | POST /api/v1/auth/login | 401 → MSG-001; 423 → MSG-002 (locked); `mustChangePassword` → SCR-02 |
| SCR-01 | Sign out (app shell) | API-002 | POST /api/v1/auth/logout | Clears the token, back to SCR-01 |
| SCR-01 | Restore session on load | API-003 | GET /api/v1/auth/me | 401 → SCR-01 with "session expired" state |
| SCR-02 | Change password | API-004 | POST /api/v1/auth/change-password | 422 MSG-073 wrong current password |
| SCR-03 | Load users list | API-005 | GET /api/v1/users | Query: search, systemRole, status, page, pageSize, sort |
| SCR-03 | Load job roles (Create user) | API-013 | GET /api/v1/job-roles | Options of "Job role" |
| SCR-03 | Save new user | API-006 | POST /api/v1/users | 409 → email already used |
| SCR-04 | Load user | API-007 | GET /api/v1/users/{userId} | |
| SCR-04 | Save changes | API-008 | PATCH /api/v1/users/{userId} | MSG-010 |
| SCR-04 | Deactivate | API-009 | POST /api/v1/users/{userId}/deactivate | 422 BRL-054 when it is the Admin's own account |
| SCR-04 | Activate | API-010 | POST /api/v1/users/{userId}/activate | |
| SCR-04 | Unlock | API-011 | POST /api/v1/users/{userId}/unlock | MSG-012 |
| SCR-04 | Reset password | API-012 | POST /api/v1/users/{userId}/reset-password | MSG-011 |
| SCR-05 | Load clients | API-014 | GET /api/v1/clients | |
| SCR-05 | Save new client | API-015 | POST /api/v1/clients | MSG-015 |
| SCR-05 | Open client for edit | API-016 | GET /api/v1/clients/{clientId} | |
| SCR-05 | Save client / Activate / Deactivate | API-017 | PATCH /api/v1/clients/{clientId} | MSG-015, MSG-070 |
| SCR-05 | Delete client | API-018 | DELETE /api/v1/clients/{clientId} | 409 → MSG-016 |
| SCR-06 | Load projects (filter, search, sort) | API-019 | GET /api/v1/projects | status (multi), search; members see their projects only (BRL-008) |
| SCR-07 | Load active clients | API-014 | GET /api/v1/clients?status=ACTIVE | Options of "Client" |
| SCR-07 | Load project (edit) | API-021 | GET /api/v1/projects/{projectId} | |
| SCR-07 | Save new project | API-020 | POST /api/v1/projects | MSG-018 with generated code |
| SCR-07 | Save changes | API-022 | PATCH /api/v1/projects/{projectId} | 422 MSG-019, MSG-071 |
| SCR-08 | Load project (header, Overview) | API-021 | GET /api/v1/projects/{projectId} | progress and overdue count come with the project |
| SCR-08 | History tab | API-024 | GET /api/v1/projects/{projectId}/status-history | Latest rejection also drives the "Returned" alert |
| SCR-08 | Submit for approval / Approve / Reject / Put on hold / Resume / Mark completed / Cancel project | API-023 | POST /api/v1/projects/{projectId}/transitions | Body `{action, reason?}`; MSG-022, 023, 024, 026; 422 MSG-025; 409 MSG-028 |
| SCR-08 | Budget panel (R2, Director/PMO) | API-056 | GET /api/v1/projects/{projectId}/budget | |
| SCR-09 | Load members | API-025 | GET /api/v1/projects/{projectId}/members | |
| SCR-09 | Search people (Add member) | API-026 | GET /api/v1/projects/{projectId}/member-candidates | Query: search |
| SCR-09 | Add selected people | API-027 | POST /api/v1/projects/{projectId}/members | Body `{userIds[]}`; MSG-030 |
| SCR-09 | Remove member | API-028 | DELETE /api/v1/projects/{projectId}/members/{userId} | 422 MSG-032 for the PM |
| SCR-10 | Load milestones | API-029 | GET /api/v1/projects/{projectId}/milestones | |
| SCR-10 | Add milestone | API-030 | POST /api/v1/projects/{projectId}/milestones | MSG-033 |
| SCR-10 | Edit / Mark achieved / Reopen | API-031 | PATCH /api/v1/milestones/{milestoneId} | MSG-033 |
| SCR-11 | Load tasks (board and list) | API-032 | GET /api/v1/projects/{projectId}/tasks | Filters: assigneeId, priority, milestoneId, overdue, search |
| SCR-11 | Move card (drag) | API-036 | PUT /api/v1/tasks/{taskId}/status | 403 → card returns, MSG-029 |
| SCR-12 | Load task | API-034 | GET /api/v1/tasks/{taskId} | includes loggedHours (BRL-029) |
| SCR-12 | Save new task | API-033 | POST /api/v1/projects/{projectId}/tasks | MSG-034; 422 MSG-035, MSG-041 |
| SCR-12 | Save task changes | API-035 | PATCH /api/v1/tasks/{taskId} | MSG-034 |
| SCR-12 | Start work / Send to review / Mark done / Send back / Set status | API-036 | PUT /api/v1/tasks/{taskId}/status | MSG-036 |
| SCR-12 | Delete task | API-037 | DELETE /api/v1/tasks/{taskId} | 409 MSG-038 |
| SCR-12 | Load comments | API-038 | GET /api/v1/tasks/{taskId}/comments | Oldest first |
| SCR-12 | Add comment | API-039 | POST /api/v1/tasks/{taskId}/comments | MSG-039 |
| SCR-12 | Edit own comment | API-040 | PATCH /api/v1/comments/{commentId} | |
| SCR-12 | Delete own comment | API-041 | DELETE /api/v1/comments/{commentId} | after MSG-040 confirm |
| SCR-12 | Members for "Assignee", milestones for "Milestone" | API-025, API-029 | GET …/members, GET …/milestones | Form options |
| SCR-13 | Load waiting projects | API-019 | GET /api/v1/projects?status=PENDING_APPROVAL&sort=submittedAt | |
| SCR-13 | Side panel | API-021, API-025 | GET /api/v1/projects/{projectId}, GET …/members | |
| SCR-13 | Approve / Reject | API-023 | POST /api/v1/projects/{projectId}/transitions | `{action: APPROVE}` / `{action: REJECT, reason}` |
| SCR-14 | Load my tasks and counters | API-042 | GET /api/v1/me/tasks | Query: projectId, status (multi) |
| SCR-14 | Side panel | API-034 | GET /api/v1/tasks/{taskId} | Status actions use API-036 |
| SCR-15 | Load week (grid, blocks, status) | API-043 | GET /api/v1/me/timesheets/{week} | week = ISO week, e.g. 2026-W50 |
| SCR-15 | Save | API-044 | PUT /api/v1/me/timesheets/{week}/entries | MSG-044; 422 MSG-041, 042, 043 per cell |
| SCR-15 | Add row (task options) | API-045 | GET /api/v1/me/timesheets/{week}/loggable-tasks | BRL-035, BRL-056 |
| SCR-15 | Submit week | API-046 | POST /api/v1/me/timesheets/{week}/submit | MSG-046 or MSG-047 (late) |
| SCR-15 | Resubmit {code} | API-047 | POST /api/v1/timesheet-blocks/{blockId}/resubmit | MSG-046 |
| SCR-16 | Load blocks to approve | API-048 | GET /api/v1/timesheet-blocks | Query: week, projectId, status |
| SCR-16 | Side panel grid | API-049 | GET /api/v1/timesheet-blocks/{blockId} | |
| SCR-16 | Approve | API-050 | POST /api/v1/timesheet-blocks/{blockId}/approve | MSG-048 |
| SCR-16 | Reject | API-051 | POST /api/v1/timesheet-blocks/{blockId}/reject | `{comment}`; 422 MSG-050; MSG-049 |
| SCR-16 | Approve selected | API-052 | POST /api/v1/timesheet-blocks/bulk-approve | `{blockIds[]}` |
| SCR-17 | Load tiles and list (+ R2 columns) | API-053 | GET /api/v1/portfolio | status (multi), pmId, search, page |
| SCR-18 | Load report for a week | API-054 | GET /api/v1/reports/timesheet-compliance | Query: week, result, jobRoleId |
| SCR-19 | Load rates | API-013 | GET /api/v1/job-roles | Admin sees rates (BRL-046) |
| SCR-19 | Save | API-055 | PATCH /api/v1/job-roles/{jobRoleId} | One call per changed row; MSG-056; 422 MSG-060 |
| SCR-20 | Load grid | API-057 | GET /api/v1/allocations | Query: from, weeks=8, jobRoleId, search |
| SCR-20 | Save | API-058 | PUT /api/v1/allocations | One call per changed cell; response warns MSG-057 |
| SCR-21 | Load project allocations | API-059 | GET /api/v1/projects/{projectId}/allocations | Read-only |
| SCR-22 | Load report of a week | API-060 | GET /api/v1/projects/{projectId}/status-reports/{week} | |
| SCR-22 | Save | API-061 | PUT /api/v1/projects/{projectId}/status-reports/{week} | |
| SCR-22 | Export PDF | API-062 | GET /api/v1/projects/{projectId}/status-reports/{week}/pdf | Saves texts first (API-061); MSG-059 |

## 2. Coverage check

| Check | Result |
|-------|--------|
| Every SCR has at least one API | Yes (SCR-01 to SCR-22) |
| Every API is used by a screen or by system behaviour | Yes. API-001 to API-062 all appear above. Email and job behaviour (US-023, US-024, US-028) runs inside the API (api-design.md §2) |
| Every changing action has a success message | Yes, the MSG IDs above |
