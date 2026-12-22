/* HTML for every page. No content here: that is in content.js */
(() => {
  const S = window.SITE;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const roman = ['I', 'II', 'III', 'IV', 'V', 'VI'];
  const glyph = 'M0 0H86V46H42V78H75V121H42V201H0Z';
  const outline = 'M.5.5H85.5V46H42V78H75V121H42V200.5H.5Z';
  const half = (c = '') => `<svg class="half ${c}" viewBox="0 0 86 201" aria-hidden="true"><path d="${glyph}" fill="currentColor"/></svg>`;
  const mark = (c = '') => `<span class="mark ${c}" aria-hidden="true">${half()}${half('flip')}</span>`;
  const markLine = (c = '') => `<span class="mark line ${c}" aria-hidden="true">${['', 'flip'].map(f => `<svg class="half ${f}" viewBox="-1 -1 88 203"><path class="ghost" d="${outline}"/><path class="fill" d="${glyph}"/><path class="draw" pathLength="1" d="${outline}"/></svg>`).join('')}</span>`;
  const img = (n, a = '', small, c = '') => `<img class="${c}" src="img/${n}${small ? '-s' : ''}.jpg" alt="${esc(a)}" loading="${small ? 'eager' : 'lazy'}" decoding="async" draggable="false">`;
  const chip = (t, c = '') => `<span class="chip ${c}">${esc(t)}</span>`;
  const roll = t => `<span class="roll"><span data-t="${esc(t)}">${esc(t)}</span></span>`;
  const link = (t, h, c = '') => `<a class="ulink ${c}" href="${h}"${/^http/.test(h) ? ' target="_blank" rel="noopener"' : ''}>${roll(t)}</a>`;
  const note = (l, b = '', c = '') => `<div class="note ${c}"><span class="label10 dot" data-lines>${esc(l)}</span>${b ? `<p data-lines>${esc(b)}</p>` : ''}</div>`;
  const words = (list) => `<span class="swap" data-swap="${esc(JSON.stringify(list))}">${esc(list[0])}</span>`;
  const card = (p, c = '', tags) => `<a class="card ${c}" href="#case-${p.slug}"><span class="card-img" data-par>${img(p.img, p.name)}</span><span class="plate">${img(p.alt, '', 1)}</span><span class="chips">${chip(p.name)}${tags ? chip(p.tags, 'tags') : ''}</span></a>`;
  const boxed = (r) => `<span class="boxed d100" aria-hidden="true"><i></i>${r}<i></i></span>`;

  const strip = (r) => { const l = r ? [...S.projects].reverse() : S.projects; const one = l.map((p, i) => `<a class="cell" href="#case-${p.slug}">${img(r || i % 2 ? p.alt : p.img, '', 1)}${chip(p.name)}</a>`).join(''); return `<div class="strip${r ? ' second' : ''}" data-marquee="${r ? 1 : -1}"><div class="track">${one}</div><div class="track" aria-hidden="true">${one.replaceAll('<a ', '<a tabindex="-1" ')}</div></div>`; };
  const heroHead = (tag, H = S.home) => `<${tag} class="d180 head">${H.lines.map(l => `<span class="ln">${l.split('*').map(esc).join(words(H.words))}</span>`).join('')}</${tag}>`;

  /* Pictures in rows of equal height, never cropped. "want" is how wide a row may get. */
  const rows = (list, want) => { const w = innerWidth < 768 ? Math.min(want, 1.7) : want, all = list.reduce((s, n) => s + (RATIO[n] || 1), 0), k = Math.max(1, Math.min(list.length, Math.round(all / w))), out = []; let r = [], seen = 0;
    list.forEach((n, i) => { const x = RATIO[n] || 1, left = k - out.length; if (r.length && left > 1 && seen + x / 2 > all / k * (out.length + 1)) { out.push(r); r = []; } r.push(n); seen += x; }); if (r.length) out.push(r);
    return `<div class="rows">${out.map(r => `<div class="jrow"${r.length === 1 && RATIO[r[0]] < 1 ? ' style="--fill:.5"' : ''}>${r.map(n => `<span style="flex:${RATIO[n] || 1} 1 0;aspect-ratio:${RATIO[n] || 1}">${img(n)}</span>`).join('')}</div>`).join('')}</div>`; };
  const film = (i, big) => { const [pics, id] = FILMS[i], [name, line, len] = S.films[i]; return `<a class="film${big ? ' big' : ''}" href="https://vimeo.com/${id}" data-film="${id}" target="_blank" rel="noopener"><span class="fpic">${pics.split(' ').map(n => img(n)).join('')}<span class="play label14">${S.ui.watch}</span></span><span class="fcap"><b class="${big ? 'd100' : 'b36'}">${esc(name)}</b><span>${esc(line)}</span>${len ? `<time dir="ltr">${len}</time>` : ''}</span></a>`; };
  const filmRow = (a, b) => `<div class="frow" tabindex="0" aria-label="${S.ui.films}">${FILMS.slice(a, b).map((_, i) => film(a + i)).join('')}</div>`;

  const P = {};
  P.home = () => { const H = S.home, T = S.ui; return `
  <section class="hero" data-hero>
    <div class="stage"><div class="in">${heroHead('h1')}<p class="cap l">${esc(H.left)}</p><p class="cap r">${esc(H.right)}</p></div>
      <div class="lens" aria-hidden="true"><div class="lens-img"></div><div class="in">${heroHead('div')}</div></div></div>
    ${strip(0)}${strip(1)}
  </section>
  <section class="intro">
    <div class="pin">
      <div class="top"><h2 class="d100">${H.intro.map(l => `<span class="mask"><span>${esc(l)}</span></span>`).join('')}</h2></div>
      <div class="row"><div class="slot"><span class="a">${half()}</span><span class="b">${half()}</span></div><div class="media"><video class="reel" src="video/${S.reel}.mp4" poster="img/T8.jpg" muted loop playsinline preload="auto" aria-label="${esc(H.introText)}"></video></div><div class="slot"><span class="a">${half('flip')}</span><span class="b">${half('flip')}</span></div></div>
      <p class="desc"><span class="mask"><span>${esc(H.introText)}</span></span></p>
    </div>
    <div class="float">${S.projects.slice(0, 5).map((p, i) => card(p, 'f' + i)).join('')}
      <a class="allwork d100" href="#work"><span class="mask"><span>${T.all}</span></span><sup>${String(S.projects.length).padStart(2, '0')}</sup></a></div>
  </section>
  <section class="approach pad"><p class="b60 big" data-lines>${esc(H.statement)}</p>
    <figure class="meh" data-par>${img('F6', S.full)}</figure><div class="notes"><i class="rule" data-rule></i>${H.notes.map(n => note(...n)).join('')}${link(H.noteLink, '#about')}</div></section>
  <section class="svc"><div class="svc-track"><h2 class="d180">${T.services}</h2></div>
    <div class="svc-cards">${S.services.items.map((s, i) => `<a class="scard" href="#services" data-service="${i}" style="--i:${i}"><h3 class="b36" data-lines>${esc(s.name.replace(' & ', '\u00a0& '))}</h3><span class="label10 idx">( ${i + 1} - 4 )</span><p>${esc(s.short)}</p>${img(s.img, '', 1)}<span class="ulink">${roll(T.more)}</span></a>`).join('')}</div></section>
  <section class="hfilms"><div class="hfh"><h2 class="d100">${T.films}</h2><p class="b24" data-lines>${esc(H.filmsLine)}</p></div>${filmRow(0, 5)}<p class="hfa">${link(T.filmsAll, '#films')}</p></section>
  <figure class="un">${img('F7', S.about.unLine)}<figcaption>${esc(S.about.unLine)}</figcaption></figure>
  <section class="recog pad"><h2 class="b36 t" data-lines>${esc(H.recognition)}</h2><div class="pile" data-pile aria-hidden="true"></div>
    <div class="labels"><i class="rule" data-rule></i>${H.recognitionNotes.map(n => note(n)).join('')}</div>${markLine('big')}
    <ul class="b24">${H.awards.map(a => `<li data-lines>${esc(a)}</li>`).join('')}</ul></section>`; };

  P.work = () => `
  <section class="work" data-view="grid"><h1 class="d180 wtitle" data-rise>${S.ui.selected.map(t => `<span class="mask"><span>${t}</span></span>`).join('')}</h1>
    <div class="wgrid">${S.projects.map(p => card(p, 'wide', 1)).join('')}</div>
    <div class="wgallery">${S.projects.map(p => `<a class="slide" href="#case-${p.slug}">${img(p.img, p.name)}${chip(p.name)}${chip(p.tags, 'tags')}</a>`).join('')}</div>
    <div class="wlist"><div class="lhead label10"><span>${S.ui.year}</span><span>${S.ui.project}</span><span>${S.ui.category}</span></div>${S.projects.map(p => `<a class="lrow b36" href="#case-${p.slug}" data-peek="${p.img}"><span>${esc(p.year)}</span><span>${esc(p.name)}</span><span>${esc(p.cat)}</span></a>`).join('')}</div>
  </section>`;

  P.case = slug => {
    const i = S.projects.findIndex(p => p.slug === slug); if (i < 0) return P.work();
    const p = S.projects[i], c = p, T = S.ui, m = MEDIA[slug], n = S.projects[(i + 1) % S.projects.length], L = s => (s || '').split(' ').filter(Boolean), picks = L(m.picks), steps = L(m.steps), rest = L(m.rest);
    const text = (l, t) => `<section class="ctext"><p data-lines>${l}</p><p class="b36" data-lines>${esc(t)}</p></section>`;
    const clips = (m.clips || []).map(([v, pic, snd, spare], k) => `<figure class="clip"><video poster="img/${pic}.jpg" playsinline ${snd ? 'controls preload="metadata" data-sound' : 'muted loop preload="auto"'} aria-label="${esc(c.clips[k])}"><source src="video/${v}.mp4" type="video/mp4">${spare ? `<source src="video/${spare}.mp4" type="video/mp4">` : ''}</video><figcaption>${esc(c.clips[k])}</figcaption></figure>`).join('');
    return `<article class="case c-${p.slug}"><div class="chero"><img src="img/${m.cover}.jpg" alt="${esc(p.name)}"${m.pos ? ` style="object-position:${m.pos}"` : ''}><h1 class="d100"><span class="mask"><span>${esc(p.name)}</span></span></h1></div>
    <h2 class="d100 say" data-lines>${esc(c.line)}</h2>
    <section class="cinfo"><p class="b60 yr" data-lines>${esc(p.year)}</p>
      <div class="ci">${note(T.intro, c.intro)}${note(T.role, c.role)}</div>
      <div class="cs">${note(T.did)}<ul class="b24">${c.did.map(s => `<li data-lines>${esc(s)}</li>`).join('')}</ul></div></section>
    ${rows(picks, picks.every(x => RATIO[x] < 1) ? 2.3 : 2.9)}
    ${text(T.before, c.before)}${text(T.made, c.made)}
    ${steps.length ? `<section class="csteps"><h2 class="b60" data-lines>${T.steps}</h2><ol>${steps.map((s, k) => `<li>${img(s)}<p class="b24">${esc(c.steps[k])}</p></li>`).join('')}</ol></section>` : ''}
    ${clips}
    <section class="csol"><p class="label10" data-lines>${T.stays}</p><h2 class="d100" data-lines>${esc(c.stays)}</h2>${mark('small')}</section>
    ${rest.length ? `<section class="crest"><h2 class="b36" data-lines>${T.rest}</h2>${rows(rest, 4)}</section>` : ''}
    <a class="next" href="#case-${n.slug}">${img(n.img, '')}<span class="label14">${T.next}</span><span class="d100">${esc(n.name)}</span></a></article>`;
  };

  P.services = () => { const V = S.services, T = S.ui; return `
  <section class="shero"><h1 class="d180" data-rise>${V.title.map(t => `<span class="mask"><span>${esc(t)}</span></span>`).join('')}</h1><div>${note(V.label)}<p class="b36" data-lines>${esc(V.intro)}</p></div></section>
  <section class="srows">${V.items.map((s, i) => `<button class="srow" data-service="${i}">${boxed(roman[i])}<span class="d100">${esc(s.name)}</span></button>`).join('')}</section>
  <section class="proc"><span class="bar"><i></i></span><div class="ptext"><h2 class="d180">${V.processTitle.map(t => `<span class="mask" data-rise-on><span>${esc(t)}</span></span>`).join('')}</h2>
    ${V.process.map((s, i) => `<div class="step"><span class="label10">( ${i + 1} - 4 )</span><div><h3 class="b36" data-lines>${esc(s[0])}</h3><p data-lines>${esc(s[1])}</p></div></div>`).join('')}</div>
    <div class="pmark"><div>${markLine('big')}</div></div></section>
  <section class="see"><h2 class="b60" data-lines>${esc(V.seeTitle)}</h2>${note(V.seeLabel)}${V.see.map((k, i) => card(S.projects[k], 's' + i)).join('')}</section>`; };

  P.about = () => { const A = S.about, T = S.ui; return `
  <section class="ahero"><h1 class="d180 left head">${[...A.title, ...A.words].map(t => `<span class="ln">${esc(t)}</span>`).join('')}</h1><figure class="ame">${img('F8', S.full)}</figure></section>
  <section class="aband"><div class="aimg"><div class="aimgin">${img(S.aboutPics[0])}</div></div><div class="amarks">${markLine()}${mark('solid')}${markLine()}</div>
    <p class="label10 s1" data-lines>${esc(A.side[0])}</p><p class="label10 s2" data-lines>${esc(A.side[1])}</p>
    <div class="apanel"><div class="ph"><i class="sq"></i><p class="label10">${esc(A.panelLabel)}</p></div><p class="b36" data-lines>${esc(A.panel)}</p></div></section>
  <section class="atext"><p class="b36 indent" data-lines><span class="gap"></span>${esc(A.text)}</p><i class="rule" data-rule></i><p class="label10 vl">${T.matters}</p>${A.values.map((v, i) => `<div class="v${i}">${note(...v)}${i ? link(T.touch, '#contact') : ''}</div>`).join('')}</section>
  <figure class="un">${img('F7', A.unLine)}<figcaption>${esc(A.unLine)}</figcaption></figure>
  <section class="clients"><div class="cst"><h2 class="b60" data-lines>${esc(A.clientsTitle)}</h2><p class="b24">${esc(A.clientsSince)}</p>${img('F10', '', 1, 'cimg')}</div><div class="cl">${note(A.clientsLabel)}<ol class="b36">${A.clients.map((c, i) => `<li><span>${String(i + 1).padStart(2, '0')}</span>${esc(c)}</li>`).join('')}</ol></div></section>`; };

  P.contact = () => { const C = S.contact, T = S.ui; const f = (id, l, t = 'text', a = '') => `<div class="fld"><input id="${id}" name="${id}" type="${t}" placeholder=" " required autocomplete="${a}"><label for="${id}">${l}*</label></div>`; return `
  <section class="contact"><h1 class="d180" data-rise><span class="mask"><span>${esc(C.title)}</span></span></h1><div class="cpic" data-par>${img(C.img)}</div>
  <form id="contact-form" novalidate><p class="b36" data-lines>${esc(C.lead)}</p>
  <div class="two">${f('first', T.first, 'text', 'given-name')}${f('last', T.last, 'text', 'family-name')}</div>${f('email', T.email, 'email', 'email')}
  <div class="fld"><select id="subject" name="subject" aria-label="${T.subject}"><option value="">${T.subject}</option>${C.subjects.map(x => `<option>${esc(x)}</option>`).join('')}</select></div>
  <div class="fld area"><textarea id="message" name="message" placeholder=" " required></textarea><label for="message">${T.message}*</label></div>
  <button class="btn label14" type="submit">${T.send}</button><p class="status" role="status"></p>
  <div class="direct"><span class="label10 dot">${T.whats}</span><p class="b24">${S.phones.map(n => link(n[0], n[1])).join('')}</p><p class="b24">${link(S.email, 'mailto:' + S.email)}</p></div></form></section>`; };

  P.films = () => `<section class="films"><h1 class="d180" data-rise><span class="mask"><span>${S.ui.films}</span></span></h1><p class="b36" data-lines>${esc(S.home.filmsLine)}</p>${FILMS.slice(0, 5).map((_, i) => film(i, 1)).join('')}<div class="fgrid">${FILMS.slice(5).map((_, i) => film(i + 5)).join('')}</div></section>`;

  P.archive = () => `<section class="archive" data-archive><h1 class="sr">${esc(S.archive.title)}</h1><div class="plane"><div class="acenter">${mark()}<span class="d180" aria-hidden="true">${esc(S.archive.title)}</span></div></div></section>`;

  P.header = () => { const T = S.ui; return `
  <div class="bar back"><a class="wordmark" href="#home" aria-label="${esc(S.name)}, home">${esc(S.name)}</a><a class="hwork" href="#work"><i>+</i> ${roll(T.work)}</a>
    <span class="views" role="group" aria-label="View">${['grid', 'gallery', 'list'].map((v, i) => `${i ? '<i>/</i>' : ''}<button data-v="${v}">${T.views[i]}</button>`).join('')}</span>
    <span class="clock"><button data-p="am" aria-label="Day theme">AM</button><i>/</i><button data-p="pm" aria-label="Night theme">PM</button><time></time></span>
    <a class="hcontact" href="#contact">${roll(T.contact)}</a><button class="hmenu" aria-expanded="false" aria-controls="menu">${roll(T.menu)}</button></div>
  <div class="bar front"><a href="#home" class="hmark" aria-label="Home">${mark()}</a></div>`; };
  P.menu = () => `<div class="mclip"><div class="mimgs">${S.menu.map((m, i) => `<img src="img/${S.menuPics[i]}.jpg" alt="" data-i="${i}" class="${i ? '' : 'on'}">`).join('')}</div></div><div class="mred"></div>
  <a class="wordmark" href="#home">${esc(S.name)}</a><a class="mwork" href="#work">+ ${S.ui.work}</a><a class="mmark" href="#home" aria-label="Home">${mark()}</a><p class="label10 mtag">${esc(S.tagline)}</p><button class="mclose">${roll(S.ui.close)}</button>
  <span class="mclock"><button data-p="am">AM</button> / <button data-p="pm">PM</button></span>
  <nav aria-label="Main"><ul>${S.menu.map((m, i) => `<li><a href="#${m[0]}" data-i="${i}">${boxed(roman[i])}<span class="d100">${m[1]}</span></a></li>`).join('')}</ul></nav>`;
  P.footer = () => { const F = S.footer; const one = `<span>${esc(S.email)}</span>${mark()}`; return `
  <div class="fword" aria-hidden="true"><svg><text>${esc(S.name.toUpperCase())}</text></svg></div>
  <div class="fmid">${mark('fm')}<p class="b36" data-lines>${esc(F.lead)}</p><p class="label10">${esc(F.label)}</p><a class="btn label14" href="#contact">${esc(F.button)}</a></div>
  <a class="band d100" href="mailto:${esc(S.email)}" aria-label="Email ${esc(S.email)}" data-marquee="-1"><div class="track" aria-hidden="true">${one.repeat(3)}</div><div class="track" aria-hidden="true">${one.repeat(3)}</div></a>
  <div class="fbot"><span class="so"><a href="#archive">${roll(S.ui.archive)}</a>${S.social.map(s => `<a href="${s[1]}" target="_blank" rel="noopener">${roll(s[0])}</a>`).join('')}</span><span class="cp">©${new Date().getFullYear()} ${esc(S.full)}</span><a class="up" href="#top" data-top>${roll(S.ui.top)}</a></div>`; };
  P.drawer = i => { const s = S.services.items[i], p = S.projects[s.project]; return `<div class="dtabs">${S.services.items.map((x, k) => `<button data-service="${k}" aria-label="${esc(x.name)}" ${k == i ? 'aria-current="true"' : ''}>${boxed(roman[k])}</button>`).join('')}</div><button class="dclose">${roll(S.ui.close)}</button>
  <h2 class="d100">${esc(s.name)}</h2><i class="rule"></i><div class="d1"><span class="label10 dot">${esc(s.label)}</span>${s.body.map(b => `<p>${esc(b)}</p>`).join('')}</div>
  <div class="d2"><span class="label10 dot">${S.ui.caps}</span><ul class="b24">${s.list.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
  <a class="dship" href="#case-${p.slug}"><span class="label10">${S.ui.see} <u>${esc(p.name)}</u></span>${img(p.img, '', 1)}</a>${mark('dm')}<a class="ulink dtalk" href="#contact">${roll(S.ui.talk)}</a>`; };
  P.dock = () => `<img src="img/me.jpg" alt=""><span>${S.ui.dock}</span><a class="btn label14" href="${S.phones[0][1]}" target="_blank" rel="noopener">${S.ui.dockGo}</a>`;
  P.loader = () => `<div class="lrow2">${half()}${S.loaderPics.map(n => `<div class="tile">${img(n, '', 1)}</div>`).join('')}${half('flip')}</div><p class="count">0%</p>`;
  window.PAGES = P; window.UI = { esc, img, chip, mark, link };
})();
