# Card

Groups related content on `surface` with a 1px `border-subtle` outline, `radius-lg` and `elevation-1`.

**Types.** Static (content sections), interactive (whole card is a button/link — claim in a mobile list, dashboard drill-down), selected.
**Padding.** 24px web, 16px mobile / `compact`. **States.** default, hover (`elevation-2`), focus, pressed, selected, disabled, loading (skeleton lines), error (inline danger alert).

**Consumer provides:** `title`, `subtitle`, `actions` (e.g. a StatusBadge or icon button), `children`, `footer`, `onClick`/`href` for interactive cards.

- One primary action per card, in the footer, right-aligned.
- Don't nest cards or put interactive controls inside an interactive card.
