# BottomSheet

Mobile equivalent of Modal: slides up from the bottom for actions, pickers and short forms.

Top corners `radius-xl`, grab handle, title, ✕ (44pt), and full-width 48pt buttons stacked with the main action first. Max height 90%; content scrolls. **States.** open, loading, error (same rules as Modal).

**Consumer provides:** `open`, `title`, `children`, `footer`, `onClose`.

- Swipe-down and tapping the scrim dismiss it — except while saving.
- Reject with comment uses a sheet on mobile, a modal on web.
