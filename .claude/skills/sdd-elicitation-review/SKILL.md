---
name: sdd-elicitation-review
description: SDD Step 0. Reviews the requirement-elicitation results in 00-input (interviews, workshops, observations) for the Project Management System, extracts a concept list (roles, entities, processes, rules), logs conflicts and gaps as OQ-xx, and scores readiness for writing the BRD. Use when the user asks to review the inputs, check readiness, or start Step 0.
---

# SDD Step 0 – Elicitation review

## Inputs (read-only, never edit)
`00-input/project-brief.md`, `00-input/interviews/*`, `00-input/workshops/*`, `00-input/observations/*`.

## Outputs
1. `00-input/open-questions-log.md`, the only file in 00-input you may update. Use this table:
   `| ID | Question | Raised from (source §) | Owner | Status (Open/Answered) | Answer / Decision |`
2. `06-verification/reviews/step-00-readiness-review.md`.

## Procedure
1. Read every input file completely. Note each file's source ID (INT-xx, WS-xx, OBS-xx).
2. Extract a **concept list** with a source for each item:
   - Roles / actors, business objects (nouns → candidate entities), processes (verbs → candidate workflows),
     rules (numbers, limits, "must", "never", "only"), quality expectations (speed, security, devices), KPIs.
3. Detect **conflicts**, where two sources disagree, and **gaps**, where a BRD section has no evidence.
4. For each conflict or gap, add an OQ-xx row. Name the owner as a stakeholder role.
5. Score readiness per BRD section (Problem, Objectives/KPIs, Scope, Stakeholders, As-Is, To-Be, Business
   requirements, Policies/Rules, Constraints, Risks): **Present / Partial / Missing**. Mark the core
   sections (Problem, Objectives, Scope, Stakeholders, Business requirements) as core.
6. Readiness % = (Present + 0.5 × Partial) / total. **Go** if ≥ 70 % and no core section is Missing.

## Report format (`step-00-readiness-review.md`)
- Summary verdict (Go / No-go) and score.
- Section checklist table: Section | Status | Evidence (source §) | Gap.
- Concept list tables.
- Top open questions.

## Rules
- Never invent facts. Quote or paraphrase with a source reference.
- Do not write the BRD in this step.
