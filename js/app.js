/* Start-up, page changes, theme, menu, forms. */
(() => {
  const S = window.SITE, P = window.PAGES, M = window.MOTION, R = document.documentElement;
  const $ = (q, c = document) => c.querySelector(q), $$ = (q, c = document) => [...c.querySelectorAll(q)];
  const main = $('#main'), menu = $('#menu'), drawer = $('#drawer');
  let view = 'grid', lastFocus = null, first = true, busy = 0;

  const chrome = () => { $('#header').innerHTML = P.header(); menu.innerHTML = P.menu(); $('#footer').innerHTML = P.footer(); $('#dock').innerHTML = P.dock(); menuHover(); };
  const lenis = M.still ? null : new Lenis({ lerp: .11, wheelMultiplier: 1 });
  if (lenis) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
  const toTop = smooth => { if (!smooth) scrollTo(0, 0); return lenis ? lenis.scrollTo(0, { immediate: !smooth, force: true }) : scrollTo(0, 0); };

  /* ---- wordmark that always fits the width ---- */
  const fitWord = () => { const s = $('.fword svg'), t = $('text', s); t.setAttribute('font-size', 100); t.setAttribute('letter-spacing', -2); t.setAttribute('y', 0); const b = t.getComputedTextLength(); if (b) s.setAttribute('viewBox', `0 -82.5 ${b + 1} 84`); };

  /* ---- theme ---- */
  const paint = () => { const p = R.dataset.period; $$('[data-p]').forEach(b => b.setAttribute('aria-pressed', b.dataset.p === p)); };
  const setPeriod = (p, e) => { if (p === R.dataset.period) return; const go = () => { R.dataset.period = p; paint(); try { localStorage.setItem('period', p); } catch (_) { } };
    if (!document.startViewTransition || M.still) return go();
    const x = e?.clientX || innerWidth * .7, y = e?.clientY || 20, r = Math.max(x, innerWidth - x, innerHeight);
    R.classList.add('vt'); const t = document.startViewTransition(go); t.ready.then(() => R.animate({ clipPath: [`inset(${y}px ${innerWidth - x}px ${innerHeight - y}px ${x}px)`, `inset(${y - r}px ${innerWidth - x - r}px ${innerHeight - y - r}px ${x - r}px)`] }, { duration: 900, easing: 'cubic-bezier(.76,0,.24,1)', pseudoElement: '::view-transition-new(root)' })).catch(() => { }); t.finished.finally(() => R.classList.remove('vt')); };

  /* ---- clock ---- */
  const tick = () => { const o = { hour: '2-digit', minute: '2-digit', hour12: true, ...(S.timezone ? { timeZone: S.timezone } : {}) }, d = new Date(), z = new Intl.DateTimeFormat('en-US', { timeZoneName: 'short', ...(S.timezone ? { timeZone: S.timezone } : {}) }).formatToParts(d).find(p => p.type === 'timeZoneName').value; $('.clock time').textContent = new Intl.DateTimeFormat('en-US', o).format(d).replace(/\s?[AP]M/, '') + ' ' + z; };

  /* ---- menu ---- */
  const setMenu = o => { if (o === menu.classList.contains('open')) return; menu.classList.toggle('open', o); menu.inert = !o; menu.setAttribute('aria-hidden', !o); $('.hmenu').setAttribute('aria-expanded', o); o ? R.dataset.menu = 'open' : delete R.dataset.menu; if (o) { lastFocus = document.activeElement; lenis?.stop(); setTimeout(() => $('.mclose').focus({ preventScroll: true }), 60); } else { lenis?.start(); lastFocus?.focus?.({ preventScroll: true }); } main.inert = o; };
  const menuHover = () => $$('.menu nav a').forEach(a => ['pointerenter', 'focus'].forEach(t => a.addEventListener(t, () => { const im = $$('.mimgs img'), n = im[a.dataset.i], c = $('.mimgs .on'); if (n === c) return; im.forEach(i => i.classList.remove('was')); c.classList.replace('on', 'was'); n.classList.add('on'); n.parentNode.append(n); im.forEach(i => i.style.zIndex = i === n ? 2 : i === c ? 1 : 0); })));

  /* ---- service drawer ---- */
  const openService = i => { const was = drawer.classList.contains('open'); if (!was) lastFocus = document.activeElement; drawer.innerHTML = P.drawer(i); drawer.setAttribute('data-lenis-prevent', ''); drawer.inert = false; drawer.classList.add('open'); lenis?.stop(); $('.dclose', drawer).focus({ preventScroll: true }); if (!M.still) gsap.from([...drawer.querySelectorAll('h2,.d1,.d2,.dship,.dtalk')], { y: 40, autoAlpha: 0, duration: .9, stagger: .06, delay: was ? 0 : .35, ease: 'power4.out', clearProps: 'all' }); };
  const closeService = () => { if (!drawer.classList.contains('open')) return; drawer.classList.remove('open'); drawer.inert = true; lenis?.start(); lastFocus?.focus?.({ preventScroll: true }); };

  /* ---- work views ---- */
  const setView = v => { view = v; const w = $('.work'); if (!w) return; w.dataset.view = v; $$('[data-v]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v)); toTop(); ScrollTrigger.refresh(); M.enter(main); };

  /* ---- pages ---- */
  const route = () => { const h = location.hash.slice(1) || 'home'; return h.startsWith('case-') ? ['case', h.slice(5)] : [P[h] && /^(home|work|films|services|about|contact|archive)$/.test(h) ? h : 'home']; };
  const nameOf = n => n === 'home' ? S.full : n === 'archive' ? S.archive.title : (S.menu.find(m => m[0] === n) || [0, S.name])[1];
  const ground = () => { delete R.dataset.ground; if (R.dataset.page === 'archive') return; ScrollTrigger.create({ trigger: '#footer', start: 'top 62%', end: '+=99999', onEnter: () => R.dataset.ground = 'footer', onLeaveBack: () => { delete R.dataset.ground; } }); };
  const mount = (n, a) => { M.clear(); R.dataset.page = n; main.innerHTML = P[n](a); document.title = n === 'case' ? (S.projects.find(p => p.slug === a)?.name || 'Work') + ' | ' + S.name : n === 'home' ? S.full : nameOf(n) + ' | ' + S.name;
    toTop(); M.page(main); M.marquee(document); M.lines($('#footer')); ground(); if (n === 'work') { $('.work').dataset.view = view; $$('[data-v]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === view)); } if (n === 'contact') form(); fitWord(); lenis?.resize(); ScrollTrigger.refresh(); };
  let pendingService = null;
  const go = async () => { const id = ++busy, [n, a] = route(); closeService(); const viaMenu = menu.classList.contains('open');
    if (!first && !M.still && !viaMenu) await gsap.to(main, { autoAlpha: 0, y: -30, duration: .35, ease: 'power2.in' }); if (id !== busy) return;
    gsap.set(main, { clearProps: 'all' }); mount(n, a); if (viaMenu) { setMenu(false); } if (!first) main.focus({ preventScroll: true }); M.enter(main); first = false; if (pendingService != null) { const s = pendingService; pendingService = null; setTimeout(() => openService(s), 500); } };
  addEventListener('hashchange', go);

  document.addEventListener('click', e => {
    const t = e.target.closest('a,button'); if (!t) return;
    /* On his own domain the film plays right here. Inside Claude outside players are blocked, so the link opens Vimeo. */
    if (t.dataset.film && !/claude|anthropic/.test(location.hostname + document.referrer)) { e.preventDefault(); const box = t.querySelector('.fpic'), f = document.createElement('iframe'); f.src = `https://player.vimeo.com/video/${t.dataset.film}?autoplay=1&title=0&byline=0&portrait=0`; f.allow = 'autoplay; fullscreen; picture-in-picture'; f.title = t.querySelector('b').textContent; document.querySelectorAll('.fpic iframe').forEach(x => x.remove()); return box.append(f); }
    if (t.dataset.p) return setPeriod(t.dataset.p, e); if (t.dataset.v) return setView(t.dataset.v);
    if (t.matches('.hmenu')) return setMenu(true); if (t.matches('.mclose')) return setMenu(false); if (t.matches('.dclose')) return closeService();
    if (t.matches('[data-top]')) { e.preventDefault(); return toTop(true); } if (t.matches('.skip')) { e.preventDefault(); return main.focus(); }
    if (t.dataset.service != null) { if (t.matches('.scard')) { pendingService = t.dataset.service; return; } return openService(t.dataset.service); }
    const h = t.getAttribute('href'); if (h && h[0] === '#' && h === (location.hash || '#home')) { e.preventDefault(); closeService(); setMenu(false); toTop(true); }
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeService(); setMenu(false); } });

  /* ---- contact: opens the visitor's own mail app, nothing is sent from here ---- */
  const form = () => { const f = $('#contact-form'), st = $('.status', f); f.addEventListener('submit', e => { e.preventDefault(); let bad = null; $$('input,textarea', f).forEach(i => { const no = !i.checkValidity() || !i.value.trim(); i.parentNode.classList.toggle('bad', no); i.setAttribute('aria-invalid', no); if (no && !bad) bad = i; }); if (bad) { st.textContent = S.ui.bad; return bad.focus(); }
    const v = k => f.elements[k].value.trim(); const body = `${v('message')}\n\n${v('first')} ${v('last')}\n${v('email')}`; const a = document.createElement('a'); a.href = `mailto:${S.email}?subject=${encodeURIComponent(v('subject') || S.ui.hello)}&body=${encodeURIComponent(body)}`; a.click(); st.textContent = `${S.ui.sent} ${S.email}`; }); };

  let rw = innerWidth; addEventListener('resize', () => { fitWord(); if ((rw < 1180) !== (innerWidth < 1180)) { const y = scrollY; mount(...route()); lenis ? lenis.scrollTo(y, { immediate: true }) : scrollTo(0, y); } rw = innerWidth; });
  /* WhatsApp strip: appears once you start reading, steps aside at the footer. */
  const dock = $('#dock'), dockCheck = () => { const on = scrollY > innerHeight * .9 && R.dataset.page !== 'contact' && $('#footer').getBoundingClientRect().top > innerHeight * .9; dock.classList.toggle('on', on); dock.inert = !on; };
  addEventListener('scroll', dockCheck, { passive: true }); addEventListener('hashchange', dockCheck);
  history.scrollRestoration = 'manual';

  /* ---- start ---- */
  chrome(); tick(); setInterval(tick, 10000); paint(); M.cursor();
  (async () => { const intro = route()[0] === 'home'; if (intro) { lenis?.stop(); const r = M.loader(); await r; lenis?.start(); } await Promise.race([document.fonts.load('20px Display'), new Promise(r => setTimeout(r, 1500))]); await go(); })();
})();
