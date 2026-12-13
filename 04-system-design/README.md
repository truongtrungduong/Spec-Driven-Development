# 04-system-design – 3-Layer System Design (Step 5)

| Path | Content |
|------|---------|
| `architecture-overview.md` | C4 context/container diagrams, local deployment view, cross-cutting concerns |
| `adr/` | Architecture Decision Records (`ADR-001-tech-stack.md`, …). Template: `adr/ADR-000-template.md` |
| `database/database-design.md` | Physical data model, indexes, constraints, audit and soft-delete policy |
| `database/ddl/schema.sql` | Runnable PostgreSQL DDL (tables carry `COMMENT ... IS 'TBL-xx'`) |
| `database/ddl/seed.sql` | Seed data: roles, demo users, demo projects |
| `backend/api-design.md` | REST conventions, auth (JWT), error model, pagination and filtering |
| `backend/openapi.yaml` | **Contract-first** OpenAPI 3.0 spec, the source of truth for Swagger |
| `backend/sequence-diagrams.md` | Mermaid sequence diagrams for the key flows |
| `frontend/frontend-design.md` | Routes, component tree (DS components), state management, API client |
| `frontend/screen-to-api-mapping.md` | SCR-xx × user action → API-xxx |

## Layers

| Layer | Technology | Runs on |
|-------|-----------|---------|
| Database | PostgreSQL 16 (local) | `localhost:5432`, DB `pms` |
| Backend API | NestJS 10 + Prisma, separate server | `localhost:3000`, Swagger UI `/api/docs`, JSON `/api/docs-json` |
| Front-end | React 18 + Vite + TypeScript, design system | `localhost:5173` |

## Inputs
Steps 1–4 artifacts. **Next step** → [05-source-code](../05-source-code/).
