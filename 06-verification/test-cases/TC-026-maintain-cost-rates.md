# Test cases – US-026 Maintain hourly cost rates per job role

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Acceptance test cases for US-026 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | 01-requirements/02-product-backlog/user-stories/US-026-maintain-cost-rates.md §4, 05-source-code/backend/test/api.e2e-spec.ts, 05-source-code/frontend/test/ui.spec.tsx |

One test case per Gherkin acceptance criterion. Steps and expected results are copied from the scenario, so the story stays the single source.
**Result** is the result of the automated test run on 2026-12-10; "Not run" means the case still needs a manual or new automated run.
Screens: SCR-19 · APIs: API-013, API-055 · Rules: BRL-047, BRL-048

| TC ID | Covers | Preconditions (Given) | Steps (When) | Scenario | Expected result (Then) | Type | Automated test name | Result |
|-------|--------|-----------------------|--------------|----------|------------------------|------|---------------------|--------|
| TC-130 | US-026/AC-1 | I am signed in as Admin | I set Developer to 25.00 USD/h and press "Save" | Admin sets the Developer rate | the system shows "Hourly cost rates saved." | E2E (manual) | Proposed: `US-026/AC-1 happy path` | Not run |
| TC-131 | US-026/AC-2 | Signed in with the role named in the story | I enter -5 for Designer | Negative rate | the system shows "The hourly cost rate must be 0 or more." | E2E (manual) | Proposed: `US-026/AC-2 validation` | Not run |
| TC-132 | US-026/AC-3 | 10 Developer hours were approved when the rate was 25.00 USD/h | I change the Developer rate to 30.00 USD/h | Rate change does not alter approved costs | those 10 hours still cost 250.00 USD | E2E (manual) | Proposed: `US-026/AC-3 past costs keep the old rate` | Not run |
| TC-133 | US-026/AC-4 | I am signed in as PMO Manager | I open the cost rates address | PMO Manager cannot see rates | the system shows "You do not have permission to do this." | API (manual) | Proposed: `US-026/AC-4 permission` | Not run |
