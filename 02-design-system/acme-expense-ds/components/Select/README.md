# Select

Choose one option from a short list (category, project, status filter) using a styled native select.

A native `<select>` is used for keyboard, screen-reader and mobile support; the listbox shown in the preview is the styling for the opened menu where a custom list is needed (e.g. with search). Use radios instead when there are 2–4 options that should all be visible.
**States.** default (placeholder), hover, focus, pressed, disabled, error, loading (options being fetched), open.

**Consumer provides:** `options` (strings or `{value, label, disabled}`), `value`/`onChange` or `defaultValue`, `label`, `placeholder`, `error`.

- Placeholder reads as an instruction: "Choose a category".
- Disabled options explain why in their label ("Training (needs director)").
