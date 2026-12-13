# Test cases – US-028 80 % budget warning

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Acceptance test cases for US-028 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | 01-requirements/02-product-backlog/user-stories/US-028-budget-warning.md §4, 05-source-code/backend/test/api.e2e-spec.ts, 05-source-code/frontend/test/ui.spec.tsx |

One test case per Gherkin acceptance criterion. Steps and expected results are copied from the scenario, so the story stays the single source.
**Result** is the result of the automated test run on 2026-12-10; "Not run" means the case still needs a manual or new automated run.
Screens: – · APIs: – · Rules: BRL-049, BRL-050

| TC ID | Covers | Preconditions (Given) | Steps (When) | Scenario | Expected result (Then) | Type | Automated test name | Result |
|-------|--------|-----------------------|--------------|----------|------------------------|------|---------------------|--------|
| TC-138 | US-028/AC-1 | NW-2027-001 has budget 1,200 h and 950 approved hours (79 %) | the PM approves 12 more hours (962 h, 80 %) | Hours reach 80 % | Daniel Park and Sofia Reyes receive "[PMS] Project NW-2027-001 has used 80 % of its budget" | E2E (manual) | Proposed: `US-028/AC-1 threshold on hours` | Not run |
| TC-139 | US-028/AC-2 | cost used is 79 % and hours used is 70 % | approved hours raise cost used to 81 % | Cost reaches 80 % first | the warning email is sent with "81 %" | E2E (manual) | Proposed: `US-028/AC-2 threshold on cost` | Not run |
| TC-140 | US-028/AC-3 | the warning was already sent for NW-2027-001 | more hours are approved | No repeated warning | no second email is sent | E2E (manual) | Proposed: `US-028/AC-3 only once` | Not run |
| TC-141 | US-028/AC-4 | a warning is sent for NW-2027-001 | the recipients are checked | Team Members are not warned | only the PM of the project and the PMO Manager received it | E2E (manual) | Proposed: `US-028/AC-4 recipients` | Not run |
