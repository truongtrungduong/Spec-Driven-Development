# StatusBadge

Shows a claim's status with the same colour, icon and wording everywhere — the 8 statuses are fixed.

| Status | Token (color.status.*) | Icon |
|---|---|---|
| Draft | `status-draft` | pencil |
| Submitted | `status-submitted` | send |
| Pending manager | `status-pending-manager` | clock |
| Pending director | `status-pending-director` | hourglass |
| Approved | `status-approved` | check-circle |
| Rejected | `status-rejected` | x-circle |
| Exported | `status-exported` | export |
| Paid | `status-paid` | banknote (solid navy) |

Each status has `status-<id>` (identity: icon, chart, timeline dot), `status-<id>-text` and `status-<id>-bg` (all text pairs ≥ 5.6:1). **Sizes.** `sm` 20px (dense tables, mobile lists) · `md` 24px (default) · `lg` 28px (detail header).
**States.** Non-interactive: no hover, focus, pressed or disabled. A loading claim shows a skeleton instead of a badge; an unknown status falls back to Draft styling — log it.

**Consumer provides:** `status` id. Don't pass custom labels.

- Never colour alone: the icon and label are always rendered.
- Status colours are reserved; don't reuse them for categories or tags.
