/* Teenlancers — shared UI logic */
(function () {
  const NAV = {
    teen: {
      label: 'حساب Teenager', name: 'يوسف أحمد', initials: 'ي', color: 'av-blue', sub: 'خريج 3C · تطوير المواقع',
      groups: [
        { title: 'الرئيسية', items: [
          ['teen-dashboard.html', 'ph-house', 'الرئيسية'],
          ['community.html', 'ph-users-four', 'المجتمع', 'جديد'],
          ['market.html', 'ph-storefront', 'السوق'],
          ['jobs.html', 'ph-briefcase', 'الطلبات', '12'],
          ['create-gig.html', 'ph-package', 'خدماتي'],
          ['messages.html', 'ph-chats-circle', 'المحادثات', '3'],
          ['contract.html', 'ph-handshake', 'العقود'],
        ]},
        { title: 'التعلم', items: [
          ['courses.html', 'ph-books', 'الكورسات'],
          ['my-courses.html', 'ph-bookmarks', 'كورساتي'],
          ['course.html', 'ph-broadcast', 'الويبينارات'],
          ['consultations.html', 'ph-chat-centered-dots', 'اسأل خبير'],
        ]},
        { title: 'الحساب', items: [
          ['wallet.html', 'ph-wallet', 'المحفظة'],
          ['notifications.html', 'ph-bell', 'الإشعارات', '3'],
          ['profile.html', 'ph-user-circle', 'البروفايل'],
          ['settings.html', 'ph-gear-six', 'الإعدادات'],
        ]},
      ],
      promo: { t: 'الويبينار القادم', p: 'السبت 19 ديسمبر · 6:00 م', a: 'احجز مكانك', h: 'course.html' },
      mobile: [['teen-dashboard.html','ph-house','الرئيسية'],['community.html','ph-users-four','المجتمع'],['jobs.html','ph-briefcase','الطلبات'],['courses.html','ph-books','الكورسات'],['messages.html','ph-chats-circle','المحادثات']]
    },
    client: {
      label: 'حساب Client', name: 'سارة محمود', initials: 'س', color: 'av-orange', sub: 'شركة Nile Digital',
      groups: [
        { title: 'الرئيسية', items: [
          ['client-dashboard.html', 'ph-house', 'الرئيسية'],
          ['community.html?as=client', 'ph-users-four', 'المجتمع'],
          ['market.html?as=client', 'ph-storefront', 'السوق'],
          ['post-job.html', 'ph-plus-circle', 'طلب جديد'],
          ['messages.html?as=client', 'ph-chats-circle', 'المحادثات', '2'],
          ['contract.html?as=client', 'ph-handshake', 'العقود والمدفوعات'],
        ]},
        { title: 'الحساب', items: [
          ['notifications.html?as=client', 'ph-bell', 'الإشعارات'],
          ['settings.html?as=client', 'ph-gear-six', 'الإعدادات'],
        ]},
      ],
      promo: { t: 'كل مدفوعاتك محمية', p: 'المبلغ محجوز بأمان حتى تقبل التسليم.', a: 'كيف يعمل؟', h: 'index.html#safety' },
      mobile: [['client-dashboard.html','ph-house','الرئيسية'],['post-job.html','ph-plus-circle','طلب جديد'],['market.html?as=client','ph-storefront','السوق'],['contract.html?as=client','ph-handshake','العقود'],['messages.html?as=client','ph-chats-circle','الرسائل']]
    },
    admin: {
      label: 'فريق المنصة', name: 'م. أحمد خلاف', initials: 'AK', color: 'av-dark', sub: 'Admin · صلاحيات كاملة',
      groups: [
        { title: 'الإدارة', items: [
          ['admin.html#overview', 'ph-chart-pie-slice', 'نظرة عامة'],
          ['admin.html#users', 'ph-users-three', 'المستخدمين'],
          ['admin.html#moderation', 'ph-check-square-offset', 'مراجعة المحتوى', '8'],
          ['admin.html#orders', 'ph-receipt', 'الطلبات والعقود'],
          ['admin.html#payments', 'ph-wallet', 'المدفوعات'],
          ['admin.html#disputes', 'ph-headset', 'طلبات الدعم', '2'],
        ]},
        { title: 'البرامج', items: [
          ['admin.html#course', 'ph-video-camera', 'الكورس'],
          ['admin.html#consult', 'ph-lightbulb', 'الاستشارات'],
          ['admin.html#offers', 'ph-megaphone', 'قواعد العروض'],
          ['courses.html?as=admin', 'ph-books', 'مكتبة الكورسات'],
          ['community.html?as=admin', 'ph-users-four', 'المجتمع'],
        ]},
        { title: 'النظام', items: [
          ['admin.html#reports', 'ph-flag', 'البلاغات والأمان', '5'],
          ['admin.html#audit', 'ph-clock-counter-clockwise', 'Audit Log'],
          ['admin.html#settings', 'ph-gear-six', 'الإعدادات'],
        ]},
      ],
      promo: null,
      mobile: [['admin.html#overview','ph-chart-pie-slice','نظرة'],['admin.html#users','ph-users-three','المستخدمين'],['admin.html#moderation','ph-check-square-offset','المراجعة'],['admin.html#disputes','ph-headset','الدعم'],['admin.html#settings','ph-gear-six','الإعدادات']]
    }
  };

  const SHARED_PAGES = ['contract.html', 'messages.html', 'settings.html', 'notifications.html', 'community.html', 'market.html'];
  const ALIAS = { 'course-detail.html': 'courses.html', 'learn.html': 'my-courses.html' };
  function buildShell() {
    const body = document.body;
    const shared = SHARED_PAGES.includes(body.dataset.page);
    let stored = null; try { stored = sessionStorage.getItem('tl_role'); } catch (e) {}
    const role = new URLSearchParams(location.search).get('as') || (shared && stored) || body.dataset.role;
    try { if (!shared) sessionStorage.setItem('tl_role', body.dataset.role); else sessionStorage.setItem('tl_role', role); } catch (e) {}
    if (!role || !NAV[role]) return;
    body.dataset.activeRole = role;
    body.setAttribute('data-active-role', role);
    const cfg = NAV[role];
    const page = ALIAS[body.dataset.page] || body.dataset.page || location.pathname.split('/').pop();
    const hash = location.hash;
    const isActive = (href) => {
      const [f0, h] = href.split('#'); const f = f0.split('?')[0];
      if (h) return f === page && (hash ? hash === '#' + h : h === 'overview');
      return f === page;
    };

    const groups = cfg.groups.map(g => `
      <div class="side-label">${g.title}</div>
      ${g.items.map(([h, ic, t, c]) => `<a href="${h}" class="${isActive(h) ? 'active' : ''}"><i class="ph ${ic}"></i>${t}${c ? `<span class="count${isNaN(c) ? ' new' : ''}">${c}</span>` : ''}</a>`).join('')}
    `).join('');

    const promo = cfg.promo ? `<div class="side-promo"><div class="ring"></div><h6>${cfg.promo.t}</h6><p>${cfg.promo.p}</p><a href="${cfg.promo.h}" class="btn btn-amber btn-xs">${cfg.promo.a}<i class="ph ph-arrow-left"></i></a></div>` : '';

    const sidebar = document.createElement('aside');
    sidebar.className = 'sidebar';
    sidebar.id = 'sidebar';
    sidebar.innerHTML = `
      <a href="index.html" class="brand"><img src="assets/img/logo-dark.png" alt="Teenlancers"></a>
      <div class="side-role"><div class="avatar av-sm ${cfg.color}">${cfg.initials}</div><div><div class="t">${cfg.name}</div><small>${cfg.label}</small></div></div>
      <nav class="side-nav">${groups}</nav>
      ${promo}
      <a href="login.html" class="btn btn-ghost btn-sm" style="justify-content:flex-start;margin-top:10px"><i class="ph ph-sign-out"></i>تسجيل الخروج</a>`;

    const topbar = document.createElement('header');
    topbar.className = 'topbar';
    topbar.innerHTML = `
      <button class="icon-btn menu-btn" data-toggle-sidebar aria-label="القائمة"><i class="ph ph-list"></i></button>
      <div class="search input-icon"><i class="ph ph-magnifying-glass"></i><input class="input" placeholder="ابحث عن خدمة، طلب، أو مستخدم..."></div>
      <div class="spacer"></div>
      <div class="prefs" data-prefs></div>
      <button class="icon-btn" aria-label="الإشعارات" data-open="notif-modal"><i class="ph ph-bell"></i><span class="dot"></span></button>
      <a href="messages.html${role !== 'teen' ? '?as=' + role : ''}" class="icon-btn" aria-label="الرسائل"><i class="ph ph-chat-circle-dots"></i></a>
      <a href="${role === 'admin' ? 'admin.html#settings' : 'settings.html' + (role !== 'teen' ? '?as=' + role : '')}" class="user-pill" title="الإعدادات"><div class="avatar av-sm ${cfg.color}">${cfg.initials}</div><span>${cfg.name}</span><i class="ph ph-caret-down" style="font-size:13px;color:var(--muted)"></i></a>`;

    const main = document.querySelector('.main');
    main.prepend(topbar);
    const sn = sidebar.querySelector('.side-nav');
    const pill = document.createElement('span'); pill.className = 'side-pill'; sn.prepend(pill);
    document.querySelector('.app').prepend(sidebar);

    const bd = document.createElement('div'); bd.className = 'backdrop'; bd.id = 'backdrop';
    document.body.appendChild(bd);

    const mnav = document.createElement('nav'); mnav.className = 'mobile-nav';
    mnav.innerHTML = cfg.mobile.map(([h, ic, t]) => `<a href="${h}" class="${isActive(h) ? 'active' : ''}"><i class="ph ${ic}"></i>${t}</a>`).join('');
    document.body.appendChild(mnav);

    // notifications modal
    const nm = document.createElement('div'); nm.className = 'modal'; nm.id = 'notif-modal';
    nm.innerHTML = `<div class="modal-card"><div class="mh"><h3>الإشعارات</h3><button class="icon-btn" data-close><i class="ph ph-x"></i></button></div>
      <div class="list">
        <div class="list-item"><div class="li-ic" style="background:var(--green-soft);color:#14945A"><i class="ph ph-check-circle"></i></div><div class="grow"><h5>تم قبول المرحلة الأولى وتحرير المبلغ</h5><small>منذ 10 دقائق</small></div></div>
        <div class="list-item"><div class="li-ic" style="background:var(--blue-soft);color:var(--blue)"><i class="ph ph-envelope-simple"></i></div><div class="grow"><h5>رسالة جديدة في عقد «متجر إلكتروني»</h5><small>منذ ساعة</small></div></div>
        <div class="list-item"><div class="li-ic" style="background:var(--amber-soft);color:#A87300"><i class="ph ph-calendar-check"></i></div><div class="grow"><h5>تذكير: جلسة الكورس بعد يوم</h5><small>أمس</small></div></div>
      </div><a href="notifications.html${role !== 'teen' ? '?as=' + role : ''}" class="btn btn-light btn-block btn-sm" style="margin-top:12px" data-close>عرض كل الإشعارات<i class="ph ph-arrow-left"></i></a></div>`;
    document.body.appendChild(nm);
  }

  function toast(text, icon = 'ph-check-circle') {
    let w = document.querySelector('.toast-wrap');
    if (!w) { w = document.createElement('div'); w.className = 'toast-wrap'; document.body.appendChild(w); }
    const t = document.createElement('div'); t.className = 'toast';
    t.innerHTML = `<i class="ph-fill ${icon}"></i>${text}`;
    w.appendChild(t);
    setTimeout(() => t.remove(), 2800);
  }
  window.tlToast = toast;

  function initPage(root) {
    // Generic tabs: [data-tabs] container with buttons[data-tab] → #id panels
    root.querySelectorAll('[data-tabs]').forEach(group => {
      group.addEventListener('click', e => {
        const b = e.target.closest('button[data-tab]'); if (!b) return;
        group.querySelectorAll('button[data-tab]').forEach(x => x.classList.toggle('active', x === b));
        const scope = document.querySelector(group.dataset.tabs) || document;
        scope.querySelectorAll(':scope > .tab-panel').forEach(p => p.classList.toggle('active', p.id === b.dataset.tab));
        if (group.dataset.hash !== undefined) history.replaceState(null, '', '#' + b.dataset.tab);
      });
    });

    // OTP auto-advance
    root.querySelectorAll('.otp').forEach(box => {
      const ins = [...box.querySelectorAll('input')];
      ins.forEach((inp, i) => {
        inp.addEventListener('input', () => { inp.value = inp.value.replace(/\D/g, '').slice(-1); if (inp.value && ins[i + 1]) ins[i + 1].focus(); });
        inp.addEventListener('keydown', e => { if (e.key === 'Backspace' && !inp.value && ins[i - 1]) ins[i - 1].focus(); });
      });
    });

    // Wizard
    root.querySelectorAll('[data-wizard]').forEach(wz => {
      const panels = [...wz.querySelectorAll('.wz-panel')];
      const bars = [...wz.querySelectorAll('.wizard-steps span')];
      const label = wz.querySelector('[data-step-label]');
      let i = 0;
      const show = () => {
        panels.forEach((p, k) => p.classList.toggle('active', k === i));
        bars.forEach((b, k) => { b.className = k < i ? 'done' : k === i ? 'current' : ''; });
        if (label) label.textContent = `الخطوة ${i + 1} من ${panels.length}`;
        wz.querySelectorAll('[data-prev]').forEach(b => b.style.visibility = i === 0 ? 'hidden' : 'visible');
        const last = i === panels.length - 1;
        wz.querySelectorAll('[data-next],[data-skip]').forEach(b => b.style.display = last ? 'none' : '');
        wz.querySelectorAll('[data-finish]').forEach(b => b.style.display = last ? '' : 'none');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };
      wz.addEventListener('click', e => {
        if (e.target.closest('[data-next]')) { e.preventDefault(); if (i < panels.length - 1) { i++; show(); } }
        if (e.target.closest('[data-prev]')) { e.preventDefault(); if (i > 0) { i--; show(); } }
        if (e.target.closest('[data-skip]')) { e.preventDefault(); if (i < panels.length - 1) { i++; show(); } }
      });
      show();
    });

    // Admin: open tab from hash
    const hashTabs = root.querySelector('[data-tabs][data-hash]');
    if (hashTabs) {
      const go = () => { const h = location.hash.slice(1); const b = hashTabs.querySelector(`[data-tab="${h}"]`); if (b) b.click(); document.querySelectorAll('.side-nav a, .mobile-nav a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === 'admin.html#' + (h || 'overview'))); window.tlMovePill && tlMovePill(); };
      window.__hashGo = go; if (!window.__hashBound) { window.__hashBound = true; window.addEventListener('hashchange', () => window.__hashGo && window.__hashGo()); } go();
    }

    // Package tabs
    root.querySelectorAll('.pkg-tabs').forEach(t => {
      t.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        t.querySelectorAll('button').forEach(x => x.classList.toggle('active', x === b));
        const d = JSON.parse(b.dataset.pkg);
        const box = t.nextElementSibling;
        box.querySelector('[data-p=price]').textContent = d.price;
        box.querySelector('[data-p=days]').textContent = d.days;
        box.querySelector('[data-p=rev]').textContent = d.rev;
        box.querySelector('[data-p=desc]').textContent = d.desc;
      });
    });

    // Chat with contact-info filter (demo of in-platform moderation)
    const chatForm = root.querySelector('#chat-form');
    if (chatForm) {
      const body = document.querySelector('.chat-body');
      body.scrollTop = body.scrollHeight;
      chatForm.addEventListener('submit', e => {
        e.preventDefault();
        const inp = chatForm.querySelector('input'); const v = inp.value.trim(); if (!v) return;
        const bad = /(\+?\d[\d\s-]{7,})|([\w.+-]+@[\w-]+\.[\w.]+)|(https?:\/\/|www\.|wa\.me|t\.me|instagram|facebook|whatsapp|واتس)/i.test(v);
        const m = document.createElement('div');
        const time = new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
        if (bad) {
          m.className = 'msg sys'; m.innerHTML = '<i class="ph ph-shield-warning"></i> تم حجب الرسالة: مشاركة أرقام أو إيميلات أو روابط تواصل خارجية غير مسموحة حفاظًا على أمانك.';
        } else {
          m.className = 'msg me'; m.textContent = v; const t = document.createElement('time'); t.textContent = time; m.appendChild(t);
        }
        body.appendChild(m); inp.value = ''; body.scrollTop = body.scrollHeight;
      });
    }

    // Login role tabs
    const roleTabs = root.querySelector('.role-tabs');
    if (roleTabs) {
      const meta = {
        teen: { t: 'أهلًا بيك يا بطل', s: 'سجّل دخولك لحساب الـ Teenager وابدأ تكسب من مهاراتك.', go: 'teen-dashboard.html', mfa: false },
        client: { t: 'مرحبًا بعودتك', s: 'ادخل لحساب الـ Client وتابع طلباتك وعقودك.', go: 'client-dashboard.html', mfa: false },
        admin: { t: 'دخول فريق المنصة', s: 'الدخول مخصص لفريق Teenlancers ويتطلب تحقق ثنائي (MFA).', go: 'admin.html', mfa: true },
      };
      const form = document.getElementById('login-form');
      const set = (r) => {
        roleTabs.querySelectorAll('.role-tab').forEach(b => b.classList.toggle('active', b.dataset.role === r));
        document.getElementById('login-title').textContent = meta[r].t;
        document.getElementById('login-sub').textContent = meta[r].s;
        document.getElementById('mfa-note').classList.toggle('hidden', !meta[r].mfa);
        document.getElementById('signup-line').classList.toggle('hidden', meta[r].mfa);
        document.getElementById('social-login').classList.toggle('hidden', meta[r].mfa);
        form.dataset.go = meta[r].go;
        const mt = document.getElementById('mode-tabs');
        if (mt) { mt.classList.toggle('hidden', r === 'admin'); if (r === 'admin') mt.querySelector('[data-login-mode="email"]').click(); }
      };
      roleTabs.addEventListener('click', e => { const b = e.target.closest('.role-tab'); if (b) set(b.dataset.role); });
      const qs = new URLSearchParams(location.search).get('role') || location.hash.slice(1); set(meta[qs] ? qs : 'teen');
      let mode = 'email', step = 'phone', timer = null;
      const txt = document.getElementById('submit-txt');
      const btn = document.getElementById('login-submit');
      const startTimer = () => {
        let t = 45; const rs = document.getElementById('resend'), cd = document.getElementById('cd');
        rs.disabled = true; clearInterval(timer);
        rs.innerHTML = 'إعادة الإرسال بعد <b id="cd">0:45</b>';
        timer = setInterval(() => { t--; const c = document.getElementById('cd'); if (c) c.textContent = '0:' + String(t).padStart(2, '0'); if (t <= 0) { clearInterval(timer); rs.disabled = false; rs.textContent = 'إعادة الإرسال'; } }, 1000);
      };
      const setStep = (st) => {
        step = st;
        document.getElementById('phone-step').classList.toggle('hidden', st !== 'phone');
        document.getElementById('otp-step').classList.toggle('hidden', st !== 'otp');
        txt.textContent = mode === 'phone' ? (st === 'phone' ? 'إرسال كود التحقق' : 'تأكيد وتسجيل الدخول') : 'تسجيل الدخول';
        document.getElementById('remember').classList.toggle('hidden', mode === 'phone' && st === 'otp');
      };
      const loading = (cb) => { btn.disabled = true; const o = txt.textContent; txt.textContent = 'جارٍ التحقق...'; btn.querySelector('i').className = 'ph ph-spinner-gap spin'; setTimeout(() => { btn.disabled = false; btn.querySelector('i').className = 'ph ph-arrow-left'; txt.textContent = o; cb(); }, 700); };
      form.addEventListener('submit', e => {
        e.preventDefault();
        if (mode === 'phone' && step === 'phone') {
          const pf = document.querySelector('#mode-phone .phone-field'), num = document.getElementById('ph').value.trim();
          if (!num) { pf.classList.add('invalid'); document.getElementById('ph').focus(); window.tlToast && tlToast('اكتب رقم الموبايل الأول', 'ph-warning'); return; }
          loading(() => {
            document.getElementById('sent-num').textContent = pf.dataset.dial + ' ' + num;
            document.getElementById('sent-flag').innerHTML = pf.querySelector('.cc-btn .flag').outerHTML;
            setStep('otp'); startTimer(); document.querySelector('#otp-step .otp input').focus();
            window.tlToast && tlToast('تم إرسال كود التحقق');
          });
          return;
        }
        loading(() => { location.href = form.dataset.go; });
      });
      document.getElementById('edit-num').addEventListener('click', () => setStep('phone'));
      document.getElementById('resend').addEventListener('click', () => { startTimer(); window.tlToast && tlToast('تم إرسال كود جديد'); });
      root.querySelectorAll('#otp-step .otp input').forEach((inp, i, all) => inp.addEventListener('input', () => { if (i === all.length - 1 && [...all].every(x => x.value)) form.requestSubmit(); }));
      window.__setLoginMode = (m) => { mode = m; setStep(m === 'phone' ? step : 'phone'); document.getElementById('remember').classList.toggle('hidden', m === 'phone' && step === 'otp'); };
      root.querySelectorAll('[data-login-mode]').forEach(b => b.addEventListener('click', () => {
        root.querySelectorAll('[data-login-mode]').forEach(x => x.classList.toggle('active', x === b));
        document.getElementById('mode-email').classList.toggle('hidden', b.dataset.loginMode !== 'email');
        document.getElementById('mode-phone').classList.toggle('hidden', b.dataset.loginMode !== 'phone');
        window.__setLoginMode && window.__setLoginMode(b.dataset.loginMode);
      }));
    }

    // Password visibility
    root.querySelectorAll('[data-eye]').forEach(b => b.addEventListener('click', () => {
      const i = b.parentElement.querySelector('input'); i.type = i.type === 'password' ? 'text' : 'password';
      b.querySelector('i').className = 'ph ' + (i.type === 'password' ? 'ph-eye' : 'ph-eye-slash');
    }));

    // Landing: audience tabs
    root.querySelectorAll('[data-aud]').forEach(b => b.addEventListener('click', () => {
      root.querySelectorAll('[data-aud]').forEach(x => x.classList.toggle('active', x === b));
      root.querySelectorAll('[data-aud-panel]').forEach(p => p.classList.toggle('hidden', p.dataset.audPanel !== b.dataset.aud));
    }));

    // Reveal on scroll
    const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.style.opacity = 1; en.target.style.transform = 'none'; io.unobserve(en.target); } }), { threshold: .12 }) : null;
    root.querySelectorAll('[data-reveal]').forEach(el => { if (!io) return; el.style.opacity = 0; el.style.transform = 'translateY(24px)'; el.style.transition = 'opacity .7s ease, transform .7s ease'; io.observe(el); });
  }
  window.tlInitPage = initPage;


  function movePill(instant) {
    const sn = document.querySelector('.side-nav'); if (!sn) return;
    const pill = sn.querySelector('.side-pill'); const a = sn.querySelector('a.active');
    if (!pill) return;
    if (!a) { pill.style.opacity = 0; return; }
    if (instant) pill.style.transition = 'none';
    pill.style.opacity = 1;
    pill.style.height = a.offsetHeight + 'px';
    pill.style.transform = `translateY(${a.offsetTop}px)`;
    if (instant) { pill.offsetHeight; pill.style.transition = ''; }
  }
  window.tlMovePill = movePill;

  // ---------- Smooth in-app navigation (no full page reload) ----------
  const SHARED = SHARED_PAGES;
  function currentRole() { return document.body.dataset.activeRole || document.body.dataset.role; }
  function syncNav(url) {
    const u = new URL(url, location.href);
    const file0 = u.pathname.split('/').pop() || 'index.html';
    const file = ALIAS[file0] || file0;
    document.querySelectorAll('.side-nav a, .mobile-nav a').forEach(a => {
      const h = new URL(a.getAttribute('href'), location.href);
      const f = h.pathname.split('/').pop();
      let on = f === file;
      if (on && f === 'admin.html') on = (h.hash || '#overview') === (u.hash || '#overview');
      a.classList.toggle('active', on);
    });
    movePill();
  }
  let navigating = false;
  async function navigate(url, push = true) {
    if (navigating) return;
    navigating = true;
    const content = document.querySelector('.content');
    try {
      const res = await fetch(url, { credentials: 'same-origin' });
      if (!res.ok) throw new Error(res.status);
      const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
      const nb = doc.body;
      const nextContent = doc.querySelector('.content');
      const role = currentRole();
      const file = new URL(url, location.href).pathname.split('/').pop();
      const okRole = nb.dataset.role === role || (SHARED.includes(file) && nb.dataset.role);
      if (!nextContent || !okRole) { location.href = url; return; }
      const swap = () => {
      // page-level modals
      document.querySelectorAll('body > .modal:not(#notif-modal)').forEach(m => m.remove());
      doc.querySelectorAll('body > .modal').forEach(m => document.body.appendChild(document.importNode(m, true)));
      content.innerHTML = nextContent.innerHTML;
      document.title = doc.title;
      document.body.dataset.page = nb.dataset.page || file;
      if (push) history.pushState({ tl: 1 }, '', url);
      syncNav(url);
      window.scrollTo(0, 0);
      document.getElementById('sidebar')?.classList.remove('open');
      document.getElementById('backdrop')?.classList.remove('show');
      // page scripts (inline only)
      doc.querySelectorAll('body > script:not([src])').forEach(sc => { const n = document.createElement('script'); n.textContent = '{' + sc.textContent + '}'; document.body.appendChild(n); n.remove(); });
      initPage(content);
      document.querySelectorAll('body > .modal:not(#notif-modal)').forEach(m => initPage(m));
      window.tlUI && tlUI.init(document);
      window.tlUI && tlUI.animate && tlUI.animate(content);
      window.tlPlatform && tlPlatform.init(document);
      window.tlI18n && tlI18n.apply(document.body);
      };
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (document.startViewTransition && !reduce) {
        await document.startViewTransition(swap).finished.catch(() => {});
      } else {
        content.classList.add('swap-out');
        await new Promise(r => setTimeout(r, 110));
        swap();
        content.classList.remove('swap-out');
        content.classList.add('swap-in');
        setTimeout(() => content.classList.remove('swap-in'), 320);
      }
    } catch (err) {
      location.href = url;
    } finally { navigating = false; }
  }
  function enablePjax() {
    if (!document.body.dataset.role || !/^https?:$/.test(location.protocol)) return;
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]');
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || a.target || a.hasAttribute('download')) return;
      const href = a.getAttribute('href');
      if (!href || href.startsWith('#') || /^(mailto|tel|javascript):/.test(href)) return;
      const u = new URL(href, location.href);
      if (u.origin !== location.origin || !/\.html$/.test(u.pathname)) return;
      if (u.pathname === location.pathname && u.search === location.search) return; // same page (hash links)
      e.preventDefault();
      if (a.closest('.side-nav, .mobile-nav')) { syncNav(u.href); }
      navigate(u.href);
    });
    window.addEventListener('popstate', () => navigate(location.href, false));
  }

  // Build the shell right away (script is at the end of <body>) so there is no flash
  buildShell();
  movePill(true);
  window.addEventListener('resize', () => movePill(true));
  document.fonts && document.fonts.ready.then(() => movePill(true));

  document.addEventListener('DOMContentLoaded', () => {
    enablePjax();

    // Sidebar toggle
    document.addEventListener('click', (e) => {
      const sb = document.getElementById('sidebar'), bd = document.getElementById('backdrop');
      if (e.target.closest('[data-toggle-sidebar]')) { sb.classList.toggle('open'); bd.classList.toggle('show'); }
      else if (e.target.id === 'backdrop') { sb.classList.remove('open'); bd.classList.remove('show'); }

      // public mobile menu
      if (e.target.closest('[data-toggle-menu]')) document.querySelector('.mobile-menu')?.classList.toggle('show');

      // modals
      const op = e.target.closest('[data-open]');
      if (op) { document.getElementById(op.dataset.open)?.classList.add('show'); }
      if (e.target.closest('[data-close]') || e.target.classList.contains('modal')) e.target.closest('.modal')?.classList.remove('show');

      // toast buttons
      const tb = e.target.closest('[data-toast]');
      if (tb) { e.preventDefault(); toast(tb.dataset.toast); }

      // chips (single select within group)
      const chip = e.target.closest('.chip[data-filter]');
      if (chip) {
        chip.parentElement.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        const f = chip.dataset.filter, scope = document.querySelector(chip.parentElement.dataset.target || '.gig-grid');
        scope?.querySelectorAll('[data-cat]').forEach(el => el.style.display = (f === 'all' || el.dataset.cat === f) ? '' : 'none');
      }

      // favorites
      const fav = e.target.closest('.fav');
      if (fav) { e.preventDefault(); const i = fav.querySelector('i'); i.classList.toggle('ph'); i.classList.toggle('ph-fill'); i.style.color = i.classList.contains('ph-fill') ? 'var(--orange)' : ''; }

      // slots & calendar
      const slot = e.target.closest('.slot');
      if (slot) { slot.parentElement.querySelectorAll('.slot').forEach(s => s.classList.remove('sel')); slot.classList.add('sel'); }
      const day = e.target.closest('.cal button');
      if (day) { day.parentElement.querySelectorAll('button').forEach(s => s.classList.remove('sel')); day.classList.add('sel'); }
    });

    initPage(document);
  });
})();
