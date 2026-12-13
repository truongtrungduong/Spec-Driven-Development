# Gap Report – Northwind PMS

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Traceability gaps after Step 6 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | traceability-matrix.md and the artifacts it lists |

## 1. BRs without stories
None. Every BR-001…BR-030 has at least one story.

## 2. Must stories with a missing link
| Story | Screen | API | Code | Automated AC tests | Owner of the fix |
|-------|--------|-----|------|--------------------|------------------|
| US-001 Sign in and sign out | SCR-01 | API-001, API-002, API-003 | yes | 2/7 | Step 7 (add tests) |
| US-002 Change password | SCR-02 | API-003, API-004 | yes | 3/4 | Step 7 (add tests) |
| US-003 View and create user accounts | SCR-03 | API-005, API-006, API-013 | yes | 3/5 | Step 7 (add tests) |
| US-004 Edit, deactivate, unlock and reset a user account | SCR-04 | API-007, API-008, API-009, API-010, API-011, API-012 | yes | 1/6 | Step 7 (add tests) |
| US-005 Manage the client list | SCR-05 | API-014, API-015, API-016, API-017, API-018 | yes | 3/6 | Step 7 (add tests) |
| US-006 Create and edit a project | SCR-07 | API-014, API-020, API-022 | yes | 3/6 | Step 7 (add tests) |
| US-007 Submit a project for approval | SCR-08 | API-023 | yes | 2/4 | Step 7 (add tests) |
| US-008 Approve or reject a project | SCR-08, SCR-13 | API-019, API-023 | yes | 3/4 | Step 7 (add tests) |
| US-009 Put on hold, resume, complete or cancel a project | SCR-08 | API-023 | yes | 1/6 | Step 7 (add tests) |
| US-010 View my projects and a project's details | SCR-06, SCR-08 | API-019, API-021, API-024, API-025 | yes | 2/5 | Step 7 (add tests) |
| US-011 Manage project members | SCR-09 | API-025, API-026, API-027, API-028 | yes | 3/5 | Step 7 (add tests) |
| US-012 Manage milestones | SCR-10 | API-029, API-030, API-031 | yes | 2/4 | Step 7 (add tests) |
| US-013 Create and edit a task | SCR-11, SCR-12 | API-033, API-034, API-035 | yes | 4/6 | Step 7 (add tests) |
| US-014 View project tasks and move their status | SCR-11, SCR-12 | API-032, API-034, API-036 | yes | 3/6 | Step 7 (add tests) |
| US-015 Comment on a task | SCR-12 | API-034, API-038, API-039, API-040, API-041 | yes | 2/4 | Step 7 (add tests) |
| US-016 Delete a task | SCR-12 | API-037 | yes | 1/3 | Step 7 (add tests) |
| US-017 My tasks across projects | SCR-12, SCR-14 | API-042 | yes | 0/5 | Step 7 (add tests) |
| US-019 Submit my weekly timesheet and follow its approval | SCR-15 | API-043, API-046, API-047, API-049 | yes | 5/6 | Step 7 (add tests) |
| US-020 Approve or reject submitted hours | SCR-16 | API-048, API-049, API-050, API-051, API-052 | yes | 4/7 | Step 7 (add tests) |
| US-021 Portfolio overview | SCR-17 | API-053 | yes | 2/5 | Step 7 (add tests) |
| US-025 Record key actions in an audit log | internal job | internal job | yes | 0/4 | Step 7 (add tests) |
| US-026 Maintain hourly cost rates per job role | SCR-19 | API-013, API-055 | yes | 0/4 | Step 7 (add tests) |
| US-027 Budget versus actual in the portfolio | SCR-08, SCR-17 | API-053, API-056 | yes | 0/4 | Step 7 (add tests) |
| US-028 80 % budget warning | internal job | internal job | yes | 0/4 | Step 7 (add tests) |

## 3. Screens or APIs without a story (scope creep)
- Screens without a story: none
- APIs without `x-stories`: none

## 4. References to undefined IDs (broken links)
Scanned: every .md, .yaml, .sql, .html, .ts, .tsx, .js and .prisma file outside `.claude/`, `node_modules/` and `dist/`. Templates, process docs and READMEs are skipped, because their IDs are examples.
None found.

## 5. Acceptance criteria without an automated test (96 of 153)
Each one has a test case in `test-cases/` with result "Not run" and a proposed automated test name.
| Story | Untested ACs |
|-------|--------------|
| US-001 | AC-3 Lock after 5 failures; AC-4 Inactive account; AC-5 Session timeout; AC-6 Forced password change; AC-7 Sign out |
| US-002 | AC-3 Confirmation mismatch |
| US-003 | AC-3 Mandatory fields; AC-4 Filter |
| US-004 | AC-1 Edit; AC-2 Deactivate; AC-3 Unlock; AC-4 Reset password; AC-5 Validation |
| US-005 | AC-3 Deactivate; AC-5 Validation; AC-6 Permission |
| US-006 | AC-2 Code sequence restarts each year; AC-4 Budget required for every type; AC-5 Edit allowed only in editable statuses |
| US-007 | AC-3 Resubmit after rejection; AC-4 Permission |
| US-008 | AC-2 Reject with reason |
| US-009 | AC-1 Hold and resume; AC-2 Complete; AC-3 Cancel needs a reason; AC-4 Completed cannot be cancelled; AC-5 Permission |
| US-010 | AC-1 Happy path; AC-2 Default filter hides finished projects; AC-5 Removed member loses access |
| US-011 | AC-2 Remove keeps hours; AC-5 Permission |
| US-012 | AC-3 Validation; AC-4 Permission |
| US-013 | AC-3 Title length; AC-6 Permission |
| US-014 | AC-2 PM reviews; AC-5 Overdue; AC-6 PM can set any status |
| US-015 | AC-2 Edit own; AC-4 Validation |
| US-016 | AC-1 Happy path; AC-3 Permission |
| US-017 | AC-1 Happy path; AC-2 Overdue marking; AC-3 Filters; AC-4 Removed membership; AC-5 Permission |
| US-019 | AC-6 No change after submit |
| US-020 | AC-4 Only own project; AC-6 Overdue tag; AC-7 Permission |
| US-021 | AC-2 Progress and overdue; AC-3 No tasks; AC-4 Filters |
| US-022 | AC-2 Zero-hour week counts; AC-3 Late is kept after resubmission; AC-4 Scope; AC-5 Permission |
| US-023 | AC-1 Project submitted; AC-2 Rejection carries the reason; AC-3 PM's own hours go to the PMO Manager; AC-4 Assignment only when the assignee changes; AC-5 Email failure does not block the action |
| US-024 | AC-1 Friday reminder; AC-2 Monday reminder; AC-3 No reminder after submission; AC-4 Roles that do not log time |
| US-025 | AC-1 Sign-in events; AC-2 Project status change; AC-3 Timesheet decisions; AC-4 Immutable |
| US-026 | AC-1 Happy path; AC-2 Validation; AC-3 Past costs keep the old rate; AC-4 Permission |
| US-027 | AC-1 Happy path; AC-2 Only approved hours count; AC-3 Warning style; AC-4 Permission |
| US-028 | AC-1 Threshold on hours; AC-2 Threshold on cost; AC-3 Only once; AC-4 Recipients |
| US-029 | AC-1 Happy path; AC-2 Over-allocation warning; AC-3 Validation; AC-4 Permission |
| US-030 | AC-1 Happy path; AC-2 Other projects hidden; AC-3 Read only; AC-4 Permission |
| US-031 | AC-1 Happy path; AC-2 System data is current; AC-3 Text length; AC-4 Permission |

## 6. NFRs without a passing verification
| NFR | Requirement | Method | Status |
|-----|-------------|--------|--------|
| NFR-001 | Pages and API calls respond quickly | Load test (for example k6) on the production-like server | Not run |
| NFR-002 | Concurrent users | Load test with 40 virtual users | Not run |
| NFR-003 | Logging a normal week is fast | Timed usability test with 3 Team Members | Not run |
| NFR-004 | Available in business hours | Uptime monitoring report | Not run |
| NFR-005 | Limited data loss | Backup job log; restore test | Not run |
| NFR-006 | Fast restore | Restore drill, timed, once before go-live | Not run |
| NFR-007 | Data kept for 5 years | Design review; database check | Not run |
| NFR-008 | Encrypted transport | Configuration check; SSL scan | Not run |
| NFR-011 | Key actions audited | Automated tests per event; review of API for update/delete endpoints | Partial |
| NFR-012 | Supported browsers | Manual test on both browsers | Partial |
| NFR-013 | Supported screen widths | Manual test at 1366×768 and 1920×1080 | Not run |
| NFR-014 | Accessible main screens | Automated scan (for example axe) with 0 serious/critical issues + manual check | Not run |
| NFR-015 | Full keyboard use | Manual keyboard-only test | Not run |
| NFR-017 | Email through the company relay | Integration test; mail log | Not run |
| NFR-018 | Data volume | Load test with generated data | Not run |
| NFR-019 | Own server | Deployment review | Not run |
| NFR-021 | One time zone | Tests around Monday 12:00 and midnight | Partial |
| NFR-022 | Role-based access enforced on the server | Automated permission tests (one per story's permission AC) | Partial |
| NFR-023 | Simple to learn | Usability test with 3 new users | Not run |

## 7. IDs defined but never referenced outside their own catalogue
None.

## 8. Deviations recorded during Step 6
| Item | Where recorded |
|------|----------------|
| `Task.commentCount`, `Task.loggedHours` added to the contract before coding | 04-system-design/backend/api-design.md §6 |
| DS DataTable selection has no callback; Checkbox column used on SCR-16 | 03-ui-prototype/screen-inventory.md §5 |
| Job role filters on SCR-18 and SCR-20 filter in the browser (API-013 is Admin-only) | 04-system-design/frontend/frontend-design.md §11 |
| Project actions open dialogs on the current tab instead of moving to SCR-08 | 04-system-design/frontend/frontend-design.md §11 |
| OQ-15…OQ-17 are in the BRD, not in 00-input/open-questions-log.md (read-only folder) | 01-requirements/01-brd/BRD.md |
