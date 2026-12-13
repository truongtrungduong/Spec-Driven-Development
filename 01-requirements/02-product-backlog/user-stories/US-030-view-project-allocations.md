# US-030 – View allocations for my projects

| Field | Value |
|-------|-------|
| Epic | EP-10 – Resource Allocation |
| Source BR | BR-029 |
| Priority (MoSCoW) | Should |
| Estimate | 2 story points |
| Release | R2 |
| Status | Ready |
| Version | 0.1 |

## 1. Story
**As a** Project Manager (ROLE-04)
**I want** to see who is allocated to my project, and how much, week by week
**So that** I can plan the work with the people I will actually have

**Preconditions:** the user is the PM of the project.
**Postconditions:** none (read only).

## 2. Screen Specification
**Screen:** SCR-21 – Project detail, "Allocation" tab · **Entry point:** project detail → "Allocation".

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| Header | Week range selector (current week + next 7 weeks) |
| Main | Read-only grid: people allocated to this project down the side, weeks across, allocation % in cells; total row = sum of percentages |

### 2.2 Fields
| # | Label | Control (DS component) | Mandatory | Validation (exact) | Default | Data source | Editable by |
|---|-------|------------------------|-----------|--------------------|---------|-------------|-------------|
| 1 | Person | Text | – | – | – | TBL-01.full_name | – |
| 2 | Allocation % | Read-only number | – | – | – | TBL-15.percent | – |

### 2.3 Actions
| Action | Control | Visible to | Enabled when | Result | Message |
|--------|---------|------------|--------------|--------|---------|
| Change weeks | Week range selector | PM | Always | Grid refreshes | – |

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Empty | No allocations | "Nobody is allocated to this project in these weeks." |
| Loading | Loading | Skeleton |
| Error | Failed | Alert MSG-053 |
| Success | Loaded | Grid |
| Permission denied | PM of another project; Team Member | Tab hidden; MSG-029 |

## 4. Acceptance Criteria
```gherkin
Feature: View allocations for my projects

  # AC-1 Happy path
  Scenario: PM sees allocations of her project
    Given Priya Nair is allocated 50 % to NW-2027-001 in 2027-W45
    When I, the PM of NW-2027-001, open its Allocation tab
    Then I see Priya Nair with 50 % in 2027-W45

  # AC-2 Other projects hidden
  Scenario: Allocations on other projects are not shown
    Given Priya Nair is also allocated 50 % to NW-2027-003
    When I open the Allocation tab of NW-2027-001
    Then her NW-2027-003 allocation is not shown

  # AC-3 Read only
  Scenario: No editing
    When I open the Allocation tab
    Then the cells cannot be edited

  # AC-4 Permission
  Scenario: Team Member has no Allocation tab
    Given I am a Team Member of NW-2027-001
    When I open the project
    Then the "Allocation" tab is not shown
```

## 5. Business Rules & Messages
| ID | Summary |
|----|---------|
| BRL-052 | PMs view allocations of their own projects only |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-029 |
| Roles | ROLE-04 |
| Workflow | – |
| Entities | TBL-15 |
| NFRs | – |
| Screens | SCR-21 (03-ui-prototype/screens) |
| APIs | API-059 |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- None.
