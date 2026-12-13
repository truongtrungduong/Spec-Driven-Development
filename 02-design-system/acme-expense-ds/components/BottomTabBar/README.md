# BottomTabBar

Mobile primary navigation: 4 tabs plus a centred accent *New* action, always with icon + label.

64pt tall (+ safe area), each tab ≥ 44pt wide. Active tab: `primary-600` label and icon on a `primary-50` pill, `aria-current="page"`. Counts use the accent pill. **States.** default, hover, focus, pressed, active, disabled (e.g. Approvals for employees without approval rights — prefer hiding it).

**Consumer provides:** `items` `[{key, label, icon, count, cta, disabled}]`, `active`, `onChange`.

- Labels are one word. Never hide labels.
- *New* opens the claim flow full-screen; it is not a tab destination.
