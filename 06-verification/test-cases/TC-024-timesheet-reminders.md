# Test cases – US-024 Timesheet reminder emails

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Acceptance test cases for US-024 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | 01-requirements/02-product-backlog/user-stories/US-024-timesheet-reminders.md §4, 05-source-code/backend/test/api.e2e-spec.ts, 05-source-code/frontend/test/ui.spec.tsx |

One test case per Gherkin acceptance criterion. Steps and expected results are copied from the scenario, so the story stays the single source.
**Result** is the result of the automated test run on 2026-12-10; "Not run" means the case still needs a manual or new automated run.
Screens: – · APIs: – · Rules: BRL-045

| TC ID | Covers | Preconditions (Given) | Steps (When) | Scenario | Expected result (Then) | Type | Automated test name | Result |
|-------|--------|-----------------------|--------------|----------|------------------------|------|---------------------|--------|
| TC-122 | US-024/AC-1 | Priya Nair has not submitted week 2027-W23 | the clock reaches Friday 2027-06-11 15:00 | Friday reminder for an unsubmitted week | she receives "[PMS] Reminder: please submit your timesheet for week 2027-W23" | E2E (manual) | Proposed: `US-024/AC-1 friday reminder` | Not run |
| TC-123 | US-024/AC-2 | Priya Nair has still not submitted week 2027-W23 | the clock reaches Monday 2027-06-14 09:00 | Monday reminder for last week | she receives "[PMS] Your timesheet for week 2027-W23 was due Monday 12:00" | E2E (manual) | Proposed: `US-024/AC-2 monday reminder` | Not run |
| TC-124 | US-024/AC-3 | Lan Tran submitted week 2027-W23 on Friday 2027-06-11 at 14:00 | the Friday 15:00 and Monday 09:00 reminders run | Already submitted | she receives no reminder for that week | E2E (manual) | Proposed: `US-024/AC-3 no reminder after submission` | Not run |
| TC-125 | US-024/AC-4 | the Director, the PMO Manager and the Admin have no submitted timesheets | any reminder runs | Director gets no reminder | none of them receives a timesheet reminder | E2E (manual) | Proposed: `US-024/AC-4 roles that do not log time` | Not run |
