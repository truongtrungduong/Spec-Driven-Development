# Radio

Exactly one choice from 2–4 visible options, grouped in a `fieldset` with a `legend`.

**States.** default, selected, hover, focus, pressed, disabled (with the reason in its description), error (message under the group), loading.

**Consumer provides:** a shared `name`, `label` (+ optional `description`) per option, `checked`/`onChange`, group `legend` and error message.

- Preselect the most common safe option (e.g. "Paid with my own money").
- More than 4 options → use Select.
