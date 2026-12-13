# 02-design-system – Pre-defined Design System

**Provided by the instructor. Read-only.** The `protect-inputs` hook blocks edits unless `SDD_INSTRUCTOR_MODE=1`.

## Purpose
The single source of visual truth. The UI prototype (Step 4) and the React front end (Step 6) may use
**only** what is defined here.

## What Is Here
| Item | Value |
|------|-------|
| System | **ACME Expense DS** (`acme-expense-ds/`), the instructor's design system |
| Source | claude.ai design-system artifact `LCLv15KMFdiwPsnCDY7LmR` (version 1796889293-2f0c), copied verbatim on 2026-12-10 |
| Brand book | `acme-expense-ds/README.md`, `01-guidelines.md`, `02-patterns.md`, `03-assumptions.md` |
| Tokens | `acme-expense-ds/tokens.json` (source); `acme-expense-ds/tokens.css` (CSS custom properties **generated** from tokens.json, value for value: 177 variables, light theme only) |
| Components | `acme-expense-ds/components/bundle.css` + `bundle.js` (React 18, global `window.AcmeDS`), types in `index.d.ts`, React 18.3.1 in `components/lib/` |
| Catalogue | `acme-expense-ds/components/<Component>/README.md` (guidelines) + `preview.html` (live example markup) |

### Component Inventory (30)
Actions: Button · Forms: TextInput, AmountInput, Select, DatePicker, Checkbox, Radio, FileUpload ·
Data: DataTable, StatusBadge, SummaryCard, Card, EmptyState · Feedback: Toast, Modal, BottomSheet ·
Navigation: SideNav, TopBar, AppBar, BottomTabBar · Icon · Patterns: PatternApprovalFlow,
PatternApproveReject, PatternDashboard, PatternClaimFormWeb, PatternClaimFormMobile · Do/don't: DoDontButtons,
DoDontStatus · Cover.

## How to Consume It
**HTML prototype (Step 4):** load these, in this order:
```html
<link rel="stylesheet" href="../../02-design-system/acme-expense-ds/tokens.css">
<link rel="stylesheet" href="../../02-design-system/acme-expense-ds/components/bundle.css">
<script src="../../02-design-system/acme-expense-ds/components/lib/react.production.min.js"></script>
<script src="../../02-design-system/acme-expense-ds/components/lib/react-dom.production.min.js"></script>
<script src="../../02-design-system/acme-expense-ds/components/bundle.js"></script>  <!-- window.AcmeDS -->
```
Then render with `AcmeDS.Button`, `AcmeDS.DataTable` and the other components, or copy the class markup from a component's `preview.html`.

**React front end (Step 6):** import `tokens.css` and `bundle.css` once. Wrap the `window.AcmeDS` components in typed wrappers under `src/components/ds/` (types from `index.d.ts`).

## Rules for Consumers
- Use tokens by name (`var(--primary-600)`, `var(--space-4)`); never hard-code colours, font sizes or spacing. The `lint-design-tokens` hook flags violations.
- Use the **web** platform variants (desktop, NFR-013); the mobile components (AppBar, BottomTabBar, BottomSheet, PatternClaimFormMobile) are not used, because the PMS has no mobile scope.
- The `status-*` colour tokens belong to the expense-claim statuses and are reserved by the design system. The PMS statuses (project, task, timesheet) must be mapped in Step 4 and logged as assumptions; do not invent new colours.
- If something needed is missing from the design system, **do not invent it**. Log it as an open question for the instructor.
