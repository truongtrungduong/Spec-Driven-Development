# US-027 – Budget versus actual in the portfolio

| Field | Value |
|-------|-------|
| Epic | EP-09 – Budget Control |
| Source BR | BR-027 |
| Priority (MoSCoW) | Must |
| Estimate | 5 story points |
| Release | R2 |
| Status | Ready |
| Version | 0.1 |

## 1. Story
**As the** Director (ROLE-02) or PMO Manager (ROLE-03)
**I want** to see hours used and cost used against each project's budget
**So that** I catch overruns while the project is still running (BO-03)

**Preconditions:** cost rates exist (US-026).
**Postconditions:** none (read only).

## 2. Screen Specification
**Screen:** SCR-17 – Portfolio (extends US-021) and SCR-08 – Project detail, new "Budget" panel · **Entry point:** "Portfolio".

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| Main (portfolio) | Two extra columns: Hours used, Cost used |
| Project detail – Budget panel | Budget hours, approved hours, hours used %; budget amount, actual cost, cost used %; progress bars |

### 2.2 Fields
| # | Label | Control (DS component) | Mandatory | Validation (exact) | Default | Data source | Editable by |
|---|-------|------------------------|-----------|--------------------|---------|-------------|-------------|
| 1 | Hours used | Progress bar + "700 / 1,200 h (58 %)" | – | BRL-049 | – | sum approved TBL-12.hours; TBL-04.budget_hours | – |
| 2 | Cost used | Progress bar + "17,000 / 66,000 USD (26 %)" | – | BRL-048, BRL-049 | – | computed; TBL-04.budget_amount | – |
| 3 | Budget warning | Warning style on row and bars when ≥ 80 % (BRL-050) | – | – | – | computed | – |

### 2.3 Actions
| Action | Control | Visible to | Enabled when | Result | Message |
|--------|---------|------------|--------------|--------|---------|
| Sort by cost used | Column header | Director, PMO Manager | Always | Highest first | – |

### 2.4 Table / list columns (added to US-021)
| Column | Source | Format | Sortable | Filterable |
|--------|--------|--------|----------|------------|
| Hours used | BRL-049 | "58 %" + bar | Yes | No |
| Cost used | BRL-049 | "58 %" + bar | Yes | No |

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Empty | No approved hours | "0 %" |
| Loading | Loading | Skeleton |
| Error | Failed | Alert MSG-053 |
| Success | Loaded | Values with warning style where ≥ 80 % |
| Permission denied | PM, Team Member | Not shown (the PM sees budget use only in the status report, US-031) |

## 4. Acceptance Criteria
```gherkin
Feature: Budget versus actual

  # AC-1 Happy path
  Scenario: Hours and cost used
    Given NW-2027-001 has budget 1,200 h and 66,000 USD
    And 700 approved hours: 500 Developer at 25.00, 200 Designer at 22.50 USD/h
    When I open the Portfolio as Director
    Then Hours used shows "58 %" and Cost used shows "26 %" (17,000 / 66,000 USD)

  # AC-2 Only approved hours count
  Scenario: Submitted hours are not counted
    Given 40 more hours are Submitted but not approved
    When I open the Budget panel of NW-2027-001
    Then Hours used still shows 700 / 1,200 h

  # AC-3 Warning style
  Scenario: Project above 80 %
    Given NW-2027-002 has used 82 % of its budget hours
    When I open the Portfolio
    Then its row is highlighted with the warning style

  # AC-4 Permission
  Scenario: Team Member does not see costs
    Given I am a Team Member of NW-2027-001
    When I open the project
    Then no cost values or Budget panel are shown
    And a request for its cost data is refused with "You do not have permission to do this."
```

## 5. Business Rules & Messages
| ID | Summary |
|----|---------|
| BRL-048 | Actual cost formula |
| BRL-049 | Used percentages |
| BRL-050 | 80 % highlight |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-027 |
| Roles | ROLE-02, ROLE-03 |
| Workflow | WF-03 (Approved hours) |
| Entities | TBL-02, TBL-04, TBL-11, TBL-12, TBL-17 |
| NFRs | NFR-001 |
| Screens | SCR-17, SCR-08 (03-ui-prototype/screens) |
| APIs | API-053, API-056 |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- AC-1 cost: 500 × 25.00 + 200 × 22.50 = 17,000 USD.
