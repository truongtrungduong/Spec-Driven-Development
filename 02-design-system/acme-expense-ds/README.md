ACME Expense is the internal app for submitting and approving expense claims. Employees submit claims and photograph receipts on the **mobile app** (iOS, Android); line managers, directors and Finance review and process them in the **web app** (desktop, data-heavy). One system serves both: shared tokens, one status language, platform-specific sizes.

**Personality: trustworthy, efficient, calm.** Professional but friendly. No playful illustrations, no emoji, no exclamation marks. The UI should feel like a well-run finance desk: quiet surfaces, clear numbers, one obvious next step.

## Using this system

- Load `tokens.css`, `components/bundle.css`, React 18, then `components/bundle.js` → `window.AcmeDS` (`Button`, `DataTable`, `StatusBadge`…, plus `formatVND` and `formatDate`).
- Pass `platform="mobile"` to form controls, buttons and cards in the mobile app: 48pt controls, 16px input text, 44pt touch targets.
- Use tokens by name (`var(--primary-600)`), never hex. Semantic token paths map to CSS names with hyphens: `color.status.approved` → `--status-approved`, `color.brand.primary` → `--primary`.
- The `state` prop on components exists only to show hover / focus / pressed in these previews.

## Colour

- **Brand.** `primary` ACME Blue #209DD8 is the brand colour for marks, the active-nav indicator, charts, icons and large text — it is only 3.05:1 on white, so it never carries small text or a white label. For buttons, links, focus and info text use `primary-600` (#0A6FA3, 5.5:1), hover `primary-700`, pressed `primary-800`. `primary-dark` Navy #1B2A4A is for headings (`text-heading`), the web side nav and mobile app bar (`surface-inverse`).
- **Accent.** `accent` Orange #FF9900 is reserved for the single key call-to-action on a screen (*New claim*, *Submit claim*) and small highlights (counts). Its label is always `on-accent` (navy, 6.6:1) — never white (2.1:1).
- **Neutrals.** `bg-app` (#F2F6FA) behind everything; `surface` (white) for cards, tables, inputs; `surface-sunken` for table headers and skeletons. Body text is `text-primary` (#2B2B2B); secondary text `text-secondary`. Dividers `border-subtle`; control outlines `border-strong` (3.4:1+, so inputs are visible).
- **Semantic.** `success`, `warning`, `danger`, `info`, each with a `-soft` tint for banners and toasts. `danger` also fills destructive buttons.
- **Status.** Each of the 8 claim statuses owns three tokens — `status-<id>` (identity: icons, chart bars, timeline dots), `status-<id>-text` and `status-<id>-bg` (badge). They are reserved: never reuse a status colour for a category, tag or decoration. Paid is the only solid badge (white on navy) because it is the final state.

## Typography

- One family: **Inter** (`--font-sans`, fallback system-ui). Weights 400 body, 500 labels, 600 headings and amounts, 700 display numbers.
- Web scale (14px base): `web-display` 32/40 · `web-h1` 24/32 · `web-h2` 20/28 · `web-h3` 16/24 · `web-body` 14/20 · `web-label` 13/18 · `web-caption` 12/16.
- Mobile scale (16px base): `mobile-display` 28/34 · `mobile-h1` 22/28 · `mobile-h2` 18/24 · `mobile-h3` 16/22 · `mobile-body` 16/24 · `mobile-label` 14/20 · `mobile-caption` 13/18. Inputs on mobile are always 16px.
- **Numbers.** Every amount, date, count and claim ID uses tabular figures (`.ax-num`, `font-variant-numeric: tabular-nums`) so columns line up. Amounts in tables are right-aligned in `amount` (14/20, 600); totals in `amount-lg`.

## Space, shape, depth

- 4/8 grid: `space-1` 4 · `space-2` 8 · `space-3` 12 · `space-4` 16 · `space-5` 20 · `space-6` 24 · `space-8` 32 · `space-10` 40 · `space-12` 48 · `space-16` 64. Layouts step in 8s; 4 and 12 are for inside components.
- Gutters: 16px mobile (`space-4`), 24px tablet, 32px desktop (`space-8`). Card padding 24px web, 16px mobile.
- Radius: `radius-sm` 4 (badges, checkbox) · `radius-md` 8 (buttons, inputs, toasts) · `radius-lg` 12 (cards, modals, menus) · `radius-xl` 16 (bottom sheets) · `radius-full` (radio, avatar, counts).
- Elevation is low and navy-tinted: `elevation-1` cards, `elevation-2` menus and popovers, `elevation-3` modals, sheets, toasts. Prefer a `border-subtle` outline over a bigger shadow.
- Breakpoints (min-width): `bp-mobile` 0 · `bp-tablet` 600 · `bp-desktop` 1024 · `bp-wide` 1440. Side nav collapses to 72px below 1024 and becomes the mobile tab bar below 600.
- Controls: web `control-sm` 32 / `control-md` 40 / `control-lg` 48; mobile 48 everywhere, never below `touch-target-min` 44.

## States and focus

Every interactive component has default, hover, focus, pressed, disabled, error and loading. Focus is one ring everywhere: `shadow-focus` (2px white gap + 2px `focus-ring`); on navy surfaces `focus-ring-inverse`. Disabled uses `neutral-100` fills and `text-disabled`, not opacity alone. Loading keeps the element's size and shows a spinner or skeleton.

## Iconography

Outline icons on a 24px grid, 1.75px stroke, round caps and joins, `currentColor`. Sizes `icon-xs` 14 (badges) · `icon-sm` 16 (web controls) · `icon-md` 20 (web nav, mobile controls) · `icon-lg` 24 (tab bar, app bar) · `icon-xl` 40 (empty states). The set in `Icon` is drawn for this system as a placeholder; no logo or icon files came with the brief, so the product name is set in type ("ACME Expense") with a plain "A" tile.
