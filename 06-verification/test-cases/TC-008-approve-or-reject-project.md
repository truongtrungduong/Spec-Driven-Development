# Test cases – US-008 Approve or reject a project

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Acceptance test cases for US-008 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | 01-requirements/02-product-backlog/user-stories/US-008-approve-or-reject-project.md §4, 05-source-code/backend/test/api.e2e-spec.ts, 05-source-code/frontend/test/ui.spec.tsx |

One test case per Gherkin acceptance criterion. Steps and expected results are copied from the scenario, so the story stays the single source.
**Result** is the result of the automated test run on 2026-12-10; "Not run" means the case still needs a manual or new automated run.
Screens: SCR-08, SCR-13 · APIs: API-019, API-023 · Rules: BRL-015, BRL-016, BRL-019, BRL-046

| TC ID | Covers | Preconditions (Given) | Steps (When) | Scenario | Expected result (Then) | Type | Automated test name | Result |
|-------|--------|-----------------------|--------------|----------|------------------------|------|---------------------|--------|
| TC-039 | US-008/AC-1 | NW-2027-001 is Pending Approval | I press "Approve" | Director approves a project | the system shows "Project NW-2027-001 approved. It is now Active."; its members can now log time on it; the PM receives "[PMS] Project NW-2027-001 approved"; the status change is in the project history and the audit log | API | `US-008/AC-1 Director approves → Active, and an email to the PM is queued (US-023)` | Pass |
| TC-040 | US-008/AC-2 | Signed in with the role named in the story | I press "Reject", enter "Budget hours too low" and confirm | Director rejects a project | the system shows "Project NW-2027-001 rejected and returned to Draft."; the PM receives "[PMS] Project NW-2027-001 rejected: Budget hours too low" | E2E (manual) | Proposed: `US-008/AC-2 reject with reason` | Not run |
| TC-041 | US-008/AC-3 | Signed in with the role named in the story | I press "Reject" and confirm with an empty reason | Reject without reason | the system shows "Enter a reason."; the status stays Pending Approval | API | `US-008/AC-3 reject without a reason → MSG-025; US-008/AC-4 a PM cannot approve` | Pass |
| TC-042 | US-008/AC-4 | I am signed in as PMO Manager | – | PMO Manager cannot approve projects | "Project approvals" is not in the navigation; an approve request is refused with "You do not have permission to do this." | API | `US-008/AC-3 reject without a reason → MSG-025; US-008/AC-4 a PM cannot approve` | Pass |
