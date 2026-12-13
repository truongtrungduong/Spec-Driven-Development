---
name: sdd-ui-prototype
description: SDD Step 4. Builds the screen inventory (SCR-xx) and a clickable static HTML prototype from the user stories, strictly using the pre-defined design system in 02-design-system. Use when the user asks for wireframes, mockups, screens or the UI prototype.
---

# SDD Step 4 – UI prototype

## Inputs
- User stories (screen specification, UI states, acceptance criteria), role/permission matrix, data dictionary, message catalogue.
- `02-design-system/`: read `README.md`, `guidelines.md` and the component catalogue **before** writing any HTML.

## Outputs
- `03-ui-prototype/screen-inventory.md`: table `SCR-xx | Screen | Stories | Roles | Entry point | File`, plus a Mermaid navigation map.
- `03-ui-prototype/screens/index.html`: app shell and links to every screen.
- `03-ui-prototype/screens/SCR-xx-<slug>.html`: one file per screen.

## Procedure
1. Group the stories into screens and assign the SCR-xx IDs. Write the screen inventory and navigation map.
2. Build a shared app shell (sidebar navigation, header, user menu) from the design-system components. Duplicate it per file; there is no build step.
3. For each screen:
   - `<main data-screen="SCR-xx" data-stories="US-…">`
   - Regions exactly as in the story's layout table; fields in story order, with the exact labels.
   - A state switcher (DS tabs or segmented control) that shows each UI state from the story.
   - A role switcher if the permission matrix gives roles different views.
   - Sample data that matches the data dictionary formats.
   - A collapsible spec panel listing the stories, BRL and MSG used.
4. Update each story's Traceability section with its SCR-xx.

## Rules
- Use only design-system tokens and components. The `lint-design-tokens` hook reports raw `#hex`, `rgb()` and `px` values; fix them with tokens.
- If a component is missing from the design system, stop and report it as an OQ. Do not create a look-alike.
- Copy message text exactly from the MSG catalogue.
