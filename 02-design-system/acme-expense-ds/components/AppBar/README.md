# AppBar

Mobile top bar: back, title and up to two icon actions, each a 44×44pt target.

**Tones.** Navy (`surface-inverse`, default) for top-level flows; `light` on detail screens. `large` shows a 22px title for top-level tabs (Home, Claims). **States.** action default, hover/pressed (translucent fill), focus ring.

**Consumer provides:** `title`, `onBack`/`back`, `actions` `[{icon, label, onClick, dot}]`. Every icon action needs a `label`.

- Respect the safe area (notch / status bar) above the bar.
- Overflow goes into a "more" action that opens a BottomSheet.
