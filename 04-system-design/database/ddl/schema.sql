-- =====================================================================================
-- Northwind PMS – PostgreSQL 16 schema
-- Derived from: 01-requirements/03-supplementary/erd.md and data-dictionary.md (TBL-01…TBL-17)
-- Design notes: 04-system-design/database/database-design.md
-- Run: psql -d pms -f schema.sql      (requires PostgreSQL 13+ for gen_random_uuid())
-- =====================================================================================

BEGIN;

CREATE EXTENSION IF NOT EXISTS citext;   -- case-insensitive email (BRL-001)

-- ---------- Enumerations (code lists, data-dictionary.md "Code Lists") ----------
-- Database codes are UPPER_SNAKE; the UI labels are mapped in database-design.md §3.
CREATE TYPE system_role      AS ENUM ('ADMIN', 'DIRECTOR', 'PMO_MANAGER', 'PROJECT_MANAGER', 'TEAM_MEMBER');
CREATE TYPE record_status    AS ENUM ('ACTIVE', 'INACTIVE');                                  -- account, client
CREATE TYPE project_type     AS ENUM ('FIXED_PRICE', 'TIME_AND_MATERIALS');
CREATE TYPE project_status   AS ENUM ('DRAFT', 'PENDING_APPROVAL', 'ACTIVE', 'ON_HOLD', 'COMPLETED', 'CANCELLED'); -- WF-01
CREATE TYPE milestone_status AS ENUM ('OPEN', 'ACHIEVED');
CREATE TYPE task_priority    AS ENUM ('LOW', 'MEDIUM', 'HIGH', 'URGENT');
CREATE TYPE task_status      AS ENUM ('TO_DO', 'IN_PROGRESS', 'IN_REVIEW', 'DONE');                -- WF-02
CREATE TYPE week_status      AS ENUM ('DRAFT', 'SUBMITTED', 'FULLY_APPROVED');                     -- WF-03 §3.1
CREATE TYPE block_status     AS ENUM ('DRAFT', 'SUBMITTED', 'APPROVED', 'REJECTED');               -- WF-03 §3.2
CREATE TYPE approval_decision AS ENUM ('APPROVED', 'REJECTED');
CREATE TYPE audit_action     AS ENUM ('SIGN_IN', 'SIGN_IN_FAILED', 'PROJECT_STATUS_CHANGED', 'TIMESHEET_APPROVED', 'TIMESHEET_REJECTED'); -- BRL-046
CREATE TYPE email_status     AS ENUM ('PENDING', 'SENT', 'FAILED');                                -- technical, NFR-017

-- ---------- TBL-02 job_role ----------
CREATE TABLE job_role (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name              VARCHAR(50)   NOT NULL UNIQUE,
    hourly_cost_rate  NUMERIC(10,2) CHECK (hourly_cost_rate >= 0),
    rate_changed_at   TIMESTAMPTZ,
    created_at        TIMESTAMPTZ   NOT NULL DEFAULT now(),
    updated_at        TIMESTAMPTZ   NOT NULL DEFAULT now()
);

-- ---------- TBL-01 user ----------
CREATE TABLE "user" (
    id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name             VARCHAR(100) NOT NULL CHECK (length(trim(full_name)) >= 1),
    email                 CITEXT       NOT NULL UNIQUE CHECK (length(email) <= 254 AND email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
    password_hash         VARCHAR(255) NOT NULL,
    job_role_id           UUID         NOT NULL REFERENCES job_role(id),
    system_role           system_role  NOT NULL DEFAULT 'TEAM_MEMBER',
    status                record_status NOT NULL DEFAULT 'ACTIVE',
    failed_attempts       SMALLINT     NOT NULL DEFAULT 0 CHECK (failed_attempts BETWEEN 0 AND 5),
    locked_until          TIMESTAMPTZ,
    must_change_password  BOOLEAN      NOT NULL DEFAULT TRUE,
    last_activity_at      TIMESTAMPTZ,
    token_version         INTEGER      NOT NULL DEFAULT 0,     -- technical, ADR-002 (logout invalidates tokens)
    created_at            TIMESTAMPTZ  NOT NULL DEFAULT now(),
    created_by            UUID         REFERENCES "user"(id),
    updated_at            TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_by            UUID         REFERENCES "user"(id)
);
CREATE INDEX ix_user_status_role ON "user"(status, system_role);

-- ---------- TBL-17 job_role_rate_history ----------
CREATE TABLE job_role_rate_history (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    job_role_id       UUID          NOT NULL REFERENCES job_role(id),
    hourly_cost_rate  NUMERIC(10,2) NOT NULL CHECK (hourly_cost_rate >= 0),
    valid_from        TIMESTAMPTZ   NOT NULL DEFAULT now(),
    changed_by        UUID          NOT NULL REFERENCES "user"(id),
    CONSTRAINT uq_rate_history UNIQUE (job_role_id, valid_from)
);

-- ---------- TBL-03 client ----------
CREATE TABLE client (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name            VARCHAR(100)  NOT NULL CHECK (length(trim(name)) >= 1),
    contact_person  VARCHAR(100)  NOT NULL CHECK (length(trim(contact_person)) >= 1),
    contact_email   VARCHAR(254)  NOT NULL CHECK (contact_email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
    phone           VARCHAR(30)   CHECK (phone ~ '^[0-9 +()\-]*$'),
    status          record_status NOT NULL DEFAULT 'ACTIVE',
    created_at      TIMESTAMPTZ   NOT NULL DEFAULT now(),
    created_by      UUID          REFERENCES "user"(id),
    updated_at      TIMESTAMPTZ   NOT NULL DEFAULT now(),
    updated_by      UUID          REFERENCES "user"(id)
);
CREATE INDEX ix_client_status_name ON client(status, name);

-- ---------- TBL-04 project ----------
CREATE TABLE project (
    id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code                    VARCHAR(11)    NOT NULL UNIQUE CHECK (code ~ '^NW-[0-9]{4}-[0-9]{3}$'),   -- BRL-011
    name                    VARCHAR(100)   NOT NULL CHECK (length(trim(name)) >= 1),
    client_id               UUID           NOT NULL REFERENCES client(id),
    project_type            project_type   NOT NULL,
    pm_id                   UUID           NOT NULL REFERENCES "user"(id),
    start_date              DATE           NOT NULL,
    end_date                DATE           NOT NULL,
    budget_hours            NUMERIC(10,2)  NOT NULL CHECK (budget_hours > 0),                       -- BRL-014
    budget_amount           NUMERIC(12,2)  NOT NULL CHECK (budget_amount > 0),                      -- BRL-014
    status                  project_status NOT NULL DEFAULT 'DRAFT',
    budget_warning_sent_at  TIMESTAMPTZ,
    created_at              TIMESTAMPTZ    NOT NULL DEFAULT now(),
    created_by              UUID           REFERENCES "user"(id),
    updated_at              TIMESTAMPTZ    NOT NULL DEFAULT now(),
    updated_by              UUID           REFERENCES "user"(id),
    CONSTRAINT ck_project_dates CHECK (end_date >= start_date)                                      -- BRL-013
);
CREATE INDEX ix_project_status   ON project(status);
CREATE INDEX ix_project_pm       ON project(pm_id);
CREATE INDEX ix_project_client   ON project(client_id);

-- ---------- TBL-05 project_member ----------
CREATE TABLE project_member (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id  UUID        NOT NULL REFERENCES project(id),
    user_id     UUID        NOT NULL REFERENCES "user"(id),
    added_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
    removed_at  TIMESTAMPTZ,
    CONSTRAINT ck_member_dates CHECK (removed_at IS NULL OR removed_at >= added_at)
);
-- One current membership per user and project (BRL-020)
CREATE UNIQUE INDEX uq_member_current ON project_member(project_id, user_id) WHERE removed_at IS NULL;
CREATE INDEX ix_member_user ON project_member(user_id) WHERE removed_at IS NULL;

-- ---------- TBL-06 project_status_history ----------
CREATE TABLE project_status_history (
    id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id   UUID           NOT NULL REFERENCES project(id),
    from_status  project_status,
    to_status    project_status NOT NULL,
    changed_by   UUID           NOT NULL REFERENCES "user"(id),
    changed_at   TIMESTAMPTZ    NOT NULL DEFAULT now(),
    reason       VARCHAR(500),
    -- BRL-016: reject (Pending Approval → Draft) and cancel need a reason
    CONSTRAINT ck_status_reason CHECK (
        NOT ((from_status = 'PENDING_APPROVAL' AND to_status = 'DRAFT') OR to_status = 'CANCELLED')
        OR (reason IS NOT NULL AND length(trim(reason)) >= 1))
);
CREATE INDEX ix_status_history_project ON project_status_history(project_id, changed_at);

-- ---------- TBL-07 milestone ----------
CREATE TABLE milestone (
    id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id   UUID             NOT NULL REFERENCES project(id),
    name         VARCHAR(100)     NOT NULL CHECK (length(trim(name)) >= 1),
    due_date     DATE             NOT NULL,
    status       milestone_status NOT NULL DEFAULT 'OPEN',
    achieved_at  DATE,
    created_at   TIMESTAMPTZ      NOT NULL DEFAULT now(),
    updated_at   TIMESTAMPTZ      NOT NULL DEFAULT now(),
    CONSTRAINT ck_milestone_achieved CHECK ((status = 'ACHIEVED') = (achieved_at IS NOT NULL)),
    CONSTRAINT uq_milestone_project UNIQUE (id, project_id)      -- target for the same-project FK on task
);
CREATE INDEX ix_milestone_project ON milestone(project_id, due_date);

-- ---------- TBL-08 task ----------
CREATE TABLE task (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id      UUID          NOT NULL REFERENCES project(id),
    milestone_id    UUID,
    title           VARCHAR(150)  NOT NULL CHECK (length(trim(title)) >= 1),
    description     VARCHAR(4000),
    assignee_id     UUID          REFERENCES "user"(id),
    priority        task_priority NOT NULL DEFAULT 'MEDIUM',
    status          task_status   NOT NULL DEFAULT 'TO_DO',
    estimate_hours  NUMERIC(6,2)  CHECK (estimate_hours > 0 AND mod(estimate_hours * 100, 25) = 0), -- BRL-024
    due_date        DATE,
    created_at      TIMESTAMPTZ   NOT NULL DEFAULT now(),
    created_by      UUID          REFERENCES "user"(id),
    updated_at      TIMESTAMPTZ   NOT NULL DEFAULT now(),
    updated_by      UUID          REFERENCES "user"(id),
    -- BRL-024: milestone must belong to the same project
    CONSTRAINT fk_task_milestone_same_project FOREIGN KEY (milestone_id, project_id)
        REFERENCES milestone(id, project_id)
);
CREATE INDEX ix_task_project_status ON task(project_id, status);
CREATE INDEX ix_task_assignee       ON task(assignee_id, status);
CREATE INDEX ix_task_due            ON task(due_date) WHERE status <> 'DONE';                    -- overdue check (BRL-027)

-- ---------- TBL-09 task_comment ----------
CREATE TABLE task_comment (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    task_id     UUID          NOT NULL REFERENCES task(id) ON DELETE CASCADE,  -- US-016 deletes a task with its comments
    author_id   UUID          NOT NULL REFERENCES "user"(id),
    body        VARCHAR(2000) NOT NULL CHECK (length(trim(body)) >= 1),          -- BRL-030
    created_at  TIMESTAMPTZ   NOT NULL DEFAULT now(),
    updated_at  TIMESTAMPTZ
);
CREATE INDEX ix_comment_task ON task_comment(task_id, created_at);

-- ---------- TBL-10 timesheet_week ----------
CREATE TABLE timesheet_week (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id       UUID        NOT NULL REFERENCES "user"(id),
    week_start    DATE        NOT NULL CHECK (extract(isodow FROM week_start) = 1),   -- a Monday (BRL-031)
    status        week_status NOT NULL DEFAULT 'DRAFT',
    submitted_at  TIMESTAMPTZ,
    is_late       BOOLEAN,
    created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT uq_week_user UNIQUE (user_id, week_start),
    CONSTRAINT ck_week_submitted CHECK (status = 'DRAFT' OR submitted_at IS NOT NULL)
);
CREATE INDEX ix_week_start_status ON timesheet_week(week_start, status);

-- ---------- TBL-11 timesheet_block ----------
CREATE TABLE timesheet_block (
    id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    timesheet_week_id  UUID         NOT NULL REFERENCES timesheet_week(id),
    project_id         UUID         NOT NULL REFERENCES project(id),
    status             block_status NOT NULL DEFAULT 'DRAFT',
    submitted_at       TIMESTAMPTZ,
    approver_id        UUID         REFERENCES "user"(id),
    decided_at         TIMESTAMPTZ,
    decision_comment   VARCHAR(500),
    created_at         TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at         TIMESTAMPTZ  NOT NULL DEFAULT now(),
    CONSTRAINT uq_block_week_project UNIQUE (timesheet_week_id, project_id),
    CONSTRAINT ck_block_rejected_comment CHECK (status <> 'REJECTED' OR (decision_comment IS NOT NULL AND length(trim(decision_comment)) >= 1)), -- BRL-038
    CONSTRAINT ck_block_decided CHECK (status NOT IN ('APPROVED', 'REJECTED') OR (approver_id IS NOT NULL AND decided_at IS NOT NULL))
);
CREATE INDEX ix_block_project_status ON timesheet_block(project_id, status);   -- approvals queue (US-020)

-- ---------- TBL-12 time_entry ----------
CREATE TABLE time_entry (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    timesheet_block_id  UUID         NOT NULL REFERENCES timesheet_block(id) ON DELETE CASCADE,
    task_id             UUID         NOT NULL REFERENCES task(id),
    work_date           DATE         NOT NULL,
    hours               NUMERIC(4,2) NOT NULL CHECK (hours > 0 AND hours <= 12 AND mod(hours * 100, 25) = 0), -- BRL-033
    created_at          TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at          TIMESTAMPTZ  NOT NULL DEFAULT now(),
    CONSTRAINT uq_entry_task_day UNIQUE (timesheet_block_id, task_id, work_date)                    -- BRL-055
);
CREATE INDEX ix_entry_task ON time_entry(task_id);
-- Cross-row rules enforced in the API service (not declaratively): day total ≤ 12 h across projects (BRL-033),
-- work_date within the week and ≤ today (BRL-034), task belongs to the block's project (BRL-035).

-- ---------- TBL-13 timesheet_approval_history ----------
CREATE TABLE timesheet_approval_history (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    timesheet_block_id  UUID              NOT NULL REFERENCES timesheet_block(id),
    decision            approval_decision NOT NULL,
    decided_by          UUID              NOT NULL REFERENCES "user"(id),
    decided_at          TIMESTAMPTZ       NOT NULL DEFAULT now(),
    comment             VARCHAR(500),
    CONSTRAINT ck_history_comment CHECK (decision <> 'REJECTED' OR (comment IS NOT NULL AND length(trim(comment)) >= 1))
);
CREATE INDEX ix_approval_history_block ON timesheet_approval_history(timesheet_block_id, decided_at);

-- ---------- TBL-14 audit_log (append-only, BRL-046) ----------
CREATE TABLE audit_log (
    id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    occurred_at  TIMESTAMPTZ  NOT NULL DEFAULT now(),
    user_id      UUID         REFERENCES "user"(id),
    action       audit_action NOT NULL,
    entity_type  VARCHAR(30)  CHECK (entity_type IN ('project', 'timesheet_block', 'user')),
    entity_id    VARCHAR(50),
    details      VARCHAR(1000)
);
CREATE INDEX ix_audit_occurred ON audit_log(occurred_at DESC);
CREATE INDEX ix_audit_action   ON audit_log(action, occurred_at DESC);
CREATE INDEX ix_audit_user     ON audit_log(user_id, occurred_at DESC);

CREATE FUNCTION audit_log_immutable() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
    RAISE EXCEPTION 'audit_log is append-only (BRL-046)';
END $$;
CREATE TRIGGER trg_audit_log_immutable BEFORE UPDATE OR DELETE ON audit_log
    FOR EACH ROW EXECUTE FUNCTION audit_log_immutable();

-- ---------- TBL-15 resource_allocation (R2) ----------
CREATE TABLE resource_allocation (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id     UUID     NOT NULL REFERENCES "user"(id),
    project_id  UUID     NOT NULL REFERENCES project(id),
    week_start  DATE     NOT NULL CHECK (extract(isodow FROM week_start) = 1),
    percent     SMALLINT NOT NULL CHECK (percent BETWEEN 1 AND 100),                   -- BRL-051
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by  UUID     REFERENCES "user"(id),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_by  UUID     REFERENCES "user"(id),
    CONSTRAINT uq_allocation UNIQUE (user_id, project_id, week_start)
);
CREATE INDEX ix_allocation_week ON resource_allocation(week_start, user_id);

-- ---------- TBL-16 status_report (R2) ----------
CREATE TABLE status_report (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id      UUID          NOT NULL REFERENCES project(id),
    week_start      DATE          NOT NULL CHECK (extract(isodow FROM week_start) = 1),
    risks_issues    VARCHAR(2000),
    next_week_plan  VARCHAR(2000),
    updated_by      UUID          NOT NULL REFERENCES "user"(id),
    updated_at      TIMESTAMPTZ   NOT NULL DEFAULT now(),
    CONSTRAINT uq_status_report UNIQUE (project_id, week_start)                      -- BRL-053
);

-- ---------- T-01 email_outbox (technical, NFR-017 retry; justified in database-design.md) ----------
CREATE TABLE email_outbox (
    id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    to_address   VARCHAR(254) NOT NULL,
    subject      VARCHAR(200) NOT NULL,
    body         TEXT         NOT NULL,
    message_id   VARCHAR(10),                 -- MSG-061…MSG-069 template used
    status       email_status NOT NULL DEFAULT 'PENDING',
    attempts     SMALLINT     NOT NULL DEFAULT 0 CHECK (attempts BETWEEN 0 AND 3),
    last_error   VARCHAR(1000),
    created_at   TIMESTAMPTZ  NOT NULL DEFAULT now(),
    sent_at      TIMESTAMPTZ
);
CREATE INDEX ix_outbox_pending ON email_outbox(status, created_at) WHERE status = 'PENDING';

-- ---------- Comments (traceability to TBL-xx) ----------
COMMENT ON TABLE job_role                  IS 'TBL-02 – Job role with current hourly cost rate (rate R2, BRL-047)';
COMMENT ON TABLE "user"                    IS 'TBL-01 – Person with an account and one system role; never deleted (BRL-003)';
COMMENT ON TABLE job_role_rate_history     IS 'TBL-17 – Historical hourly cost rates (ASM-25, BRL-048)';
COMMENT ON TABLE client                    IS 'TBL-03 – Customer of the agency (BRL-009, BRL-010)';
COMMENT ON TABLE project                   IS 'TBL-04 – Client project with code, dates, budget and lifecycle status (WF-01); never deleted (BRL-018)';
COMMENT ON TABLE project_member            IS 'TBL-05 – Membership of a user in a project (BRL-020…BRL-022)';
COMMENT ON TABLE project_status_history    IS 'TBL-06 – One row per project status change (BRL-019)';
COMMENT ON TABLE milestone                 IS 'TBL-07 – Checkpoint of a project (BRL-023)';
COMMENT ON TABLE task                      IS 'TBL-08 – Unit of work in a project (WF-02, BRL-024…BRL-029)';
COMMENT ON TABLE task_comment              IS 'TBL-09 – Comment on a task (BRL-030)';
COMMENT ON TABLE timesheet_week            IS 'TBL-10 – One person''s timesheet for one week (WF-03, BRL-031, BRL-036)';
COMMENT ON TABLE timesheet_block           IS 'TBL-11 – Hours of one week for one project, approved as a unit (BRL-038…BRL-040)';
COMMENT ON TABLE time_entry                IS 'TBL-12 – Hours on one task on one day (BRL-033…BRL-035, BRL-055)';
COMMENT ON TABLE timesheet_approval_history IS 'TBL-13 – One row per approval or rejection of a block (BRL-041)';
COMMENT ON TABLE audit_log                 IS 'TBL-14 – Immutable audit entry (BRL-046, NFR-011)';
COMMENT ON TABLE resource_allocation       IS 'TBL-15 – Planned % of a person''s week for a project (R2, BRL-051, BRL-052)';
COMMENT ON TABLE status_report             IS 'TBL-16 – PM texts of the weekly client status report (R2, BRL-053)';
COMMENT ON TABLE email_outbox              IS 'T-01 – Technical: outgoing emails with retry (NFR-017, US-023, US-024)';

COMMENT ON COLUMN "user".email                IS 'Sign-in name, unique case-insensitive (BRL-001)';
COMMENT ON COLUMN "user".password_hash        IS 'bcrypt hash (BRL-004, NFR-010, ADR-002)';
COMMENT ON COLUMN "user".failed_attempts      IS 'Failed sign-ins in a row; lock at 5 (BRL-005)';
COMMENT ON COLUMN "user".locked_until         IS 'Account locked while in the future (BRL-005)';
COMMENT ON COLUMN "user".must_change_password IS 'Forces password change at next sign-in (BRL-007)';
COMMENT ON COLUMN "user".last_activity_at     IS '30-minute inactivity timeout (BRL-006)';
COMMENT ON COLUMN "user".token_version        IS 'Technical: incremented on sign-out to invalidate tokens (ADR-002)';
COMMENT ON COLUMN project.code                IS 'Business key NW-YYYY-NNN, generated, not editable (BRL-011)';
COMMENT ON COLUMN project.status              IS 'Lifecycle status (BRL-015, WF-01)';
COMMENT ON COLUMN project.budget_warning_sent_at IS 'When the 80 % budget warning was sent (BRL-050, US-028)';
COMMENT ON COLUMN project_member.removed_at   IS 'Empty = current member (BRL-022)';
COMMENT ON COLUMN project_status_history.reason IS 'Required for reject and cancel (BRL-016); optional for hold (ASM-29)';
COMMENT ON COLUMN task.status                 IS 'Task status (BRL-026, WF-02)';
COMMENT ON COLUMN task.estimate_hours         IS '> 0, steps of 0.25 (BRL-024)';
COMMENT ON COLUMN timesheet_week.week_start   IS 'Monday of the ISO week (BRL-031)';
COMMENT ON COLUMN timesheet_week.is_late      IS 'Submitted after Monday 12:00 UTC+7 of next week; set once (BRL-036, ASM-10)';
COMMENT ON COLUMN timesheet_block.decision_comment IS 'Required when Rejected (BRL-038)';
COMMENT ON COLUMN time_entry.hours            IS '> 0, steps of 0.25; day total ≤ 12 h checked in API (BRL-033)';
COMMENT ON COLUMN resource_allocation.percent IS 'Whole percent 1–100 (BRL-051, ASM-13)';

COMMIT;
