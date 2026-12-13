/* Northwind PMS prototype – sample data. Matches 04-system-design/database/ddl/seed.sql and the data dictionary formats. */
window.PD = {
  jobRoles: ['Developer', 'Designer', 'QA Engineer', 'Business Analyst', 'Project Manager'],
  systemRoles: ['Admin', 'Director', 'PMO Manager', 'Project Manager', 'Team Member'],
  users: [
    { id: 'u1', fullName: 'Alex Admin', email: 'admin@northwind.example', jobRole: 'Business Analyst', systemRole: 'Admin', status: 'ACTIVE' },
    { id: 'u2', fullName: 'Diana Director', email: 'director@northwind.example', jobRole: 'Project Manager', systemRole: 'Director', status: 'ACTIVE' },
    { id: 'u3', fullName: 'Paula PMO', email: 'pmo@northwind.example', jobRole: 'Project Manager', systemRole: 'PMO Manager', status: 'ACTIVE' },
    { id: 'u4', fullName: 'Peter PM', email: 'pm@northwind.example', jobRole: 'Project Manager', systemRole: 'Project Manager', status: 'ACTIVE' },
    { id: 'u5', fullName: 'Tina Developer', email: 'dev@northwind.example', jobRole: 'Developer', systemRole: 'Team Member', status: 'ACTIVE' },
    { id: 'u6', fullName: 'Dan Designer', email: 'designer@northwind.example', jobRole: 'Designer', systemRole: 'Team Member', status: 'ACTIVE', locked: true, lockedUntil: '10:45' },
    { id: 'u7', fullName: 'Quinn QA', email: 'qa@northwind.example', jobRole: 'QA Engineer', systemRole: 'Team Member', status: 'ACTIVE' },
    { id: 'u8', fullName: 'Lan Tran', email: 'lan.tran@northwind.example', jobRole: 'Designer', systemRole: 'Team Member', status: 'INACTIVE' }
  ],
  clients: [
    { id: 'c1', name: 'Contoso Retail', contactPerson: 'Mai Nguyen', contactEmail: 'mai.nguyen@contoso.example', phone: '+84 28 3822 0001', projects: 1, status: 'ACTIVE' },
    { id: 'c2', name: 'Fabrikam Travel', contactPerson: 'John Smith', contactEmail: 'john.smith@fabrikam.example', phone: '', projects: 1, status: 'ACTIVE' },
    { id: 'c3', name: 'Old Client Ltd', contactPerson: 'Lan Tran', contactEmail: 'lan.tran@oldclient.example', phone: '', projects: 0, status: 'INACTIVE' }
  ],
  projects: [
    { id: 'p1', code: 'NW-2026-001', name: 'Contoso Online Store Redesign', client: 'Contoso Retail', pm: 'Peter PM', type: 'Fixed-price', status: 'ACTIVE',
      start: '2026-11-02', end: '2027-03-31', budgetHours: 2400, budgetAmount: 66000, progress: 20, overdue: 1, approvedHours: 1392, actualCost: 17000 },
    { id: 'p2', code: 'NW-2026-002', name: 'Fabrikam Booking App', client: 'Fabrikam Travel', pm: 'Peter PM', type: 'Time & Materials', status: 'DRAFT',
      start: '2027-01-04', end: '2027-06-30', budgetHours: 1800, budgetAmount: 45000, progress: 0, overdue: 0, approvedHours: 0, actualCost: 0 },
    { id: 'p3', code: 'NW-2026-003', name: 'Contoso Loyalty Portal', client: 'Contoso Retail', pm: 'Peter PM', type: 'Fixed-price', status: 'PENDING_APPROVAL',
      start: '2027-01-11', end: '2027-05-28', budgetHours: 1200, budgetAmount: 34000, progress: null, overdue: 0, approvedHours: 0, actualCost: 0, submittedAt: '2026-12-08T14:20:00' },
    { id: 'p4', code: 'NW-2026-004', name: 'Fabrikam Intranet Refresh', client: 'Fabrikam Travel', pm: 'Peter PM', type: 'Time & Materials', status: 'ON_HOLD',
      start: '2026-09-01', end: '2027-02-26', budgetHours: 900, budgetAmount: 22500, progress: 45, overdue: 0, approvedHours: 760, actualCost: 18900 }
  ],
  members: [
    { userId: 'u4', fullName: 'Peter PM', jobRole: 'Project Manager', systemRole: 'Project Manager', addedAt: '2026-10-20', isPm: true },
    { userId: 'u5', fullName: 'Tina Developer', jobRole: 'Developer', systemRole: 'Team Member', addedAt: '2026-10-20', isPm: false },
    { userId: 'u6', fullName: 'Dan Designer', jobRole: 'Designer', systemRole: 'Team Member', addedAt: '2026-10-20', isPm: false },
    { userId: 'u7', fullName: 'Quinn QA', jobRole: 'QA Engineer', systemRole: 'Team Member', addedAt: '2026-10-20', isPm: false }
  ],
  milestones: [
    { id: 'm1', name: 'Design approved', dueDate: '2026-11-27', status: 'ACHIEVED', achievedAt: '2026-11-26', tasks: 1, done: 1 },
    { id: 'm2', name: 'Beta release', dueDate: '2027-02-15', status: 'OPEN', achievedAt: null, tasks: 2, done: 0 }
  ],
  tasks: [
    { id: 't1', title: 'Homepage wireframes', assignee: 'Dan Designer', milestone: 'Design approved', priority: 'HIGH', status: 'DONE', estimate: 16, due: '2026-11-20', overdue: false, hasHours: true, project: 'NW-2026-001 Contoso Online Store Redesign' },
    { id: 't2', title: 'Product listing API', assignee: 'Tina Developer', milestone: 'Beta release', priority: 'HIGH', status: 'IN_PROGRESS', estimate: 24, due: '2026-12-18', overdue: false, hasHours: true, project: 'NW-2026-001 Contoso Online Store Redesign' },
    { id: 't3', title: 'Checkout page', assignee: 'Tina Developer', milestone: 'Beta release', priority: 'MEDIUM', status: 'TO_DO', estimate: 32, due: '2027-01-15', overdue: false, hasHours: false, project: 'NW-2026-001 Contoso Online Store Redesign' },
    { id: 't4', title: 'Test plan', assignee: 'Quinn QA', milestone: null, priority: 'MEDIUM', status: 'IN_REVIEW', estimate: 8, due: '2026-12-04', overdue: true, hasHours: false, project: 'NW-2026-001 Contoso Online Store Redesign' },
    { id: 't5', title: 'Weekly client call', assignee: 'Peter PM', milestone: null, priority: 'LOW', status: 'IN_PROGRESS', estimate: null, due: null, overdue: false, hasHours: true, project: 'NW-2026-001 Contoso Online Store Redesign' }
  ],
  comments: [
    { id: 'k1', author: 'Tina Developer', body: 'Pagination is done, filters next.', createdAt: '2026-12-08T16:20:00', edited: false, own: true },
    { id: 'k2', author: 'Peter PM', body: 'Please include the price filter in this task.', createdAt: '2026-12-09T09:05:00', edited: true, own: false }
  ],
  statusHistory: [
    { from: null, to: 'DRAFT', by: 'Peter PM', at: '2026-10-20T09:00:00', reason: '' },
    { from: 'DRAFT', to: 'PENDING_APPROVAL', by: 'Peter PM', at: '2026-10-22T14:00:00', reason: '' },
    { from: 'PENDING_APPROVAL', to: 'ACTIVE', by: 'Diana Director', at: '2026-10-23T10:30:00', reason: '' }
  ],
  // Timesheet week 2026-W50 (Mon 07/12/2026 – Sun 13/12/2026); today is Thursday 10/12/2026.
  week: { label: '2026-W50 (07 Dec – 13 Dec 2026)', days: ['2026-12-07', '2026-12-08', '2026-12-09', '2026-12-10', '2026-12-11', '2026-12-12', '2026-12-13'], todayIndex: 3, deadline: 'Due Monday 14 Dec 12:00' },
  timesheetRows: [
    { taskId: 't2', project: 'NW-2026-001', task: 'Product listing API', hours: [8, 6.5, 7, 4, null, null, null] },
    { taskId: 't5', project: 'NW-2026-001', task: 'Weekly client call', hours: [null, 1, null, 1.5, null, null, null] }
  ],
  approvals: [
    { blockId: 'b1', person: 'Tina Developer', project: 'NW-2026-001', week: '2026-W49', hours: 30.75, submittedAt: '2026-12-04T17:00:00', late: false, status: 'SUBMITTED', overdue: false },
    { blockId: 'b2', person: 'Dan Designer', project: 'NW-2026-001', week: '2026-W49', hours: 38.5, submittedAt: '2026-12-07T13:10:00', late: true, status: 'SUBMITTED', overdue: false },
    { blockId: 'b3', person: 'Quinn QA', project: 'NW-2026-001', week: '2026-W49', hours: 24, submittedAt: '2026-12-05T09:30:00', late: false, status: 'SUBMITTED', overdue: false },
    { blockId: 'b4', person: 'Tina Developer', project: 'NW-2026-001', week: '2026-W48', hours: 40, submittedAt: '2026-11-27T16:45:00', late: false, status: 'APPROVED', overdue: false }
  ],
  pmBlocks: [
    { blockId: 'b9', person: 'Peter PM', project: 'NW-2026-001', week: '2026-W49', hours: 12, submittedAt: '2026-12-04T18:00:00', late: false, status: 'SUBMITTED', overdue: false }
  ],
  compliance: [
    { person: 'Dan Designer', jobRole: 'Designer', systemRole: 'Team Member', result: 'LATE', submittedAt: '2026-12-07T13:10:00', hours: 38.5 },
    { person: 'Peter PM', jobRole: 'Project Manager', systemRole: 'Project Manager', result: 'ON_TIME', submittedAt: '2026-12-04T18:00:00', hours: 40 },
    { person: 'Quinn QA', jobRole: 'QA Engineer', systemRole: 'Team Member', result: 'ON_TIME', submittedAt: '2026-12-05T09:30:00', hours: 24 },
    { person: 'Tina Developer', jobRole: 'Developer', systemRole: 'Team Member', result: 'ON_TIME', submittedAt: '2026-12-04T17:00:00', hours: 30.75 },
    { person: 'Minh Le', jobRole: 'Developer', systemRole: 'Team Member', result: 'NOT_SUBMITTED', submittedAt: null, hours: 0 }
  ],
  rates: [
    { name: 'Developer', rate: 25, changedAt: '2026-01-01T00:00:00' },
    { name: 'Designer', rate: 22, changedAt: '2026-01-01T00:00:00' },
    { name: 'QA Engineer', rate: 20, changedAt: '2026-01-01T00:00:00' },
    { name: 'Business Analyst', rate: 24, changedAt: '2026-01-01T00:00:00' },
    { name: 'Project Manager', rate: 30, changedAt: '2026-01-01T00:00:00' }
  ],
  allocWeeks: ['2026-12-07', '2026-12-14', '2026-12-21', '2026-12-28'],
  allocations: [
    { person: 'Tina Developer', jobRole: 'Developer', rows: [{ project: 'NW-2026-001', cells: [80, 80, 60, 60] }, { project: 'NW-2026-002', cells: [null, 40, 40, 40] }] },
    { person: 'Dan Designer', jobRole: 'Designer', rows: [{ project: 'NW-2026-001', cells: [50, 50, null, null] }] },
    { person: 'Quinn QA', jobRole: 'QA Engineer', rows: [{ project: 'NW-2026-001', cells: [40, 40, 40, 40] }] }
  ]
};
