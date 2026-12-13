# Test cases – US-001 Sign in and sign out

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Acceptance test cases for US-001 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | 01-requirements/02-product-backlog/user-stories/US-001-sign-in-and-sign-out.md §4, 05-source-code/backend/test/api.e2e-spec.ts, 05-source-code/frontend/test/ui.spec.tsx |

One test case per Gherkin acceptance criterion. Steps and expected results are copied from the scenario, so the story stays the single source.
**Result** is the result of the automated test run on 2026-12-10; "Not run" means the case still needs a manual or new automated run.
Screens: SCR-01 · APIs: API-001, API-002, API-003 · Rules: BRL-003, BRL-005, BRL-006, BRL-007, BRL-046

| TC ID | Covers | Preconditions (Given) | Steps (When) | Scenario | Expected result (Then) | Type | Automated test name | Result |
|-------|--------|-----------------------|--------------|----------|------------------------|------|---------------------|--------|
| TC-001 | US-001/AC-1 | an Active account "priya.nair@northwind.example" with role Team Member and a valid password | she enters her email and password and presses "Sign in" | Team Member signs in | the "My tasks" page opens; a "sign-in" entry with her name and the time is written to the audit log | API | `US-001/AC-1 signs in and returns the current user` | Pass |
| TC-002 | US-001/AC-2 | an Active account with 0 failed attempts | the user signs in with a wrong password | Wrong password | the system shows "Email or password is incorrect."; a "failed sign-in" entry is written to the audit log | API + UI | `US-001/AC-2 wrong password → MSG-001`<br>`US-001/AC-2 wrong password shows the API message (MSG-001)` | Pass |
| TC-003 | US-001/AC-3 | an account with 4 failed attempts in a row | the user signs in with a wrong password again | Account locked after 5 failed attempts in a row | the system shows "Your account is locked for 15 minutes after 5 failed sign-in attempts. Try again later or contact the Admin."; a correct password is refused until 15 minutes have passed | E2E (manual) | Proposed: `US-001/AC-3 lock after 5 failures` | Not run |
| TC-004 | US-001/AC-4 | the account of "former.staff@northwind.example" is Inactive | that user signs in with the correct password | Inactive user cannot sign in | the system shows "Your account is inactive. Contact the Admin." | E2E (manual) | Proposed: `US-001/AC-4 inactive account` | Not run |
| TC-005 | US-001/AC-5 | a signed-in user who has done nothing for 30 minutes | the user tries any action | Session ends after 30 minutes without activity | the sign-in page opens with "Your session ended after 30 minutes without activity. Please sign in again." | E2E (manual) | Proposed: `US-001/AC-5 session timeout` | Not run |
| TC-006 | US-001/AC-6 | the Admin reset the user's password | the user signs in with the temporary password | Password was reset by the Admin | the change-password page opens with "You must change your password before you continue." (US-002) | E2E (manual) | Proposed: `US-001/AC-6 forced password change` | Not run |
| TC-007 | US-001/AC-7 | a signed-in user | the user chooses "Sign out" in the user menu | Sign out | the sign-in page opens and the previous page cannot be reached without signing in again | E2E (manual) | Proposed: `US-001/AC-7 sign out` | Not run |
