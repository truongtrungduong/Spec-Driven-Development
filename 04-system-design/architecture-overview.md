# Architecture Overview – Northwind PMS

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Architecture overview | 0.1 | Draft | 2026-12-10 | Solution Architect (Claude, sdd-system-design skill) | BRD, non-functional-requirements.md, role-permission-matrix.md, ADR-001…ADR-004 |

## 1. System Context (C4 level 1)
```mermaid
flowchart LR
    subgraph People
        A[Admin]
        D[Director]
        PMO[PMO Manager]
        PM[Project Manager]
        TM[Team Member]
    end
    PMS[[Northwind PMS]]
    SMTP[(Microsoft 365<br/>SMTP relay)]
    A & D & PMO & PM & TM -->|HTTPS, browser| PMS
    PMS -->|emails: events, reminders<br/>NFR-017| SMTP
```

## 2. Containers (C4 level 2)
```mermaid
flowchart LR
    U[Browser<br/>Chrome / Edge] -->|HTTPS :5173 dev / :443 prod| FE[Front end<br/>React 18 + Vite + TS<br/>design system]
    FE -->|REST/JSON, Bearer JWT<br/>/api/v1| BE[Back-end API<br/>NestJS 10 + Prisma<br/>Swagger /api/docs]
    BE -->|SQL, Prisma :5432| DB[(PostgreSQL 16<br/>database pms)]
    BE -->|SMTP| MAIL[(M365 SMTP relay)]
    SCH["Scheduler<br/>@nestjs/schedule in API process"] -.-> BE
```

## 3. Layer Responsibilities
| Layer | Responsibilities | Not responsible for |
|-------|------------------|---------------------|
| Front end | Screens SCR-xx as in the prototype; design-system components; client-side validation (same rules as the DTOs, for fast feedback); routing; caching of server state | Final validation, authorisation decisions, business calculations |
| Back-end API | Authentication (ADR-002); authorisation by role and data scope (NFR-022); validation (DTOs); business rules (BRL-xxx); workflows (WF-01…WF-04); audit (BRL-046); emails and scheduled jobs (reminders US-024, late marks, budget warning US-028); OpenAPI/Swagger | Rendering |
| Database | Persistence; declarative integrity (PK, FK, UNIQUE, CHECK, NOT NULL); 5-year retention (NFR-007); nightly backup (NFR-005) | Workflow logic |

## 4. Back-End Modules (one per epic)
| NestJS module | Epic | Main tables |
|---------------|------|-------------|
| `auth` | EP-01 | TBL-01 |
| `users`, `job-roles` | EP-01, EP-09 | TBL-01, TBL-02, TBL-17 |
| `clients` | EP-02 | TBL-03 |
| `projects` (incl. members, status history) | EP-03 | TBL-04, TBL-05, TBL-06 |
| `milestones`, `tasks`, `comments` | EP-04 | TBL-07, TBL-08, TBL-09 |
| `timesheets` (weeks, blocks, entries, approvals) | EP-05 | TBL-10…TBL-13 |
| `portfolio`, `reports` | EP-06, EP-09, EP-11 | read models; TBL-16 |
| `notifications` (email + scheduler) | EP-07 | – |
| `audit` | EP-08 | TBL-14 |
| `allocations` | EP-10 | TBL-15 |

## 5. Local Deployment View
| Process | Command (see 05-source-code/README.md) | Port |
|---------|-----------------------------------------|------|
| PostgreSQL 16 | Local service (or Docker `postgres:16`) | 5432, DB `pms` |
| API | `npm run start:dev` in `05-source-code/backend` | 3000 – Swagger `http://localhost:3000/api/docs` |
| Front end | `npm run dev` in `05-source-code/frontend` | 5173, proxy `/api` → 3000 |

In production (NFR-019), the three processes run on the agency's Linux VM behind nginx with TLS (NFR-008), and the front end is served as static files.

## 6. Cross-Cutting Concerns
| Concern | Design | Requirement |
|---------|--------|-------------|
| Authentication | JWT bearer, 30-minute sliding inactivity, token version for logout (ADR-002) | NFR-009, BRL-005, BRL-006 |
| Authorisation | `@Roles()` decorator + `RolesGuard` per endpoint, then a **data-scope** check in the service (Directors and PMO Managers see all projects; PMs and Team Members only projects they are a current member of; only the project's PM changes it; the Admin sees no projects, BRL-008, BRL-017), per role-permission-matrix.md | NFR-022 |
| Validation | `class-validator` DTOs that mirror the data dictionary; global `ValidationPipe` (whitelist, forbidNonWhitelisted) | data-dictionary.md |
| Errors | Global exception filter → `{ code, message, messageId, details }` (ADR-003) | MSG catalogue |
| Audit | `AuditService.record(action, entity, details)` called in the same transaction as the audited change | BRL-046, NFR-011 |
| Time zone | Stored in UTC (`timestamptz`); business dates (`date`) and deadlines computed in `Asia/Ho_Chi_Minh` (UTC+7) | NFR-021 |
| Email | `notifications` module, nodemailer over SMTP, outbox with retry (3 attempts) | NFR-017, US-023 |
| Scheduled jobs | `@nestjs/schedule` cron in UTC+7: Friday 15:00 and Monday 09:00 reminders (BRL-045), hourly budget-warning check (BRL-050), email outbox sender every minute. "Late", "Overdue" and "overdue task" are computed when read (BRL-027, BRL-036, BRL-039), not by jobs | US-024, US-028 |
| Logging | Structured JSON logs (request id, user id, duration) | NFR-001 monitoring |
| CORS | Allowed origin = front-end URL from configuration | NFR-008 |
| Configuration | `.env` (never committed): `DATABASE_URL`, `JWT_SECRET`, `SMTP_*`, `FRONTEND_ORIGIN` | NFR-019 |
| API documentation | `@nestjs/swagger` at `/api/docs`; `openapi.yaml` is the contract, and the generated JSON must match it | NFR-020 |
