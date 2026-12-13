# Test cases – US-002 Change password

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Acceptance test cases for US-002 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | 01-requirements/02-product-backlog/user-stories/US-002-change-password.md §4, 05-source-code/backend/test/api.e2e-spec.ts, 05-source-code/frontend/test/ui.spec.tsx |

One test case per Gherkin acceptance criterion. Steps and expected results are copied from the scenario, so the story stays the single source.
**Result** is the result of the automated test run on 2026-12-10; "Not run" means the case still needs a manual or new automated run.
Screens: SCR-02 · APIs: API-003, API-004 · Rules: BRL-004, BRL-007

| TC ID | Covers | Preconditions (Given) | Steps (When) | Scenario | Expected result (Then) | Type | Automated test name | Result |
|-------|--------|-----------------------|--------------|----------|------------------------|------|---------------------|--------|
| TC-008 | US-002/AC-1 | a signed-in user | she enters her current password, a new password "Northwind2027" twice and presses "Save" | User changes own password | the system shows "Your password has been changed."; she can sign in with "Northwind2027" | API | `US-002/AC-4 a forced change blocks other actions; US-002/AC-1 change succeeds` | Pass |
| TC-009 | US-002/AC-2 | Signed in with the role named in the story | the user enters the new password "short1" | New password breaks the policy | the system shows "Password must have at least 10 characters, including at least one letter and one digit." | UI | `US-002/AC-2 password needs 10 characters with a letter and a digit (BRL-004)` | Pass |
| TC-010 | US-002/AC-3 | Signed in with the role named in the story | the new password and the confirmation differ | Confirmation differs | the system shows "The new password and the confirmation do not match." | E2E (manual) | Proposed: `US-002/AC-3 confirmation mismatch` | Not run |
| TC-011 | US-002/AC-4 | the Admin reset the user's password and the user signed in with it | the user tries to open "My tasks" | Forced change after reset blocks other pages | the change-password page stays open with "You must change your password before you continue." | API | `US-002/AC-4 a forced change blocks other actions; US-002/AC-1 change succeeds` | Pass |
