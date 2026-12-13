# Test cases – US-022 Timesheet compliance report

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Acceptance test cases for US-022 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | 01-requirements/02-product-backlog/user-stories/US-022-timesheet-compliance-report.md §4, 05-source-code/backend/test/api.e2e-spec.ts, 05-source-code/frontend/test/ui.spec.tsx |

One test case per Gherkin acceptance criterion. Steps and expected results are copied from the scenario, so the story stays the single source.
**Result** is the result of the automated test run on 2026-12-10; "Not run" means the case still needs a manual or new automated run.
Screens: SCR-18 · APIs: API-054 · Rules: BRL-036, BRL-043

| TC ID | Covers | Preconditions (Given) | Steps (When) | Scenario | Expected result (Then) | Type | Automated test name | Result |
|-------|--------|-----------------------|--------------|----------|------------------------|------|---------------------|--------|
| TC-112 | US-022/AC-1 | 56 Active PMs and Team Members; for week 2027-W23, 50 submitted by Monday 12:00, 4 after, 2 not at all | I open the report for 2027-W23 | Report for a week | the tiles show On time 50 (89.3 %), Late 4, Not submitted 2 | API | `US-022/AC-1 compliance covers Active PMs and Team Members` | Pass |
| TC-113 | US-022/AC-2 | Lan Tran submitted week 2027-W23 with 0 hours on time | – | Leave week counts as submitted | she is listed as On time | E2E (manual) | Proposed: `US-022/AC-2 zero-hour week counts` | Not run |
| TC-114 | US-022/AC-3 | Priya Nair submitted on time and one block was later rejected and resubmitted | – | Rejected and resubmitted | she is listed as On time (ASM-10) | E2E (manual) | Proposed: `US-022/AC-3 late is kept after resubmission` | Not run |
| TC-115 | US-022/AC-4 | Signed in with the role named in the story | – | Director, PMO Manager and Admin are not counted | they do not appear in the list | E2E (manual) | Proposed: `US-022/AC-4 scope` | Not run |
| TC-116 | US-022/AC-5 | I am signed in as Project Manager | I open the report address | PM cannot open the report | the system shows "You do not have permission to do this." | API (manual) | Proposed: `US-022/AC-5 permission` | Not run |
