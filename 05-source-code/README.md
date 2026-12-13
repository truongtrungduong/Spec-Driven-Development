# 05-source-code – Development (Step 6)

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Source code overview and run guide | 0.2 | Draft | 2026-12-10 | Claude (Step 6) | ADR-001…ADR-005, openapi.yaml, frontend-design.md, 03-ui-prototype |

```
05-source-code/
├── database/   # local PostgreSQL setup notes (schema.sql + seed.sql from 04-system-design)
├── backend/    # NestJS 10 + Prisma API      → http://localhost:3000/api/v1, Swagger: /api/docs
└── frontend/   # React 18 + Vite + TS SPA     → http://localhost:5173 (ACME Expense DS)
```

## Prerequisites
- Node.js 20 LTS or later (tested with Node 24), npm 10
- Local PostgreSQL (tested with 18.0), database `pms` deployed as in [database/README.md](database/README.md)

## Run locally (PowerShell)
```powershell
# 1. Database – once, see database/README.md (schema.sql + seed.sql into database "pms")

# 2. Backend API (separate server)
cd 05-source-code/backend
copy .env.example .env        # then set DATABASE_URL and a long random JWT_SECRET
npm install
npm run prisma:pull           # optional: re-introspect after a schema.sql change
npm run build ; npm start     # or: npm run start:dev
# → http://localhost:3000/api/docs (Swagger UI)

# 3. Front-end
cd ../frontend
npm install
npm run dev                   # → http://localhost:5173
```
Sign in with a seed account, for example `pm@northwind.example`, `director@…`, `pmo@…`, `admin@…`, `dev@…` (password `Northwind2027`).

**Other ports.** If 3000 or 5173 are taken, start the API with `PORT=<p>` and `CORS_ORIGIN=http://localhost:<web>`, and the web app with
`VITE_API_URL=http://localhost:<p>/api/v1 npx vite --port <web>` (environment variables win over `.env`).

## Tests
| Layer | Command | Result (2026-12-10) |
|-------|---------|---------------------|
| Backend e2e (supertest, real database) | `cd backend ; npm run test:e2e` | 39 / 39 passed |
| Front-end unit (Vitest + Testing Library) | `cd frontend ; npm test` | 8 / 8 passed |
| Front-end type check and build | `cd frontend ; npm run build` | OK |
| Design-token lint (`.claude/hooks/lint-design-tokens.js`) on all `frontend/src` files | manual run | 0 findings |
| Smoke test: 28 route visits across the 5 roles, all 22 screens, in headless Edge | CDP script | every route renders, 0 console errors |

Test names follow `US-xxx/AC-n`. The full mapping is in `06-verification/traceability-matrix.md`.

## Rules
- The backend follows `04-system-design/backend/openapi.yaml`; the front-end follows `03-ui-prototype/screens/`.
- Layer rules: [backend/CLAUDE.md](backend/CLAUDE.md), [frontend/CLAUDE.md](frontend/CLAUDE.md).
- Never commit `.env` files.
