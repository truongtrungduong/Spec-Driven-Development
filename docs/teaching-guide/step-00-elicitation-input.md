# Step 0 – Reading the Elicitation Results

## Objective
Understand the raw requirement-elicitation results for the Project Management System. Judge whether they
are complete enough to start the BRD, and log what is missing.

## Inputs
- `00-input/project-brief.md`: company, problem, sponsor.
- `00-input/interviews/`: stakeholder interviews (INT-01 … INT-05).
- `00-input/workshops/`: workshop notes (WS-01, WS-02).
- `00-input/observations/`: as-is process notes, existing spreadsheets and forms.

## Outputs
- `00-input/open-questions-log.md`: open questions (`OQ-xx`) with owner and status.
- `06-verification/reviews/step-00-readiness-review.md`: readiness score per BRD section.

## Activities
1. Read every input file. Highlight goals, pain points, roles, objects (nouns), actions (verbs), rules (numbers, limits, "must", "never") and quality expectations (speed, security).
2. Build a quick **concept list**: candidate roles, entities, processes and rules.
3. Find **conflicts**, for example the sponsor and the PM disagreeing on who approves a project, and **gaps**, for example no information about budgets.
4. Log each conflict or gap as `OQ-xx`, and answer it from the inputs if possible.
5. Score readiness per BRD section: Present / Partial / Missing.

## Checklist
- [ ] Every input file has been read and tagged with its source ID.
- [ ] The concept list covers roles, entities, processes and rules.
- [ ] Conflicts and gaps are logged as OQ-xx with an owner.
- [ ] Readiness ≥ 70 %, with no "Missing – core" item, before you move on.

## Claude Code in this step
| Feature | How it is used |
|---------|----------------|
| CLAUDE.md | Root rule #5: `00-input/` is read-only, and rule #7: never invent business facts |
| Skill | `sdd-elicitation-review`: reads all inputs and produces the concept list, OQ log and readiness score |
| Subagent | `business-analyst`: delegate the review so the main context stays clean |
| Hook | `protect-inputs` blocks any attempt to edit `00-input/`. **Demo:** ask Claude to "fix a typo in interview-01" and watch it get blocked |
| Hook | `session-context` prints "Current step: 0" when the session starts |

**Example prompt:** `Use the sdd-elicitation-review skill to review 00-input and tell me if we are ready for the BRD.`

## Student exercise
Before you run the skill, write your own top-5 open questions by hand. Compare them with Claude's list.
Which did you miss? Which did Claude miss?
