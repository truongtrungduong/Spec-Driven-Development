# Sequence Diagrams – Northwind PMS

| Title | Version | Status | Date | Author | Sources |
|-------|---------|--------|------|--------|---------|
| Key sequence diagrams | 0.1 | Draft | 2026-12-10 | Solution Architect (Claude) | openapi.yaml, ADR-002, ADR-003, WF-01, WF-03, business-rules.md |

## SD-01 – Sign in (API-001, US-001, BRL-005, BRL-046)
```mermaid
sequenceDiagram
    actor U as User
    participant FE as Front end (SCR sign-in)
    participant API as AuthController / AuthService
    participant DB as PostgreSQL
    U->>FE: email + password
    FE->>API: POST /api/v1/auth/login
    API->>DB: SELECT user by email (citext)
    alt unknown email
        API->>DB: INSERT audit_log SIGN_IN_FAILED (user null, details = email)
        API-->>FE: 401 {code: UNAUTHENTICATED, messageId: MSG-001}
    else locked_until > now
        API-->>FE: 423 {code: BRL-005, messageId: MSG-002}
    else status = INACTIVE
        API-->>FE: 401 {code: BRL-003, messageId: MSG-003}
    else wrong password
        API->>DB: failed_attempts + 1, if 5 → locked_until = now + 15 min
        API->>DB: INSERT audit_log SIGN_IN_FAILED
        API-->>FE: 401 MSG-001 (or 423 MSG-002 at the 5th attempt)
    else correct
        API->>DB: failed_attempts = 0, last_activity_at = now
        API->>DB: INSERT audit_log SIGN_IN
        API-->>FE: 200 {accessToken, expiresIn: 1800, user{mustChangePassword}}
        FE->>FE: mustChangePassword ? route to change password (US-002) : home by role
    end
```

## SD-02 – Create project (API-020, US-006, BRL-010…BRL-014, BRL-021)
```mermaid
sequenceDiagram
    actor PM as Project Manager
    participant FE as Front end (project form)
    participant API as ProjectsController / ProjectsService
    participant DB as PostgreSQL
    PM->>FE: fill in the form, Save
    FE->>FE: client-side validation (same rules as the DTO)
    FE->>API: POST /api/v1/projects (Bearer)
    API->>API: JwtGuard → RolesGuard(PROJECT_MANAGER) → ValidationPipe
    API->>DB: BEGIN
    API->>DB: client is ACTIVE? (BRL-010) else 422 MSG-070
    API->>DB: pg_advisory_xact_lock(year), next code NW-YYYY-NNN (BRL-011)
    API->>DB: INSERT project (status DRAFT, pm_id = current user)
    API->>DB: INSERT project_member (PM, BRL-021)
    API->>DB: INSERT project_status_history (null → DRAFT, BRL-019)
    API->>DB: COMMIT
    API-->>FE: 201 Project {code, allowedActions}
    FE-->>PM: toast "Project NW-2027-001 created", go to project detail
```

## SD-03 – Approve a timesheet block (API-050, US-020, BRL-038, BRL-040, BRL-041, BRL-046)
```mermaid
sequenceDiagram
    actor AP as Approver (PM or PMO Manager)
    participant FE as Front end (approvals)
    participant API as TimesheetsService
    participant DB as PostgreSQL
    AP->>FE: Approve
    FE->>API: POST /api/v1/timesheet-blocks/{id}/approve
    API->>DB: load block + week owner + project
    API->>API: approver rule (DT-02): owner is the project PM → PMO Manager, else project PM
    alt not the approver
        API-->>FE: 403 FORBIDDEN
    else block not SUBMITTED
        API-->>FE: 409 {code: BRL-040}
    else OK
        API->>DB: BEGIN
        API->>DB: UPDATE block → APPROVED, approver, decided_at
        API->>DB: INSERT timesheet_approval_history (APPROVED)
        API->>DB: INSERT audit_log TIMESHEET_APPROVED
        API->>DB: all blocks of the week APPROVED? → week FULLY_APPROVED (BRL-040)
        API->>DB: COMMIT
        API-->>FE: 200 BlockDetail
        FE-->>AP: toast MSG-048
    end
```

## SD-04 – Permission denied: Team Member tries to edit a task (API-035, NFR-022, BRL-028)
```mermaid
sequenceDiagram
    actor TM as Team Member
    participant FE as Front end
    participant API as TasksController
    TM->>FE: (button hidden in the UI, but the request is crafted manually)
    FE->>API: PATCH /api/v1/tasks/{id}
    API->>API: JwtGuard OK → RolesGuard: PROJECT_MANAGER required
    API-->>FE: 403 {code: FORBIDDEN, messageId: MSG-029}
    Note over API: Never rely on hidden UI controls, the server checks every call (NFR-022)
```

## SD-05 – Submit week and Friday reminder (API-046, US-019, US-024, BRL-036, BRL-045)
```mermaid
sequenceDiagram
    actor TM as Team Member
    participant API as TimesheetsService
    participant DB as PostgreSQL
    participant N as NotificationsService
    participant CRON as Scheduler (UTC+7)
    TM->>API: POST /api/v1/me/timesheets/2027-W23/submit
    API->>DB: week DRAFT? set SUBMITTED, submitted_at, is_late (after Mon 12:00 next week)
    API->>DB: all DRAFT blocks → SUBMITTED
    API->>N: notify approvers (PMs, or the PMO for a PM's own block)
    N->>DB: INSERT email_outbox rows
    API-->>TM: 200 TimesheetWeek (status SUBMITTED, late flag)
    CRON->>N: Friday 15:00 – people without a submitted week
    N->>DB: INSERT email_outbox (MSG-067)
    CRON->>N: every minute – send PENDING emails via SMTP, retry ≤ 3 (NFR-017)
```
