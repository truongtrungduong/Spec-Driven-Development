# 05-source-code/database – Local PostgreSQL

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Local database setup | 0.1 | Draft | 2026-12-10 | Claude (Step 6) | 04-system-design/database/ddl/schema.sql, seed.sql, NFR-021 |

## Current Deployment
| Item | Value |
|------|-------|
| Server | Local PostgreSQL 18.0 (`C:\Program Files\PostgreSQL\18`), `localhost:5432` |
| Database | `pms` (UTF8), time zone `Asia/Ho_Chi_Minh` (UTC+7, NFR-021) |
| Account | `postgres` (local development only) |
| Schema | `04-system-design/database/ddl/schema.sql`: 17 tables TBL-01…TBL-17 + technical T-01 `email_outbox` |
| Seed | `04-system-design/database/ddl/seed.sql`: 7 demo users (password `Northwind2027`), 3 clients, 2 projects, 6 tasks, 1 approved week |

ADR-001 names PostgreSQL 16. The schema uses only features available since PostgreSQL 13, so version 18 is compatible.

## Re-deploy from Scratch (PowerShell)
```powershell
$env:PGPASSWORD = "postgres"
$psql = "C:\Program Files\PostgreSQL\18\bin\psql.exe"
& $psql -h localhost -U postgres -d postgres -c "DROP DATABASE IF EXISTS pms;"
& $psql -h localhost -U postgres -d postgres -c "CREATE DATABASE pms ENCODING 'UTF8' TEMPLATE template0;"
& $psql -h localhost -U postgres -d postgres -c "ALTER DATABASE pms SET timezone TO 'Asia/Ho_Chi_Minh';"
& $psql -h localhost -U postgres -d pms -v ON_ERROR_STOP=1 -f ..\..\04-system-design\database\ddl\schema.sql
& $psql -h localhost -U postgres -d pms -v ON_ERROR_STOP=1 -f ..\..\04-system-design\database\ddl\seed.sql
```

The back end connects with `DATABASE_URL=postgresql://postgres:<password>@localhost:5432/pms`, set in `05-source-code/backend/.env`, which is never committed.

## Verification Done (2026-12-10)
| Check | Result |
|-------|--------|
| schema.sql and seed.sql run with `ON_ERROR_STOP` | OK |
| Every table carries its `TBL-xx` comment | OK (18 tables) |
| Hours not in 0.25 steps rejected (BRL-033) | Rejected by `time_entry_hours_check` |
| End date before start date rejected (BRL-013) | Rejected by `ck_project_dates` |
| Audit log update blocked (BRL-046) | Rejected by trigger |
| Duplicate current membership rejected (BRL-020) | Rejected by `uq_member_current` |
| Email unique regardless of letter case (BRL-001) | Rejected by `user_email_key` |
| Demo password verifies against its bcrypt hash | OK |
