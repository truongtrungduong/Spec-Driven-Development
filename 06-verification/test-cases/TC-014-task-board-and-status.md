# Test cases – US-014 View project tasks and move their status

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Acceptance test cases for US-014 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | 01-requirements/02-product-backlog/user-stories/US-014-task-board-and-status.md §4, 05-source-code/backend/test/api.e2e-spec.ts, 05-source-code/frontend/test/ui.spec.tsx |

One test case per Gherkin acceptance criterion. Steps and expected results are copied from the scenario, so the story stays the single source.
**Result** is the result of the automated test run on 2026-12-10; "Not run" means the case still needs a manual or new automated run.
Screens: SCR-11, SCR-12 · APIs: API-032, API-034, API-036 · Rules: BRL-008, BRL-017, BRL-026, BRL-027

| TC ID | Covers | Preconditions (Given) | Steps (When) | Scenario | Expected result (Then) | Type | Automated test name | Result |
|-------|--------|-----------------------|--------------|----------|------------------------|------|---------------------|--------|
| TC-069 | US-014/AC-1 | task "Checkout page" is To Do and assigned to me | I choose "Start work"; I choose "Send to review" | Assignee starts and finishes work | the system shows "Task moved to In Progress."; the task is In Review | API | `US-014/AC-1 + AC-3 the assignee moves forward but cannot mark Done` | Pass |
| TC-070 | US-014/AC-2 | task "Checkout page" is In Review and I am the PM | I choose "Send back" | PM sends a task back | the task is In Progress | E2E (manual) | Proposed: `US-014/AC-2 pm reviews` | Not run |
| TC-071 | US-014/AC-3 | task "Checkout page" is In Review and assigned to me, a Team Member | – | Assignee tries to mark done | "Mark done" is not shown; a request to set Done is refused with "You do not have permission to do this." | API | `US-014/AC-1 + AC-3 the assignee moves forward but cannot mark Done` | Pass |
| TC-072 | US-014/AC-4 | task "Checkout page" is assigned to Priya Nair | another Team Member tries to move it | Non-assignee member | the move is refused with "You do not have permission to do this." | API | `US-014/AC-4 another member cannot move the task` | Pass |
| TC-073 | US-014/AC-5 | today is 2027-03-22 and task "Checkout page" is due 2027-03-19 with status In Progress | – | Overdue tag | its card shows the tag "Overdue"; a task due 2027-03-19 with status Done shows no tag | E2E (manual) | Proposed: `US-014/AC-5 overdue` | Not run |
| TC-074 | US-014/AC-6 | a task is Done and I am the PM | I set its status to To Do | PM sets any status | the task is To Do | E2E (manual) | Proposed: `US-014/AC-6 pm can set any status` | Not run |
