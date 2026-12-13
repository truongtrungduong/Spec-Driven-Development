# Test cases – US-005 Manage the client list

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Acceptance test cases for US-005 | 0.1 | Draft | 2026-12-10 | Claude (Step 7, sdd-traceability-check) | 01-requirements/02-product-backlog/user-stories/US-005-manage-clients.md §4, 05-source-code/backend/test/api.e2e-spec.ts, 05-source-code/frontend/test/ui.spec.tsx |

One test case per Gherkin acceptance criterion. Steps and expected results are copied from the scenario, so the story stays the single source.
**Result** is the result of the automated test run on 2026-12-10; "Not run" means the case still needs a manual or new automated run.
Screens: SCR-05 · APIs: API-014, API-015, API-016, API-017, API-018 · Rules: BRL-009, BRL-010

| TC ID | Covers | Preconditions (Given) | Steps (When) | Scenario | Expected result (Then) | Type | Automated test name | Result |
|-------|--------|-----------------------|--------------|----------|------------------------|------|---------------------|--------|
| TC-023 | US-005/AC-1 | Signed in with the role named in the story | I create client "Acme Retail Ltd." with contact "John Smith", "john@acme.example", phone "+84 28 1234 5678" | Admin adds a client | the system shows "Client Acme Retail Ltd. saved."; the client is Active and can be chosen for new projects | API | `US-005/AC-1 + AC-4 create and delete a client without projects` | Pass |
| TC-024 | US-005/AC-2 | "Acme Retail Ltd." has 2 projects | I try to delete it | Delete blocked | the system shows "This client has projects and cannot be deleted. You can deactivate it instead." | API | `US-005/AC-2 a client with projects cannot be deleted (MSG-016)` | Pass |
| TC-025 | US-005/AC-3, BRL-010 | "Beta Bank" is Active | I deactivate it | Deactivated client cannot be chosen | the system shows "Client Beta Bank is now Inactive."; it is not offered when a PM creates a project (BRL-010) | E2E (manual) | Proposed: `US-005/AC-3 deactivate` | Not run |
| TC-026 | US-005/AC-4 | "Typo Client" has no projects | I delete it and confirm | Delete allowed | it no longer appears in the list | API | `US-005/AC-1 + AC-4 create and delete a client without projects` | Pass |
| TC-027 | US-005/AC-5 | Signed in with the role named in the story | I save a client with contact email "john@" | Invalid contact email | the system shows "Enter a valid email address." | E2E (manual) | Proposed: `US-005/AC-5 validation` | Not run |
| TC-028 | US-005/AC-6 | I am signed in as Project Manager | I open the clients page address | PM cannot edit clients | the system shows "You do not have permission to do this." | API (manual) | Proposed: `US-005/AC-6 permission` | Not run |
