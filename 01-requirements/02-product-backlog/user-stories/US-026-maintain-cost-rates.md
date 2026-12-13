# US-026 – Maintain hourly cost rates per job role

| Field | Value |
|-------|-------|
| Epic | EP-09 – Budget Control |
| Source BR | BR-026 |
| Priority (MoSCoW) | Must |
| Estimate | 2 story points |
| Release | R2 |
| Status | Ready |
| Version | 0.1 |

## 1. Story
**As the** Admin (ROLE-01)
**I want** to set the hourly cost rate of each job role
**So that** the system can calculate the actual cost of projects

**Preconditions:** signed in as Admin.
**Postconditions:** new rates are valid from the moment they are saved; costs of hours approved earlier keep the old rate (ASM-25, BRL-048).

## 2. Screen Specification
**Screen:** SCR-19 – Cost rates · **Entry point:** main navigation "Cost rates" (Admin only).

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| Header | Title "Hourly cost rates" |
| Main | Editable list: one row per job role |
| Footer | Save, Cancel |

### 2.2 Fields
| # | Label | Control (DS component) | Mandatory | Validation (exact) | Default | Data source | Editable by |
|---|-------|------------------------|-----------|--------------------|---------|-------------|-------------|
| 1 | Job role | Text (read-only) | – | Developer, Designer, QA Engineer, Business Analyst, Project Manager | – | TBL-02.name | – |
| 2 | Hourly cost rate (USD) | Number input with "USD/h" | Yes | ≥ 0, up to 2 decimals (BRL-047, MSG-060) | current | TBL-02.hourly_cost_rate | Admin |
| 3 | Last changed | Date-time (read-only) | – | – | – | TBL-02.rate_changed_at | – |

### 2.3 Actions
| Action | Control | Visible to | Enabled when | Result | Message |
|--------|---------|------------|--------------|--------|---------|
| Save | Primary button | Admin | Changes exist and valid | Rates saved; previous rate kept in rate history | MSG-056 |
| Cancel | Secondary button | Admin | Changes exist | Changes discarded | – |

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Loading | Loading | Skeleton |
| Error | Failed | Alert MSG-053 |
| Validation error | Negative or empty rate | MSG-060 / MSG-013 |
| Success | Saved | Toast MSG-056 |
| Permission denied | Any other role | Not in navigation; MSG-029; rates never shown to other roles |

## 4. Acceptance Criteria
```gherkin
Feature: Hourly cost rates

  # AC-1 Happy path
  Scenario: Admin sets the Developer rate
    Given I am signed in as Admin
    When I set Developer to 25.00 USD/h and press "Save"
    Then the system shows "Hourly cost rates saved."

  # AC-2 Validation
  Scenario: Negative rate
    When I enter -5 for Designer
    Then the system shows "The hourly cost rate must be 0 or more."

  # AC-3 Past costs keep the old rate
  Scenario: Rate change does not alter approved costs
    Given 10 Developer hours were approved when the rate was 25.00 USD/h
    When I change the Developer rate to 30.00 USD/h
    Then those 10 hours still cost 250.00 USD

  # AC-4 Permission
  Scenario: PMO Manager cannot see rates
    Given I am signed in as PMO Manager
    When I open the cost rates address
    Then the system shows "You do not have permission to do this."
```

## 5. Business Rules & Messages
| ID | Summary |
|----|---------|
| BRL-047 | One rate per job role; Admin only |
| BRL-048 | Rate valid at approval date is used (ASM-25) |
| MSG-056 | "Hourly cost rates saved." |
| MSG-060 | "The hourly cost rate must be 0 or more." |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-026 |
| Roles | ROLE-01 |
| Workflow | – |
| Entities | TBL-02, TBL-17 |
| NFRs | – |
| Screens | SCR-19 (03-ui-prototype/screens) |
| APIs | API-013, API-055 |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- Rate history (TBL-17) exists only to apply ASM-25.
