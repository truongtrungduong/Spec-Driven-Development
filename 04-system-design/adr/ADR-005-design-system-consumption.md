# ADR-005 – How the React front end consumes ACME Expense DS

| Status | Date | Deciders |
|--------|------|----------|
| Accepted | 2026-12-10 | Solution Architect |

## Context
- The design system is pre-defined and read-only (`02-design-system/acme-expense-ds/`). It ships as `tokens.css`, `components/bundle.css`, a UMD `components/bundle.js` that sets `window.AcmeDS`, its own React 18.3.1 copy in `components/lib/`, and TypeScript types in `components/index.d.ts`.
- The front end (React 18 + Vite, ADR-001) must use only design-system components (root CLAUDE.md rule 6).
- The bundle references the global `React`. Two React copies in one page break hooks.

## Options considered
| Option | Pros | Cons |
|--------|------|------|
| A. Load `bundle.js` as a classic script after exposing the app's React as `window.React`/`window.ReactDOM`; wrap `window.AcmeDS` in typed modules in `src/components/ds/` | Uses the DS files unchanged; one React copy; types from `index.d.ts` | Small bootstrap step; global variable |
| B. Re-package the DS as an npm workspace package | Normal imports | Changes a read-only source; needs a build of someone else's code |
| C. Re-implement the components in React | Full control | Duplicates the design system; it drifts from the source |

## Decision
We choose **Option A**:
- `src/ds-bootstrap.ts` sets `window.React` and `window.ReactDOM` from the app's own `react` 18.3.1 and `react-dom` 18.3.1 imports.
- `main.tsx` imports `tokens.css` and `components/bundle.css`, runs the bootstrap, then dynamically imports `components/bundle.js` with `import()` before rendering the app. (Implementation, Step 6: a plain dynamic import replaced the planned `?url` script tag. It keeps the same order, and Vite bundles the file. The bundle reads only `window.React`.)
- `src/components/ds/index.ts` re-exports each component with the types from `index.d.ts` (`export const Button = window.AcmeDS.Button as typeof import(...).Button`).
- Pages import only from `src/components/ds`. No other UI library is installed.

## Consequences
- The app pins `react` and `react-dom` to 18.3.1, the version the DS ships with.
- A newer DS version is adopted by copying the new files into `02-design-system/` (instructor action). The wrappers stay the same.
- Layout helpers proven in the prototype (`proto.css`: stack, row, split, with-panel, board) are ported to `src/styles/layout.css`. They use tokens only.
