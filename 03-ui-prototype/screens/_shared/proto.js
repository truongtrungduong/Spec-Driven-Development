/* Northwind PMS prototype – shared helpers (no build step, no JSX).
   Uses only ACME Expense DS components (window.AcmeDS) and tokens. See ../../screen-inventory.md. */
(function () {
  var A = window.AcmeDS, h = React.createElement;

  // ---------- Roles (role-permission-matrix.md) ----------
  var USERS = {
    ADMIN:    { initials: 'AA', name: 'Alex Admin',     role: 'Admin' },
    DIRECTOR: { initials: 'DD', name: 'Diana Director', role: 'Director' },
    PMO:      { initials: 'PP', name: 'Paula PMO',      role: 'PMO Manager' },
    PM:       { initials: 'PM', name: 'Peter PM',       role: 'Project Manager' },
    TM:       { initials: 'TD', name: 'Tina Developer', role: 'Team Member' }
  };
  var ROLE_LABEL = { ADMIN: 'Admin', DIRECTOR: 'Director', PMO: 'PMO Manager', PM: 'Project Manager', TM: 'Team Member' };

  // Main navigation per role, from the stories' entry points.
  var NAV = {
    ADMIN: [
      { key: 'users', label: 'Users', icon: 'users', href: 'SCR-03-users.html' },
      { key: 'clients', label: 'Clients', icon: 'file', href: 'SCR-05-clients.html' },
      { section: 'Release 2' },
      { key: 'rates', label: 'Cost rates', icon: 'sliders', href: 'SCR-19-cost-rates.html' }],
    DIRECTOR: [
      { key: 'portfolio', label: 'Portfolio', icon: 'chart', href: 'SCR-17-portfolio.html' },
      { key: 'projects', label: 'Projects', icon: 'home', href: 'SCR-06-projects.html' },
      { key: 'project-approvals', label: 'Project approvals', icon: 'inbox', count: 2, href: 'SCR-13-project-approvals.html' }],
    PMO: [
      { key: 'portfolio', label: 'Portfolio', icon: 'chart', href: 'SCR-17-portfolio.html' },
      { key: 'projects', label: 'Projects', icon: 'home', href: 'SCR-06-projects.html' },
      { key: 'approvals', label: 'Approvals', icon: 'inbox', count: 3, href: 'SCR-16-timesheet-approvals.html' },
      { section: 'Reports' },
      { key: 'compliance', label: 'Timesheet compliance', icon: 'clock', href: 'SCR-18-timesheet-compliance.html' },
      { section: 'Release 2' },
      { key: 'allocation', label: 'Resource allocation', icon: 'users', href: 'SCR-20-resource-allocation.html' }],
    PM: [
      { key: 'my-tasks', label: 'My tasks', icon: 'check-circle', href: 'SCR-14-my-tasks.html' },
      { key: 'projects', label: 'Projects', icon: 'home', href: 'SCR-06-projects.html' },
      { key: 'timesheet', label: 'Timesheet', icon: 'clock', href: 'SCR-15-my-timesheet.html' },
      { key: 'approvals', label: 'Approvals', icon: 'inbox', count: 4, href: 'SCR-16-timesheet-approvals.html' }],
    TM: [
      { key: 'my-tasks', label: 'My tasks', icon: 'check-circle', href: 'SCR-14-my-tasks.html' },
      { key: 'projects', label: 'Projects', icon: 'home', href: 'SCR-06-projects.html' },
      { key: 'timesheet', label: 'Timesheet', icon: 'clock', href: 'SCR-15-my-timesheet.html' }]
  };

  // ---------- PMS status → design-system badge (ASM-35) ----------
  // ACME Expense DS has badge styles for claim statuses only. PMS statuses reuse the badge style whose meaning is
  // closest, always with the PMS label and an icon, so colour is never the only signal.
  var BADGE = {
    project: { DRAFT: ['draft', 'Draft', 'pencil'], PENDING_APPROVAL: ['pending-manager', 'Pending Approval', 'clock'],
      ACTIVE: ['approved', 'Active', 'check-circle'], ON_HOLD: ['pending-director', 'On Hold', 'hourglass'],
      COMPLETED: ['paid', 'Completed', 'check'], CANCELLED: ['rejected', 'Cancelled', 'x-circle'] },
    task: { TO_DO: ['draft', 'To Do', 'pencil'], IN_PROGRESS: ['submitted', 'In Progress', 'refresh'],
      IN_REVIEW: ['pending-manager', 'In Review', 'eye'], DONE: ['approved', 'Done', 'check-circle'] },
    week: { DRAFT: ['draft', 'Draft', 'pencil'], SUBMITTED: ['submitted', 'Submitted', 'send'], FULLY_APPROVED: ['approved', 'Fully approved', 'check-circle'] },
    block: { DRAFT: ['draft', 'Draft', 'pencil'], SUBMITTED: ['submitted', 'Submitted', 'send'],
      APPROVED: ['approved', 'Approved', 'check-circle'], REJECTED: ['rejected', 'Rejected', 'x-circle'] },
    record: { ACTIVE: ['approved', 'Active', 'check-circle'], INACTIVE: ['draft', 'Inactive', 'minus'], LOCKED: ['rejected', 'Locked', 'alert'] },
    milestone: { OPEN: ['submitted', 'Open', 'clock'], ACHIEVED: ['approved', 'Achieved', 'check-circle'] },
    compliance: { ON_TIME: ['approved', 'On time', 'check-circle'], LATE: ['pending-manager', 'Late', 'clock'], NOT_SUBMITTED: ['rejected', 'Not submitted', 'x-circle'] }
  };
  function badge(kind, code, size) {
    var b = BADGE[kind][code];
    return h('span', { className: 'ax-badge ax-badge-' + (size || 'sm') + ' ax-badge-' + b[0] }, h(A.Icon, { name: b[2], size: 14, strokeWidth: 2 }), b[1]);
  }
  // Tags that are not statuses ("Overdue", "Late", "Locked") use warning text + icon, never a status colour.
  function warnTag(text) { return h('span', { className: 'pt-warn pt-small' }, h(A.Icon, { name: 'alert', size: 14 }), text); }

  // ---------- Formats ----------
  function usd(n) { return n.toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' USD'; }   // ASM-37: PMS money is USD
  function date(iso) { return A.formatDate(iso); }                                                // ASM-36: dd/mm/yyyy (design system)
  function hours(n) { return (Math.round(n * 100) / 100) + ' h'; }
  function priority(p) {
    var icon = { LOW: 'arrow-down', MEDIUM: 'minus', HIGH: 'arrow-up', URGENT: 'alert' }[p];
    var label = { LOW: 'Low', MEDIUM: 'Medium', HIGH: 'High', URGENT: 'Urgent' }[p];
    return h('span', { className: 'pt-row-center pt-small' }, h(A.Icon, { name: icon, size: 14 }), label);
  }

  // ---------- Page frame ----------
  function shell(ctx, active, top, body) {
    var items = NAV[ctx.role] || [];
    return h('div', { className: 'pt-frame' },
      h('div', { className: 'ax-shell' },
        h(A.SideNav, { items: items, active: active, onNavigate: function (k) {
          var it = items.filter(function (i) { return i.key === k; })[0];
          if (it && it.href) location.href = it.href + '?role=' + ctx.role;
        }, footer: h('a', { href: 'SCR-01-sign-in.html', className: 'pt-small', style: { color: 'var(--text-inverse-muted)' } }, 'Sign out') }),
        h('div', { className: 'pt-main' }, top, body)));
  }
  function topbar(ctx, title, extra) {
    return h(A.TopBar, Object.assign({ title: title, user: USERS[ctx.role] }, extra || {}));
  }
  function msg(id, text) { return text; }  // message text copied from business-rules.md §3; id kept for traceability

  // ---------- Mount with prototype toolbar, role/state switchers and spec panel ----------
  function mount(cfg) {
    var root = document.querySelector('main[data-screen]');
    var params = new URLSearchParams(location.search);
    var roles = cfg.roles || [];
    var startRole = roles.indexOf(params.get('role')) >= 0 ? params.get('role') : (cfg.defaultRole || roles[0]);
    function Proto() {
      var rs = React.useState(startRole), role = rs[0], setRole = rs[1];
      var startState = cfg.states.indexOf(params.get('state')) >= 0 ? params.get('state') : cfg.states[0];
      var ss = React.useState(startState), state = ss[0], setState = ss[1];
      var ctx = { role: role, state: state, user: USERS[role], setState: setState };
      return h(React.Fragment, null,
        h('div', { className: 'pt-toolbar', role: 'region', 'aria-label': 'Prototype controls' },
          h('a', { href: 'index.html' }, '← All screens'),
          h('span', { className: 'pt-id' }, cfg.screen + ' – ' + cfg.title),
          h('span', { className: 'pt-spacer' }),
          roles.length > 1 ? h('div', { className: 'pt-group' }, h('span', null, 'Role'),
            roles.map(function (r) { return h('button', { key: r, 'aria-pressed': r === role, onClick: function () { setRole(r); } }, ROLE_LABEL[r]); })) : null,
          h('div', { className: 'pt-group' }, h('span', null, 'State'),
            cfg.states.map(function (s) { return h('button', { key: s, 'aria-pressed': s === state, onClick: function () { setState(s); } }, s); }))),
        h('details', { className: 'pt-spec' }, h('summary', null, 'Spec panel – stories, rules and messages on this screen'),
          h('dl', null,
            h('dt', null, 'Screen'), h('dd', null, cfg.screen + ' – ' + cfg.title),
            h('dt', null, 'Stories'), h('dd', null, cfg.spec.stories),
            h('dt', null, 'Rules'), h('dd', null, cfg.spec.rules),
            h('dt', null, 'Messages'), h('dd', null, cfg.spec.messages),
            h('dt', null, 'APIs'), h('dd', null, cfg.spec.apis || '–'),
            cfg.spec.notes ? h('dt', null, 'Notes') : null, cfg.spec.notes ? h('dd', null, cfg.spec.notes) : null)),
        cfg.render(ctx));
    }
    ReactDOM.createRoot(root).render(h(Proto));
  }

  // ---------- Project detail header + tabs (US-006, US-007, US-008, US-009, US-010; DT-03) ----------
  // The design system has no Tabs component (OQ-17): tabs are design-system Buttons used as links (ASM-39).
  var TABS = [
    { key: 'overview', label: 'Overview', href: 'SCR-08-project-detail.html' },
    { key: 'tasks', label: 'Tasks', href: 'SCR-11-project-tasks.html' },
    { key: 'milestones', label: 'Milestones', href: 'SCR-10-project-milestones.html' },
    { key: 'members', label: 'Members', href: 'SCR-09-project-members.html' },
    { key: 'history', label: 'History', href: 'SCR-08-project-detail.html?tab=history' },
    { key: 'allocation', label: 'Allocation (R2)', href: 'SCR-21-project-allocation.html', roles: ['PM', 'PMO'] },
    { key: 'report', label: 'Status report (R2)', href: 'SCR-22-status-report.html', roles: ['PM'] }];
  function projectActions(ctx, p) {
    var st = p.status, r = ctx.role, out = [];
    function act(k) { return function () { if (ctx.onAction) ctx.onAction(k); else location.href = 'SCR-08-project-detail.html?role=' + r + '&project=' + p.id + '&state=' + encodeURIComponent(k); }; }
    if (r === 'PM') {
      if (['DRAFT', 'ACTIVE', 'ON_HOLD'].indexOf(st) >= 0) out.push(h(A.Button, { key: 'e', variant: 'secondary', icon: 'pencil', onClick: function () { location.href = 'SCR-07-project-form.html?state=Edit&role=PM'; } }, 'Edit'));
      if (st === 'DRAFT') out.push(h(A.Button, { key: 's', icon: 'send', onClick: act('Submit confirm') }, 'Submit for approval'));
      if (st === 'ACTIVE') { out.push(h(A.Button, { key: 'h', variant: 'secondary', onClick: act('Hold dialog') }, 'Put on hold')); out.push(h(A.Button, { key: 'c', icon: 'check', onClick: act('Complete confirm') }, 'Mark completed')); }
      if (st === 'ON_HOLD') out.push(h(A.Button, { key: 'r', variant: 'secondary', onClick: act('Status changed') }, 'Resume'));
    }
    if (r === 'DIRECTOR') {
      if (st === 'PENDING_APPROVAL') { out.push(h(A.Button, { key: 'rj', variant: 'destructive', icon: 'x', onClick: act('Reject dialog') }, 'Reject')); out.push(h(A.Button, { key: 'ap', icon: 'check', onClick: act('Approved') }, 'Approve')); }
      if (['DRAFT', 'PENDING_APPROVAL', 'ACTIVE', 'ON_HOLD'].indexOf(st) >= 0) out.unshift(h(A.Button, { key: 'cx', variant: 'tertiary', onClick: act('Cancel dialog') }, 'Cancel project'));
    }
    return out;
  }
  function projectHeader(ctx, p, extraActions) {
    return h(A.TopBar, { title: h('span', { className: 'pt-row-center' }, p.code + ' · ' + p.name, badge('project', p.status, 'md')),
      breadcrumbs: [{ label: 'Projects', href: 'SCR-06-projects.html?role=' + ctx.role }, { label: p.code }],
      actions: h(React.Fragment, null, extraActions || null, projectActions(ctx, p)), user: USERS[ctx.role] });
  }
  function projectTabs(ctx, active) {
    return h('nav', { className: 'pt-tabs', 'aria-label': 'Project sections' }, TABS.filter(function (t) { return !t.roles || t.roles.indexOf(ctx.role) >= 0; }).map(function (t) {
      return h(A.Button, { key: t.key, size: 'sm', variant: t.key === active ? 'secondary' : 'tertiary', 'aria-current': t.key === active ? 'page' : undefined,
        onClick: function () { location.href = t.href + (t.href.indexOf('?') >= 0 ? '&' : '?') + 'role=' + ctx.role; } }, t.label);
    }));
  }

  // ---------- Small composites built from DS classes ----------
  function progress(pct, warn, text) {
    var w = Math.max(0, Math.min(100, pct));
    return h('div', { className: 'pt-meter' }, text ? h('span', { className: warn ? 'pt-warn pt-small ax-num' : 'pt-small ax-num' }, warn ? h(A.Icon, { name: 'alert', size: 14 }) : null, text) : null,
      h('div', { className: 'ax-progress' + (warn ? ' pt-progress-warn' : ''), role: 'progressbar', 'aria-valuenow': pct, 'aria-valuemin': 0, 'aria-valuemax': 100 }, h('i', { style: { width: w + '%' } })));
  }
  function alert(tone, icon, children) {
    return h('div', { className: 'ax-inline-alert ax-inline-alert-' + tone, role: tone === 'danger' ? 'alert' : 'status' }, h(A.Icon, { name: icon, size: 16 }), h('div', null, children));
  }
  function dateTime(iso) { return A.formatDate(iso) + ' ' + iso.slice(11, 16); }        // ASM-36: dd/mm/yyyy HH:mm
  function denied(ctx, active, title) {
    return shell(ctx, active, topbar(ctx, title), h('div', { className: 'ax-page' }, h(A.EmptyState, { icon: 'alert', title: 'You do not have permission to do this.' })));
  }
  function projectById(id) { return PD.projects.filter(function (p) { return p.id === id; })[0] || PD.projects[0]; }
  function param(k) { return new URLSearchParams(location.search).get(k); }

  window.PT = { projectHeader: projectHeader, projectTabs: projectTabs, projectActions: projectActions, A: A, h: h, USERS: USERS, ROLE_LABEL: ROLE_LABEL, badge: badge, warnTag: warnTag, usd: usd, date: date, hours: hours,
    priority: priority, progress: progress, alert: alert, dateTime: dateTime, denied: denied, projectById: projectById, param: param, shell: shell, topbar: topbar, msg: msg, mount: mount };
})();
