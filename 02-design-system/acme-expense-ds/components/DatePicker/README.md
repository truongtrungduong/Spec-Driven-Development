# DatePicker

Date field in dd/mm/yyyy with a Monday-first calendar popover on web and the native picker on mobile.

**Behaviour.** Users can type the date (auto-validated) or pick it. `max` disables future days for receipt dates; today is outlined; the selected day is a `primary-600` fill. On mobile, open the OS date picker instead of the popover (better a11y and familiarity) but display the value in dd/mm/yyyy.
**States.** default, hover, focus, pressed, disabled, error ("Date can't be in the future."), loading, open.

**Consumer provides:** `value`/`defaultValue` (Date or "dd/mm/yyyy"), `onChange(Date)`, `label`, `min`/`max`, `error`.

- Always show the format as hint text: "dd/mm/yyyy".
- Store ISO dates (yyyy-mm-dd) in the API; format only at the edge with `AcmeDS.formatDate`.
