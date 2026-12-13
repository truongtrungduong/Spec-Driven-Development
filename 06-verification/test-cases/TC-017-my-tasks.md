# Test cases – US-017 My tasks across projects

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Acceptance test cases for US-017 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | 01-requirements/02-product-backlog/user-stories/US-017-my-tasks.md §4, 05-source-code/backend/test/api.e2e-spec.ts, 05-source-code/frontend/test/ui.spec.tsx |

One test case per Gherkin acceptance criterion. Steps and expected results are copied from the scenario, so the story stays the single source.
**Result** is the result of the automated test run on 2026-12-10; "Not run" means the case still needs a manual or new automated run.
Screens: SCR-12, SCR-14 · APIs: API-042 · Rules: BRL-008, BRL-022, BRL-027

| TC ID | Covers | Preconditions (Given) | Steps (When) | Scenario | Expected result (Then) | Type | Automated test name | Result |
|-------|--------|-----------------------|--------------|----------|------------------------|------|---------------------|--------|
| TC-082 | US-017/AC-1 | Priya Nair is assigned 3 open tasks in NW-2027-001 and 2 in NW-2027-003 | she opens "My tasks" | Tasks from two projects in one list | 5 tasks are listed, sorted by due date, earliest first | E2E (manual) | Proposed: `US-017/AC-1 happy path` | Not run |
| TC-083 | US-017/AC-2 | today is 2027-03-22 and one task is due 2027-03-19 and In Progress | – | Overdue task is marked | that row shows the tag "Overdue"; the header shows "Overdue: 1" | E2E (manual) | Proposed: `US-017/AC-2 overdue marking` | Not run |
| TC-084 | US-017/AC-3 | Signed in with the role named in the story | she filters Project = NW-2027-003 and Status = Done | Filter by project and status | only her Done tasks of NW-2027-003 are listed | E2E (manual) | Proposed: `US-017/AC-3 filters` | Not run |
| TC-085 | US-017/AC-4 | Priya Nair was removed from NW-2027-003 | – | Tasks of a project she was removed from | tasks of NW-2027-003 no longer appear in her list | E2E (manual) | Proposed: `US-017/AC-4 removed membership` | Not run |
| TC-086 | US-017/AC-5 | I am signed in as Director | – | Director has no My tasks page | "My tasks" is not in the navigation | API (manual) | Proposed: `US-017/AC-5 permission` | Not run |
