# AmountInput

Money field for VND: digits only, dot thousands separators added as you type, ₫ suffix, right-aligned tabular figures.

**Format.** `5.000.000 ₫` — no decimals (VND has no minor unit in practice), "." for thousands, a non-breaking space before ₫. `onChange` returns a plain integer (`5000000`), never the formatted string. Opens the numeric keypad on mobile (`inputMode="numeric"`).
**States.** default, hover, focus, pressed, disabled (amount locked after OCR or approval), error, loading (reading the receipt), plus a policy warning hint when `limit` is exceeded.

**Consumer provides:** `value`/`onChange` (number or null), `label`, optional `limit` (VND) for the policy hint, `error`.

- Use `AcmeDS.formatVND(n)` everywhere amounts are shown (tables, cards, exports) so the format never drifts.
- Don't accept other currencies here; foreign-currency claims are out of scope (see Assumptions).
