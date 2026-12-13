# Test cases – Non-functional requirements

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Verification cases for NFR-001…NFR-023 | 0.1 | Draft | 2026-12-10 | Claude (Step 7) | 01-requirements/03-supplementary/non-functional-requirements.md |

One case per NFR. The method comes from the NFR catalogue. Load, availability, backup and usability tests need the production-like server or real users, so they are "Not run" in this local lab.

| TC ID | Covers | Requirement | Target | Method | Priority | Result | Evidence |
|-------|--------|-------------|--------|--------|----------|--------|----------|
| TC-154 | NFR-001 | Pages and API calls respond quickly | 95 % of page loads and API calls complete in < 2 s, measured at the server with the volume of NFR-018 and the load of NFR-002 | Load test (for example k6) on the production-like server | Must | Not run | – |
| TC-155 | NFR-002 | Concurrent users | 40 concurrent active users without breaking NFR-001; 60 user accounts | Load test with 40 virtual users | Must | Not run | – |
| TC-156 | NFR-003 | Logging a normal week is fast | A trained user logs a 5-day week on up to 3 tasks in < 2 minutes, keyboard only | Timed usability test with 3 Team Members | Must | Not run | – |
| TC-157 | NFR-004 | Available in business hours | ≥ 99 % availability Monday–Friday 08:00–19:00 (UTC+7) per calendar month; maintenance only outside these hours | Uptime monitoring report | Must | Not run | – |
| TC-158 | NFR-005 | Limited data loss | Full database backup every night; at most 24 hours of data lost | Backup job log; restore test | Must | Not run | – |
| TC-159 | NFR-006 | Fast restore | Service restored within 4 hours after a failure | Restore drill, timed, once before go-live | Must | Not run | – |
| TC-160 | NFR-007 | Data kept for 5 years | Project data, including tasks and hours, kept ≥ 5 years after the project is Completed or Cancelled; no function deletes it earlier | Design review; database check | Must | Not run | – |
| TC-161 | NFR-008 | Encrypted transport | All traffic over HTTPS (TLS 1.2 or higher); HTTP redirected to HTTPS | Configuration check; SSL scan | Must | Not run | – |
| TC-162 | NFR-009 | Every call is authenticated | Every API call except sign-in requires a valid token; token invalid after 30 minutes of inactivity (BRL-006) | API security tests (calls without/with expired token return 401) | Must | Pass | e2e: requests without a token return 401; `US-001/AC-*` tests; auth guard checks 30-minute inactivity (BRL-006) |
| TC-163 | NFR-010 | Passwords protected | Passwords stored only as salted one-way hashes (bcrypt cost ≥ 10 or equivalent); policy BRL-004; lockout BRL-005 | Code review; database inspection | Must | Pass | Code review: bcryptjs cost 12 (`auth.service.ts`, `users.service.ts`); lockout tested in e2e |
| TC-164 | NFR-011 | Key actions audited | 100 % of sign-ins, failed sign-ins, project status changes and timesheet approvals/rejections have an audit entry (BRL-046); entries cannot be changed through the system | Automated tests per event; review of API for update/delete endpoints | Must | Partial | Audit writes in auth, projects and timesheets services; no e2e assertion on audit rows yet |
| TC-165 | NFR-012 | Supported browsers | Latest versions of Chrome and Edge on desktop/laptop; no mobile or tablet support | Manual test on both browsers | Must | Partial | Smoke test of 22 screens in headless Microsoft Edge; Chrome not run |
| TC-166 | NFR-013 | Supported screen widths | Layout works without horizontal scrolling from 1366 px width up to 1920 px | Manual test at 1366×768 and 1920×1080 | Must | Not run | – |
| TC-167 | NFR-014 | Accessible main screens | WCAG 2.1 level AA for the main screens (sign-in, My tasks, task board, timesheet, approvals, portfolio) | Automated scan (for example axe) with 0 serious/critical issues + manual check | Must | Not run | – |
| TC-168 | NFR-015 | Full keyboard use | Every function of the main screens can be used with the keyboard only; visible focus | Manual keyboard-only test | Must | Not run | – |
| TC-169 | NFR-016 | Company design system | All screens use only the company design system's tokens and components | Design review; `lint-design-tokens` hook clean | Must | Pass | `lint-design-tokens` hook: 0 findings on all 03-ui-prototype screens and 05-source-code/frontend/src files |
| TC-170 | NFR-017 | Email through the company relay | All emails sent via the Microsoft 365 SMTP relay with the IT service account; delivered to the relay within 5 minutes of the event; failed sends retried at least 3 times | Integration test; mail log | Should | Not run | – |
| TC-171 | NFR-018 | Data volume | NFR-001 holds with 20 active projects × 300 tasks, 60 users and 5 years of timesheets | Load test with generated data | Must | Not run | – |
| TC-172 | NFR-019 | Own server | Runs on the agency's Linux virtual machine; no public cloud services | Deployment review | Must | Not run | – |
| TC-173 | NFR-020 | Fixed stack, documented API | PostgreSQL 16, NestJS REST/JSON back end, React front end; the API is documented with Swagger (OpenAPI) and testable from the Swagger page | Architecture review; Swagger page available | Must | Pass | Swagger UI at /api/docs and JSON at /api/docs-json served by the running API |
| TC-174 | NFR-021 | One time zone | All business times (deadlines, reminders, "today") use UTC+7 | Tests around Monday 12:00 and midnight | Must | Partial | Time helpers use UTC+7 (`time.ts`, `utils/format.ts`); unit test `ASM-36 date-time … UTC+7`; no test at Monday 12:00 yet |
| TC-175 | NFR-022 | Role-based access enforced on the server | 100 % of API endpoints check role and data scope according to the role/permission matrix; hiding a control in the UI is not relied on | Automated permission tests (one per story's permission AC) | Must | Partial | e2e permission tests for US-003/AC-5 and others; not every story has a permission test yet |
| TC-176 | NFR-023 | Simple to learn | A new Team Member completes "log and submit a week" without training in < 10 minutes on first use (BA-proposed target, ASM-26) | Usability test with 3 new users | Should | Not run | – |
