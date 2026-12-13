# Test cases – US-025 Record key actions in an audit log

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Acceptance test cases for US-025 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | 01-requirements/02-product-backlog/user-stories/US-025-audit-key-actions.md §4, 05-source-code/backend/test/api.e2e-spec.ts, 05-source-code/frontend/test/ui.spec.tsx |

One test case per Gherkin acceptance criterion. Steps and expected results are copied from the scenario, so the story stays the single source.
**Result** is the result of the automated test run on 2026-12-10; "Not run" means the case still needs a manual or new automated run.
Screens: – · APIs: – · Rules: BRL-046

| TC ID | Covers | Preconditions (Given) | Steps (When) | Scenario | Expected result (Then) | Type | Automated test name | Result |
|-------|--------|-----------------------|--------------|----------|------------------------|------|---------------------|--------|
| TC-126 | US-025/AC-1 | Priya Nair has an Active account | she signs in, after one failed attempt | Successful and failed sign-in | the audit log has a SIGN_IN_FAILED entry with the attempted email and a SIGN_IN entry for Priya Nair, both with date-time | E2E (manual) | Proposed: `US-025/AC-1 sign-in events` | Not run |
| TC-127 | US-025/AC-2 | NW-2027-001 is Pending Approval | the Director approves NW-2027-001 | Director approves a project | the audit log has a PROJECT_STATUS_CHANGED entry: user Martin Hale, item NW-2027-001, "Pending Approval → Active" | E2E (manual) | Proposed: `US-025/AC-2 project status change` | Not run |
| TC-128 | US-025/AC-3 | Priya Nair's NW-2027-001 block for 2027-W23 is Submitted | Daniel Park rejects Priya Nair's NW-2027-001 hours for 2027-W23 | PM rejects hours | the audit log has a TIMESHEET_REJECTED entry with user, block and date-time | E2E (manual) | Proposed: `US-025/AC-3 timesheet decisions` | Not run |
| TC-129 | US-025/AC-4 | audit entries exist | any user, including the Admin, looks for a way to change or delete them | Entries cannot be changed | the system offers no such function | E2E (manual) | Proposed: `US-025/AC-4 immutable` | Not run |
