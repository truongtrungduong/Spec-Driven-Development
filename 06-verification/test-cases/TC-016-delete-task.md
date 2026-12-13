# Test cases – US-016 Delete a task

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Acceptance test cases for US-016 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | 01-requirements/02-product-backlog/user-stories/US-016-delete-task.md §4, 05-source-code/backend/test/api.e2e-spec.ts, 05-source-code/frontend/test/ui.spec.tsx |

One test case per Gherkin acceptance criterion. Steps and expected results are copied from the scenario, so the story stays the single source.
**Result** is the result of the automated test run on 2026-12-10; "Not run" means the case still needs a manual or new automated run.
Screens: SCR-12 · APIs: API-037 · Rules: BRL-029

| TC ID | Covers | Preconditions (Given) | Steps (When) | Scenario | Expected result (Then) | Type | Automated test name | Result |
|-------|--------|-----------------------|--------------|----------|------------------------|------|---------------------|--------|
| TC-079 | US-016/AC-1 | task "Duplicate task" has no logged hours and I am the PM | I choose "Delete task" and confirm "Delete task Duplicate task? This cannot be undone." | Delete a task without hours | the task no longer appears on the board | E2E (manual) | Proposed: `US-016/AC-1 happy path` | Not run |
| TC-080 | US-016/AC-2 | task "Checkout page" has 6.5 logged hours | a delete request is sent for it | Delete refused when hours exist | the system shows "This task has logged hours and cannot be deleted." | API | `US-016/AC-2 a task with hours cannot be deleted (MSG-038)` | Pass |
| TC-081 | US-016/AC-3 | I am a Team Member of the project | – | Team Member cannot delete | "Delete task" is not shown | API (manual) | Proposed: `US-016/AC-3 permission` | Not run |
