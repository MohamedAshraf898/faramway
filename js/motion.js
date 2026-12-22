/* Reusable motion: reveals, marquees, the lens, the pinned intro, cursor. */
(() => {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  const S = window.SITE, { img } = window.UI, M = window.MOTION = {};
  const $ = (q, c = document) => c.querySelector(q), $$ = (q, c = document) => [...c.querySelectorAll(q)];
  M.still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  M.fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const wide = () => innerWidth >= 1180;
  const io = 'power4.inOut', out = 'power4.out';

  /* Lines rise out of a mask when they enter the screen. */
  M.lines = root => $$('[data-lines]', root).forEach(el => {
    if (M.still) return;
    SplitText.create(el, { type: 'lines', mask: 'lines', autoSplit: true, aria: 'none', onSplit: s => {
      s.masks.forEach(m => { m.style.paddingBottom = '.12em'; m.style.marginBottom = '-.12em'; });
      return gsap.from(s.lines, { yPercent: 125, duration: 1.1, stagger: .08, ease: out, scrollTrigger: { trigger: el, start: 'top 94%', once: true } }); } });
  });
  M.common = root => {
    M.lines(root);
    if (M.still) return;
    $$('[data-rule]', root).forEach(e => gsap.from(e, { scaleX: 0, duration: 1.4, ease: io, scrollTrigger: { trigger: e, start: 'top 95%', once: true } }));
    $$('[data-rise-on]', root).forEach(e => gsap.from(e.firstChild, { yPercent: 110, duration: 1.1, ease: out, scrollTrigger: { trigger: e, start: 'top 92%', once: true } }));
    $$('[data-par]', root).forEach(e => gsap.fromTo($('img', e), { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: e, scrub: true } }));
    $$('.mark.line:not(.pmark .mark)', root).forEach(e => gsap.to($$('.draw', e), { strokeDashoffset: 0, duration: 2, ease: io, scrollTrigger: { trigger: e, start: 'top 85%', once: true } }));
  };

  /* First words on a page. */
  M.enter = root => {
    if (M.still) return;
    const h = $$('[data-rise] .mask>span, .chero .mask>span, .head .ln', root).filter(e => !e.closest('.lens'));
    if (h.length) gsap.from(h, { yPercent: 105, duration: 1.2, stagger: .09, ease: out, clearProps: 'transform' });
    const c = $$('.cap', root); if (c.length) gsap.from(c, { autoAlpha: 0, y: 16, duration: 1, delay: .5, ease: out });
    const s = $$('.srow', root); if (s.length) gsap.from(s, { yPercent: 60, autoAlpha: 0, duration: 1, stagger: .07, delay: .35, ease: out, clearProps: 'all' });
    const g = $$('.wgrid .card', root).slice(0, 2).concat($$('.lrow', root)); if (g.length) gsap.from(g, { y: 60, autoAlpha: 0, duration: 1, stagger: .05, delay: .25, ease: out, clearProps: 'all' });
    const p = $('.chero img', root); if (p) gsap.from(p, { scale: 1.15, duration: 1.8, ease: out });
  };

  /* A word that blurs away letter by letter and is replaced. */
  M.swap = root => {
    const els = $$('[data-swap]', root); if (!els.length) return;
    const list = JSON.parse(els[0].dataset.swap); let i = 0;
    const put = (e, w) => { e.innerHTML = list.length < 2 ? `<b>${w}</b>` : [...w].map(c => `<b>${c}</b>`).join(''); };
    els.forEach(e => { e.setAttribute('aria-label', list.join(', ')); e.setAttribute('role', 'text'); put(e, list[0]); });
    if (M.still || list.length < 2) return;
    const step = () => {
      i = (i + 1) % list.length;
      const all = q => els.map(e => $$(q, e));
      all('b').forEach(l => gsap.to(l, { filter: 'blur(14px)', autoAlpha: 0, duration: .55, stagger: .035, ease: 'power2.in' }));
      M.later(1.0, () => { els.forEach(e => put(e, list[i]));
        all('b').forEach(l => gsap.from(l, { filter: 'blur(14px)', autoAlpha: 0, duration: .7, stagger: .045, ease: 'power2.out', clearProps: 'filter,opacity,visibility' })); });
      M.later(2.6, step);
    };
    M.later(2.2, step);
  };

  /* Endless rows. They slow to a stop under the pointer. */
  M.marquee = root => $$('[data-marquee]', root).forEach(e => {
    const t = $$('.track', e), dir = +e.dataset.marquee; let x = 0, v = 1, want = 1;
    if (e.classList.contains('strip')) { e.addEventListener('pointerenter', () => want = .0); e.addEventListener('pointerleave', () => want = 1); e.addEventListener('focusin', () => want = 0); e.addEventListener('focusout', () => want = 1); }
    if (M.still) return;
    M.tick((_, dt) => { if (!e.isConnected) return; const w = t[0].offsetWidth; if (!w) return; v += (want - v) * .06; x += dir * v * dt * (e.classList.contains('band') ? .09 : .045); x = ((x % w) + w) % w - w; t.forEach(k => k.style.transform = `translate3d(${x}px,0,0)`); });
  });

  /* Hero: a square window follows the pointer and shows a picture through the headline. */
  M.lens = root => {
    const st = $('.hero .stage', root), l = st && $('.lens', st); if (!l || !M.fine) return;
    const pics = S.lensPics, box = $('.lens-img', l); box.innerHTML = pics.map(n => img(n, '', 1)).join('');
    const im = $$('img', box); let k = 0, far = 0, tx = 0, ty = 0, x = 0, y = 0, s = 0, on = 0, W = 126; im.forEach((e, i) => e.style.opacity = i ? 0 : 1);
    const hd = $('.in .head', st);
    st.addEventListener('pointermove', e => { const r = st.getBoundingClientRect(), nx = e.clientX - r.left, ny = e.clientY - r.top; if (!s && !on) { x = nx; y = ny; }
      far += Math.hypot(nx - tx, ny - ty); tx = nx; ty = ny; if (far > 260) { far = 0; im[k].style.opacity = 0; k = (k + 1) % im.length; im[k].style.opacity = 1; }
      const b = hd.getBoundingClientRect(); on = Math.abs(e.clientX - innerWidth / 2) < 360 && e.clientY > b.top - 20 && e.clientY < b.bottom + 20 ? 1 : 0; });
    st.addEventListener('pointerleave', () => on = 0);
    M.tick(() => { if (!st.isConnected) return; x += (tx - x) * .14; y += (ty - y) * .14; s += (on - s) * .14; if (s < .004) s = 0; const q = W * s; l.style.clipPath = s ? `inset(${y - q}px ${st.offsetWidth - x - q}px ${st.offsetHeight - y - q}px ${x - q}px)` : 'inset(50%)'; box.style.transform = `translate(${x - W}px,${y - W}px)`; });
  };

  /* Home: brackets open around the moving picture, close again, then the work slides over them. */
  M.intro = root => {
    const sec = $('.intro', root); if (!sec) return;
    const med = $('.media', sec), tl = $$('.top .mask>span', sec), d = $('.desc .mask>span', sec), b = $$('.slot .b', sec);
    const full = () => Math.min(705, innerWidth * .5) * (wide() ? 1 : .84);
    if (M.still) { med.style.width = full() + 'px'; return; }
    gsap.set(tl, { yPercent: 110 }); gsap.set(d, { yPercent: 120 });
    ScrollTrigger.create({ trigger: sec, start: 'top 55%', onEnter: () => gsap.to(tl, { yPercent: 0, duration: 1.1, stagger: .09, ease: out, overwrite: true }), onLeaveBack: () => gsap.to(tl, { yPercent: 110, duration: .6, ease: 'power3.in', overwrite: true }) });
    ScrollTrigger.create({ trigger: sec, start: 'top 12%', onEnter: () => gsap.to(d, { yPercent: 0, duration: 1, ease: out, overwrite: true }), onLeaveBack: () => gsap.to(d, { yPercent: 120, duration: .5, overwrite: true }) });
    gsap.fromTo($$('.slot .a .half', sec), { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', ease: 'none', scrollTrigger: { trigger: sec, start: 'top 45%', end: 'top 12%', scrub: true } });
    gsap.fromTo(med, { width: 0 }, { width: full, ease: 'power2.inOut', immediateRender: true, scrollTrigger: { trigger: sec, start: 'top 45%', end: 'top top', scrub: true, invalidateOnRefresh: true } });
    const vh = () => innerHeight;
    gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + vh() * 1.45, scrub: true, invalidateOnRefresh: true } })
      .to({}, { duration: .3 })
      .fromTo(med, { width: full }, { width: 0, duration: .75, ease: 'power2.inOut', immediateRender: false })
      .to($('.top', sec), { clipPath: 'inset(0 0 100% 0)', yPercent: -18, duration: .3, ease: 'power2.in' }, '>-.1')
      .to($('.desc', sec), { autoAlpha: 0, duration: .15 }, '<')
      .to(b, { clipPath: 'inset(0 0 0% 0)', duration: .4, ease: 'none' }, '<');
    M.play(root);
  };

  /* Film cards roll through their own frames while on screen. */
  M.roll = root => $$('.fpic', root).forEach(e => { const im = $$('img', e); let i = 0, on = 0; im.forEach((x, k) => x.classList.toggle('on', !k)); if (im.length < 2 || M.still) return; im.forEach(x => x.loading = 'eager');
    new IntersectionObserver(v => on = v[v.length - 1].isIntersecting).observe(e); const nx = () => { if (on && im[(i + 1) % im.length].complete) { im[i].classList.remove('on'); i = (i + 1) % im.length; im[i].classList.add('on'); } M.later(1.15, nx); }; M.later(.6 + Math.random(), nx); });

  /* Film clips: silent, and only running while on screen. Still for visitors who ask for less motion. */
  M.play = root => $$('video:not([data-sound])', root).forEach(v => { v.muted = true; if (M.still) { v.removeAttribute('autoplay'); v.pause(); return; } new IntersectionObserver(e => { if (!v.isConnected) return; if (!e[e.length - 1].isIntersecting) v.pause(); else if (!v.ended) v.play().catch(() => { }); }).observe(v); });

  /* Pictures dropped on a pile, one after another. */
  M.pile = root => { const p = $('[data-pile]', root); if (!p) return; const n = S.pilePics; let i = 0;
    const add = () => { if (!p.isConnected) return; const r = p.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) { p.insertAdjacentHTML('beforeend', img(n[i++ % n.length], '', 1)); const e = p.lastChild; gsap.set(e, { left: 6 + Math.random() * (p.offsetWidth - 170), top: Math.random() * (p.offsetHeight - 190), rotation: -14 + Math.random() * 28 }); gsap.from(e, { autoAlpha: 0, scale: .8, duration: .5, ease: out }); gsap.to(e, { autoAlpha: 0, y: 40, delay: 2.4, duration: .7, ease: 'power2.in', onComplete: () => e.remove() }); } M.later(1.3, add); };
    if (M.still) p.innerHTML = `<img src="img/${S.pilePics[0]}-s.jpg" alt="" style="left:60px;top:20px;transform:rotate(-8deg)">`; else add(); };

  M.services = root => { const h = $('.svc-track h2', root); if (h && !M.still) gsap.from(h, { yPercent: 40, autoAlpha: 0, duration: 1.2, ease: out, scrollTrigger: { trigger: h.parentNode, start: 'top 85%', once: true } });
    if (!M.still && wide()) $$('.scard', root).forEach((c, i) => gsap.from(c, { y: 80 + i * 78, ease: 'none', scrollTrigger: { trigger: '.svc-cards', start: 'top bottom', end: 'top 20%', scrub: true } })); };

  M.process = root => { const p = $('.proc', root); if (!p) return; const bar = $('.bar i', p), dr = $$('.pmark .draw', p), fi = $$('.pmark .fill', p);
    if (M.still) { gsap.set(bar, { scaleY: 1 }); gsap.set(fi, { opacity: 1 }); return; }
    gsap.to(bar, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: p, start: 'top 60%', end: 'bottom 70%', scrub: true } });
    gsap.timeline({ scrollTrigger: { trigger: p, start: 'top 20%', end: 'bottom 80%', scrub: true } }).to(dr, { strokeDashoffset: 0, duration: .65, ease: 'none' }).fromTo(fi, { opacity: 1, clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: .35, ease: 'none' }); };

  M.about = root => { const b = $('.aimgin', root); if (!b) return; const n = S.aboutPics; b.innerHTML = n.map((k, i) => `<img src="img/${k}.jpg" alt="" style="position:absolute;inset:0;opacity:${i ? 0 : 1}">`).join(''); if (M.still) return; const im = $$('img', b); let i = 0; const nx = () => { im[i].style.opacity = 0; i = (i + 1) % im.length; im[i].style.opacity = 1; gsap.fromTo(im[i], { scale: 1.08 }, { scale: 1, duration: 1.8, ease: 'power1.out' }); M.later(1.7, nx); }; M.later(1.7, nx); };

  /* Work list: picture beside the pointer. */
  M.peek = root => { const L = $('.wlist', root); if (!L || !M.fine) return; const d = document.createElement('div'); d.className = 'peek'; root.append(d); let x = 0, y = 0, tx = 0, ty = 0;
    L.addEventListener('pointerover', e => { const r = e.target.closest('.lrow'); if (!r) return; d.innerHTML = img(r.dataset.peek, '', 1); d.classList.add('on'); }); L.addEventListener('pointerleave', () => d.classList.remove('on'));
    L.addEventListener('pointermove', e => { tx = e.clientX + 24; ty = e.clientY + 24; if (tx + 300 > innerWidth) tx -= 350; if (ty + 210 > innerHeight) ty -= 260; }); M.tick(() => { x += (tx - x) * .16; y += (ty - y) * .16; d.style.transform = `translate(${x}px,${y}px)`; }); };

  /* Archive: an endless wall. Drag, scroll or use the arrow keys. */
  M.archive = root => { const a = $('[data-archive]', root); if (!a) return; const pl = $('.plane', a), ce = $('.acenter', a), sm = !wide(), k = sm ? .5 : 1, TW = 2600 * k, TH = 1700 * k;
    const spot = [[-.434, -.244, 468, 290], [.133, -.29, 348, 260], [.38, -.4, 262, 330], [-.488, .23, 302, 302], [.146, .392, 410, 300], [-.16, .43, 300, 220], [-.86, -.05, 400, 300], [.62, .03, 420, 320], [.86, -.33, 300, 380], [.9, .42, 340, 260], [-.8, .52, 380, 280], [-.85, -.48, 280, 340]];
    const names = S.archiveTiles; pl.insertAdjacentHTML('beforeend', names.map((n, i) => { const s = spot[i % spot.length]; return `<div class="atile" style="width:${s[2] * (sm ? .56 : 1)}px;height:${s[3] * (sm ? .56 : 1)}px">${img(n, 'Archived piece ' + (i + 1), 1)}</div>`; }).join(''));
    const T = $$('.atile', pl).map((e, i) => { const s = spot[i % spot.length]; return { e, x: s[0] * 1440 * (sm ? .42 : 1), y: s[1] * 900 * (sm ? .8 : 1), w: s[2], d: 1 + (i % 3) * .12 }; });
    let x = 0, y = 0, tx = 0, ty = 0, dn = null; const wrap = (v, n) => ((v + n / 2) % n + n) % n - n / 2;
    a.tabIndex = 0; a.setAttribute('aria-label', 'Archive wall. Drag or use arrow keys to move around.');
    a.addEventListener('pointerdown', e => { dn = [e.clientX, e.clientY]; a.setPointerCapture(e.pointerId); a.classList.add('drag'); }); a.addEventListener('pointermove', e => { if (!dn) return; tx += (e.clientX - dn[0]) * 1.4; ty += (e.clientY - dn[1]) * 1.4; dn = [e.clientX, e.clientY]; }); ['pointerup', 'pointercancel'].forEach(t => a.addEventListener(t, () => { dn = null; a.classList.remove('drag'); }));
    a.addEventListener('wheel', e => { e.preventDefault(); tx -= e.deltaX; ty -= e.deltaY; }, { passive: false }); a.addEventListener('keydown', e => { const s = { ArrowLeft: [160, 0], ArrowRight: [-160, 0], ArrowUp: [0, 160], ArrowDown: [0, -160] }[e.key]; if (s) { e.preventDefault(); tx += s[0]; ty += s[1]; } });
    const put = () => { x += (tx - x) * .09; y += (ty - y) * .09; const cx = innerWidth / 2, cy = a.offsetHeight / 2; T.forEach(t => t.e.style.transform = `translate3d(${cx + wrap(t.x + x * t.d, TW)}px,${cy + wrap(t.y + y * t.d, TH)}px,0)`); ce.style.transform = `translate3d(${cx + wrap(x * .8, TW * 1.1)}px,${cy + wrap(y * .8, TH * 1.1) - ce.offsetHeight / 2}px,0)`; };
    put(); M.tick(put); if (!M.still) gsap.from(T.map(t => t.e.firstChild), { scale: 1.3, autoAlpha: 0, duration: 1.1, stagger: .05, ease: out }); };

  /* Per-page clean-up, so nothing keeps running after you leave a page. */
  let ticks = [], timers = [];
  M.tick = f => { gsap.ticker.add(f); ticks.push(f); }; M.later = (s, f) => timers.push(gsap.delayedCall(s, f));
  M.clear = () => { ticks.forEach(f => gsap.ticker.remove(f)); timers.forEach(t => t.kill()); ScrollTrigger.getAll().forEach(t => t.kill()); ticks = []; timers = []; };
  M.page = root => { [M.play, M.roll, M.intro, M.services, M.process, M.common, M.swap, M.lens, M.pile, M.about, M.peek, M.archive].forEach(f => f(root)); };

  M.cursor = () => { if (!M.fine || M.still) return; const c = $('#cursor'), t = $('span', c); let x = 0, y = 0, tx = 0, ty = 0, on = 0; addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; if (!on) { on = 1; x = tx; y = ty; c.style.opacity = 1; } const k = e.target.closest?.('.see .card, .next, .slide'), d = e.target.closest?.('.archive'); c.classList.toggle('tag', !!(k || d)); if (k || d) t.textContent = d ? S.ui.drag : S.ui.view; });
    gsap.ticker.add(() => { x += (tx - x) * .2; y += (ty - y) * .2; c.style.transform = `translate(${x}px,${y}px)`; }); };

  M.loader = async () => { const l = $('#loader'); if (M.still) return; l.innerHTML = window.PAGES.loader(); l.classList.add('on'); const n = $('.count', l), H = innerWidth < 1180 ? [120, 8] : [201, 19], tiles = $$('.tile', l), hf = $$('.half', l);
    await Promise.race([Promise.all([document.fonts.ready, ...$$('img', l).map(i => i.decode().catch(() => { }))]), new Promise(r => setTimeout(r, 2500))]);
    const fit = innerWidth < 700 ? 1 : 4, o = { v: 0 };
    await gsap.timeline().from(hf, { clipPath: 'inset(0 0 100% 0)', duration: .7, ease: io }).to(o, { v: 100, duration: 2, ease: 'power2.inOut', onUpdate: () => n.textContent = Math.round(o.v) + '%' }, 0)
      .to(tiles.slice(0, fit), { width: H[0], marginRight: 0, duration: .9, stagger: .22, ease: io }, .45).to(n, { autoAlpha: 0, duration: .2 }, '>.15')
      .to(tiles.slice(0, fit), { width: 0, marginRight: -H[1], duration: .75, stagger: { each: .05, from: 'edges' }, ease: io }, '<').to(hf, { clipPath: 'inset(100% 0 0% 0)', duration: .5, ease: io }, '>-.15');
    gsap.to(l, { clipPath: 'inset(0 0 100% 0)', duration: .8, ease: io, onComplete: () => l.remove() }); };
})();
