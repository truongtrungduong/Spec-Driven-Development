# Test cases – US-030 View allocations for my projects

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Acceptance test cases for US-030 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | 01-requirements/02-product-backlog/user-stories/US-030-view-project-allocations.md §4, 05-source-code/backend/test/api.e2e-spec.ts, 05-source-code/frontend/test/ui.spec.tsx |

One test case per Gherkin acceptance criterion. Steps and expected results are copied from the scenario, so the story stays the single source.
**Result** is the result of the automated test run on 2026-12-10; "Not run" means the case still needs a manual or new automated run.
Screens: SCR-21 · APIs: API-059 · Rules: BRL-052

| TC ID | Covers | Preconditions (Given) | Steps (When) | Scenario | Expected result (Then) | Type | Automated test name | Result |
|-------|--------|-----------------------|--------------|----------|------------------------|------|---------------------|--------|
| TC-146 | US-030/AC-1 | Priya Nair is allocated 50 % to NW-2027-001 in 2027-W45 | I, the PM of NW-2027-001, open its Allocation tab | PM sees allocations of her project | I see Priya Nair with 50 % in 2027-W45 | E2E (manual) | Proposed: `US-030/AC-1 happy path` | Not run |
| TC-147 | US-030/AC-2 | Priya Nair is also allocated 50 % to NW-2027-003 | I open the Allocation tab of NW-2027-001 | Allocations on other projects are not shown | her NW-2027-003 allocation is not shown | E2E (manual) | Proposed: `US-030/AC-2 other projects hidden` | Not run |
| TC-148 | US-030/AC-3 | Signed in with the role named in the story | I open the Allocation tab | No editing | the cells cannot be edited | E2E (manual) | Proposed: `US-030/AC-3 read only` | Not run |
| TC-149 | US-030/AC-4 | I am a Team Member of NW-2027-001 | I open the project | Team Member has no Allocation tab | the "Allocation" tab is not shown | API (manual) | Proposed: `US-030/AC-4 permission` | Not run |
