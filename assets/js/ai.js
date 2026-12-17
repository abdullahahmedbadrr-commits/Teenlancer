/* Teenlancers AI — in-dashboard assistant (demo: template-based answers, no data leaves the page) */
(function () {
  const en = () => document.documentElement.lang === 'en';
  const L = (ar, e) => (en() ? e : ar);
  const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const role = () => document.body.dataset.activeRole || document.body.dataset.role || 'teen';

  const PROMPTS = {
    teen: [
      ['gig', 'ph-storefront', 'اكتبلي وصف خدمة', 'Write a service description'],
      ['price', 'ph-coins', 'اقترح سعر لخدمتي', 'Suggest a price for my service'],
      ['proposal', 'ph-paper-plane-tilt', 'اكتبلي Proposal', 'Write me a proposal'],
      ['course', 'ph-graduation-cap', 'أنهي كورس يناسبني؟', 'Which course fits me?'],
      ['profile', 'ph-user-circle', 'حسّن بروفايلي', 'Improve my profile'],
    ],
    client: [
      ['brief', 'ph-note-pencil', 'اكتبلي وصف طلب', 'Write a request brief'],
      ['budget', 'ph-coins', 'إيه الميزانية المناسبة؟', 'What budget should I set?'],
      ['talent', 'ph-users', 'رشحلي مواهب', 'Recommend talent'],
    ],
    admin: [
      ['summary', 'ph-chart-line-up', 'لخصلي أداء الأسبوع', 'Summarize this week'],
      ['reports', 'ph-flag', 'إيه البلاغات المهمة؟', 'Which reports are urgent?'],
      ['review', 'ph-check-square-offset', 'راجعلي الخدمات المعلّقة', 'Review pending services'],
    ],
  };

  const ANSWERS = {
    gig: () => ({ t: L('ده وصف مقترح لخدمة Landing Page، عدّله على حسب شغلك:', 'Here is a suggested Landing Page service description — tweak it to fit your work:'),
      card: L('هعملك Landing Page سريعة ومتجاوبة تجيبلك عملاء.\n\n• تصميم عصري يعرض منتجك بوضوح\n• متجاوبة مع الموبايل والتابلت\n• فورم تواصل وربط Google Analytics\n• تسليم الكود كامل مع شرح النشر',
        "I'll build you a fast, responsive landing page that brings you customers.\n\n• Modern design that presents your product clearly\n• Works on mobile and tablet\n• Contact form and Google Analytics setup\n• Full code handover with a deployment guide"),
      act: ['create-gig.html', L('استخدمه في خدمة جديدة', 'Use it in a new service')] }),
    price: () => ({ t: L('بناءً على 38 تقييم وخدمات مشابهة في السوق، ده التسعير المقترح:', 'Based on your 38 reviews and similar services in the marketplace, here is a suggested pricing:'),
      card: L('الأساسية (Basic): 750 ج · صفحة واحدة · 3 أيام\nالمتوسطة (Standard): 1,400 ج · تصميم مخصص · 5 أيام\nالمميزة (Premium): 2,500 ج · React ولوحة تعديل · 7 أيام', 'Basic: EGP 750 · One page · 3 days\nStandard: EGP 1,400 · Custom design · 5 days\nPremium: EGP 2,500 · React + editing panel · 7 days'),
      act: ['create-gig.html', L('طبّق الأسعار', 'Apply these prices')] }),
    proposal: () => ({ t: L('ده Proposal قصير لطلب «متجر إلكتروني لمحل ملابس»:', 'Here is a short proposal for the "Clothing store e-commerce" request:'),
      card: L('أهلًا! قريت طلبك وفاهم إنك محتاج متجر سريع وسهل في الإدارة.\nنفذت متاجر مشابهة (شوف Portfolio)، واقتراحي 3 مراحل:\n1) التصميم (4 أيام)  2) البرمجة (7 أيام)  3) الإطلاق (3 أيام)\nالتكلفة 3,200 ج ومعاها شهر دعم مجاني.',
        "Hi! I read your request and understand you need a fast, easy-to-manage store.\nI've built similar stores (see my Portfolio). I suggest 3 milestones:\n1) Design (4 days)  2) Development (7 days)  3) Launch (3 days)\nTotal EGP 3,200, with one month of free support."),
      act: ['jobs.html', L('افتح الطلبات', 'Open requests')] }),
    course: () => ({ t: L('على حسب مهاراتك (React، HTML) وهدفك إنك تكسب من الفريلانس، أرشحلك:', 'Based on your skills (React, HTML) and your goal to earn from freelancing, I recommend:'),
      card: L('1. التسعير والتفاوض مع العملاء · 3 ساعات\n2. React للمبتدئين · 8 ساعات\n3. الويبينار القادم: السبت 6:00 م', '1. Pricing and negotiating with clients · 3 hours\n2. React for beginners · 8 hours\n3. Next webinar: Saturday 6:00 PM'),
      act: ['courses.html', L('شوف الكورسات', 'View courses')] }),
    profile: () => ({ t: L('بروفايلك مكتمل 68%. 3 حاجات هتفرق جدًا:', 'Your profile is 68% complete. 3 things will make a big difference:'),
      card: L('• أضف 3 مشاريع للـ Portfolio بصور واضحة\n• اكتب نبذة بتبدأ بالنتيجة اللي بتقدمها\n• ضيف مهارة Tailwind و Next.js (مطلوبين جدًا)', '• Add 3 Portfolio projects with clear images\n• Write a bio that starts with the result you deliver\n• Add Tailwind and Next.js skills (in high demand)'),
      act: ['settings.html', L('عدّل البروفايل', 'Edit profile')] }),
    brief: () => ({ t: L('ده وصف طلب واضح هيجيبلك عروض أحسن:', 'Here is a clear brief that will get you better proposals:'),
      card: L('محتاجين متجر إلكتروني لمحل ملابس صغير:\n• عرض 50 منتج بالمقاسات والألوان\n• سلة شراء ودفع أونلاين\n• لوحة تحكم لإضافة المنتجات\nالتسليم خلال 14 يوم على 3 مراحل.', 'We need an online store for a small clothing shop:\n• Show 50 products with sizes and colors\n• Cart and online payment\n• Dashboard to add products\nDelivery within 14 days in 3 milestones.'),
      act: ['post-job.html', L('انشر الطلب', 'Post the request')] }),
    budget: () => ({ t: L('متوسط الأسعار في السوق لمتجر إلكتروني بسيط:', 'Average marketplace prices for a simple online store:'),
      card: L('2,500 – 4,000 ج · مدة 10–14 يوم\nالمواهب الأعلى تقييمًا بتطلب في المتوسط 3,400 ج.', 'EGP 2,500 – 4,000 · 10–14 days\nTop-rated talent ask EGP 3,400 on average.'),
      act: ['post-job.html', L('حدد الميزانية', 'Set the budget')] }),
    talent: () => ({ t: L('أنسب 3 مواهب لطلبك الحالي:', 'The best 3 matches for your current request:'),
      card: L('يوسف.dev · تقييم 4.9 · 45 مشروع\nمريم Web · تقييم 4.9 · 26 مشروع\nزياد Py · تقييم 4.8 · 14 مشروع', 'Youssef.dev · 4.9 · 45 projects\nMariam Web · 4.9 · 26 projects\nZiad Py · 4.8 · 14 projects'),
      act: ['market.html?as=client', L('افتح السوق', 'Open the marketplace')] }),
    summary: () => ({ t: L('ملخص آخر 7 أيام:', 'Summary of the last 7 days:'),
      card: L('• 312 مستخدم جديد (+18%)\n• حجم معاملات 46K ج\n• Conversion الكورس 14.2%\n• 2 طلب دعم مفتوح، متوسط الرد ساعتين', '• 312 new users (+18%)\n• EGP 46K transaction volume\n• Course conversion 14.2%\n• 2 open support requests, 2h average response'),
      act: ['admin.html#overview', L('افتح التقارير', 'Open reports')] }),
    reports: () => ({ t: L('بلاغ واحد محتاج تصعيد فوري:', 'One report needs immediate escalation:'),
      card: L('«طلب تواصل خارج المنصة بشكل متكرر» ضد QuickApps Ltd · أولوية: سلامة طفل', '"Repeated requests to contact off-platform" against QuickApps Ltd · Priority: child safety'),
      act: ['admin.html#reports', L('افتح البلاغات', 'Open reports')] }),
    review: () => ({ t: L('في 8 عناصر معلّقة، و 1 فيهم الفلتر رصد فيه رابط خارجي.', 'There are 8 pending items, and the filter flagged an external link in 1 of them.'),
      card: L('«لعبة سباق 2D» · عمر Games · محتاجة مراجعة الوصف', '"2D racing game" · Omar Games · description needs review'),
      act: ['admin.html#moderation', L('افتح المراجعة', 'Open moderation')] }),
  };
  const FALLBACK = () => ({ t: L('أنا مساعد Teenlancers التجريبي. أقدر أساعدك تكتب وصف خدمة، تسعّر شغلك، تكتب Proposal، أو أرشحلك كورس. جرّب واحد من الاقتراحات تحت.', "I'm the Teenlancers demo assistant. I can help you write a service description, price your work, write a proposal, or recommend a course. Try one of the suggestions below.") });
  const KEYWORDS = [[/وصف|خدمة|gig|description|service/i, 'gig'], [/سعر|تسعير|price|pricing/i, 'price'], [/proposal|عرض|بروبوزال/i, 'proposal'], [/كورس|اتعلم|course|learn/i, 'course'], [/بروفايل|profile/i, 'profile'], [/ميزانية|budget/i, 'budget'], [/موهبة|مواهب|talent/i, 'talent'], [/ملخص|أداء|summary|week/i, 'summary'], [/بلاغ|report/i, 'reports']];

  function build() {
    if (document.getElementById('ai-panel') || !document.querySelector('.topbar')) return;
    const top = document.querySelector('.topbar [data-prefs]');
    const btn = document.createElement('button');
    btn.className = 'icon-btn ai-btn'; btn.setAttribute('data-ai-open', ''); btn.setAttribute('aria-label', 'Teenlancers AI');
    btn.innerHTML = '<i class="ph-fill ph-sparkle"></i>';
    top && top.parentNode.insertBefore(btn, top);
    const fab = document.createElement('button');
    fab.className = 'ai-fab'; fab.setAttribute('data-ai-open', ''); fab.setAttribute('aria-label', 'Teenlancers AI');
    fab.innerHTML = '<i class="ph-fill ph-sparkle"></i>';
    document.body.appendChild(fab);
    const p = document.createElement('aside');
    p.id = 'ai-panel'; p.className = 'ai-panel'; p.setAttribute('aria-label', 'Teenlancers AI');
    p.innerHTML = `
      <div class="ai-head"><div class="ai-logo"><i class="ph-fill ph-sparkle"></i></div><div style="flex:1"><b>Teenlancers AI</b><small data-no-i18n class="ai-sub"></small></div><button class="icon-btn" data-ai-close aria-label="close" style="width:36px;height:36px"><i class="ph ph-x"></i></button></div>
      <div class="ai-body" id="ai-body"></div>
      <div class="ai-chips" id="ai-chips" data-no-i18n></div>
      <form class="ai-input" id="ai-form" data-no-i18n><input id="ai-q" autocomplete="off"><button class="ai-send" aria-label="send"><i class="ph-fill ph-paper-plane-right"></i></button></form>
      <p class="ai-note" data-no-i18n></p>`;
    document.body.appendChild(p);
    refreshTexts(); greet();
    document.getElementById('ai-form').addEventListener('submit', (e) => { e.preventDefault(); const q = document.getElementById('ai-q'); const v = q.value.trim(); if (!v) return; q.value = ''; ask(v); });
  }
  function refreshTexts() {
    const p = document.getElementById('ai-panel'); if (!p) return;
    p.querySelector('.ai-sub').textContent = L('مساعدك الذكي للشغل والتعلم', 'Your smart assistant for work and learning');
    document.getElementById('ai-q').placeholder = L('اسأل أي حاجة...', 'Ask anything...');
    p.querySelector('.ai-note').textContent = L('نسخة تجريبية: الردود نماذج جاهزة للعرض.', 'Demo version: answers are prepared samples.');
    document.getElementById('ai-chips').innerHTML = (PROMPTS[role()] || PROMPTS.teen).map(([k, ic, a, e]) => `<button class="chip" data-ai-ask="${k}"><i class="ph ${ic}"></i>${esc(L(a, e))}</button>`).join('');
  }
  function bubble(html, who) {
    const b = document.createElement('div'); b.className = 'ai-msg ' + who; b.setAttribute('data-no-i18n', ''); b.innerHTML = html;
    const body = document.getElementById('ai-body'); body.appendChild(b); body.scrollTop = body.scrollHeight; return b;
  }
  function greet() {
    const name = role() === 'client' ? L('سارة', 'Sara') : role() === 'admin' ? L('أحمد', 'Ahmed') : L('يوسف', 'Youssef');
    document.getElementById('ai-body').innerHTML = '';
    bubble(`<b>${L('أهلًا', 'Hi')} ${name}</b><br>${L('أقدر أساعدك في إيه النهارده؟', 'How can I help you today?')}`, 'bot');
  }
  function typeInto(el, text, done) {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { el.textContent = text; return done && done(); }
    let i = 0; const step = () => { i = Math.min(text.length, i + 3); el.textContent = text.slice(0, i); document.getElementById('ai-body').scrollTop = 1e6; if (i < text.length) requestAnimationFrame(step); else done && done(); }; step();
  }
  function ask(q, key) {
    bubble(esc(q), 'me');
    const k = key || (KEYWORDS.find(([re]) => re.test(q)) || [])[1];
    const a = (ANSWERS[k] || FALLBACK)();
    const b = bubble('<span class="ai-typing"><i></i><i></i><i></i></span>', 'bot');
    setTimeout(() => {
      b.innerHTML = '<span class="ai-t"></span>';
      typeInto(b.querySelector('.ai-t'), a.t, () => {
        if (a.card) { const c = document.createElement('div'); c.className = 'ai-card'; c.textContent = a.card; b.appendChild(c);
          const row = document.createElement('div'); row.className = 'ai-actions';
          row.innerHTML = `<button class="btn btn-light btn-xs" data-ai-copy><i class="ph ph-copy"></i>${L('نسخ', 'Copy')}</button>` + (a.act ? `<a class="btn btn-dark btn-xs" href="${a.act[0]}">${esc(a.act[1])}<i class="ph ph-arrow-left"></i></a>` : '');
          b.appendChild(row); row.querySelector('[data-ai-copy]').addEventListener('click', () => { navigator.clipboard && navigator.clipboard.writeText(a.card).catch(() => {}); window.tlToast && tlToast(L('تم النسخ', 'Copied'), 'ph-copy'); });
          document.getElementById('ai-body').scrollTop = 1e6; }
      });
    }, 650);
  }
  const open = () => { build(); document.getElementById('ai-panel').classList.add('open'); document.body.classList.add('ai-open'); setTimeout(() => document.getElementById('ai-q')?.focus(), 250); };
  const close = () => { document.getElementById('ai-panel')?.classList.remove('open'); document.body.classList.remove('ai-open'); };
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-ai-open]')) { e.preventDefault(); const p = document.getElementById('ai-panel'); p && p.classList.contains('open') ? close() : open(); const pre = e.target.closest('[data-ai-open]').dataset.aiOpen; if (pre) setTimeout(() => ask(L(...labelOf(pre)), pre), 300); }
    if (e.target.closest('[data-ai-close]')) close();
    const c = e.target.closest('[data-ai-ask]'); if (c) ask(c.textContent.trim(), c.dataset.aiAsk);
    if (e.target.closest('.ai-panel a.btn')) close();
    // "Write with AI" helpers inside forms
    const w = e.target.closest('[data-ai-write]');
    if (w) {
      e.preventDefault();
      const ta = document.querySelector(w.dataset.aiWrite); const a = ANSWERS[w.dataset.aiKind]();
      if (!ta) return;
      w.classList.add('loading'); w.disabled = true;
      setTimeout(() => { ta.value = ''; let i = 0; const txt = a.card; const step = () => { i = Math.min(txt.length, i + 4); ta.value = txt.slice(0, i); if (i < txt.length) requestAnimationFrame(step); else { w.classList.remove('loading'); w.disabled = false; ta.dispatchEvent(new Event('input', { bubbles: true })); } }; step(); }, 500);
    }
  });
  function labelOf(k) { for (const r of Object.values(PROMPTS)) for (const p of r) if (p[0] === k) return [p[2], p[3]]; return ['', '']; }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k' && document.querySelector('.topbar')) { e.preventDefault(); open(); } });
  // keep texts in sync with language switches
  new MutationObserver(() => { if (document.getElementById('ai-panel')) { refreshTexts(); } }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
