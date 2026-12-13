# Test cases – US-018 Log hours in my weekly timesheet

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Acceptance test cases for US-018 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | 01-requirements/02-product-backlog/user-stories/US-018-log-weekly-hours.md §4, 05-source-code/backend/test/api.e2e-spec.ts, 05-source-code/frontend/test/ui.spec.tsx |

One test case per Gherkin acceptance criterion. Steps and expected results are copied from the scenario, so the story stays the single source.
**Result** is the result of the automated test run on 2026-12-10; "Not run" means the case still needs a manual or new automated run.
Screens: SCR-15 · APIs: API-043, API-044, API-045 · Rules: BRL-031, BRL-032, BRL-033, BRL-034, BRL-035, BRL-037, BRL-056

| TC ID | Covers | Preconditions (Given) | Steps (When) | Scenario | Expected result (Then) | Type | Automated test name | Result |
|-------|--------|-----------------------|--------------|----------|------------------------|------|---------------------|--------|
| TC-087 | US-018/AC-1 | today is Thursday 2027-06-10 and I am a member of active projects NW-2027-001 and NW-2027-003 | I enter 4 h on "Checkout page" (NW-2027-001) and 3.5 h on "Login API" (NW-2027-003) for Wednesday 2027-06-09 and press "Save" | Log hours on two projects | the system shows "Timesheet saved."; Wednesday's day total shows 7.5 | API + UI | `US-018/AC-1 saves hours and totals`<br>`US-018/AC-1 week label shows ISO week and dates` | Pass |
| TC-088 | US-018/AC-2 | Signed in with the role named in the story | I enter 1.3 in a cell | Hours not in steps of 0.25 | the cell shows "Hours must be in steps of 0.25 (for example 0.25, 0.5, 1.75)." | API + UI | `US-018/AC-2 quarter hours only (MSG-041)`<br>`US-018/AC-2 hours must be in steps of 0.25 (BRL-033)` | Pass |
| TC-089 | US-018/AC-3 | I have 8 h on Wednesday 2027-06-09 for NW-2027-001 | I enter 4.25 h on Wednesday for NW-2027-003 | More than 12 hours in one day | the system shows "You cannot log more than 12 hours on 2027-06-09 across all projects." | API | `US-018/AC-3 at most 12 hours per day (MSG-042)` | Pass |
| TC-090 | US-018/AC-4 | today is Thursday 2027-06-10 | I enter hours for Friday 2027-06-11 | Hours on a future day | the system shows "You cannot log hours on a future day." | API | `US-018/AC-4 no hours on a future day (MSG-043)` | Pass |
| TC-091 | US-018/AC-5 | NW-2027-002 is On Hold | I add a row | Project on hold | tasks of NW-2027-002 are not offered; a request to log hours on them is refused with "You do not have permission to do this." | API | `US-018/AC-5 only tasks of projects where I am a member` | Pass |
| TC-092 | US-018/AC-6 | my NW-2027-001 hours for 2027-W23 are Submitted | – | Submitted block is read-only | their cells cannot be edited | API | `US-019/AC-1 submits on time; US-018/AC-6 hours are locked after submit` | Pass |
| TC-093 | US-018/AC-7 | I am signed in as Director | – | Director does not log time | "Timesheet" is not in the navigation | API | `US-018/AC-7 a Director cannot log time` | Pass |
