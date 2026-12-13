# Screen Inventory – Northwind PMS prototype

| Field | Value |
|-------|-------|
| Title | Screen inventory and navigation map (Step 4) |
| Version | 0.1 |
| Status | Draft |
| Date | 2026-12-10 |
| Author | Claude Code (sdd-ui-prototype) |
| Sources | US-001 to US-031, role-permission-matrix.md, business-rules.md (BRL, MSG, ASM), 02-design-system/acme-expense-ds |

## 1. Screens

Open `screens/index.html` in a browser. Every screen has a toolbar to switch **role** and **UI state**, and a **spec panel** that lists its stories, rules, messages and APIs.
URL parameters: `?role=PM|TM|DIRECTOR|PMO|ADMIN`, `?state=<state name>`, `?project=p1…p4`, `?task=t1…t5`.

| SCR | Screen | Stories | Roles | Entry point | File |
|-----|--------|---------|-------|-------------|------|
| SCR-01 | Sign in | US-001 | All | Any address when not signed in | screens/SCR-01-sign-in.html |
| SCR-02 | Change password | US-002 | All | User menu; forced after sign-in | screens/SCR-02-change-password.html |
| SCR-03 | Users (list, Create user modal) | US-003 | Admin | Navigation "Users" | screens/SCR-03-users.html |
| SCR-04 | User detail | US-004 | Admin | Row in Users | screens/SCR-04-user-detail.html |
| SCR-05 | Clients (list, form modal) | US-005 | Admin | Navigation "Clients" | screens/SCR-05-clients.html |
| SCR-06 | Projects ("My projects") | US-010 | PM, Team Member, Director, PMO Manager | Navigation "Projects" | screens/SCR-06-projects.html |
| SCR-07 | Project form (new, edit) | US-006 | PM | "New project" on SCR-06; "Edit" on SCR-08 | screens/SCR-07-project-form.html |
| SCR-08 | Project detail: Overview, History, status dialogs, Budget panel (R2) | US-010, US-007, US-008, US-009, US-027 | PM, Director, PMO Manager, members | Row in SCR-06 / SCR-17 | screens/SCR-08-project-detail.html |
| SCR-09 | Project members tab | US-011 | PM (edit); others read | Tab "Members" | screens/SCR-09-project-members.html |
| SCR-10 | Project milestones tab | US-012 | PM (edit); others read | Tab "Milestones" | screens/SCR-10-project-milestones.html |
| SCR-11 | Project tasks tab (board and list) | US-014, US-013 (entry) | Members, Director, PMO Manager | Tab "Tasks" | screens/SCR-11-project-tasks.html |
| SCR-12 | Task detail and task form (side panel), comments, delete | US-013, US-014, US-015, US-016 | PM, assignee, members | Card on SCR-11; row on SCR-14 | screens/SCR-12-task-detail.html |
| SCR-13 | Project approvals | US-008 | Director | Navigation "Project approvals" | screens/SCR-13-project-approvals.html |
| SCR-14 | My tasks | US-017 | PM, Team Member | Navigation "My tasks" (home) | screens/SCR-14-my-tasks.html |
| SCR-15 | My timesheet (grid, submit, block status) | US-018, US-019 | PM, Team Member | Navigation "Timesheet" | screens/SCR-15-my-timesheet.html |
| SCR-16 | Timesheet approvals | US-020 | PM, PMO Manager | Navigation "Approvals" | screens/SCR-16-timesheet-approvals.html |
| SCR-17 | Portfolio (+ R2 budget columns) | US-021, US-027 | Director, PMO Manager | Navigation "Portfolio" (home) | screens/SCR-17-portfolio.html |
| SCR-18 | Timesheet compliance | US-022 | PMO Manager | Navigation "Reports → Timesheet compliance" | screens/SCR-18-timesheet-compliance.html |
| SCR-19 | Hourly cost rates (R2) | US-026 | Admin | Navigation "Cost rates" | screens/SCR-19-cost-rates.html |
| SCR-20 | Resource allocation (R2) | US-029 | PMO Manager | Navigation "Resource allocation" | screens/SCR-20-resource-allocation.html |
| SCR-21 | Project allocation tab (R2) | US-030 | PM, PMO Manager | Tab "Allocation" | screens/SCR-21-project-allocation.html |
| SCR-22 | Status report (R2) | US-031 | PM | Tab "Status report" | screens/SCR-22-status-report.html |

Stories without a screen: US-023 (emails), US-024 (reminders), US-025 (audit log, no UI in scope) and US-028 (budget alert email). They are system behaviour (see `04-system-design/backend/api-design.md` §2).

## 2. Navigation map

```mermaid
flowchart LR
  S01[SCR-01 Sign in] --> S02[SCR-02 Change password]
  S01 --> HOME{Home by role}
  HOME -->|Admin| S03[SCR-03 Users] --> S04[SCR-04 User detail]
  HOME -->|Admin| S05[SCR-05 Clients]
  HOME -->|Admin R2| S19[SCR-19 Cost rates]
  HOME -->|PM / Team Member| S14[SCR-14 My tasks]
  HOME -->|Director / PMO| S17[SCR-17 Portfolio]
  S14 --> S12[SCR-12 Task detail]
  S14 -.-> S06[SCR-06 Projects]
  S14 -.-> S15[SCR-15 My timesheet]
  S06 --> S07[SCR-07 Project form]
  S06 --> S08[SCR-08 Project detail]
  S17 --> S08
  S08 --- S09[SCR-09 Members]
  S08 --- S10[SCR-10 Milestones]
  S08 --- S11[SCR-11 Tasks] --> S12
  S08 --- S21[SCR-21 Allocation R2]
  S08 --- S22[SCR-22 Status report R2]
  S08 --> S07
  S17 -->|Director| S13[SCR-13 Project approvals] --> S08
  S15 -.-> S16[SCR-16 Timesheet approvals]
  S17 -->|PMO| S16
  S17 -->|PMO| S18[SCR-18 Compliance]
  S17 -->|PMO R2| S20[SCR-20 Resource allocation]
```

Main navigation per role (SideNav):

| Role | Items |
|------|-------|
| Admin | Users, Clients, Cost rates (R2) |
| Director | Portfolio, Projects, Project approvals |
| PMO Manager | Portfolio, Projects, Approvals, Timesheet compliance, Resource allocation (R2) |
| Project Manager | My tasks, Projects, Timesheet, Approvals |
| Team Member | My tasks, Projects, Timesheet |

## 3. Status mapping to design-system badges (ASM-35)

ACME Expense DS has badge styles for expense-claim statuses only. PMS statuses reuse the closest style, always with the PMS label and an icon, so colour is never the only signal (NFR-014).

| PMS status | Badge style | Icon |
|------------|-------------|------|
| Project Draft / Task To Do / Week, block Draft / Account Inactive | draft | pencil (minus for Inactive) |
| Project Pending Approval / Task In Review / Compliance Late | pending-manager | clock / eye |
| Project On Hold | pending-director | hourglass |
| Project Active / Task Done / Block Approved / Week Fully approved / Milestone Achieved / Account Active / On time | approved | check-circle |
| Task In Progress / Week, block Submitted / Milestone Open | submitted | refresh / send / clock |
| Project Completed | paid | check |
| Project Cancelled / Block Rejected / Not submitted / Account Locked | rejected | x-circle / alert |

Not statuses: **priority** is text with an arrow icon; **Overdue** and **Late** tags and budget or allocation warnings (BRL-027, BRL-050, BRL-051) use the warning token with an alert icon.

## 4. Composition patterns (no new components)

| Need | Built from |
|------|------------|
| Kanban board (SCR-11) | DS Card per task inside four column containers (layout only) |
| Timesheet and allocation grids (SCR-15, SCR-20) | DS DataTable with small DS TextInput cells; totals as a last row |
| Progress and budget bars | DS `.ax-progress` class; warning variant uses `var(--warning)` |
| Side panel (SCR-12, SCR-13, SCR-14, SCR-16) | DS Card beside the list |
| Alerts | DS `.ax-inline-alert-*` classes |
| Layout helpers | `screens/_shared/proto.css` (spacing and colour from tokens only) |

## 5. Design-system gaps (decisions and open questions)

| ID | Gap | Interim decision |
|----|-----|------------------|
| ASM-35 | Badges cover claim statuses only | Mapping in §3 |
| ASM-36 | DS formats dates as dd/mm/yyyy; stories said YYYY-MM-DD | Display dd/mm/yyyy and dd/mm/yyyy HH:mm; stories updated |
| ASM-37 | AmountInput is VND-only | TextInput with "USD" / "USD/h" suffix |
| ASM-38 / OQ-15 | No text area | Single-line TextInput with the same length limits |
| OQ-16 | SideNav brand fixed to "ACME Expense" | Kept; waiting for the design-system owner |
| ASM-39 / OQ-17 | No Tabs component | Buttons used as tab links (active = secondary) |
| ASM-40 | Select is single-choice | Checkbox groups for multi-select filters and pickers |
| – | No tooltip | Disabled "Delete task" shows MSG-038 as hint text (SCR-12) |
| – | `DataTable selectable` keeps its selection inside the component and has no change callback (found in Step 6) | SCR-16 bulk approve uses a first column of DS `Checkbox` components, with a select-all Checkbox in the header |

The ASMs are registered in `01-requirements/03-supplementary/business-rules.md` §4. OQ-15 to OQ-17 are in the BRD's open-questions table. They are not in `00-input/open-questions-log.md`, because that folder is read-only. The instructor can copy them there.
Mobile components are not used: the application targets desktop browsers (NFR-012, NFR-013).
