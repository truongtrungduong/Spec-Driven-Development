# Business Rules Catalogue

| Version | Status | Date |
|---------|--------|------|
| 0.1 | Draft | YYYY-MM-DD |

Rule types: **Constraint** (must / must not), **Computation** (formula), **Inference** (if … then …),
**Authorisation** (who may), **Timing** (deadlines, schedules).

## 1. Rules
| ID | Type | Rule statement (exact values) | Applies to | Enforced at (UI/API/DB) | Error message | Source |
|----|------|-------------------------------|------------|-------------------------|---------------|--------|
| BRL-001 | Constraint | A task due date must not be earlier than the task start date. | TBL-xx.due_date | UI + API + DB CHECK | MSG-001 | US-xxx |

## 2. Decision Tables
### DT-01 – <Decision name> (implements BRL-xxx)
| Condition 1 | Condition 2 | → Outcome |
|-------------|-------------|-----------|
| Yes | Yes | |
| Yes | No | |

## 3. Message Catalogue
| ID | Type (error/warning/info/success/confirm) | Text | Used by |
|----|-------------------------------------------|------|---------|
| MSG-001 | error | Due date cannot be earlier than start date. | BRL-001, US-xxx |
