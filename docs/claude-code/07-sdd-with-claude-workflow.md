# Lesson 7 – Putting it together: SDD × Claude Code

## Step × concept matrix
| Step | CLAUDE.md in effect | Skill | Subagent | Hooks that fire | Commands |
|------|--------------------|-------|----------|-----------------|----------|
| 0 Input | root | sdd-elicitation-review | business-analyst | session-context, protect-inputs | /sdd-status |
| 1 BRD | root + 01-requirements | sdd-brd-writer | business-analyst → spec-reviewer | guard-step-order, validate-spec-ids | /trace BR-xxx |
| 2 Backlog | root + 01-requirements | sdd-user-story-writer | business-analyst → qa-engineer | guard-step-order, validate-spec-ids | /trace BR-xxx |
| 3 Supplementary | root + 01-requirements | sdd-supplementary-specs | business-analyst → spec-reviewer | validate-spec-ids | /trace TBL-xx |
| 4 Prototype | root + 03-ui-prototype | sdd-ui-prototype | spec-reviewer | guard-step-order, lint-design-tokens, protect-inputs | /trace US-xxx |
| 5 Design | root + 04-system-design | sdd-system-design | solution-architect → spec-reviewer | guard-step-order | /trace US-xxx |
| 6 Code | root + backend / frontend | sdd-implement-story | spec-reviewer | guard-step-order, lint-design-tokens, sync-openapi-check | /sdd-next-step |
| 7 Verify | root | sdd-traceability-check | qa-engineer → spec-reviewer | – | /trace, /sdd-status |

## The guardrail pyramid
```mermaid
flowchart BT
    P[Prompt<br/>one-off instruction] --> C[CLAUDE.md<br/>standing rules]
    C --> S[Skills<br/>repeatable procedures]
    S --> A[Subagents<br/>separation of duties, least privilege]
    A --> H[Hooks<br/>deterministic enforcement]
```
Moving up the pyramid makes a rule more reliable, but also more rigid. Put each rule at the lowest level
that is reliable enough for it.

## A typical session (Step 6)
```text
$ claude
[session-context] Current step: 6 – Development. Missing: 05-source-code/frontend/package.json
> /sdd-next-step
  → Implement US-012 "Create task" with the sdd-implement-story skill …
> Use the sdd-implement-story skill for US-012
  (Claude reads the story, SCR-05, API-014/015, TBL-04 … then codes DB → API → UI)
  [lint-design-tokens] TaskForm.tsx line 18: hard-coded colour #e11d48 → Claude replaces it with var(--color-danger)
  [sync-openapi-check] tasks.controller.ts changed → Claude compares it with openapi.yaml: "Contract checked"
> Ask the spec-reviewer agent to audit US-012
  Verdict: PASS WITH COMMENTS – 1 minor finding
```

## Suggested course schedule
| Session | Content |
|---------|---------|
| 1 | SDD overview; Claude Code basics; Lessons 1, 4 (CLAUDE.md, hooks); Step 0 |
| 2 | Step 1 BRD; Lesson 3 (subagents: maker/checker) |
| 3 | Step 2 Backlog and stories; Lesson 2 (skills) |
| 4 | Step 3 Supplementary specs |
| 5 | Step 4 UI prototype with the design system |
| 6 | Step 5 System design; Lesson 5 (commands) |
| 7–8 | Step 6 Development, story by story; Lesson 6 (permissions) |
| 9 | Step 7 Verification; retrospective |
