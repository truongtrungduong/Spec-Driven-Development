# Lab 12 – Spec-Driven Development (SDD) with Claude Code

A step-by-step teaching project. Students build a **Project Management System (PMS)** for a fictional
company, starting from raw requirement-elicitation results and ending with running software. Every step
produces a **specification**, and each step after that is built only from those specifications.

> **Core rule of SDD:** *No spec, no code.* Every screen, API endpoint, table and test traces back to a
> requirement ID. If you cannot name the spec ID you are implementing, stop and write the spec first.

---

## 1. The process at a glance

```mermaid
flowchart LR
    S0[Step 0<br/>Elicitation results<br/><i>00-input</i>] --> S1[Step 1<br/>BRD<br/><i>01-requirements/01-brd</i>]
    S1 --> S2[Step 2<br/>Product backlog<br/>Epics + User stories<br/><i>01-requirements/02-product-backlog</i>]
    S2 --> S3[Step 3<br/>Supplementary specs<br/>Roles · Workflows · ERD<br/>Data dictionary · NFR · Rules<br/><i>01-requirements/03-supplementary</i>]
    DS[(Pre-defined<br/>Design System<br/><i>02-design-system</i>)] --> S4
    S2 --> S4[Step 4<br/>UI prototype<br/><i>03-ui-prototype</i>]
    S3 --> S4
    S3 --> S5[Step 5<br/>System design<br/>DB · API · Front-end<br/><i>04-system-design</i>]
    S4 --> S5
    S5 --> S6[Step 6<br/>Development<br/><i>05-source-code</i>]
    DS --> S6
    S6 --> S7[Step 7<br/>Verification<br/><i>06-verification</i>]
    S7 -. gaps found .-> S2
```

| Step | Folder | Main outputs | Teaching guide |
|------|--------|--------------|----------------|
| 0 | [00-input/](00-input/) | Interview notes, workshop notes, observations, open questions | [step-00](docs/teaching-guide/step-00-elicitation-input.md) |
| 1 | [01-requirements/01-brd/](01-requirements/01-brd/) | Business Requirements Document | [step-01](docs/teaching-guide/step-01-brd.md) |
| 2 | [01-requirements/02-product-backlog/](01-requirements/02-product-backlog/) | Backlog, epics, prototype-ready user stories | [step-02](docs/teaching-guide/step-02-backlog-user-stories.md) |
| 3 | [01-requirements/03-supplementary/](01-requirements/03-supplementary/) | Role/permission matrix, workflows, ERD, data dictionary, NFRs, business rules | [step-03](docs/teaching-guide/step-03-supplementary-specs.md) |
| – | [02-design-system/](02-design-system/) | **Pre-defined** by the instructor | – |
| 4 | [03-ui-prototype/](03-ui-prototype/) | Screen inventory + clickable HTML prototype | [step-04](docs/teaching-guide/step-04-ui-prototype.md) |
| 5 | [04-system-design/](04-system-design/) | Architecture, DB design + DDL, OpenAPI contract, front-end design, ADRs | [step-05](docs/teaching-guide/step-05-system-design.md) |
| 6 | [05-source-code/](05-source-code/) | PostgreSQL DB, NestJS API (Swagger), React front-end | [step-06](docs/teaching-guide/step-06-development.md) |
| 7 | [06-verification/](06-verification/) | Traceability matrix, acceptance test cases | [step-07](docs/teaching-guide/step-07-verification.md) |

## 2. Target architecture (3 layers)

```mermaid
flowchart LR
    U((User)) --> FE["Front-end<br/>React + Vite + TS<br/>:5173<br/>uses Design System"]
    FE -- "REST / JSON (JWT)" --> API["Backend API server<br/>NestJS + Prisma<br/>:3000<br/>Swagger at /api/docs"]
    API -- SQL --> DB[("PostgreSQL<br/>local :5432")]
```

- **Database:** local PostgreSQL; the schema comes from the ERD and the data dictionary.
- **Backend API:** a separately deployed NestJS server. Its contract is `04-system-design/backend/openapi.yaml`,
  and it serves Swagger UI at `/api/docs` for API testing.
- **Front-end:** a React SPA that **strictly follows the UI prototype** and uses only the pre-defined design system.

## 3. Claude Code in the process

This project also shows students how an AI coding agent fits into SDD. Each Claude Code feature has a job:

| Feature | Where | Role in SDD |
|---------|-------|-------------|
| **CLAUDE.md** (memory) | [CLAUDE.md](CLAUDE.md) + one per layer folder | Standing rules that the agent reads automatically |
| **Skills** | [.claude/skills/](.claude/skills/) | A repeatable procedure for each SDD step (`sdd-brd-writer`, `sdd-implement-story`, …) |
| **Subagents** | [.claude/agents/](.claude/agents/) | Role-based specialists: BA, architect, spec reviewer, QA |
| **Hooks** | [.claude/hooks/](.claude/hooks/) + `.claude/settings.json` | Automatic guardrails, e.g. "no spec, no code", read-only inputs, design-token lint |
| **Slash commands** | [.claude/commands/](.claude/commands/) | Shortcuts: `/sdd-status`, `/sdd-next-step`, `/trace US-012` |

Read [docs/claude-code/](docs/claude-code/) for the lessons on each feature.

> **One-time setup (instructor):** hooks and permissions are registered in `.claude/settings.json`. Review
> [docs/claude-code/settings.example.json](docs/claude-code/settings.example.json), then activate it:
> `Copy-Item docs/claude-code/settings.example.json .claude/settings.json`, and restart Claude Code.

## 4. How to use this folder

1. Read [docs/process/sdd-process-overview.md](docs/process/sdd-process-overview.md) and
   [docs/process/traceability-conventions.md](docs/process/traceability-conventions.md).
2. Open Claude Code in this folder. The `SessionStart` hook prints the current step.
3. Work through the steps in order. Use the teaching guide for each step, and the matching skill:
   `Use the sdd-brd-writer skill to write the BRD`.
4. Before you move to the next step, check the exit criteria in
   [docs/process/definition-of-ready-done.md](docs/process/definition-of-ready-done.md).

## 5. Instructor mode

`00-input/` and `02-design-system/` are read-only sources, and a hook blocks the agent from editing them.
To update them, start Claude Code with the environment variable `SDD_INSTRUCTOR_MODE=1`:

```powershell
$env:SDD_INSTRUCTOR_MODE = "1"; claude
```

The same variable turns off the step-order guard, for example when you prepare a reference solution.
