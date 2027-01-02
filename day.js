/* Golden Hour portfolio template. Copyright (c) 2026 Daniel Obeng, danielobeng.dev. MIT licence. */
/* Everything over the landscape: words, the day's arc, links, and the ordinary page people get when 3D isn't possible. */
(() => {
  const me = window.PORTFOLIO, $ = id => document.getElementById(id), root = document.documentElement;
  function help(text) { document.body.append(Object.assign(document.createElement('p'), { className: 'help', textContent: text })); root.classList.add('ready'); }
  if (!me) return help("content.js has a mistake in it, so the page can't read it. Look at the last line you changed: it's usually a missing comma or quote.");
  const list = v => Array.isArray(v) ? v : v ? [v] : [], clamp = (v, a, b) => Math.min(b, Math.max(a, v)); let photos = list(me.photos).filter(p => p?.file);
  if (!photos.length) return help('content.js needs a list called photos, with at least one that has a file.');
  /* Photos with no time, or one the page can't read, are spread through the day */
  photos = photos.map((p, i) => { const m = /^(\d{1,2})[:.](\d{2})$/.exec(String(p.time || '').trim()), h = m ? +m[1] + m[2] / 60 : null; return { ...p, hour: h === null ? 6 + 14 * i / Math.max(1, photos.length - 1) : clamp(h, 5, 23), time: m ? p.time.trim() : '' }; }).sort((a, b) => a.hour - b.hour).map((p, i, all) => ({ ...p, hour: Math.max(p.hour, i ? all[i - 1].hour : 0), link: p.id || (p.file.split('/').pop().replace(/\.\w+$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'photo') })); { const seen = {}; for (const p of photos) { seen[p.link] = (seen[p.link] || 0) + 1; if (seen[p.link] > 1) p.link += '-' + seen[p.link]; } }
  // Words are always added as plain text, never as code
  function el(tag, props = {}, ...kids) { const e = document.createElement(tag); for (const [k, v] of Object.entries(props)) if (v !== undefined && v !== null && v !== false) k.startsWith('on') ? e.addEventListener(k.slice(2), v) : e.setAttribute(k, v === true ? '' : v); e.append(...kids.filter(c => c !== null && c !== undefined && c !== false && c !== '')); return e; }
  const ICON = { left: 'M14.500 5.500 8 12l6.500 6.500', right: 'M9.500 5.500 16 12l-6.500 6.500', close: 'm6.500 6.500 11 11M17.500 6.500l-11 11' }, icon = n => { const s = el('span', { class: 'icon', 'aria-hidden': 'true' }); s.innerHTML = `<svg viewBox="0 0 24 24"><path d="${ICON[n]}"/></svg>`; return s; };
  const full = String(me.name || 'Your name'), rows = (full.includes('|') ? full.split('|') : full.split(' ')).map(r => r.trim()).filter(Boolean), name = rows.join(' '), calm = matchMedia('(prefers-reduced-motion: reduce)'), ask = new URLSearchParams(location.search), N = photos.length;
  /* Long names: join the shortest neighbours until they fit on four lines, so no part of a name is left out */
  while (rows.length > 4) { let k = 0; rows.forEach((r, i) => { if (i < rows.length - 1 && (r + rows[i + 1]).length < (rows[k] + rows[k + 1]).length) k = i; }); rows.splice(k, 2, rows[k] + ' ' + rows[k + 1]); }
  const keep = { get(k) { try { return localStorage.getItem('golden-' + k); } catch { return null; } }, set(k, v) { try { localStorage.setItem('golden-' + k, v); } catch { /* private window */ } } }, say = t => { $('says').textContent = ''; setTimeout(() => $('says').textContent = t, 40); };
  let still = keep.get('still') ? keep.get('still') === 'yes' : calm.matches, field = null, plain = false, shown = -1;

  $('title').append(...rows.map((r, i) => el('span', {}, r + (i < rows.length - 1 ? ' ' : '')))); $('home').textContent = name; $('intro').textContent = me.intro || ''; $('start').textContent = me.start || 'Start the day'; $('back').append(icon('left')); $('next').append(icon('right')); for (const b of document.querySelectorAll('.shut')) { b.append(icon('close')); b.onclick = () => b.closest('dialog').close(); } for (const d of document.querySelectorAll('dialog')) d.addEventListener('click', e => { if (e.target === d) d.close(); });

  // ---- The arc: the sun's way across the day, with a dot for each photo ---------------------------------------------------------------------
  const arc = $('arc'), slide = $('slide'), spot = k => [12 + 336 * k, 62 - Math.sin(k * Math.PI) * 50]; { const line = Array.from({ length: 41 }, (_, i) => spot(i / 40).map(v => v.toFixed(1)).join(' ')).join('L'), dots = photos.map((_, i) => { const [x, y] = spot((i + 1) / N); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.600"/>`; }).join(''); arc.innerHTML = `<svg viewBox="0 0 360 76" aria-hidden="true"><path d="M${line}"/><g>${dots}</g><circle id="sun" r="9"/></svg>`; } const sun = $('sun'); slide.max = N;
  slide.addEventListener('input', () => go(+slide.value));
  function time(h) { const m = Math.round(h * 60); return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; }

  // ---- Where you are: nothing is your name in the field, #rainbow is a photo -------------------------------------------------------------------
  function read(hash) { let h = ''; try { h = decodeURIComponent(hash.replace(/^#/, '')); } catch { /* not one of ours */ } return photos.findIndex(p => p.link === h) + 1; }
  const link = i => i ? '#' + photos[i - 1].link : location.pathname + location.search;
  function go(i, now) { i = clamp(i, 0, N); if (read(location.hash) !== i) history.pushState(null, '', link(i)); field.go(i, now); }
  function onMove(at, hour, n, calmNow) {
    const [x, y] = spot(clamp(at / N, 0, 1)); sun.setAttribute('cx', x.toFixed(2)); sun.setAttribute('cy', y.toFixed(2)); $('clock').textContent = time(hour); root.classList.toggle('there', calmNow && n > 0); root.classList.toggle('at-name', at < .3); $('back').disabled = field ? field.goal < .5 : true; $('next').disabled = field ? field.goal > N - .5 : false;
    if (n !== shown) { shown = n; slide.value = n; const p = photos[n - 1]; slide.setAttribute('aria-valuetext', p ? `${p.time ? p.time + ', ' : ''}${p.title || 'Photo ' + n}` : 'Start of the day'); if (p) { $('when').textContent = p.time; $('name').textContent = p.title || ''; $('place').textContent = p.place || ''; $('by').textContent = p.credit ? 'Photo by ' + p.credit : ''; $('alt').textContent = p.alt || ''; } $('card').inert = !n; }
    if (calmNow && n !== told) { told = n; if (read(location.hash) !== n) history.replaceState(null, '', link(n)); if (n) say([photos[n - 1].title, photos[n - 1].alt].filter(Boolean).join('. ')); }
  } let told = 0;
  addEventListener('popstate', () => { for (const d of document.querySelectorAll('dialog[open]')) d.close(); if (!plain) field.go(read(location.hash)); });
  const turn = d => go(Math.round(field.goal) + d); $('start').onclick = () => go(1); $('home').onclick = () => plain ? scrollTo(0, 0) : go(0); $('back').onclick = () => turn(-1); $('next').onclick = () => turn(1); $('full').onclick = () => big(photos[shown - 1]);
  function big(p) { if (!p) return; const d = $('big'), i = d.querySelector('img'); i.src = p.file; i.alt = p.alt || ''; d.querySelector('p').textContent = [p.title, p.credit && 'Photo by ' + p.credit].filter(Boolean).join('. '); d.showModal(); }
  /* On a phone, a swipe goes on or back: sideways, or up and down, starting anywhere, however short. taken() says when a swipe on the picture already means something else */
  function swipes(move, taken = () => false) {
    let s = null; const scrolls = b => { for (; b && b !== document.body; b = b.parentElement) if (b.scrollHeight > b.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(b).overflowY)) return true; return false; };
    addEventListener('touchstart', e => { const t = e.touches[0]; s = e.touches.length > 1 || root.classList.contains('plain') || document.querySelector('dialog[open]') || e.target.closest('input, textarea, select, #top, #menu') ? null : { x: t.clientX, y: t.clientY, t: e.timeStamp, picture: e.target.matches('canvas'), long: scrolls(e.target) }; }, { passive: true }); addEventListener('touchcancel', () => { s = null; });
    addEventListener('touchend', e => { const h = s; s = null; if (!h) return; const x = e.changedTouches[0].clientX - h.x, y = e.changedTouches[0].clientY - h.y, side = Math.abs(x) > Math.abs(y), far = side ? x : y; if (Math.abs(far) < 32 || (!side && h.long) || (h.picture && taken({ side, quick: e.timeStamp - h.t < 320 }))) return; move(-Math.sign(far)); });
  }
  swipes(turn, () => true);   // on the field itself you walk by dragging, in field.js
  let rest = 0; addEventListener('wheel', e => { if (plain || e.ctrlKey || document.querySelector('dialog[open]') || e.target.closest('#menu')) return; const d = (Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX) * (e.deltaMode ? 30 : 1); if (still) { const t = performance.now(); if (Math.abs(d) > 14 && t > rest) { rest = t + 700; turn(Math.sign(d)); } } else field.drift(clamp(d, -160, 160) * .0021); }, { passive: true });
  addEventListener('keydown', e => { if (plain || document.querySelector('dialog[open]') || e.altKey || e.ctrlKey || e.metaKey) return; const k = e.key; if (k === 'Escape') { if (!$('menu').hidden) { menu(false); $('menu-button').focus(); } else go(0); } else if (e.target.closest('#menu') || e.target === slide) return; else if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'PageDown') turn(1); else if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'PageUp') turn(-1); else if (k === 'Home') go(0); else if (k === 'End') go(N); });

  // ---- About and menu ------------------------------------------------------------------------------------------------------------------------------
  function aboutWords(a) {
    const w = el('div', { class: 'words' }, el('h2', {}, a.title || 'About')); for (const t of list(a.text)) w.append(el('p', {}, t));
    if (a.email) { const l = el('a', { class: 'address', href: 'mailto:' + a.email }, a.email), copy = el('button', { class: 'button', onclick: async () => { try { await navigator.clipboard.writeText(a.email); copy.textContent = 'Copied'; say('Address copied'); } catch { getSelection().selectAllChildren(l); copy.textContent = 'Press Ctrl+C or ⌘C'; } setTimeout(() => copy.textContent = 'Copy address', 2500); } }, 'Copy address'); w.append(el('div', { class: 'mail' }, l, copy)); }
    if (a.facts) { const dl = el('dl'); for (const [k, v] of Object.entries(a.facts)) dl.append(el('div', {}, el('dt', {}, k), el('dd', {}, v))); w.append(dl); } if (list(a.links).length) w.append(el('div', { class: 'links' }, ...a.links.map(l => el('a', { class: 'button', href: l.url, target: '_blank', rel: 'noopener' }, l.name, el('span', { class: 'unseen' }, ' (opens a new tab)'))))); return w;
  }
  function about() { const box = $('about').querySelector('div'); if (!box.childNodes.length) box.append(aboutWords(me.about || {})); $('about').showModal(); }
  const M = $('menu'), item = (t, f) => el('button', { onclick: f }, ...[t].flat()), jump = f => () => { menu(false); f(); };
  M.append(el('div', { class: 'list' }, ...photos.map((p, i) => item([el('span', {}, p.time), p.title || 'Photo ' + (i + 1)], jump(() => plain ? $('photo-' + p.link).scrollIntoView() : go(i + 1))))), me.about ? el('div', { class: 'ways' }, item('About and contact', jump(() => plain ? $('photo-about').scrollIntoView() : about()))) : '');
  const motion = item('', () => { still = !still; keep.set('still', still ? 'yes' : 'no'); motion.textContent = still ? 'Turn motion on' : 'Turn motion off'; field?.run(); }), page = item('See as a page', jump(() => plain ? toField() : toPage())); motion.textContent = still ? 'Turn motion on' : 'Turn motion off'; M.append(el('div', { class: 'ways light' }, page, motion)); if (me.credit) M.append(el('p', {}, 'Design by ', el('a', { href: 'https://danielobeng.dev', target: '_blank', rel: 'noopener' }, 'Daniel Obeng')));
  function menu(v) { M.hidden = !v; $('menu-button').setAttribute('aria-expanded', v); if (v) M.querySelector('button').focus(); } $('menu-button').onclick = () => menu(M.hidden); addEventListener('pointerdown', e => { if (!M.hidden && !e.target.closest('#menu, #menu-button')) menu(false); }, true); M.addEventListener('focusout', e => { if (e.relatedTarget && !e.relatedTarget.closest('#menu, #menu-button')) menu(false); });

  // ---- The same photos as an ordinary page ---------------------------------------------------------------------------------------------------------------
  function toPage() {
    plain = true; root.classList.add('plain', 'ready', 'at-name'); field?.pause(true); const P = $('page'); P.hidden = false;
    if (!P.childNodes.length) { P.append(...photos.map(p => el('figure', { id: 'photo-' + p.link }, el('button', { onclick: () => big(p), 'aria-label': 'See ' + (p.title || 'this photo') + ' full size' }, el('img', { src: p.file, alt: p.alt || '', loading: 'lazy' })), el('figcaption', {}, p.time && el('span', {}, p.time), el('b', {}, p.title || ''), [p.place, p.credit && 'Photo by ' + p.credit].filter(Boolean).join('. '))))); if (me.about) P.append(el('section', { id: 'photo-about' }, aboutWords(me.about))); }
    page.textContent = 'Back to the field'; page.hidden = motion.hidden = !field; const i = read(location.hash); if (i) $('photo-' + photos[i - 1].link).scrollIntoView(); else scrollTo(0, 0);
  }
  function toField() { plain = false; root.classList.remove('plain'); $('page').hidden = true; page.textContent = 'See as a page'; field.pause(false); field.go(read(location.hash), true); }

  // ---- Start -----------------------------------------------------------------------------------------------------------------------------------------------------
  async function begin() {
    try {
      if (ask.has('page')) throw null; if (location.protocol === 'file:') throw new Error('Browsers do not let 3D scenes read photos from a folder. Put the site online, or run a local server, to see the field.'); const q = ask.get('quality');
      field = makeField({ canvas: $('field'), name: rows, photos, still: () => still, quality: q === null ? undefined : clamp(+q || 0, 0, 2), onMove, onPick: i => big(photos[i]), onStart: () => go(1), onLost: () => { field = null; toPage(); } }); await field.begin(read(location.hash));
    } catch (error) { if (error) console.warn('This is the page version. ' + error.message); return toPage(); }
    root.classList.add('ready'); if (ask.has('test')) window.FIELD = field;
  }
  requestAnimationFrame(() => setTimeout(begin, 30));
})();
