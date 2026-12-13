# Test cases – US-023 Email notifications on key events

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Acceptance test cases for US-023 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | 01-requirements/02-product-backlog/user-stories/US-023-event-email-notifications.md §4, 05-source-code/backend/test/api.e2e-spec.ts, 05-source-code/frontend/test/ui.spec.tsx |

One test case per Gherkin acceptance criterion. Steps and expected results are copied from the scenario, so the story stays the single source.
**Result** is the result of the automated test run on 2026-12-10; "Not run" means the case still needs a manual or new automated run.
Screens: – · APIs: API-023, API-033, API-035, API-046, API-051 · Rules: BRL-044

| TC ID | Covers | Preconditions (Given) | Steps (When) | Scenario | Expected result (Then) | Type | Automated test name | Result |
|-------|--------|-----------------------|--------------|----------|------------------------|------|---------------------|--------|
| TC-117 | US-023/AC-1 | Signed in with the role named in the story | Daniel Park submits NW-2027-001 | Director is told about a submitted project | Martin Hale receives an email with subject "[PMS] Project NW-2027-001 submitted for your approval"; the email contains a link to the project | E2E (manual) | Proposed: `US-023/AC-1 project submitted` | Not run |
| TC-118 | US-023/AC-2 | Signed in with the role named in the story | the Director rejects NW-2027-001 with reason "Budget hours too low" | PM is told about a rejection | Daniel Park receives "[PMS] Project NW-2027-001 rejected: Budget hours too low" | E2E (manual) | Proposed: `US-023/AC-2 rejection carries the reason` | Not run |
| TC-119 | US-023/AC-3 | Signed in with the role named in the story | Daniel Park submits week 2027-W23 with hours on NW-2027-001, where he is PM | PM submits own hours | Sofia Reyes (PMO Manager) receives "[PMS] Daniel Park submitted hours for NW-2027-001, week 2027-W23"; Daniel Park does not receive it | E2E (manual) | Proposed: `US-023/AC-3 pm's own hours go to the pmo manager` | Not run |
| TC-120 | US-023/AC-4 | task "Checkout page" is assigned to Priya Nair | the PM changes only its due date | Editing a task without changing the assignee | no assignment email is sent | E2E (manual) | Proposed: `US-023/AC-4 assignment only when the assignee changes` | Not run |
| TC-121 | US-023/AC-5 | the SMTP relay is unavailable | a PM approves a project block | SMTP relay down | the approval is saved and the email is retried later | E2E (manual) | Proposed: `US-023/AC-5 email failure does not block the action` | Not run |
