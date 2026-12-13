/* @ds-bundle: {"format":4,"namespace":"AcmeDS","components":[{"name":"Button"},{"name":"TextInput"},{"name":"AmountInput"},{"name":"DatePicker"},{"name":"Select"},{"name":"FileUpload"},{"name":"Checkbox"},{"name":"Radio"},{"name":"StatusBadge"},{"name":"Card"},{"name":"SummaryCard"},{"name":"DataTable"},{"name":"SideNav"},{"name":"TopBar"},{"name":"AppBar"},{"name":"BottomTabBar"},{"name":"Modal"},{"name":"BottomSheet"},{"name":"Toast"},{"name":"EmptyState"},{"name":"Icon"}]} */
(function () {
  'use strict';
  var React = window.React;
  var h = React.createElement, useState = React.useState, Fragment = React.Fragment;
  var uid = 0;
  function useId(p) { var r = React.useRef(null); if (r.current === null) r.current = p || ('ax' + (++uid)); return r.current; }
  function cx() { var o = []; for (var i = 0; i < arguments.length; i++) if (arguments[i]) o.push(arguments[i]); return o.join(' '); }
  function omit(o, keys) { var r = {}; for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k) && keys.indexOf(k) < 0) r[k] = o[k]; return r; }
  function stateCls(s) { return s ? 'is-' + s : null; }

  /* ---------- formats (Vietnam) ---------- */
  function formatVND(n, opts) {
    if (n === null || n === undefined || n === '' || isNaN(Number(n))) return '';
    var neg = Number(n) < 0, s = String(Math.round(Math.abs(Number(n))));
    s = s.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return (neg ? '−' : '') + s + ((opts && opts.symbol === false) ? '' : ' ₫');
  }
  function parseVND(str) { var d = String(str || '').replace(/[^\d]/g, ''); return d === '' ? null : Number(d); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function toDate(v) {
    if (!v) return null; if (v instanceof Date) return v;
    var m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(String(v));
    if (m) return new Date(+m[3], +m[2] - 1, +m[1]);
    var d = new Date(v); return isNaN(d) ? null : d;
  }
  function formatDate(v) { var d = toDate(v); return d ? pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear() : ''; }

  /* ---------- Icon: outline, 24 grid, 1.75 stroke ---------- */
  var P = function (d) { return ['path', { d: d }]; };
  var Ci = function (x, y, r) { return ['circle', { cx: x, cy: y, r: r }]; };
  var ICONS = {
    check: [P('M5 12.5l4.5 4.5L19 7.5')],
    x: [P('M6 6l12 12M18 6L6 18')],
    plus: [P('M12 5v14M5 12h14')],
    minus: [P('M5 12h14')],
    clock: [Ci(12, 12, 9), P('M12 7v5l3.5 2')],
    hourglass: [P('M7 3h10M7 21h10M8 3v3.5l4 5.5-4 5.5V21M16 3v3.5l-4 5.5 4 5.5V21')],
    send: [P('M4 12L20 4l-6 16-3-7z'), P('M11 13l9-9')],
    pencil: [P('M4 20h4L19 9l-4-4L4 16z'), P('M13.5 6.5l4 4')],
    'check-circle': [Ci(12, 12, 9), P('M8 12.5l2.7 2.7L16.2 9.5')],
    'x-circle': [Ci(12, 12, 9), P('M9 9l6 6M15 9l-6 6')],
    export: [P('M14 4h6v6M20 4l-9 9'), P('M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5')],
    banknote: [['rect', { x: 3, y: 6, width: 18, height: 12, rx: 2 }], Ci(12, 12, 2.5), P('M6.5 9.5h.01M17.5 14.5h.01')],
    upload: [P('M12 15V4M7 9l5-5 5 5M5 20h14')],
    download: [P('M12 4v11M7 10l5 5 5-5M5 20h14')],
    camera: [P('M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z'), Ci(12, 13.5, 3.5)],
    image: [['rect', { x: 3.5, y: 4.5, width: 17, height: 15, rx: 2 }], Ci(9, 10, 1.5), P('M4 17l5-5 4 4 2.5-2.5L20 18')],
    calendar: [['rect', { x: 3.5, y: 5, width: 17, height: 15.5, rx: 2 }], P('M3.5 10h17M8 3v4M16 3v4')],
    'chevron-down': [P('M6 9l6 6 6-6')],
    'chevron-up': [P('M6 15l6-6 6 6')],
    'chevron-left': [P('M15 6l-6 6 6 6')],
    'chevron-right': [P('M9 6l6 6-6 6')],
    sort: [P('M8 9l4-4 4 4M8 15l4 4 4-4')],
    'sort-asc': [P('M12 19V5M6 11l6-6 6 6')],
    'sort-desc': [P('M12 5v14M6 13l6 6 6-6')],
    more: [['circle', { cx: 5, cy: 12, r: 1.4, fill: 'currentColor' }], ['circle', { cx: 12, cy: 12, r: 1.4, fill: 'currentColor' }], ['circle', { cx: 19, cy: 12, r: 1.4, fill: 'currentColor' }]],
    home: [P('M4 11l8-7 8 7'), P('M6 9.5V20h12V9.5')],
    receipt: [P('M6 3h12v18l-3-2-3 2-3-2-3 2z'), P('M9 8h6M9 12h6M9 16h3')],
    inbox: [P('M4 13l2.5-8h11L20 13v6H4z'), P('M4 13h5l1 2h4l1-2h5')],
    chart: [P('M4 4v16h16'), P('M8 16v-5M12 16V8M16 16v-3')],
    sliders: [P('M4 7h10M18 7h2M4 17h4M12 17h8'), Ci(16, 7, 2), Ci(10, 17, 2)],
    user: [Ci(12, 8, 4), P('M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6')],
    users: [Ci(9, 8, 3.5), P('M2.5 20c1-3.5 3.5-5.5 6.5-5.5s5.5 2 6.5 5.5'), P('M15.5 4.8a3.5 3.5 0 0 1 0 6.4M18 14.8c1.7.8 2.9 2.6 3.5 5.2')],
    search: [Ci(11, 11, 6.5), P('M16 16l4 4')],
    alert: [P('M12 4l9 16H3z'), P('M12 10v4M12 17h.01')],
    info: [Ci(12, 12, 9), P('M12 11v5M12 8h.01')],
    bell: [P('M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z'), P('M10 20.5a2 2 0 0 0 4 0')],
    menu: [P('M4 7h16M4 12h16M4 17h16')],
    'arrow-left': [P('M19 12H5M11 6l-6 6 6 6')],
    'arrow-up': [P('M12 19V5M6 11l6-6 6 6')],
    'arrow-down': [P('M12 5v14M6 13l6 6 6-6')],
    trash: [P('M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13')],
    file: [P('M6 3h8l4 4v14H6z'), P('M14 3v4h4')],
    eye: [P('M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z'), Ci(12, 12, 3)],
    filter: [P('M4 5h16l-6 8v6l-4-2v-4z')],
    refresh: [P('M20 11a8 8 0 0 0-14.5-4.5L4 8M4 4v4h4'), P('M4 13a8 8 0 0 0 14.5 4.5L20 16M20 20v-4h-4')],
    logout: [P('M10 4H5v16h5M15 8l4 4-4 4M19 12H9')]
  };
  function Icon(props) {
    var size = props.size || 20, def = ICONS[props.name] || ICONS.info;
    var a = { className: cx('ax-icon', props.className), width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: props.strokeWidth || 1.75, strokeLinecap: 'round', strokeLinejoin: 'round', focusable: 'false', style: props.style };
    if (props.label) { a.role = 'img'; a['aria-label'] = props.label; } else { a['aria-hidden'] = 'true'; }
    return h.apply(null, ['svg', a].concat(def.map(function (e, i) { return h(e[0], Object.assign({ key: i }, e[1])); })));
  }
  function Spinner(props) { return h('span', { className: 'ax-spinner', role: 'status', 'aria-label': props && props.label || 'Loading', style: props && props.size ? { width: props.size, height: props.size } : null }); }

  /* ---------- Button ---------- */
  function Button(props) {
    var variant = props.variant || 'primary', size = props.size || (props.platform === 'mobile' ? 'lg' : 'md');
    var isz = size === 'sm' ? 16 : 20, disabled = props.disabled || props.loading;
    var rest = omit(props, ['variant', 'size', 'platform', 'state', 'loading', 'loadingText', 'icon', 'iconRight', 'block', 'children', 'className', 'error', 'iconOnly', 'label']);
    var iconOnly = props.iconOnly || (!props.children && props.icon);
    var btn = h('button', Object.assign({ type: 'button' }, rest, {
      className: cx('ax-btn', 'ax-focusable', 'ax-btn-' + variant, 'ax-btn-' + size, props.block && 'ax-btn-block', iconOnly && 'ax-btn-icononly', stateCls(props.state), props.loading && 'is-loading', props.error && 'is-error', props.className),
      disabled: disabled, 'aria-busy': props.loading ? 'true' : undefined, 'aria-label': iconOnly ? (props.label || rest['aria-label']) : rest['aria-label'],
      'aria-describedby': props.error ? (rest.id || 'btn') + '-err' : rest['aria-describedby']
    }),
      props.loading ? h(Spinner, { label: props.loadingText || 'Loading', size: isz - 4 }) : (props.icon ? h(Icon, { name: props.icon, size: isz }) : null),
      props.children ? h('span', { className: 'ax-btn-label' }, props.loading && props.loadingText ? props.loadingText : props.children) : null,
      props.iconRight && !props.loading ? h(Icon, { name: props.iconRight, size: isz }) : null);
    if (!props.error) return btn;
    return h('div', { style: { display: props.block ? 'block' : 'inline-block' } }, btn,
      h('div', { className: 'ax-btn-error-msg', id: (rest.id || 'btn') + '-err', role: 'alert' }, h(Icon, { name: 'alert', size: 14 }), props.error));
  }

  /* ---------- Field wrapper ---------- */
  function Field(props) {
    return h('div', { className: cx('ax-field', props.platform === 'mobile' && 'ax-mobile', props.className), style: props.style },
      props.label ? h(props.labelAs || 'label', { className: 'ax-field-label', htmlFor: props.labelAs ? undefined : props.id, id: props.id + '-label' }, props.label,
        props.required ? h('span', { className: 'ax-field-req', 'aria-hidden': 'true' }, '*') : null,
        props.optional ? h('span', { className: 'ax-field-opt' }, '(optional)') : null) : null,
      props.children,
      props.error ? h('div', { className: 'ax-field-error', id: props.id + '-msg', role: 'alert' }, h(Icon, { name: 'alert', size: 16 }), h('span', null, props.error))
        : props.hint ? h('div', { className: 'ax-field-hint', id: props.id + '-msg' }, props.hint) : null);
  }
  function controlCls(p, extra) { return cx('ax-control', extra, p.size === 'sm' && 'ax-control-sm', p.size === 'lg' && 'ax-control-lg', p.disabled ? 'is-disabled' : stateCls(p.state), p.error && 'is-error'); }
  function inputAria(p, id) { return { id: id, 'aria-invalid': p.error ? 'true' : undefined, 'aria-describedby': (p.error || p.hint) ? id + '-msg' : undefined, 'aria-required': p.required ? 'true' : undefined }; }

  /* ---------- TextInput ---------- */
  function TextInput(props) {
    var id = useId(props.id);
    var rest = omit(props, ['label', 'hint', 'error', 'required', 'optional', 'platform', 'state', 'loading', 'prefix', 'suffix', 'icon', 'size', 'className', 'id', 'style']);
    return h(Field, { id: id, label: props.label, hint: props.hint, error: props.error, required: props.required, optional: props.optional, platform: props.platform, className: props.className, style: props.style },
      h('div', { className: controlCls(props) },
        props.icon ? h('span', { className: 'ax-control-affix' }, h(Icon, { name: props.icon, size: props.platform === 'mobile' ? 20 : 16 })) : null,
        props.prefix ? h('span', { className: 'ax-control-affix' }, props.prefix) : null,
        h('input', Object.assign({ type: 'text' }, rest, inputAria(props, id), { disabled: props.disabled })),
        props.loading ? h('span', { className: 'ax-control-affix' }, h(Spinner, { label: 'Checking' })) : null,
        props.suffix ? h('span', { className: 'ax-control-affix' }, props.suffix) : null));
  }

  /* ---------- AmountInput (VND) ---------- */
  function AmountInput(props) {
    var id = useId(props.id);
    var controlled = props.value !== undefined;
    var st = useState(props.defaultValue !== undefined ? props.defaultValue : null), inner = st[0], setInner = st[1];
    var val = controlled ? props.value : inner;
    function onChange(e) { var n = parseVND(e.target.value); if (props.max && n > props.max * 10) return; if (!controlled) setInner(n); if (props.onChange) props.onChange(n); }
    var hint = props.hint;
    if (!props.error && props.limit && val > props.limit) hint = 'Above the ' + formatVND(props.limit) + ' policy limit. Add a reason.';
    return h(Field, { id: id, label: props.label, hint: hint, error: props.error, required: props.required, platform: props.platform, className: props.className },
      h('div', { className: controlCls(props, 'ax-control-amount') },
        h('input', Object.assign({ type: 'text', inputMode: 'numeric', autoComplete: 'off', placeholder: props.placeholder || '0', value: val === null || val === undefined ? '' : formatVND(val, { symbol: false }), onChange: onChange, disabled: props.disabled, readOnly: props.readOnly, name: props.name }, inputAria(props, id))),
        props.loading ? h('span', { className: 'ax-control-affix' }, h(Spinner, { label: 'Converting' })) : null,
        h('span', { className: 'ax-control-affix', 'aria-hidden': 'true' }, '₫'),
        h('span', { className: 'ax-sr' }, 'Vietnamese dong')));
  }

  /* ---------- DatePicker ---------- */
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function Calendar(props) {
    var sel = toDate(props.value), base = sel || toDate(props.month) || new Date();
    var st = useState(new Date(base.getFullYear(), base.getMonth(), 1)), view = st[0], setView = st[1];
    var today = toDate(props.today) || new Date(), max = toDate(props.max), min = toDate(props.min);
    var first = (view.getDay() + 6) % 7, start = new Date(view.getFullYear(), view.getMonth(), 1 - first), cells = [];
    for (var i = 0; i < 42; i++) {
      var d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
      var out = d.getMonth() !== view.getMonth(), same = function (a, b) { return a && b && a.toDateString() === b.toDateString(); };
      var dis = (max && d > max) || (min && d < min);
      cells.push(h('button', { key: i, type: 'button', className: cx('ax-cal-day', out && 'is-out', same(d, today) && 'is-today', same(d, sel) && 'is-selected'), disabled: dis, 'aria-pressed': same(d, sel) ? 'true' : 'false', 'aria-label': formatDate(d), onClick: (function (dd) { return function () { if (props.onSelect) props.onSelect(dd); }; })(d) }, d.getDate()));
    }
    return h('div', { className: cx('ax-popover', 'ax-cal', props.inline && 'is-inline'), role: 'dialog', 'aria-label': 'Choose date' },
      h('div', { className: 'ax-cal-head' },
        h(Button, { variant: 'tertiary', size: 'sm', icon: 'chevron-left', label: 'Previous month', onClick: function () { setView(new Date(view.getFullYear(), view.getMonth() - 1, 1)); } }),
        h('span', { 'aria-live': 'polite' }, MONTHS[view.getMonth()] + ' ' + view.getFullYear()),
        h(Button, { variant: 'tertiary', size: 'sm', icon: 'chevron-right', label: 'Next month', onClick: function () { setView(new Date(view.getFullYear(), view.getMonth() + 1, 1)); } })),
      h('div', { className: 'ax-cal-grid' },
        ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map(function (x) { return h('div', { key: x, className: 'ax-cal-dow', 'aria-hidden': 'true' }, x); }), cells),
      h('div', { className: 'ax-cal-foot' },
        h(Button, { variant: 'tertiary', size: 'sm', onClick: function () { if (props.onSelect) props.onSelect(today); } }, 'Today'),
        h(Button, { variant: 'tertiary', size: 'sm', onClick: props.onClose }, 'Close')));
  }
  function DatePicker(props) {
    var id = useId(props.id);
    var st = useState(props.value !== undefined ? formatDate(props.value) : (props.defaultValue ? formatDate(props.defaultValue) : '')), text = st[0], setText = st[1];
    var o = useState(!!props.open), open = o[0], setOpen = o[1];
    var mobile = props.platform === 'mobile';
    function pick(d) { setText(formatDate(d)); setOpen(!!props.open && false); if (props.onChange) props.onChange(d); }
    return h(Field, { id: id, label: props.label, hint: props.hint || 'dd/mm/yyyy', error: props.error, required: props.required, platform: props.platform, className: props.className },
      h('div', { className: 'ax-pop-anchor' },
        h('div', { className: controlCls(props) },
          h('input', Object.assign({ type: 'text', inputMode: 'numeric', placeholder: 'dd/mm/yyyy', value: text, maxLength: 10, disabled: props.disabled, onChange: function (e) { setText(e.target.value); var d = toDate(e.target.value); if (d && props.onChange) props.onChange(d); } }, inputAria(props, id))),
          props.loading ? h('span', { className: 'ax-control-affix' }, h(Spinner, null)) : null,
          h('button', { type: 'button', className: 'ax-control-btn ax-focusable', disabled: props.disabled, 'aria-label': 'Open calendar', 'aria-expanded': open ? 'true' : 'false', onClick: function () { setOpen(!open); } }, h(Icon, { name: 'calendar', size: mobile ? 20 : 18 }))),
        open && !props.disabled ? h(Calendar, { value: toDate(text), max: props.max, min: props.min, today: props.today, inline: props.inlineCalendar, onSelect: pick, onClose: function () { setOpen(false); } }) : null));
  }

  /* ---------- Select ---------- */
  function Select(props) {
    var id = useId(props.id);
    var opts = (props.options || []).map(function (o) { return typeof o === 'string' ? { value: o, label: o } : o; });
    var rest = omit(props, ['label', 'hint', 'error', 'required', 'optional', 'platform', 'state', 'loading', 'options', 'placeholder', 'size', 'className', 'id', 'open']);
    var val = props.value !== undefined ? props.value : props.defaultValue;
    return h(Field, { id: id, label: props.label, hint: props.hint, error: props.error, required: props.required, optional: props.optional, platform: props.platform, className: props.className },
      h('div', { className: 'ax-pop-anchor' },
        h('div', { className: controlCls(props) },
          h('select', Object.assign({}, rest, inputAria(props, id), { disabled: props.disabled || props.loading }),
            props.placeholder ? h('option', { value: '', disabled: true }, props.placeholder) : null,
            opts.map(function (o) { return h('option', { key: o.value, value: o.value, disabled: o.disabled }, o.label); })),
          props.loading ? h('span', { className: 'ax-select-chevron' }, h(Spinner, { label: 'Loading options' })) : h(Icon, { name: 'chevron-down', size: 16, className: 'ax-select-chevron' })),
        props.open ? h('div', { className: 'ax-popover', role: 'listbox', 'aria-label': props.label },
          opts.map(function (o) { var s = o.value === val; return h('div', { key: o.value, role: 'option', 'aria-selected': s ? 'true' : 'false', 'aria-disabled': o.disabled ? 'true' : undefined, className: cx('ax-option', s && 'is-selected', o.value === props.activeValue && 'is-active', o.disabled && 'is-disabled') }, o.label, s ? h(Icon, { name: 'check', size: 16 }) : null); })) : null));
  }

  /* ---------- FileUpload (receipts) ---------- */
  function fmtSize(b) { return b >= 1048576 ? (b / 1048576).toFixed(1).replace('.', ',') + ' MB' : Math.round(b / 1024) + ' KB'; }
  function FileList(props) {
    if (!props.files || !props.files.length) return null;
    return h('ul', { className: 'ax-files', 'aria-label': 'Attached receipts' }, props.files.map(function (f, i) {
      var err = f.status === 'error', up = f.status === 'uploading';
      return h('li', { key: i, className: cx('ax-file', err && 'is-error') },
        h('span', { className: 'ax-file-thumb' }, h(Icon, { name: /\.pdf$/i.test(f.name) ? 'file' : 'image', size: 20 })),
        h('div', { className: 'ax-file-main' },
          h('div', { className: 'ax-file-name' }, f.name),
          h('div', { className: 'ax-file-meta' }, err ? [h(Icon, { key: 'i', name: 'alert', size: 14 }), f.error || 'Upload failed'] : up ? 'Uploading… ' + (f.progress || 0) + '%' : [h(Icon, { key: 'i', name: 'check', size: 14, style: { color: 'var(--success)' } }), fmtSize(f.size || 0) + ' · Uploaded']),
          up ? h('div', { className: 'ax-progress', role: 'progressbar', 'aria-valuenow': f.progress || 0, 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-label': 'Uploading ' + f.name }, h('i', { style: { width: (f.progress || 0) + '%' } })) : null),
        err ? h(Button, { variant: 'tertiary', size: 'sm', icon: 'refresh', label: 'Retry ' + f.name }) : null,
        h(Button, { variant: 'tertiary', size: props.platform === 'mobile' ? 'lg' : 'sm', icon: up ? 'x' : 'trash', label: (up ? 'Cancel ' : 'Remove ') + f.name }));
    }));
  }
  function FileUpload(props) {
    var id = useId(props.id), mobile = props.platform === 'mobile';
    var dis = props.disabled, s = dis ? 'is-disabled' : stateCls(props.state);
    var accept = props.accept || 'image/jpeg,image/png,application/pdf';
    var hint = props.hint || 'JPG, PNG or PDF, up to 10 MB each.';
    var input = h('input', { id: id, type: 'file', className: 'ax-sr', accept: accept, multiple: true, disabled: dis, 'aria-describedby': id + '-msg' });
    var body;
    if (mobile) {
      body = h('div', { className: cx('ax-upload-mobile', props.error && 'is-error') },
        h('button', { type: 'button', className: cx('ax-upload-tile', 'ax-upload-tile-primary', s), disabled: dis }, props.loading ? h(Spinner, { label: 'Opening camera' }) : h(Icon, { name: 'camera', size: 24 }), 'Take photo'),
        h('button', { type: 'button', className: cx('ax-upload-tile', dis && 'is-disabled'), disabled: dis }, h(Icon, { name: 'image', size: 24 }), 'Choose file'),
        h('input', { type: 'file', className: 'ax-sr', accept: 'image/*', capture: 'environment', tabIndex: -1, 'aria-hidden': 'true' }));
    } else {
      body = h('label', { htmlFor: id, tabIndex: dis ? -1 : 0, className: cx('ax-drop', s, props.error && 'is-error', props.loading && 'is-loading'), 'aria-disabled': dis ? 'true' : undefined },
        h('span', { className: 'ax-drop-icon' }, props.loading ? h(Spinner, { label: 'Reading receipt' }) : h(Icon, { name: 'upload', size: 20 })),
        h('span', { className: 'ax-drop-main' }, props.loading ? 'Reading receipt…' : props.state === 'dragover' ? 'Drop to attach' : h(Fragment, null, 'Drag receipts here or ', h('u', null, 'browse files'))),
        h('span', { className: 'ax-field-hint' }, hint), input);
    }
    return h(Field, { id: id, label: props.label || 'Receipts', labelAs: mobile ? 'div' : 'div', error: props.error, hint: mobile ? hint : null, required: props.required, platform: props.platform, className: props.className },
      body, h(FileList, { files: props.files, platform: props.platform }));
  }

  /* ---------- Checkbox + Radio ---------- */
  function Check(props, type) {
    var id = useId(props.id), checked = !!props.checked || !!props.defaultChecked;
    var rest = omit(props, ['label', 'description', 'error', 'state', 'platform', 'indeterminate', 'className', 'id', 'checked', 'defaultChecked']);
    return h('label', { htmlFor: id, className: cx('ax-check', type === 'radio' && 'ax-radio', props.platform === 'mobile' && 'ax-mobile', checked && 'is-checked', props.disabled ? 'is-disabled' : stateCls(props.state), props.error && 'is-error', props.className) },
      h('input', Object.assign({ type: type, id: id, checked: props.checked, defaultChecked: props.defaultChecked, readOnly: props.checked !== undefined && !props.onChange, 'aria-invalid': props.error ? 'true' : undefined, 'aria-checked': props.indeterminate ? 'mixed' : undefined }, rest)),
      h('span', { className: 'ax-check-box', 'aria-hidden': 'true' }, type === 'radio' ? (checked ? h('span', { className: 'ax-radio-dot' }) : null) : (props.indeterminate ? h(Icon, { name: 'minus', size: 14, strokeWidth: 2.5 }) : checked ? h(Icon, { name: 'check', size: 14, strokeWidth: 2.5 }) : null)),
      (props.label || props.description) ? h('span', { className: 'ax-check-text' }, props.label, props.description ? h('span', { className: 'ax-check-desc' }, props.description) : null) : null);
  }
  function Checkbox(props) { return Check(props, 'checkbox'); }
  function Radio(props) { return Check(props, 'radio'); }

  /* ---------- StatusBadge ---------- */
  var STATUSES = {
    draft: { label: 'Draft', icon: 'pencil' }, submitted: { label: 'Submitted', icon: 'send' },
    'pending-manager': { label: 'Pending manager', icon: 'clock' }, 'pending-director': { label: 'Pending director', icon: 'hourglass' },
    approved: { label: 'Approved', icon: 'check-circle' }, rejected: { label: 'Rejected', icon: 'x-circle' },
    exported: { label: 'Exported', icon: 'export' }, paid: { label: 'Paid', icon: 'banknote' }
  };
  function StatusBadge(props) {
    var s = STATUSES[props.status] || STATUSES.draft, size = props.size || 'md';
    return h('span', { className: cx('ax-badge', 'ax-badge-' + size, 'ax-badge-' + (STATUSES[props.status] ? props.status : 'draft'), props.className), title: props.title },
      h(Icon, { name: s.icon, size: size === 'lg' ? 16 : 14, strokeWidth: 2 }), props.children || s.label);
  }

  /* ---------- Card + SummaryCard ---------- */
  function Card(props) {
    var interactive = !!(props.onClick || props.interactive || props.href);
    var tag = props.href ? 'a' : interactive ? 'button' : 'div';
    var cls = cx('ax-card', props.padding !== false && 'ax-card-pad', props.compact && 'ax-card-compact', interactive && 'ax-card-interactive', props.selected && 'is-selected', props.disabled ? 'is-disabled' : stateCls(props.state), props.error && 'is-error', props.platform === 'mobile' && 'ax-mobile', props.className);
    var a = { className: cls, onClick: props.onClick, href: props.href, style: props.style, 'aria-busy': props.loading ? 'true' : undefined };
    if (tag === 'button') { a.type = 'button'; a.disabled = props.disabled; }
    var head = (props.title || props.actions) ? h('div', { className: 'ax-card-head' },
      props.icon ? h('span', { className: 'ax-sum-icon' }, h(Icon, { name: props.icon, size: 18 })) : null,
      h('div', { className: 'ax-card-titles' }, props.title ? h('h3', { className: 'ax-card-title' }, props.title) : null, props.subtitle ? h('p', { className: 'ax-card-sub' }, props.subtitle) : null),
      props.actions || null) : null;
    var body = props.loading ? h('div', { style: { display: 'flex', flexDirection: 'column', gap: 8 } }, h('div', { className: 'ax-skel', style: { width: '60%' } }), h('div', { className: 'ax-skel', style: { width: '90%' } }), h('div', { className: 'ax-skel', style: { width: '40%' } }))
      : props.error ? h('div', { className: 'ax-inline-alert ax-inline-alert-danger', role: 'alert' }, h(Icon, { name: 'alert', size: 16 }), h('span', null, props.error))
        : props.children;
    return h(tag, a, head, body, props.footer ? h('div', { className: 'ax-card-foot' }, props.footer) : null);
  }
  function SummaryCard(props) {
    var up = props.trend === 'up', down = props.trend === 'down';
    return h(Card, { interactive: props.onClick || props.interactive, onClick: props.onClick, state: props.state, loading: false, error: props.error, compact: props.compact, className: props.className },
      h('div', { className: 'ax-sum-label' }, props.icon ? h('span', { className: 'ax-sum-icon', style: props.iconTone ? { background: 'var(--' + props.iconTone + '-bg)', color: 'var(--' + props.iconTone + ')' } : null }, h(Icon, { name: props.icon, size: 18 })) : null, props.label),
      props.loading ? h('div', { style: { marginTop: 12 } }, h('div', { className: 'ax-skel', style: { width: '70%', height: 28 } }), h('div', { className: 'ax-skel', style: { width: '40%', marginTop: 8 } }))
        : h(Fragment, null,
          h('div', { className: 'ax-sum-value ax-num' }, props.value),
          props.meta || props.delta ? h('div', { className: 'ax-sum-meta' },
            props.delta ? h('span', { className: up ? 'ax-sum-up' : down ? 'ax-sum-down' : null }, h(Icon, { name: up ? 'arrow-up' : down ? 'arrow-down' : 'minus', size: 14, strokeWidth: 2 }), ' ', props.delta) : null,
            props.meta ? h('span', null, props.meta) : null) : null));
  }

  /* ---------- DataTable ---------- */
  function DataTable(props) {
    var cols = props.columns || [];
    var ss = useState(props.defaultSort || null), sort = props.sort || ss[0], setSort = ss[1];
    var sel = useState(props.defaultSelected || []), selected = sel[0], setSelected = sel[1];
    var menu = useState(props.openMenuRow !== undefined ? props.openMenuRow : null), openMenu = menu[0], setOpenMenu = menu[1];
    var rows = (props.rows || []).slice();
    if (sort && !props.sort) {
      var col = cols.filter(function (c) { return c.key === sort.key; })[0];
      rows.sort(function (a, b) { var x = col && col.sortValue ? col.sortValue(a) : a[sort.key], y = col && col.sortValue ? col.sortValue(b) : b[sort.key]; var r = x > y ? 1 : x < y ? -1 : 0; return sort.dir === 'desc' ? -r : r; });
    }
    function toggleSort(k) { var n = !sort || sort.key !== k ? { key: k, dir: 'asc' } : sort.dir === 'asc' ? { key: k, dir: 'desc' } : null; if (props.onSort) props.onSort(n); setSort(n); }
    var rk = props.rowKey || 'id', ncols = cols.length + (props.selectable ? 1 : 0) + (props.rowActions ? 1 : 0);
    var allSel = rows.length && selected.length === rows.length;
    var head = h('tr', null,
      props.selectable ? h('th', { className: 'ax-sel' }, h(Checkbox, { 'aria-label': 'Select all', checked: !!allSel, indeterminate: selected.length > 0 && !allSel, onChange: function () { setSelected(allSel ? [] : rows.map(function (r) { return r[rk]; })); } })) : null,
      cols.map(function (c) {
        var on = sort && sort.key === c.key;
        return h('th', { key: c.key, className: c.align === 'right' ? 'ax-right' : null, style: c.width ? { width: c.width } : null, 'aria-sort': on ? (sort.dir === 'asc' ? 'ascending' : 'descending') : (c.sortable ? 'none' : undefined) },
          c.sortable ? h('button', { type: 'button', className: cx('ax-sort', on && 'is-sorted'), onClick: function () { toggleSort(c.key); } }, c.header, h(Icon, { name: on ? (sort.dir === 'asc' ? 'sort-asc' : 'sort-desc') : 'sort', size: 14, strokeWidth: 2 })) : c.header);
      }),
      props.rowActions ? h('th', { className: 'ax-right' }, h('span', { className: 'ax-sr' }, 'Actions')) : null);
    var body;
    if (props.loading) {
      body = [0, 1, 2, 3].map(function (i) { return h('tr', { key: i }, Array.apply(null, Array(ncols)).map(function (_, j) { return h('td', { key: j }, h('div', { className: 'ax-skel', style: { width: (40 + ((i * 7 + j * 13) % 50)) + '%' } })); })); });
    } else if (props.error) {
      body = h('tr', null, h('td', { colSpan: ncols, className: 'ax-table-msg' }, h(EmptyState, { tone: 'error', size: 'sm', icon: 'alert', title: 'Could not load claims', message: props.error, action: h(Button, { variant: 'secondary', icon: 'refresh', size: 'sm', onClick: props.onRetry }, 'Try again') })));
    } else if (!rows.length) {
      body = h('tr', null, h('td', { colSpan: ncols, className: 'ax-table-msg' }, props.empty || h(EmptyState, { size: 'sm', icon: 'inbox', title: 'Nothing here yet', message: 'No claims match these filters.' })));
    } else {
      body = rows.map(function (r, i) {
        var k = r[rk], isSel = selected.indexOf(k) >= 0, acts = props.rowActions ? props.rowActions(r) : null;
        var inline = acts ? acts.filter(function (a) { return a.inline; }) : [], over = acts ? acts.filter(function (a) { return !a.inline; }) : [];
        return h('tr', { key: k, className: cx(isSel && 'is-selected', props.hoverRow === k && 'is-hover') },
          props.selectable ? h('td', { className: 'ax-sel' }, h(Checkbox, { 'aria-label': 'Select ' + k, checked: isSel, onChange: function () { setSelected(isSel ? selected.filter(function (x) { return x !== k; }) : selected.concat([k])); } })) : null,
          cols.map(function (c) { return h('td', { key: c.key, className: c.amount ? 'ax-amount' : c.align === 'right' ? 'ax-right ax-num' : (c.numeric ? 'ax-num' : null) }, c.render ? c.render(r) : c.amount ? formatVND(r[c.key]) : r[c.key]); }),
          acts ? h('td', { className: 'ax-right' }, h('div', { className: 'ax-row-actions' },
            inline.map(function (a, j) { return h(Button, { key: j, variant: a.variant || 'tertiary', size: 'sm', icon: a.icon, label: a.label + ' ' + k, onClick: a.onClick, disabled: a.disabled }, a.showLabel ? a.label : null); }),
            over.length ? h(Button, { variant: 'tertiary', size: 'sm', icon: 'more', label: 'More actions for ' + k, 'aria-haspopup': 'menu', 'aria-expanded': openMenu === k ? 'true' : 'false', onClick: function () { setOpenMenu(openMenu === k ? null : k); } }) : null,
            openMenu === k ? h('div', { className: 'ax-menu', role: 'menu' }, over.map(function (a, j) { return a.separator ? h('div', { key: j, className: 'ax-menu-sep', role: 'separator' }) : h('div', { key: j, role: 'menuitem', tabIndex: -1, className: cx('ax-option', a.tone === 'danger' && 'ax-option-danger', a.disabled && 'is-disabled'), onClick: function () { setOpenMenu(null); if (a.onClick) a.onClick(r); } }, a.icon ? h(Icon, { name: a.icon, size: 16 }) : null, a.label); })) : null)) : null);
      });
    }
    return h('div', { className: cx('ax-table-wrap', props.className), style: props.style },
      h('table', { className: cx('ax-table', props.density === 'compact' && 'ax-table-compact'), 'aria-busy': props.loading ? 'true' : undefined },
        props.caption ? h('caption', { className: 'ax-sr' }, props.caption) : null,
        h('thead', null, head), h('tbody', null, body)),
      props.footer ? h('div', { className: 'ax-table-foot' }, props.footer) : null);
  }

  /* ---------- Web navigation ---------- */
  function SideNav(props) {
    var items = props.items || [];
    return h('nav', { className: cx('ax-sidenav', props.collapsed && 'is-collapsed', props.className), 'aria-label': 'Main', style: props.style },
      h('div', { className: 'ax-sidenav-brand' }, h('span', { className: 'ax-sidenav-mark', 'aria-hidden': 'true' }, 'A'), props.collapsed ? null : h('span', null, 'ACME ', h('b', null, 'Expense'))),
      items.map(function (it, i) {
        if (it.section) return props.collapsed ? null : h('div', { key: i, className: 'ax-sidenav-sect' }, it.section);
        var act = it.key === props.active;
        return h('a', { key: it.key, href: it.href || '#', className: cx('ax-navitem', act && 'is-active', it.disabled ? 'is-disabled' : stateCls(it.state)), 'aria-current': act ? 'page' : undefined, 'aria-disabled': it.disabled ? 'true' : undefined, title: props.collapsed ? it.label : undefined, onClick: function (e) { e.preventDefault(); if (props.onNavigate && !it.disabled) props.onNavigate(it.key); } },
          h(Icon, { name: it.icon, size: 20 }), props.collapsed ? h('span', { className: 'ax-sr' }, it.label) : h('span', { className: 'ax-navitem-label' }, it.label),
          it.count ? h('span', { className: 'ax-count', 'aria-label': it.count + ' waiting' }, it.count) : null);
      }),
      props.footer ? h('div', { className: 'ax-sidenav-foot' }, props.footer) : null);
  }
  function TopBar(props) {
    var u = props.user;
    return h('header', { className: cx('ax-topbar', props.className) },
      props.onMenu ? h(Button, { variant: 'tertiary', icon: 'menu', label: 'Toggle navigation', onClick: props.onMenu }) : null,
      h('div', { className: 'ax-topbar-titles' },
        props.breadcrumbs ? h('nav', { className: 'ax-crumbs', 'aria-label': 'Breadcrumb' }, props.breadcrumbs.map(function (b, i) { return h(Fragment, { key: i }, i ? h(Icon, { name: 'chevron-right', size: 12 }) : null, b.href ? h('a', { href: b.href }, b.label) : h('span', { 'aria-current': 'page' }, b.label)); })) : null,
        h('h1', { className: 'ax-topbar-title' }, props.title)),
      props.search ? h(TextInput, { className: 'ax-topbar-search', icon: 'search', placeholder: props.search === true ? 'Search claims, people, IDs' : props.search, 'aria-label': 'Search' }) : null,
      props.actions || null,
      props.notifications !== undefined ? h('span', { className: 'ax-iconbtn-wrap' }, h(Button, { variant: 'tertiary', icon: 'bell', label: props.notifications ? props.notifications + ' new notifications' : 'Notifications' }), props.notifications ? h('span', { className: 'ax-dot', 'aria-hidden': 'true' }) : null) : null,
      u ? h('div', { className: 'ax-user' }, h('span', { className: 'ax-avatar', 'aria-hidden': 'true' }, u.initials), h('div', null, u.name, h('small', null, u.role))) : null);
  }

  /* ---------- Mobile navigation ---------- */
  function TapButton(props) { return h('button', { type: 'button', className: cx('ax-tapbtn', stateCls(props.state)), 'aria-label': props.label, onClick: props.onClick }, h(Icon, { name: props.icon, size: 24 }), props.dot ? h('span', { className: 'ax-dot', 'aria-hidden': 'true' }) : null); }
  function AppBar(props) {
    return h('header', { className: cx('ax-appbar', props.tone === 'light' && 'ax-appbar-light', props.large && 'ax-appbar-large', props.className) },
      props.onBack || props.back ? h(TapButton, { icon: 'arrow-left', label: 'Back', onClick: props.onBack, state: props.backState }) : null,
      props.large ? h('span', { className: 'ax-appbar-spacer' }) : null,
      h('h1', { className: 'ax-appbar-title' }, props.title),
      (props.actions || []).map(function (a, i) { return h(TapButton, Object.assign({ key: i }, a)); }));
  }
  function BottomTabBar(props) {
    return h('nav', { className: cx('ax-tabbar', props.className), 'aria-label': 'Main' }, (props.items || []).map(function (it) {
      var act = it.key === props.active;
      return h('button', { key: it.key, type: 'button', className: cx('ax-tab', act && 'is-active', it.cta && 'ax-tab-cta', it.disabled ? 'is-disabled' : stateCls(it.state)), 'aria-current': act ? 'page' : undefined, disabled: it.disabled, onClick: function () { if (props.onChange) props.onChange(it.key); } },
        h('span', { className: 'ax-tab-ico' }, h(Icon, { name: it.icon, size: 24, strokeWidth: act ? 2 : 1.75 }), it.count ? h('span', { className: 'ax-count', 'aria-label': it.count + ' new' }, it.count) : null), it.label);
    }));
  }

  /* ---------- Overlays ---------- */
  function Modal(props) {
    var id = useId();
    if (props.open === false) return null;
    return h('div', { className: cx('ax-scrim', props.contained && 'is-contained'), onClick: function (e) { if (e.target === e.currentTarget && props.onClose && !props.loading) props.onClose(); } },
      h('div', { className: cx('ax-modal', 'ax-modal-' + (props.size || 'md')), role: props.tone === 'danger' ? 'alertdialog' : 'dialog', 'aria-modal': 'true', 'aria-labelledby': id },
        h('div', { className: 'ax-modal-head' }, h('h2', { className: 'ax-modal-title', id: id }, props.title), props.onClose ? h(Button, { variant: 'tertiary', size: 'sm', icon: 'x', label: 'Close', onClick: props.onClose, disabled: props.loading }) : null),
        h('div', { className: 'ax-modal-body' }, props.children),
        props.footer ? h('div', { className: 'ax-modal-foot' }, props.footer) : null));
  }
  function BottomSheet(props) {
    var id = useId();
    if (props.open === false) return null;
    return h('div', { className: cx('ax-scrim', 'ax-scrim-sheet', props.contained && 'is-contained'), onClick: function (e) { if (e.target === e.currentTarget && props.onClose) props.onClose(); } },
      h('div', { className: cx('ax-sheet', 'ax-mobile'), role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': id },
        h('div', { className: 'ax-sheet-grab', 'aria-hidden': 'true' }),
        h('div', { className: 'ax-sheet-head' }, h('h2', { className: 'ax-sheet-title', id: id }, props.title), props.onClose ? h(TapButton, { icon: 'x', label: 'Close', onClick: props.onClose }) : null),
        h('div', { className: 'ax-sheet-body' }, props.children),
        props.footer ? h('div', { className: 'ax-sheet-foot' }, props.footer) : null));
  }

  /* ---------- Toast ---------- */
  var TOAST_ICON = { success: 'check', error: 'alert', warning: 'alert', info: 'info' };
  function Toast(props) {
    var tone = props.tone || 'info';
    return h('div', { className: cx('ax-toast', 'ax-toast-' + tone, props.platform === 'mobile' && 'ax-mobile', props.className), role: tone === 'error' ? 'alert' : 'status', 'aria-live': tone === 'error' ? 'assertive' : 'polite' },
      h('span', { className: 'ax-toast-icon' }, h(Icon, { name: TOAST_ICON[tone], size: 14, strokeWidth: 2.5 })),
      h('div', { className: 'ax-toast-text' }, h('div', { className: 'ax-toast-title' }, props.title), props.message ? h('div', { className: 'ax-toast-msg' }, props.message) : null),
      props.actionLabel ? h('button', { type: 'button', className: 'ax-toast-action', onClick: props.onAction }, props.actionLabel) : null,
      props.onClose !== false ? h(TapButton, { icon: 'x', label: 'Dismiss', onClick: props.onClose }) : null);
  }

  /* ---------- EmptyState ---------- */
  function EmptyState(props) {
    return h('div', { className: cx('ax-empty', props.size === 'sm' && 'ax-empty-sm', props.tone === 'error' && 'ax-empty-error', props.className) },
      h('span', { className: 'ax-empty-icon' }, h(Icon, { name: props.icon || 'inbox', size: props.size === 'sm' ? 28 : 32 })),
      h('h3', { className: 'ax-empty-title' }, props.title),
      props.message ? h('p', { className: 'ax-empty-msg' }, props.message) : null,
      props.action || props.secondaryAction ? h('div', { className: 'ax-empty-actions' }, props.action, props.secondaryAction) : null);
  }

  var api = { Button: Button, TextInput: TextInput, AmountInput: AmountInput, DatePicker: DatePicker, Calendar: Calendar, Select: Select, FileUpload: FileUpload, FileList: FileList, Checkbox: Checkbox, Radio: Radio, StatusBadge: StatusBadge, Card: Card, SummaryCard: SummaryCard, DataTable: DataTable, SideNav: SideNav, TopBar: TopBar, AppBar: AppBar, BottomTabBar: BottomTabBar, TapButton: TapButton, Modal: Modal, BottomSheet: BottomSheet, Toast: Toast, EmptyState: EmptyState, Icon: Icon, Spinner: Spinner, Field: Field, ICONS: ICONS, STATUSES: STATUSES, formatVND: formatVND, parseVND: parseVND, formatDate: formatDate };
  window.AcmeDS = window.AcmeDS || {};
  Object.assign(window.AcmeDS, api);
})();
