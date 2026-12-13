# 01-requirements – Requirement Specification (Steps 1–3)

| Sub-folder | Step | Outputs |
|------------|------|---------|
| [01-brd/](01-brd/) | 1 | `BRD.md`: objectives (BO), scope, stakeholders, business requirements (BR) |
| [02-product-backlog/](02-product-backlog/) | 2 | `product-backlog.md`, `epics/EP-xx-*.md`, `user-stories/US-xxx-*.md` |
| [03-supplementary/](03-supplementary/) | 3 | `role-permission-matrix.md`, `business-workflows/WF-xx-*.md`, `erd.md`, `data-dictionary.md`, `non-functional-requirements.md`, `business-rules.md` |
| [templates/](templates/) | – | Templates for every document type above |

## Inputs
- `00-input/*` (elicitation results).

## Rules
- Use the templates. Keep the section headings, because hooks validate them.
- No technical design here: no tables, endpoints or components. That belongs to `04-system-design`.
- See [CLAUDE.md](CLAUDE.md) for the detailed writing rules.

## Next step
→ [02-design-system](../02-design-system/) (pre-defined) and [03-ui-prototype](../03-ui-prototype/).
