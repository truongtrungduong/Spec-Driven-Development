# CLAUDE.md – Front-end (React + Vite)

These rules add to the root CLAUDE.md.

## Follow the prototype strictly
- Each route implements exactly one prototype screen `03-ui-prototype/screens/SCR-xx-*.html`: same layout,
  regions, fields, labels, buttons, states and role variants. Open the HTML file before coding the page.
- Any visual difference from the prototype is a defect, unless the prototype is updated first.

## Design system only
- Import `02-design-system/acme-expense-ds/tokens.css` and `components/bundle.css` once in `main.tsx`.
- Load `components/bundle.js` (global `window.AcmeDS`) and expose each component through typed wrappers in
  `src/components/ds/` (types from `components/index.d.ts`). Pages use only these wrappers. Use the web variants only.
- No hard-coded colours, font sizes or spacing; no other UI libraries. The `lint-design-tokens` hook reports violations.

## Structure
```
src/
  main.tsx, App.tsx       # router, QueryClientProvider, auth provider
  api/                    # typed API client from openapi.yaml (e.g. openapi-typescript), base URL from VITE_API_URL
  components/ds/          # design-system React wrappers
  pages/SCR-xx-<slug>/    # one folder per screen
  hooks/, auth/, utils/
```

## Coding rules
- Header comment per page: `// Implements: SCR-05 | US-012, US-013 | API-014, API-015`.
- Server state with TanStack Query; forms validated with the same limits as the data dictionary.
- Messages shown to users come from the API error `message`, or from the MSG catalogue text.
- Hide or disable actions according to the role/permission matrix (the backend still enforces them).
- Tests (Vitest + Testing Library) named by `US-xxx/AC-n`.
