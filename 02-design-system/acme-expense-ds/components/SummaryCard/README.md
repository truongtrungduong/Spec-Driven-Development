# SummaryCard

A dashboard KPI: label, big tabular number or VND amount, and an optional trend and context line.

Value uses tabular figures (24px web, 20px compact/mobile). Trend arrows always come with a % and a "vs" period, coloured `success`/`danger` only as reinforcement. Icon tints may use a status pair (`iconTone="status-approved"`).
**States.** default, interactive hover/focus/pressed (drill into a filtered list), loading (skeleton), error.

**Consumer provides:** `label`, `value` (preformatted with `formatVND`), `meta`, `delta` + `trend: 'up'|'down'`, `icon`, `onClick`.

- Max 4 per row on desktop, 2 per row on mobile.
- Show "—" with a reason when there's no data, never 0 ₫.
