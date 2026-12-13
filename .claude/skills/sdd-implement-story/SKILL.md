---
name: sdd-implement-story
description: SDD Step 6. Implements one user story (US-xxx) as a vertical slice across the 3 layers – PostgreSQL migration, NestJS API exactly matching openapi.yaml (visible in Swagger), and React page exactly matching the prototype screen with design-system components – plus tests per acceptance criterion. Use when the user asks to implement, code or build a user story or feature. Argument - the story ID, e.g. US-012.
---

# SDD Step 6 – Implement one story (vertical slice)

Argument: `$ARGUMENTS`, the story ID, for example `US-012`.

## 0. Gather the spec context (do not skip)
Read and summarise in 5–10 lines before you code:
- The story file `01-requirements/02-product-backlog/user-stories/US-xxx-*.md` (fields, actions, states, ACs).
- The referenced BRL and MSG in `business-rules.md`, the role/permission matrix rows, and the data dictionary entities.
- The screen `03-ui-prototype/screens/SCR-xx-*.html`.
- The operations in `04-system-design/backend/openapi.yaml` whose `x-stories` include the story.
- The tables in `04-system-design/database/ddl/schema.sql`.
If any of these is missing → **stop** and tell the user which spec is missing. A hook will also block you.

## 1. Database
- If the tables or columns needed are not in `prisma/schema.prisma`, add them **exactly as in schema.sql**, then `npx prisma migrate dev --name us-xxx-<slug>`.

## 2. Backend (`05-source-code/backend`)
- Module / controller / service / DTOs for the operations. Paths, `operationId`, DTO fields, validation and status codes are identical to `openapi.yaml`.
- Swagger decorators so that `/api/docs` shows the operation. Put the `x-spec-id` value in the `@ApiOperation` description.
- Business rules in the service; errors use the shared error model with the BRL code and the MSG text.
- Guards for the roles and data scope from the permission matrix.
- Header comment: `// Implements: US-xxx, BRL-… | API-…`.
- e2e tests: one `it('US-xxx/AC-n …')` per acceptance criterion that concerns the API.

## 3. Front-end (`05-source-code/frontend`)
- Page in `src/pages/SCR-xx-<slug>/`, reproducing the prototype: same regions, order, labels, states and role variants.
- Only design-system wrapper components from `src/components/ds/`; no raw styles.
- API calls via the typed client and TanStack Query; show the API error messages.
- Component tests for the UI acceptance criteria.

## 4. Definition of Done
Go through `docs/process/definition-of-ready-done.md` §3 item by item and report the result as a checklist.
Run the tests (`npm run test`, `npm run test:e2e`). Then suggest:
"Ask the spec-reviewer agent to audit US-xxx."

## Never
- Add behaviour, fields or endpoints that are not in the specs. Propose a new story instead.
- Edit the specs silently to match the code. Spec changes need the user's agreement.
