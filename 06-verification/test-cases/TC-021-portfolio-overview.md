# Test cases – US-021 Portfolio overview

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Acceptance test cases for US-021 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | 01-requirements/02-product-backlog/user-stories/US-021-portfolio-overview.md §4, 05-source-code/backend/test/api.e2e-spec.ts, 05-source-code/frontend/test/ui.spec.tsx |

One test case per Gherkin acceptance criterion. Steps and expected results are copied from the scenario, so the story stays the single source.
**Result** is the result of the automated test run on 2026-12-10; "Not run" means the case still needs a manual or new automated run.
Screens: SCR-17 · APIs: API-053 · Rules: BRL-008, BRL-027, BRL-042

| TC ID | Covers | Preconditions (Given) | Steps (When) | Scenario | Expected result (Then) | Type | Automated test name | Result |
|-------|--------|-----------------------|--------------|----------|------------------------|------|---------------------|--------|
| TC-107 | US-021/AC-1 | there are 18 projects, 1 of them Cancelled | I open "Portfolio" as Director | Director sees all projects | 17 projects are listed by default | API | `US-021/AC-1 portfolio tiles and items for the Director; US-021/AC-5 a PM is refused` | Pass |
| TC-108 | US-021/AC-2 | NW-2027-001 has 10 tasks, 6 Done, and 2 overdue | – | Progress and overdue count | its row shows Progress "60 %" and Overdue tasks "2" | E2E (manual) | Proposed: `US-021/AC-2 progress and overdue` | Not run |
| TC-109 | US-021/AC-3 | NW-2027-005 has no tasks | – | Project without tasks | its Progress shows "–" | E2E (manual) | Proposed: `US-021/AC-3 no tasks` | Not run |
| TC-110 | US-021/AC-4 | Signed in with the role named in the story | I filter PM = "Daniel Park" and Status = Active | Filter by PM and status | only Daniel Park's Active projects are listed and the tiles count only those | E2E (manual) | Proposed: `US-021/AC-4 filters` | Not run |
| TC-111 | US-021/AC-5 | I am signed in as Project Manager | I open the portfolio address | PM has no portfolio | the system shows "You do not have permission to do this." | API | `US-021/AC-1 portfolio tiles and items for the Director; US-021/AC-5 a PM is refused` | Pass |
