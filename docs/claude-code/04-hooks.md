# Lesson 4 – Hooks: guardrails that are always enforced

## What it is
A **hook** is a shell command that Claude Code runs automatically at a lifecycle event. Hooks are
registered in `.claude/settings.json`. Unlike CLAUDE.md (guidance that the model may forget or misjudge),
a hook is **deterministic**: it runs every time.

| Event | When | Typical SDD use |
|-------|------|-----------------|
| `SessionStart` | A session starts or resumes | Inject the project status into the context |
| `UserPromptSubmit` | Before Claude processes a prompt | Add context, block prompts |
| `PreToolUse` | Before a tool runs (can **block** it) | Protect files, enforce step order |
| `PostToolUse` | After a tool succeeds | Validate or lint what was written, then feed problems back |
| `Stop` | Claude is about to finish its answer | Force a final check before "done" |

**Contract:** the hook receives JSON on stdin (`tool_name`, `tool_input.file_path`, `tool_input.content` …).
Exit code `0` = OK (for SessionStart, stdout is added to the context). Exit code `2` = block or feed back:
stderr is shown to Claude, which must react to it.

## Hooks in this project (`.claude/hooks/`, Node.js so they run on Windows, macOS and Linux)
| Script | Event | Rule enforced |
|--------|-------|---------------|
| `session-context.js` | SessionStart | Prints the step checklist, current step, open-question count |
| `protect-inputs.js` | PreToolUse (Write/Edit) | `00-input/` and `02-design-system/` are read-only |
| `guard-step-order.js` | PreToolUse (Write/Edit) | **No spec, no code**: blocks downstream files when upstream specs are missing, or when code cites a non-existent US |
| `validate-spec-ids.js` | PostToolUse (Write/Edit) | File naming (`US-xxx-slug.md`), required template sections, Gherkin, well-formed IDs |
| `lint-design-tokens.js` | PostToolUse (Write/Edit) | No raw `#hex`, `rgb()`, `px` or font-family in prototype or front-end code |
| `sync-openapi-check.js` | Stop | If controllers or DTOs changed after `openapi.yaml`, Claude must check the contract before finishing |

Shared helpers are in `.claude/hooks/lib/sdd-common.js`. Instructors bypass the input and step guards with
the environment variable `SDD_INSTRUCTOR_MODE=1`.

## Activating the hooks
The registration lives in `.claude/settings.json`. A reference copy is in
[settings.example.json](settings.example.json). Review it, then copy it to `.claude/settings.json`:
```powershell
Copy-Item docs/claude-code/settings.example.json .claude/settings.json
```
Restart Claude Code and run `/hooks` to check that they are registered.

## Testing a hook by hand
```powershell
'{"tool_name":"Edit","tool_input":{"file_path":"00-input/project-brief.md","new_string":"x"}}' | node .claude/hooks/protect-inputs.js
echo $LASTEXITCODE   # 2 = blocked, and the reason is printed on stderr
```

## Demos
1. *"Fix the typo in interview-01."* → `protect-inputs` blocks it.
2. In Step 2, *"Create the backend controller for tasks."* → `guard-step-order` blocks it (no `openapi.yaml`).
3. *"Make the save button #ff0000."* → `lint-design-tokens` reports it, and Claude switches to a token.
4. Create `create-task.md` in user-stories → `validate-spec-ids` asks for the `US-xxx-` name and the sections.

## Discussion: CLAUDE.md or hook?
| Use CLAUDE.md when… | Use a hook when… |
|--------------------|------------------|
| Judgement is needed ("write clearly") | The rule is mechanical and checkable |
| Breaking the rule is costly but recoverable | Breaking the rule is unacceptable |
| | You want the same result every time, for every student |

## Exercise
Write a `PostToolUse` hook that rejects a user story whose acceptance criteria contain fewer than 3 scenarios.
