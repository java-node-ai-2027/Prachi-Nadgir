/* Shared by website + dashboard: icon sprite, dialogs, form validation. */
(function () {
  const S = {
    check: '<circle cx="12" cy="12" r="10"/><path d="m7.5 12.5 3 3 6-6.5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    play: '<path d="M8 5v14l11-7z" fill="currentColor"/>',
    dashboard: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    patients: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/>',
    billing: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    scheduler: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    alerts: '<path d="M6 17V11a6 6 0 0 1 12 0v6l1.5 2h-15zM10 21h4"/>',
    comms: '<path d="M4 5h16v11H9l-5 4z"/>',
    tasks: '<path d="M4 6l2 2 3-3.5M4 14l2 2 3-3.5M12 7h8M12 15h8"/>',
    devices: '<rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M10 7h4M12 17v.01"/>',
    education: '<path d="M2 9l10-5 10 5-10 5zM6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    sms: '<path d="M4 5h16v11H9l-5 4z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    'chev-l': '<path d="m15 6-6 6 6 6"/>',
    'chev-r': '<path d="m9 6 6 6-6 6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'
  };
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true">' +
    Object.entries(S).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join('') + '</svg>';
  document.body.insertAdjacentHTML('afterbegin', svg);
  window.icon = (n, cls = '') => `<svg class="ico ${cls}" aria-hidden="true" focusable="false"><use href="#i-${n}"/></svg>`;
  document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon) + el.innerHTML; });

  /* ---- Dialogs ---- */
  let lastTrigger = null;
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open]');
    if (o) {
      const d = document.getElementById('dlg-' + o.dataset.open);
      if (d) { lastTrigger = o; d.showModal(); }
    }
    const c = e.target.closest('[data-close]');
    if (c) c.closest('dialog').close();
    if (e.target.tagName === 'DIALOG') {
      const r = e.target.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.target.close();
    }
  });
  document.addEventListener('close', e => { if (e.target.tagName === 'DIALOG' && lastTrigger) lastTrigger.focus(); }, true);

  /* ---- Form validation (prototype: nothing is sent) ---- */
  window.validate = form => {
    let ok = true, first = null;
    form.querySelectorAll('input[required],select[required]').forEach(i => {
      const er = i.closest('.field').querySelector('.err');
      let msg = '';
      if (!i.value.trim()) msg = 'This field is required.';
      else if (i.type === 'email' && !i.checkValidity()) msg = 'Enter a work email, like name@practice.com.';
      if (msg) { ok = false; first = first || i; i.setAttribute('aria-invalid', 'true'); if (er) er.textContent = msg; }
      else { i.removeAttribute('aria-invalid'); if (er) er.textContent = ''; }
    });
    if (first) first.focus();
    return ok;
  };
  document.addEventListener('submit', e => {
    const f = e.target.closest('form[data-lead]');
    if (!f) return;
    e.preventDefault();
    if (!validate(f)) return;
    f.querySelector('.toast').hidden = false;
    f.dispatchEvent(new CustomEvent('lead-ok', { bubbles: true }));
  });
})();
