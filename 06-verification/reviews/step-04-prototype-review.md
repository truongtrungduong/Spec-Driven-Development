# Step 4 Review – UI prototype

| Field | Value |
|-------|-------|
| Title | Step 4 exit review – clickable prototype on ACME Expense DS |
| Version | 0.1 |
| Status | Draft |
| Date | 2026-12-10 |
| Author | Claude Code (sdd-ui-prototype) |
| Sources | 03-ui-prototype/screen-inventory.md, 03-ui-prototype/screens/*, US-001 to US-031, business-rules.md |

## 1. Verdict

**Go to Step 5 (front-end design).** All 27 stories that have a UI are covered by 22 screens. Every story state is reachable from the screen's state switcher. The four stories without a UI (US-023, US-024, US-025, US-028) are system behaviour.

## 2. Checks

| # | Check | Result | Evidence |
|---|-------|--------|----------|
| 1 | One file per SCR, `data-screen` and `data-stories` on `<main>`, `Implements:` comment | Pass | SCR-01 to SCR-22 |
| 2 | Every story with a UI maps to at least one SCR; stories list their SCR IDs | Pass | screen-inventory.md §1; "Screens" rows and "**Screen:**" lines in US-001 to US-031 |
| 3 | Every UI state of each story (empty, loading, error, validation, success, permission denied, read-only) appears in the state switcher | Pass | toolbar per screen |
| 4 | Role variants follow role-permission-matrix.md (navigation, actions, denied views) | Pass | `PT.shell` NAV, `projectActions` (DT-03) |
| 5 | Labels and message text copied from the stories and the MSG catalogue | Pass | spec panel per screen lists MSG IDs |
| 6 | Design-system components only, no new components | Pass | `window.AcmeDS` + DS classes; composition patterns in screen-inventory.md §4 |
| 7 | No hard-coded colours, sizes or fonts | Pass | `lint-design-tokens.js` run manually on all screens (no findings); manual scan of `_shared/proto.css` and `proto.js` |
| 8 | Requirement files still valid after the update | Pass | `validate-spec-ids.js` run on changed stories, BRD, business-rules.md |
| 9 | Screens render without script errors | Pass | `node --check` on every inline script; headless Edge screenshots of SCR-08, 11, 12, 13, 15, 17, 20 |

## 3. Gaps found and decisions

| ID | Item | Owner | Status |
|----|------|-------|--------|
| ASM-35 | Status-to-badge mapping (claim badges only in the DS) | Product Owner | Assumed |
| ASM-36 | Dates shown as dd/mm/yyyy; stories updated from "YYYY-MM-DD" | Product Owner | Assumed |
| ASM-37 | USD inputs use TextInput + suffix (AmountInput is VND-only) | Product Owner | Assumed |
| ASM-38 / OQ-15 | No text area: single-line input | Design-system owner | Assumed |
| OQ-16 | SideNav brand fixed to "ACME Expense" | Design-system owner | Open |
| ASM-39 / OQ-17 | No Tabs: Buttons used as tab links | Design-system owner | Assumed |
| ASM-40 | No multi-select: checkbox groups | Product Owner | Assumed |

OQ-15 to OQ-17 are recorded in the BRD open-questions table. `00-input/open-questions-log.md` is read-only for the agent, so the instructor should copy them there.

## 4. Follow-ups for later steps
- Step 5: one route per SCR; wrap AcmeDS components once in `src/components/ds`; take the same composition patterns into React.
- Step 7: the traceability matrix should use the SCR ↔ US table in screen-inventory.md §1.
