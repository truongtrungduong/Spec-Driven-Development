# EP-09 – Budget Control

| Field | Value |
|-------|-------|
| Source BR | BR-026, BR-027, BR-028 |
| Business objective | BO-03 |
| Priority | Must |
| Release | R2 |
| Owner | Product owner (Sofia Reyes, PMO Manager – BA proposal) |
| Stories / points | 3 / 10 |

## 1. Goal
Show actual cost against budget while projects run, and warn at 80 %.

## 2. Scope
- In: Cost rates, budget versus actual, 80 % warning.
- Out: Invoicing; integration with accounting software.

## 3. User Stories
| ID | Title | Role | Priority | Points | Status |
|----|-------|------|----------|--------|--------|
| [US-026](../user-stories/US-026-maintain-cost-rates.md) | Maintain hourly cost rates per job role | ROLE-01 | Must | 2 | Ready |
| [US-027](../user-stories/US-027-budget-versus-actual.md) | Budget versus actual in the portfolio | ROLE-02, ROLE-03 | Must | 5 | Ready |
| [US-028](../user-stories/US-028-budget-warning.md) | 80 % budget warning | ROLE-03, ROLE-04 | Must | 3 | Ready |

## 4. Related Specifications
| Type | IDs |
|------|-----|
| Workflows | WF-03 |
| Entities | TBL-02, TBL-04, TBL-17 |
| Business rules | BRL-047…BRL-050 |
| NFRs | NFR-001, NFR-017 |

## 5. Acceptance (epic level)
All stories above meet the Definition of Done, and every acceptance criterion has a passing test.
