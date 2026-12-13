-- =====================================================================================
-- Northwind PMS – demo seed data (development and teaching only, never production)
-- Run after schema.sql:  psql -d pms -f seed.sql
-- All demo users have the password  Northwind2027  (meets BRL-004), and must_change_password = false.
-- =====================================================================================
BEGIN;
CREATE EXTENSION IF NOT EXISTS pgcrypto;   -- crypt()/gen_salt('bf') produce bcrypt hashes compatible with the API (ADR-002)

-- Job roles (BRIEF §1 (3)); rates are demo values for R2 (BRL-047)
INSERT INTO job_role (id, name, hourly_cost_rate, rate_changed_at) VALUES
 ('10000000-0000-0000-0000-000000000001', 'Developer',         25.00, now()),
 ('10000000-0000-0000-0000-000000000002', 'Designer',          22.00, now()),
 ('10000000-0000-0000-0000-000000000003', 'QA Engineer',       20.00, now()),
 ('10000000-0000-0000-0000-000000000004', 'Business Analyst',  24.00, now()),
 ('10000000-0000-0000-0000-000000000005', 'Project Manager',   30.00, now());

-- One user per system role, plus extra team members (TBL-01)
INSERT INTO "user" (id, full_name, email, password_hash, job_role_id, system_role, must_change_password) VALUES
 ('20000000-0000-0000-0000-000000000001', 'Alex Admin',      'admin@northwind.example',    crypt('Northwind2027', gen_salt('bf', 12)), '10000000-0000-0000-0000-000000000004', 'ADMIN',           false),
 ('20000000-0000-0000-0000-000000000002', 'Diana Director',  'director@northwind.example', crypt('Northwind2027', gen_salt('bf', 12)), '10000000-0000-0000-0000-000000000005', 'DIRECTOR',        false),
 ('20000000-0000-0000-0000-000000000003', 'Paula PMO',       'pmo@northwind.example',      crypt('Northwind2027', gen_salt('bf', 12)), '10000000-0000-0000-0000-000000000005', 'PMO_MANAGER',     false),
 ('20000000-0000-0000-0000-000000000004', 'Peter PM',        'pm@northwind.example',       crypt('Northwind2027', gen_salt('bf', 12)), '10000000-0000-0000-0000-000000000005', 'PROJECT_MANAGER', false),
 ('20000000-0000-0000-0000-000000000005', 'Tina Developer',  'dev@northwind.example',      crypt('Northwind2027', gen_salt('bf', 12)), '10000000-0000-0000-0000-000000000001', 'TEAM_MEMBER',     false),
 ('20000000-0000-0000-0000-000000000006', 'Dan Designer',    'designer@northwind.example', crypt('Northwind2027', gen_salt('bf', 12)), '10000000-0000-0000-0000-000000000002', 'TEAM_MEMBER',     false),
 ('20000000-0000-0000-0000-000000000007', 'Quinn QA',        'qa@northwind.example',       crypt('Northwind2027', gen_salt('bf', 12)), '10000000-0000-0000-0000-000000000003', 'TEAM_MEMBER',     false);

INSERT INTO job_role_rate_history (job_role_id, hourly_cost_rate, valid_from, changed_by)
SELECT id, hourly_cost_rate, '2026-01-01T00:00:00+07', '20000000-0000-0000-0000-000000000001' FROM job_role;

-- Clients (TBL-03)
INSERT INTO client (id, name, contact_person, contact_email, phone, status) VALUES
 ('30000000-0000-0000-0000-000000000001', 'Contoso Retail',   'Mai Nguyen', 'mai.nguyen@contoso.example',  '+84 28 3822 0001', 'ACTIVE'),
 ('30000000-0000-0000-0000-000000000002', 'Fabrikam Travel',  'John Smith', 'john.smith@fabrikam.example', NULL,               'ACTIVE'),
 ('30000000-0000-0000-0000-000000000003', 'Old Client Ltd',   'Lan Tran',   'lan.tran@oldclient.example',  NULL,               'INACTIVE');

-- Projects (TBL-04): one Active, one Draft (BRL-011 codes use the creation year)
INSERT INTO project (id, code, name, client_id, project_type, pm_id, start_date, end_date, budget_hours, budget_amount, status, created_at, created_by) VALUES
 ('40000000-0000-0000-0000-000000000001', 'NW-2026-001', 'Contoso Online Store Redesign', '30000000-0000-0000-0000-000000000001', 'FIXED_PRICE',
  '20000000-0000-0000-0000-000000000004', '2026-11-02', '2027-03-31', 2400, 66000, 'ACTIVE', '2026-10-20T09:00:00+07', '20000000-0000-0000-0000-000000000004'),
 ('40000000-0000-0000-0000-000000000002', 'NW-2026-002', 'Fabrikam Booking App', '30000000-0000-0000-0000-000000000002', 'TIME_AND_MATERIALS',
  '20000000-0000-0000-0000-000000000004', '2027-01-04', '2027-06-30', 1800, 45000, 'DRAFT', '2026-12-01T10:00:00+07', '20000000-0000-0000-0000-000000000004');

INSERT INTO project_status_history (project_id, from_status, to_status, changed_by, changed_at, reason) VALUES
 ('40000000-0000-0000-0000-000000000001', NULL, 'DRAFT', '20000000-0000-0000-0000-000000000004', '2026-10-20T09:00:00+07', NULL),
 ('40000000-0000-0000-0000-000000000001', 'DRAFT', 'PENDING_APPROVAL', '20000000-0000-0000-0000-000000000004', '2026-10-22T14:00:00+07', NULL),
 ('40000000-0000-0000-0000-000000000001', 'PENDING_APPROVAL', 'ACTIVE', '20000000-0000-0000-0000-000000000002', '2026-10-23T10:30:00+07', NULL),
 ('40000000-0000-0000-0000-000000000002', NULL, 'DRAFT', '20000000-0000-0000-0000-000000000004', '2026-12-01T10:00:00+07', NULL);

-- Members (TBL-05): PM is automatically a member (BRL-021)
INSERT INTO project_member (project_id, user_id, added_at) VALUES
 ('40000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000004', '2026-10-20T09:00:00+07'),
 ('40000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000005', '2026-10-20T09:05:00+07'),
 ('40000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000006', '2026-10-20T09:05:00+07'),
 ('40000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000007', '2026-10-20T09:05:00+07'),
 ('40000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000004', '2026-12-01T10:00:00+07'),
 ('40000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000005', '2026-12-01T10:05:00+07');

-- Milestones (TBL-07)
INSERT INTO milestone (id, project_id, name, due_date, status, achieved_at) VALUES
 ('50000000-0000-0000-0000-000000000001', '40000000-0000-0000-0000-000000000001', 'Design approved', '2026-11-27', 'ACHIEVED', '2026-11-26'),
 ('50000000-0000-0000-0000-000000000002', '40000000-0000-0000-0000-000000000001', 'Beta release',    '2027-02-15', 'OPEN', NULL),
 ('50000000-0000-0000-0000-000000000003', '40000000-0000-0000-0000-000000000002', 'Kick-off',        '2027-01-08', 'OPEN', NULL);

-- Tasks (TBL-08)
INSERT INTO task (id, project_id, milestone_id, title, description, assignee_id, priority, status, estimate_hours, due_date, created_by) VALUES
 ('60000000-0000-0000-0000-000000000001', '40000000-0000-0000-0000-000000000001', '50000000-0000-0000-0000-000000000001', 'Homepage wireframes', 'Low-fidelity wireframes for the homepage.', '20000000-0000-0000-0000-000000000006', 'HIGH',   'DONE',        16,   '2026-11-20', '20000000-0000-0000-0000-000000000004'),
 ('60000000-0000-0000-0000-000000000002', '40000000-0000-0000-0000-000000000001', '50000000-0000-0000-0000-000000000002', 'Product listing API',  NULL,                                        '20000000-0000-0000-0000-000000000005', 'HIGH',   'IN_PROGRESS', 24,   '2026-12-18', '20000000-0000-0000-0000-000000000004'),
 ('60000000-0000-0000-0000-000000000003', '40000000-0000-0000-0000-000000000001', '50000000-0000-0000-0000-000000000002', 'Checkout page',        NULL,                                        '20000000-0000-0000-0000-000000000005', 'MEDIUM', 'TO_DO',       32,   '2027-01-15', '20000000-0000-0000-0000-000000000004'),
 ('60000000-0000-0000-0000-000000000004', '40000000-0000-0000-0000-000000000001', NULL,                                   'Test plan',            NULL,                                        '20000000-0000-0000-0000-000000000007', 'MEDIUM', 'IN_REVIEW',   8,    '2026-12-04', '20000000-0000-0000-0000-000000000004'),
 ('60000000-0000-0000-0000-000000000005', '40000000-0000-0000-0000-000000000001', NULL,                                   'Weekly client call',   NULL,                                        '20000000-0000-0000-0000-000000000004', 'LOW',    'IN_PROGRESS', NULL, NULL,         '20000000-0000-0000-0000-000000000004'),
 ('60000000-0000-0000-0000-000000000006', '40000000-0000-0000-0000-000000000002', '50000000-0000-0000-0000-000000000003', 'Requirements workshop', NULL,                                       NULL,                                   'MEDIUM', 'TO_DO',       6,    '2027-01-07', '20000000-0000-0000-0000-000000000004');

INSERT INTO task_comment (task_id, author_id, body, created_at) VALUES
 ('60000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000005', 'Pagination is done, filters next.', '2026-12-08T16:20:00+07'),
 ('60000000-0000-0000-0000-000000000004', '20000000-0000-0000-0000-000000000004', 'Please add regression cases for checkout.', '2026-12-05T09:10:00+07');

-- Timesheets (TBL-10…TBL-13): week 2026-W49 (Mon 2026-11-30) submitted and approved for Tina
INSERT INTO timesheet_week (id, user_id, week_start, status, submitted_at, is_late) VALUES
 ('70000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000005', '2026-11-30', 'FULLY_APPROVED', '2026-12-04T17:00:00+07', false),
 ('70000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000005', '2026-12-07', 'DRAFT', NULL, NULL);

INSERT INTO timesheet_block (id, timesheet_week_id, project_id, status, submitted_at, approver_id, decided_at) VALUES
 ('71000000-0000-0000-0000-000000000001', '70000000-0000-0000-0000-000000000001', '40000000-0000-0000-0000-000000000001', 'APPROVED', '2026-12-04T17:00:00+07', '20000000-0000-0000-0000-000000000004', '2026-12-07T10:00:00+07'),
 ('71000000-0000-0000-0000-000000000002', '70000000-0000-0000-0000-000000000002', '40000000-0000-0000-0000-000000000001', 'DRAFT', NULL, NULL, NULL);

INSERT INTO time_entry (timesheet_block_id, task_id, work_date, hours) VALUES
 ('71000000-0000-0000-0000-000000000001', '60000000-0000-0000-0000-000000000002', '2026-11-30', 8),
 ('71000000-0000-0000-0000-000000000001', '60000000-0000-0000-0000-000000000002', '2026-12-01', 7.5),
 ('71000000-0000-0000-0000-000000000001', '60000000-0000-0000-0000-000000000002', '2026-12-02', 8),
 ('71000000-0000-0000-0000-000000000001', '60000000-0000-0000-0000-000000000002', '2026-12-03', 6),
 ('71000000-0000-0000-0000-000000000001', '60000000-0000-0000-0000-000000000005', '2026-12-04', 1.25),
 ('71000000-0000-0000-0000-000000000002', '60000000-0000-0000-0000-000000000002', '2026-12-07', 8),
 ('71000000-0000-0000-0000-000000000002', '60000000-0000-0000-0000-000000000002', '2026-12-08', 6.5);

INSERT INTO timesheet_approval_history (timesheet_block_id, decision, decided_by, decided_at) VALUES
 ('71000000-0000-0000-0000-000000000001', 'APPROVED', '20000000-0000-0000-0000-000000000004', '2026-12-07T10:00:00+07');

INSERT INTO audit_log (occurred_at, user_id, action, entity_type, entity_id, details) VALUES
 ('2026-10-23T10:30:00+07', '20000000-0000-0000-0000-000000000002', 'PROJECT_STATUS_CHANGED', 'project', 'NW-2026-001', 'Pending Approval → Active'),
 ('2026-12-07T10:00:00+07', '20000000-0000-0000-0000-000000000004', 'TIMESHEET_APPROVED', 'timesheet_block', '71000000-0000-0000-0000-000000000001', 'Tina Developer – 2026-W49 – NW-2026-001');

COMMIT;
