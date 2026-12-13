# Assumptions

Decisions made here that are **not in the brief**. Review and confirm or change.

1. **AA-safe blue for actions.** ACME Blue #209DD8 is only 3.05:1 on white, so buttons, links, focus and info text use a derived `primary-600` #0A6FA3 (hover `primary-700` #085A85, pressed `primary-800` #06476A). #209DD8 stays the brand colour for marks, charts, icons, the nav indicator and large text.
2. **Accent button variant.** Added `accent` (orange, navy label) beside the four requested variants, limited to one key CTA per screen (*New claim*, *Submit claim*). Orange hover/pressed shades `accent-hover` #E68A00 and `accent-pressed` #D98200 are derived.
3. **Status colours.** The brief fixes the 8 statuses but not their colours. Chosen: Draft grey, Submitted blue, Pending manager amber, Pending director violet, Approved green, Rejected red, Exported teal, Paid solid navy — each with an icon (pencil, send, clock, hourglass, check-circle, x-circle, export, banknote) so they never rely on hue.
4. **Semantic colours** (`success` #17803D, `warning` #9A5200, `danger` #C0261C, `info` = `primary-600`) and the neutral scale (#FFFFFF → #2B2B2B, cool grey-blue) are chosen to fit the brand and pass AA.
5. **Token naming.** CSS-friendly hyphenated names (`--status-approved`) stand for the semantic paths (`color.status.approved`).
6. **Light theme only.** No dark mode in v1.
7. **Type scale values**, weights 400/500/600/700, and Inter loaded from Google Fonts (no font files were provided).
8. **Breakpoints** 600 / 1024 / 1440px, side nav 248px (72px collapsed), top bar 64px, app bar 56pt, tab bar 64pt.
9. **Control sizes**: web 32/40/48px, mobile 48pt.
10. **Icons.** No icon set was supplied; a small outline set (24 grid, 1.75 stroke) was drawn as a placeholder. Swap in a licensed library (e.g. one with the same outline style) before build.
11. **No logo** was supplied; the product name is set in Inter with a plain "A" tile. Replace with the real mark.
12. **UI language is English** (matching the brief's examples). Vietnamese copy and diacritics are supported but translation is not done.
13. **VND only, no decimals.** Foreign-currency claims, exchange rates and per-diem rules are out of scope. Negative amounts use a true minus sign.
14. **Approval routing shown in examples** (director needed above 10.000.000 ₫; meals cap 1.000.000 ₫ per person; hotel 2.500.000 ₫ per night) is illustrative, not policy.
15. **Receipt rules**: JPG, PNG, PDF up to 10 MB; HEIC rejected; OCR pre-fills amount and date on mobile.
16. **Weeks start on Monday** in the date picker; mobile uses the native OS date picker.
17. **Reject requires a reason and a comment; approve comment is optional.** Reject reasons list is a proposal.
18. **Toasts** auto-dismiss after 5s except errors; one at a time.
19. **Bottom tab bar** has 4 tabs + a centred accent *New* action; Approvals tab appears only for users with approval rights.
20. **Data table** paginates (25/50/100) instead of infinite scroll; default row 52px, compact 40px.
