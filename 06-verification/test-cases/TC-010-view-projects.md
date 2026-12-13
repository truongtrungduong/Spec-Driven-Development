# Test cases – US-010 View my projects and a project's details

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Acceptance test cases for US-010 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | 01-requirements/02-product-backlog/user-stories/US-010-view-projects.md §4, 05-source-code/backend/test/api.e2e-spec.ts, 05-source-code/frontend/test/ui.spec.tsx |

One test case per Gherkin acceptance criterion. Steps and expected results are copied from the scenario, so the story stays the single source.
**Result** is the result of the automated test run on 2026-12-10; "Not run" means the case still needs a manual or new automated run.
Screens: SCR-06, SCR-08 · APIs: API-019, API-021, API-024, API-025 · Rules: BRL-008, BRL-022, BRL-027, BRL-042

| TC ID | Covers | Preconditions (Given) | Steps (When) | Scenario | Expected result (Then) | Type | Automated test name | Result |
|-------|--------|-----------------------|--------------|----------|------------------------|------|---------------------|--------|
| TC-049 | US-010/AC-1 | Priya Nair is a member of NW-2027-001 and NW-2027-003 only | she opens "Projects" | Team Member sees only her projects | exactly those 2 projects are listed | E2E (manual) | Proposed: `US-010/AC-1 happy path` | Not run |
| TC-050 | US-010/AC-2 | NW-2026-010 is Completed and I am a member | I open "Projects" | Completed projects hidden by default | NW-2026-010 is not listed until I add "Completed" to the Status filter | E2E (manual) | Proposed: `US-010/AC-2 default filter hides finished projects` | Not run |
| TC-051 | US-010/AC-3 | NW-2027-001 was rejected once and then approved | I open its History tab | History tab shows status changes | I see 4 rows: created (Draft), submitted, rejected with reason, approved – newest first | API | `US-009/AC-6 + US-010/AC-3 history records every change` | Pass |
| TC-052 | US-010/AC-4 | Priya Nair is not a member of NW-2027-002 | she opens its address | Non-member cannot open a project | the system shows "You do not have permission to do this." | API | `US-010/AC-4 a non-member cannot open the project` | Pass |
| TC-053 | US-010/AC-5 | Priya Nair was removed from NW-2027-003 | she opens "Projects" | Removed member | NW-2027-003 is no longer listed | E2E (manual) | Proposed: `US-010/AC-5 removed member loses access` | Not run |
