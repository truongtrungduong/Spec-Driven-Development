# Data Dictionary

| Version | Status | Date |
|---------|--------|------|
| 0.1 | Draft | YYYY-MM-DD |

Logical types: Text(n), Integer, Decimal(p,s), Date, DateTime (UTC, ISO 8601), Boolean, Enum, Identifier, Email.

## TBL-xx – <Entity name>
**Description:** <business definition>
**Retention / PII:** <for example: kept 5 years after project close; contains PII: yes/no>

| # | Attribute | Logical type | Length | Mandatory | Default | Format / Allowed values | Unique | Description | PII | Source |
|---|-----------|--------------|--------|-----------|---------|-------------------------|--------|-------------|-----|--------|
| 1 | id | Identifier | – | Yes | system | – | Yes | Technical key | No | – |
| 2 | name | Text | 150 | Yes | – | 3–150 chars | Per project | | No | US-xxx |
| 3 | status | Enum | – | Yes | To Do | To Do, In Progress, Done (WF-xx) | No | | No | WF-xx |

## Code Lists
| List | Values | Used by |
|------|--------|---------|
