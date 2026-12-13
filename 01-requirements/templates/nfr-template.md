# Non-Functional Requirements

| Version | Status | Date |
|---------|--------|------|
| 0.1 | Draft | YYYY-MM-DD |

Each NFR must be **measurable** and **verifiable**. Categories follow ISO/IEC 25010.

| ID | Category | Requirement | Metric / Target | Verification method | Priority | Source |
|----|----------|-------------|-----------------|---------------------|----------|--------|
| NFR-001 | Performance efficiency | API list endpoints respond quickly under normal load | p95 < 500 ms at 50 concurrent users | Load test (k6) | Must | INT-05 |
| NFR-002 | Security | Passwords stored securely | bcrypt, cost ≥ 10 | Code review | Must | INT-05 |
| NFR-003 | Usability | Works on common desktop browsers | Latest Chrome, Edge, Firefox; ≥ 1280 px width | Manual test | Must | |
| NFR-004 | Accessibility | | WCAG 2.1 AA for core flows | axe scan | Should | |
| NFR-005 | Reliability | | | | | |
| NFR-006 | Maintainability | | | | | |
| NFR-007 | Auditability | | | | | |
| NFR-008 | Compatibility / Portability | | | | | |
