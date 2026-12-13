# US-001 – Sign in and sign out

| Field | Value |
|-------|-------|
| Epic | EP-01 – User and Access Administration |
| Source BR | BR-002, BR-003, BR-025 |
| Priority (MoSCoW) | Must |
| Estimate | 5 story points |
| Release | R1 |
| Status | Ready |
| Version | 0.1 |

## 1. Story
**As a** user of any role (ROLE-01…ROLE-05)
**I want** to sign in with my email and password and sign out when I am done
**So that** only I can use the system with my rights

**Preconditions:** the user has an account.
**Postconditions:** on success the user lands on their home page: Admin → Users; Director and PMO Manager → Portfolio; Project Manager and Team Member → My tasks. Sign-in and failed sign-in are written to the audit log (BRL-046).

## 2. Screen Specification
**Screen:** SCR-01 – Sign in · **Entry point:** any address when not signed in; "Sign out" in the user menu of the app shell.

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| Header | Product name "Northwind PMS" |
| Main | Sign-in form in a centred card |
| Footer | – |

### 2.2 Fields
| # | Label | Control (DS component) | Mandatory | Validation (exact) | Default | Data source | Editable by |
|---|-------|------------------------|-----------|--------------------|---------|-------------|-------------|
| 1 | Email | Text input (email) | Yes | Valid email format (MSG-014) | – | TBL-01.email | Anyone |
| 2 | Password | Password input | Yes | Not empty (MSG-013) | – | (checked against stored hash) | Anyone |

### 2.3 Actions
| Action | Control | Visible to | Enabled when | Result | Message |
|--------|---------|------------|--------------|--------|---------|
| Sign in | Primary button (also Enter key) | Anyone | Both fields filled | Credentials checked; home page opens, or the forced password change opens (US-002) | MSG-001, MSG-002, MSG-003 |
| Sign out | Menu item in the user menu | Signed-in users | Always | Session ends; sign-in page opens | – |

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Empty | Page opened | Empty form, focus on Email |
| Loading | Sign in pressed | Button shows a busy indicator and is disabled |
| Error | Wrong credentials, locked or inactive account | Inline alert above the form with MSG-001, MSG-002 or MSG-003; the password field is cleared |
| Validation error | Field empty or email malformed | Field-level text MSG-013 / MSG-014 |
| Success | Valid credentials | Home page for the role |
| Session expired | 30 minutes without activity (BRL-006) | Sign-in page with info alert MSG-004 |

## 4. Acceptance Criteria
```gherkin
Feature: Sign in and sign out

  # AC-1 Happy path
  Scenario: Team Member signs in
    Given an Active account "priya.nair@northwind.example" with role Team Member and a valid password
    When she enters her email and password and presses "Sign in"
    Then the "My tasks" page opens
    And a "sign-in" entry with her name and the time is written to the audit log

  # AC-2 Wrong password
  Scenario: Wrong password
    Given an Active account with 0 failed attempts
    When the user signs in with a wrong password
    Then the system shows "Email or password is incorrect."
    And a "failed sign-in" entry is written to the audit log

  # AC-3 Lock after 5 failures
  Scenario: Account locked after 5 failed attempts in a row
    Given an account with 4 failed attempts in a row
    When the user signs in with a wrong password again
    Then the system shows "Your account is locked for 15 minutes after 5 failed sign-in attempts. Try again later or contact the Admin."
    And a correct password is refused until 15 minutes have passed

  # AC-4 Inactive account
  Scenario: Inactive user cannot sign in
    Given the account of "former.staff@northwind.example" is Inactive
    When that user signs in with the correct password
    Then the system shows "Your account is inactive. Contact the Admin."

  # AC-5 Session timeout
  Scenario: Session ends after 30 minutes without activity
    Given a signed-in user who has done nothing for 30 minutes
    When the user tries any action
    Then the sign-in page opens with "Your session ended after 30 minutes without activity. Please sign in again."

  # AC-6 Forced password change
  Scenario: Password was reset by the Admin
    Given the Admin reset the user's password
    When the user signs in with the temporary password
    Then the change-password page opens with "You must change your password before you continue." (US-002)

  # AC-7 Sign out
  Scenario: Sign out
    Given a signed-in user
    When the user chooses "Sign out" in the user menu
    Then the sign-in page opens and the previous page cannot be reached without signing in again
```

## 5. Business Rules & Messages
| ID | Summary |
|----|---------|
| BRL-003 | Inactive users cannot sign in |
| BRL-005 | 5 failures in a row → locked 15 minutes |
| BRL-006 | 30-minute inactivity timeout |
| BRL-007 | Forced password change after reset |
| BRL-046 | Sign-in and failed sign-in are audited |
| MSG-001 | "Email or password is incorrect." |
| MSG-002 | "Your account is locked for 15 minutes after 5 failed sign-in attempts. Try again later or contact the Admin." |
| MSG-003 | "Your account is inactive. Contact the Admin." |
| MSG-004 | "Your session ended after 30 minutes without activity. Please sign in again." |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-002, BR-003, BR-025 |
| Roles | ROLE-01…ROLE-05 |
| Workflow | WF-04 |
| Entities | TBL-01, TBL-14 |
| NFRs | NFR-008, NFR-009, NFR-010, NFR-014, NFR-015 |
| Screens | SCR-01 (03-ui-prototype/screens) |
| APIs | API-001, API-002, API-003 |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- MSG-001 does not reveal whether the email exists (security practice).
