# 03-ui-prototype – Clickable UI Prototype (Step 4)

## Inputs
- User stories (`01-requirements/02-product-backlog/user-stories/`).
- Role/permission matrix, data dictionary and message catalogue (`01-requirements/03-supplementary/`).
- Design system (`02-design-system/`).

## Outputs
| File | Content |
|------|---------|
| `screen-inventory.md` | SCR-xx list → stories, roles, entry points; Mermaid navigation map |
| `screens/index.html` | Prototype home: app shell plus links to every screen |
| `screens/SCR-xx-<slug>.html` | One screen per file, with all UI states and role variants |

## How to view
Open `screens/index.html` in a browser. No build step is needed. Screens link the design-system CSS
through relative paths (`../../02-design-system/...`).

## Next step
→ [04-system-design](../04-system-design/). The front-end in Step 6 must reproduce these screens exactly.
