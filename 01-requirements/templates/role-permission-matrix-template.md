# Role / Permission Matrix

| Version | Status | Date |
|---------|--------|------|
| 0.1 | Draft | YYYY-MM-DD |

## 1. Roles
| ID | Role | Description | Typical user | Source |
|----|------|-------------|--------------|--------|
| ROLE-01 | System Admin | | | INT-05 |

## 2. Permission Matrix
Legend: **C** create · **R** read · **U** update · **D** delete · **A** approve · **–** none.
Scope: **All** (all records) · **Own** (records they own) · **Member** (projects they belong to).

| Feature / Action | Story | ROLE-01 | ROLE-02 | ROLE-03 | ROLE-04 | ROLE-05 |
|------------------|-------|---------|---------|---------|---------|---------|
| Project – create | US-xxx | C (All) | | | | |
| Project – view | US-xxx | R (All) | | | | |

## 3. Data-scope Rules
| ID | Rule |
|----|------|
| BRL-xxx | A Project Manager sees only projects where they are the PM or a member. |

## 4. Special Cases
<Delegation, temporary access, deactivated users, etc.>
