# Test cases – US-011 Manage project members

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Acceptance test cases for US-011 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | 01-requirements/02-product-backlog/user-stories/US-011-manage-project-members.md §4, 05-source-code/backend/test/api.e2e-spec.ts, 05-source-code/frontend/test/ui.spec.tsx |

One test case per Gherkin acceptance criterion. Steps and expected results are copied from the scenario, so the story stays the single source.
**Result** is the result of the automated test run on 2026-12-10; "Not run" means the case still needs a manual or new automated run.
Screens: SCR-09 · APIs: API-025, API-026, API-027, API-028 · Rules: BRL-017, BRL-020, BRL-021, BRL-022

| TC ID | Covers | Preconditions (Given) | Steps (When) | Scenario | Expected result (Then) | Type | Automated test name | Result |
|-------|--------|-----------------------|--------------|----------|------------------------|------|---------------------|--------|
| TC-054 | US-011/AC-1 | I am the PM of NW-2027-001 and Priya Nair is an Active Team Member | I add Priya Nair | PM adds a developer | the system shows "Priya Nair added to the project."; she can see the project and log time on it once it is Active | API | `US-011/AC-1 + AC-4 PM adds an eligible member; a Director is not eligible` | Pass |
| TC-055 | US-011/AC-2 | Priya Nair logged 16 hours on NW-2027-001 | I remove her and confirm | Remove a member who logged hours | she is no longer a member; her 16 hours remain on the project; she cannot log new time on it | E2E (manual) | Proposed: `US-011/AC-2 remove keeps hours` | Not run |
| TC-056 | US-011/AC-3 | Signed in with the role named in the story | I try to remove myself, the PM | Remove the PM | the system shows "The project manager cannot be removed from the project." | API | `US-011/AC-3 the PM cannot be removed (MSG-032)` | Pass |
| TC-057 | US-011/AC-4 | Signed in with the role named in the story | I open "Add member" | Director and inactive users are not offered | the Director, the PMO Manager, the Admin and Inactive users are not in the list | API | `US-011/AC-1 + AC-4 PM adds an eligible member; a Director is not eligible` | Pass |
| TC-058 | US-011/AC-5 | I am a Team Member of NW-2027-001 | – | Team Member cannot add members | "Add member" is not shown | API (manual) | Proposed: `US-011/AC-5 permission` | Not run |
