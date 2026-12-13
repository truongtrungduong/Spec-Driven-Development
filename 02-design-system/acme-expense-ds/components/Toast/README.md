# Toast

Brief, non-blocking confirmation of what just happened, with an optional single action (Undo, Retry).

Navy panel, tone icon (`success`, `error`, `warning`, `info`), title + optional message. Web: bottom-left, 360px. Mobile: above the tab bar, full width minus 16px. Auto-dismiss after 5s (success/info); errors stay until dismissed. `role="status"` (errors `alert`).

**Consumer provides:** `tone`, `title` (past tense: "Claim approved"), `message`, `actionLabel` + `onAction`, `onClose`.

- Never put the only path to something in a toast; it can be missed.
- One toast at a time; a new one replaces the old.
