# US-004 – Edit, deactivate, unlock and reset a user account

| Field | Value |
|-------|-------|
| Epic | EP-01 – User and Access Administration |
| Source BR | BR-001, BR-002 |
| Priority (MoSCoW) | Must |
| Estimate | 5 story points |
| Release | R1 |
| Status | Ready |
| Version | 0.1 |

## 1. Story
**As the** Admin (ROLE-01)
**I want** to edit a user's details, activate or deactivate the account, unlock it and reset its password
**So that** accounts stay correct when people change roles, leave or forget their password

**Preconditions:** signed in as Admin; the user exists.
**Postconditions:** changes are saved; accounts are never deleted (BRL-003).

## 2. Screen Specification
**Screen:** SCR-04 – User detail · **Entry point:** a row in the Users list (US-003).

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| Header | Breadcrumb "Users / {full name}"; status badge; actions Reset password, Unlock (only when locked), Deactivate / Activate |
| Main | Edit form (same fields as US-003 without Temporary password) |
| Modal | Reset password form (New temporary password); confirmation dialogs |
| Footer | Save, Cancel |

### 2.2 Fields
| # | Label | Control (DS component) | Mandatory | Validation (exact) | Default | Data source | Editable by |
|---|-------|------------------------|-----------|--------------------|---------|-------------|-------------|
| 1 | Full name | Text input | Yes | 1–100 characters | current | TBL-01.full_name | Admin |
| 2 | Email | Text input (email) | Yes | Valid, ≤ 254, unique (BRL-001) | current | TBL-01.email | Admin |
| 3 | Job role | Select | Yes | 5 job roles (BRL-002) | current | TBL-01.job_role_id | Admin |
| 4 | System role | Select | Yes | 5 system roles (BRL-002) | current | TBL-01.system_role | Admin |
| 5 | Status | Badge (read-only) | – | Active / Inactive | current | TBL-01.status | via actions |
| 6 | New temporary password (modal) | Password input | Yes | Password policy (BRL-004) | – | TBL-01.password_hash | Admin |

### 2.3 Actions
| Action | Control | Visible to | Enabled when | Result | Message |
|--------|---------|------------|--------------|--------|---------|
| Save | Primary button | Admin | Form valid and changed | Details saved | MSG-010 |
| Deactivate | Secondary (danger) button | Admin | Status Active and not the Admin's own account | Status Inactive; the user cannot sign in | MSG-010 |
| Activate | Secondary button | Admin | Status Inactive | Status Active | MSG-010 |
| Unlock | Secondary button | Admin | Account locked (BRL-005) | Lock and failed-attempt count cleared | MSG-012 |
| Reset password | Secondary button → modal | Admin | Always | Password replaced; must change at next sign-in | MSG-011 |

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Loading | Page opening | Form skeleton |
| Error | Load or save failed | Alert MSG-053 |
| Validation error | Invalid field | Field-level messages as in US-003 |
| Success | Action done | Toast MSG-010, MSG-011 or MSG-012 |
| Locked | Account locked | Warning badge "Locked until {time}" and Unlock button |
| Permission denied | Non-Admin | MSG-029 |

## 4. Acceptance Criteria
```gherkin
Feature: Maintain a user account

  # AC-1 Edit
  Scenario: Admin changes a user's system role
    Given "Daniel Park" is a Team Member
    When I change his system role to Project Manager and press "Save"
    Then the system shows "User Daniel Park saved."
    And at his next sign-in he has Project Manager rights

  # AC-2 Deactivate
  Scenario: Deactivate a leaver
    Given "Lan Tran" is Active
    When I press "Deactivate"
    Then her status is Inactive and she cannot sign in (US-001 AC-4)
    And her account and logged hours remain

  # AC-3 Unlock
  Scenario: Unlock a locked account
    Given "Priya Nair" is locked after 5 failed attempts
    When I press "Unlock"
    Then the system shows "Account of Priya Nair unlocked."
    And she can sign in immediately

  # AC-4 Reset password
  Scenario: Reset password
    When I reset the password of "Priya Nair" to "Temp2027pass"
    Then the system shows "Password reset. Priya Nair must change it at the next sign-in."

  # AC-5 Validation
  Scenario: Weak temporary password
    When I reset a password to "abc"
    Then the system shows "Password must have at least 10 characters, including at least one letter and one digit."

  # AC-6 No deletion, no self-deactivation
  Scenario: Admin cannot delete accounts or deactivate own account
    When I open my own account
    Then there is no "Delete" action and "Deactivate" is not available
```

## 5. Business Rules & Messages
| ID | Summary |
|----|---------|
| BRL-001…BRL-005, BRL-007 | Account and password rules |
| MSG-010 | "User {full name} saved." |
| MSG-011 | "Password reset. {full name} must change it at the next sign-in." |
| MSG-012 | "Account of {full name} unlocked." |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-001, BR-002 |
| Roles | ROLE-01 |
| Workflow | WF-04 |
| Entities | TBL-01, TBL-02 |
| NFRs | NFR-010 |
| Screens | SCR-04 (03-ui-prototype/screens) |
| APIs | API-007, API-008, API-009, API-010, API-011, API-012 |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- Preventing the Admin from deactivating their own account avoids losing the only Admin (BRL-054, ASM-28).
