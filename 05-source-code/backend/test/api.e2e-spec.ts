// Implements: e2e acceptance tests for the API side of US-001…US-022 (names = US-xxx/AC-n).
// Runs against the local "pms" database. Creates its own project and test member, and removes the project data afterwards.
process.env.JOBS_ENABLED = 'false';
import 'dotenv/config';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { PrismaClient } from '@prisma/client';
import { createApp } from '../src/main';
import { addDays, isoWeek, mondayOf, todayIso } from '../src/common/time';

const PW = 'Northwind2027';
const TEST_EMAIL = 'e2e.member@northwind.example';
const prisma = new PrismaClient();
let app: INestApplication;
let http: any;
const tok: Record<string, string> = {};
const ctx: Record<string, any> = {};
const startedAt = new Date();

const login = async (email: string, password = PW) => (await http.post('/api/v1/auth/login').send({ email, password })).body.accessToken as string;
const as = (who: string) => ({
  get: (p: string) => http.get('/api/v1' + p).set('Authorization', 'Bearer ' + tok[who]),
  post: (p: string, b?: object) => http.post('/api/v1' + p).set('Authorization', 'Bearer ' + tok[who]).send(b ?? {}),
  patch: (p: string, b: object) => http.patch('/api/v1' + p).set('Authorization', 'Bearer ' + tok[who]).send(b),
  put: (p: string, b: object) => http.put('/api/v1' + p).set('Authorization', 'Bearer ' + tok[who]).send(b),
  del: (p: string) => http.delete('/api/v1' + p).set('Authorization', 'Bearer ' + tok[who]),
});

beforeAll(async () => {
  app = await createApp();
  await app.init();
  http = request(app.getHttpServer());
  for (const [k, e] of Object.entries({ admin: 'admin@northwind.example', director: 'director@northwind.example', pmo: 'pmo@northwind.example', pm: 'pm@northwind.example', dev: 'dev@northwind.example' })) tok[k] = await login(e);
});

afterAll(async () => {
  const pid = ctx.projectId as string | undefined;
  if (pid) {
    await prisma.time_entry.deleteMany({ where: { task: { project_id: pid } } });
    await prisma.timesheet_approval_history.deleteMany({ where: { timesheet_block: { project_id: pid } } });
    await prisma.timesheet_block.deleteMany({ where: { project_id: pid } });
    await prisma.task_comment.deleteMany({ where: { task: { project_id: pid } } });
    await prisma.task.deleteMany({ where: { project_id: pid } });
    await prisma.milestone.deleteMany({ where: { project_id: pid } });
    await prisma.project_member.deleteMany({ where: { project_id: pid } });
    await prisma.project_status_history.deleteMany({ where: { project_id: pid } });
    await prisma.project.delete({ where: { id: pid } });
  }
  if (ctx.memberId) await prisma.timesheet_week.deleteMany({ where: { user_id: ctx.memberId, timesheet_block: { none: {} } } });
  if (ctx.clientId) await prisma.client.deleteMany({ where: { id: ctx.clientId } });
  await prisma.email_outbox.deleteMany({ where: { created_at: { gte: startedAt } } });
  await prisma.$disconnect();
  await app.close();
});

describe('EP-01 access and administration', () => {
  it('US-001/AC-1 signs in and returns the current user', async () => {
    const r = await http.post('/api/v1/auth/login').send({ email: 'dev@northwind.example', password: PW });
    expect(r.status).toBe(200);
    expect(r.body.user).toMatchObject({ email: 'dev@northwind.example', systemRole: 'TEAM_MEMBER' });
    expect(r.body.expiresIn).toBe(1800);
  });
  it('US-001/AC-2 wrong password → MSG-001', async () => {
    const r = await http.post('/api/v1/auth/login').send({ email: 'qa@northwind.example', password: 'wrong-password1' });
    expect(r.status).toBe(401);
    expect(r.body).toMatchObject({ messageId: 'MSG-001', message: 'Email or password is incorrect.' });
    await prisma.user.update({ where: { email: 'qa@northwind.example' }, data: { failed_attempts: 0 } });
  });
  it('US-003/AC-5 non-Admin cannot list users (MSG-029)', async () => {
    const r = await as('pm').get('/users');
    expect(r.status).toBe(403);
    expect(r.body.messageId).toBe('MSG-029');
  });
  it('US-003/AC-1 + AC-2 Admin prepares the test member; a duplicate email → MSG-009', async () => {
    const roles = (await as('admin').get('/job-roles')).body.items;
    const dev = roles.find((j: any) => j.name === 'Developer');
    let u = await prisma.user.findUnique({ where: { email: TEST_EMAIL } });
    if (!u) {
      const r = await as('admin').post('/users', { fullName: 'E2E Member', email: TEST_EMAIL, jobRoleId: dev.id, systemRole: 'TEAM_MEMBER', temporaryPassword: 'Temporary2027' });
      expect(r.status).toBe(201);
      expect(r.body.mustChangePassword).toBe(true);
      u = await prisma.user.findUniqueOrThrow({ where: { email: TEST_EMAIL } });
    } else {
      await as('admin').post(`/users/${u.id}/activate`);
      expect((await as('admin').post(`/users/${u.id}/reset-password`, { temporaryPassword: 'Temporary2027' })).status).toBe(204);
    }
    ctx.memberId = u.id;
    const dup = await as('admin').post('/users', { fullName: 'Dup', email: 'DEV@northwind.example', jobRoleId: dev.id, systemRole: 'TEAM_MEMBER', temporaryPassword: 'Temporary2027' });
    expect(dup.status).toBe(409);
    expect(dup.body.messageId).toBe('MSG-009');
  });
  it('US-002/AC-4 a forced change blocks other actions; US-002/AC-1 change succeeds', async () => {
    tok.member = await login(TEST_EMAIL, 'Temporary2027');
    const blocked = await as('member').get('/me/tasks');
    expect(blocked.status).toBe(403);
    expect(blocked.body.messageId).toBe('MSG-006');
    expect((await as('member').post('/auth/change-password', { currentPassword: 'Temporary2027', newPassword: 'short' })).status).toBe(400); // US-002/AC-2
    expect((await as('member').post('/auth/change-password', { currentPassword: 'Temporary2027', newPassword: PW })).status).toBe(204);
    expect((await as('member').get('/me/tasks')).status).toBe(200);
  });
  it('US-004/AC-6 the Admin cannot deactivate their own account', async () => {
    const me = (await as('admin').get('/auth/me')).body;
    expect((await as('admin').post(`/users/${me.id}/deactivate`)).status).toBe(409);
  });
});

describe('EP-02 clients', () => {
  it('US-005/AC-1 + AC-4 create and delete a client without projects', async () => {
    const r = await as('admin').post('/clients', { name: 'E2E Temp Client', contactPerson: 'Test Person', contactEmail: 'test@e2e.example' });
    expect(r.status).toBe(201);
    expect((await as('admin').del(`/clients/${r.body.id}`)).status).toBe(204);
  });
  it('US-005/AC-2 a client with projects cannot be deleted (MSG-016)', async () => {
    const r = await as('admin').del('/clients/30000000-0000-0000-0000-000000000001');
    expect(r.status).toBe(409);
    expect(r.body.messageId).toBe('MSG-016');
  });
});

describe('EP-03 projects', () => {
  it('US-006/AC-3 end date before start date → MSG-019', async () => {
    const r = await as('pm').post('/projects', { name: 'Bad dates', clientId: '30000000-0000-0000-0000-000000000001', projectType: 'FIXED_PRICE', startDate: '2027-02-01', endDate: '2027-01-01', budgetHours: 10, budgetAmount: 100 });
    expect(r.status).toBe(422);
    expect(r.body.messageId).toBe('MSG-019');
  });
  it('US-006/AC-6 a Team Member cannot create projects', async () => {
    expect((await as('dev').post('/projects', {})).status).toBe(403);
  });
  it('US-006/AC-1 PM creates a Draft project with a generated code NW-YYYY-NNN', async () => {
    const r = await as('pm').post('/projects', { name: 'E2E Project', clientId: '30000000-0000-0000-0000-000000000001', projectType: 'TIME_AND_MATERIALS', startDate: '2026-12-01', endDate: '2027-06-30', budgetHours: 100, budgetAmount: 2500 });
    expect(r.status).toBe(201);
    expect(r.body.code).toMatch(/^NW-\d{4}-\d{3}$/);
    expect(r.body).toMatchObject({ status: 'DRAFT', allowedActions: expect.arrayContaining(['EDIT', 'SUBMIT']) });
    ctx.projectId = r.body.id;
  });
  it('US-007/AC-1 + AC-2 submit makes the project Pending Approval and read-only', async () => {
    const r = await as('pm').post(`/projects/${ctx.projectId}/transitions`, { action: 'SUBMIT' });
    expect(r.status).toBe(200);
    expect(r.body.status).toBe('PENDING_APPROVAL');
    const edit = await as('pm').patch(`/projects/${ctx.projectId}`, { name: 'Changed', clientId: '30000000-0000-0000-0000-000000000001', projectType: 'FIXED_PRICE', startDate: '2026-12-01', endDate: '2027-06-30', budgetHours: 100, budgetAmount: 2500 });
    expect(edit.status).toBe(409);
    expect(edit.body.messageId).toBe('MSG-028');
  });
  it('US-008/AC-3 reject without a reason → MSG-025; US-008/AC-4 a PM cannot approve', async () => {
    const r = await as('director').post(`/projects/${ctx.projectId}/transitions`, { action: 'REJECT' });
    expect(r.status).toBe(400);
    expect(r.body.messageId).toBe('MSG-025');
    expect((await as('pm').post(`/projects/${ctx.projectId}/transitions`, { action: 'APPROVE' })).status).toBe(403);
  });
  it('US-008/AC-1 Director approves → Active, and an email to the PM is queued (US-023)', async () => {
    const r = await as('director').post(`/projects/${ctx.projectId}/transitions`, { action: 'APPROVE' });
    expect(r.status).toBe(200);
    expect(r.body.status).toBe('ACTIVE');
    const mail = await prisma.email_outbox.findFirst({ where: { message_id: 'MSG-062', created_at: { gte: startedAt } } });
    expect(mail?.subject).toBe(`[PMS] Project ${r.body.code} approved`);
  });
  it('US-009/AC-6 + US-010/AC-3 history records every change', async () => {
    const r = await as('pm').get(`/projects/${ctx.projectId}/status-history`);
    expect(r.body.items.map((i: any) => i.toStatus)).toEqual(['ACTIVE', 'PENDING_APPROVAL', 'DRAFT']);
  });
  it('US-010/AC-4 a non-member cannot open the project', async () => {
    expect((await as('dev').get(`/projects/${ctx.projectId}`)).status).toBe(404);
  });
  it('US-011/AC-1 + AC-4 PM adds an eligible member; a Director is not eligible', async () => {
    const cand = await as('pm').get(`/projects/${ctx.projectId}/member-candidates?q=E2E`);
    expect(cand.body.items.map((c: any) => c.userId)).toContain(ctx.memberId);
    expect((await as('pm').post(`/projects/${ctx.projectId}/members`, { userIds: ['20000000-0000-0000-0000-000000000002'] })).status).toBe(409);
    const r = await as('pm').post(`/projects/${ctx.projectId}/members`, { userIds: [ctx.memberId] });
    expect(r.status).toBe(200);
    expect(r.body.items.map((m: any) => m.userId)).toContain(ctx.memberId);
  });
  it('US-011/AC-3 the PM cannot be removed (MSG-032)', async () => {
    const r = await as('pm').del(`/projects/${ctx.projectId}/members/20000000-0000-0000-0000-000000000004`);
    expect(r.status).toBe(409);
    expect(r.body.messageId).toBe('MSG-032');
  });
  it('US-012/AC-1 + AC-2 add a milestone, achieve and reopen it', async () => {
    const m = await as('pm').post(`/projects/${ctx.projectId}/milestones`, { name: 'E2E milestone', dueDate: '2027-01-31' });
    expect(m.status).toBe(201);
    ctx.milestoneId = m.body.id;
    const a = await as('pm').patch(`/milestones/${m.body.id}`, { status: 'ACHIEVED' });
    expect(a.body.achievedAt).toBeTruthy();
    const o = await as('pm').patch(`/milestones/${m.body.id}`, { status: 'OPEN' });
    expect(o.body).toMatchObject({ status: 'OPEN', achievedAt: null });
  });
});

describe('EP-04 tasks', () => {
  it('US-013/AC-5 the assignee must be a member (MSG-035)', async () => {
    const r = await as('pm').post(`/projects/${ctx.projectId}/tasks`, { title: 'X', assigneeId: '20000000-0000-0000-0000-000000000005' });
    expect(r.status).toBe(422);
    expect(r.body.messageId).toBe('MSG-035');
  });
  it('US-013/AC-4 estimate in steps of 0.25 (MSG-041)', async () => {
    const r = await as('pm').post(`/projects/${ctx.projectId}/tasks`, { title: 'X', estimateHours: 2.3 });
    expect(r.status).toBe(422);
    expect(r.body.messageId).toBe('MSG-041');
  });
  it('US-013/AC-1 + AC-2 PM creates a task (default priority Medium, status To Do)', async () => {
    const r = await as('pm').post(`/projects/${ctx.projectId}/tasks`, { title: 'E2E task', assigneeId: ctx.memberId, milestoneId: ctx.milestoneId, estimateHours: 8, dueDate: addDays(todayIso(), -1) });
    expect(r.status).toBe(201);
    expect(r.body).toMatchObject({ priority: 'MEDIUM', status: 'TO_DO', overdue: true }); // US-014/AC-5 overdue
    ctx.taskId = r.body.id;
  });
  it('US-014/AC-1 + AC-3 the assignee moves forward but cannot mark Done', async () => {
    expect((await as('member').put(`/tasks/${ctx.taskId}/status`, { status: 'IN_PROGRESS' })).body.status).toBe('IN_PROGRESS');
    expect((await as('member').put(`/tasks/${ctx.taskId}/status`, { status: 'DONE' })).status).toBe(403);
  });
  it('US-014/AC-4 another member cannot move the task', async () => {
    expect((await as('dev').put(`/tasks/${ctx.taskId}/status`, { status: 'IN_REVIEW' })).status).toBe(404); // not a member: not visible
  });
  it('US-015/AC-1 + AC-3 a member comments; others cannot edit it', async () => {
    const c = await as('member').post(`/tasks/${ctx.taskId}/comments`, { body: 'Started.' });
    expect(c.status).toBe(201);
    expect(c.body.canEdit).toBe(true);
    expect((await as('pm').patch(`/comments/${c.body.id}`, { body: 'Edited by PM' })).status).toBe(403);
  });
});

describe('EP-05 timesheets', () => {
  const week = isoWeek(todayIso());
  const today = todayIso();
  it('US-018/AC-4 no hours on a future day (MSG-043)', async () => {
    const tomorrow = addDays(today, 1);
    if (tomorrow > addDays(mondayOf(today), 6)) return; // Sunday: no future day left in this week
    const r = await as('member').put(`/me/timesheets/${week}/entries`, { entries: [{ taskId: ctx.taskId, workDate: tomorrow, hours: 2 }] });
    expect(r.status).toBe(422);
    expect(r.body.details[0].message).toBe('You cannot log hours on a future day.');
  });
  it('US-018/AC-2 quarter hours only (MSG-041)', async () => {
    const r = await as('member').put(`/me/timesheets/${week}/entries`, { entries: [{ taskId: ctx.taskId, workDate: today, hours: 1.1 }] });
    expect(r.status).toBe(422);
    expect(r.body.details[0].message).toMatch(/steps of 0.25/);
  });
  it('US-018/AC-3 at most 12 hours per day (MSG-042)', async () => {
    const r = await as('member').put(`/me/timesheets/${week}/entries`, { entries: [{ taskId: ctx.taskId, workDate: today, hours: 12.25 }] });
    expect(r.status).toBe(422);
    expect(r.body.details[0].message).toMatch(/more than 12 hours/);
  });
  it('US-018/AC-5 only tasks of projects where I am a member', async () => {
    const r = await as('member').put(`/me/timesheets/${week}/entries`, { entries: [{ taskId: '60000000-0000-0000-0000-000000000002', workDate: today, hours: 1 }] });
    expect(r.status).toBe(422);
  });
  it('US-018/AC-1 saves hours and totals', async () => {
    const r = await as('member').put(`/me/timesheets/${week}/entries`, { entries: [{ taskId: ctx.taskId, workDate: today, hours: 7.5 }] });
    expect(r.status).toBe(200);
    expect(r.body.weekTotal).toBe(7.5);
    expect(r.body.blocks).toHaveLength(1);
  });
  it('US-019/AC-1 submits on time; US-018/AC-6 hours are locked after submit', async () => {
    const r = await as('member').post(`/me/timesheets/${week}/submit`);
    expect(r.status).toBe(200);
    expect(r.body).toMatchObject({ status: 'SUBMITTED', late: false });
    ctx.blockId = r.body.blocks[0].id;
    const again = await as('member').put(`/me/timesheets/${week}/entries`, { entries: [{ taskId: ctx.taskId, workDate: today, hours: 1 }] });
    expect(again.status).toBe(422);
    expect(again.body.details[0].message).toMatch(/cannot be changed/);
  });
  it('US-020/AC-5 the PMO Manager does not see a Team Member block; US-020/AC-3 a comment is required', async () => {
    expect((await as('pmo').get(`/timesheet-blocks/${ctx.blockId}`)).status).toBe(404);
    const r = await as('pm').post(`/timesheet-blocks/${ctx.blockId}/reject`, { comment: '' });
    expect(r.status).toBe(400);
    expect(r.body.details[0].message).toBe('Enter a comment to explain the rejection.');
  });
  it('US-020/AC-2 + US-019/AC-4 reject, fix and resubmit', async () => {
    const r = await as('pm').post(`/timesheet-blocks/${ctx.blockId}/reject`, { comment: 'Split the hours please.' });
    expect(r.body.status).toBe('REJECTED');
    const fix = await as('member').put(`/me/timesheets/${week}/entries`, { entries: [{ taskId: ctx.taskId, workDate: today, hours: 6 }] });
    expect(fix.status).toBe(200);
    const re = await as('member').post(`/timesheet-blocks/${ctx.blockId}/resubmit`);
    expect(re.body.blocks[0].status).toBe('SUBMITTED');
    expect(re.body.late).toBe(false); // US-022/AC-3: the late mark does not change
  });
  it('US-020/AC-1 + US-019/AC-5 approve → block locked, week fully approved', async () => {
    const r = await as('pm').post(`/timesheet-blocks/${ctx.blockId}/approve`);
    expect(r.body.status).toBe('APPROVED');
    expect((await as('member').get(`/me/timesheets/${week}`)).body.status).toBe('FULLY_APPROVED');
  });
  it('US-019/AC-2 + AC-3 a zero-hour week submitted after the deadline is Late', async () => {
    const old = isoWeek(addDays(mondayOf(today), -14));
    const r = await as('member').post(`/me/timesheets/${old}/submit`);
    expect(r.status).toBe(200);
    expect(r.body).toMatchObject({ status: 'SUBMITTED', late: true, weekTotal: 0, blocks: [] });
  });
  it('US-016/AC-2 a task with hours cannot be deleted (MSG-038)', async () => {
    const r = await as('pm').del(`/tasks/${ctx.taskId}`);
    expect(r.status).toBe(409);
    expect(r.body.messageId).toBe('MSG-038');
  });
  it('US-018/AC-7 a Director cannot log time', async () => {
    expect((await as('director').get(`/me/timesheets/${week}`)).status).toBe(403);
  });
});

describe('EP-06 reporting', () => {
  it('US-021/AC-1 portfolio tiles and items for the Director; US-021/AC-5 a PM is refused', async () => {
    const r = await as('director').get('/portfolio');
    expect(r.status).toBe(200);
    expect(r.body.tiles).toEqual(expect.objectContaining({ active: expect.any(Number) }));
    expect((await as('pm').get('/portfolio')).status).toBe(403);
  });
  it('US-022/AC-1 compliance covers Active PMs and Team Members', async () => {
    const r = await as('pmo').get(`/reports/timesheet-compliance?week=${isoWeek(addDays(mondayOf(todayIso()), -14))}`);
    expect(r.status).toBe(200);
    const me = r.body.items.find((i: any) => i.user.id === ctx.memberId);
    expect(me.result).toBe('LATE');
  });
});
