/* Website interactions: menu, journey tabs, calculator, video. */
(function () {
  /* Mobile menu */
  const mb = document.getElementById('menu-btn'), mn = document.getElementById('m-nav');
  const setMenu = o => { mn.classList.toggle('open', o); mb.setAttribute('aria-expanded', String(o)); };
  mb.addEventListener('click', () => setMenu(!mn.classList.contains('open')));
  mn.addEventListener('click', e => { if (e.target.closest('a,button')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && mn.classList.contains('open')) { setMenu(false); mb.focus(); } });

  /* Journey tabs (roving tabindex, arrow keys, Home/End) */
  const tabs = [...document.querySelectorAll('.jt')];
  const show = (i, focus) => {
    tabs.forEach((t, j) => {
      t.setAttribute('aria-selected', String(i === j));
      t.tabIndex = i === j ? 0 : -1;
      document.getElementById('panel-' + j).hidden = i !== j;
    });
    if (focus) tabs[i].focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(i));
    t.addEventListener('keydown', e => {
      const n = tabs.length; let k = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') k = (i + 1) % n;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') k = (i - 1 + n) % n;
      else if (e.key === 'Home') k = 0; else if (e.key === 'End') k = n - 1;
      if (k !== null) { e.preventDefault(); show(k, true); }
    });
  });

  /* Revenue calculator – same maths as the live example: 500 × 45% = 225; 225 × $208 × 12 = $561,600 */
  const el = document.getElementById('elig'), rt = document.getElementById('rate');
  const ann = document.getElementById('ann');
  const calc = () => {
    const e = +el.value, r = +rt.value, n = Math.round(e * r / 100);
    document.getElementById('elig-o').textContent = e.toLocaleString('en-US');
    document.getElementById('rate-o').textContent = r + '%';
    document.getElementById('enr').textContent = n.toLocaleString('en-US');
    ann.textContent = '$' + (n * 208 * 12).toLocaleString('en-US');
  };
  el.addEventListener('input', calc); rt.addEventListener('input', calc); calc();
  document.getElementById('report-form').addEventListener('lead-ok', () => {
    ann.classList.remove('locked'); ann.removeAttribute('aria-hidden');
    document.getElementById('ann-sr').hidden = true;
    document.getElementById('ann-hint').textContent = 'Your estimate is revealed. We will follow up with custom pricing.';
    setTimeout(() => { const d = document.getElementById('dlg-report'); if (d.open) d.close(); }, 900);
  });

  /* Video testimonial: poster first, loads on demand, plays with sound */
  const play = document.getElementById('play'), v = document.getElementById('shay'), box = document.getElementById('vid');
  play.addEventListener('click', () => {
    box.classList.add('playing');
    box.querySelector('.poster').hidden = true;
    v.hidden = false; v.controls = true; v.play(); v.focus();
  });
})();

/* One page, one URL: in-page links scroll to their section without touching the address bar. */
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || e.defaultPrevented) return;
  e.preventDefault();
  const id = a.getAttribute('href').slice(1);
  const t = id && document.getElementById(id);
  if (!t) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  t.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
  const f = t.querySelector('h1,h2') || t;
  if (!f.hasAttribute('tabindex')) f.setAttribute('tabindex', '-1');
  f.focus({ preventScroll: true });
});

/* EHR Integrations: one-time staggered reveal as the section scrolls in (skipped for reduced motion). */
(function () {
  const ehr = document.getElementById('ehr');
  document.querySelectorAll('#ehr .ehr-all li').forEach((li, i) => li.style.setProperty('--i', i % 12));
  if (!ehr || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const groups = [...ehr.querySelectorAll('.sec-head, .chip-row, .ehr-feature, .hub')];
  groups.forEach(g => { g.classList.add('rv'); [...g.children].forEach((c, i) => c.style.setProperty('--i', i)); });
  document.documentElement.classList.add('rv-on');
  /* reveal a group once it is on screen (scroll check, so it also works for jumps, anchors and print) */
  let pending = groups.slice(), tick = false;
  const check = () => {
    tick = false;
    pending = pending.filter(g => { const r = g.getBoundingClientRect(); if (r.top < innerHeight * 0.92 && r.bottom > 0) { g.classList.add('in'); return false; } return true; });
    if (!pending.length) { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); }
  };
  const onScroll = () => { if (!tick) { tick = true; requestAnimationFrame(check); } };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll);
  check();
})();

/* EHR hub diagram: dotted connectors run from each row of EHR logos into the care platform and out to the clearinghouses. */
(function () {
  const hub = document.getElementById('hub'); if (!hub) return;
  const svg = hub.querySelector('.hub-lines'), core = document.getElementById('hub-core');
  const NS = 'http://www.w3.org/2000/svg';
  const box = el => { let x = 0, y = 0, e = el; while (e && e !== hub) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } return { x, y, w: el.offsetWidth, h: el.offsetHeight }; };
  const path = (d, cls) => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('class', cls); svg.appendChild(p); };
  const dot = (x, y) => { const c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', 3.5); c.setAttribute('class', 'jn'); svg.appendChild(c); };
  function rows(list, side) {
    const out = new Map();
    [...list.children].forEach(li => { const b = box(li), k = b.y; if (!out.has(k)) out.set(k, []); out.get(k).push(b); });
    return [...out.values()].map(r => side === 'l' ? r[r.length - 1] : r[0]);
  }
  function draw() {
    svg.innerHTML = '';
    if (!matchMedia('(min-width:900px)').matches) { svg.removeAttribute('viewBox'); return; }
    const W = hub.offsetWidth, H = hub.offsetHeight;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('width', W); svg.setAttribute('height', H);
    const c = box(core), cy = c.y + c.h / 2;
    const L = rows(hub.querySelector('.hub-l'), 'l'), R = rows(hub.querySelector('.hub-r'), 'r');
    const lbus = Math.max(...L.map(b => b.x + b.w)) + 26, rbus = Math.min(...R.map(b => b.x)) - 26;
    L.forEach(b => { const y = b.y + b.h / 2; path('M' + (b.x + b.w) + ' ' + y + 'H' + lbus, 'ln flow-in'); path('M' + lbus + ' ' + y + 'L' + c.x + ' ' + cy, 'ln flow-in'); dot(lbus, y); });
    path('M' + lbus + ' ' + (L[0].y + L[0].h / 2) + 'V' + (L[L.length - 1].y + L[L.length - 1].h / 2), 'ln bus');
    R.forEach(b => { const y = b.y + b.h / 2; path('M' + (c.x + c.w) + ' ' + cy + 'L' + rbus + ' ' + y, 'ln flow-out'); path('M' + rbus + ' ' + y + 'H' + b.x, 'ln flow-out'); dot(rbus, y); });
    path('M' + rbus + ' ' + (R[0].y + R[0].h / 2) + 'V' + (R[R.length - 1].y + R[R.length - 1].h / 2), 'ln bus');
  }
  let t; const again = () => { cancelAnimationFrame(t); t = requestAnimationFrame(draw); };
  if ('ResizeObserver' in window) new ResizeObserver(again).observe(hub); else addEventListener('resize', again);
  addEventListener('load', again); if (document.fonts && document.fonts.ready) document.fonts.ready.then(again);
  again();
})();
