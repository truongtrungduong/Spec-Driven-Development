# CLAUDE.md – UI prototype folder (Step 4)

These rules add to the root CLAUDE.md.

## Design system only
- The design system is **ACME Expense DS** in `02-design-system/acme-expense-ds/` (see `02-design-system/README.md`).
  In each screen, link `../../02-design-system/acme-expense-ds/tokens.css` and `components/bundle.css`, then load
  React from `components/lib/` and `components/bundle.js` (global `window.AcmeDS`).
- Use only the components in `window.AcmeDS` (API in `components/index.d.ts`) or the exact markup and class
  names shown in each `components/<Component>/preview.html`. Use the web variants (no `platform="mobile"`).
- PMS statuses (project, task, timesheet) reuse `StatusBadge` and the semantic and neutral tokens through the mapping in
  `screen-inventory.md`, recorded as ASM. Never add colours.
- No inline colours, font sizes or spacing values. Use `var(--token)` if a local style is unavoidable.
  The `lint-design-tokens` hook reports violations.
- If a needed component does not exist, stop and report it. Do not invent one.

## One screen = one file = one SCR ID
- File name: `screens/SCR-05-kanban-board.html`.
- Root element: `<main data-screen="SCR-05" data-stories="US-012,US-013">`.
- Include a collapsible **spec panel** listing the stories, rules (BRL) and messages (MSG) used on the screen.
- Show every UI state from the story (empty, loading, error, success, permission-denied), using a state
  switcher or separate sections.

## Fidelity to specs
- Labels, placeholders, validation and message text are copied exactly from the story and the message catalogue.
- Use realistic sample data that matches the data dictionary formats.
- Role variants follow the role/permission matrix.
- If the story is unclear, record an OQ instead of guessing. Update the story, then the screen.

## Plain technology
Static HTML plus the design-system files. The only framework is the React 18 copy that ships with the design
system, used to render `AcmeDS` components with `React.createElement`. No JSX, no other libraries and no build step.
Use minimal vanilla JS for navigation and state switching.
