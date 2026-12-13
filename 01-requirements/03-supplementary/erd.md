# Entity Relationship Diagram (ERD) – Northwind PMS

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Logical ERD | 0.1 | Draft | 2026-12-10 | BA (Claude, sdd-supplementary-specs skill) | User stories US-001…US-031 (field tables), business-rules.md, workflows WF-01…WF-04 |

This is the **logical** model (business entities, keys and relationships). Physical types, indexes and
naming for PostgreSQL are decided in Step 5 (`04-system-design/database/`). Attribute details are in
`data-dictionary.md`.

## 1. Entity List
| ID | Entity | Description | Release | Key stories |
|----|--------|-------------|---------|-------------|
| TBL-01 | user | A person with an account and one system role | R1 | US-001…US-004 |
| TBL-02 | job_role | Job role (Developer, Designer, QA Engineer, Business Analyst, Project Manager) with its current hourly cost rate | R1 (rate R2) | US-003, US-026 |
| TBL-03 | client | A customer of the agency | R1 | US-005 |
| TBL-04 | project | A client project with code, dates, budget and lifecycle status | R1 | US-006…US-010 |
| TBL-05 | project_member | Membership of a user in a project, with add/remove dates | R1 | US-011 |
| TBL-06 | project_status_history | One row per project status change | R1 | US-007…US-010 |
| TBL-07 | milestone | A checkpoint of a project | R1 | US-012 |
| TBL-08 | task | A unit of work in a project | R1 | US-013…US-017 |
| TBL-09 | task_comment | A comment on a task | R1 | US-015 |
| TBL-10 | timesheet_week | One person's timesheet for one week | R1 | US-018, US-019, US-022 |
| TBL-11 | timesheet_block | The hours of one week for one project ("project block"), approved as a unit | R1 | US-019, US-020 |
| TBL-12 | time_entry | Hours on one task on one day | R1 | US-018 |
| TBL-13 | timesheet_approval_history | One row per approval or rejection of a block | R1 | US-020 |
| TBL-14 | audit_log | Audit entry for a key action | R1 | US-025 |
| TBL-15 | resource_allocation | Planned % of a person's week for a project | R2 | US-029, US-030 |
| TBL-16 | status_report | The PM's texts of a weekly client status report | R2 | US-031 |
| TBL-17 | job_role_rate_history | Historical hourly cost rates with validity dates (ASM-25) | R2 | US-026, US-027 |

## 2. Logical ERD
```mermaid
erDiagram
    JOB_ROLE ||--o{ USER : "is held by"
    JOB_ROLE ||--o{ JOB_ROLE_RATE_HISTORY : "has rates"
    CLIENT ||--o{ PROJECT : "orders"
    USER ||--o{ PROJECT : "manages (PM)"
    PROJECT ||--|{ PROJECT_MEMBER : "has"
    USER ||--o{ PROJECT_MEMBER : "is"
    PROJECT ||--|{ PROJECT_STATUS_HISTORY : "records"
    USER ||--o{ PROJECT_STATUS_HISTORY : "changes"
    PROJECT ||--o{ MILESTONE : "has"
    PROJECT ||--o{ TASK : "contains"
    MILESTONE |o--o{ TASK : "groups"
    USER |o--o{ TASK : "is assigned"
    TASK ||--o{ TASK_COMMENT : "has"
    USER ||--o{ TASK_COMMENT : "writes"
    USER ||--o{ TIMESHEET_WEEK : "owns"
    TIMESHEET_WEEK ||--o{ TIMESHEET_BLOCK : "splits into"
    PROJECT ||--o{ TIMESHEET_BLOCK : "receives"
    TIMESHEET_BLOCK ||--|{ TIME_ENTRY : "contains"
    TASK ||--o{ TIME_ENTRY : "is logged on"
    TIMESHEET_BLOCK ||--o{ TIMESHEET_APPROVAL_HISTORY : "records"
    USER ||--o{ TIMESHEET_APPROVAL_HISTORY : "decides"
    USER |o--o{ AUDIT_LOG : "performs"
    USER ||--o{ RESOURCE_ALLOCATION : "is allocated"
    PROJECT ||--o{ RESOURCE_ALLOCATION : "plans"
    PROJECT ||--o{ STATUS_REPORT : "reports"
    USER ||--o{ STATUS_REPORT : "updates"
    USER ||--o{ JOB_ROLE_RATE_HISTORY : "changes"
    USER |o--o{ TIMESHEET_BLOCK : "approves"

    USER {
        id id PK
        text email UK
        text full_name
        id job_role_id FK
        enum system_role
        enum status
    }
    JOB_ROLE {
        id id PK
        text name UK
        decimal hourly_cost_rate
    }
    CLIENT {
        id id PK
        text name
        enum status
    }
    PROJECT {
        id id PK
        text code UK
        text name
        id client_id FK
        id pm_id FK
        enum project_type
        date start_date
        date end_date
        decimal budget_hours
        decimal budget_amount
        enum status
    }
    PROJECT_MEMBER {
        id id PK
        id project_id FK
        id user_id FK
        datetime added_at
        datetime removed_at
    }
    PROJECT_STATUS_HISTORY {
        id id PK
        id project_id FK
        enum from_status
        enum to_status
        id changed_by FK
        datetime changed_at
        text reason
    }
    MILESTONE {
        id id PK
        id project_id FK
        text name
        date due_date
        enum status
        date achieved_at
    }
    TASK {
        id id PK
        id project_id FK
        id milestone_id FK
        id assignee_id FK
        text title
        enum priority
        enum status
        decimal estimate_hours
        date due_date
    }
    TASK_COMMENT {
        id id PK
        id task_id FK
        id author_id FK
        text body
    }
    TIMESHEET_WEEK {
        id id PK
        id user_id FK
        date week_start
        enum status
        datetime submitted_at
        boolean is_late
    }
    TIMESHEET_BLOCK {
        id id PK
        id timesheet_week_id FK
        id project_id FK
        enum status
        datetime submitted_at
        id approver_id FK
        datetime decided_at
        text decision_comment
    }
    TIME_ENTRY {
        id id PK
        id timesheet_block_id FK
        id task_id FK
        date work_date
        decimal hours
    }
    TIMESHEET_APPROVAL_HISTORY {
        id id PK
        id timesheet_block_id FK
        enum decision
        id decided_by FK
        datetime decided_at
        text comment
    }
    AUDIT_LOG {
        id id PK
        datetime occurred_at
        id user_id FK
        enum action
        text entity_type
        text entity_id
    }
    RESOURCE_ALLOCATION {
        id id PK
        id user_id FK
        id project_id FK
        date week_start
        integer percent
    }
    STATUS_REPORT {
        id id PK
        id project_id FK
        date week_start
        text risks_issues
        text next_week_plan
    }
    JOB_ROLE_RATE_HISTORY {
        id id PK
        id job_role_id FK
        decimal hourly_cost_rate
        datetime valid_from
    }
```

## 3. Relationship Notes
| Relationship | Cardinality | Optionality | Rule |
|--------------|-------------|-------------|------|
| job_role – user | 1 : N | Every user has exactly one job role | BRL-002 |
| client – project | 1 : N | Every project has one client; a client may have none | BRL-009, BRL-010 |
| user (PM) – project | 1 : N | Every project has exactly one PM, the creator | ASM-19 |
| project – project_member | 1 : N (≥ 1) | The PM is always a member | BRL-020, BRL-021 |
| user – project_member | 1 : N | One current membership per user and project | BRL-020 |
| project – project_status_history | 1 : N (≥ 1) | Created with the "Draft" row | BRL-019 |
| project – milestone | 1 : N | Optional | BRL-023 |
| milestone – task | 0..1 : N | A task may have no milestone; milestone must be in the same project | BRL-024 |
| user – task (assignee) | 0..1 : N | Optional; must be a current member when set | BRL-024 |
| task – task_comment | 1 : N | Optional | BRL-030 |
| user – timesheet_week | 1 : N | One week per user and Monday | BRL-031 |
| timesheet_week – timesheet_block | 1 : N | One block per project in which the user logged hours that week; a zero-hour week has none | BRL-036, BRL-040 |
| timesheet_block – time_entry | 1 : N (≥ 1) | One entry per task and day | BRL-055 |
| task – time_entry | 1 : N | Task must belong to the block's project | BRL-035 |
| timesheet_block – approval history | 1 : N | One row per decision | BRL-041 |
| project/user – resource_allocation | 1 : N | One row per user, project and week | BRL-051 |
| project – status_report | 1 : N | One row per project and week | BRL-053 |
| job_role – job_role_rate_history | 1 : N | One row per rate change | ASM-25 |
