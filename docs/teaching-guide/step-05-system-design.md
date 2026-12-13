# Step 5 – System Design (3-Layer Architecture)

## Objective
Translate the requirements and the prototype into a technical design for three layers: **local PostgreSQL**,
a **separately deployed NestJS API with Swagger**, and a **React front-end** that follows the prototype.

## Inputs
- All requirement documents (Steps 1–3) and the UI prototype (Step 4).

## Outputs (in `04-system-design/`)
| Artifact | Content |
|----------|---------|
| `architecture-overview.md` | C4 context and container diagrams, layers, local deployment view, cross-cutting concerns (auth, logging, errors) |
| `adr/ADR-xxx-*.md` | Decisions: tech stack, auth (JWT), ORM (Prisma), API style (REST), pagination |
| `database/database-design.md` | Physical model: types, PK/FK, indexes, constraints, audit columns, soft delete |
| `database/ddl/schema.sql`, `seed.sql` | Runnable PostgreSQL DDL plus seed data (roles, demo users and projects) |
| `backend/api-design.md` | Resource model, URL conventions, auth, error model, pagination and filtering, versioning |
| `backend/openapi.yaml` | **Contract-first** OpenAPI 3.0 spec; every operation has `x-spec-id` and `x-stories` |
| `backend/sequence-diagrams.md` | Key flows (login, create task, approve timesheet) |
| `frontend/frontend-design.md` | Routes (= SCR-xx), component tree mapped to DS components, state management, API client |
| `frontend/screen-to-api-mapping.md` | SCR-xx × action → API-xxx |

## Activities
1. Write ADR-001 (tech stack) and the architecture overview.
2. Turn the ERD and data dictionary into physical tables, and write `schema.sql`.
3. Derive the API resources from the stories and screens. Write `openapi.yaml`, including DTOs, validation and errors.
4. Map each screen action to an API operation.
5. Design the front-end routes and components to mirror the prototype one-to-one.

## Checklist
- [ ] `schema.sql` runs on an empty PostgreSQL database without errors.
- [ ] `openapi.yaml` validates; every operation has `x-spec-id` and `x-stories`.
- [ ] Every screen action has an API mapping; no API exists without a story.
- [ ] Business rules are assigned to a layer (DB constraint, API validation or UI hint).
- [ ] Permission checks are designed in the API (guards), not only in the UI.

## Claude Code in this step
| Feature | How it is used |
|---------|----------------|
| CLAUDE.md | `04-system-design/CLAUDE.md`: contract-first rules, naming conventions |
| Skill | `sdd-system-design`: ordered procedure, ADR → DB → API → FE |
| Subagent | `solution-architect` designs; `spec-reviewer` checks API ↔ stories and DDL ↔ data dictionary |
| Hook | `guard-step-order` blocks design files before the ERD and backlog exist |
| Command | `/trace US-012` shows story → screen → API → table |

**Example prompt:** `Ask the solution-architect agent to produce openapi.yaml for EP-02 using the sdd-system-design skill.`

## Student exercise
Pick one acceptance criterion and point to the exact place in the design that guarantees it: a DB
constraint, an API validation or a UI rule.
