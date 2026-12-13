# Test cases – US-031 Prepare and export the weekly client status report

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Acceptance test cases for US-031 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | 01-requirements/02-product-backlog/user-stories/US-031-client-status-report.md §4, 05-source-code/backend/test/api.e2e-spec.ts, 05-source-code/frontend/test/ui.spec.tsx |

One test case per Gherkin acceptance criterion. Steps and expected results are copied from the scenario, so the story stays the single source.
**Result** is the result of the automated test run on 2026-12-10; "Not run" means the case still needs a manual or new automated run.
Screens: SCR-22 · APIs: API-060, API-061, API-062 · Rules: BRL-042, BRL-049, BRL-053

| TC ID | Covers | Preconditions (Given) | Steps (When) | Scenario | Expected result (Then) | Type | Automated test name | Result |
|-------|--------|-----------------------|--------------|----------|------------------------|------|---------------------|--------|
| TC-150 | US-031/AC-1 | I am the PM of active project NW-2027-001 | I open "Status report" for week 2027-W45, type "Payment provider test account still missing" and "Finish checkout page, start UAT preparation", and press "Export PDF" | PM exports the weekly report | the system shows "Status report for NW-2027-001, week 2027-W45, exported as PDF."; the PDF contains code, name, client, dates, status, progress, milestones, budget used in hours and USD as %, and my two texts | E2E (manual) | Proposed: `US-031/AC-1 happy path` | Not run |
| TC-151 | US-031/AC-2 | 6 of 10 tasks are Done and milestone "Design sign-off" was achieved on 2027-02-10 | I open the report | Values come from the system | progress shows "60 %" and the milestone shows Achieved, 2027-02-10 | E2E (manual) | Proposed: `US-031/AC-2 system data is current` | Not run |
| TC-152 | US-031/AC-3 | Signed in with the role named in the story | I type 2,001 characters in "Risks and issues" | Text too long | the system shows "This field can have at most 2000 characters." | E2E (manual) | Proposed: `US-031/AC-3 text length` | Not run |
| TC-153 | US-031/AC-4 | I am a Team Member of NW-2027-001 | I open the project | Team Member cannot create reports | "Status report" is not shown | API (manual) | Proposed: `US-031/AC-4 permission` | Not run |
