# Test cases – US-009 Put on hold, resume, complete or cancel a project

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Acceptance test cases for US-009 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | 01-requirements/02-product-backlog/user-stories/US-009-change-project-status.md §4, 05-source-code/backend/test/api.e2e-spec.ts, 05-source-code/frontend/test/ui.spec.tsx |

One test case per Gherkin acceptance criterion. Steps and expected results are copied from the scenario, so the story stays the single source.
**Result** is the result of the automated test run on 2026-12-10; "Not run" means the case still needs a manual or new automated run.
Screens: SCR-08 · APIs: API-023 · Rules: BRL-015, BRL-016, BRL-017, BRL-018, BRL-019, BRL-035, BRL-046

| TC ID | Covers | Preconditions (Given) | Steps (When) | Scenario | Expected result (Then) | Type | Automated test name | Result |
|-------|--------|-----------------------|--------------|----------|------------------------|------|---------------------|--------|
| TC-043 | US-009/AC-1, BRL-035 | NW-2027-001 is Active and I am its PM | I press "Put on hold" and confirm; I press "Resume" | PM puts a project on hold and resumes it | the system shows "Project NW-2027-001 is now On Hold."; members cannot log time on it (BRL-035); its status is Active | E2E (manual) | Proposed: `US-009/AC-1 hold and resume` | Not run |
| TC-044 | US-009/AC-2 | NW-2027-001 is Active | I press "Mark completed" and confirm | PM completes a project | its status is Completed and the project is read-only | E2E (manual) | Proposed: `US-009/AC-2 complete` | Not run |
| TC-045 | US-009/AC-3 | I am the Director and NW-2027-002 is On Hold | I press "Cancel project" and confirm with an empty reason | Director cancels without reason | the system shows "Enter a reason." | E2E (manual) | Proposed: `US-009/AC-3 cancel needs a reason` | Not run |
| TC-046 | US-009/AC-4 | NW-2027-001 is Completed | I open it as Director | No actions on a completed project | "Cancel project" is not shown | E2E (manual) | Proposed: `US-009/AC-4 completed cannot be cancelled` | Not run |
| TC-047 | US-009/AC-5 | I am the PM of NW-2027-002 | – | PM cannot cancel | "Cancel project" is not shown; a cancel request is refused with "You do not have permission to do this." | API (manual) | Proposed: `US-009/AC-5 permission` | Not run |
| TC-048 | US-009/AC-6 | Signed in with the role named in the story | any status change is made | Status changes are recorded | the project history shows the old status, new status, user, date-time and reason | API | `US-009/AC-6 + US-010/AC-3 history records every change` | Pass |
