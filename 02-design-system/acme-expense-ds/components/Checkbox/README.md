# Checkbox

Independent yes/no choice, or multi-select in tables (with indeterminate "select all").

18px box, 24px row on web; 44pt minimum row on mobile (`platform="mobile"`). **States.** default, checked, indeterminate, hover, focus, pressed, disabled (unchecked/checked), error, loading (use a Spinner beside the group while saving).

**Consumer provides:** `label` (clickable), `checked`/`onChange` or `defaultChecked`, optional `description`, `error`.

- Label states the positive: "Billable to client", not "Not billable".
- Use a single checkbox for confirmations ("I confirm this is a business expense"); never for actions that take effect immediately — use a switch or button.
