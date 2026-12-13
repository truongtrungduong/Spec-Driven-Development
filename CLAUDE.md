# CLAUDE.md – Project memory (root)

This repository is a **Spec-Driven Development (SDD)** teaching project. You build a Project Management
System (PMS) for the fictional company *Northwind Digital Agency*, strictly from specifications.

## Golden rules
1. **No spec, no code.** Before you create a screen, endpoint, table or component, name the spec IDs it
   implements (US-xxx, SCR-xx, API-xxx, TBL-xx). If the spec does not exist, stop and say which spec is missing.
2. **Follow the step order.** 0 Input → 1 BRD → 2 Backlog/Stories → 3 Supplementary → 4 Prototype →
   5 System design → 6 Code → 7 Verification. A later step never invents requirements. A gap goes back to
   the step that owns it, and is recorded as an open question.
3. **Specs are the source of truth.** If code and spec disagree, the spec wins until someone updates it.
   Change the spec first, then the code.
4. **Traceability IDs are mandatory.** Use the scheme in `docs/process/traceability-conventions.md`, and put
   IDs in headings, tables, code comments (`// Implements: US-012, BRL-004`) and test names.
5. **Read-only sources.** Never edit `00-input/` (elicitation results) or `02-design-system/` (pre-defined).
   A hook enforces this.
6. **Design system only.** Prototypes and front-end code use design-system tokens and components only:
   no hard-coded colours, font sizes or spacing.
7. **Never invent business facts.** If the input does not state a value (a limit, a status, a role), write
   it as an assumption (`ASM-xx`) or an open question (`OQ-xx`). Do not make it up.

## Where things live
| Need | Location |
|------|----------|
| Raw elicitation results | `00-input/` |
| BRD | `01-requirements/01-brd/BRD.md` |
| Backlog, epics, user stories | `01-requirements/02-product-backlog/` |
| Roles, workflows, ERD, data dictionary, NFR, rules | `01-requirements/03-supplementary/` |
| Document templates | `01-requirements/templates/` |
| Design system (pre-defined) | `02-design-system/` |
| UI prototype | `03-ui-prototype/` |
| Architecture, DDL, OpenAPI, FE design, ADRs | `04-system-design/` |
| Source code (database / backend / frontend) | `05-source-code/` |
| Traceability matrix, test cases | `06-verification/` |

## Tech stack (fixed, see ADR-001 when written)
- Database: PostgreSQL 16 (local), schema managed by Prisma migrations, derived from `04-system-design/database/ddl/schema.sql`.
- Backend: NestJS 10 + TypeScript + Prisma, REST/JSON, JWT auth, Swagger UI at `http://localhost:3000/api/docs`.
- Front-end: React 18 + Vite + TypeScript + React Router + TanStack Query, consuming the design system.

## Working with Claude Code features
- **Skills:** each step has one in `.claude/skills/sdd-*`. Use the matching skill instead of improvising.
- **Subagents:** use `business-analyst` for requirement docs, `solution-architect` for design,
  `spec-reviewer` (read-only) to audit any artifact against its specs, and `qa-engineer` for test cases.
- **Commands:** `/sdd-status` shows progress, `/sdd-next-step` proposes the next task, `/trace <ID>` shows
  where an ID is specified and implemented.

## Writing style
- English. Short sentences. Markdown tables for structured data, and Mermaid for diagrams.
- Every document starts with a header block: Title, Version, Status (Draft/Reviewed/Approved), Date, Author, Sources.
