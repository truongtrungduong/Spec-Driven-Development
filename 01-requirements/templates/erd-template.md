# Entity Relationship Diagram (ERD)

| Version | Status | Date |
|---------|--------|------|
| 0.1 | Draft | YYYY-MM-DD |

## 1. Entity List
| ID | Entity | Description | Key stories |
|----|--------|-------------|-------------|
| TBL-01 | user | | |

## 2. Logical ERD
```mermaid
erDiagram
    USER ||--o{ PROJECT_MEMBER : "is"
    PROJECT ||--o{ PROJECT_MEMBER : "has"
    PROJECT ||--o{ TASK : "contains"
    USER ||--o{ TASK : "is assigned"

    PROJECT {
        uuid id PK
        string code UK
        string name
        string status
    }
```

## 3. Relationship Notes
| Relationship | Cardinality | Optionality | Rule |
|--------------|-------------|-------------|------|
