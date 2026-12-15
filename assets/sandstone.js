/* sandstone.js — small vanilla helpers for sandstone.css. No dependencies.
   Runs on DOMContentLoaded and wires every element that carries one of these hooks:
     [data-reveal] [data-in] [data-stagger]   blur-in on scroll (is-in class)
     [data-hero]                              full frame snaps into a card between title words
     [data-roll]                              rolling digits ("$3.3B", "12K+")
     [data-fill]                              heading fills letter by letter on scroll
     [data-acc] (+ data-acc-auto, data-multi, data-acc-media="#id")   accordion / auto-advancing feature list / app panels
     [role=tablist]                           tabs; .seg gets a sliding pill
     [data-carousel]                          scroll-snap carousel with [data-prev] [data-next] .dots
     .marquee                                 endless logo strip
     [data-menu] (+ data-hover)               dropdown; [data-select] custom listbox; [data-sheet-toggle] mobile sheet
     [data-dialog="id"] [data-close]          native <dialog class="modal">; dialog[data-palette] is a ⌘K palette
     [data-copy] / [data-copy-from]           copy with in-button "Copied"
     form[data-validate]                      inline errors + shake + toast
     canvas[data-topo] canvas[data-terrain]   generated contour lines / mountain art (colors from the accent ramp)
     [data-chart='[1,2,3]'] (+ data-labels, data-mini)  area/line chart
     [data-toc] [data-theme-set] [data-nav-top]
   API: window.S = {toast, fmt, chart, topo, terrain, roll, reveal} */
(() => {
  const d = document, root = d.documentElement;
  root.classList.add('js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = d) => el.querySelector(s), $$ = (s, el = d) => [...el.querySelectorAll(s)];
  const css = (el, v) => getComputedStyle(el).getPropertyValue(v).trim();
  const onScroll = f => { f(); addEventListener('scroll', f, { passive: true }); };
  const debounce = (f, ms = 150) => { let t; return () => { clearTimeout(t); t = setTimeout(f, ms); }; };

  // ---------- numbers ----------
  // $2.12B, $454K, 8.28M, $717.99, <$0.01 — one helper for every figure on screen
  const fmt = {
    compact(n, currency) {
      const a = Math.abs(n), o = currency ? { style: 'currency', currency } : {};
      if (a > 0 && a < 0.01) return '<' + new Intl.NumberFormat('en', { ...o, maximumFractionDigits: 2 }).format(0.01);
      return new Intl.NumberFormat('en', a < 1000 ? { ...o, maximumFractionDigits: 2 } : { ...o, notation: 'compact', maximumSignificantDigits: 3 }).format(n);
    }
  };

  // ---------- reveal ----------
  function reveal(scope = d) {
    $$('[data-stagger]', scope).forEach(p => [...p.children].forEach((c, i) => c.style.setProperty('--i', i)));
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -10% 0px' });
    $$('[data-reveal],[data-in]', scope).forEach(el => io.observe(el));
  }

  // ---------- hero snap ----------
  function hero(el) {
    const mid = $('.hero-mid', el);
    if (mid) {
      const set = () => el.style.setProperty('--mid-w', mid.getBoundingClientRect().width + 'px');
      set(); new ResizeObserver(set).observe(mid);
    }
    onScroll(() => el.classList.toggle('is-card', scrollY > 8));
  }

  // ---------- rolling digits ----------
  function roll(el) {
    const text = el.textContent.trim();
    el.textContent = '';
    const sr = d.createElement('span'); sr.className = 'sr-only'; sr.textContent = text; el.append(sr);
    const cols = []; let i = 0;
    for (const ch of text) {
      const s = d.createElement('span'); s.setAttribute('aria-hidden', 'true');
      if (/\d/.test(ch)) {
        s.className = 'd'; s.innerHTML = `<span class="sz">${ch}</span>`;
        const c = d.createElement('span'); c.className = 'col'; c.style.setProperty('--i', i++);
        c.innerHTML = '<span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span>';
        s.append(c); cols.push([c, +ch]);
      } else s.textContent = ch;
      el.append(s);
    }
    el.classList.add('roll');
    const go = () => cols.forEach(([c, n]) => (c.style.translate = `0 -${n}em`));
    if (reduce) return go();
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { go(); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(el);
  }

  // ---------- letter fill on scroll ----------
  function fill(el) {
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    const walk = n => [...n.childNodes].forEach(c => {
      if (c.nodeType !== 3) return walk(c);
      const f = d.createDocumentFragment();
      for (const ch of c.textContent) {
        if (/\s/.test(ch)) { f.append(ch); continue; }
        const s = d.createElement('span'); s.className = 'ch'; s.textContent = ch; s.setAttribute('aria-hidden', 'true'); f.append(s);
      }
      c.replaceWith(f);
    });
    walk(el); el.classList.add('fill-text');
    const chs = $$('.ch', el);
    if (reduce) return chs.forEach(c => c.classList.add('on'));
    onScroll(() => {
      const r = el.getBoundingClientRect(), vh = innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.45)));
      const n = Math.round(p * chs.length);
      chs.forEach((c, i) => c.classList.toggle('on', i < n));
    });
  }

  // ---------- accordion (manual, auto-advancing, or app panels) ----------
  function acc(box) {
    const auto = box.hasAttribute('data-acc-auto'), multi = box.hasAttribute('data-multi');
    const items = $$(':scope > .acc-item, :scope > .panel', box);
    const media = box.dataset.accMedia ? [...($(box.dataset.accMedia)?.children || [])] : [];
    const set = (i, on) => {
      items.forEach((it, j) => {
        const open = j === i ? on : (multi ? it.classList.contains('is-open') : false);
        it.classList.toggle('is-open', open);
        $('.acc-btn', it).setAttribute('aria-expanded', open);
        media[j]?.classList.toggle('is-on', open);
      });
    };
    items.forEach((it, i) => {
      const b = $('.acc-btn', it), p = $('.acc-panel', it);
      p.id ||= 'acc-' + Math.random().toString(36).slice(2, 8);
      b.setAttribute('aria-controls', p.id);
      b.setAttribute('aria-expanded', it.classList.contains('is-open'));
      b.addEventListener('click', () => set(i, auto ? true : !it.classList.contains('is-open')));
      if (auto && !reduce) $('.acc-progress', it)?.addEventListener('animationend', () => set((i + 1) % items.length, true));
    });
    if (auto) {
      if (!items.some(it => it.classList.contains('is-open'))) set(0, true);
      new IntersectionObserver(([e]) => box.classList.toggle('is-paused', !e.isIntersecting)).observe(box);
      box.addEventListener('pointerenter', () => box.classList.add('is-paused'));
      box.addEventListener('pointerleave', () => box.classList.remove('is-paused'));
    }
    const open = items.findIndex(it => it.classList.contains('is-open'));
    if (open > -1) media[open]?.classList.add('is-on');
  }

  // ---------- tabs ----------
  function tabs(list) {
    const ts = $$('[role=tab]', list);
    const ps = ts.map(t => d.getElementById(t.getAttribute('aria-controls')));
    const pill = list.classList.contains('seg');
    const sel = (i, focus) => {
      ts.forEach((t, j) => { t.setAttribute('aria-selected', i === j); t.tabIndex = i === j ? 0 : -1; if (ps[j]) ps[j].hidden = i !== j; });
      if (focus) ts[i].focus();
      if (pill) { list.style.setProperty('--seg-x', ts[i].offsetLeft + 'px'); list.style.setProperty('--seg-w', ts[i].offsetWidth + 'px'); }
    };
    ts.forEach((t, i) => {
      t.addEventListener('click', () => { sel(i); list.dispatchEvent(new CustomEvent('tabchange', { detail: i })); });
      t.addEventListener('keydown', e => {
        const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (k) { e.preventDefault(); const n = (i + k + ts.length) % ts.length; sel(n, true); list.dispatchEvent(new CustomEvent('tabchange', { detail: n })); }
      });
    });
    const cur = () => Math.max(0, ts.findIndex(t => t.getAttribute('aria-selected') === 'true'));
    sel(cur());
    if (pill) new ResizeObserver(() => sel(cur())).observe(list);
  }

  // ---------- carousel ----------
  function carousel(w) {
    const track = $('.carousel', w), items = [...track.children], dots = $('.dots', w);
    const step = () => items.length > 1 ? items[1].offsetLeft - items[0].offsetLeft : track.clientWidth;
    const go = dir => track.scrollBy({ left: dir * step(), behavior: reduce ? 'auto' : 'smooth' });
    $('[data-prev]', w)?.addEventListener('click', () => go(-1));
    $('[data-next]', w)?.addEventListener('click', () => go(1));
    if (!dots) return;
    dots.innerHTML = items.map((_, i) => `<button type="button" aria-label="Slide ${i + 1}"></button>`).join('');
    const bs = [...dots.children];
    bs.forEach((b, i) => b.addEventListener('click', () => track.scrollTo({ left: items[i].offsetLeft - items[0].offsetLeft, behavior: reduce ? 'auto' : 'smooth' })));
    const paint = () => {
      const end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
      const i = end ? items.length - 1 : Math.round(track.scrollLeft / step());
      bs.forEach((b, j) => b.setAttribute('aria-current', i === j));
    };
    paint(); track.addEventListener('scroll', paint, { passive: true });
  }

  // ---------- marquee ----------
  function marquee(m) {
    const t = $('.marquee-track', m);
    if (!t || t.dataset.cloned) return;
    [...t.children].forEach(k => { const c = k.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.querySelectorAll('a,button').forEach(x => (x.tabIndex = -1)); t.append(c); });
    t.dataset.cloned = '1';
    const set = () => t.style.setProperty('--marquee-dur', t.scrollWidth / 2 / (+m.dataset.speed || 40) + 's');
    set(); new ResizeObserver(set).observe(t);
  }

  // ---------- dropdown menus ----------
  function menus() {
    $$('[data-menu]').forEach(w => {
      const b = $('button', w);
      const close = () => { w.removeAttribute('data-open'); b.setAttribute('aria-expanded', 'false'); };
      const open = () => { $$('[data-menu][data-open]').forEach(o => o !== w && o.removeAttribute('data-open')); w.setAttribute('data-open', ''); b.setAttribute('aria-expanded', 'true'); };
      b.setAttribute('aria-haspopup', 'true'); b.setAttribute('aria-expanded', 'false');
      $$('.menu-item', w).forEach((it, i) => { it.style.setProperty('--i', i); it.addEventListener('click', close); });
      b.addEventListener('click', e => { e.stopPropagation(); w.hasAttribute('data-open') ? close() : open(); });
      if (w.hasAttribute('data-hover') && matchMedia('(hover: hover)').matches) {
        let t;
        w.addEventListener('pointerenter', () => { clearTimeout(t); open(); });
        w.addEventListener('pointerleave', () => { t = setTimeout(close, 140); });
      }
      w.addEventListener('keydown', e => { if (e.key === 'Escape') { close(); b.focus(); } });
      d.addEventListener('click', e => { if (!w.contains(e.target)) close(); });
    });
  }

  // ---------- custom select (no native <select>) ----------
  function select(w) {
    const b = $('[data-trigger]', w) || $('.control', w), opts = $$('[role=option]', w);
    const input = $('input[type=hidden]', w), label = $('[data-value]', b);
    $('.menu', w).setAttribute('role', 'listbox');
    b.setAttribute('aria-haspopup', 'listbox'); b.setAttribute('aria-expanded', 'false');
    let idx = Math.max(0, opts.findIndex(o => o.getAttribute('aria-selected') === 'true'));
    const show = on => { w.toggleAttribute('data-open', on); b.setAttribute('aria-expanded', on); if (on) setTimeout(() => opts[idx].focus(), 30); };
    const pick = i => {
      idx = i; opts.forEach((o, j) => o.setAttribute('aria-selected', i === j));
      if (label) label.textContent = opts[i].dataset.label || opts[i].textContent.trim();
      if (input) { input.value = opts[i].dataset.value ?? opts[i].textContent.trim(); input.dispatchEvent(new Event('change', { bubbles: true })); }
      show(false); b.focus();
    };
    opts.forEach((o, i) => {
      o.tabIndex = -1; o.style.setProperty('--i', i);
      o.addEventListener('click', e => { e.stopPropagation(); pick(i); });
      o.addEventListener('keydown', e => {
        if (e.key === 'ArrowDown') { e.preventDefault(); opts[Math.min(i + 1, opts.length - 1)].focus(); }
        if (e.key === 'ArrowUp') { e.preventDefault(); opts[Math.max(i - 1, 0)].focus(); }
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(i); }
        if (e.key === 'Escape' || e.key === 'Tab') { show(false); b.focus(); }
      });
    });
    b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); show(!w.hasAttribute('data-open')); });
    b.addEventListener('keydown', e => { if (e.key === 'ArrowDown') { e.preventDefault(); show(true); } });
    d.addEventListener('click', e => { if (!w.contains(e.target)) show(false); });
  }

  // ---------- mobile sheet ----------
  function sheet() {
    const btns = $$('[data-sheet-toggle]');
    const set = on => { root.classList.toggle('sheet-open', on); btns.forEach(b => b.setAttribute('aria-expanded', on)); };
    btns.forEach(b => b.addEventListener('click', () => set(!root.classList.contains('sheet-open'))));
    $$('.scrim, .sheet a, .docs-side a').forEach(x => x.addEventListener('click', () => set(false)));
    d.addEventListener('keydown', e => e.key === 'Escape' && set(false));
  }

  // ---------- dialogs ----------
  function dialogs() {
    d.addEventListener('click', e => {
      const o = e.target.closest('[data-dialog]');
      if (o) { const dl = d.getElementById(o.dataset.dialog); dl?.showModal(); dl?.dispatchEvent(new Event('open')); }
      const c = e.target.closest('[data-close]');
      if (c) c.closest('dialog')?.close();
    });
    $$('dialog.modal').forEach(dl => dl.addEventListener('click', e => { if (e.target === dl) dl.close(); }));
  }

  // ---------- ⌘K palette ----------
  function palette(dl) {
    const input = $('input', dl), items = $$('[data-item]', dl), empty = $('.palette-empty', dl);
    const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
    let cur = 0;
    const vis = () => items.filter(i => !i.hidden);
    const paint = () => vis().forEach((it, i) => it.setAttribute('aria-selected', i === cur));
    const run = () => {
      const q = input.value.trim().toLowerCase();
      items.forEach(it => {
        const t = $('[data-t]', it), raw = (t.dataset.raw ??= t.textContent), k = raw.toLowerCase().indexOf(q);
        it.hidden = !!q && k < 0;
        t.innerHTML = q && k >= 0 ? esc(raw.slice(0, k)) + '<mark>' + esc(raw.slice(k, k + q.length)) + '</mark>' + esc(raw.slice(k + q.length)) : esc(raw);
      });
      $$('[role=group]', dl).forEach(g => (g.hidden = !$$('[data-item]', g).some(i => !i.hidden)));
      if (empty) empty.hidden = vis().length > 0;
      cur = 0; paint();
    };
    input.addEventListener('input', run);
    input.addEventListener('keydown', e => {
      const v = vis();
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault(); cur = Math.max(0, Math.min(v.length - 1, cur + (e.key === 'ArrowDown' ? 1 : -1)));
        paint(); v[cur]?.scrollIntoView({ block: 'nearest' });
      }
      if (e.key === 'Enter') v[cur]?.click();
    });
    items.forEach(it => it.addEventListener('click', () => dl.close()));
    const open = () => { input.value = ''; run(); dl.showModal(); input.focus(); };
    dl.addEventListener('open', () => { input.value = ''; run(); input.focus(); });
    d.addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); dl.open ? dl.close() : open(); } });
  }

  // ---------- copy ----------
  function copy() {
    d.addEventListener('click', async e => {
      const b = e.target.closest('[data-copy],[data-copy-from]');
      if (!b) return;
      const text = b.dataset.copy || $(b.dataset.copyFrom)?.innerText || '';
      try { await navigator.clipboard.writeText(text); } catch { return; }
      const l = $('[data-label]', b), old = l?.textContent;
      b.classList.add('is-copied'); if (l) l.textContent = 'Copied';
      setTimeout(() => { b.classList.remove('is-copied'); if (l) l.textContent = old; }, 1600);
    });
  }

  // ---------- toast ----------
  let toastEl, toastT;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('is-on'), 2400);
  }

  // ---------- forms ----------
  function forms() {
    $$('form[data-validate]').forEach(f => {
      f.noValidate = true;
      f.addEventListener('submit', e => {
        e.preventDefault();
        let first = null;
        $$('.field', f).forEach(fd => {
          const i = $('input:not([type=hidden]),textarea', fd); if (!i) return;
          const bad = !i.checkValidity(), h = $('.hint', fd);
          fd.classList.remove('is-error'); void fd.offsetWidth;
          if (bad) fd.classList.add('is-error');
          if (h) { h.dataset.def ??= h.textContent; h.textContent = bad ? i.dataset.msg || i.validationMessage : h.dataset.def; }
          if (bad && !first) first = i;
        });
        if (first) return first.focus();
        const b = $('[type=submit]', f); b?.classList.add('is-loading');
        setTimeout(() => { b?.classList.remove('is-loading'); toast(f.dataset.done || 'Saved'); f.dispatchEvent(new Event('done')); }, 700);
      });
    });
    $$('input.range').forEach(r => { const f = () => r.style.setProperty('--range-v', ((r.value - r.min) / (r.max - r.min)) * 100 + '%'); f(); r.addEventListener('input', f); });
  }

  // ---------- docs: table of contents + theme ----------
  function toc(nav) {
    const links = $$('a[href^="#"]', nav), map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(l => l.classList.remove('is-active')); map.get(e.target.id)?.classList.add('is-active');
    }), { rootMargin: '-15% 0px -70% 0px' });
    map.forEach((_, id) => { const h = d.getElementById(id); if (h) io.observe(h); });
  }
  function theme() {
    try { const t = localStorage.getItem('theme'); if (t) root.dataset.theme = t; } catch {}
    d.addEventListener('click', e => {
      const b = e.target.closest('[data-theme-set]'); if (!b) return;
      root.dataset.theme = b.dataset.themeSet;
      try { localStorage.setItem('theme', b.dataset.themeSet); } catch {}
    });
  }

  // ---------- noise ----------
  const hash = (x, y, s) => { const n = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453; return n - Math.floor(n); };
  const vnoise = (x, y, s) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = hash(xi, yi, s), b = hash(xi + 1, yi, s), c = hash(xi, yi + 1, s), e = hash(xi + 1, yi + 1, s);
    return a + (b - a) * u + (c - a) * v + (a - b - c + e) * u * v;
  };
  const fbm = (x, y, s, o = 4) => { let t = 0, a = 0.5, f = 1, n = 0; for (let i = 0; i < o; i++) { t += a * vnoise(x * f, y * f, s + i * 17); n += a; f *= 2; a *= 0.5; } return t / n; };
  const fit = (cv, draw) => {
    const ctx = cv.getContext('2d'), dpr = Math.min(devicePixelRatio || 1, 2);
    const run = () => { const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); draw(ctx, w, h); };
    run(); new ResizeObserver(debounce(run)).observe(cv);
  };

  // ---------- topographic contour lines (marching squares over warped noise) ----------
  function topo(cv, o = {}) {
    fit(cv, (ctx, w, h) => {
      const step = o.step || 7, sc = o.scale || 0.0032, seed = o.seed || 3, levels = o.levels || 18;
      const cols = Math.ceil(w / step) + 1, rows = Math.ceil(h / step) + 1, F = new Float32Array(cols * rows);
      let lo = 1, hi = 0;
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const x = i * step * sc, y = j * step * sc;
        const v = fbm(x + 1.7 * fbm(x, y, seed, 3), y + 1.7 * fbm(x + 5.2, y + 1.3, seed, 3), seed, 4);
        F[j * cols + i] = v; lo = Math.min(lo, v); hi = Math.max(hi, v);
      }
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = o.color || css(cv, '--topo') || 'rgba(0,0,0,.09)';
      ctx.lineWidth = o.width || 1;
      ctx.beginPath();
      for (let l = 1; l < levels; l++) {
        const t = lo + ((hi - lo) * l) / levels;
        for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
          const a = F[j * cols + i], b = F[j * cols + i + 1], c = F[(j + 1) * cols + i + 1], e = F[(j + 1) * cols + i];
          const k = (a > t ? 8 : 0) | (b > t ? 4 : 0) | (c > t ? 2 : 0) | (e > t ? 1 : 0);
          if (k === 0 || k === 15) continue;
          const x = i * step, y = j * step;
          const T = [x + (step * (t - a)) / (b - a), y], R = [x + step, y + (step * (t - b)) / (c - b)];
          const B = [x + (step * (t - e)) / (c - e), y + step], L = [x, y + (step * (t - a)) / (e - a)];
          const seg = (p, q) => { ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); };
          switch (k) {
            case 1: case 14: seg(L, B); break;
            case 2: case 13: seg(B, R); break;
            case 3: case 12: seg(L, R); break;
            case 4: case 11: seg(T, R); break;
            case 5: seg(L, T); seg(B, R); break;
            case 6: case 9: seg(T, B); break;
            case 7: case 8: seg(L, T); break;
            case 10: seg(L, B); seg(T, R); break;
          }
        }
      }
      ctx.stroke();
    });
  }

  // ---------- terrain: layered ridges with sandstone strata, soft dune, grain ----------
  function terrain(cv, o = {}) {
    fit(cv, (ctx, w, h) => {
      const seed = o.seed || 7, c = k => css(cv, '--a-' + k);
      let g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, c(300)); g.addColorStop(0.55, c(200)); g.addColorStop(1, c(100));
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      // faint dome grid in the sky
      ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1;
      for (let i = -6; i <= 6; i++) { ctx.beginPath(); ctx.moveTo(w / 2 + i * w * 0.09, -h * 0.1); ctx.quadraticCurveTo(w / 2 + i * w * 0.16, h * 0.35, w / 2 + i * w * 0.3, h * 0.75); ctx.stroke(); }
      for (let j = 1; j < 6; j++) { ctx.beginPath(); ctx.ellipse(w / 2, -h * 0.25, w * 0.75, h * (0.12 + j * 0.13), 0, 0, Math.PI); ctx.stroke(); }
      ctx.restore();
      const layers = [
        { base: 0.6, amp: 0.1, peak: 0.0, fq: 2.2, light: 300, dark: 400, strata: 0.05 },
        { base: 0.66, amp: 0.16, peak: 0.42, fq: 3.4, light: 400, dark: 600, strata: 0.1, px: 0.5 },
        { base: 0.74, amp: 0.14, peak: 0.12, fq: 4.2, light: 450, dark: 700, strata: 0.12, px: 0.18 },
        { base: 0.76, amp: 0.12, peak: 0.1, fq: 4.6, light: 450, dark: 700, strata: 0.12, px: 0.86 },
      ];
      layers.forEach((L, li) => {
        const px = (L.px ?? 0.5) * w, wid = w * 0.14;
        const ridge = x => {
          const n = fbm((x / w) * L.fq + li * 9.1, li * 1.3, seed, 6);
          const pk = Math.exp(-(((x - px) / wid) ** 2)) * (0.75 + 0.5 * fbm(x / w * 9, 2, seed + li, 3));
          return h * L.base - (n - 0.35) * h * L.amp * 1.8 - pk * h * L.peak;
        };
        const pts = []; for (let x = 0; x <= w + 4; x += 3) pts.push([x, ridge(x)]);
        ctx.save(); ctx.beginPath(); ctx.moveTo(0, h); pts.forEach(p => ctx.lineTo(p[0], p[1])); ctx.lineTo(w, h); ctx.closePath();
        const top = Math.min(...pts.map(p => p[1]));
        g = ctx.createLinearGradient(px - wid, top, px + wid * 1.4, h);
        g.addColorStop(0, c(L.light)); g.addColorStop(0.6, c(L.dark)); g.addColorStop(1, c(L.dark));
        ctx.fillStyle = g; ctx.fill(); ctx.clip();
        // strata: wavy horizontal bands that follow the rock
        ctx.lineWidth = 1;
        for (let y = top; y < h; y += 5) {
          ctx.beginPath();
          for (let x = 0; x <= w; x += 6) { const yy = y + (fbm(x / w * 6, y / h * 3 + li, seed + 5, 3) - 0.5) * 18; x ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); }
          ctx.strokeStyle = `rgba(${(y / 5) % 2 ? '255,255,255' : '40,30,20'},${L.strata * (0.4 + 0.6 * hash(y, li, seed))})`; ctx.stroke();
        }
        // shade the right flank
        g = ctx.createLinearGradient(px, 0, px + wid * 2, 0);
        g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.12)');
        ctx.fillStyle = g; ctx.fillRect(px, top, w, h);
        ctx.restore();
      });
      // dune in front, soft focus
      ctx.save(); if ('filter' in ctx) ctx.filter = 'blur(6px)';
      ctx.beginPath(); ctx.moveTo(-20, h);
      for (let x = -20; x <= w + 20; x += 8) ctx.lineTo(x, h * 0.8 - Math.sin((x / w) * Math.PI * 1.2 + 0.4) * h * 0.05 - (fbm(x / w * 2, 9, seed, 3) - 0.5) * h * 0.06);
      ctx.lineTo(w + 20, h); ctx.closePath();
      g = ctx.createLinearGradient(0, h * 0.72, 0, h); g.addColorStop(0, c(300)); g.addColorStop(1, c(200));
      ctx.fillStyle = g; ctx.fill(); ctx.restore();
      // grain
      const n = d.createElement('canvas'); n.width = n.height = 128;
      const nc = n.getContext('2d'), im = nc.createImageData(128, 128);
      for (let i = 0; i < im.data.length; i += 4) { const v = Math.random() * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 16; }
      nc.putImageData(im, 0, 0); ctx.fillStyle = ctx.createPattern(n, 'repeat'); ctx.fillRect(0, 0, w, h);
    });
  }

  // ---------- charts ----------
  const nice = v => { if (v <= 0) return 1; const p = 10 ** Math.floor(Math.log10(v)), m = v / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p; };
  const smooth = pts => pts.reduce((s, p, i) => {
    if (!i) return `M${p[0]},${p[1]}`;
    const a = pts[i - 2] || pts[i - 1], b = pts[i - 1], n = pts[i + 1] || p;
    return s + `C${b[0] + (p[0] - a[0]) / 6},${b[1] + (p[1] - a[1]) / 6} ${p[0] - (n[0] - b[0]) / 6},${p[1] - (n[1] - b[1]) / 6} ${p[0]},${p[1]}`;
  }, '');
  function chart(el, vals, o = {}) {
    const draw = () => {
      const W = el.clientWidth, H = el.clientHeight; if (!W || !H || vals.length < 2) return;
      const mini = o.mini, pr = mini ? 6 : 44, pb = mini ? 6 : o.labels ? 26 : 8, pt = mini ? 6 : 10;
      const lo = o.min ?? (mini ? Math.min(...vals) : 0), hi = mini ? Math.max(...vals) : nice(Math.max(...vals));
      const X = i => (i * (W - pr - (mini ? 6 : 0))) / (vals.length - 1) + (mini ? 6 : 0);
      const Y = v => pt + (H - pt - pb) * (1 - (v - lo) / (hi - lo || 1));
      const pts = vals.map((v, i) => [X(i), Y(v)]);
      const line = o.step ? pts.reduce((s, p, i) => s + (i ? `H${p[0]}V${p[1]}` : `M${p[0]},${p[1]}`), '') : smooth(pts);
      const id = 'c' + Math.random().toString(36).slice(2, 7), last = pts[pts.length - 1];
      let grid = '', lab = '';
      if (!mini) for (let i = 0; i <= 4; i++) {
        const v = lo + ((hi - lo) * i) / 4, y = Y(v);
        grid += `<line class="grid-line" x1="0" x2="${W - pr + 4}" y1="${y}" y2="${y}"/>`;
        lab += `<text class="axis" x="${W}" y="${y + 4}" text-anchor="end">${o.prefix || ''}${fmt.compact(v)}</text>`;
      }
      if (o.labels) o.labels.forEach((t, i) => { const x = (i * (W - pr)) / (o.labels.length - 1); lab += `<text class="axis" x="${x}" y="${H - 6}" text-anchor="${i ? (i === o.labels.length - 1 ? 'end' : 'middle') : 'start'}">${t}</text>`; });
      el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs>
        <linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".16"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient>
        <linearGradient id="${id}m" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="${id}k"><rect width="${W}" height="${H}" fill="url(#${id}m)"/></mask></defs>
        ${grid}${o.fill === false ? '' : `<path d="${line}L${last[0]},${H - pb}L${pts[0][0]},${H - pb}Z" fill="url(#${id})" mask="url(#${id}k)"/>`}
        <path class="line" d="${line}" pathLength="1"/>${mini ? `<circle class="dot" cx="${last[0]}" cy="${last[1]}" r="3.5"/>` : ''}${lab}</svg>`;
      const p = $('.line', el);
      if (!reduce && !el.dataset.drawn) {
        p.style.cssText = 'stroke-dasharray:1;stroke-dashoffset:1';
        new IntersectionObserver(([e], io) => { if (e.isIntersecting) { p.style.transition = 'stroke-dashoffset 1.4s var(--ease-out)'; requestAnimationFrame(() => (p.style.strokeDashoffset = 0)); el.dataset.drawn = 1; io.disconnect(); } }).observe(el);
      }
    };
    el.classList.add('chart'); draw(); new ResizeObserver(debounce(draw, 100)).observe(el);
    return { update: v => { vals = v; el.dataset.drawn = 1; draw(); } };
  }

  // ---------- boot ----------
  const num = (v, f) => (v == null ? f : +v);
  function init() {
    if (window.lucide) window.lucide.createIcons();
    toastEl = d.createElement('div'); toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); d.body.append(toastEl);
    theme(); menus(); sheet(); dialogs(); copy(); forms();
    $$('[data-nav-top]').forEach(n => onScroll(() => n.classList.toggle('at-top', scrollY < 8)));
    $$('[data-hero]').forEach(hero);
    $$('[data-roll]').forEach(roll);
    $$('[data-fill]').forEach(fill);
    $$('[data-acc]').forEach(acc);
    $$('[role=tablist]').forEach(tabs);
    $$('[data-carousel]').forEach(carousel);
    $$('.marquee').forEach(marquee);
    $$('[data-select]').forEach(select);
    $$('dialog[data-palette]').forEach(palette);
    $$('[data-toc]').forEach(toc);
    $$('canvas[data-topo]').forEach(c => topo(c, { seed: num(c.dataset.seed, 3), levels: num(c.dataset.levels, 18), step: num(c.dataset.step, 7), scale: num(c.dataset.scale, 0.0032) }));
    $$('canvas[data-terrain]').forEach(c => terrain(c, { seed: num(c.dataset.seed, 7) }));
    $$('[data-chart]').forEach(el => (el.chart = chart(el, JSON.parse(el.dataset.chart), { labels: el.dataset.labels?.split(','), mini: el.hasAttribute('data-mini'), step: el.hasAttribute('data-step'), prefix: el.dataset.prefix })));
    reveal();
  }
  window.S = { toast, fmt, chart, topo, terrain, roll, reveal };
  d.readyState === 'loading' ? d.addEventListener('DOMContentLoaded', init) : init();
})();
