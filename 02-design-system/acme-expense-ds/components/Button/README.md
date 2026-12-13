# Button

Triggers an action; the label is always a verb ("Submit claim", "Approve", "Export").

**Variants.** `primary` (primary-600 fill) for the main action of a view · `accent` (orange, navy label) only for the single key CTA — *New claim* and *Submit claim* · `secondary` (outlined) for the alternative · `tertiary` (text) for Cancel and low-emphasis actions · `destructive` (danger) for Reject / Delete, always behind a confirmation.
**Sizes.** Web `sm` 32px (tables, toolbars) · `md` 40px (default) · `lg` 48px. Mobile always `lg` 48px (`platform="mobile"`), usually `block`.
**States.** default, hover, focus (2px gap + 2px `focus-ring`), pressed, disabled (`neutral-100` fill, never just lowered opacity), loading (`loading` + `loadingText`; the button keeps its width and is not clickable), error (`error` shows a message under the button after a failed action).

**Consumer provides:** `children` (label), `onClick`, optional `icon` / `iconRight` (icon names from Icon), `label` for icon-only buttons (required — it becomes `aria-label`).

- One `accent` or `primary` per view. Order: Cancel · secondary · primary (main action last/right on web, first/top on mobile).
- Never white text on `primary` (#209DD8) or `accent` — use the variants.
- `state` prop exists only for documentation previews; don't set it in product code.
