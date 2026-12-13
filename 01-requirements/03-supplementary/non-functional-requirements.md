# Non-Functional Requirements – Northwind PMS

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Non-functional requirements | 0.1 | Draft | 2026-12-10 | BA (Claude, sdd-supplementary-specs skill) | BRD CON-01…CON-07, INT-01 §10, INT-04 §9, INT-05 §1–§11, BRIEF §1, §7 |

Each NFR is measurable and verifiable. Categories follow ISO/IEC 25010.

**Global NFRs:** NFR-016 (design system) applies to every story with a screen, and NFR-022 (server-side authorisation) to every story with a permission acceptance criterion. Stories do not repeat them.

| ID | Category | Requirement | Metric / Target | Verification method | Priority | Source |
|----|----------|-------------|-----------------|---------------------|----------|--------|
| NFR-001 | Performance efficiency – time behaviour | Pages and API calls respond quickly | 95 % of page loads and API calls complete in < 2 s, measured at the server with the volume of NFR-018 and the load of NFR-002 | Load test (for example k6) on the production-like server | Must | INT-05 §5 |
| NFR-002 | Performance efficiency – capacity | Concurrent users | 40 concurrent active users without breaking NFR-001; 60 user accounts | Load test with 40 virtual users | Must | INT-05 §5 |
| NFR-003 | Usability – efficiency | Logging a normal week is fast | A trained user logs a 5-day week on up to 3 tasks in < 2 minutes, keyboard only | Timed usability test with 3 Team Members | Must | INT-04 §9 |
| NFR-004 | Reliability – availability | Available in business hours | ≥ 99 % availability Monday–Friday 08:00–19:00 (UTC+7) per calendar month; maintenance only outside these hours | Uptime monitoring report | Must | INT-05 §6 |
| NFR-005 | Reliability – recoverability (RPO) | Limited data loss | Full database backup every night; at most 24 hours of data lost | Backup job log; restore test | Must | INT-05 §7 |
| NFR-006 | Reliability – recoverability (RTO) | Fast restore | Service restored within 4 hours after a failure | Restore drill, timed, once before go-live | Must | INT-05 §7 |
| NFR-007 | Maintainability / compliance – retention | Data kept for 5 years | Project data, including tasks and hours, kept ≥ 5 years after the project is Completed or Cancelled; no function deletes it earlier | Design review; database check | Must | INT-05 §7 |
| NFR-008 | Security – confidentiality | Encrypted transport | All traffic over HTTPS (TLS 1.2 or higher); HTTP redirected to HTTPS | Configuration check; SSL scan | Must | INT-05 §1 |
| NFR-009 | Security – authentication | Every call is authenticated | Every API call except sign-in requires a valid token; token invalid after 30 minutes of inactivity (BRL-006) | API security tests (calls without/with expired token return 401) | Must | INT-05 §10, §4 |
| NFR-010 | Security – credentials | Passwords protected | Passwords stored only as salted one-way hashes (bcrypt cost ≥ 10 or equivalent); policy BRL-004; lockout BRL-005 | Code review; database inspection | Must | INT-05 §4 |
| NFR-011 | Security – accountability | Key actions audited | 100 % of sign-ins, failed sign-ins, project status changes and timesheet approvals/rejections have an audit entry (BRL-046); entries cannot be changed through the system | Automated tests per event; review of API for update/delete endpoints | Must | INT-05 §10 |
| NFR-012 | Compatibility – browsers | Supported browsers | Latest versions of Chrome and Edge on desktop/laptop; no mobile or tablet support | Manual test on both browsers | Must | INT-05 §8 |
| NFR-013 | Compatibility – screen size | Supported screen widths | Layout works without horizontal scrolling from 1366 px width up to 1920 px | Manual test at 1366×768 and 1920×1080 | Must | INT-05 §8 |
| NFR-014 | Usability – accessibility | Accessible main screens | WCAG 2.1 level AA for the main screens (sign-in, My tasks, task board, timesheet, approvals, portfolio) | Automated scan (for example axe) with 0 serious/critical issues + manual check | Must | INT-05 §11 |
| NFR-015 | Usability – operability | Full keyboard use | Every function of the main screens can be used with the keyboard only; visible focus | Manual keyboard-only test | Must | INT-05 §11 |
| NFR-016 | Usability – consistency | Company design system | All screens use only the company design system's tokens and components | Design review; `lint-design-tokens` hook clean | Must | BRIEF §7 (3); INT-01 §10; INT-05 §2 |
| NFR-017 | Interoperability – email | Email through the company relay | All emails sent via the Microsoft 365 SMTP relay with the IT service account; delivered to the relay within 5 minutes of the event; failed sends retried at least 3 times | Integration test; mail log | Should | INT-05 §9 |
| NFR-018 | Performance efficiency – volume | Data volume | NFR-001 holds with 20 active projects × 300 tasks, 60 users and 5 years of timesheets | Load test with generated data | Must | INT-05 §5, §7 |
| NFR-019 | Portability – deployment | Own server | Runs on the agency's Linux virtual machine; no public cloud services | Deployment review | Must | INT-05 §1 |
| NFR-020 | Maintainability – technology and documentation | Fixed stack, documented API | PostgreSQL 16, NestJS REST/JSON back end, React front end; the API is documented with Swagger (OpenAPI) and testable from the Swagger page | Architecture review; Swagger page available | Must | INT-05 §2; BRIEF §7 (2) |
| NFR-021 | Functional suitability – time | One time zone | All business times (deadlines, reminders, "today") use UTC+7 | Tests around Monday 12:00 and midnight | Must | BRIEF §1 (2) |
| NFR-022 | Security – authorisation | Role-based access enforced on the server | 100 % of API endpoints check role and data scope according to the role/permission matrix; hiding a control in the UI is not relied on | Automated permission tests (one per story's permission AC) | Must | INT-05 §10 |
| NFR-023 | Usability – learnability | Simple to learn | A new Team Member completes "log and submit a week" without training in < 10 minutes on first use (BA-proposed target, ASM-26) | Usability test with 3 new users | Should | INT-01 §10 |

## Assumptions
| ID | Assumption | Reason |
|----|------------|--------|
| ASM-26 | The learnability target of NFR-023 (< 10 minutes, no training) is proposed by the BA; the sponsor only asked for a "simple" system | INT-01 §10 gives no number |
