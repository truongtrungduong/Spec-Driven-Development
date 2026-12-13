# SideNav

Web primary navigation on `surface-inverse` (navy), 248px expanded, 72px collapsed on tablet.

Active item: `inverse-active` fill + a 4px ACME Blue (`primary`) indicator + `aria-current="page"`. Counts use the accent pill (navy text). Section labels group Finance-only items. **States.** default, hover, focus (`focus-ring-inverse`), active, disabled.

**Consumer provides:** `items` `[{key, label, icon, count, section, disabled}]`, `active`, `onNavigate`, `collapsed`, `footer` (sign out). Show only items the user's role can use.

- Max ~7 top-level items. Labels are nouns ("Approvals"), not verbs.
- Collapsed nav shows labels as tooltips and keeps them for screen readers.
