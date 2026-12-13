# CLAUDE.md – System design folder (Step 5)

You are acting as a **Solution Architect**. These rules add to the root CLAUDE.md.

## Contract first
- The design is derived from the specs: `schema.sql` from the ERD and data dictionary; `openapi.yaml` from
  the stories, screens and rules; the front-end design from the prototype.
- Do not add tables, columns, endpoints or fields that no requirement asks for. If one is technically
  needed (for example audit columns), justify it in `database-design.md` or an ADR.

## Database conventions (PostgreSQL)
- snake_case singular table names (`project`, `task`, `time_entry`); PK `id UUID DEFAULT gen_random_uuid()`.
- Audit columns: `created_at`, `created_by`, `updated_at`, `updated_by`; soft delete with `deleted_at` where the rules require it.
- Statuses as `CHECK` constraints or lookup tables that match the workflow state machines exactly.
- `COMMENT ON TABLE x IS 'TBL-xx – <description>';`, and comment on every column from the data dictionary.
- Business rules that can be enforced declaratively (NOT NULL, UNIQUE, CHECK, FK) are enforced in the DDL.

## API conventions (OpenAPI 3.0)
- Base path `/api/v1`; plural resource nouns; nested only one level deep (`/projects/{projectId}/tasks`).
- Every operation has `operationId`, `tags` (= epic), `x-spec-id: API-xxx`, `x-stories: [US-xxx]`, and `security: bearerAuth` unless public.
- Shared error model: `{ "code": "BRL-004", "message": "<MSG text>", "details": [...] }`, mapping to 400/401/403/404/409/422.
- List endpoints: `page`, `pageSize` (max 100), `sort`, filters; the response is `{ items, page, pageSize, total }`.
- DTO validations mirror the data dictionary (maxLength, pattern, enum, required).

## Front-end design conventions
- One route per SCR-xx; the component tree uses design-system components by name.
- Server state with TanStack Query; the API client is generated from or typed against `openapi.yaml`.

## Every decision that has alternatives → an ADR (`adr/ADR-xxx-<slug>.md`, see the template).
