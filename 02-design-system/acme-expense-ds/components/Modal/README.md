# Modal

Web dialog for confirmations and short focused tasks (approve / reject with comment).

Sizes `sm` 400 · `md` 560 · `lg` 800px. Scrim is `overlay`; panel `radius-lg`, `elevation-3`. Focus moves into the dialog and returns to the trigger on close; Esc and the ✕ close it unless an action is loading. Destructive confirms use `tone="danger"` (`alertdialog`). **States.** open, loading (buttons show progress, close disabled), error (inline field errors; failures as a danger alert inside).

**Consumer provides:** `open`, `title` (a question that names the object: "Reject claim CL-2026-0127?"), `children`, `footer` (Cancel + one main action), `onClose`.

- The main button repeats the verb of the title ("Reject claim"), never "OK".
- Don't stack modals. Long forms are pages, not modals.
