# Test cases – US-027 Budget versus actual in the portfolio

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Acceptance test cases for US-027 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | 01-requirements/02-product-backlog/user-stories/US-027-budget-versus-actual.md §4, 05-source-code/backend/test/api.e2e-spec.ts, 05-source-code/frontend/test/ui.spec.tsx |

One test case per Gherkin acceptance criterion. Steps and expected results are copied from the scenario, so the story stays the single source.
**Result** is the result of the automated test run on 2026-12-10; "Not run" means the case still needs a manual or new automated run.
Screens: SCR-08, SCR-17 · APIs: API-053, API-056 · Rules: BRL-048, BRL-049, BRL-050

| TC ID | Covers | Preconditions (Given) | Steps (When) | Scenario | Expected result (Then) | Type | Automated test name | Result |
|-------|--------|-----------------------|--------------|----------|------------------------|------|---------------------|--------|
| TC-134 | US-027/AC-1 | NW-2027-001 has budget 1,200 h and 66,000 USD; 700 approved hours: 500 Developer at 25.00, 200 Designer at 22.50 USD/h | I open the Portfolio as Director | Hours and cost used | Hours used shows "58 %" and Cost used shows "26 %" (17,000 / 66,000 USD) | E2E (manual) | Proposed: `US-027/AC-1 happy path` | Not run |
| TC-135 | US-027/AC-2 | 40 more hours are Submitted but not approved | I open the Budget panel of NW-2027-001 | Submitted hours are not counted | Hours used still shows 700 / 1,200 h | E2E (manual) | Proposed: `US-027/AC-2 only approved hours count` | Not run |
| TC-136 | US-027/AC-3 | NW-2027-002 has used 82 % of its budget hours | I open the Portfolio | Project above 80 % | its row is highlighted with the warning style | E2E (manual) | Proposed: `US-027/AC-3 warning style` | Not run |
| TC-137 | US-027/AC-4 | I am a Team Member of NW-2027-001 | I open the project | Team Member does not see costs | no cost values or Budget panel are shown; a request for its cost data is refused with "You do not have permission to do this." | API (manual) | Proposed: `US-027/AC-4 permission` | Not run |
