# Test cases – US-012 Manage milestones

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Acceptance test cases for US-012 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | 01-requirements/02-product-backlog/user-stories/US-012-manage-milestones.md §4, 05-source-code/backend/test/api.e2e-spec.ts, 05-source-code/frontend/test/ui.spec.tsx |

One test case per Gherkin acceptance criterion. Steps and expected results are copied from the scenario, so the story stays the single source.
**Result** is the result of the automated test run on 2026-12-10; "Not run" means the case still needs a manual or new automated run.
Screens: SCR-10 · APIs: API-029, API-030, API-031 · Rules: BRL-017, BRL-023, BRL-028

| TC ID | Covers | Preconditions (Given) | Steps (When) | Scenario | Expected result (Then) | Type | Automated test name | Result |
|-------|--------|-----------------------|--------------|----------|------------------------|------|---------------------|--------|
| TC-059 | US-012/AC-1 | Signed in with the role named in the story | I add milestone "Design sign-off" due 2027-02-12 | PM adds a milestone | the system shows "Milestone Design sign-off saved."; it is listed with status Open | API | `US-012/AC-1 + AC-2 add a milestone, achieve and reopen it` | Pass |
| TC-060 | US-012/AC-2 | milestone "Design sign-off" is Open | I choose "Mark achieved"; I choose "Reopen" | Mark achieved, then reopen | its status is Achieved; its status is Open | API | `US-012/AC-1 + AC-2 add a milestone, achieve and reopen it` | Pass |
| TC-061 | US-012/AC-3 | Signed in with the role named in the story | I save a milestone without a due date | Missing due date | the Due date field shows "This field is required." | E2E (manual) | Proposed: `US-012/AC-3 validation` | Not run |
| TC-062 | US-012/AC-4 | I am a Team Member of the project | – | Team Member sees milestones read-only | I see the milestones but no "Add milestone", "Edit", "Mark achieved" or "Reopen" | API (manual) | Proposed: `US-012/AC-4 permission` | Not run |
