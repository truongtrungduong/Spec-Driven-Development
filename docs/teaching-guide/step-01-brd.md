# Step 1 – Business Requirements Document (BRD)

## Objective
Turn the elicitation results into an agreed business-level description: *why* the system is needed,
*what* business outcomes it must deliver, and *what is in and out of scope*.

## Inputs
- `00-input/*` and the Step 0 readiness review.
- `01-requirements/templates/brd-template.md`.

## Outputs
- `01-requirements/01-brd/BRD.md`.

## Activities
1. Write the problem statement and **SMART business objectives** (`BO-xx`) with KPIs and baselines.
2. Define the scope: in scope, out of scope, and future phases.
3. Do stakeholder analysis and a RACI.
4. Summarise the as-is process, the to-be vision and the gaps.
5. List the **business requirements** (`BR-xxx`). Each one names its source (INT/WS) and links to a BO.
6. Record assumptions (`ASM-xx`), constraints, dependencies and risks.
7. Fill in the sign-off section.

## Checklist
- [ ] Every BO is measurable (KPI, baseline, target, deadline).
- [ ] Every BR is a business need, not a solution ("track time spent per task", not "add a timer button").
- [ ] Every BR cites at least one source.
- [ ] Out of scope is explicit.
- [ ] No technical design (no tables, APIs or screens).

## Claude Code in this step
| Feature | How it is used |
|---------|----------------|
| CLAUDE.md | `01-requirements/CLAUDE.md` is loaded when Claude works in that folder: BA writing rules, no tech detail |
| Skill | `sdd-brd-writer`: follows the template and the citation rules |
| Subagent | `spec-reviewer`: checks every BR against `00-input` and flags any BR without a source |
| Hook | `validate-spec-ids` checks that `BRD.md` contains BO-xx and BR-xxx IDs and the required sections |

**Example prompts:**
- `Use the sdd-brd-writer skill to draft the BRD.`
- `Ask the spec-reviewer agent to verify each BR in the BRD has a valid source in 00-input.`

## Student exercise
Pick three BRs from Claude's draft and trace each one back to the exact sentence in the interview notes.
Is any BR "invented"? If so, change it to an assumption or an open question.
