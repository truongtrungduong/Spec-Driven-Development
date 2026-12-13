# TextInput

Single-line text field with label, hint and error message.

**States.** default, hover (`neutral-600` border), focus (`focus-ring` border + ring), pressed/active, disabled (`surface-sunken`), error (`danger` border + message with icon, `aria-invalid`), loading (spinner suffix while validating, e.g. project code).
**Sizes.** Web 40px (`sm` 32px in filters); mobile 48px with 16px text so iOS doesn't zoom.

**Consumer provides:** `label` (always visible — no placeholder-only fields), `value`/`onChange` or `defaultValue`, `required` or `optional`, `hint`, `error` text, optional `icon`, `prefix`, `suffix`.

- Mark required fields with `*` and say "(optional)" only where most fields are required.
- Error text says how to fix it: "Enter the merchant name.", not "Invalid input".
- Validate on blur and on submit, not on every keystroke.
