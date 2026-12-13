# US-006 – Create and edit a project

| Field | Value |
|-------|-------|
| Epic | EP-03 – Project Management |
| Source BR | BR-005, BR-007 |
| Priority (MoSCoW) | Must |
| Estimate | 5 story points |
| Release | R1 |
| Status | Ready |
| Version | 0.1 |

## 1. Story
**As a** Project Manager (ROLE-04)
**I want** to create a project as Draft and edit its details while it is Draft, Active or On Hold
**So that** the project is recorded in one standard way before and during delivery

**Preconditions:** signed in as Project Manager; at least one Active client exists.
**Postconditions:** on first save the project is Draft, has a generated code (BRL-011), the creator is its PM (ASM-19) and is automatically a member (BRL-021). A status-history row "created as Draft" is written (BRL-019).

## 2. Screen Specification
**Screen:** SCR-07 – Project form · **Entry point:** "New project" on the Projects list (US-010); "Edit" on the project detail.

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| Header | Title "New project" or "Edit project {code}"; status badge when editing |
| Main | Form in two sections: "General" (code, name, client, type, PM) and "Schedule and budget" (dates, budget hours, budget amount) |
| Footer | Save, Cancel |

### 2.2 Fields
| # | Label | Control (DS component) | Mandatory | Validation (exact) | Default | Data source | Editable by |
|---|-------|------------------------|-----------|--------------------|---------|-------------|-------------|
| 1 | Project code | Read-only text | – | Generated NW-YYYY-NNN (BRL-011) | "Assigned on save" | TBL-04.code | Nobody |
| 2 | Project name | Text input | Yes | 1–100 characters (BRL-012) | – | TBL-04.name | PM |
| 3 | Client | Select (searchable) | Yes | Active clients only (BRL-010) | – | TBL-04.client_id → TBL-03 | PM |
| 4 | Project type | Radio group | Yes | Fixed-price, Time & Materials | – | TBL-04.project_type | PM |
| 5 | Project Manager | Read-only text | – | The creator (ASM-19) | Current user | TBL-04.pm_id → TBL-01 | Nobody |
| 6 | Start date | Date picker | Yes | Valid date | – | TBL-04.start_date | PM |
| 7 | End date | Date picker | Yes | ≥ Start date (BRL-013) | – | TBL-04.end_date | PM |
| 8 | Budget hours | Number input | Yes | > 0, up to 2 decimals (BRL-014) | – | TBL-04.budget_hours | PM |
| 9 | Budget amount (USD) | Number input with "USD" suffix | Yes | > 0, up to 2 decimals (BRL-014) | – | TBL-04.budget_amount | PM |

### 2.3 Actions
| Action | Control | Visible to | Enabled when | Result | Message |
|--------|---------|------------|--------------|--------|---------|
| Save | Primary button | PM of the project (or any PM when new) | Form valid | New: project created as Draft with code; Edit: details saved | MSG-018 (new) |
| Cancel | Secondary button | PM | Always | Back to the previous page; confirm if changes were made | – |
| Edit | Button on project detail | PM of the project | Status Draft, Active or On Hold (BRL-017) | Opens the form | MSG-028 otherwise |

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Empty | New project | Empty form; code shows "Assigned on save" |
| Loading | Save pressed | Busy indicator |
| Error | Save failed | Alert MSG-053 |
| Validation error | Rule broken | MSG-013, MSG-019, MSG-020, MSG-071 next to fields |
| Success | Saved | Toast MSG-018 (new) or "Project {code} saved."; project detail opens |
| Read-only | Status Pending Approval, Completed or Cancelled | Edit action hidden; direct access shows MSG-028 |
| Permission denied | Not a PM, or not this project's PM | MSG-029 |

## 4. Acceptance Criteria
```gherkin
Feature: Create and edit a project

  # AC-1 Happy path – create
  Scenario: PM creates the first project of 2027
    Given I am signed in as Project Manager "Daniel Park"
    And no project has been created in 2027
    When I create "Acme web shop" for client "Acme Retail Ltd.", type Fixed-price, 2027-01-04 to 2027-04-30, budget 1,200 hours and 66,000 USD
    Then the system shows "Project saved as Draft with code NW-2027-001."
    And Daniel Park is the PM and a member of the project

  # AC-2 Code sequence restarts each year
  Scenario: Code restarts at 001 in a new year
    Given the last project of 2027 has code NW-2027-014
    When the first project of 2028 is created
    Then its code is NW-2028-001

  # AC-3 Dates
  Scenario: End date before start date
    When I enter start date 2027-05-10 and end date 2027-05-01
    Then the End date field shows "End date cannot be before start date."

  # AC-4 Budget required for every type
  Scenario: T&M project without budget amount
    When I save a Time & Materials project without a budget amount
    Then the Budget amount field shows "This field is required."

  # AC-5 Edit allowed only in editable statuses
  Scenario: Completed project is read-only
    Given project NW-2027-001 is Completed
    When I open it
    Then the "Edit" action is not shown

  # AC-6 Permission
  Scenario: Team Member cannot create projects
    Given I am signed in as Team Member
    Then "New project" is not shown
    And creating a project through its address shows "You do not have permission to do this."
```

## 5. Business Rules & Messages
| ID | Summary |
|----|---------|
| BRL-010 | Only Active clients |
| BRL-011 | Code NW-YYYY-NNN |
| BRL-012…BRL-014 | Name, dates, budget validations |
| BRL-017 | Edit only in Draft, Active, On Hold |
| BRL-019, BRL-021 | History; PM is a member |
| MSG-018 | "Project saved as Draft with code {code}." |
| MSG-019 | "End date cannot be before start date." |
| MSG-071 | "This client is inactive and cannot be chosen." |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-005, BR-007 |
| Roles | ROLE-04 |
| Workflow | WF-01 (create Draft) |
| Entities | TBL-03, TBL-04, TBL-05, TBL-06 |
| NFRs | NFR-001 |
| Screens | SCR-07 (03-ui-prototype/screens) |
| APIs | API-014, API-020, API-022 |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- ASM-19: the PM cannot be changed in R1. ASM-08: budgets must be > 0.
