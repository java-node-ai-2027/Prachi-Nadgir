/* =========================================================
   Dashboard. One route table drives BOTH the sidebar links and
   the page that renders, so a menu item can never exist without
   a page (the failure mode of the previous app).
   All data below comes from the Medarch site's own product
   illustrations. Nothing here talks to a backend.
   ========================================================= */
(function () {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const initials = n => n.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const IMG = 'assets/opt/lu-images/';

  /* ---------------- Data (from the site's illustrations) ---------------- */
  const state = {
    prog: 'RPM',
    filter: 'All',
    sel: new Set(),
    q: '',
    devq: '',
    channel: 'Text',
    remType: 'Blood Pressure', remVia: 'Email', remPrev: 'Email', remSaved: false,
    call: { name: 'Cindy Russell', timer: '00:04:47', muted: false, ended: false },
    signed: false,
    done: {},
    patients: [
      { n: 'Cindy Russell', prog: 'RPM, CCM', last: 'BP 118/76 mmHg' },
      { n: 'Alex Smith', prog: '', last: 'Blood Pressure 162/96' },
      { n: 'Diana Miller', prog: '', last: 'Blood Glucose 142' },
      { n: 'Robert Lee', prog: '', last: 'Heart Rate 58' },
      { n: 'Mary Thomas', prog: '', last: 'Oxygen Saturation 88' },
      { n: 'Maria Lopez', prog: '', last: '' },
      { n: 'James Carter', prog: 'CCM', last: '' },
      { n: 'Sarah Wilson', prog: '', last: '' },
      { n: 'Margaret Lee', prog: 'RPM', last: '' },
      { n: 'Ana Lopez', prog: 'RPM', last: '' }
    ],
    readings: [
      { id: 'r1', n: 'Alex Smith', pid: '#P1234', sign: 'Blood Pressure', v: '162/96', at: 'Today, 10:24 AM', s: 'New', s0: 'New' },
      { id: 'r2', n: 'Diana Miller', pid: '#P1458', sign: 'Blood Glucose', v: '142', at: 'Today, 09:15 AM', s: 'New', s0: 'New' },
      { id: 'r3', n: 'Robert Lee', pid: '#P1678', sign: 'Heart Rate', v: '58', at: 'Today, 08:50 AM', s: 'Pending', s0: 'Pending' },
      { id: 'r4', n: 'Mary Thomas', pid: '#P1890', sign: 'Oxygen Saturation', v: '88', at: 'Today, 08:12 AM', s: 'New', s0: 'New' }
    ],
    base: { All: 12, New: 5, Pending: 4, Reviewed: 3 },
    queue: [
      { id: 'q1', t: '09:00', n: 'Margaret Lee', k: 'RPM · BP review', p: 'RPM' },
      { id: 'q2', t: '10:30', n: 'James Carter', k: 'CCM · Monthly call', p: 'CCM' },
      { id: 'q3', t: '11:30', n: 'Ana Lopez', k: 'RPM · Glucose alert', p: 'RPM' }
    ],
    billing: [
      { n: 'Alex Smith', pid: '#P1234', svc: 'RPM Initial Setup', cpt: '99453', av: 'alex' },
      { n: 'Maria Lopez', pid: '#P1458', svc: '16 Days Check-In', cpt: '99454', av: 'maria' },
      { n: 'James Carter', pid: '#P1765', svc: '20 Min Monitoring', cpt: '99457', av: 'james' },
      { n: 'Sarah Wilson', pid: '#P1890', svc: 'Additional Device', cpt: '99458', av: 'sarah' }
    ],
    msgs: [{ o: 0, m: "It's time to check your blood pressure today. Regular monitoring helps you stay on track with your health goals.", t: 'Reminder' }]
  };
  const DEVICES = [
    ['Blood Pressure Monitor', 'bp-monitor'], ['Blood Glucose Monitor', 'glucometer'], ['Weight Scale', 'weight-scale'], ['Pulse Oximeter', 'pulse-oximeter'],
    ['Thermometer', 'thermometer'], ['Activity Tracker', null], ['ECG Monitor', null], ['RPM Hub', null]
  ];
  const CONNECTED = [
    ['BP Monitor', 'Omron', '118/76', 'mmHg · 2m ago', 'bp-monitor'], ['Glucometer', 'Tenovi', '104', 'mg/dL · 1h ago', 'glucometer'],
    ['Weight Scale', 'Withings', '172', 'lb · Today', 'weight-scale'], ['Pulse Oximeter', 'Smart Meter', '98%', 'SpO₂ · Today', 'pulse-oximeter']
  ];
  /* brands shown against the connected-device examples on the site */
  const BRANDS = { 'Blood Pressure Monitor': 'Omron', 'Blood Glucose Monitor': 'Tenovi', 'Weight Scale': 'Withings', 'Pulse Oximeter': 'Smart Meter' };
  const CPTS = ['99453', '99454', '99457', '99458'];

  /* ---------------- Search ---------------- */
  const lev1 = (a, b) => { // true if edit distance <= 1
    if (a === b) return true; if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++;
    return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i);
  };
  const words = s => s.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  /* every typed word must match a word of the haystack: prefix, substring, or one typo for words of 4+ letters */
  const fuzzy = (hay, q) => {
    const hw = words(hay), qw = words(q);
    return qw.every(t => hw.some(h => h.startsWith(t) || h.includes(t) || (t.length >= 4 && (lev1(t, h) || lev1(t, h.slice(0, t.length)) || lev1(t, h.slice(0, t.length + 1))))));
  };
  const deviceHay = d => d[0] + ' ' + (BRANDS[d[0]] || '') + ' device';
  const devMatches = q => DEVICES.filter(d => !q.trim() || fuzzy(deviceHay(d), q));

  /* ---------------- Helpers ---------------- */
  const counts = () => {
    const c = { ...state.base };
    state.readings.forEach(r => { if (r.s !== r.s0) { c[r.s0]--; c[r.s]++; } });
    return c;
  };
  const statusChip = s => `<span class="chip ${s === 'New' ? 'chip--amber' : s === 'Reviewed' ? 'chip--ok' : ''}">${s}</span>`;
  const queueFiltered = () => state.queue.filter(q => q.p === state.prog);
  let toastTimer;
  const toast = m => { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => t.hidden = true, 2600); };

  /* ---------------- Reusable pieces ---------------- */
  const vitalTiles = () => `<div class="vtiles">
    <div class="vtile"><small>Blood Pressure</small><b>120/80</b><span class="d">5%</span></div>
    <div class="vtile"><small>Blood Glucose</small><b>97.22</b><span class="d">12%</span></div>
    <div class="vtile"><small>Body Temperature</small><b>99.4</b><span class="d">0%</span></div>
    <div class="vtile"><small>Heart Rate</small><b>72</b><span class="d">3%</span></div></div>`;

  const readingsTable = ({ select = true, actions = true, filter = 'All', limit, compact = false } = {}) => {
    let rows = state.readings.filter(r => filter === 'All' || r.s === filter);
    if (limit) rows = rows.slice(0, limit);
    if (!rows.length) return `<div class="empty"><h4>No ${filter.toLowerCase()} readings</h4><p>Readings with this status will appear here.</p></div>`;
    return `<div class="tscroll" tabindex="0" role="region" aria-label="New vital signs"><table class="tstack"><thead><tr>${select ? '<th><span class="vh">Select</span></th>' : ''}<th>Patient Name</th><th>Vital Sign</th><th>Value</th>${compact ? '' : '<th>Recorded At</th>'}<th>Status</th>${actions ? '<th><span class="vh">Actions</span></th>' : ''}</tr></thead><tbody>
    ${rows.map(r => `<tr>${select ? `<td data-label="Select"><input class="chk" type="checkbox" data-sel="${r.id}" ${state.sel.has(r.id) ? 'checked' : ''} aria-label="Select ${esc(r.n)}"></td>` : ''}
      <td class="first"><div class="pt-cell"><span class="av">${initials(r.n)}</span><div><b>${esc(r.n)}</b><small>${r.pid}</small></div></div></td>
      <td class="nw" data-label="Vital Sign">${r.sign}</td><td data-label="Value"><b>${r.v}</b></td>${compact ? '' : `<td class="nw" data-label="Recorded At">${r.at}</td>`}<td data-label="Status">${statusChip(r.s)}</td>
      ${actions ? `<td class="acts">${r.s !== 'Reviewed' ? `<button class="btn btn--soft btn--sm" data-act="review" data-id="${r.id}">Mark as Reviewed</button>` : ''}<button class="btn btn--ghost btn--sm" data-act="detail" data-id="${r.id}">View Details</button></td>` : ''}</tr>`).join('')}
    </tbody></table></div>`;
  };

  /* Program (RPM / CCM / PCM): which patients belong to it, and what RPM-only data to hide */
  const inProg = p => p.prog.split(', ').includes(state.prog);
  const programPatients = () => {
    const list = state.patients.filter(inProg);
    if (!list.length) return `<div class="empty"><h4>No ${state.prog} patients yet</h4><p>Enroll a patient in ${state.prog} with + New Patient.</p></div>`;
    return `<ul class="queue">${list.map(p => `<li class="qrow"><span class="av">${initials(p.n)}</span><div><b>${esc(p.n)}</b><small>${p.prog}${p.last ? ' · ' + esc(p.last) : ''}</small></div><span></span></li>`).join('')}</ul>`;
  };
  const rpmOnly = what => `<div class="empty"><h4>${what} come from RPM devices</h4><p>Switch the program above to RPM to review readings and alerts.</p></div>`;

  const queueList = (withCall = false) => {
    const q = queueFiltered();
    if (!q.length) return `<div class="empty"><h4>No ${state.prog} visits in today's care queue</h4><p>Switch program above, or add a visit with Schedule a call.</p></div>`;
    return `<div class="queue">${q.map(x => `<div class="qrow"><span class="av">${initials(x.n)}</span><div><b>${esc(x.n)}</b><small>${esc(x.k)}</small></div><div class="row-actions" style="align-items:center;justify-content:flex-end"><time>${x.t}</time>${withCall ? `<button class="btn btn--soft btn--sm" data-act="start-call" data-id="${x.id}">Start call</button>` : ''}</div></div>`).join('')}</div>`;
  };

  const callCard = () => {
    const c = state.call;
    return `<div class="callcard" id="callcard"><div><div class="cc-who">${c.ended ? 'Call ended · ' : 'On call · '}${esc(c.name)}</div><div class="from">From your practice number (512) 555-0187</div></div>
    ${c.timer ? `<div class="timer" aria-label="Call time ${c.timer}">${c.timer}</div>` : ''}
    <div class="callrow"><button class="cbtn" data-act="mute" aria-pressed="${c.muted}">${c.muted ? 'Unmute' : 'Mute'}</button><button class="cbtn" data-act="sms">SMS</button><button class="cbtn cbtn--end" data-act="end-call" ${c.ended ? 'disabled' : ''}>End</button></div></div>`;
  };

  const connectedDevices = () => `<section class="sheet" aria-labelledby="cd-h"><div class="sheet-h"><h4 id="cd-h">Connected Devices</h4><span class="chip">Cellular</span></div><div class="sheet-b"><div class="devlist">
    ${CONNECTED.map(d => `<div class="devrow"><img src="${IMG}devices/${d[4]}.webp" alt="" width="44" height="44"><div><b>${d[0]}</b><small>${d[1]}</small></div><div class="val">${d[2]}<small>${d[3]}</small></div></div>`).join('')}</div></div></section>`;

  const scriber = () => `<section class="sheet scribe" aria-labelledby="sc-h"><div class="sheet-h"><h4 id="sc-h">AI Scriber</h4><span class="chip chip--ok">${state.signed ? 'Signed' : 'Visit note ready'}</span></div><div class="sheet-b">
    <p class="note">BP readings stable on current dose. Reviewed low-sodium diet and medication timing. Patient reports no dizziness. Follow up in 2 weeks.</p>
    <div class="label-s">CPT codes · auto-assigned</div><div class="cpts"><span class="cpt">99457</span><span class="cpt">99458</span><span class="cpt">99490</span></div>
    <button class="btn btn--primary btn--sm" data-act="sign" ${state.signed ? 'disabled' : ''}>${state.signed ? 'Signed' : 'Review &amp; sign'}</button></div></section>`;

  const patientBanner = () => `<div class="sheet"><div class="sheet-b"><div class="pt-banner"><span class="av">CR</span><div><h4 style="font-size:1.25rem">Cindy Russell</h4><div class="meta">#39501 · F · 09-30-1946</div></div>
    <div class="tags"><span class="chip">RPM</span><span class="chip">CCM</span><span class="chip chip--ok">CCM 99490 · +$68</span><span class="note-s">Synced with athenahealth</span></div></div></div></div>`;

  /* ---------------- Views ---------------- */
  const VIEWS = {
    dashboard: () => {
      const rpm = state.prog === 'RPM', pcm = state.prog === 'PCM';
      /* First screen = the product as shown on the site: patient, devices, call, AI Scriber. */
      const work = pcm ? '' : `<div class="grid-main work">${rpm ? `<div class="stack-gap">${connectedDevices()}</div>` : ''}<div class="stack-gap">${callCard()}${scriber()}</div></div>`;
      return `
      <div class="view-head"><div><h3 id="vh">Dashboard</h3><p>Your RPM + CCM Platform. Better connected. Healthier lives.</p></div><span class="chip chip--plain">${state.prog} program</span></div>
      ${pcm ? '' : patientBanner()}
      ${work}
      ${rpm ? `<section aria-labelledby="vo"><h4 id="vo" class="vh">Vital Overview</h4>${vitalTiles()}</section>` : ''}
      <div class="grid-main two">
        ${rpm
          ? `<section class="sheet" aria-labelledby="nv"><div class="sheet-h"><h4 id="nv">New Vital Signs</h4><a class="arrow-link" href="#" data-go="alerts" style="font-size:.88rem">Open Alerts</a></div><div class="sheet-b">${readingsTable({ select: false, actions: false, compact: true })}</div></section>`
          : `<section class="sheet" aria-labelledby="pp"><div class="sheet-h"><h4 id="pp">${state.prog} Patients</h4><a class="arrow-link" href="#" data-go="patients" style="font-size:.88rem">Open Patients</a></div><div class="sheet-b">${programPatients()}</div></section>`}
        <section class="sheet" aria-labelledby="tq"><div class="sheet-h"><h4 id="tq">Today's Care Queue</h4><a class="arrow-link" href="#" data-go="call-scheduler" style="font-size:.88rem">Open Call Scheduler</a></div><div class="sheet-b">${queueList()}</div></section>
      </div>`;
    },

    patients: () => {
      const list = state.patients.filter(p => !state.q.trim() || fuzzy(p.n, state.q));
      return `
      <div class="view-head"><div><h3 id="vh">Patients</h3><p>RPM · CCM · PCM, synced with athenahealth.</p></div><button class="btn btn--primary" data-open="newpatient">+ New Patient</button></div>
      <label class="libsearch" style="max-width:480px;background:#fff"><span data-icon="search"></span><span class="vh">Search patients</span><input id="pq" type="search" placeholder="Search patients" value="${esc(state.q)}"></label>
      <div id="plist">${patientsTable(list)}</div>`;
    },

    billing: () => `
      <div class="view-head"><div><h3 id="vh">Billing &amp; Claims</h3><p>Automated Medicare-Compliant RPM Billing &amp; Claims. Streamline your billing process with an automated process for better revenue management.</p></div>
        <div class="row-actions"><button class="btn btn--ghost" data-act="export">Export billing report</button><button class="btn btn--primary" data-act="save-billing">Save Changes</button></div></div>
      <section class="sheet" aria-labelledby="bh"><div class="sheet-h"><h4 id="bh">&lt;/&gt; Auto Assign CPT Codes</h4><span class="note-s">CPT codes assigned automatically based on services provided.</span></div><div class="sheet-b">
        <div class="tscroll" tabindex="0" role="region" aria-label="Auto assigned CPT codes"><table class="tstack"><thead><tr><th>Patient Name</th><th>Service Provided</th><th>Auto Assigned CPT</th><th>Status</th></tr></thead><tbody>
        ${state.billing.map((b, i) => `<tr><td class="first"><div class="pt-cell"><img src="${IMG}avatars/${b.av}.webp" alt="" width="34" height="34"><div><b>${esc(b.n)}</b><small>${b.pid}</small></div></div></td><td data-label="Service Provided">${b.svc}</td>
          <td data-label="Auto Assigned CPT"><label class="vh" for="cpt${i}">CPT for ${esc(b.n)}</label><select id="cpt${i}" data-cpt="${i}" style="min-height:40px;border:2px solid var(--line);border-radius:8px;padding:.2rem .5rem;font-family:var(--font-data);font-weight:700">${CPTS.map(c => `<option ${c === b.cpt ? 'selected' : ''}>${c}</option>`).join('')}</select></td>
          <td data-label="Status"><span class="chip chip--ok">Assigned</span></td></tr>`).join('')}</tbody></table></div></div></section>
      <section class="sheet" aria-labelledby="rh"><div class="sheet-h"><h4 id="rh">Care plan type</h4><span class="note-s">CMS 2026 national average / patient / month</span></div><div class="sheet-b"><ul class="kv">
        <li><span>RPM Standard <span class="data note-s">99454 + 99457</span></span><b class="data">$99</b></li><li><span>RPM Extended <span class="data note-s">99454 + 99457 + 99458</span></span><b class="data">$140</b></li><li><span>RPM + CCM <span class="data note-s">RPM + 99490</span></span><b class="data">$208</b></li></ul></div></section>`,

    'call-scheduler': () => `
      <div class="view-head"><div><h3 id="vh">Call Scheduler</h3><p>Scheduling: let your patients take charge of their health with effortless appointment scheduling.</p></div><button class="btn btn--primary" data-open="schedule">Schedule a call</button></div>
      <div class="grid-main two">
        <section class="sheet" aria-labelledby="tq"><div class="sheet-h"><h4 id="tq">Today's Care Queue</h4><span class="chip chip--plain">${state.prog}</span></div><div class="sheet-b">${queueList(true)}</div></section>
        <div class="stack-gap">${callCard()}<p class="note-s">Built-In Calling &amp; Texting Shows Your Real Practice Number</p></div>
      </div>`,

    alerts: () => {
      const c = counts();
      return `
      <div class="view-head"><div><h3 id="vh">Alerts</h3><p>Pay Attention to At-Risk and Critical Vital Signs. The built-in alert configuration highlights vitals that require immediate attention due to high or critical risk levels.</p></div></div>
      <div class="seg" role="group" aria-label="Filter readings">${['All', 'New', 'Pending', 'Reviewed'].map(f => `<button aria-pressed="${state.filter === f}" data-filter="${f}">${f === 'All' ? 'All Readings' : f === 'Pending' ? 'Pending Review' : f}<i class="n">${c[f]}</i></button>`).join('')}</div>
      <section class="sheet" aria-labelledby="av2"><div class="sheet-h"><h4 id="av2">New Vital Signs</h4></div>${state.prog !== 'RPM' ? `<div class="sheet-b">${rpmOnly('Vital sign alerts')}</div>` : `<div class="sheet-b stack-gap">
        <div class="bulkbar"><b role="status">${state.sel.size} Selected</b><div class="row-actions"><button class="btn btn--primary btn--sm" data-act="review-selected" ${state.sel.size ? '' : 'disabled'}>Mark as Reviewed</button></div></div>
        ${readingsTable({ filter: state.filter })}</div>`}</section>`;
    },

    communications: () => `
      <div class="view-head"><div><h3 id="vh">Communications</h3><p>Seamless Communication for Real-Time Proactive Care. Real-time, two-way chat with your patients.</p></div></div>
      <div class="grid-main two">
        <section class="sheet" aria-labelledby="ch"><div class="sheet-h"><h4 id="ch">Alex Smith</h4>
          <div class="seg" role="group" aria-label="Channel">${['Text', 'Email', 'Video/Audio'].map(c => `<button aria-pressed="${state.channel === c}" data-channel="${c}">${c}</button>`).join('')}</div></div>
          <div class="sheet-b"><div class="chat" id="thread" role="log" aria-live="polite" aria-label="Conversation with Alex Smith">${state.msgs.map(m => `<div class="bubble ${m.o ? 'out' : 'in'}">${esc(m.m)}<small>${m.t}</small></div>`).join('')}</div>
          <form class="composer" id="composer"><label class="vh" for="cmsg">Message via ${state.channel}</label><input id="cmsg" autocomplete="off" placeholder="Write a message"><button class="btn btn--primary">Send</button></form></div></section>
        <section class="sheet" aria-labelledby="rm"><div class="sheet-h"><h4 id="rm">Check-In Reminder</h4></div><div class="sheet-b">${reminderForm()}</div></section>
      </div>`,

    task: () => {
      const q = queueFiltered();
      return `
      <div class="view-head"><div><h3 id="vh">Task</h3><p>Today's Care Queue for ${state.prog}.</p></div></div>
      <section class="sheet" aria-labelledby="th"><div class="sheet-h"><h4 id="th">Today's Care Queue</h4><span class="chip chip--plain">${q.filter(x => !state.done[x.id]).length} open</span></div><div class="sheet-b">
      ${q.length ? `<ul class="checks">${q.map(x => `<li><label><input class="chk" type="checkbox" data-task="${x.id}" ${state.done[x.id] ? 'checked' : ''}><span><b>${esc(x.n)}</b><small>${esc(x.k)}</small></span></label><time class="data">${x.t}</time></li>`).join('')}</ul>` : `<div class="empty"><h4>No ${state.prog} tasks in today's care queue</h4><p>Switch program above, or add a visit in Call Scheduler.</p></div>`}</div></section>`;
    },

    devices: () => {
      const list = devMatches(state.devq);
      return `
      <div class="view-head"><div><h3 id="vh">Devices</h3><p>Supports 15+ Cellular &amp; Bluetooth Devices. Assign RPM devices right after enrollment and start tracking vitals.</p></div></div>
      <section class="sheet" aria-labelledby="dl"><div class="sheet-h"><h4 id="dl">Device Library</h4><span class="chip">MEDARCH</span></div><div class="sheet-b stack-gap">
        <label class="libsearch"><span data-icon="search"></span><span class="vh">Search devices</span><input id="dq" type="search" placeholder="Search devices, brands or categories..." autocomplete="off" value="${esc(state.devq)}"></label><p class="vh" id="dev-count" role="status">${list.length} devices shown</p>
        <div class="seg"><span class="on">All Devices</span></div>
        <div id="devgrid">${deviceGrid(list)}</div></div></section>
      <div class="grid-main work">${connectedDevices()}
        <section class="sheet" aria-labelledby="br"><div class="sheet-h"><h4 id="br">Brands</h4></div><div class="sheet-b"><ul class="badges-row">${['omron', 'withings', 'dexcom', 'tenovi', 'smart-meter', 'transtek', 'ad'].map(b => `<li><img src="assets/rpm-theme-2/images/devices/logos/${b}.png" alt="${b.replace('-', ' ')}" loading="lazy"></li>`).join('')}</ul></div></section></div>`;
    },

    education: () => `
      <div class="view-head"><div><h3 id="vh">Education</h3><p>Personalized Educational Materials On-the-Go. Curate condition-specific education materials for patients to create awareness about their condition to increase patient engagement.</p></div></div>
      <section class="sheet"><div class="sheet-b"><div class="empty"><h4>No educational materials yet</h4><p>Materials you curate for a patient will be listed here and can be sent from Communications.</p><a class="btn btn--primary" href="#" data-go="communications">Go to Communications</a></div></div></section>`,

    settings: () => `
      <div class="view-head"><div><h3 id="vh">Settings</h3><p>PrimeCare Physicians</p></div></div>
      <div class="grid-main work">
        <section class="sheet" aria-labelledby="gs"><div class="sheet-h"><h4 id="gs">Group Setup</h4><span class="chip chip--ok">100%</span></div><div class="sheet-b"><ul class="kv">${['Locations & Providers', 'Care Plans', 'Devices'].map(x => `<li><span>${x}</span><span class="chip chip--ok">Done</span></li>`).join('')}</ul></div></section>
        <section class="sheet" aria-labelledby="ei"><div class="sheet-h"><h4 id="ei">EHR integration</h4></div><div class="sheet-b"><ul class="kv"><li><span>athenahealth · Two-Way Sync</span><span class="chip chip--ok">Connected</span></li><li><span>Patients imported</span><b class="data">1,245</b></li></ul></div></section>
      </div>
      <section class="sheet" aria-labelledby="cm"><div class="sheet-h"><h4 id="cm">Compliance</h4></div><div class="sheet-b"><ul class="badges-row"><li><img src="${IMG}hippa-complaince-hero.svg" alt="HIPAA Compliant"></li><li><img src="${IMG}SOC2-complaince-hero.webp" alt="SOC 2 Type II"></li><li><img src="${IMG}iso-9001-27001-hero.svg" alt="ISO 9001 and ISO 27001"></li></ul></div></section>`
  };

  function patientsTable(list) {
    if (!list.length) return `<section class="sheet"><div class="sheet-b"><div class="empty"><h4>No patients match “${esc(state.q)}”</h4><p>Check the spelling, or add the patient with + New Patient.</p></div></div></section>`;
    return `<div class="tscroll" tabindex="0" role="region" aria-label="Patients"><table class="tstack"><thead><tr><th>Patient</th><th>Program</th><th>Latest reading</th></tr></thead><tbody>
      ${list.map(p => `<tr><td class="first"><div class="pt-cell"><span class="av">${initials(p.n)}</span><b>${esc(p.n)}</b></div></td><td data-label="Program">${p.prog ? p.prog.split(', ').map(x => `<span class="chip">${x}</span>`).join(' ') : '—'}</td><td data-label="Latest reading">${p.last || '—'}</td></tr>`).join('')}</tbody></table></div>`;
  }
  function deviceGrid(list) {
    if (!list.length) return `<div class="empty"><h4>No devices match “${esc(state.devq)}”</h4><p>Try a category such as Blood Pressure Monitor or Weight Scale.</p></div>`;
    return `<ul class="libgrid">${list.map(d => `<li class="libitem">${d[1] ? `<img src="${IMG}devices/${d[1]}.webp" alt="" width="52" height="52">` : `<span class="ph">${icon('devices')}</span>`}${d[0]}</li>`).join('')}</ul>`;
  }
  function reminderText() { return `It's time to check your ${state.remType.toLowerCase()} today. Regular monitoring helps you stay on track with your health goals.`; }
  function previewBody() {
    const t = reminderText();
    if (state.remPrev === 'Email') return `<img class="brand" src="assets/images/brand/medarch-logo-green.svg" alt="Medarch" width="175" height="40"><b>Hi Alex,</b><span>${esc(t)}</span><span class="btn btn--primary btn--sm cta">Log Your Reading</span><span>Stay healthy,<br>The eCare MD Team</span>`;
    if (state.remPrev === 'Text') return `<span>Hi Alex, ${esc(t)}</span>`;
    return `<b>Medarch</b><span>${esc(t)}</span>`;
  }
  function reminderForm() {
    return `<div class="rem"><div>
      <div class="field"><label for="rtype">Reminder Type</label><select id="rtype">${['Blood Pressure', 'Blood Glucose', 'Body Temperature', 'Heart Rate'].map(x => `<option ${x === state.remType ? 'selected' : ''}>${x}</option>`).join('')}</select></div>
      <div class="field"><span class="lab" id="via-l">Send Via</span><div class="seg" role="group" aria-labelledby="via-l">${['Email', 'Text Message', 'Push Notification'].map(v => `<button type="button" aria-pressed="${state.remVia === v}" data-via="${v}">${v}</button>`).join('')}</div></div>
      <div class="field"><label for="rfreq">Reminder Frequency</label><select id="rfreq"><option>Daily</option></select></div>
      <div class="field"><label for="rtime">Reminder Time</label><input id="rtime" type="text" value="09:00 AM" inputmode="text"></div>
    </div><div>
      <div class="label-s" style="margin-bottom:.4rem">Message Preview</div>
      <div class="preview"><div class="tabs" role="group" aria-label="Preview format">${['Email', 'Text', 'Push'].map(p => `<button type="button" aria-pressed="${state.remPrev === p}" data-prev="${p}" style="border:0;background:none;flex:1;min-height:44px;font-weight:800;color:${state.remPrev === p ? 'var(--teal)' : 'var(--ink-3)'};box-shadow:${state.remPrev === p ? 'inset 0 -2px var(--teal)' : 'none'}">${p}</button>`).join('')}</div>
      <div class="body" id="prev-body">${previewBody()}</div></div>
      <button class="btn btn--primary" style="margin-top:1rem" data-act="save-reminder">Save Reminder</button><p class="statusline" id="rem-status" role="status"></p>
    </div></div>`;
  }

  /* ---------------- Router ---------------- */
  const ROUTES = [
    ['dashboard', 'Dashboard', 'dashboard'], ['patients', 'Patients', 'patients'], ['billing', 'Billing & Claims', 'billing'],
    ['call-scheduler', 'Call Scheduler', 'scheduler'], ['alerts', 'Alerts', 'alerts'], ['communications', 'Communications', 'comms'],
    ['task', 'Task', 'tasks'], ['devices', 'Devices', 'devices'], ['education', 'Education', 'education'], ['settings', 'Settings', 'settings']
  ];
  let current = 'dashboard', first = true;

  function renderNav() {
    $('#nav').innerHTML = ROUTES.map(([k, l, ic]) => `<a href="#" data-nav="${k}">${icon(ic)}<span>${l}</span>${k === 'alerts' ? `<span class="count" aria-label="${counts().All} readings">${counts().All}</span>` : ''}</a>`).join('');
  }
  function paint(focusSel) {
    const v = $('#view'), r = ROUTES.find(x => x[0] === current);
    if (!r) {
      v.innerHTML = `<div class="state"><h3 id="vh">Page not found</h3><p>That page doesn't exist in the dashboard. Choose a page from the menu or go back to the dashboard.</p><a class="btn btn--primary" href="#" data-go="dashboard">Go to Dashboard</a></div>`;
    } else {
      try { v.innerHTML = VIEWS[current](); }
      catch (e) { console.error(e); v.innerHTML = `<div class="state" role="alert"><h3 id="vh">Something went wrong</h3><p>This page couldn't load. Try again, or go back to the dashboard.</p><button class="btn btn--primary" data-act="retry">Try again</button></div>`; }
    }
    $$('[data-nav]').forEach(a => a.dataset.nav === current ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    $$('#view [data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon) + el.innerHTML; el.removeAttribute('data-icon'); });
    const cnt = $('.side .count'); if (cnt) { cnt.textContent = counts().All; }
    if (focusSel) { const t = $(focusSel); if (t) t.focus(); }
  }
  const frame = $('#appf');
  /* In-page navigation: the address bar never changes. */
  function go(key, opts) {
    current = key;
    closeSide();
    paint();
    const v = $('#view'); v.scrollTop = 0; v.classList.remove('enter'); void v.offsetWidth; v.classList.add('enter');
    const h = $('#vh'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
    const r = frame.getBoundingClientRect(), hh = document.querySelector('.site-head').offsetHeight;
    if (r.top < hh || r.bottom > innerHeight + 1) $('#dashboard').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }
  const wide = () => innerWidth >= 960;

  /* ---------------- Sidebar drawer ---------------- */
  const side = $('#side'), scrim = $('#scrim'), openBtn = $('#side-open');
  function openSide() { side.classList.add('open'); scrim.classList.add('on'); openBtn.setAttribute('aria-expanded', 'true'); (side.querySelector('[aria-current=page]') || side.querySelector('a')).focus(); }
  function closeSide() { side.classList.remove('open'); scrim.classList.remove('on'); openBtn.setAttribute('aria-expanded', 'false'); }
  openBtn.addEventListener('click', openSide);
  $('#side-close').addEventListener('click', () => { closeSide(); openBtn.focus(); });
  scrim.addEventListener('click', () => { closeSide(); openBtn.focus(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && side.classList.contains('open')) { closeSide(); openBtn.focus(); }
    if (e.key === 'Tab' && side.classList.contains('open') && !wide()) {
      const f = $$('a,button', side).filter(x => x.offsetParent); const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });
  window.addEventListener('resize', () => { if (wide()) closeSide(); });
  /* Dashboard links: switch the view in place */
  frame.addEventListener('click', e => {
    const l = e.target.closest('[data-nav],[data-go]'); if (!l) return;
    e.preventDefault(); go(l.dataset.nav || l.dataset.go);
  });

  /* ---------------- Actions ---------------- */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-act],[data-filter],[data-channel],[data-via],[data-prev],[data-prog]');
    if (!b) return;
    const d = b.dataset;
    if (d.prog) { state.prog = d.prog; $$('[data-prog]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); paint(); return; }
    if (d.filter) { state.filter = d.filter; paint(`[data-filter="${d.filter}"]`); return; }
    if (d.channel) { state.channel = d.channel; paint(`[data-channel="${d.channel}"]`); return; }
    if (d.via) { state.remVia = d.via; paint(`[data-via="${d.via}"]`); return; }
    if (d.prev) { state.remPrev = d.prev; paint(`[data-prev="${d.prev}"]`); return; }
    switch (d.act) {
      case 'review': { const r = state.readings.find(x => x.id === d.id); r.s = 'Reviewed'; state.sel.delete(r.id); toast(`${r.n} marked as reviewed`); paint('#vh'); break; }
      case 'review-selected': { state.readings.forEach(r => { if (state.sel.has(r.id)) r.s = 'Reviewed'; }); toast(`${state.sel.size} marked as reviewed`); state.sel.clear(); paint('#vh'); break; }
      case 'detail': {
        const r = state.readings.find(x => x.id === d.id);
        $('#dt-body').innerHTML = `<dl style="display:grid;gap:.7rem;margin:1rem 0 0">${[['Patient Name', r.n], ['Patient ID', r.pid], ['Vital Sign', r.sign], ['Value', r.v], ['Recorded At', r.at], ['Status', r.s]].map(([k, v]) => `<div style="display:flex;justify-content:space-between;gap:1rem;border-top:1px solid var(--line-2);padding-top:.6rem"><dt class="label-s">${k}</dt><dd style="margin:0;font-weight:800">${esc(v)}</dd></div>`).join('')}</dl>`;
        $('#dlg-detail').showModal(); break;
      }
      case 'start-call': { const q = state.queue.find(x => x.id === d.id); state.call = { name: q.n, timer: null, muted: false, ended: false }; paint('#callcard .cbtn'); break; }
      case 'mute': state.call.muted = !state.call.muted; paint('[data-act=mute]'); break;
      case 'end-call': state.call.ended = true; toast('Call ended'); paint('#vh'); break;
      case 'sms': toast(`Text to ${state.call.name} opens in Communications`); break;
      case 'sign': state.signed = true; toast('Visit note signed'); paint('#vh'); break;
      case 'retry': paint('#vh'); break;
      case 'save-billing': toast('Changes saved'); break;
      case 'save-reminder': state.remSaved = true; $('#rem-status').textContent = `Reminder saved: ${state.remType}, ${state.remVia}, Daily, ${$('#rtime').value}.`; break;
      case 'export': {
        const rows = [['Patient Name', 'Patient ID', 'Service Provided', 'Auto Assigned CPT', 'Status'], ...state.billing.map(b => [b.n, b.pid, b.svc, b.cpt, 'Assigned'])];
        const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
        const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'medarch-billing-report.csv'; a.click(); URL.revokeObjectURL(a.href);
        toast('Billing report exported'); break;
      }
    }
  });
  document.addEventListener('change', e => {
    const t = e.target;
    if (t.dataset.sel) { t.checked ? state.sel.add(t.dataset.sel) : state.sel.delete(t.dataset.sel); paint(`[data-sel="${t.dataset.sel}"]`); }
    if (t.dataset.task) { state.done[t.dataset.task] = t.checked; paint(`[data-task="${t.dataset.task}"]`); }
    if (t.dataset.cpt) { state.billing[+t.dataset.cpt].cpt = t.value; }
    if (t.id === 'rtype') { state.remType = t.value; paint('#rtype'); }
  });
  ['input', 'search', 'keyup'].forEach(ev => document.addEventListener(ev, e => {
    if (e.target.id === 'pq') { state.q = e.target.value; $('#plist').innerHTML = patientsTable(state.patients.filter(p => !state.q.trim() || fuzzy(p.n, state.q))); }
    if (e.target.id === 'dq') { state.devq = e.target.value; const l = devMatches(state.devq); $('#devgrid').innerHTML = deviceGrid(l); $('#dev-count').textContent = l.length + (l.length === 1 ? ' device shown' : ' devices shown'); }
  }));
  document.addEventListener('submit', e => {
    const f = e.target;
    if (f.id === 'composer') {
      e.preventDefault(); const i = $('#cmsg'); const v = i.value.trim(); if (!v) { i.focus(); return; }
      state.msgs.push({ o: 1, m: v, t: state.channel }); $('#thread').insertAdjacentHTML('beforeend', `<div class="bubble out">${esc(v)}<small>${state.channel}</small></div>`); i.value = ''; $('#thread').scrollTop = 1e6;
    }
    if (f.id === 'sched-form') {
      e.preventDefault();
      if (!validate(f)) return;
      const k = $('#sc-k').value, prog = k.split(' ')[0];
      state.queue.push({ id: 'q' + Date.now(), t: $('#sc-t2').value, n: $('#sc-p').value, k, p: prog });
      state.queue.sort((a, b) => a.t.localeCompare(b.t));
      state.prog = prog; $$('[data-prog]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.prog === prog)));
      $('#dlg-schedule').close(); f.reset(); toast('Added to care queue'); paint('#vh');
    }
    if (f.id === 'np-form') {
      e.preventDefault();
      if (!validate(f)) return;
      state.patients.push({ n: $('#np-name').value.trim(), prog: '', last: '' });
      $('#dlg-newpatient').close(); f.reset(); toast('Patient added'); if (current === 'patients') paint('#vh');
    }
  });
  openBtnDlg();
  function openBtnDlg() {
    document.addEventListener('click', e => {
      if (e.target.closest('[data-open="schedule"]')) $('#sc-p').innerHTML = state.patients.map(p => `<option>${esc(p.n)}</option>`).join('');
    }, true);
    $('#np-file').addEventListener('change', e => {
      const f = e.target.files[0]; $('#np-file-status').textContent = f ? `Selected: ${f.name}. Prototype: the file is not uploaded.` : '';
    });
    /* new patient dialog tabs */
    const tabs = $$('#dlg-newpatient [role=tab]');
    const show = (i, focus) => tabs.forEach((t, j) => { t.setAttribute('aria-selected', String(i === j)); t.tabIndex = i === j ? 0 : -1; $('#npp-' + j).hidden = i !== j; if (i === j && focus) t.focus(); });
    tabs.forEach((t, i) => { t.addEventListener('click', () => show(i)); t.addEventListener('keydown', e => { const n = tabs.length; if (e.key === 'ArrowRight') { e.preventDefault(); show((i + 1) % n, true); } if (e.key === 'ArrowLeft') { e.preventDefault(); show((i - 1 + n) % n, true); } }); });
  }

  renderNav();
  paint();
})();
