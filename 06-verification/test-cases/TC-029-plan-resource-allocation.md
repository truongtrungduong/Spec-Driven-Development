# Test cases – US-029 Plan resource allocation

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Acceptance test cases for US-029 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | 01-requirements/02-product-backlog/user-stories/US-029-plan-resource-allocation.md §4, 05-source-code/backend/test/api.e2e-spec.ts, 05-source-code/frontend/test/ui.spec.tsx |

One test case per Gherkin acceptance criterion. Steps and expected results are copied from the scenario, so the story stays the single source.
**Result** is the result of the automated test run on 2026-12-10; "Not run" means the case still needs a manual or new automated run.
Screens: SCR-20 · APIs: API-057, API-058 · Rules: BRL-051, BRL-052

| TC ID | Covers | Preconditions (Given) | Steps (When) | Scenario | Expected result (Then) | Type | Automated test name | Result |
|-------|--------|-----------------------|--------------|----------|------------------------|------|---------------------|--------|
| TC-142 | US-029/AC-1 | Signed in with the role named in the story | I allocate Priya Nair 50 % to NW-2027-001 and 50 % to NW-2027-003 in week 2027-W45 and press "Save" | Allocate a developer to two projects | the system shows "Allocations saved."; her total for 2027-W45 shows 100 % | E2E (manual) | Proposed: `US-029/AC-1 happy path` | Not run |
| TC-143 | US-029/AC-2 | Priya Nair has 60 % on NW-2027-001 in 2027-W47 | I add 60 % on NW-2027-005 for 2027-W47 and press "Save" | Above 100 % still saves | the allocations are saved; the system shows "Saved. Priya Nair is allocated 120 % in week 2027-W47, which is above 100 %." | E2E (manual) | Proposed: `US-029/AC-2 over-allocation warning` | Not run |
| TC-144 | US-029/AC-3 | Signed in with the role named in the story | I enter 0 or 150 or 33.5 in a cell | Invalid percentage | the cell shows "Enter a whole number from 1 to 100." | E2E (manual) | Proposed: `US-029/AC-3 validation` | Not run |
| TC-145 | US-029/AC-4 | I am signed in as Project Manager | I send a request to change an allocation | PM cannot change allocations | it is refused with "You do not have permission to do this." | API (manual) | Proposed: `US-029/AC-4 permission` | Not run |
