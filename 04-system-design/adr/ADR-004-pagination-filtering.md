# ADR-004 – Pagination, sorting and filtering of lists

| Status | Date | Deciders |
|--------|------|----------|
| Accepted | 2026-12-10 | Solution Architect |

## Context
- List screens (projects, users, clients, my tasks, approvals, portfolio) have filters and sorts in the stories.
- Volumes are small (NFR-018), but timesheet data grows over 5 years (NFR-007).

## Options considered
| Option | Pros | Cons |
|--------|------|------|
| A. Offset pagination `page`/`pageSize` + `sort=field,-field` + named filter params | Simple; matches page-number UI controls; total count available | Slower on very large tables (not the case here) |
| B. Cursor pagination | Stable for infinite scroll; fast | No "page 3 of 10"; more complex |

## Decision
We choose **Option A**:
- Request:
  - `page` (default 1);
  - `pageSize` (default 20, max 100);
  - `sort` (comma-separated; `-` prefix means descending; only fields documented per endpoint);
  - filters as plain query parameters, for example `status=Active&clientId=…`.
- Response: `{ items: [...], page, pageSize, total }`.
- Unknown sort fields → 400 `VALIDATION`.
- Small fixed lists (job roles, project members, milestones of one project, a task's comments) are returned without pagination as `{ items }`.

## Consequences
- Positive:
  - Uniform for every list.
  - The front end has one generic table hook.
- Negative / trade-offs:
  - List filters and sorts need matching indexes (database-design.md §6).

## Related
Requirements: NFR-001, NFR-018, US-003, US-005, US-010, US-017, US-020, US-021 · Other ADRs: ADR-001
