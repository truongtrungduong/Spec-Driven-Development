# Test cases – US-007 Submit a project for approval

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Acceptance test cases for US-007 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | 01-requirements/02-product-backlog/user-stories/US-007-submit-project-for-approval.md §4, 05-source-code/backend/test/api.e2e-spec.ts, 05-source-code/frontend/test/ui.spec.tsx |

One test case per Gherkin acceptance criterion. Steps and expected results are copied from the scenario, so the story stays the single source.
**Result** is the result of the automated test run on 2026-12-10; "Not run" means the case still needs a manual or new automated run.
Screens: SCR-08 · APIs: API-023 · Rules: BRL-015, BRL-017, BRL-019

| TC ID | Covers | Preconditions (Given) | Steps (When) | Scenario | Expected result (Then) | Type | Automated test name | Result |
|-------|--------|-----------------------|--------------|----------|------------------------|------|---------------------|--------|
| TC-035 | US-007/AC-1 | project NW-2027-001 is Draft and I am its PM | I press "Submit for approval" and confirm | PM submits a Draft project | the system shows "Project NW-2027-001 submitted for approval."; its status is Pending Approval; the Director receives the email "[PMS] Project NW-2027-001 submitted for your approval" | API | `US-007/AC-1 + AC-2 submit makes the project Pending Approval and read-only` | Pass |
| TC-036 | US-007/AC-2 | project NW-2027-001 is Pending Approval | – | Pending project cannot be edited | the "Edit" action is not shown | API | `US-007/AC-1 + AC-2 submit makes the project Pending Approval and read-only` | Pass |
| TC-037 | US-007/AC-3 | the Director rejected NW-2027-001 with reason "Budget hours too low" | I open the project | Rejected project is corrected and resubmitted | I see "Rejected by Martin Hale on 2027-01-05: Budget hours too low"; after editing I can submit it again | E2E (manual) | Proposed: `US-007/AC-3 resubmit after rejection` | Not run |
| TC-038 | US-007/AC-4 | I am a PM but not the PM of NW-2027-001 | – | Another PM cannot submit | "Submit for approval" is not shown | API (manual) | Proposed: `US-007/AC-4 permission` | Not run |
