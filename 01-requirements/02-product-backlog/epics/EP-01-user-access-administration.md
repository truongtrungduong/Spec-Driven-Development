# EP-01 – User and Access Administration

| Field | Value |
|-------|-------|
| Source BR | BR-001, BR-002, BR-003 |
| Business objective | BO-05 |
| Priority | Must |
| Release | R1 |
| Owner | Product owner (Sofia Reyes, PMO Manager – BA proposal) |
| Stories / points | 4 / 17 |

## 1. Goal
Give every staff member a secure account with exactly the rights of their role, managed by the Admin.

## 2. Scope
- In: Accounts, sign-in, password policy, lockout, session timeout, role-based access.
- Out: Self-service password reset (BRD §4.2); single sign-on.

## 3. User Stories
| ID | Title | Role | Priority | Points | Status |
|----|-------|------|----------|--------|--------|
| [US-001](../user-stories/US-001-sign-in-and-sign-out.md) | Sign in and sign out | All roles | Must | 5 | Ready |
| [US-002](../user-stories/US-002-change-password.md) | Change password | All roles | Must | 2 | Ready |
| [US-003](../user-stories/US-003-manage-user-accounts.md) | View and create user accounts | ROLE-01 | Must | 5 | Ready |
| [US-004](../user-stories/US-004-maintain-user-account.md) | Edit, deactivate, unlock and reset a user account | ROLE-01 | Must | 5 | Ready |

## 4. Related Specifications
| Type | IDs |
|------|-----|
| Workflows | WF-04 |
| Entities | TBL-01, TBL-02, TBL-14 |
| Business rules | BRL-001…BRL-008 |
| NFRs | NFR-008, NFR-009, NFR-010 |

## 5. Acceptance (epic level)
All stories above meet the Definition of Done, and every acceptance criterion has a passing test.
