# Step 4 – UI Prototype with the Pre-defined Design System

## Objective
Build a clickable HTML prototype that makes the user stories visible, using **only** the pre-defined
design system. The prototype becomes the visual specification that the front-end must follow exactly.

## Inputs
- User stories (screen specifications, UI states, acceptance criteria).
- Role/permission matrix, data dictionary and message catalogue.
- `02-design-system/` (tokens, components, guidelines).

## Outputs
- `03-ui-prototype/screen-inventory.md`: SCR-xx list, the stories each screen serves, roles, and a navigation map.
- `03-ui-prototype/screens/index.html` plus one HTML file per screen.

## Activities
1. Build the screen inventory: group stories into screens, and give each screen an ID.
2. Draw the navigation map (Mermaid) and the app shell (sidebar, header).
3. Build each screen with design-system components. Show every UI state, using tabs or a state switcher.
4. Annotate each screen with `data-screen` and `data-stories` attributes and a spec panel.
5. Walk through the screens with stakeholders, then log the feedback and update the stories, not just the HTML.

## Rules
- No colours, font sizes or spacing values outside the design-system tokens.
- Labels, messages and validation text are copied exactly from the specs (MSG-xxx).
- Role-specific variants follow the permission matrix.

## Claude Code in this step
| Feature | How it is used |
|---------|----------------|
| CLAUDE.md | `03-ui-prototype/CLAUDE.md`: DS-only rule, one file per SCR, annotation format |
| Skill | `sdd-ui-prototype`: builds the screen inventory, then the screens |
| Hook | `guard-step-order` blocks writing screens before user stories and design-system files exist |
| Hook | `lint-design-tokens` flags hard-coded `#hex` colours or `px` values. **Demo:** ask for "a red button with #ff0000" and watch the hook push back |
| Hook | `protect-inputs` prevents the agent from "fixing" the design system itself |

**Example prompt:** `Use the sdd-ui-prototype skill to build the screen inventory, then SCR-05 Kanban board.`

## Student exercise
Open one screen next to its story. Tick off every field, button, message and state. Anything missing is a defect in the prototype or in the story. Decide which one.
