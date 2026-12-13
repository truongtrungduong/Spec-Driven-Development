# Northwind PMS – Front-end (React + Vite)

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Front-end README | 0.1 | Draft | 2026-12-10 | Claude (Step 6) | frontend-design.md, screen-to-api-mapping.md, ADR-005, 03-ui-prototype/screens |

One route per prototype screen SCR-01…SCR-22, built only from ACME Expense DS components and tokens (ADR-005).

## Commands
| Command | Purpose |
|---------|---------|
| `npm run dev` | Dev server on http://localhost:5173 (API from `VITE_API_URL`, default `http://localhost:3000/api/v1`) |
| `npm run build` | Type check + production build |
| `npm test` | Vitest tests named `US-xxx/AC-n` |
| `npm run gen:api` | Regenerate `src/api/schema.d.ts` from `openapi.yaml` |

## Structure
| Path | Content |
|------|---------|
| `src/ds-bootstrap.ts` | Sets `window.React`, imports DS CSS, then loads `bundle.js` (ADR-005) |
| `src/components/ds` | Typed wrappers over `window.AcmeDS` – pages import DS components only from here |
| `src/components/layout` | `AppShell` (SideNav + TopBar), `ProjectFrame` (project header, DT-03 actions, tabs, transition dialogs), badges, progress, alerts, toasts, list helpers |
| `src/api` | `client.ts` (bearer token, `X-Refreshed-Token`, error model) and generated `schema.d.ts` |
| `src/auth` | `AuthProvider` (API-001…API-003), `RequireRole` (route guards, BRL-007) |
| `src/pages/SCR-xx-*` | One folder per screen; each file starts with `// Implements: SCR-xx | US-… | API-…` |
| `src/styles/layout.css` | Token-only layout helpers ported from the prototype's `proto.css` |
| `src/utils` | Formats (ASM-36, ASM-37), status → badge mapping (ASM-35), MSG catalogue, validators |
