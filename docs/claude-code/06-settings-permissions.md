# Lesson 6 – Settings and permissions

## Settings files
| File | Scope | Shared in git? |
|------|-------|----------------|
| `.claude/settings.json` | Project, for everyone | Yes |
| `.claude/settings.local.json` | Project, only you | No (git-ignored) |
| `~/.claude/settings.json` | All your projects | – |

## Permissions
```json
"permissions": {
  "allow": ["Bash(npm run:*)", "Bash(npx prisma migrate dev:*)"],
  "deny":  ["Read(./**/.env)", "Bash(git push:*)", "Bash(npx prisma migrate reset:*)"]
}
```
- **allow** pre-approves safe, frequent commands, so students are not interrupted by prompts.
- **deny** always wins. Use it to protect secrets and to block destructive commands (`migrate reset` drops the database).
- Anything else asks for confirmation.

## In this project
The proposed settings, with permissions and hook registration, are in
[settings.example.json](settings.example.json). They are not activated automatically, because changing an
agent's own permissions should be a deliberate human decision. Review the file, then copy it to
`.claude/settings.json`.

## Discussion
- Why should a coding agent not be able to read `.env`?
- What is the risk of `"allow": ["Bash(*)"]`?
- Which commands would you pre-allow for the front-end team?
