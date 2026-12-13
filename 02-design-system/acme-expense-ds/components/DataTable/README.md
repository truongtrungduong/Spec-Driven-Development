# DataTable

Data-heavy list for web: sortable columns, row selection, row actions, sticky header, and loading / empty / error states.

**Columns.** Text left-aligned; amounts right-aligned in `amount` style with tabular figures and `formatVND`; dates in dd/mm/yyyy with `sortValue` for correct sorting; status as a `sm` StatusBadge. **Sorting.** Click a header: ascending → descending → off; the active column shows an arrow and `aria-sort`. **Row actions.** Up to two inline icon buttons (e.g. Approve) + a "more" menu for the rest (Reject…, Request changes, Download). Destructive menu items are red and open a confirmation.
**States.** row default, hover, selected, focus (on controls); table loading (skeleton rows), empty (EmptyState), error (EmptyState with Retry, filters kept). Density: default 52px rows, `compact` 40px.

**Consumer provides:** `columns` `[{key, header, sortable, align, amount, numeric, sortValue, render}]`, `rows`, `rowKey`, `rowActions(row)` → `[{label, icon, inline, tone, onClick, disabled}]`, `selectable`, `footer` (pagination, totals), `caption` for screen readers.

- Keep the claim ID as the first column and a link to the detail page.
- Paginate at 25/50/100; don't infinite-scroll finance tables.
- On < 1024px, hide secondary columns rather than scrolling horizontally where possible.
