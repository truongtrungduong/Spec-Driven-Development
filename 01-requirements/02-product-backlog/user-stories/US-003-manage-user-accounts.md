# US-003 – View and create user accounts

| Field | Value |
|-------|-------|
| Epic | EP-01 – User and Access Administration |
| Source BR | BR-001, BR-003 |
| Priority (MoSCoW) | Must |
| Estimate | 5 story points |
| Release | R1 |
| Status | Ready |
| Version | 0.1 |

## 1. Story
**As the** Admin (ROLE-01)
**I want** to see all user accounts and create new ones
**So that** every staff member can sign in with the right role

**Preconditions:** signed in as Admin.
**Postconditions:** the new account is Active, has a temporary password and must change it at first sign-in (BRL-007).

## 2. Screen Specification
**Screen:** SCR-03 – Users (list) and Create user (modal) · **Entry point:** main navigation "Users" (Admin only).

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| Header | Title "Users"; primary action "Create user" |
| Filter bar | Search (name or email), System role select, Status select (All, Active, Inactive) |
| Main | Users list |
| Modal | Create user form |
| Footer | Pagination, 20 rows per page |

### 2.2 Fields (Create user)
| # | Label | Control (DS component) | Mandatory | Validation (exact) | Default | Data source | Editable by |
|---|-------|------------------------|-----------|--------------------|---------|-------------|-------------|
| 1 | Full name | Text input | Yes | 1–100 characters | – | TBL-01.full_name | Admin |
| 2 | Email | Text input (email) | Yes | Valid email, ≤ 254 characters, unique (BRL-001, MSG-009) | – | TBL-01.email | Admin |
| 3 | Job role | Select | Yes | Developer, Designer, QA Engineer, Business Analyst, Project Manager | – | TBL-01.job_role_id → TBL-02 | Admin |
| 4 | System role | Select | Yes | Admin, Director, PMO Manager, Project Manager, Team Member (BRL-002) | Team Member | TBL-01.system_role | Admin |
| 5 | Temporary password | Password input | Yes | Password policy (BRL-004, MSG-005) | – | TBL-01.password_hash | Admin |

### 2.3 Actions
| Action | Control | Visible to | Enabled when | Result | Message |
|--------|---------|------------|--------------|--------|---------|
| Create user | Primary button (header) | Admin | Always | Opens the modal | – |
| Save | Primary button (modal) | Admin | Form valid | Account created as Active with must-change-password set; list refreshes | MSG-010 |
| Cancel | Secondary button (modal) | Admin | Always | Closes the modal | – |
| Open user | Row click | Admin | Always | Opens the user detail (US-004) | – |

### 2.4 Table / list columns
| Column | Source | Format | Sortable | Filterable |
|--------|--------|--------|----------|------------|
| Full name | TBL-01.full_name | Text | Yes (default A–Z) | Search |
| Email | TBL-01.email | Text | Yes | Search |
| Job role | TBL-02.name | Text | Yes | No |
| System role | TBL-01.system_role | Badge | Yes | Yes |
| Status | TBL-01.status | Badge (Active / Inactive); "Locked" badge when locked | Yes | Yes |

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Empty | No user matches the filters | Text "No users match the filters." with "Clear filters" link |
| Loading | List loading | Table skeleton rows |
| Error | Load or save failed | Alert MSG-053 with Retry |
| Validation error | Invalid field | Field-level MSG-013, MSG-014, MSG-009, MSG-005, MSG-020 |
| Success | Saved | Toast MSG-010 |
| Permission denied | Non-Admin opens the address | "Users" is not in the navigation; direct access shows MSG-029 |

## 4. Acceptance Criteria
```gherkin
Feature: View and create user accounts

  # AC-1 Happy path
  Scenario: Admin creates a Team Member
    Given I am signed in as Admin
    When I create a user "Lan Tran", "lan.tran@northwind.example", job role Designer, system role Team Member, temporary password "Welcome2027a"
    Then the system shows "User Lan Tran saved."
    And the list shows Lan Tran as Active
    And at her first sign-in she must change her password

  # AC-2 Duplicate email
  Scenario: Email already used
    Given a user with email "priya.nair@northwind.example" exists
    When I create another user with "PRIYA.NAIR@northwind.example"
    Then the system shows "This email is already used by another account."

  # AC-3 Mandatory fields
  Scenario: Missing job role
    When I save the form without a job role
    Then the Job role field shows "This field is required."

  # AC-4 Filter
  Scenario: Filter by status
    Given 3 Inactive users exist
    When I choose Status "Inactive"
    Then exactly those 3 users are listed

  # AC-5 Permission
  Scenario: Project Manager cannot manage users
    Given I am signed in as Project Manager
    When I open the users page address directly
    Then the system shows "You do not have permission to do this."
```

## 5. Business Rules & Messages
| ID | Summary |
|----|---------|
| BRL-001 | Email unique (case-insensitive) |
| BRL-002 | One system role and one job role |
| BRL-004 | Password policy |
| BRL-007 | Must change password at first sign-in |
| MSG-009 | "This email is already used by another account." |
| MSG-010 | "User {full name} saved." |
| MSG-029 | "You do not have permission to do this." |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-001, BR-003 |
| Roles | ROLE-01 |
| Workflow | WF-04 |
| Entities | TBL-01, TBL-02 |
| NFRs | NFR-010 |
| Screens | SCR-03 (03-ui-prototype/screens) |
| APIs | API-005, API-006, API-013 |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- Field lengths per ASM-06. The new user's temporary password is given to them by the Admin outside the system (no email of passwords).
