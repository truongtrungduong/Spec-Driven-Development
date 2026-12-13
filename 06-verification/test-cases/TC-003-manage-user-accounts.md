# Test cases – US-003 View and create user accounts

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Acceptance test cases for US-003 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | 01-requirements/02-product-backlog/user-stories/US-003-manage-user-accounts.md §4, 05-source-code/backend/test/api.e2e-spec.ts, 05-source-code/frontend/test/ui.spec.tsx |

One test case per Gherkin acceptance criterion. Steps and expected results are copied from the scenario, so the story stays the single source.
**Result** is the result of the automated test run on 2026-12-10; "Not run" means the case still needs a manual or new automated run.
Screens: SCR-03 · APIs: API-005, API-006, API-013 · Rules: BRL-001, BRL-002, BRL-004, BRL-007

| TC ID | Covers | Preconditions (Given) | Steps (When) | Scenario | Expected result (Then) | Type | Automated test name | Result |
|-------|--------|-----------------------|--------------|----------|------------------------|------|---------------------|--------|
| TC-012 | US-003/AC-1 | I am signed in as Admin | I create a user "Lan Tran", "lan.tran@northwind.example", job role Designer, system role Team Member, temporary password "Welcome2027a" | Admin creates a Team Member | the system shows "User Lan Tran saved."; the list shows Lan Tran as Active; at her first sign-in she must change her password | API | `US-003/AC-1 + AC-2 Admin prepares the test member; a duplicate email → MSG-009` | Pass |
| TC-013 | US-003/AC-2 | a user with email "priya.nair@northwind.example" exists | I create another user with "PRIYA.NAIR@northwind.example" | Email already used | the system shows "This email is already used by another account." | API | `US-003/AC-1 + AC-2 Admin prepares the test member; a duplicate email → MSG-009` | Pass |
| TC-014 | US-003/AC-3 | Signed in with the role named in the story | I save the form without a job role | Missing job role | the Job role field shows "This field is required." | E2E (manual) | Proposed: `US-003/AC-3 mandatory fields` | Not run |
| TC-015 | US-003/AC-4 | 3 Inactive users exist | I choose Status "Inactive" | Filter by status | exactly those 3 users are listed | E2E (manual) | Proposed: `US-003/AC-4 filter` | Not run |
| TC-016 | US-003/AC-5 | I am signed in as Project Manager | I open the users page address directly | Project Manager cannot manage users | the system shows "You do not have permission to do this." | API | `US-003/AC-5 non-Admin cannot list users (MSG-029)` | Pass |
