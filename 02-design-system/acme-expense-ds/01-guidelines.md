# Guidelines

## Content tone

Short, direct, polite. Write like a helpful Finance colleague: say what happened and what to do next.

- **Buttons are verbs** that name the outcome: "Submit claim", "Approve", "Reject claim", "Save draft", "Export". Never "OK", "Yes", "Click here".
- **Sentence case** everywhere: "New claim", "Receipt date". Statuses use their fixed names: Draft · Submitted · Pending manager · Pending director · Approved · Rejected · Exported · Paid.
- **Address the user as "you"**, refer to people by name: "Sent to Ngô Thanh for approval."
- **Errors say how to fix it**, without blame: "Enter the merchant name." · "Date can't be in the future." · "HEIC isn't supported. Use JPG, PNG or PDF."
- **Confirmations name the object**: "Reject claim CL-2026-0127?"; toasts use past tense: "Claim approved".
- **Empty states are calm**: "You're all caught up" / "No claims match. Try another status or date range."
- No exclamation marks, emoji, jokes or "Oops".

| Use | Avoid |
|---|---|
| Submit claim | Submit / OK |
| Couldn't submit claim. You're offline — we saved a draft. | Error 503! Something went wrong. |
| Add a comment so Phạm Quỳnh knows what to fix. | Comment is required. |
| Above the 5.000.000 ₫ policy limit. Add a reason. | Invalid amount |

## Formats (Vietnam)

- **Currency — VND.** Dot thousands separator, no decimals, non-breaking space, then ₫: `5.000.000 ₫`, `385.000 ₫`, `0 ₫`. Negative: `−250.000 ₫` (true minus sign). Always via `AcmeDS.formatVND(n)`. Store integers. Right-align amounts in tables; use tabular figures.
- **Large amounts on dashboards** stay in full (`86.400.000 ₫`); don't abbreviate to "tr" / "triệu" unless space forces it in a chart axis.
- **Dates — dd/mm/yyyy**: `24/10/2026`; with time `24/10/2026 09:14` (24-hour). Weeks start on Monday. Always via `AcmeDS.formatDate`. Store ISO 8601.
- **Claim IDs**: `CL-yyyy-nnnn`, tabular figures, never wrapped.
- **Names** keep Vietnamese diacritics (Inter supports them): "Nguyễn Thu Hà". Sort by given name only if HR data requires it.
- **File sizes**: `412 KB`, `1,8 MB` (comma decimal).

## Accessibility

- **Contrast — WCAG 2.1 AA.** Text ≥ 4.5:1 (≥ 3:1 for 24px+ or 19px bold), and ≥ 3:1 for control borders, focus rings and meaningful icons. Every text token's usage note names the surfaces it passes on. ACME Blue `primary` (3.05:1) and `accent` with white (2.1:1) fail for small text — use `primary-600` and `on-accent`.
- **Touch targets ≥ 44×44 pt** on mobile (`touch-target-min`). Mobile controls are 48pt; icon buttons have a 44pt hit area even when the icon is 24.
- **Never colour alone.** Status always shows icon + label; errors show icon + text; charts pair colour with a label and value; trends show an arrow and a %.
- **Focus** is always visible (`shadow-focus`); never remove outlines without the ring. Tab order follows reading order; modals trap focus and return it on close.
- **Labels**: every input has a visible label; icon-only buttons have `aria-label`; tables have a caption and `aria-sort`; statuses inside tables are text, so screen readers read them.
- **Motion**: transitions ≤ 150ms; spinners slow down under `prefers-reduced-motion`.
- **Text size**: support 200% zoom on web and Dynamic Type / font scaling on mobile without truncating amounts.

## Do / don't

See the **DoDontButtons** and **DoDontStatus** cards for side-by-side examples.

**Buttons** — Do: one accent or primary action per view, main action last on web; verb labels; destructive style only for reject / delete, behind a confirmation. Don't: several high-emphasis buttons side by side; vague labels; white text on orange or ACME Blue.

**Status badges** — Do: icon + label + colour, the 8 fixed names, one badge per claim next to its ID or amount. Don't: colour dots alone; renamed statuses ("Done", "Waiting"); status colours for categories; badges used as buttons or filters.
