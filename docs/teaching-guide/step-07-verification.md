# Step 7 – Verification and Traceability

## Objective
Prove that the software implements the specification, no more and no less.

## Inputs
- All specs and the source code.

## Outputs (in `06-verification/`)
- `traceability-matrix.md`: BR → US → SCR → API → TBL → TC, with status.
- `test-cases/TC-xxx-*.md`: acceptance test cases derived from the Gherkin acceptance criteria.
- `gap-report.md`: orphans, deviations and untested acceptance criteria.

## Activities
1. Generate the test cases from each acceptance criterion: preconditions, steps, data, expected result.
2. Build the traceability matrix automatically from the IDs in all artifacts.
3. Run the automated tests and record the results.
4. Report the gaps: stories without code, code without stories, failing ACs, NFRs not verified.
5. Feed the gaps back to the owning step as OQ-xx or CR-xx.

## Checklist
- [ ] 100 % of Must stories traced end to end.
- [ ] Every AC has ≥ 1 TC; every TC has a result.
- [ ] No API or screen without a story (scope creep).

## Claude Code in this step
| Feature | How it is used |
|---------|----------------|
| Skill | `sdd-traceability-check`: scans the IDs across the repo and builds the matrix and gap report |
| Subagent | `qa-engineer` writes the TCs; `spec-reviewer` does the final audit |
| Command | `/trace <ID>` for spot checks; `/sdd-status` for the overall progress |

**Example prompt:** `Use the sdd-traceability-check skill and show me the gap report.`

## Student exercise
Introduce a deliberate gap: delete one acceptance criterion's test. Run the skill again and confirm that
it detects the gap.

## Course wrap-up discussion
- Which spec saved you the most rework?
- Where did the AI agent go wrong, and which guardrail (CLAUDE.md, skill, hook) caught it, or should have?
