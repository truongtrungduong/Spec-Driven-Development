# Northwind PMS – Backend API (NestJS)

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Backend README | 0.1 | Draft | 2026-12-10 | Claude (Step 6) | openapi.yaml, api-design.md, ADR-001…ADR-004 |

Implements the 62 operations API-001…API-062 of [`openapi.yaml`](../../04-system-design/backend/openapi.yaml).
Swagger UI: `/api/docs`, JSON: `/api/docs-json`.

## Configuration (`.env`, never committed)
| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` | `postgresql://postgres:<password>@localhost:5432/pms` |
| `JWT_SECRET` | Long random string (ADR-002) |
| `PORT` | Default 3000 |
| `CORS_ORIGIN` | Comma-separated web origins, default `http://localhost:5173` |
| `JOBS_ENABLED` | `true` runs the reminder, budget and email-outbox jobs (US-024, US-025, US-028) |

## Structure
| Folder | Content |
|--------|---------|
| `src/common` | Error model (ADR-003), MSG catalogue, validation pipe, auth guard (ADR-002), paging (ADR-004), time helpers (UTC+7) |
| `src/modules/core` | Audit (BRL-046), notifications outbox, data-scope checks (BRL-008) |
| `src/modules/auth, users, clients, projects, tasks, timesheets, reports` | One module per resource group (epics EP-01…EP-11) |
| `prisma/schema.prisma` | Introspected from the database built by `schema.sql` (`npm run prisma:pull`) |
| `test/api.e2e-spec.ts` | 39 e2e tests named `US-xxx/AC-n` |

## Commands
`npm run build` · `npm start` · `npm run start:dev` · `npm run test:e2e` · `npm run prisma:pull`
