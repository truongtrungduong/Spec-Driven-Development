# Test cases – US-004 Edit, deactivate, unlock and reset a user account

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Acceptance test cases for US-004 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | 01-requirements/02-product-backlog/user-stories/US-004-maintain-user-account.md §4, 05-source-code/backend/test/api.e2e-spec.ts, 05-source-code/frontend/test/ui.spec.tsx |

One test case per Gherkin acceptance criterion. Steps and expected results are copied from the scenario, so the story stays the single source.
**Result** is the result of the automated test run on 2026-12-10; "Not run" means the case still needs a manual or new automated run.
Screens: SCR-04 · APIs: API-007, API-008, API-009, API-010, API-011, API-012 · Rules: BRL-001, BRL-002, BRL-003, BRL-004, BRL-005, BRL-007, BRL-054

| TC ID | Covers | Preconditions (Given) | Steps (When) | Scenario | Expected result (Then) | Type | Automated test name | Result |
|-------|--------|-----------------------|--------------|----------|------------------------|------|---------------------|--------|
| TC-017 | US-004/AC-1 | "Daniel Park" is a Team Member | I change his system role to Project Manager and press "Save" | Admin changes a user's system role | the system shows "User Daniel Park saved."; at his next sign-in he has Project Manager rights | E2E (manual) | Proposed: `US-004/AC-1 edit` | Not run |
| TC-018 | US-004/AC-2 | "Lan Tran" is Active | I press "Deactivate" | Deactivate a leaver | her status is Inactive and she cannot sign in (US-001 AC-4); her account and logged hours remain | E2E (manual) | Proposed: `US-004/AC-2 deactivate` | Not run |
| TC-019 | US-004/AC-3 | "Priya Nair" is locked after 5 failed attempts | I press "Unlock" | Unlock a locked account | the system shows "Account of Priya Nair unlocked."; she can sign in immediately | E2E (manual) | Proposed: `US-004/AC-3 unlock` | Not run |
| TC-020 | US-004/AC-4 | Signed in with the role named in the story | I reset the password of "Priya Nair" to "Temp2027pass" | Reset password | the system shows "Password reset. Priya Nair must change it at the next sign-in." | E2E (manual) | Proposed: `US-004/AC-4 reset password` | Not run |
| TC-021 | US-004/AC-5 | Signed in with the role named in the story | I reset a password to "abc" | Weak temporary password | the system shows "Password must have at least 10 characters, including at least one letter and one digit." | E2E (manual) | Proposed: `US-004/AC-5 validation` | Not run |
| TC-022 | US-004/AC-6 | Signed in with the role named in the story | I open my own account | Admin cannot delete accounts or deactivate own account | there is no "Delete" action and "Deactivate" is not available | API | `US-004/AC-6 the Admin cannot deactivate their own account` | Pass |
