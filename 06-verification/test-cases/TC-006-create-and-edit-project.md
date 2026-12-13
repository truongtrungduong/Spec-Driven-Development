# Test cases – US-006 Create and edit a project

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Acceptance test cases for US-006 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | 01-requirements/02-product-backlog/user-stories/US-006-create-and-edit-project.md §4, 05-source-code/backend/test/api.e2e-spec.ts, 05-source-code/frontend/test/ui.spec.tsx |

One test case per Gherkin acceptance criterion. Steps and expected results are copied from the scenario, so the story stays the single source.
**Result** is the result of the automated test run on 2026-12-10; "Not run" means the case still needs a manual or new automated run.
Screens: SCR-07 · APIs: API-014, API-020, API-022 · Rules: BRL-010, BRL-011, BRL-012, BRL-013, BRL-014, BRL-017, BRL-019, BRL-021

| TC ID | Covers | Preconditions (Given) | Steps (When) | Scenario | Expected result (Then) | Type | Automated test name | Result |
|-------|--------|-----------------------|--------------|----------|------------------------|------|---------------------|--------|
| TC-029 | US-006/AC-1 | I am signed in as Project Manager "Daniel Park"; no project has been created in 2027 | I create "Acme web shop" for client "Acme Retail Ltd.", type Fixed-price, 2027-01-04 to 2027-04-30, budget 1,200 hours and 66,000 USD | PM creates the first project of 2027 | the system shows "Project saved as Draft with code NW-2027-001."; Daniel Park is the PM and a member of the project | API | `US-006/AC-1 PM creates a Draft project with a generated code NW-YYYY-NNN` | Pass |
| TC-030 | US-006/AC-2 | the last project of 2027 has code NW-2027-014 | the first project of 2028 is created | Code restarts at 001 in a new year | its code is NW-2028-001 | E2E (manual) | Proposed: `US-006/AC-2 code sequence restarts each year` | Not run |
| TC-031 | US-006/AC-3 | Signed in with the role named in the story | I enter start date 2027-05-10 and end date 2027-05-01 | End date before start date | the End date field shows "End date cannot be before start date." | API | `US-006/AC-3 end date before start date → MSG-019` | Pass |
| TC-032 | US-006/AC-4 | Signed in with the role named in the story | I save a Time & Materials project without a budget amount | T&M project without budget amount | the Budget amount field shows "This field is required." | E2E (manual) | Proposed: `US-006/AC-4 budget required for every type` | Not run |
| TC-033 | US-006/AC-5 | project NW-2027-001 is Completed | I open it | Completed project is read-only | the "Edit" action is not shown | E2E (manual) | Proposed: `US-006/AC-5 edit allowed only in editable statuses` | Not run |
| TC-034 | US-006/AC-6 | I am signed in as Team Member | – | Team Member cannot create projects | "New project" is not shown; creating a project through its address shows "You do not have permission to do this." | API | `US-006/AC-6 a Team Member cannot create projects` | Pass |
