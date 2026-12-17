/* Teenlancers — UI kit: custom dropdowns, phone field with country codes, motion */
(function () {
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const VISIBLE_ROWS = 4;

  /* ---------------- Countries ---------------- */
  const COUNTRIES = [
    ['eg', 'مصر', '+20', '10 1234 5678'],
    ['sa', 'السعودية', '+966', '50 123 4567'],
    ['ae', 'الإمارات', '+971', '50 123 4567'],
    ['kw', 'الكويت', '+965', '500 12345'],
    ['qa', 'قطر', '+974', '3312 3456'],
    ['bh', 'البحرين', '+973', '3600 1234'],
    ['om', 'عُمان', '+968', '9212 3456'],
    ['jo', 'الأردن', '+962', '7 9012 3456'],
    ['lb', 'لبنان', '+961', '71 123 456'],
    ['iq', 'العراق', '+964', '791 234 5678'],
    ['ps', 'فلسطين', '+970', '599 123 456'],
    ['sy', 'سوريا', '+963', '944 567 890'],
    ['ye', 'اليمن', '+967', '712 345 678'],
    ['sd', 'السودان', '+249', '91 123 1234'],
    ['ly', 'ليبيا', '+218', '91 2345678'],
    ['tn', 'تونس', '+216', '20 123 456'],
    ['dz', 'الجزائر', '+213', '551 23 45 67'],
    ['ma', 'المغرب', '+212', '650 123456'],
    ['tr', 'تركيا', '+90', '501 234 5678'],
    ['gb', 'المملكة المتحدة', '+44', '7400 123456'],
    ['us', 'الولايات المتحدة', '+1', '201 555 0123'],
    ['ca', 'كندا', '+1', '506 234 5678'],
    ['de', 'ألمانيا', '+49', '1512 3456789'],
    ['fr', 'فرنسا', '+33', '6 12 34 56 78'],
  ];
  const flag = (c) => `<img class="flag" src="assets/vendor/flags/${c}.svg" alt="" width="22" height="16" loading="lazy">`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const norm = (s) => String(s).toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim();

  /* ---------------- Floating menu (shared) ---------------- */
  let openMenu = null;
  function closeOpen() { if (openMenu) openMenu.close(); }
  document.addEventListener('pointerdown', (e) => {
    if (openMenu && !openMenu.menu.contains(e.target) && !openMenu.anchor.contains(e.target)) closeOpen();
  });
  window.addEventListener('resize', () => openMenu && openMenu.place());
  document.addEventListener('scroll', (e) => {
    if (!openMenu) return;
    if (openMenu.menu.contains(e.target)) return;
    openMenu.place();
  }, true);

  function createMenu({ anchor, items, selected, onPick, search, searchPlaceholder, minWidth, className }) {
    const menu = document.createElement('div');
    menu.className = 'dd-menu ' + (className || '');
    menu.setAttribute('role', 'listbox');
    menu.innerHTML = `${search ? `<div class="dd-search"><i class="ph ph-magnifying-glass"></i><input type="text" placeholder="${esc(searchPlaceholder || 'ابحث...')}" aria-label="بحث"></div>` : ''}<ul class="dd-list"></ul><div class="dd-empty hidden"><i class="ph ph-smiley-sad"></i>لا توجد نتائج</div>`;
    const list = menu.querySelector('.dd-list');
    const sInput = menu.querySelector('.dd-search input');
    const empty = menu.querySelector('.dd-empty');
    let active = -1;

    const render = (q = '') => {
      const nq = norm(q);
      const vis = items.filter((it) => !nq || norm(it.label + ' ' + (it.keywords || '')).includes(nq));
      list.innerHTML = vis.map((it, i) => `
        <li class="dd-opt${it.value === selected ? ' selected' : ''}${it.disabled ? ' disabled' : ''}" role="option" data-value="${esc(it.value)}" aria-selected="${it.value === selected}" style="--i:${i}">
          ${it.lead || (it.icon ? `<span class="dd-ic"><i class="ph ${esc(it.icon)}"></i></span>` : '')}
          <span class="dd-txt"><b>${esc(it.label)}</b>${it.desc ? `<small>${esc(it.desc)}</small>` : ''}</span>
          ${it.trail ? `<span class="dd-trail">${it.trail}</span>` : ''}
          <i class="ph-bold ph-check dd-check"></i>
        </li>`).join('');
      empty.classList.toggle('hidden', vis.length > 0);
      active = Math.max(0, vis.findIndex((it) => it.value === selected));
      highlight(false);
    };
    const opts = () => [...list.querySelectorAll('.dd-opt:not(.disabled)')];
    const highlight = (scroll = true) => {
      opts().forEach((o, i) => o.classList.toggle('active', i === active));
      const a = opts()[active];
      if (a && scroll) a.scrollIntoView({ block: 'nearest' });
    };

    const place = () => {
      const r = anchor.getBoundingClientRect();
      const w = Math.max(r.width, minWidth || 0);
      menu.style.width = w + 'px';
      const mh = menu.offsetHeight;
      const below = innerHeight - r.bottom;
      const up = below < mh + 12 && r.top > below;
      menu.classList.toggle('up', up);
      menu.style.top = (up ? r.top - mh - 8 : r.bottom + 8) + 'px';
      const rtl = getComputedStyle(anchor).direction === 'rtl';
      let left = rtl ? r.right - w : r.left;
      left = Math.min(Math.max(8, left), innerWidth - w - 8);
      menu.style.left = left + 'px';
    };

    const api = {
      menu, anchor, place,
      open() {
        closeOpen();
        render('');
        document.body.appendChild(menu);
        place();
        requestAnimationFrame(() => menu.classList.add('show'));
        anchor.setAttribute('aria-expanded', 'true');
        anchor.classList.add('open');
        openMenu = api;
        const sel = list.querySelector('.selected');
        if (sel) list.scrollTop = sel.offsetTop - list.clientHeight / 2 + sel.offsetHeight / 2;
        if (sInput && matchMedia('(hover:hover)').matches) setTimeout(() => sInput.focus(), 30);
      },
      close() {
        menu.classList.remove('show');
        anchor.setAttribute('aria-expanded', 'false');
        anchor.classList.remove('open');
        const m = menu;
        setTimeout(() => { if (!m.classList.contains('show')) m.remove(); }, reduce ? 0 : 160);
        if (openMenu === api) openMenu = null;
      },
      toggle() { openMenu === api ? api.close() : api.open(); },
      key(e) {
        const o = opts();
        if (e.key === 'ArrowDown') { e.preventDefault(); if (openMenu !== api) return api.open(); active = Math.min(o.length - 1, active + 1); highlight(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); if (openMenu !== api) return api.open(); active = Math.max(0, active - 1); highlight(); }
        else if (e.key === 'Enter' || (e.key === ' ' && e.target !== sInput)) { e.preventDefault(); if (openMenu !== api) return api.open(); o[active] && pick(o[active].dataset.value); }
        else if (e.key === 'Escape') { if (openMenu === api) { e.preventDefault(); api.close(); anchor.focus(); } }
        else if (e.key === 'Tab') { api.close(); }
      },
      setSelected(v) { selected = v; },
    };
    const pick = (v) => { selected = v; onPick(v); api.close(); anchor.focus({ preventScroll: true }); };
    list.addEventListener('click', (e) => { const li = e.target.closest('.dd-opt'); if (li && !li.classList.contains('disabled')) pick(li.dataset.value); });
    list.addEventListener('mousemove', (e) => { const li = e.target.closest('.dd-opt'); if (!li) return; const i = opts().indexOf(li); if (i !== active && i > -1) { active = i; highlight(false); } });
    if (sInput) { sInput.addEventListener('input', () => { render(sInput.value); place(); }); sInput.addEventListener('keydown', (e) => api.key(e)); }
    menu.addEventListener('keydown', (e) => { if (e.target !== sInput) api.key(e); });
    return api;
  }

  /* ---------------- Custom select ---------------- */
  function enhanceSelect(sel) {
    if (sel.dataset.enhanced || sel.hasAttribute('data-native')) return;
    sel.dataset.enhanced = '1';
    const wrap = document.createElement('div');
    wrap.className = 'dd';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'dd-trigger';
    btn.setAttribute('aria-haspopup', 'listbox');
    btn.setAttribute('aria-expanded', 'false');
    const st = sel.getAttribute('style');
    if (st) btn.setAttribute('style', st);
    if (/height:\s*4[02]px/.test(st || '')) wrap.classList.add('dd-sm');
    if (/999px/.test(st || '')) wrap.classList.add('dd-pill');
    if (/width:\s*auto/.test(st || '')) wrap.classList.add('dd-auto');
    const lbl = sel.closest('.field')?.querySelector('label');
    if (lbl) { const id = 'dd-' + Math.random().toString(36).slice(2, 8); lbl.id = lbl.id || id; btn.setAttribute('aria-labelledby', lbl.id); lbl.addEventListener('click', () => btn.focus()); }
    sel.parentNode.insertBefore(wrap, sel);
    wrap.appendChild(btn);
    wrap.appendChild(sel);
    sel.classList.add('dd-native');
    sel.tabIndex = -1;
    sel.setAttribute('aria-hidden', 'true');

    const items = () => [...sel.options].map((o) => ({ value: o.value || o.text, label: o.text, icon: o.dataset.icon || sel.dataset.optIcon, desc: o.dataset.desc, disabled: o.disabled }));
    [...sel.options].forEach((o) => { if (!o.value) o.value = o.text; });
    const draw = () => {
      const o = sel.options[sel.selectedIndex] || sel.options[0];
      const ic = (o && o.dataset.icon) || sel.dataset.icon;
      btn.innerHTML = `${ic ? `<i class="ph ${esc(ic)} dd-lead"></i>` : ''}<span class="dd-value">${esc(o ? o.text : '')}</span><i class="ph-bold ph-caret-down dd-caret"></i>`;
    };
    draw();
    const many = sel.options.length > 6 || sel.hasAttribute('data-search');
    const m = createMenu({
      anchor: btn, items: items(), selected: sel.value, search: many, minWidth: 200,
      onPick: (v) => { sel.value = v; m.setSelected(v); draw(); sel.dispatchEvent(new Event('change', { bubbles: true })); btn.classList.add('picked'); setTimeout(() => btn.classList.remove('picked'), 400); },
    });
    btn.addEventListener('click', () => m.toggle());
    btn.addEventListener('keydown', (e) => m.key(e));
    sel.addEventListener('change', () => { m.setSelected(sel.value); draw(); });
  }

  /* ---------------- Phone field with country code ---------------- */
  function enhancePhone(box) {
    if (box.dataset.enhanced) return;
    box.dataset.enhanced = '1';
    const input = box.querySelector('input');
    input.type = 'tel';
    input.setAttribute('inputmode', 'tel');
    input.setAttribute('autocomplete', 'tel-national');
    input.dir = 'ltr';
    let cur = COUNTRIES.find((c) => c[0] === (box.dataset.default || 'eg')) || COUNTRIES[0];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cc-btn';
    btn.setAttribute('aria-haspopup', 'listbox');
    btn.setAttribute('aria-label', 'كود الدولة');
    box.prepend(btn);
    const hidden = document.createElement('input');
    hidden.type = 'hidden'; hidden.name = (input.name || 'phone') + '_country';
    box.appendChild(hidden);
    const draw = () => {
      btn.innerHTML = `${flag(cur[0])}<span class="cc-code" dir="ltr">${cur[2]}</span><i class="ph-bold ph-caret-down dd-caret"></i>`;
      input.placeholder = cur[3];
      hidden.value = cur[2];
      box.dataset.dial = cur[2];
    };
    draw();
    const m = createMenu({
      anchor: box, minWidth: 280, search: true, searchPlaceholder: 'ابحث عن دولة أو كود...', className: 'cc-menu',
      items: COUNTRIES.map((c) => ({ value: c[0], label: c[1], keywords: c[2] + ' ' + c[0], lead: `<span class="dd-flag">${flag(c[0])}</span>`, trail: `<span dir="ltr">${c[2]}</span>` })),
      selected: cur[0],
      onPick: (v) => { cur = COUNTRIES.find((c) => c[0] === v); draw(); input.focus(); box.classList.add('picked'); setTimeout(() => box.classList.remove('picked'), 400); },
    });
    btn.addEventListener('click', () => m.toggle());
    btn.addEventListener('keydown', (e) => m.key(e));
    input.addEventListener('input', () => {
      const pos = input.value.length;
      let v = input.value.replace(/[^\d]/g, '');
      if (cur[0] === 'eg' && v.startsWith('0')) v = v.slice(1);
      v = v.slice(0, 12);
      const groups = cur[3].split(' ').map((g) => g.length);
      let out = '', i = 0;
      for (const g of groups) { if (i >= v.length) break; out += (out ? ' ' : '') + v.slice(i, i + g); i += g; }
      if (i < v.length) out += ' ' + v.slice(i);
      input.value = out;
      const need = cur[3].replace(/\s/g, '').length;
      box.classList.toggle('valid', v.length === need);
      box.classList.toggle('invalid', v.length > 0 && v.length !== need && document.activeElement !== input);
      void pos;
    });
    input.addEventListener('blur', () => {
      const need = cur[3].replace(/\s/g, '').length, n = input.value.replace(/\D/g, '').length;
      box.classList.toggle('invalid', n > 0 && n !== need);
    });
  }


  /* ---------------- Date picker ---------------- */
  const AR_MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  const AR_DAYS = ['س','ح','ن','ث','ر','خ','ج']; // week starts Saturday
  const EN_MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const EN_DAYS = ['Sa','Su','Mo','Tu','We','Th','Fr'];
  const isEn = () => document.documentElement.lang === 'en';
  const MONTHS = () => (isEn() ? EN_MONTHS : AR_MONTHS);
  const pad = (n) => String(n).padStart(2, '0');
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parseISO = (v) => { const m = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(v || ''); return m ? new Date(+m[1], +m[2] - 1, +(m[3] || 1)) : null; };
  function enhanceDate(input) {
    if (input.dataset.enhanced) return;
    input.dataset.enhanced = '1';
    const monthMode = input.type === 'month';
    const wrapIcon = input.closest('.input-icon');
    const host = wrapIcon || input;
    const wrap = document.createElement('div');
    wrap.className = 'dd dp';
    host.parentNode.insertBefore(wrap, host);
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'dd-trigger';
    btn.setAttribute('aria-haspopup', 'dialog');
    const lbl = wrap.closest('.field')?.querySelector('label');
    if (lbl) { lbl.id = lbl.id || 'dp-' + Math.random().toString(36).slice(2, 7); btn.setAttribute('aria-labelledby', lbl.id); }
    wrap.appendChild(btn);
    wrap.appendChild(host);
    host.classList.add('dd-native'); input.tabIndex = -1;
    const icon = (wrapIcon && wrapIcon.querySelector(':scope > i')?.className) || 'ph ph-calendar-blank';
    const isBirth = /ميلاد/.test(lbl?.textContent || '');
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const max = parseISO(input.max) || (isBirth ? new Date(today.getFullYear() - 8, 11, 31) : null);
    const min = parseISO(input.min) || (isBirth ? new Date(today.getFullYear() - 19, 0, 1) : null);
    let sel = parseISO(input.value);
    let view = sel ? new Date(sel) : (isBirth ? new Date(today.getFullYear() - 15, 0, 1) : new Date(today));
    view.setDate(1);
    let mode = monthMode ? 'months' : 'days';
    const fmt = (d) => monthMode ? `${MONTHS()[d.getMonth()]} ${d.getFullYear()}` : (isEn() ? `${MONTHS()[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}` : `${d.getDate()} ${MONTHS()[d.getMonth()]} ${d.getFullYear()}`);
    const draw = () => { btn.innerHTML = `<i class="${icon} dd-lead"></i><span class="dd-value${sel ? '' : ' ph-hold'}">${sel ? fmt(sel) : (isEn() ? (monthMode ? 'Choose month' : (isBirth ? 'Choose your date of birth' : 'Choose a date')) : (monthMode ? 'اختر الشهر' : (isBirth ? 'اختر تاريخ ميلادك' : 'اختر التاريخ')))}</span><i class="ph-bold ph-caret-down dd-caret"></i>`; };
    draw();
    wrap._redraw = draw;
    const menu = document.createElement('div');
    menu.className = 'dd-menu dp-menu'; menu.setAttribute('role', 'dialog');
    const out = (d) => (min && d < min) || (max && d > max);
    const render = () => {
      const y = view.getFullYear(), m = view.getMonth();
      let head = '', body = '';
      if (mode === 'days') {
        head = `<button type="button" class="dp-nav" data-a="prev" aria-label="الشهر السابق"><i class="ph-bold ph-caret-right"></i></button>
          <div class="dp-title"><button type="button" data-a="months">${MONTHS()[m]}</button><button type="button" data-a="years">${y}</button></div>
          <button type="button" class="dp-nav" data-a="next" aria-label="الشهر التالي"><i class="ph-bold ph-caret-left"></i></button>`;
        const first = new Date(y, m, 1), offset = (first.getDay() + 1) % 7, days = new Date(y, m + 1, 0).getDate();
        body = `<div class="dp-grid dp-days">${(isEn() ? EN_DAYS : AR_DAYS).map((d) => `<span class="dp-dow">${d}</span>`).join('')}`;
        for (let i = 0; i < offset; i++) body += '<span></span>';
        for (let d = 1; d <= days; d++) {
          const dt = new Date(y, m, d);
          const cls = [sel && +dt === +sel ? 'sel' : '', +dt === +today ? 'today' : '', out(dt) ? 'off' : ''].join(' ');
          body += `<button type="button" class="dp-day ${cls}" data-d="${d}" ${out(dt) ? 'disabled' : ''}>${d}</button>`;
        }
        body += '</div>';
      } else if (mode === 'months') {
        head = `<button type="button" class="dp-nav" data-a="py" aria-label="السنة السابقة"><i class="ph-bold ph-caret-right"></i></button><div class="dp-title"><button type="button" data-a="years">${y}</button></div><button type="button" class="dp-nav" data-a="ny" aria-label="السنة التالية"><i class="ph-bold ph-caret-left"></i></button>`;
        body = `<div class="dp-grid dp-months">${MONTHS().map((n, i) => { const dt = new Date(y, i, 1); const o = (min && new Date(y, i + 1, 0) < min) || (max && dt > max); const s = sel && sel.getFullYear() === y && sel.getMonth() === i; return `<button type="button" class="dp-cell ${s ? 'sel' : ''} ${o ? 'off' : ''}" data-m="${i}" ${o ? 'disabled' : ''}>${n}</button>`; }).join('')}</div>`;
      } else {
        const start = Math.floor(y / 12) * 12;
        head = `<button type="button" class="dp-nav" data-a="pp" aria-label="السابق"><i class="ph-bold ph-caret-right"></i></button><div class="dp-title"><span>${start} – ${start + 11}</span></div><button type="button" class="dp-nav" data-a="np" aria-label="التالي"><i class="ph-bold ph-caret-left"></i></button>`;
        body = '<div class="dp-grid dp-months">';
        for (let yy = start; yy < start + 12; yy++) { const o = (min && yy < min.getFullYear()) || (max && yy > max.getFullYear()); body += `<button type="button" class="dp-cell ${sel && sel.getFullYear() === yy ? 'sel' : ''} ${yy === today.getFullYear() ? 'today' : ''} ${o ? 'off' : ''}" data-y="${yy}" ${o ? 'disabled' : ''}>${yy}</button>`; }
        body += '</div>';
      }
      menu.innerHTML = `<div class="dp-head">${head}</div><div class="dp-body" data-mode="${mode}">${body}</div>
        <div class="dp-foot"><button type="button" data-a="clear">${isEn() ? 'Clear' : 'مسح'}</button>${isBirth ? `<span class="muted">${min ? min.getFullYear() : ''} – ${max ? max.getFullYear() : ''}</span>` : `<button type="button" data-a="today">${isEn() ? (monthMode ? 'This month' : 'Today') : (monthMode ? 'هذا الشهر' : 'اليوم')}</button>`}</div>`;
    };
    const commit = () => { input.value = sel ? (monthMode ? `${sel.getFullYear()}-${pad(sel.getMonth() + 1)}` : iso(sel)) : ''; input.dispatchEvent(new Event('change', { bubbles: true })); draw(); btn.classList.add('picked'); setTimeout(() => btn.classList.remove('picked'), 400); };
    const api = {
      menu, anchor: btn,
      place() { const r = btn.getBoundingClientRect(); const w = 312; menu.style.width = w + 'px'; const mh = menu.offsetHeight; const up = innerHeight - r.bottom < mh + 12 && r.top > innerHeight - r.bottom; menu.classList.toggle('up', up); menu.style.top = (up ? r.top - mh - 8 : r.bottom + 8) + 'px'; let left = r.right - w; left = Math.min(Math.max(8, left), innerWidth - w - 8); menu.style.left = left + 'px'; },
      open() { closeOpen(); mode = monthMode ? 'months' : (isBirth && !sel ? 'years' : 'days'); render(); document.body.appendChild(menu); api.place(); requestAnimationFrame(() => menu.classList.add('show')); btn.classList.add('open'); openMenu = api; },
      close() { menu.classList.remove('show'); btn.classList.remove('open'); setTimeout(() => { if (!menu.classList.contains('show')) menu.remove(); }, 160); if (openMenu === api) openMenu = null; },
    };
    menu.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b || b.disabled) return;
      const a = b.dataset.a;
      if (a === 'prev') view.setMonth(view.getMonth() - 1);
      else if (a === 'next') view.setMonth(view.getMonth() + 1);
      else if (a === 'py') view.setFullYear(view.getFullYear() - 1);
      else if (a === 'ny') view.setFullYear(view.getFullYear() + 1);
      else if (a === 'pp') view.setFullYear(view.getFullYear() - 12);
      else if (a === 'np') view.setFullYear(view.getFullYear() + 12);
      else if (a === 'months') mode = 'months';
      else if (a === 'years') mode = 'years';
      else if (a === 'clear') { sel = null; commit(); api.close(); return; }
      else if (a === 'today') { sel = monthMode ? new Date(today.getFullYear(), today.getMonth(), 1) : new Date(today); view = new Date(sel); view.setDate(1); commit(); api.close(); return; }
      else if (b.dataset.y) { view.setFullYear(+b.dataset.y); mode = 'months'; }
      else if (b.dataset.m) { view.setMonth(+b.dataset.m); if (monthMode) { sel = new Date(view.getFullYear(), +b.dataset.m, 1); commit(); api.close(); return; } mode = 'days'; }
      else if (b.dataset.d) { sel = new Date(view.getFullYear(), view.getMonth(), +b.dataset.d); commit(); api.close(); btn.focus(); return; }
      render(); api.place();
    });
    menu.addEventListener('keydown', (e) => { if (e.key === 'Escape') { api.close(); btn.focus(); } });
    btn.addEventListener('click', () => (openMenu === api ? api.close() : api.open()));
    btn.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown') { e.preventDefault(); api.open(); } if (e.key === 'Escape') api.close(); });
  }

  /* Time input → custom select of 30-minute slots */
  function enhanceTime(input) {
    if (input.dataset.enhanced) return; input.dataset.enhanced = '1';
    const sel = document.createElement('select'); sel.className = 'select'; sel.dataset.icon = 'ph-clock';
    for (let h = 8; h < 24; h++) for (const m of [0, 30]) { const v = `${pad(h)}:${pad(m)}`; const o = document.createElement('option'); o.value = v; const hh = h % 12 || 12; o.textContent = `${hh}:${pad(m)} ${h < 12 ? 'ص' : 'م'}`; o.dataset.icon = h < 12 ? 'ph-sun-horizon' : (h < 18 ? 'ph-sun' : 'ph-moon-stars'); if (v === input.value) o.selected = true; sel.appendChild(o); }
    const host = input.closest('.input-icon') || input;
    host.parentNode.insertBefore(sel, host); host.remove();
    sel.addEventListener('change', () => { input.value = sel.value; });
    enhanceSelect(sel);
  }

  /* ---------------- Count-up numbers ---------------- */
  function countUp(el) {
    const raw = el.textContent.trim();
    const m = raw.match(/^([^\d]*)([\d,.]+)(.*)$/);
    if (!m) return;
    const target = parseFloat(m[2].replace(/,/g, ''));
    if (!isFinite(target) || target === 0) return;
    const dec = (m[2].split('.')[1] || '').length;
    const comma = m[2].includes(',');
    const t0 = performance.now(), dur = 900;
    const fmt = (v) => { let s = v.toFixed(dec); if (comma) s = Number(s).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }); return m[1] + s + m[3]; };
    const step = (t) => { const p = Math.min(1, (t - t0) / dur); const e = 1 - Math.pow(1 - p, 3); el.textContent = fmt(target * e); if (p < 1) requestAnimationFrame(step); else el.textContent = raw; };
    requestAnimationFrame(step);
  }

  /* ---------------- Ripple ---------------- */
  document.addEventListener('pointerdown', (e) => {
    const b = e.target.closest('.btn');
    if (!b || reduce) return;
    const r = b.getBoundingClientRect();
    const s = document.createElement('span');
    s.className = 'ripple';
    const d = Math.max(r.width, r.height);
    s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    b.appendChild(s);
    setTimeout(() => s.remove(), 600);
  });

  function init(root = document) {
    root.querySelectorAll('input[type=time].input').forEach(enhanceTime);
    root.querySelectorAll('select.select').forEach(enhanceSelect);
    root.querySelectorAll('input[type=date].input, input[type=month].input').forEach(enhanceDate);
    root.querySelectorAll('[data-phone]').forEach(enhancePhone);
  }
  function animate(root = document) {
    if (reduce || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { countUp(en.target); io.unobserve(en.target); } }), { threshold: 0.5 });
    root.querySelectorAll('.s-val, .tile .num').forEach((el) => io.observe(el));
  }
  window.tlUI = { init, enhanceSelect, enhancePhone, animate, redrawDates: () => document.querySelectorAll('.dp').forEach((w) => w._redraw && w._redraw()) };

  document.addEventListener('DOMContentLoaded', () => {
    init();
    document.documentElement.classList.add('ui-ready');
    animate(document);
    // Close menus when modal closes or page tabs switch
    document.addEventListener('click', (e) => { if (e.target.closest('[data-close],[data-tab]')) closeOpen(); });
  });
})();
