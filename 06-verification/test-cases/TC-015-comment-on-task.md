# Test cases – US-015 Comment on a task

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Acceptance test cases for US-015 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | 01-requirements/02-product-backlog/user-stories/US-015-comment-on-task.md §4, 05-source-code/backend/test/api.e2e-spec.ts, 05-source-code/frontend/test/ui.spec.tsx |

One test case per Gherkin acceptance criterion. Steps and expected results are copied from the scenario, so the story stays the single source.
**Result** is the result of the automated test run on 2026-12-10; "Not run" means the case still needs a manual or new automated run.
Screens: SCR-12 · APIs: API-034, API-038, API-039, API-040, API-041 · Rules: BRL-017, BRL-030

| TC ID | Covers | Preconditions (Given) | Steps (When) | Scenario | Expected result (Then) | Type | Automated test name | Result |
|-------|--------|-----------------------|--------------|----------|------------------------|------|---------------------|--------|
| TC-075 | US-015/AC-1 | I am a member of NW-2027-001 | I add the comment "Payment provider test account still missing" to task "Checkout page" | Member asks a question | the system shows "Comment added."; the comment shows my name and the current date-time | API | `US-015/AC-1 + AC-3 a member comments; others cannot edit it` | Pass |
| TC-076 | US-015/AC-2 | I wrote a comment | I edit it and save | Author edits a comment | the new text is shown with "(edited)" | E2E (manual) | Proposed: `US-015/AC-2 edit own` | Not run |
| TC-077 | US-015/AC-3 | Daniel Park wrote a comment | – | Other member's comment | I see no "Edit" or "Delete" on it; a delete request for it is refused with "You do not have permission to do this." | API | `US-015/AC-1 + AC-3 a member comments; others cannot edit it` | Pass |
| TC-078 | US-015/AC-4 | Signed in with the role named in the story | I press "Add comment" with no text | Empty comment | the system shows "This field is required." | E2E (manual) | Proposed: `US-015/AC-4 validation` | Not run |
