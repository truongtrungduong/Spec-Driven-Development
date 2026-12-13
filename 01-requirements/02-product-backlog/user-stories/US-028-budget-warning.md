# US-028 – 80 % budget warning

| Field | Value |
|-------|-------|
| Epic | EP-09 – Budget Control |
| Source BR | BR-028 |
| Priority (MoSCoW) | Must |
| Estimate | 3 story points |
| Release | R2 |
| Status | Ready |
| Version | 0.1 |

## 1. Story
**As a** Project Manager (ROLE-04) or the PMO Manager (ROLE-03)
**I want** an email when a project reaches 80 % of its budget hours or amount
**So that** we can act before the budget is overrun

**Preconditions:** the project has approved hours.
**Postconditions:** one warning email per project to its PM and the PMO Manager (ASM-12); the portfolio highlight from US-027 applies.

## 2. Screen Specification
**Screen:** N/A – email only (the highlight is specified in US-027).

### 2.1 Layout regions
| Region | Content |
|--------|---------|
| Email body | Project code and name; hours used % and cost used %; budget figures; link to the project |

### 2.2 Fields (trigger)
| # | Check | Moment | Condition | Recipients | Subject (exact) |
|---|-------|--------|-----------|------------|-----------------|
| 1 | Budget check | Each time hours are approved for the project | Hours used % ≥ 80 or cost used % ≥ 80, and no warning sent yet | PM of the project; PMO Manager | MSG-069 "[PMS] Project {code} has used {n} % of its budget" ({n} = the higher of the two) |

### 2.3 Actions
| Action | Control | Visible to | Enabled when | Result | Message |
|--------|---------|------------|--------------|--------|---------|
| Open project | Link in email | Recipients | Always | Project detail | – |

## 3. UI States
| State | Trigger | What the user sees |
|-------|---------|--------------------|
| Success | Threshold reached | Email |
| Error | SMTP unavailable | Retried; logged |
| Not sent | Already warned, or below 80 % | No email |

## 4. Acceptance Criteria
```gherkin
Feature: Budget warning

  # AC-1 Threshold on hours
  Scenario: Hours reach 80 %
    Given NW-2027-001 has budget 1,200 h and 950 approved hours (79 %)
    When the PM approves 12 more hours (962 h, 80 %)
    Then Daniel Park and Sofia Reyes receive "[PMS] Project NW-2027-001 has used 80 % of its budget"

  # AC-2 Threshold on cost
  Scenario: Cost reaches 80 % first
    Given cost used is 79 % and hours used is 70 %
    When approved hours raise cost used to 81 %
    Then the warning email is sent with "81 %"

  # AC-3 Only once
  Scenario: No repeated warning
    Given the warning was already sent for NW-2027-001
    When more hours are approved
    Then no second email is sent

  # AC-4 Recipients
  Scenario: Team Members are not warned
    Given a warning is sent for NW-2027-001
    When the recipients are checked
    Then only the PM of the project and the PMO Manager received it
```

## 5. Business Rules & Messages
| ID | Summary |
|----|---------|
| BRL-049, BRL-050 | Percentages, threshold, once per project |
| MSG-069 | "[PMS] Project {code} has used {n} % of its budget" |

## 6. Traceability
| Type | IDs |
|------|-----|
| Business requirements | BR-028 |
| Roles | ROLE-03, ROLE-04 |
| Workflow | WF-03 |
| Entities | TBL-04 |
| NFRs | NFR-017 |
| Screens | – (email) |
| APIs | – (triggered by approval) |
| Test cases | TC-xxx (Step 7) |

## 7. Notes / Open Questions
- ASM-12: one email per project.
