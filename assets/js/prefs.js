/* Teenlancers — theme (light/dark) + language (ar/en) with runtime translation */
(function () {
  const root = document.documentElement;
  const get = (k) => { try { return localStorage.getItem('tl_' + k); } catch (e) { return null; } };
  const set = (k, v) => { try { localStorage.setItem('tl_' + k, v); } catch (e) {} };
  const lang = () => (root.lang === 'en' ? 'en' : 'ar');
  const DICT = window.TL_EN || {};
  const norm = (s) => s.replace(/\s+/g, ' ').trim();
  const ATTRS = ['placeholder', 'title', 'aria-label', 'data-toast', 'data-desc', 'data-title', 'alt'];
  const ORIG = new WeakMap(); // text node -> original arabic
  let observer = null, busy = false;

  function tr(s) {
    const k = norm(s);
    if (!k) return null;
    if (DICT[k]) return DICT[k];
    // try patterns with numbers: replace digits sequence with {n}
    const nums = [];
    const pk = k.replace(/[\d][\d,.]*/g, (m) => { nums.push(m); return '{n}'; });
    if (nums.length && DICT[pk]) { let i = 0; return DICT[pk].replace(/\{n\}/g, () => nums[i++]); }
    return null;
  }
  function translateNode(n) {
    if (n.nodeType === 3) {
      const p = n.parentElement;
      if (!p || p.closest('script,style,[data-no-i18n],.ph,.ph-fill,.ph-bold,code')) return;
      const orig = ORIG.has(n) ? ORIG.get(n) : n.nodeValue;
      if (!/[\u0600-\u06FF]/.test(orig)) return;
      if (lang() === 'en') {
        const t = tr(orig);
        if (t) { if (!ORIG.has(n)) ORIG.set(n, orig); const lead = orig.match(/^\s*/)[0], trail = orig.match(/\s*$/)[0]; n.nodeValue = lead + t + trail; }
      } else if (ORIG.has(n)) { n.nodeValue = ORIG.get(n); }
      return;
    }
    if (n.nodeType !== 1) return;
    for (const a of ATTRS) {
      if (!n.hasAttribute(a)) continue;
      const key = 'data-i18n-' + a;
      const orig = n.getAttribute(key) || n.getAttribute(a);
      if (!/[\u0600-\u06FF]/.test(orig)) continue;
      if (lang() === 'en') { const t = tr(orig); if (t) { n.setAttribute(key, orig); n.setAttribute(a, t); } }
      else if (n.hasAttribute(key)) n.setAttribute(a, orig);
    }
  }
  function walk(rootEl) {
    if (!rootEl) return;
    if (rootEl.nodeType === 3) return translateNode(rootEl);
    translateNode(rootEl);
    const it = document.createTreeWalker(rootEl, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let n; while ((n = it.nextNode())) translateNode(n);
  }
  function apply(el) {
    busy = true;
    walk(el || document.body);
    const t = document.querySelector('title'); if (t) walk(t);
    busy = false;
  }
  function watch() {
    if (observer) return;
    observer = new MutationObserver((ms) => {
      if (busy || lang() !== 'en') return;
      busy = true;
      for (const m of ms) {
        if (m.type === 'characterData') { if (!ORIG.has(m.target)) translateNode(m.target); continue; }
        m.addedNodes.forEach((n) => walk(n));
      }
      busy = false;
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  function setLang(l, animate) {
    set('lang', l);
    root.lang = l; root.dir = l === 'en' ? 'ltr' : 'rtl';
    window.tlUI && tlUI.redrawDates && tlUI.redrawDates();
    apply(document.body);
    if (l === 'en') watch();
    document.querySelectorAll('.lang-btn span').forEach((s) => { s.textContent = l === 'en' ? 'ع' : 'EN'; });
    document.querySelectorAll('.lang-btn').forEach((b) => b.setAttribute('aria-label', l === 'en' ? 'التبديل للعربية' : 'Switch to English'));
    window.tlMovePill && setTimeout(() => tlMovePill(true), 30);
    if (animate) { document.body.animate([{ opacity: .4, filter: 'blur(3px)' }, { opacity: 1, filter: 'none' }], { duration: 380, easing: 'cubic-bezier(.32,.72,0,1)' }); }
  }
  function setTheme(t, animate) {
    set('theme', t);
    if (animate) { root.classList.add('theme-anim'); setTimeout(() => root.classList.remove('theme-anim'), 450); }
    root.dataset.theme = t;
    document.querySelectorAll('.theme-btn i').forEach((i) => { i.className = t === 'dark' ? 'ph ph-sun' : 'ph ph-moon'; });
    const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = t === 'dark' ? '#0B0C10' : '#F6F3EC';
  }
  function controls() {
    return `<button class="theme-btn" type="button" data-no-i18n aria-label="Theme"><i class="ph ${root.dataset.theme === 'dark' ? 'ph-sun' : 'ph-moon'}"></i></button><span class="sep"></span><button class="lang-btn" type="button" data-no-i18n><i class="ph ph-globe"></i><span>${lang() === 'en' ? 'ع' : 'EN'}</span></button>`;
  }
  function mount() {
    const spots = [...document.querySelectorAll('[data-prefs]')];
    const na = document.querySelector('.nav-actions');
    if (na && !na.querySelector('.prefs')) { const d = document.createElement('div'); d.className = 'prefs'; na.prepend(d); spots.push(d); }
    const am = document.querySelector('.auth-main');
    if (am && !am.querySelector('.prefs')) { const d = document.createElement('div'); d.className = 'prefs auth-prefs'; am.prepend(d); spots.push(d); }
    const gc = document.querySelector('.gc'); // guardian page
    if (gc && !document.querySelector('.prefs')) { const nb = document.querySelector('.navbar'); if (nb) { const d = document.createElement('div'); d.className = 'prefs'; nb.appendChild(d); spots.push(d); } }
    spots.forEach((s) => { if (!s.innerHTML.trim()) s.innerHTML = controls(); });
  }
  document.addEventListener('click', (e) => {
    if (e.target.closest('.theme-btn')) setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
    if (e.target.closest('.lang-btn')) setLang(lang() === 'en' ? 'ar' : 'en', true);
  });
  window.tlI18n = { apply: (el) => { if (lang() === 'en') apply(el); }, setLang, setTheme, t: (s) => (lang() === 'en' ? tr(s) || s : s) };

  function boot() {
    mount();
    setTheme(root.dataset.theme || 'light');
    if (lang() === 'en') { setLang('en'); }
    root.classList.remove('i18n-pending');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
