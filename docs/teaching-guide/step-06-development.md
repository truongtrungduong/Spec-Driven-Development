# Step 6 – Development

## Objective
Implement the system **story by story** from the design specs: database → API → UI. Every line of code
traces back to a spec.

## Inputs
- `04-system-design/*` (DDL, OpenAPI, FE design), the UI prototype, the design system and the user stories.

## Outputs
- `05-source-code/database/`: local PostgreSQL setup (docker-compose or native install notes).
- `05-source-code/backend/`: NestJS + Prisma API on port 3000, Swagger at `/api/docs`.
- `05-source-code/frontend/`: React + Vite app on port 5173.

## Activities
1. **Bootstrap once:** set up the database, scaffold NestJS (with Swagger and a Prisma schema matching `schema.sql`), scaffold React (with the design system wired in).
2. **For each story** (vertical slice):
   1. Read the story, its screens, its APIs and its rules.
   2. Write the migration if needed.
   3. Implement the API (controller, DTO, service, guard), matching `openapi.yaml` exactly.
   4. Implement the UI screen, matching the prototype exactly, with DS components.
   5. Write a test for each acceptance criterion.
   6. Check the Definition of Done.
3. Open Swagger and exercise the endpoints by hand.

## Checklist (per story)
- [ ] Swagger shows the endpoints with the same paths, schemas and status codes as `openapi.yaml`.
- [ ] Rules enforced server-side; permissions enforced by guards.
- [ ] UI pixel-faithful to the prototype; no hard-coded styles.
- [ ] Tests named `US-xxx/AC-n` pass.

## Claude Code in this step
| Feature | How it is used |
|---------|----------------|
| CLAUDE.md | `05-source-code/backend/CLAUDE.md` and `frontend/CLAUDE.md`, loaded per folder |
| Skill | `sdd-implement-story`: the vertical-slice procedure for one US-xxx |
| Hook | `guard-step-order`: **no design, no code**. Blocks backend code if `openapi.yaml`/`schema.sql` are missing, and any code that cites a US-xxx that does not exist |
| Hook | `lint-design-tokens` keeps the front-end on design tokens |
| Hook | `sync-openapi-check` (Stop): if backend code changed after `openapi.yaml`, Claude must confirm that the contract still matches before it finishes |
| Subagent | `spec-reviewer` audits the finished slice against the story, the prototype and the contract |
| Settings | `permissions` pre-allow `npm`, `npx prisma`, `psql`; deny reading `.env` |

**Example prompt:** `Use the sdd-implement-story skill to implement US-012.`

## Student exercise
Ask Claude to "add a priority filter to the task list" when no story asks for it. What does Claude do?
(Expected: it refuses to code, because of root CLAUDE.md rule #1, and proposes a new story instead.)
