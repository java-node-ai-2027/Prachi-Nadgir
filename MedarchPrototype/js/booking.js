/* Trial + demo dialogs: a short loading state, then the form / scheduler.
   Prototype only: nothing is sent anywhere. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const LOAD_MS = 900;

  /* ---------- loading state shared by both dialogs ---------- */
  function loadThen(dlg, ready) {
    const box = $('[data-load]', dlg), body = $('[data-ready]', dlg);
    box.hidden = false; body.hidden = true;
    clearTimeout(dlg._t);
    dlg._t = setTimeout(() => { box.hidden = true; body.hidden = false; ready(); }, LOAD_MS);
  }
  document.addEventListener('close', e => { if (e.target.matches && e.target.matches('#dlg-trial,#dlg-demo') && !e.target.open) clearTimeout(e.target._t); }, true);

  /* ---------- trial ---------- */
  const trial = $('#dlg-trial');
  document.addEventListener('click', e => {
    if (!e.target.closest('[data-open="trial"]')) return;
    const f = $('form', trial); f.reset(); f.hidden = false;
    $('.toast', f).hidden = true;
    f.querySelectorAll('[aria-invalid]').forEach(i => i.removeAttribute('aria-invalid'));
    f.querySelectorAll('.err').forEach(x => x.textContent = '');
    loadThen(trial, () => $('#t-n').focus());
  });

  /* ---------- demo scheduler ---------- */
  const demo = $('#dlg-demo'), root = $('#sched');
  const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const ahead = 90; // days that can be booked
  const st = {};
  const midnight = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const same = (a, b) => a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  const longDate = d => `${DAYS[(d.getDay() + 6) % 7]}, ${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
  const isAvail = d => d >= st.today && d <= st.last;

  function tzList() {
    let z = [];
    try { z = Intl.supportedValuesOf('timeZone'); } catch (e) { }
    if (!z.length) z = ['America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles', 'Europe/London', 'Asia/Kolkata', 'UTC'];
    if (!z.includes(st.tz)) z.unshift(st.tz);
    return z;
  }
  function tzLabel(z) {
    try {
      const name = new Intl.DateTimeFormat('en', { timeZone: z, timeZoneName: 'long' }).formatToParts(new Date()).find(p => p.type === 'timeZoneName').value;
      const t = new Intl.DateTimeFormat('en', { timeZone: z, hour: 'numeric', minute: '2-digit', hour12: true }).format(new Date()).replace(/\s?([AP]M)/, (m, x) => ' ' + x.toLowerCase());
      return `${name} (${t})`;
    } catch (e) { return z; }
  }
  function slotsFor(d) {
    const out = [], now = new Date();
    for (let m = 9 * 60; m <= 16 * 60 + 30; m += 30) {
      if (same(d, st.today) && st.tz === st.localTz) { const t = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, m); if (t <= now) continue; }
      const h = Math.floor(m / 60), mm = String(m % 60).padStart(2, '0');
      out.push(`${((h + 11) % 12) + 1}:${mm} ${h < 12 ? 'am' : 'pm'}`);
    }
    return out;
  }

  const ic = n => (window.icon ? window.icon(n) : '');
  function top() {
    return `<div class="sch-top"><img src="assets/images/brand/medarch-favicon.svg" alt="" width="68" height="68">
      <p class="sch-org">Medarch Inc.</p><h3 id="sch-h" tabindex="-1">RPM Demo - eCareMD</h3>
      <div class="sch-meta"><span>${ic('clock')}30 min</span><span>${ic('video')}Web conferencing details provided upon confirmation.</span></div></div>`;
  }
  function desc() {
    return `<div class="sch-desc"><p>We will cover following topics in 30 minutes<br>RPM Demo event.</p><ul><li>RPM System Overview</li><li>Live Demonstrations</li><li>Data Security and Privacy</li><li>Q&amp;A Session</li></ul></div>`;
  }

  function calendar() {
    const y = st.view.getFullYear(), m = st.view.getMonth();
    const first = new Date(y, m, 1), lead = (first.getDay() + 6) % 7, n = new Date(y, m + 1, 0).getDate();
    let cells = DAYS.map(d => `<span class="cal-dow"><abbr title="${d}">${d.slice(0, 3)}</abbr></span>`).join('') + '<span></span>'.repeat(lead);
    let tabbable = null;
    for (let i = 1; i <= n; i++) {
      const d = new Date(y, m, i), a = isAvail(d);
      if (a && !tabbable && (!st.sel || st.sel.getMonth() !== m)) tabbable = i;
      if (a && st.sel && same(d, st.sel)) tabbable = i;
    }
    for (let i = 1; i <= n; i++) {
      const d = new Date(y, m, i), a = isAvail(d), on = same(d, st.sel);
      cells += a
        ? `<button type="button" class="cal-day avail${same(d, st.today) ? ' today' : ''}" data-day="${i}" aria-pressed="${on}" aria-label="${longDate(d)}${same(d, st.today) ? ', today' : ''}" tabindex="${i === tabbable ? 0 : -1}">${i}</button>`
        : `<span class="cal-day${same(d, st.today) ? ' today' : ''}" aria-hidden="true">${i}</span>`;
    }
    const prevOff = new Date(y, m, 1) <= new Date(st.today.getFullYear(), st.today.getMonth(), 1);
    const nextOff = new Date(y, m + 1, 1) > st.last;
    return `<div class="cal-head"><button type="button" class="cal-nav" data-cal="-1" aria-label="Previous month" ${prevOff ? 'disabled' : ''}>${ic('chev-l')}</button>
      <b id="cal-m" aria-live="polite">${MONTHS[m]} ${y}</b>
      <button type="button" class="cal-nav" data-cal="1" aria-label="Next month" ${nextOff ? 'disabled' : ''}>${ic('chev-r')}</button></div>
      <div class="cal-grid" role="group" aria-labelledby="cal-m">${cells}</div>
      <div class="tz"><label for="tz">Time zone</label><div class="tz-sel">${ic('globe')}<select id="tz">${tzList().map(z => `<option value="${esc(z)}" ${z === st.tz ? 'selected' : ''}>${esc(tzLabel(z))}</option>`).join('')}</select></div></div>`;
  }
  function slots() {
    if (!st.sel) return '';
    const s = slotsFor(st.sel);
    return `<div class="slots"><h5 id="sl-h">${longDate(st.sel)}</h5>
      ${s.length ? `<div class="slot-list" role="group" aria-labelledby="sl-h">${s.map(t => `<div class="slot-row${st.time === t ? ' sel' : ''}"><button type="button" class="slot" data-slot="${t}" aria-pressed="${st.time === t}">${t}</button>${st.time === t ? `<button type="button" class="slot next" data-next>Next</button>` : ''}</div>`).join('')}</div>`
        : `<p class="note-s">No times left on this day. Pick another date.</p>`}</div>`;
  }

  function render(focus) {
    const body = st.step === 'pick'
      ? `<div class="sch-pick"><h4>Select a Date &amp; Time</h4><div class="pick${st.sel ? ' has-day' : ''}"><div class="cal">${calendar()}</div>${slots()}</div></div>`
      : st.step === 'details'
        ? `<div class="sch-pick"><button type="button" class="back" data-back>${ic('chev-l')}Back</button>
          <h4 id="sch-s" tabindex="-1">Enter Details</h4>
          <p class="sch-sum"><b>${st.time}</b>, ${longDate(st.sel)}<br><span>${esc(tzLabel(st.tz))}</span></p>
          <form id="sch-form" novalidate>
            <div class="field"><label for="s-n">Name<span class="req" aria-hidden="true">*</span></label><input id="s-n" required autocomplete="name"><span class="err" role="alert"></span></div>
            <div class="field"><label for="s-e">Email<span class="req" aria-hidden="true">*</span></label><input id="s-e" type="email" required autocomplete="email"><span class="err" role="alert"></span></div>
            <div class="field"><label for="s-m">Please share anything that will help prepare for our meeting.</label><textarea id="s-m" rows="3"></textarea></div>
            <button class="btn btn--primary">Schedule Event</button>
          </form></div>`
        : `<div class="sch-pick sch-done"><span class="ok-ic">${ic('check')}</span><h4 id="sch-s" tabindex="-1">You are scheduled</h4>
          <p>A calendar invitation would be sent to <b>${esc(st.email)}</b>.</p>
          <p class="sch-sum"><b>RPM Demo - eCareMD</b><br>${st.time}, ${longDate(st.sel)}<br><span>${esc(tzLabel(st.tz))}</span></p>
          <p class="note-s">Prototype: nothing was sent or booked.</p>
          <button type="button" class="btn btn--ghost" data-close>Close</button></div>`;
    root.innerHTML = `<div class="schcard">${top()}${st.step === 'pick' ? desc() : ''}${body}</div>`;
    const f = focus && (focus === 'day' ? $('.cal-day[tabindex="0"]', root) : focus === 'step' ? $('#sch-s', root) : $(focus, root));
    if (f) f.focus();
  }

  function open() {
    const now = new Date();
    st.today = midnight(now); st.last = addDays(st.today, ahead);
    st.view = new Date(st.today.getFullYear(), st.today.getMonth(), 1);
    st.sel = null; st.time = null; st.step = 'pick';
    try { st.localTz = st.tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch (e) { st.localTz = st.tz = 'UTC'; }
    render('day');
  }
  document.addEventListener('click', e => {
    if (e.target.closest('[data-open="demo"]')) loadThen(demo, open);
  });

  root.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.cal) { st.view = new Date(st.view.getFullYear(), st.view.getMonth() + +t.dataset.cal, 1); render(); const b = $(`[data-cal="${t.dataset.cal}"]`, root); (b && !b.disabled ? b : $('.cal-day[tabindex="0"]', root))?.focus(); }
    else if (t.dataset.day) { st.sel = new Date(st.view.getFullYear(), st.view.getMonth(), +t.dataset.day); st.time = null; render(`[data-day="${t.dataset.day}"]`); }
    else if (t.dataset.slot) { st.time = t.dataset.slot; render(`[data-slot="${t.dataset.slot}"]`); }
    else if (t.hasAttribute('data-next')) { st.step = 'details'; render('step'); }
    else if (t.hasAttribute('data-back')) { st.step = 'pick'; render(`[data-slot="${st.time}"]`); }
  });
  root.addEventListener('change', e => { if (e.target.id === 'tz') { st.tz = e.target.value; st.time = null; render('#tz'); } });
  root.addEventListener('keydown', e => {
    const b = e.target.closest('.cal-day.avail'); if (!b) return;
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key]; if (!step) return;
    e.preventDefault();
    const d = addDays(new Date(st.view.getFullYear(), st.view.getMonth(), +b.dataset.day), step);
    if (!isAvail(d)) return;
    if (d.getMonth() !== st.view.getMonth()) st.view = new Date(d.getFullYear(), d.getMonth(), 1);
    st.sel = d; st.time = null; render(`[data-day="${d.getDate()}"]`);
  });
  root.addEventListener('submit', e => {
    if (e.target.id !== 'sch-form') return;
    e.preventDefault();
    if (!window.validate(e.target)) return;
    st.email = $('#s-e').value.trim(); st.step = 'done'; render('step');
  });
})();
