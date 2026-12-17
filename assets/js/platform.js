/* Teenlancers — platform features: video player, learning flow, quiz, reviews, community, settings, filters */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const toast = (t, i) => window.tlToast && tlToast(t, i);
  const fmt = (s) => { s = Math.max(0, Math.floor(s || 0)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const store = {
    get(k, d) { try { const v = localStorage.getItem('tl_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('tl_' + k, JSON.stringify(v)); } catch (e) {} },
  };

  /* ---------------- Video player ---------------- */
  function player(box) {
    if (box.dataset.ready) return box._api; box.dataset.ready = '1';
    const v = $('video', box);
    v.playsInline = true; v.preload = 'metadata';
    box.insertAdjacentHTML('beforeend', `
      <div class="vp-title">${esc(box.dataset.title || '')}</div>
      <button class="vp-big" aria-label="تشغيل"><i class="ph-fill ph-play"></i></button>
      <div class="vp-bar">
        <div class="vp-prog" role="slider" aria-label="تقدم الفيديو" tabindex="0"><div class="vp-buf"></div><div class="vp-fill"></div></div>
        <div class="vp-row">
          <button class="vp-play" aria-label="تشغيل/إيقاف"><i class="ph-fill ph-play"></i></button>
          <button class="vp-back" aria-label="رجوع 10 ثواني"><i class="ph ph-arrow-counter-clockwise"></i></button>
          <button class="vp-fwd" aria-label="تقديم 10 ثواني"><i class="ph ph-arrow-clockwise"></i></button>
          <button class="vp-mute" aria-label="الصوت"><i class="ph-fill ph-speaker-high"></i></button>
          <span class="vp-time">0:00 / 0:00</span><span class="vp-sp"></span>
          <button class="vp-speed" aria-label="السرعة">1x</button>
          <button class="vp-cc" aria-label="ترجمة"><i class="ph ph-closed-captioning"></i></button>
          <button class="vp-pip" aria-label="صورة داخل صورة"><i class="ph ph-picture-in-picture"></i></button>
          <button class="vp-fs" aria-label="ملء الشاشة"><i class="ph ph-corners-out"></i></button>
        </div>
      </div>
      <div class="vp-end"><div class="cat-ic"><i class="ph-bold ph-check"></i></div><b style="font-size:20px">أحسنت! خلصت الدرس</b><div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center"><button class="btn btn-light btn-sm vp-replay"><i class="ph ph-arrow-counter-clockwise"></i>إعادة</button><button class="btn btn-amber btn-sm vp-next">الدرس التالي<i class="ph ph-arrow-left"></i></button></div></div>`);
    const fill = $('.vp-fill', box), buf = $('.vp-buf', box), time = $('.vp-time', box), prog = $('.vp-prog', box);
    const playI = $('.vp-play i', box), muteI = $('.vp-mute i', box);
    const speeds = [1, 1.25, 1.5, 2, 0.75];
    let idleT;
    const sync = () => {
      const d = v.duration || 0;
      fill.style.width = d ? (v.currentTime / d * 100) + '%' : '0';
      time.textContent = `${fmt(v.currentTime)} / ${fmt(d)}`;
      if (v.buffered.length) buf.style.width = (v.buffered.end(v.buffered.length - 1) / (d || 1) * 100) + '%';
    };
    const toggle = () => { if (v.paused) { box.classList.remove('ended'); v.play().catch(() => {}); } else v.pause(); };
    v.addEventListener('play', () => { box.classList.add('playing'); playI.className = 'ph-fill ph-pause'; poke(); });
    v.addEventListener('pause', () => { box.classList.remove('playing', 'idle'); playI.className = 'ph-fill ph-play'; });
    v.addEventListener('timeupdate', sync); v.addEventListener('loadedmetadata', sync); v.addEventListener('progress', sync);
    v.addEventListener('ended', () => { box.classList.add('ended'); box.dispatchEvent(new CustomEvent('lesson-ended', { bubbles: true })); });
    v.addEventListener('click', toggle);
    $('.vp-big', box).addEventListener('click', toggle);
    $('.vp-play', box).addEventListener('click', toggle);
    $('.vp-back', box).addEventListener('click', () => { v.currentTime = Math.max(0, v.currentTime - 10); });
    $('.vp-fwd', box).addEventListener('click', () => { v.currentTime = Math.min(v.duration || 0, v.currentTime + 10); });
    $('.vp-mute', box).addEventListener('click', () => { v.muted = !v.muted; muteI.className = v.muted ? 'ph-fill ph-speaker-slash' : 'ph-fill ph-speaker-high'; });
    $('.vp-speed', box).addEventListener('click', (e) => { const i = (speeds.indexOf(v.playbackRate) + 1) % speeds.length; v.playbackRate = speeds[i]; e.currentTarget.textContent = speeds[i] + 'x'; });
    $('.vp-cc', box).addEventListener('click', (e) => { e.currentTarget.classList.toggle('on'); toast(e.currentTarget.classList.contains('on') ? 'الترجمة العربية مفعّلة' : 'الترجمة متوقفة', 'ph-closed-captioning'); });
    $('.vp-pip', box).addEventListener('click', () => { if (document.pictureInPictureEnabled) (document.pictureInPictureElement ? document.exitPictureInPicture() : v.requestPictureInPicture()).catch(() => toast('الخاصية غير مدعومة هنا', 'ph-info')); else toast('الخاصية غير مدعومة هنا', 'ph-info'); });
    $('.vp-fs', box).addEventListener('click', () => { (document.fullscreenElement ? document.exitFullscreen() : box.requestFullscreen()).catch(() => toast('ملء الشاشة غير متاح هنا', 'ph-info')); });
    $('.vp-replay', box).addEventListener('click', () => { v.currentTime = 0; box.classList.remove('ended'); v.play().catch(() => {}); });
    $('.vp-next', box).addEventListener('click', () => box.dispatchEvent(new CustomEvent('lesson-next', { bubbles: true })));
    const seek = (e) => { const r = prog.getBoundingClientRect(); const p = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); v.currentTime = p * (v.duration || 0); sync(); };
    let drag = false;
    prog.addEventListener('pointerdown', (e) => { drag = true; prog.setPointerCapture(e.pointerId); seek(e); });
    prog.addEventListener('pointermove', (e) => drag && seek(e));
    prog.addEventListener('pointerup', () => { drag = false; });
    prog.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') v.currentTime += 5; if (e.key === 'ArrowLeft') v.currentTime -= 5; });
    const poke = () => { box.classList.remove('idle'); clearTimeout(idleT); idleT = setTimeout(() => !v.paused && box.classList.add('idle'), 2200); };
    box.addEventListener('pointermove', poke);
    box.tabIndex = 0;
    box.addEventListener('keydown', (e) => { if (e.target !== box) return; if (e.key === ' ' || e.key === 'k') { e.preventDefault(); toggle(); } if (e.key === 'f') $('.vp-fs', box).click(); if (e.key === 'm') $('.vp-mute', box).click(); });
    box._api = { load(src, poster, title) { v.pause(); box.classList.remove('ended', 'playing'); v.src = src; if (poster) v.poster = poster; $('.vp-title', box).textContent = title || ''; v.load(); sync(); }, play() { v.play().catch(() => {}); }, video: v };
    return box._api;
  }

  /* ---------------- Learn page ---------------- */
  function learn(root) {
    const page = $('.learn', root); if (!page || page.dataset.ready) return; page.dataset.ready = '1';
    const items = $$('.ls-list .lesson', page);
    const done = new Set(store.get('done_' + page.dataset.course, []));
    const vp = player($('.vplayer', page));
    const prog = () => {
      items.forEach((it) => it.classList.toggle('done', done.has(it.dataset.id)));
      const pct = Math.round(done.size / items.length * 100);
      $$('[data-course-pct]', root).forEach((el) => { el.textContent = pct + '%'; });
      $$('[data-course-bar]', root).forEach((el) => { el.style.width = pct + '%'; });
      $$('[data-done-count]', root).forEach((el) => { el.textContent = `${done.size} من ${items.length}`; });
    };
    const open = (it) => {
      items.forEach((x) => x.classList.toggle('active', x === it));
      const type = it.dataset.type;
      $$('.lpanel', page).forEach((p) => p.classList.toggle('active', p.dataset.panel === type));
      $('[data-lesson-title]', page).textContent = it.dataset.title;
      $('[data-lesson-meta]', page).textContent = it.querySelector('small')?.textContent || '';
      if (type === 'video') { vp.load(it.dataset.src, it.dataset.poster, it.dataset.title); }
      if (type === 'quiz') resetQuiz($('.quiz', page));
      page.dataset.current = it.dataset.id;
      if (matchMedia('(max-width:1100px)').matches) page.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    const next = () => { const i = items.findIndex((x) => x.dataset.id === page.dataset.current); if (items[i + 1]) open(items[i + 1]); else toast('مبروك! خلصت كل دروس الكورس', 'ph-confetti'); };
    const complete = () => { done.add(page.dataset.current); store.set('done_' + page.dataset.course, [...done]); prog(); };
    items.forEach((it) => it.addEventListener('click', () => open(it)));
    page.addEventListener('lesson-ended', complete);
    page.addEventListener('lesson-next', next);
    $$('[data-mark-done]', page).forEach((b) => b.addEventListener('click', () => { complete(); toast('تم تعليم الدرس كمكتمل'); next(); }));
    $$('[data-next-lesson]', page).forEach((b) => b.addEventListener('click', next));
    page.addEventListener('quiz-passed', complete);
    // notes
    const nf = $('#note-form', page);
    if (nf) nf.addEventListener('submit', (e) => { e.preventDefault(); const i = $('input', nf); if (!i.value.trim()) return; const t = fmt(vp.video.currentTime); $('#notes', page).insertAdjacentHTML('afterbegin', `<div class="note-item"><b>${t}</b><span>${esc(i.value)}</span></div>`); i.value = ''; toast('تم حفظ الملاحظة'); });
    const qf = $('#qa-form', page);
    if (qf) qf.addEventListener('submit', (e) => { e.preventDefault(); const i = $('input', qf); if (!i.value.trim()) return; $('#qa-list', page).insertAdjacentHTML('afterbegin', `<div class="cmt"><div class="avatar av-sm av-blue">ي</div><div class="bubble"><b>يوسف.dev <span class="badge" style="font-size:11px">الآن</span></b>${esc(i.value)}</div></div>`); i.value = ''; toast('تم نشر سؤالك، المدرب هيرد قريبًا'); });
    prog();
    const startId = location.hash.slice(1);
    open(items.find((x) => x.dataset.id === startId) || items.find((x) => !done.has(x.dataset.id)) || items[0]);
  }

  /* ---------------- Quiz ---------------- */
  function resetQuiz(q) {
    if (!q) return;
    q._i = 0; q._score = 0;
    $$('.q-item', q).forEach((it, k) => { it.classList.toggle('active', k === 0); it.dataset.answered = ''; $$('.q-opt', it).forEach((o) => o.className = 'q-opt'); $('.q-explain', it)?.classList.add('hidden'); });
    $('.q-result', q).classList.add('hidden');
    $('.q-check', q).classList.remove('hidden'); $('.q-check', q).disabled = true;
    $('.q-nextq', q).classList.add('hidden');
    $('[data-q-count]', q).textContent = `السؤال 1 من ${$$('.q-item', q).length}`;
    $('[data-q-bar]', q).style.width = '0%';
  }
  function quiz(root) {
    $$('.quiz', root).forEach((q) => {
      if (q.dataset.ready) return; q.dataset.ready = '1';
      const items = $$('.q-item', q);
      resetQuiz(q);
      q.addEventListener('click', (e) => {
        const o = e.target.closest('.q-opt');
        const cur = items[q._i];
        if (o && !cur.dataset.answered) { $$('.q-opt', cur).forEach((x) => x.classList.toggle('picked', x === o)); $('.q-check', q).disabled = false; }
        if (e.target.closest('.q-check')) {
          const p = $('.q-opt.picked', cur); if (!p) return;
          cur.dataset.answered = '1';
          const right = p.dataset.correct !== undefined;
          if (right) q._score++;
          $$('.q-opt', cur).forEach((x) => { if (x.dataset.correct !== undefined) x.classList.add('right'); });
          if (!right) p.classList.add('wrong');
          $('.q-explain', cur)?.classList.remove('hidden');
          $('.q-check', q).classList.add('hidden'); $('.q-nextq', q).classList.remove('hidden');
          $('.q-nextq', q).innerHTML = q._i === items.length - 1 ? 'عرض النتيجة<i class="ph ph-flag-checkered"></i>' : 'السؤال التالي<i class="ph ph-arrow-left"></i>';
          $('[data-q-bar]', q).style.width = ((q._i + 1) / items.length * 100) + '%';
        }
        if (e.target.closest('.q-nextq')) {
          if (q._i < items.length - 1) {
            items[q._i].classList.remove('active'); q._i++; items[q._i].classList.add('active');
            $('.q-check', q).classList.remove('hidden'); $('.q-check', q).disabled = true; $('.q-nextq', q).classList.add('hidden');
            $('[data-q-count]', q).textContent = `السؤال ${q._i + 1} من ${items.length}`;
          } else {
            items[q._i].classList.remove('active');
            const pct = Math.round(q._score / items.length * 100);
            const r = $('.q-result', q); r.classList.remove('hidden');
            $('.ring-prog', r).style.setProperty('--p', pct); $('.ring-prog b', r).textContent = pct + '%';
            $('[data-q-msg]', r).textContent = pct >= 70 ? `ممتاز! جاوبت ${q._score} من ${items.length} صح ونجحت في الاختبار` : `جاوبت ${q._score} من ${items.length}. محتاج 70% للنجاح، جرّب تاني`;
            $('[data-q-icon]', r).className = pct >= 70 ? 'ph-fill ph-trophy' : 'ph-fill ph-arrow-counter-clockwise';
            $('.q-nextq', q).classList.add('hidden');
            if (pct >= 70) q.dispatchEvent(new CustomEvent('quiz-passed', { bubbles: true }));
          }
        }
        if (e.target.closest('.q-retry')) resetQuiz(q);
      });
    });
  }

  /* ---------------- Reviews ---------------- */
  function reviews(root) {
    $$('.review-form', root).forEach((f) => {
      if (f.dataset.ready) return; f.dataset.ready = '1';
      let val = 0;
      const btns = $$('.star-input button', f);
      const paint = (n) => btns.forEach((b) => b.classList.toggle('on', +b.dataset.v <= n));
      btns.forEach((b) => { b.addEventListener('mouseenter', () => paint(+b.dataset.v)); b.addEventListener('click', () => { val = +b.dataset.v; paint(val); }); });
      $('.star-input', f).addEventListener('mouseleave', () => paint(val));
      f.addEventListener('submit', (e) => {
        e.preventDefault();
        const t = $('textarea', f).value.trim();
        if (!val) return toast('اختار عدد النجوم الأول', 'ph-star');
        const stars = '<i class="ph-fill ph-star"></i>'.repeat(val) + '<i class="ph ph-star"></i>'.repeat(5 - val);
        $('.rv-list', root)?.insertAdjacentHTML('afterbegin', `<div class="rv"><div class="rv-head"><div class="avatar av-sm av-blue">ي</div><div><b style="font-size:14px">يوسف.dev</b><div class="stars" style="font-size:13px">${stars}</div></div><small class="muted" style="margin-inline-start:auto">الآن</small></div><p class="muted" style="font-size:14px">${esc(t || 'كورس مفيد جدًا.')}</p></div>`);
        $('textarea', f).value = ''; val = 0; paint(0); toast('شكرًا! تم نشر تقييمك');
      });
    });
  }

  /* ---------------- Course detail: promo ---------------- */
  function promo(root) {
    $$('.promo-box .vplayer', root).forEach((box) => {
      const api = player(box);
      const v = api.video;
      if (box.dataset.autoplay !== undefined && !box.dataset.started) {
        box.dataset.started = '1'; v.muted = true; v.loop = true;
        $('.vp-mute i', box).className = 'ph-fill ph-speaker-slash';
        v.play().catch(() => {});
      }
    });
    $$('[data-unmute-promo]', root).forEach((b) => b.addEventListener('click', () => { const box = $('.promo-box .vplayer', root); const v = box._api.video; v.loop = false; v.muted = false; v.currentTime = 0; $('.vp-mute i', box).className = 'ph-fill ph-speaker-high'; v.play().catch(() => {}); box.scrollIntoView({ behavior: 'smooth', block: 'center' }); }));
  }

  /* ---------------- Filters (search + chips + select) ---------------- */
  function filters(root) {
    $$('[data-filter-scope]', root).forEach((bar) => {
      if (bar.dataset.ready) return; bar.dataset.ready = '1';
      const scope = $(bar.dataset.filterScope, root) || $(bar.dataset.filterScope);
      const state = { q: '', cat: 'all', level: 'all' };
      const apply = () => {
        let n = 0;
        $$('[data-item]', scope).forEach((el) => {
          const ok = (state.cat === 'all' || el.dataset.cat === state.cat) && (state.level === 'all' || el.dataset.level === state.level) && (!state.q || el.textContent.toLowerCase().includes(state.q));
          el.style.display = ok ? '' : 'none'; if (ok) n++;
        });
        const c = $('[data-result-count]', root); if (c) c.textContent = n;
        const em = $('[data-empty]', root); if (em) em.classList.toggle('hidden', n > 0);
      };
      $('input[type=search]', bar)?.addEventListener('input', (e) => { state.q = e.target.value.trim().toLowerCase(); apply(); });
      bar.addEventListener('click', (e) => { const c = e.target.closest('[data-cat-chip]'); if (!c) return; $$('[data-cat-chip]', bar).forEach((x) => x.classList.toggle('active', x === c)); state.cat = c.dataset.catChip; apply(); });
      $('select[data-level]', bar)?.addEventListener('change', (e) => { state.level = e.target.value; apply(); });
    });
  }

  /* ---------------- Community ---------------- */
  const ME = { n: 'يوسف.dev', i: 'ي', c: 'av-blue' };
  function postHTML(p) {
    return `<article class="post" data-topic="${esc(p.topic)}">
      <div class="post-head"><div class="avatar ${p.c}">${esc(p.i)}</div><div class="grow"><b>${esc(p.n)}<span class="grad-badge" style="font-size:10.5px;padding:2px 8px"><img src="assets/img/logo-mark.png" alt="">3C</span></b><small>${esc(p.t)} · <span class="badge" style="font-size:11px;padding:2px 9px">${esc(p.topicLabel)}</span></small></div><button class="icon-btn" style="width:34px;height:34px" aria-label="خيارات" data-toast="تم الإبلاغ عن المنشور لفريق المنصة"><i class="ph ph-dots-three"></i></button></div>
      <div class="post-body">${esc(p.body)}</div>${p.extra || ''}
      <div class="post-actions"><button class="pa" data-like><i class="ph ph-heart"></i><span>${p.likes || 0}</span></button><button class="pa" data-cmt><i class="ph ph-chat-circle"></i><span>${p.cmts || 0}</span></button><button class="pa" data-toast="تم نسخ رابط المنشور"><i class="ph ph-share-fat"></i>مشاركة</button><button class="pa pa-end" data-save aria-label="حفظ"><i class="ph ph-bookmark-simple"></i></button></div>
      <div class="comments"><div class="cmt-list"></div><form class="cmt-form"><div class="avatar av-sm ${ME.c}">${ME.i}</div><input class="input" placeholder="اكتب تعليق..."><button class="btn btn-dark btn-sm" style="width:42px;padding:0" aria-label="إرسال"><i class="ph-fill ph-paper-plane-right" style="transform:scaleX(-1)"></i></button></form></div>
    </article>`;
  }
  function community(root) {
    const feed = $('#feed', root); if (!feed || feed.dataset.ready) return; feed.dataset.ready = '1';
    const comp = $('.composer', root);
    let topic = 'general', extra = '';
    const labels = { general: 'عام', showcase: 'عرض مشروع', question: 'سؤال', tips: 'نصائح', jobs: 'فرص' };
    $$('[data-topic-pick]', comp).forEach((b) => b.addEventListener('click', () => { $$('[data-topic-pick]', comp).forEach((x) => x.classList.toggle('active', x === b)); topic = b.dataset.topicPick; }));
    $$('[data-attach]', comp).forEach((b) => b.addEventListener('click', () => {
      const k = b.dataset.attach; const on = !b.classList.contains('on');
      $$('[data-attach]', comp).forEach((x) => x.classList.remove('on')); extra = '';
      $('#attach-preview', comp).innerHTML = '';
      if (!on) return; b.classList.add('on');
      if (k === 'code') $('#attach-preview', comp).innerHTML = '<textarea class="textarea" id="code-in" dir="ltr" style="min-height:90px;font-family:ui-monospace,monospace;font-size:13px;margin-top:10px" placeholder="// الصق الكود هنا"></textarea>';
      if (k === 'poll') $('#attach-preview', comp).innerHTML = '<div style="display:grid;gap:8px;margin-top:10px"><input class="input poll-in" placeholder="الاختيار الأول"><input class="input poll-in" placeholder="الاختيار الثاني"><input class="input poll-in" placeholder="الاختيار الثالث (اختياري)"></div>';
      if (k === 'image') { const f = document.createElement('input'); f.type = 'file'; f.accept = 'image/*'; f.onchange = () => { const file = f.files[0]; if (!file) return; const url = URL.createObjectURL(file); $('#attach-preview', comp).innerHTML = `<div class="post-media" style="margin-top:10px"><img src="${url}" alt="" style="max-height:260px;width:100%;object-fit:cover"></div>`; comp._img = url; }; f.click(); }
    }));
    $('[data-publish]', comp).addEventListener('click', () => {
      const ta = $('textarea', comp); const body = ta.value.trim();
      if (!body) { ta.focus(); return toast('اكتب حاجة الأول', 'ph-pencil-simple'); }
      if (/(\+?\d[\d\s-]{7,})|([\w.+-]+@[\w-]+\.[\w.]+)|(wa\.me|t\.me|whatsapp|واتس)/i.test(body)) return toast('ممنوع مشاركة أرقام أو إيميلات أو روابط تواصل خارجية', 'ph-shield-warning');
      let ex = '';
      const code = $('#code-in', comp)?.value.trim(); if (code) ex = `<pre class="post-code">${esc(code)}</pre>`;
      const polls = $$('.poll-in', comp).map((i) => i.value.trim()).filter(Boolean);
      if (polls.length >= 2) ex = `<div class="poll">${polls.map((o) => `<button><span class="bar"></span><span>${esc(o)}</span><span class="pct"></span></button>`).join('')}</div>`;
      if (comp._img && $('#attach-preview img', comp)) ex = `<div class="post-media"><img src="${comp._img}" alt="" style="width:100%;max-height:420px;object-fit:cover"></div>`;
      feed.insertAdjacentHTML('afterbegin', postHTML({ ...ME, t: 'الآن', topic, topicLabel: labels[topic], body, extra: ex }));
      ta.value = ''; $('#attach-preview', comp).innerHTML = ''; comp._img = null; $$('[data-attach]', comp).forEach((x) => x.classList.remove('on'));
      toast('تم نشر منشورك في المجتمع');
    });
    feed.addEventListener('click', (e) => {
      const like = e.target.closest('[data-like]');
      if (like) { const s = $('span', like); const on = like.classList.toggle('liked'); $('i', like).className = on ? 'ph-fill ph-heart' : 'ph ph-heart'; s.textContent = +s.textContent + (on ? 1 : -1); }
      const c = e.target.closest('[data-cmt]');
      if (c) { const box = c.closest('.post').querySelector('.comments'); box.classList.toggle('open'); if (box.classList.contains('open')) $('input', box).focus(); }
      const sv = e.target.closest('[data-save]');
      if (sv) { const on = sv.classList.toggle('saved'); $('i', sv).className = on ? 'ph-fill ph-bookmark-simple' : 'ph ph-bookmark-simple'; toast(on ? 'تم حفظ المنشور' : 'تم إلغاء الحفظ', 'ph-bookmark-simple'); }
      const pb = e.target.closest('.poll button');
      if (pb) {
        const poll = pb.parentElement; poll.classList.add('voted'); pb.classList.add('mine');
        const bs = $$('button', poll); const votes = bs.map(() => 5 + Math.floor(Math.random() * 30)); votes[bs.indexOf(pb)] += 12;
        const tot = votes.reduce((a, b) => a + b, 0);
        bs.forEach((b, i) => { const p = Math.round(votes[i] / tot * 100); $('.bar', b).style.width = p + '%'; $('.pct', b).textContent = p + '%'; });
      }
      const fol = e.target.closest('[data-follow]');
      if (fol) { const on = fol.classList.toggle('btn-dark'); fol.classList.toggle('btn-light', !on); fol.innerHTML = on ? '<i class="ph ph-check"></i>متابَع' : '<i class="ph ph-user-plus"></i>متابعة'; }
    });
    feed.addEventListener('submit', (e) => {
      const f = e.target.closest('.cmt-form'); if (!f) return; e.preventDefault();
      const i = $('input', f); if (!i.value.trim()) return;
      $('.cmt-list', f.parentElement).insertAdjacentHTML('beforeend', `<div class="cmt"><div class="avatar av-sm ${ME.c}">${ME.i}</div><div class="bubble"><b>${ME.n}</b>${esc(i.value)}</div></div>`);
      const cnt = f.closest('.post').querySelector('[data-cmt] span'); cnt.textContent = +cnt.textContent + 1; i.value = '';
    });
    $$('[data-feed-tab]', root).forEach((b) => b.addEventListener('click', () => {
      $$('[data-feed-tab]', root).forEach((x) => x.classList.toggle('active', x === b));
      const t = b.dataset.feedTab;
      $$('.post', feed).forEach((p) => { p.style.display = t === 'all' || p.dataset.topic === t ? '' : 'none'; });
    }));
    $$('[data-follow]', root).forEach((b) => b.addEventListener('click', () => { const on = b.classList.toggle('btn-dark'); b.classList.toggle('btn-light', !on); b.innerHTML = on ? '<i class="ph ph-check"></i>متابَع' : '<i class="ph ph-user-plus"></i>متابعة'; }));
  }

  /* ---------------- Settings ---------------- */
  function settings(root) {
    const ls = $('#lang-select', root);
    if (ls && !ls.dataset.ready) {
      ls.dataset.ready = '1';
      ls.value = document.documentElement.lang === 'en' ? 'en' : 'ar'; ls.dispatchEvent(new Event('change'));
      ls.addEventListener('change', () => { const want = ls.value; if ((document.documentElement.lang === 'en' ? 'en' : 'ar') !== want) window.tlI18n && tlI18n.setLang(want, true); });
      let saved = null; try { saved = localStorage.getItem('tl_theme_mode'); } catch (e) {}
      const cur = saved || document.documentElement.dataset.theme || 'light';
      const r = $(`input[name=theme][value="${cur}"]`, root); if (r) r.checked = true;
      $$('input[name=theme]', root).forEach((i) => i.addEventListener('change', () => {
        let t = i.value; try { localStorage.setItem('tl_theme_mode', t); } catch (e) {}
        if (t === 'system') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        window.tlI18n && tlI18n.setTheme(t, true); toast(i.value === 'dark' ? 'تم تفعيل الوضع الداكن' : i.value === 'light' ? 'تم تفعيل الوضع الفاتح' : 'المظهر حسب الجهاز', 'ph-palette');
      }));
    }
    const av = $('#avatar-file', root); if (!av || av.dataset.ready) return; av.dataset.ready = '1';
    av.addEventListener('change', () => { const f = av.files[0]; if (!f) return; const url = URL.createObjectURL(f); const el = $('#avatar-preview', root); el.style.backgroundImage = `url(${url})`; el.textContent = ''; toast('تم تحديث الصورة'); });
    const bio = $('#bio', root), cnt = $('#bio-count', root);
    if (bio && cnt) { const u = () => { cnt.textContent = `${bio.value.length}/300`; }; bio.addEventListener('input', u); u(); }
    $$('[data-pw]', root).forEach((i) => i.addEventListener('input', () => {
      const v = i.value; let s = 0; if (v.length >= 8) s++; if (/[A-Z]/.test(v) && /[a-z]/.test(v)) s++; if (/\d/.test(v)) s++; if (/[^\w]/.test(v)) s++;
      const bar = $('#pw-bar', root); bar.style.width = (s * 25) + '%'; bar.style.background = ['var(--red)', 'var(--orange)', 'var(--amber)', 'var(--green)', '#14945A'][s];
      $('#pw-lbl', root).textContent = ['ضعيفة جدًا', 'ضعيفة', 'متوسطة', 'قوية', 'قوية جدًا'][s];
    }));
    $$('[data-revoke]', root).forEach((b) => b.addEventListener('click', () => { b.closest('.set-row').style.opacity = .4; b.disabled = true; b.textContent = 'تم'; toast('تم تسجيل الخروج من الجهاز'); }));
  }

  /* ---------------- Notifications ---------------- */
  function notifications(root) {
    const list = $('#notif-list', root); if (!list || list.dataset.ready) return; list.dataset.ready = '1';
    const count = () => { const n = $$('.notif.unread', list).length; $$('[data-unread]', root).forEach((e) => { e.textContent = n; }); };
    list.addEventListener('click', (e) => { const n = e.target.closest('.notif'); if (n) { n.classList.remove('unread'); count(); } });
    $('[data-read-all]', root)?.addEventListener('click', () => { $$('.notif', list).forEach((n) => n.classList.remove('unread')); count(); toast('تم تعليم الكل كمقروء'); });
    $$('[data-ntab]', root).forEach((b) => b.addEventListener('click', () => { $$('[data-ntab]', root).forEach((x) => x.classList.toggle('active', x === b)); const t = b.dataset.ntab; $$('.notif', list).forEach((n) => { n.style.display = t === 'all' || n.dataset.kind === t || (t === 'unread' && n.classList.contains('unread')) ? '' : 'none'; }); }));
    count();
  }

  /* ---------------- Landing / blog motion ---------------- */
  function landing(root) {
    if (document.body.dataset.landingReady) return;
    const isPublic = !document.body.dataset.role;
    if (!isPublic) return;
    document.body.dataset.landingReady = '1';
    // hero product preview: tilts upright as you scroll (like Apple)
    const hp = $('#hero-preview .hp-frame');
    if (hp && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const tilt = () => { const r = hp.getBoundingClientRect(); const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * .9))); hp.style.setProperty('--tilt', (14 * (1 - p)).toFixed(2) + 'deg'); hp.style.setProperty('--sc', (.94 + .06 * p).toFixed(3)); };
      addEventListener('scroll', tilt, { passive: true }); tilt();
    }
    // reading progress + toc
    const bar = $('.read-progress span');
    const links = $$('.toc a');
    const heads = links.map((a) => $(a.getAttribute('href'))).filter(Boolean);
    if (bar || links.length) {
      const onScroll = () => {
        const h = document.documentElement; const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
        if (bar) bar.style.width = (p * 100) + '%';
        let cur = 0; heads.forEach((el, i) => { if (el.getBoundingClientRect().top < 160) cur = i; });
        links.forEach((a, i) => a.classList.toggle('on', i === cur));
      };
      addEventListener('scroll', onScroll, { passive: true }); onScroll();
    }
    // blog search
    const bs = $('#blog-search');
    if (bs) bs.addEventListener('input', () => { const q = bs.value.trim().toLowerCase(); $$('#blog-grid .bcard').forEach((c) => { c.style.display = !q || c.textContent.toLowerCase().includes(q) ? '' : 'none'; }); });
  }

  function market(root) {
    const ms = $('#market-search', root); if (!ms || ms.dataset.ready) return; ms.dataset.ready = '1';
    ms.addEventListener('input', () => { const q = ms.value.trim().toLowerCase(); $$('#gig-grid .gig', root).forEach((g) => { g.style.display = !q || g.textContent.toLowerCase().includes(q) ? '' : 'none'; }); });
  }

  function init(root = document) {
    $$('.vplayer', root).forEach((b) => { if (!b.closest('.learn') && !b.closest('.promo-box')) player(b); });
    landing(root); market(root); learn(root); quiz(root); reviews(root); promo(root); filters(root); community(root); settings(root); notifications(root);
  }
  window.tlPlatform = { init };
  document.addEventListener('DOMContentLoaded', () => init(document));
})();
