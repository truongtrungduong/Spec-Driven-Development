# Spec-Driven Development – Process Overview

| Version | Status | Date |
|---------|--------|------|
| 1.0 | Approved (course material) | 2026-12-09 |

## 1. What is Spec-Driven Development?
In Spec-Driven Development (SDD), **specifications are the primary artifact**, and code is derived from them.
Each phase turns the previous phase's specs into more precise specs. Code is the last translation.

Why SDD matters when you work with AI coding agents:
- An agent is only as good as its context. Precise specs give it unambiguous context.
- Specs can be reviewed by people who do not read code: sponsors, users, QA.
- When requirements change, you update the spec and regenerate or adjust the downstream artifacts in a
  controlled way.
- Traceability IDs let anyone, human or agent, answer: *why does this code exist?*

## 2. Phases, entry and exit criteria

| # | Phase | Entry criteria | Activities | Exit criteria (artifacts) |
|---|-------|----------------|------------|---------------------------|
| 0 | Elicitation input | Project brief exists | Collect and review interview, workshop and observation notes; log open questions | `00-input/*` complete; open questions logged (`OQ-xx`) |
| 1 | Business requirements | Step 0 reviewed, readiness ≥ 70 % | Write the BRD: objectives and KPIs, scope, stakeholders, as-is/to-be, business requirements (`BR-xxx`) | `BRD.md` reviewed; every BR cites a source in `00-input` |
| 2 | Product backlog | BRD reviewed | Split the BRs into epics (`EP-xx`) and user stories (`US-xxx`); prioritise with MoSCoW; detail stories to prototype level | Backlog + every Must story meets the Definition of Ready |
| 3 | Supplementary specs | Stories drafted | Role/permission matrix, business workflows (`WF-xx`), ERD (`TBL-xx`), data dictionary, NFRs (`NFR-xxx`), business rules (`BRL-xxx`) | All six documents cross-referenced with the stories |
| 4 | UI prototype | Stories at DoR + design system available | Screen inventory (`SCR-xx`), navigation map, clickable HTML screens using design-system components only | Every Must story maps to ≥ 1 screen; stakeholder walkthrough done |
| 5 | System design | Steps 3 and 4 done | Architecture (C4), DB physical design + DDL, OpenAPI contract (`API-xxx`), sequence diagrams, front-end design, ADRs | `schema.sql` and `openapi.yaml` validate; screen-to-API mapping complete |
| 6 | Development | Design approved | Implement story by story across DB → API → UI; Swagger exposed; DS-only UI | Story meets DoD; Swagger matches `openapi.yaml` |
| 7 | Verification | Code for a release done | Traceability matrix, acceptance tests from the Gherkin acceptance criteria, gap report | 100 % of Must stories traced and passed |

## 3. Artifact flow

```mermaid
flowchart TD
    IN[00-input<br/>interviews · workshops · observations] --> BRD[BRD<br/>BO · BR]
    BRD --> BL[Backlog<br/>EP · US]
    BRD --> SUP[Supplementary<br/>ROLE · WF · TBL · BRL · NFR]
    BL <--> SUP
    BL --> PROTO[UI Prototype<br/>SCR]
    SUP --> PROTO
    DS[(Design System)] --> PROTO
    SUP --> DB[DB design<br/>schema.sql]
    PROTO --> FED[Front-end design]
    BL --> API[OpenAPI contract<br/>API]
    SUP --> API
    DB --> CODE[Source code]
    API --> CODE
    FED --> CODE
    DS --> CODE
    CODE --> VER[Verification<br/>TC · traceability matrix]
    BL --> VER
```

## 4. Change control
1. A change request, or a gap found in a later step, is recorded as `OQ-xx` or `CR-xx`.
2. The owning document is updated first, and its version is bumped.
3. Downstream artifacts that reference the changed IDs are found with `/trace <ID>` and updated.
4. The `spec-reviewer` subagent confirms that there are no stale references.

## 5. Roles in the course
| Course role | Owns | Claude Code subagent |
|-------------|------|---------------------|
| Business Analyst | Steps 0–4 | `business-analyst` |
| Solution Architect | Step 5 | `solution-architect` |
| Developer | Step 6 | main session + `sdd-implement-story` skill |
| QA Engineer | Step 7 | `qa-engineer` |
| Reviewer (any step) | Quality gate | `spec-reviewer` |
