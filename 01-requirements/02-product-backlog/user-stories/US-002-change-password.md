# US-002 – Change password

| Field | Value |
|-------|-------|
| Epic | EP-01 – User and Access Administration |
| Source BR | BR-002 |
| Priority (MoSCoW) | Must |
| Estimate | 2 story points |
| Release | R1 |
| Status | Ready |
| Version | 0.1 |

## 1. Story
**As a** signed-in user (ROLE-01…ROLE-05)
**I want** to change my password, and be made to change it after the Admin resets it
**So that** only I know my password

**Preconditions:** the user is signed in, or has just signed in with a temporary password.
**Postconditions:** the new password is stored hashed; the "must change password" flag is cleared.

## 2. Screen Specification
**Screen:** SCR-02 – Change password · **Entry point:** "Change password" in the user menu; opened automatically after sign-in when a change is required.

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| Header | Page title "Change password"; when forced, info alert MSG-006 |
| Main | Form in a card |
| Footer | Buttons Save, Cancel (Cancel hidden when forced) |

### 2.2 Fields
| # | Label | Control (DS component) | Mandatory | Validation (exact) | Default | Data source | Editable by |
|---|-------|------------------------|-----------|--------------------|---------|-------------|-------------|
| 1 | Current password | Password input | Yes | Must match the current password (MSG-073) | – | – | The user |
| 2 | New password | Password input | Yes | ≥ 10 characters, ≥ 1 letter, ≥ 1 digit (BRL-004, MSG-005) | – | TBL-01.password_hash | The user |
| 3 | Confirm new password | Password input | Yes | Equal to New password (MSG-008) | – | – | The user |

### 2.3 Actions
| Action | Control | Visible to | Enabled when | Result | Message |
|--------|---------|------------|--------------|--------|---------|
| Save | Primary button | The user | All fields filled | Password changed; when forced, home page opens | MSG-007 |
| Cancel | Secondary button | The user, only when not forced | Always | Return to the previous page | – |

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Empty | Page opened | Empty form; policy hint under New password: "At least 10 characters, with a letter and a digit." |
| Loading | Save pressed | Busy indicator on Save |
| Error | Server error | Alert MSG-053 |
| Validation error | Rule broken | Field-level MSG-073, MSG-005, MSG-008 or MSG-013 |
| Success | Saved | Toast MSG-007 |
| Forced | Must-change flag set | Alert MSG-006; navigation to other pages is blocked until saved |

## 4. Acceptance Criteria
```gherkin
Feature: Change password

  # AC-1 Happy path
  Scenario: User changes own password
    Given a signed-in user
    When she enters her current password, a new password "Northwind2027" twice and presses "Save"
    Then the system shows "Your password has been changed."
    And she can sign in with "Northwind2027"

  # AC-2 Weak password
  Scenario: New password breaks the policy
    When the user enters the new password "short1"
    Then the system shows "Password must have at least 10 characters, including at least one letter and one digit."

  # AC-3 Confirmation mismatch
  Scenario: Confirmation differs
    When the new password and the confirmation differ
    Then the system shows "The new password and the confirmation do not match."

  # AC-4 Forced change (permission)
  Scenario: Forced change after reset blocks other pages
    Given the Admin reset the user's password and the user signed in with it
    When the user tries to open "My tasks"
    Then the change-password page stays open with "You must change your password before you continue."
```

## 5. Business Rules & Messages
| ID | Summary |
|----|---------|
| BRL-004 | Password policy; stored hashed |
| BRL-007 | Forced change after Admin reset |
| MSG-005 | "Password must have at least 10 characters, including at least one letter and one digit." |
| MSG-006 | "You must change your password before you continue." |
| MSG-007 | "Your password has been changed." |
| MSG-008 | "The new password and the confirmation do not match." |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-002 |
| Roles | ROLE-01…ROLE-05 |
| Workflow | WF-04 |
| Entities | TBL-01 |
| NFRs | NFR-010 |
| Screens | SCR-02 (03-ui-prototype/screens) |
| APIs | API-003, API-004 |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- None.
