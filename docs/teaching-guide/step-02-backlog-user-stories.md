# Step 2 – Product Backlog, Epics and Prototype-Ready User Stories

## Objective
Break the business requirements into a prioritised backlog of epics and user stories. Detail each story
enough that a designer can build the UI prototype **without asking questions**.

## Inputs
- `01-requirements/01-brd/BRD.md`.
- Templates: `epic-template.md` and `user-story-template.md`.

## Outputs
- `01-requirements/02-product-backlog/product-backlog.md`: epic list, story index, MoSCoW, release plan.
- `epics/EP-xx-<slug>.md`.
- `user-stories/US-xxx-<slug>.md`.

## Activities
1. Group the BRs into epics, for example EP-01 Project Management, EP-02 Task Management, EP-03 Time Tracking.
2. Write stories with INVEST in mind. Split large stories by workflow step, by business rule or by role.
3. For every story, fill in the **screen specification**: layout regions and a field table (label, type,
   mandatory, validation, default, data source), actions, and role visibility.
4. Describe the **UI states**: empty, loading, error, success and permission-denied.
5. Write the **Gherkin acceptance criteria**: happy path, validation failures and permission checks.
6. Prioritise with MoSCoW and estimate in story points. Draft the release plan.

## What "prototype-ready" means
A story is prototype-ready if a designer could build the screen using only the story and the design system.
Each field has a label, a control type, and validation with exact limits. Each button names what happens
and which message (`MSG-xxx`) is shown.

## Checklist
- [ ] Every BR is covered by ≥ 1 story (no orphan BRs).
- [ ] Every Must story meets the Definition of Ready.
- [ ] Field validations use exact values (for example "max 100 chars"), never "reasonable length".

## Claude Code in this step
| Feature | How it is used |
|---------|----------------|
| Skill | `sdd-user-story-writer`: generates stories from the template, enforcing DoR and Gherkin |
| Subagent | `business-analyst` writes the stories; `qa-engineer` reviews whether the acceptance criteria are testable |
| Hook | `validate-spec-ids`: a story file must be named `US-xxx-slug.md` and contain all required sections. **Demo:** create `create-task.md` without the ID and watch the hook reject it |
| Command | `/trace BR-004` shows which stories cover a BR |

**Example prompt:** `Use the sdd-user-story-writer skill to write all stories for EP-02 Task Management.`

## Student exercise
Write one story yourself with the template, then ask the `qa-engineer` agent to critique its acceptance criteria.
