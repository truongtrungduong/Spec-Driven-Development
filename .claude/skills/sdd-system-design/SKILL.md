---
name: sdd-system-design
description: SDD Step 5. Produces the 3-layer system design – architecture overview and ADRs, PostgreSQL physical design and DDL (schema.sql, seed.sql), contract-first OpenAPI 3.0 spec for the NestJS API with Swagger, sequence diagrams, and the React front-end design with screen-to-API mapping. Use when the user asks for architecture, database design, DDL, API design, OpenAPI/Swagger contract or front-end design.
---

# SDD Step 5 – System design

## Inputs
All of `01-requirements/` and `03-ui-prototype/`. Conventions in `04-system-design/CLAUDE.md`.

## Order of work and outputs (`04-system-design/`)
1. **ADR-001 tech stack** (`adr/ADR-001-tech-stack.md`): PostgreSQL 16, NestJS 10 + Prisma, React 18 + Vite; local deployment. Add ADRs for auth (JWT), the error model, and pagination.
2. **`architecture-overview.md`**: C4 context and container diagrams (Mermaid), a layer responsibilities table, the local deployment view (ports 5432/3000/5173), and cross-cutting concerns: authentication, authorisation (RolesGuard + data scope), validation, error handling, logging, audit, CORS, configuration.
3. **`database/database-design.md` + `ddl/schema.sql` + `ddl/seed.sql`**:
   - One table per TBL-xx, with columns from the data dictionary (map the logical types to PostgreSQL types).
   - PK/FK, UNIQUE, CHECK (statuses = workflow states, rule constraints), indexes for the list filters and sorts in the stories.
   - `COMMENT ON` for each table (TBL-xx) and column.
   - Seed data: roles, one user per role, two demo projects with tasks.
4. **`backend/api-design.md` + `backend/openapi.yaml`**:
   - Derive the resources from the entities and the operations from the story actions and screen-to-API needs.
   - Each operation: `operationId`, `tags`, `x-spec-id: API-xxx`, `x-stories`, request/response schemas with validation from the data dictionary, error responses using the shared `Error` schema, and `security`.
   - List endpoints with pagination, sort and filters.
5. **`backend/sequence-diagrams.md`**: login, one create flow, one workflow transition, and one permission-denied flow.
6. **`frontend/frontend-design.md`**: routes (one per SCR-xx), the component tree using design-system components, state management (TanStack Query), auth handling, the API client typed from `openapi.yaml`, and form validation.
7. **`frontend/screen-to-api-mapping.md`**: `SCR-xx | UI action | API-xxx | Method & path | Notes`.
8. Update each story's Traceability section with its API-xxx.

## Validation
- Run `schema.sql` against a scratch database if PostgreSQL is available (`psql -f`); otherwise review it carefully.
- Check that the OpenAPI document is valid YAML and OpenAPI 3.0 (for example `npx @redocly/cli lint`, if the user allows it).
- Coverage: every story action → an API; every API → a story; every screen → a route.
