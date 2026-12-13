# Test cases – US-020 Approve or reject submitted hours

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Acceptance test cases for US-020 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | 01-requirements/02-product-backlog/user-stories/US-020-approve-or-reject-hours.md §4, 05-source-code/backend/test/api.e2e-spec.ts, 05-source-code/frontend/test/ui.spec.tsx |

One test case per Gherkin acceptance criterion. Steps and expected results are copied from the scenario, so the story stays the single source.
**Result** is the result of the automated test run on 2026-12-10; "Not run" means the case still needs a manual or new automated run.
Screens: SCR-16 · APIs: API-048, API-049, API-050, API-051, API-052 · Rules: BRL-038, BRL-039, BRL-041, BRL-046

| TC ID | Covers | Preconditions (Given) | Steps (When) | Scenario | Expected result (Then) | Type | Automated test name | Result |
|-------|--------|-----------------------|--------------|----------|------------------------|------|---------------------|--------|
| TC-100 | US-020/AC-1 | Priya Nair submitted 22 h for NW-2027-001 in week 2027-W23 and I am the PM of NW-2027-001 | I press "Approve" on her row | PM approves a member's hours | the system shows "Hours of Priya Nair for NW-2027-001 approved."; those hours are locked for everyone; the approval with my name and the date-time is in the block history and the audit log | API | `US-020/AC-1 + US-019/AC-5 approve → block locked, week fully approved` | Pass |
| TC-101 | US-020/AC-2 | Signed in with the role named in the story | I press "Reject" on Priya Nair's row, enter "Wednesday hours belong to NW-2027-003" and confirm | PM rejects hours | the system shows "Hours of Priya Nair for NW-2027-001 rejected and returned to them."; she receives "[PMS] Your hours for NW-2027-001, week 2027-W23, were rejected: Wednesday hours belong to NW-2027-003" | API | `US-020/AC-2 + US-019/AC-4 reject, fix and resubmit` | Pass |
| TC-102 | US-020/AC-3 | Signed in with the role named in the story | I reject with an empty comment | Reject without comment | the system shows "Enter a comment to explain the rejection." | API | `US-020/AC-5 the PMO Manager does not see a Team Member block; US-020/AC-3 a comment is required` | Pass |
| TC-103 | US-020/AC-4 | Priya Nair also submitted 16 h for NW-2027-003, whose PM is someone else | – | PM sees only blocks of her projects | her NW-2027-003 block is not in my list | E2E (manual) | Proposed: `US-020/AC-4 only own project` | Not run |
| TC-104 | US-020/AC-5 | Daniel Park, PM of NW-2027-001, submitted 6 h for NW-2027-001 | – | PMO Manager approves a PM's hours | his block appears in the PMO Manager's approvals, not in his own; the PMO Manager can approve it | API | `US-020/AC-5 the PMO Manager does not see a Team Member block; US-020/AC-3 a comment is required` | Pass |
| TC-105 | US-020/AC-6 | it is Wednesday 2027-06-16 18:01 and a 2027-W23 block is still Submitted | – | Approval after Wednesday 18:00 | its row shows "Overdue" and can still be approved | E2E (manual) | Proposed: `US-020/AC-6 overdue tag` | Not run |
| TC-106 | US-020/AC-7 | I am a Team Member | – | Team Member cannot approve | "Approvals" is not in the navigation | API (manual) | Proposed: `US-020/AC-7 permission` | Not run |
