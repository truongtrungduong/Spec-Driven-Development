# Front-end Design – Northwind PMS (React)

| Field | Value |
|-------|-------|
| Title | Front-end design: routes, components, state, API client |
| Version | 0.1 |
| Status | Draft |
| Date | 2026-12-10 |
| Author | Claude Code (sdd-system-design) |
| Sources | 03-ui-prototype/screen-inventory.md, 03-ui-prototype/screens/*, openapi.yaml, ADR-001, ADR-002, ADR-003, ADR-004, ADR-005, role-permission-matrix.md, NFR-001 to NFR-023 |

## 1. Principles
- **The prototype is the specification of the UI.** Each route renders exactly one SCR file: same regions, labels, states and role variants. A difference is a defect (05-source-code/frontend/CLAUDE.md).
- **Design system only**, consumed as described in ADR-005. The wrappers are in `src/components/ds/`.
- **The server decides.** The UI hides actions by role and status for usability. The API enforces every rule (NFR-022).

## 2. Stack and structure
| Concern | Choice |
|---------|--------|
| Build | Vite 5, TypeScript strict |
| UI | React 18.3.1 + ACME Expense DS (ADR-005) |
| Routing | React Router 6 (`createBrowserRouter`) |
| Server state | TanStack Query 5 |
| API types | `openapi-typescript` generates `src/api/schema.d.ts` from `04-system-design/backend/openapi.yaml`; a small `fetch` client uses these types |
| Forms | Controlled state per form; validators in `src/utils/validation.ts` mirror the data dictionary limits |
| Tests | Vitest + Testing Library, names `US-xxx/AC-n` |

```
src/
  main.tsx               # CSS imports, DS bootstrap, router, QueryClientProvider, AuthProvider
  ds-bootstrap.ts        # window.React / ReactDOM + loads bundle.js (ADR-005)
  App.tsx                # route table (section 3)
  api/schema.d.ts        # generated
  api/client.ts          # fetch wrapper: base URL, bearer token, X-Refreshed-Token, ApiError
  api/hooks/*.ts         # one TanStack Query hook per API-xxx (useProjects = API-019, …)
  auth/AuthProvider.tsx  # current user (API-003), login/logout, role helpers
  auth/RequireRole.tsx   # route guard → permission-denied view
  components/ds/         # typed DS wrappers
  components/layout/     # AppShell (SideNav + TopBar), ProjectHeader, ProjectTabs, Badge, Progress, Alert
  pages/SCR-xx-<slug>/   # one folder per screen
  styles/layout.css      # token-only layout helpers ported from proto.css
  utils/format.ts        # date dd/mm/yyyy (ASM-36), usd(), hours()
  utils/status.ts        # PMS status → badge mapping (ASM-35)
```

## 3. Routes (one per SCR)
| Route | SCR | Page component | Roles (guard) |
|-------|-----|----------------|---------------|
| `/sign-in` | SCR-01 | SignInPage | public |
| `/change-password` | SCR-02 | ChangePasswordPage | signed in (forced when `mustChangePassword`) |
| `/users` | SCR-03 | UsersPage | ADMIN |
| `/users/:userId` | SCR-04 | UserDetailPage | ADMIN |
| `/clients` | SCR-05 | ClientsPage | ADMIN |
| `/projects` | SCR-06 | ProjectsPage | PM, TM, DIRECTOR, PMO |
| `/projects/new`, `/projects/:projectId/edit` | SCR-07 | ProjectFormPage | PM |
| `/projects/:projectId` (`?tab=history`) | SCR-08 | ProjectDetailPage | PM, TM, DIRECTOR, PMO (BRL-008 by API) |
| `/projects/:projectId/members` | SCR-09 | ProjectMembersPage | same |
| `/projects/:projectId/milestones` | SCR-10 | ProjectMilestonesPage | same |
| `/projects/:projectId/tasks` | SCR-11 | ProjectTasksPage | same |
| `/projects/:projectId/tasks/:taskId` (`/tasks/new`) | SCR-12 | TaskDetailPage | same |
| `/project-approvals` | SCR-13 | ProjectApprovalsPage | DIRECTOR |
| `/my-tasks` | SCR-14 | MyTasksPage | PM, TM |
| `/timesheet` (`/timesheet/:week`) | SCR-15 | MyTimesheetPage | PM, TM |
| `/approvals` | SCR-16 | TimesheetApprovalsPage | PM, PMO |
| `/portfolio` | SCR-17 | PortfolioPage | DIRECTOR, PMO |
| `/reports/timesheet-compliance` | SCR-18 | CompliancePage | PMO |
| `/cost-rates` | SCR-19 | CostRatesPage (R2) | ADMIN |
| `/allocation` | SCR-20 | ResourceAllocationPage (R2) | PMO |
| `/projects/:projectId/allocation` | SCR-21 | ProjectAllocationPage (R2) | PM, PMO |
| `/projects/:projectId/status-report` | SCR-22 | StatusReportPage (R2) | PM |

Home after sign-in (screen-inventory.md §2): Admin `/users`, Director and PMO `/portfolio`, PM and Team Member `/my-tasks`.
A route outside the user's roles renders the permission-denied view: `EmptyState` with "You do not have permission to do this." (MSG-029).

## 4. Component map (prototype → React)
| Prototype helper / pattern | React component | DS components used |
|----------------------------|-----------------|--------------------|
| `PT.shell`, NAV per role | `AppShell` | SideNav, TopBar |
| `PT.projectHeader`, `projectActions` (DT-03) | `ProjectHeader` | TopBar, Button, badge classes |
| `PT.projectTabs` (ASM-39) | `ProjectTabs` | Button (secondary = active) |
| `PT.badge` (ASM-35) | `StatusBadge` (local; uses `ax-badge-*` classes) | Icon |
| `PT.progress` (BRL-050) | `Progress` | `.ax-progress` |
| `PT.alert` | `InlineAlert` | `.ax-inline-alert-*`, Icon |
| `PT.warnTag` | `WarnTag` | Icon |
| Lists | page-level `DataTable` | DataTable, EmptyState |
| Dialogs | page-level | Modal, TextInput, Button |
| Feedback | `useToast()` context | Toast |
| Kanban (SCR-11) | `TaskBoard` | Card per task |
| Grids (SCR-15, SCR-20) | `HoursGrid`, `AllocationGrid` | DataTable + TextInput `size="sm"` |
| Side panels | page-level | Card |

## 5. State management
- **Server state:** TanStack Query only. Query keys follow resources: `['projects', filters]`, `['project', id]`, `['tasks', projectId, filters]`, `['timesheet', week]`, and so on.
- **Mutations** invalidate the affected keys. For example, a project transition (API-023) invalidates `['project', id]`, `['projects']`, `['status-history', id]` and `['portfolio']`.
- **Defaults:** `staleTime` 30 s, `retry` 1 for queries and 0 for mutations. Errors show `Alert` MSG-053 with Retry (NFR-001, NFR-002).
- **UI state** (dialogs, filters, Board or List view) lives in the page with `useState`. Filters that should survive a reload use URL search parameters.

## 6. Authentication and session (ADR-002)
- Login (API-001) returns `{token, user}`. The token is kept in memory and in `sessionStorage`, so a page reload keeps the session within the tab.
- `client.ts` sends `Authorization: Bearer`. When a response carries `X-Refreshed-Token`, the client replaces the stored token (sliding 30-minute session, BRL-006).
- A 401 on any call clears the session and redirects to `/sign-in?expired=1`, which shows MSG-004.
- When `user.mustChangePassword` is true, every route redirects to `/change-password` (BRL-007).

## 7. Errors and validation (ADR-003)
- `ApiError {status, code, message, messageId, details[]}`.
  - 422 with `details[{field, message}]`: the error appears under the field.
  - 409 and 423: Toast or alert with `message`.
  - 403: Toast with MSG-029.
- Client-side validation repeats the data-dictionary limits to give fast feedback: required (MSG-013), max length (MSG-020), email (MSG-014), hours in steps of 0.25 (MSG-041), allocation 1–100 (MSG-072). The texts come from `src/utils/messages.ts`, a copy of the MSG catalogue with IDs.

## 8. Formats
| Data | Display | Source |
|------|---------|--------|
| Date | dd/mm/yyyy via `AcmeDS.formatDate` | ASM-36 |
| Date-time | dd/mm/yyyy HH:mm, time zone Asia/Ho_Chi_Minh | ASM-36, NFR (time zone) |
| Money | `66,000 USD` | ASM-37 |
| Hours | `16 h`, `7.5 h` | data dictionary |
| ISO week | `2026-W50 (07 Dec – 13 Dec 2026)` | US-018 |

## 9. Non-functional
| NFR | How |
|-----|-----|
| NFR-001/002 (response) | Query caching; lists paged server-side (ADR-004) |
| NFR-003, NFR-015 (keyboard) | Native inputs in grids; Tab order follows day columns |
| NFR-012/013 (browsers, ≥ 1280 px) | Desktop layout only; DS web variants |
| NFR-014 (accessibility) | DS components; badges always carry text and an icon |
| NFR-016, NFR-022 (security) | No secrets in the client; role guards are for usability only |

## 10. Traceability
Each page file starts with `// Implements: SCR-xx | US-… | API-…`. The UI-action-to-API detail is in `screen-to-api-mapping.md`.

## 11. Implementation notes (Step 6)
| Topic | Decision | Reason |
|-------|----------|--------|
| DS loading | `ds-bootstrap.ts` sets `window.React`, then loads `bundle.js` with a dynamic `import()`. `App` is imported only after that. | Same order as ADR-005, and Vite bundles the file. The bundle reads only `window.React`, not `ReactDOM`. |
| Project tabs | `ProjectFrame` renders the header, tabs and transition dialogs for SCR-08…SCR-12, SCR-21 and SCR-22. Header actions open the dialog in place, on any tab. | The prototype sends every action to SCR-08. The dialogs are the same, and the user stays on the tab. |
| Job role filters (SCR-18, SCR-20) | Filtered in the browser by the job role name in the report rows | API-013 (`/job-roles`) is Admin-only, so a PMO Manager cannot load the job role list. The API filter `jobRoleId` stays available. |
| "Unassigned" filter (SCR-11) | Filtered in the browser | API-032 has no "unassigned" value for `assigneeId` |
| Bulk selection (SCR-16) | DS Checkbox column | DS gap, see screen-inventory.md §5 |
| Contract additions | `Task.commentCount`, `Task.loggedHours` | See api-design.md §6 |
