# ADR-001 – Technology stack for the 3-layer PMS

| Status | Date | Deciders |
|--------|------|----------|
| Accepted | 2026-12-10 | Solution Architect, IT Manager (INT-05) |

## Context
- NFR-019: runs on the agency's own Linux server, no public cloud.
- NFR-020: PostgreSQL 16, a REST/JSON back end and a React front end; the API is documented with Swagger.
- NFR-016: the front end must use the company design system.
- NFR-001, NFR-002, NFR-018: 40 concurrent users, 20 projects × 300 tasks, 95 % of responses < 2 s. These are modest volumes.
- The team knows TypeScript (INT-05 §2). One language end to end makes the code easier to maintain.

## Options considered
| Option | Pros | Cons |
|--------|------|------|
| A. NestJS 10 + Prisma + PostgreSQL 16; React 18 + Vite + TypeScript | One language (TypeScript); NestJS has built-in Swagger (`@nestjs/swagger`), guards and validation pipes; Prisma gives typed queries and migrations | Prisma has less control over complex SQL (raw SQL is still possible) |
| B. Express + TypeORM; React | Small and flexible | More hand-written plumbing for guards, validation and Swagger |
| C. ASP.NET Core + EF Core; React | Mature, fast | Two languages; the IT team prefers Node (INT-05 §2) |

## Decision
We choose **Option A**:
- **Database:** PostgreSQL 16, local, database `pms`, port 5432. Schema defined in `database/ddl/schema.sql`. Prisma migrations in the code are generated from it.
- **Back end:** NestJS 10 + Prisma 5, REST/JSON under `/api/v1`, port 3000. Swagger UI at `/api/docs`, contract in `backend/openapi.yaml`.
- **Front end:** React 18 + Vite + TypeScript + React Router 6 + TanStack Query 5, port 5173, design-system components only.
- **Deployment:** three separately started processes, so each layer can be deployed alone. In production, a reverse proxy (nginx) terminates HTTPS (NFR-008).

## Consequences
- Positive:
  - Typed contract end to end.
  - Swagger comes almost for free.
  - Students see the same language in every layer.
- Negative / trade-offs:
  - `schema.sql` and `schema.prisma` must be kept in step. The `sync-openapi-check` hook and code review cover that.
- Follow-up actions:
  - ADR-002 authentication.
  - ADR-003 error model.
  - ADR-004 pagination and filtering.

## Related
Requirements: NFR-016, NFR-019, NFR-020 · Other ADRs: ADR-002, ADR-003, ADR-004
