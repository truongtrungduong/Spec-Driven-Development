# Test cases – US-013 Create and edit a task

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Acceptance test cases for US-013 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | 01-requirements/02-product-backlog/user-stories/US-013-create-and-edit-task.md §4, 05-source-code/backend/test/api.e2e-spec.ts, 05-source-code/frontend/test/ui.spec.tsx |

One test case per Gherkin acceptance criterion. Steps and expected results are copied from the scenario, so the story stays the single source.
**Result** is the result of the automated test run on 2026-12-10; "Not run" means the case still needs a manual or new automated run.
Screens: SCR-11, SCR-12 · APIs: API-033, API-034, API-035 · Rules: BRL-017, BRL-024, BRL-025, BRL-026, BRL-028

| TC ID | Covers | Preconditions (Given) | Steps (When) | Scenario | Expected result (Then) | Type | Automated test name | Result |
|-------|--------|-----------------------|--------------|----------|------------------------|------|---------------------|--------|
| TC-063 | US-013/AC-1 | I am the PM of active project NW-2027-001 and Priya Nair is a member | I create task "Checkout page" assigned to Priya Nair, priority High, estimate 16, due 2027-03-19, milestone "UAT complete" | PM creates an assigned task | the system shows "Task saved."; the task has status To Do; Priya Nair receives "[PMS] Task assigned to you: Checkout page" | API | `US-013/AC-1 + AC-2 PM creates a task (default priority Medium, status To Do)` | Pass |
| TC-064 | US-013/AC-2 | Signed in with the role named in the story | I open "Add task" | Priority defaults to Medium | Priority shows Medium | API | `US-013/AC-1 + AC-2 PM creates a task (default priority Medium, status To Do)` | Pass |
| TC-065 | US-013/AC-3 | Signed in with the role named in the story | I enter a title of 151 characters | Title too long | the system shows "This field can have at most 150 characters." | E2E (manual) | Proposed: `US-013/AC-3 title length` | Not run |
| TC-066 | US-013/AC-4 | Signed in with the role named in the story | I enter estimate 2.3 | Estimate not in quarter hours | the system shows "Hours must be in steps of 0.25 (for example 0.25, 0.5, 1.75)." | API | `US-013/AC-4 estimate in steps of 0.25 (MSG-041)` | Pass |
| TC-067 | US-013/AC-5 | "Lan Tran" is not a member of NW-2027-001 | a request assigns the task to Lan Tran | Non-member assignee refused by the server | the system shows "The assignee must be a member of this project." | API | `US-013/AC-5 the assignee must be a member (MSG-035)` | Pass |
| TC-068 | US-013/AC-6 | I am the assignee, a Team Member | I open the task | Team Member cannot edit task details | I see its details as read-only and no "Edit" action | API (manual) | Proposed: `US-013/AC-6 permission` | Not run |
