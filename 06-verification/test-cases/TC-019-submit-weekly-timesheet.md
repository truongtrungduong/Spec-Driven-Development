# Test cases – US-019 Submit my weekly timesheet and follow its approval

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Acceptance test cases for US-019 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | 01-requirements/02-product-backlog/user-stories/US-019-submit-weekly-timesheet.md §4, 05-source-code/backend/test/api.e2e-spec.ts, 05-source-code/frontend/test/ui.spec.tsx |

One test case per Gherkin acceptance criterion. Steps and expected results are copied from the scenario, so the story stays the single source.
**Result** is the result of the automated test run on 2026-12-10; "Not run" means the case still needs a manual or new automated run.
Screens: SCR-15 · APIs: API-043, API-046, API-047, API-049 · Rules: BRL-032, BRL-036, BRL-037, BRL-040

| TC ID | Covers | Preconditions (Given) | Steps (When) | Scenario | Expected result (Then) | Type | Automated test name | Result |
|-------|--------|-----------------------|--------------|----------|------------------------|------|---------------------|--------|
| TC-094 | US-019/AC-1 | my week 2027-W23 has 38 h on two projects; it is Monday 2027-06-14 10:30 | I press "Submit week" and confirm | Submit before the deadline | the system shows "Week 2027-W23 submitted."; both project blocks show Submitted; each project's approver receives "[PMS] Priya Nair submitted hours for {code}, week 2027-W23" | API | `US-019/AC-1 submits on time; US-018/AC-6 hours are locked after submit` | Pass |
| TC-095 | US-019/AC-2 | it is Monday 2027-06-14 12:01 | I submit week 2027-W23 | Submit after Monday 12:00 | the system shows "Week 2027-W23 submitted after the deadline (Monday 12:00) and is marked late." | API | `US-019/AC-2 + AC-3 a zero-hour week submitted after the deadline is Late` | Pass |
| TC-096 | US-019/AC-3 | I was on leave all of week 2027-W24 and logged no hours | I submit week 2027-W24 | Leave week | the week is Submitted and counts as submitted in the compliance report | API | `US-019/AC-2 + AC-3 a zero-hour week submitted after the deadline is Late` | Pass |
| TC-097 | US-019/AC-4 | my NW-2027-001 block for 2027-W23 is Rejected with comment "Wednesday hours belong to NW-2027-003" | I correct the hours and press "Resubmit NW-2027-001" | Fix and resubmit | that block is Submitted; the week keeps its original on-time mark (ASM-10) | API | `US-020/AC-2 + US-019/AC-4 reject, fix and resubmit` | Pass |
| TC-098 | US-019/AC-5 | both project blocks of 2027-W23 are Approved | – | All blocks approved | the week shows "Fully approved" | API | `US-020/AC-1 + US-019/AC-5 approve → block locked, week fully approved` | Pass |
| TC-099 | US-019/AC-6 | week 2027-W23 is Submitted | a request changes a Submitted entry | Submitted hours cannot be changed | it is refused with "This item is Submitted and cannot be changed." | E2E (manual) | Proposed: `US-019/AC-6 no change after submit` | Not run |
