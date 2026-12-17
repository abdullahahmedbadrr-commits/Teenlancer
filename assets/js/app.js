/* Teenlancers — shared UI logic */
(function () {
  const NAV = {
    teen: {
      label: 'حساب Teenager', name: 'يوسف أحمد', initials: 'ي', color: 'av-blue', sub: 'خريج 3C · تطوير المواقع',
      groups: [
        { title: 'الرئيسية', items: [
          ['teen-dashboard.html', 'ph-squares-four', 'لوحة التحكم'],
          ['jobs.html', 'ph-briefcase', 'الطلبات المتاحة', '12'],
          ['create-gig.html', 'ph-storefront', 'خدماتي'],
          ['contract.html', 'ph-handshake', 'العقود'],
          ['messages.html', 'ph-chats-circle', 'الرسائل', '3'],
        ]},
        { title: 'التعلم والنمو', items: [
          ['course.html', 'ph-video-camera', 'كورس الفريلانس'],
          ['consultations.html', 'ph-lightbulb', 'الاستشارات التقنية'],
        ]},
        { title: 'الحساب', items: [
          ['profile.html', 'ph-user-circle', 'بروفايلي العام'],
          ['guardian-consent.html', 'ph-shield-check', 'موافقة ولي الأمر'],
        ]},
      ],
      promo: { t: 'الجلسة القادمة من الكورس', p: 'السبت 19 ديسمبر · 6:00 م', a: 'احجز مكانك', h: 'course.html' },
      mobile: [['teen-dashboard.html','ph-squares-four','الرئيسية'],['jobs.html','ph-briefcase','الطلبات'],['contract.html','ph-handshake','العقود'],['messages.html','ph-chats-circle','الرسائل'],['course.html','ph-video-camera','الكورس']]
    },
    client: {
      label: 'حساب Client', name: 'سارة محمود', initials: 'س', color: 'av-orange', sub: 'شركة Nile Digital',
      groups: [
        { title: 'الرئيسية', items: [
          ['client-dashboard.html', 'ph-squares-four', 'لوحة التحكم'],
          ['post-job.html', 'ph-plus-circle', 'انشر طلبًا جديدًا'],
          ['marketplace.html', 'ph-magnifying-glass', 'تصفح المواهب'],
          ['contract.html?as=client', 'ph-handshake', 'العقود والمدفوعات'],
          ['messages.html?as=client', 'ph-chats-circle', 'الرسائل', '2'],
        ]},
      ],
      promo: { t: 'كل مدفوعاتك محمية', p: 'المبلغ محجوز في Escrow حتى تقبل التسليم.', a: 'كيف يعمل؟', h: 'index.html#safety' },
      mobile: [['client-dashboard.html','ph-squares-four','الرئيسية'],['post-job.html','ph-plus-circle','طلب جديد'],['marketplace.html','ph-magnifying-glass','المواهب'],['contract.html?as=client','ph-handshake','العقود'],['messages.html?as=client','ph-chats-circle','الرسائل']]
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
          ['admin.html#disputes', 'ph-scales', 'النزاعات', '2'],
        ]},
        { title: 'البرامج', items: [
          ['admin.html#course', 'ph-video-camera', 'الكورس'],
          ['admin.html#consult', 'ph-lightbulb', 'الاستشارات'],
          ['admin.html#offers', 'ph-megaphone', 'قواعد العروض'],
        ]},
        { title: 'النظام', items: [
          ['admin.html#reports', 'ph-flag', 'البلاغات والأمان', '5'],
          ['admin.html#audit', 'ph-clock-counter-clockwise', 'Audit Log'],
          ['admin.html#settings', 'ph-gear-six', 'الإعدادات'],
        ]},
      ],
      promo: null,
      mobile: [['admin.html#overview','ph-chart-pie-slice','نظرة'],['admin.html#users','ph-users-three','المستخدمين'],['admin.html#moderation','ph-check-square-offset','المراجعة'],['admin.html#disputes','ph-scales','النزاعات'],['admin.html#settings','ph-gear-six','الإعدادات']]
    }
  };

  function buildShell() {
    const body = document.body;
    const shared = ['contract.html','messages.html'].includes(body.dataset.page);
    let stored = null; try { stored = sessionStorage.getItem('tl_role'); } catch (e) {}
    const role = new URLSearchParams(location.search).get('as') || (shared && stored) || body.dataset.role;
    try { if (!shared) sessionStorage.setItem('tl_role', body.dataset.role); else sessionStorage.setItem('tl_role', role); } catch (e) {}
    if (!role || !NAV[role]) return;
    const cfg = NAV[role];
    const page = body.dataset.page || location.pathname.split('/').pop();
    const hash = location.hash;
    const isActive = (href) => {
      const [f0, h] = href.split('#'); const f = f0.split('?')[0];
      if (h) return f === page && (hash ? hash === '#' + h : h === 'overview');
      return f === page;
    };

    const groups = cfg.groups.map(g => `
      <div class="side-label">${g.title}</div>
      ${g.items.map(([h, ic, t, c]) => `<a href="${h}" class="${isActive(h) ? 'active' : ''}"><i class="ph ${ic}"></i>${t}${c ? `<span class="count">${c}</span>` : ''}</a>`).join('')}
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
      <button class="icon-btn" aria-label="الإشعارات" data-open="notif-modal"><i class="ph ph-bell"></i><span class="dot"></span></button>
      <a href="messages.html${role !== 'teen' ? '?as=' + role : ''}" class="icon-btn" aria-label="الرسائل"><i class="ph ph-chat-circle-dots"></i></a>
      <div class="user-pill"><div class="avatar av-sm ${cfg.color}">${cfg.initials}</div><span>${cfg.name}</span></div>`;

    const main = document.querySelector('.main');
    main.prepend(topbar);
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
      </div></div>`;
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

  document.addEventListener('DOMContentLoaded', () => {
    buildShell();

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

    // Generic tabs: [data-tabs] container with buttons[data-tab] → #id panels
    document.querySelectorAll('[data-tabs]').forEach(group => {
      group.addEventListener('click', e => {
        const b = e.target.closest('button[data-tab]'); if (!b) return;
        group.querySelectorAll('button[data-tab]').forEach(x => x.classList.toggle('active', x === b));
        const scope = document.querySelector(group.dataset.tabs) || document;
        scope.querySelectorAll(':scope > .tab-panel').forEach(p => p.classList.toggle('active', p.id === b.dataset.tab));
        if (group.dataset.hash !== undefined) history.replaceState(null, '', '#' + b.dataset.tab);
      });
    });

    // OTP auto-advance
    document.querySelectorAll('.otp').forEach(box => {
      const ins = [...box.querySelectorAll('input')];
      ins.forEach((inp, i) => {
        inp.addEventListener('input', () => { inp.value = inp.value.replace(/\D/g, '').slice(-1); if (inp.value && ins[i + 1]) ins[i + 1].focus(); });
        inp.addEventListener('keydown', e => { if (e.key === 'Backspace' && !inp.value && ins[i - 1]) ins[i - 1].focus(); });
      });
    });

    // Wizard
    document.querySelectorAll('[data-wizard]').forEach(wz => {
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
    const hashTabs = document.querySelector('[data-tabs][data-hash]');
    if (hashTabs) {
      const go = () => { const h = location.hash.slice(1); const b = hashTabs.querySelector(`[data-tab="${h}"]`); if (b) b.click(); document.querySelectorAll('.side-nav a, .mobile-nav a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === 'admin.html#' + (h || 'overview'))); };
      window.addEventListener('hashchange', go); go();
    }

    // Package tabs
    document.querySelectorAll('.pkg-tabs').forEach(t => {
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
    const chatForm = document.getElementById('chat-form');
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
    const roleTabs = document.querySelector('.role-tabs');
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
      };
      roleTabs.addEventListener('click', e => { const b = e.target.closest('.role-tab'); if (b) set(b.dataset.role); });
      const qs = new URLSearchParams(location.search).get('role') || location.hash.slice(1); set(meta[qs] ? qs : 'teen');
      form.addEventListener('submit', e => { e.preventDefault(); location.href = form.dataset.go; });
      document.querySelectorAll('[data-login-mode]').forEach(b => b.addEventListener('click', () => {
        document.querySelectorAll('[data-login-mode]').forEach(x => x.classList.toggle('active', x === b));
        document.getElementById('mode-email').classList.toggle('hidden', b.dataset.loginMode !== 'email');
        document.getElementById('mode-phone').classList.toggle('hidden', b.dataset.loginMode !== 'phone');
      }));
    }

    // Password visibility
    document.querySelectorAll('[data-eye]').forEach(b => b.addEventListener('click', () => {
      const i = b.parentElement.querySelector('input'); i.type = i.type === 'password' ? 'text' : 'password';
      b.querySelector('i').className = 'ph ' + (i.type === 'password' ? 'ph-eye' : 'ph-eye-slash');
    }));

    // Landing: audience tabs
    document.querySelectorAll('[data-aud]').forEach(b => b.addEventListener('click', () => {
      document.querySelectorAll('[data-aud]').forEach(x => x.classList.toggle('active', x === b));
      document.querySelectorAll('[data-aud-panel]').forEach(p => p.classList.toggle('hidden', p.dataset.audPanel !== b.dataset.aud));
    }));

    // Reveal on scroll
    const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.style.opacity = 1; en.target.style.transform = 'none'; io.unobserve(en.target); } }), { threshold: .12 }) : null;
    document.querySelectorAll('[data-reveal]').forEach(el => { if (!io) return; el.style.opacity = 0; el.style.transform = 'translateY(24px)'; el.style.transition = 'opacity .7s ease, transform .7s ease'; io.observe(el); });
  });
})();
