# Database Design – Northwind PMS (PostgreSQL 16)

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Physical database design | 0.1 | Draft | 2026-12-10 | Solution Architect (Claude, sdd-system-design skill) | erd.md, data-dictionary.md, business-rules.md, ADR-001, ADR-002 |

DDL: [`ddl/schema.sql`](ddl/schema.sql) · Seed: [`ddl/seed.sql`](ddl/seed.sql)

## 1. Logical → Physical Mapping
| TBL | Table | Notes |
|-----|-------|-------|
| TBL-01 | `"user"` | Quoted because `user` is reserved in PostgreSQL; Prisma model `User` with `@@map("user")` |
| TBL-02 | `job_role` | |
| TBL-03 | `client` | |
| TBL-04 | `project` | |
| TBL-05 | `project_member` | Partial unique index for the current membership |
| TBL-06 | `project_status_history` | |
| TBL-07 | `milestone` | |
| TBL-08 | `task` | Composite FK `(milestone_id, project_id)` enforces "same project" (BRL-024) |
| TBL-09 | `task_comment` | |
| TBL-10 | `timesheet_week` | |
| TBL-11 | `timesheet_block` | |
| TBL-12 | `time_entry` | |
| TBL-13 | `timesheet_approval_history` | |
| TBL-14 | `audit_log` | Trigger blocks UPDATE and DELETE |
| TBL-15 | `resource_allocation` | R2 |
| TBL-16 | `status_report` | R2 |
| TBL-17 | `job_role_rate_history` | R2 |

## 2. Type Mapping
| Logical type (data dictionary) | PostgreSQL |
|--------------------------------|------------|
| Identifier | `UUID DEFAULT gen_random_uuid()` |
| Text(n) | `VARCHAR(n)`; email in `user` is `CITEXT` (case-insensitive unique, BRL-001) |
| Integer | `SMALLINT` / `INTEGER` |
| Decimal(p,s) | `NUMERIC(p,s)` |
| Date | `DATE` (business date in UTC+7, NFR-021) |
| DateTime | `TIMESTAMPTZ` (stored in UTC) |
| Boolean | `BOOLEAN` |
| Enum | Native `ENUM` type (Prisma enums) |

## 3. Enum Codes ↔ UI Labels
| Enum type | DB code → UI label |
|-----------|--------------------|
| `system_role` | ADMIN → Admin · DIRECTOR → Director · PMO_MANAGER → PMO Manager · PROJECT_MANAGER → Project Manager · TEAM_MEMBER → Team Member |
| `record_status` | ACTIVE → Active · INACTIVE → Inactive |
| `project_type` | FIXED_PRICE → Fixed-price · TIME_AND_MATERIALS → Time & Materials |
| `project_status` | DRAFT → Draft · PENDING_APPROVAL → Pending Approval · ACTIVE → Active · ON_HOLD → On Hold · COMPLETED → Completed · CANCELLED → Cancelled |
| `milestone_status` | OPEN → Open · ACHIEVED → Achieved |
| `task_priority` | LOW → Low · MEDIUM → Medium · HIGH → High · URGENT → Urgent |
| `task_status` | TO_DO → To Do · IN_PROGRESS → In Progress · IN_REVIEW → In Review · DONE → Done |
| `week_status` | DRAFT → Draft · SUBMITTED → Submitted · FULLY_APPROVED → Fully approved |
| `block_status` | DRAFT → Draft · SUBMITTED → Submitted · APPROVED → Approved · REJECTED → Rejected |

The API uses the DB codes in JSON. The front end maps them to the labels above, and only there.

## 4. Where Each Rule Is Enforced
| Rule | DB (declarative) | API service |
|------|------------------|-------------|
| BRL-001 unique email | `CITEXT UNIQUE` | Friendly MSG-009 before insert |
| BRL-005 lockout | CHECK 0–5 | Lock logic |
| BRL-011 project code | UNIQUE + CHECK pattern | Generated in a transaction with `pg_advisory_xact_lock` per year: `max(NNN)+1` |
| BRL-013 end ≥ start | CHECK | MSG-019 |
| BRL-014 budgets > 0 | CHECK | |
| BRL-015 transitions | – | State machine (WF-01) |
| BRL-016 reason | CHECK on history | MSG-025 |
| BRL-020 one current membership | Partial UNIQUE index | MSG-030 |
| BRL-024 milestone same project; estimate steps | Composite FK; CHECK | Assignee is a current member |
| BRL-031 week starts Monday | CHECK `isodow = 1` | |
| BRL-033 0.25 steps, ≤ 12 per entry | CHECK | Day total across projects ≤ 12 (MSG-042) |
| BRL-034, BRL-035, BRL-037, BRL-056 | – | Service checks |
| BRL-038 rejection comment | CHECK on block and history | |
| BRL-046 audit immutable | Trigger | `AuditService` in the same transaction |
| BRL-051 1–100 % | CHECK | Over-100 % warning (MSG-057) |
| BRL-055 one entry per task and day | UNIQUE | Upsert |

## 5. Technical Additions (not in the ERD)
These are allowed by `04-system-design/CLAUDE.md`, because each one is justified.

| Item | Why |
|------|-----|
| `created_at`, `created_by`, `updated_at`, `updated_by` | Standard audit columns, for support and troubleshooting |
| `"user".token_version` | Invalidates tokens on sign-out (ADR-002) |
| `email_outbox` (T-01) | Retries failed sends at least 3 times (NFR-017) and keeps sending decoupled from the transaction |
| Extension `citext` | Case-insensitive unique email (BRL-001) |

**No soft delete:** users, projects and clients are never physically deleted where rules forbid it (BRL-003, BRL-009, BRL-018). Status fields cover deactivation instead. Tasks (BRL-029) and comments (BRL-030) are physically deleted, as the stories require.

## 6. Indexes Derived from Story Filters and Sorts
| Index | Supports |
|-------|----------|
| `ix_project_status`, `ix_project_pm`, `ix_project_client` | Project list filters (US-010), portfolio (US-021) |
| `ix_member_user` | "Projects I am a member of", data scope (BRL-008) |
| `ix_task_project_status`, `ix_task_assignee`, `ix_task_due` | Task board (US-014), My tasks (US-017), overdue (BRL-027) |
| `ix_week_start_status` | Compliance report (US-022) |
| `ix_block_project_status` | Approvals queue (US-020) |
| `ix_audit_*` | Audit log filters (US-025) and 5-year growth (NFR-007) |
| `ix_allocation_week` | Allocation grid (US-029, US-030) |

## 7. Backup and Retention
- Nightly `pg_dump -Fc` at 01:00 UTC+7, with 30 daily copies kept off-server (NFR-005). Restore drill before go-live (NFR-006).
- No purge job: data is kept for at least 5 years (NFR-007).
