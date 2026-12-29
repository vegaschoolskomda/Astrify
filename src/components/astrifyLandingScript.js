/* eslint-disable */
export function initAstrifyLanding() {
(() => {
'use strict';
const cdRoot = document.querySelector('.cd');
if (!cdRoot || cdRoot.classList.contains('js')) return;
cdRoot.classList.add('js');
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
  const dropPhoto = img => { img.hidden = true; };
  document.addEventListener('error', e => { if (e.target.classList && e.target.classList.contains('ph') && cdRoot.contains(e.target)) dropPhoto(e.target); }, true);
  cdRoot.querySelectorAll('img.ph').forEach(img => { if (img.complete && !img.naturalWidth) dropPhoto(img); });
  const photo = (src, px, prod) => {
    const img = new Image(px, px);
    img.className = prod ? 'ph prod' : 'ph';
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';
    img.src = src;
    return img;
  };
  const warm = src => { if (src) new Image().src = src; };
  const openBtn = cdRoot.querySelector('.site-header .menu-btn');
  const sheet = cdRoot.querySelector('#menu');
  const closeBtn = sheet.querySelector('.sheet-close');
  let closeTimer, prevOverflow = '';
  const outside = [...cdRoot.children].filter(el => el !== sheet);
  const focusables = () => [...sheet.querySelectorAll('a[href], button:not([disabled])')];
  function onKey(e) {
    if (e.key === 'Escape') { e.preventDefault(); closeMenu(true); return; }
    if (e.key !== 'Tab') return;
    const f = focusables(), first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  function openMenu() {
    clearTimeout(closeTimer);
    sheet.hidden = false;
    prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    outside.forEach(el => { el.inert = true; });
    openBtn.setAttribute('aria-expanded', 'true');
    void sheet.offsetWidth;
    sheet.classList.add('open');
    closeBtn.focus();
    document.addEventListener('keydown', onKey);
  }
  function closeMenu(returnFocus) {
    sheet.classList.remove('open');
    document.documentElement.style.overflow = prevOverflow;
    outside.forEach(el => { el.inert = false; });
    openBtn.setAttribute('aria-expanded', 'false');
    document.removeEventListener('keydown', onKey);
    closeTimer = setTimeout(() => { sheet.hidden = true; }, reduce.matches ? 160 : 320);
    if (returnFocus) openBtn.focus();
  }
  openBtn.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', () => closeMenu(true));
  sheet.querySelector('.sheet-scrim').addEventListener('click', () => closeMenu(true));
  sheet.querySelectorAll('.sheet-nav a, .sheet-foot a, .sheet-head .brand').forEach(a => a.addEventListener('click', () => closeMenu(false)));
  matchMedia('(min-width: 1024px)').addEventListener('change', e => { if (e.matches && !sheet.hidden) closeMenu(false); });
  (() => {
  const wkSec = cdRoot.querySelector('#sample');
  const seg = wkSec.querySelector('.seg');
  const tabs = [...seg.querySelectorAll('[role="tab"]')];
  const panel = cdRoot.querySelector('#week-panel');
  const liveMsg = cdRoot.querySelector('#wk-live');
  const motion = !reduce.matches;
  const TOPIC = { ld: 'Company Profile', ll: 'Katalog Digital', wc: 'Optimasi SEO', hc: 'Redesign UI', sl: 'Kasir / POS Web', mp: 'Integrasi WA', zs: 'Landing Page' };
  const COUNT = [
    { ld: 30, ll: 21, wc: 0, hc: 12, sl: 4, mp: 3, zs: 1 },
    { ld: 42, ll: 27, wc: 15, hc: 9, sl: 6, mp: 0, zs: 1 },
    { ll: 38, ld: 24, sl: 12, mp: 11, hc: 7, wc: 4, zs: 3 },
    { sl: 33, ll: 19, ld: 14, zs: 8, mp: 6, hc: 5, wc: 2 }
  ];
  const WEEKS = [
    { wk: 'Profil', date: 'Estimasi pengerjaan 7 hari kerja', read: 386, subj: 'Demo Company Profile — Profil Usaha & Reservasi WA',
      p: { i: 'CP', ph: 'https://cdn.foldline.co/assets/clearday/foto/produk-trail-bottle.webp', n: 'Demo Usaha Jasa', t: 'Fokus: Company Profile & SEO', c: 39, d: 9, from: 'Tahap 1', trend: [14, 12, 16, 19, 30, 39] },
      q: [
        { i: 'SA', ph: 'https://cdn.foldline.co/assets/clearday/foto/orang-dana.webp', n: 'Skenario A', s: 'Kafe & Usaha Lokal', p: 'Demo simulasi selesai',
          t: ['“Cocok untuk menampilkan profil, lokasi Maps, dan ', 'reservasi langsung ke WhatsApp', ' tanpa perlu chat berulang.”'],
          r: 'Halaman menu, jam operasional, dan tombol reservasi WhatsApp disusun rapi dan mudah diperbarui.' },
        { i: 'SB', ph: 'https://cdn.foldline.co/assets/clearday/foto/orang-paula.webp', n: 'Skenario B', s: 'Catering & Jasa B2B', p: 'Demo simulasi selesai',
          t: ['“', 'Tampilan bersih dan ringan', ' dibuka dari HP agar calon klien lebih yakin saat menilai profil bisnis.”'],
          r: 'Bisa dilengkapi bagian portofolio layanan, FAQ, serta formulir permintaan penawaran langsung ke WhatsApp.' }
      ] },
    { wk: 'Katalog', date: 'Estimasi pengerjaan 10 hari kerja', read: 412, subj: 'Demo Katalog Digital — Produk, Varian & Order WA',
      p: { i: 'KD', ph: 'https://cdn.foldline.co/assets/clearday/foto/produk-trail-bottle.webp', n: 'Demo Toko Produk', t: 'Fokus: Katalog Produk Digital', c: 52, d: 13, from: 'Tahap 1', trend: [12, 16, 19, 30, 39, 52] },
      q: [
        { i: 'SA', ph: 'https://cdn.foldline.co/assets/clearday/foto/orang-marco.webp', n: 'Skenario A', s: 'Fashion & Kerajinan', p: 'Demo simulasi selesai',
          t: ['“Pembeli dapat memilih varian dan ukuran, lalu ', 'checkout langsung ke WhatsApp', ' dalam satu klik.”'],
          r: 'Tersedia panel admin sederhana untuk memperbarui stok varian, harga promo, dan foto produk.' },
        { i: 'SB', ph: 'https://cdn.foldline.co/assets/clearday/foto/orang-hana.webp', n: 'Skenario B', s: 'Bakery & Hampers', p: 'Demo simulasi selesai',
          t: ['“Tidak perlu kirim foto satu-satu lagi karena ', 'semua varian tertata rapi', ' dalam satu link katalog.”'],
          r: 'Dirancang mobile-first sehingga nyaman dibagikan di bio Instagram maupun grup pelanggan.' }
      ] },
    { wk: 'POS Web', date: 'Estimasi pengerjaan 14 hari kerja', read: 447, subj: 'Demo Kasir / POS — Transaksi & Stok Berbasis Web',
      p: { i: 'PW', ph: 'https://cdn.foldline.co/assets/clearday/foto/produk-day-pack.webp', n: 'Demo Toko Retail', t: 'Fokus: Kasir / POS Berbasis Web', c: 41, d: 27, from: 'Tahap 1', trend: [7, 9, 8, 10, 14, 41] },
      q: [
        { i: 'SA', ph: 'https://cdn.foldline.co/assets/clearday/foto/orang-leo.webp', n: 'Skenario A', s: 'Toko & Minimarket', p: 'Demo simulasi selesai',
          t: ['“Cocok untuk usaha yang butuh rekap harian otomatis agar ', 'tutup kasir lebih cepat', ' dan minim selisih.”'],
          r: 'Fitur ekspor laporan bulanan, cetak struk thermal, dan notifikasi stok menipis dapat disertakan dalam sistem.' },
        { i: 'SB', ph: 'https://cdn.foldline.co/assets/clearday/foto/orang-ana.webp', n: 'Skenario B', s: 'Usaha Jasa / Cabang', p: 'Demo simulasi selesai',
          t: ['“', 'Pantau omzet dari HP', ' kapan saja lewat browser, bahkan saat sedang di luar lokasi toko.”'],
          r: 'Akses berbasis peran (owner & kasir) memudahkan jika usaha nantinya berkembang ke cabang kedua.' }
      ] }
  ];
  const ROW_MAX = 42, TREND_MAX = 58, AUTO_MS = 6000;
  let cur = motion ? 0 : WEEKS.length - 1;   // autoplay runs oldest to newest, so it starts on the oldest week
  const easeOut = ((x1, y1, x2, y2) => {
    const a = (p1, p2) => 1 - 3 * p2 + 3 * p1, b = (p1, p2) => 3 * p2 - 6 * p1, c = p1 => 3 * p1;
    const at = (t, p1, p2) => ((a(p1, p2) * t + b(p1, p2)) * t + c(p1)) * t;
    const slope = (t, p1, p2) => 3 * a(p1, p2) * t * t + 2 * b(p1, p2) * t + c(p1);
    return x => {
      if (x <= 0) return 0; if (x >= 1) return 1;
      let t = x;
      for (let i = 0; i < 8; i++) { const s = slope(t, x1, x2); if (Math.abs(s) < 1e-6) break; t -= (at(t, x1, x2) - x) / s; }
      return at(Math.min(1, Math.max(0, t)), y1, y2);
    };
  })(.22, 1, .36, 1);
  const val = (w, k) => {
    switch (k) {
      case 'date': return w.date;
      case 'subj': return w.subj;
      case 'wk': case 'ax1': return w.wk;
      case 'ax0': return w.p.from;
      case 'pi': return w.p.i;
      case 'pn': return w.p.n;
      case 'pt': return w.p.t;
      case 'pd': return `Skala contoh +${w.p.d}`;
      case 'ptx': return `Data simulasi enam tahap: ${w.p.trend.slice(0, -1).join(', ')} dan ${w.p.trend[w.p.trend.length - 1]}.`;
    }
    const m = /^q(\d)([insrp])$/.exec(k);
    return !m ? '' : m[2] === 'p' ? w.q[+m[1]].p + ' · bukan pesan asli' : w.q[+m[1]][m[2]];
  };
  const photoSlot = (w, k) => {
    if (k === 'pi') return w.p.ph && photo(w.p.ph, 44, true);
    const m = /^q(\d)i$/.exec(k);
    return m && w.q[+m[1]].ph && photo(w.q[+m[1]].ph, 32, false);
  };
  const slots = [...panel.querySelectorAll('[data-k]')];
  slots.forEach(el => {
    const k = el.dataset.k;
    el.textContent = '';
    el.classList.add('stk');
    WEEKS.forEach((w, i) => {
      const s = document.createElement('span');
      const qt = /^q(\d)t$/.exec(k);
      if (qt) { const [a, b, c] = w.q[+qt[1]].t, m = document.createElement('mark'); m.textContent = b; if (a === '“') m.className = 'lead'; s.append(a, m, c); }
      else { s.textContent = val(w, k); const img = photoSlot(w, k); if (img) s.appendChild(img); }
      if (i === cur) s.className = 'on'; else s.setAttribute('aria-hidden', 'true');
      el.appendChild(s);
    });
  });
  function roll(el, v, animate) {
    const kids = [...el.children], old = kids[kids.length - 1];
    kids.slice(0, -1).forEach(k => k.remove());
    const prev = Number(old.textContent);
    if (prev === v) return;
    const s = document.createElement('span');
    s.textContent = v;
    if (!animate) { old.replaceWith(s); return; }
    el.appendChild(s);
    const dir = v > prev ? 1 : -1;
    old.setAttribute('aria-hidden', 'true');
    old.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateY(${-dir * .45}em)` }], { duration: 200, easing: EASE, fill: 'forwards' }).onfinish = () => old.remove();
    s.animate([{ opacity: 0, transform: `translateY(${dir * .45}em)` }, { opacity: 1, transform: 'none' }], { duration: 360, delay: 60, easing: EASE, fill: 'backwards' });
  }
  const rollRead = panel.querySelector('[data-n="read"]');
  const rollFig = panel.querySelector('[data-n="pc"]');
  const ol = panel.querySelector('.cmp-ol');
  const rows = new Map();
  const top4 = wi => { const c = COUNT[wi + 1]; return Object.keys(c).sort((a, b) => c[b] - c[a]).slice(0, 4); };
  function makeRow(k) {
    const li = document.createElement('li');
    li.className = 'cr';
    li.dataset.t = k;
    li.innerHTML = '<span class="cr-l"></span><span class="sr">: </span><span class="cr-v roll num"><span></span></span><span class="sr"> mentions, </span><span class="cr-d"><svg class="ico" aria-hidden="true"><use href="#i-up"/></svg><span class="cr-dt"></span><span class="sr cr-ds"></span></span><span class="cr-bar" aria-hidden="true"><i></i></span>';
    li.querySelector('.cr-l').textContent = TOPIC[k];
    return li;
  }
  function fillRow(li, wi, animate, fresh) {
    const k = li.dataset.t, c = COUNT[wi + 1][k], p = COUNT[wi][k];
    const v = li.querySelector('.cr-v'), d = li.querySelector('.cr-d'), dt = d.querySelector('.cr-dt'), bar = li.querySelector('.cr-bar i');
    if (fresh) v.firstElementChild.textContent = c; else roll(v, c, animate);
    const txt = p ? String(Math.abs(c - p)) : 'baru';
    if (!fresh && animate && dt.textContent !== txt) dt.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, delay: 80, easing: EASE, fill: 'backwards' });
    d.className = 'cr-d ' + (!p ? 'new' : c >= p ? 'up' : 'down');
    dt.textContent = txt;
    d.querySelector('.cr-ds').textContent = !p ? ' poin' : c >= p ? ' poin tambahan' : ' poin lebih ringkas';
    const sx = `scaleX(${(c / ROW_MAX).toFixed(3)})`;
    bar.style.transform = sx;
    if (fresh && animate) bar.animate([{ transform: 'scaleX(0)' }, { transform: sx }], { duration: 640, delay: 120, easing: EASE, fill: 'backwards' });
  }
  function renderRows(wi, animate) {
    ol.querySelectorAll('.cr.out').forEach(li => li.remove());
    const keys = top4(wi), live = [...ol.children], first = new Map();
    let base = 0;
    if (animate) {   // First: where every row is now, mid-move included
      base = ol.getBoundingClientRect().top;
      live.forEach(li => first.set(li, li.getBoundingClientRect().top));
    }
    live.forEach(li => li.getAnimations().forEach(a => a.cancel()));
    live.forEach(li => {   // rows that drop out of the top four fade where they stood
      if (keys.includes(li.dataset.t)) return;
      rows.delete(li.dataset.t);
      if (!animate) { li.remove(); return; }
      li.classList.add('out');
      li.setAttribute('aria-hidden', 'true');
      li.style.top = (first.get(li) - base) + 'px';
      li.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateY(6px)' }], { duration: 240, easing: EASE, fill: 'forwards' }).onfinish = () => li.remove();
    });
    keys.forEach(k => {   // the new order; new rows fade in at their rank
      let li = rows.get(k), fresh = false;
      if (!li) { li = makeRow(k); rows.set(k, li); fresh = true; }
      ol.appendChild(li);
      fillRow(li, wi, animate, fresh);
      if (fresh && animate) li.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 360, delay: 160, easing: EASE, fill: 'backwards' });
    });
    if (!animate) return;
    keys.forEach(k => {   // Last, Invert, Play
      const li = rows.get(k);
      if (!first.has(li)) return;
      const dy = first.get(li) - li.getBoundingClientRect().top;
      if (Math.abs(dy) > .5) li.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 480, easing: EASE });
    });
  }
  const pLine = panel.querySelector('.pp-line'), pArea = panel.querySelector('.pp-area');
  const pPts = [...panel.querySelectorAll('.pp-pt, .pp-dot')];
  pPts.forEach((pt, i) => { pt.style.left = (i / (pPts.length - 1) * 100).toFixed(2) + '%'; });
  const yOf = v => 100 - v / TREND_MAX * 100;
  function curve(vals) {
    const n = vals.length, x = vals.map((_, i) => i / (n - 1) * 100), y = vals.map(yOf), m = [], t = [];
    for (let i = 0; i < n - 1; i++) m[i] = (y[i + 1] - y[i]) / (x[i + 1] - x[i]);
    t[0] = m[0]; t[n - 1] = m[n - 2];
    for (let i = 1; i < n - 1; i++) t[i] = m[i - 1] * m[i] <= 0 ? 0 : (m[i - 1] + m[i]) / 2;
    for (let i = 0; i < n - 1; i++) {
      if (m[i] === 0) { t[i] = t[i + 1] = 0; continue; }
      const a = t[i] / m[i], b = t[i + 1] / m[i], h = a * a + b * b;
      if (h > 9) { const s = 3 / Math.sqrt(h); t[i] = s * a * m[i]; t[i + 1] = s * b * m[i]; }
    }
    const f = v => +v.toFixed(2);
    let d = `M0,${f(y[0])}`;
    for (let i = 0; i < n - 1; i++) {
      const h = (x[i + 1] - x[i]) / 3;
      d += `C${f(x[i] + h)},${f(y[i] + h * t[i])} ${f(x[i + 1] - h)},${f(y[i + 1] - h * t[i + 1])} ${f(x[i + 1])},${f(y[i + 1])}`;
    }
    return d;
  }
  function drawTrend(vals) {
    const d = curve(vals);
    pLine.setAttribute('d', d);
    pArea.setAttribute('d', d + 'L100,100L0,100Z');
    pPts.forEach((pt, i) => { pt.style.top = yOf(vals[i]).toFixed(2) + '%'; });
  }
  let shown = WEEKS[cur].p.trend.slice(), trendRaf = 0;
  function tweenTrend(to, ms) {
    cancelAnimationFrame(trendRaf);
    if (!ms) { shown = to.slice(); drawTrend(shown); return; }
    const from = shown.slice();
    let t0 = 0;
    const step = now => {
      if (!t0) t0 = now;
      const k = easeOut(Math.min(1, (now - t0) / ms));
      shown = from.map((v, i) => v + (to[i] - v) * k);
      drawTrend(shown);
      if (k < 1) trendRaf = requestAnimationFrame(step);
    };
    trendRaf = requestAnimationFrame(step);
  }
  let sayTimer;
  function say(t) { clearTimeout(sayTimer); liveMsg.textContent = ''; sayTimer = setTimeout(() => { liveMsg.textContent = t; }, 80); }
  const cards = [...panel.querySelectorAll('.sq')];
  cards.forEach((card, qi) => {
    const btn = card.querySelector('.rp-btn');
    btn.addEventListener('click', () => {
      if (card.classList.contains('sent')) return;
      stopAuto();
      const w0 = btn.offsetWidth;
      card.classList.add('sent');
      btn.querySelector('.rp-bl').textContent = 'Demo: ringkasan proyek berhasil ditandai terkirim (tidak benar-benar dikirim).';
      btn.setAttribute('aria-disabled', 'true');
      if (motion) btn.animate([{ width: w0 + 'px' }, { width: btn.offsetWidth + 'px' }], { duration: 320, easing: EASE });
      say(`${WEEKS[cur].q[qi].p}. This is a sample, so nothing was sent.`);
    });
  });
  function resetSent() {
    cards.forEach(card => {
      if (!card.classList.contains('sent')) return;
      card.classList.remove('sent');
      const btn = card.querySelector('.rp-btn');
      btn.querySelector('.rp-bl').textContent = 'Send Reply';
      btn.removeAttribute('aria-disabled');
    });
  }
  let entering = false;
  function apply(animate) {
    const w = WEEKS[cur];
    tabs.forEach((t, j) => { const on = j === cur; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
    panel.setAttribute('aria-labelledby', tabs[cur].id);
    seg.style.setProperty('--i', cur);
    slots.forEach(el => [...el.children].forEach((s, j) => {
      const on = j === cur;
      s.classList.toggle('on', on);
      if (on) s.removeAttribute('aria-hidden'); else s.setAttribute('aria-hidden', 'true');
    }));
    roll(rollRead, w.read, animate);
    roll(rollFig, w.p.c, animate);
    renderRows(cur, animate);
    if (!entering) tweenTrend(w.p.trend, animate ? 560 : 0);
    resetSent();
  }
  function select(i, user, focus) {
    if (user) stopAuto();
    if (i !== cur) {
      cur = i;
      apply(motion);
      if (user) say(`Week of ${WEEKS[i].wk}: ${WEEKS[i].subj}.`);
      if (autoOn) arm();
    }
    if (focus) tabs[i].focus();
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i, true, false));
    t.addEventListener('keydown', e => {
      let n = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') n = 0;
      else if (e.key === 'End') n = tabs.length - 1;
      if (n !== null) { e.preventDefault(); select(n, true, true); }
    });
  });
  let autoOn = motion && 'IntersectionObserver' in window;
  let segInView = false, hovering = false, reading = false, prog = null;
  const canRun = () => autoOn && segInView && !document.hidden && !hovering && !reading;
  function arm() {
    if (prog) { const old = prog; setTimeout(() => old.cancel(), 400); }   // the old line stays full while it fades
    prog = tabs[cur].querySelector('.seg-p i').animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: AUTO_MS, fill: 'forwards' });
    prog.onfinish = () => { if (autoOn) select((cur + 1) % WEEKS.length, false, false); };
    if (!canRun()) prog.pause();
  }
  function syncAuto() {
    if (!autoOn) return;
    if (!prog) { if (canRun()) { wkSec.classList.add('is-auto'); arm(); } return; }
    if (canRun()) prog.play(); else prog.pause();
  }
  function stopAuto() {
    if (!autoOn) return;
    autoOn = false;
    wkSec.classList.remove('is-auto');
    if (prog) { const p = prog; prog = null; p.pause(); setTimeout(() => p.cancel(), 400); }
  }
  if (autoOn) {
    new IntersectionObserver(es => { segInView = es[es.length - 1].isIntersecting; syncAuto(); }, { rootMargin: '-96px 0px -25% 0px' }).observe(seg);
    document.addEventListener('visibilitychange', syncAuto);
    panel.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { hovering = true; syncAuto(); } });
    panel.addEventListener('pointerleave', () => { if (hovering) { hovering = false; syncAuto(); } });
    panel.addEventListener('focusin', () => { reading = true; syncAuto(); });
    panel.addEventListener('focusout', e => { if (!panel.contains(e.relatedTarget)) { reading = false; syncAuto(); } });
    const touched = e => { if (e.type === 'pointerenter' && e.pointerType === 'touch') return; stopAuto(); };
    ['pointerenter', 'pointerdown', 'keydown', 'focusin'].forEach(t => seg.addEventListener(t, touched));
  }
  if ('IntersectionObserver' in window) {
    const pre = new IntersectionObserver(es => {
      if (!es.some(e => e.isIntersecting)) return;
      pre.disconnect();
      WEEKS.forEach(w => { warm(w.p.ph); w.q.forEach(q => warm(q.ph)); });
    }, { rootMargin: '400px 0px' });
    pre.observe(panel);
  }
  seg.classList.add('still');
  ol.textContent = '';
  apply(false);
  requestAnimationFrame(() => requestAnimationFrame(() => seg.classList.remove('still')));
  if (motion && 'IntersectionObserver' in window) {
    entering = true;
    wkSec.classList.add('sw-pre');
    shown = shown.map(() => 0);
    drawTrend(shown);
    const enter = new IntersectionObserver(es => {
      if (!es.some(e => e.isIntersecting)) return;
      enter.disconnect();
      entering = false;
      wkSec.classList.remove('sw-pre');
      tweenTrend(WEEKS[cur].p.trend, 900);
    }, { rootMargin: '0px 0px -20% 0px' });
    enter.observe(panel);
  }
  })();
  (() => {
  const sec = cdRoot.querySelector('#features');
  if (!sec || reduce.matches || !('IntersectionObserver' in window) || !Element.prototype.animate) return;
  const cards = [...sec.querySelectorAll('.bn')];
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const $ = (el, s) => el.querySelector(s), $$ = (el, s) => [...el.querySelectorAll(s)];
  const run = (el, kf, o) => el.animate(kf, Object.assign({ easing: EASE, fill: 'backwards' }, o));
  const RISE = [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }];
  const GROW_Y = [{ transform: 'scaleY(0)' }, { transform: 'none' }];
  const timeAt = p => { const s = 1 - Math.cbrt(1 - p), u = 1 - s; return 3 * u * u * s * .22 + 3 * u * s * s * .36 + s * s * s; };
  const swapText = (el, text) => {
    const out = el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: EASE, fill: 'forwards' });
    out.onfinish = () => { el.textContent = text; out.cancel(); run(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 320 }); };
  };
  const roll = (cell, v) => {
    const old = cell.lastElementChild, nu = document.createElement('span');
    nu.textContent = v;
    cell.append(nu);
    old.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-.45em)' }], { duration: 200, easing: EASE, fill: 'forwards' }).onfinish = () => old.remove();
    run(nu, [{ opacity: 0, transform: 'translateY(.45em)' }, { opacity: 1, transform: 'none' }], { duration: 360 });
  };
  const PLAY = {
    alert(c) {
      const bars = $$(c, '.al-chart i');
      [0, 1, 2, 3, 5, 6].forEach((k, j) => run(bars[k], GROW_Y, { duration: 640, delay: j * 60 }));
      run(bars[4], GROW_Y, { duration: 760, delay: 420 });
      run($(c, '.al-usual'), [{ transform: 'scaleX(0)' }, { transform: 'none' }], { duration: 800, delay: 100 });
      run($(c, '.al-usual span'), [{ opacity: 0 }, { opacity: 1 }], { duration: 320, delay: 700 });
      run($(c, '.al-chip'), RISE, { duration: 640, delay: 900 });
      run($(c, '.al-toast'), RISE, { duration: 640, delay: 1000 });
      run($(c, '.al-bell'), [{ transform: 'rotate(0)' }, { transform: 'rotate(-16deg)' }, { transform: 'rotate(12deg)' }, { transform: 'rotate(-7deg)' }, { transform: 'rotate(3deg)' }, { transform: 'rotate(0)' }], { duration: 900, delay: 1200 });
      run($(c, '.al-rip'), [
        { boxShadow: '0 0 0 0 rgba(220,235,253,1)', easing: EASE },
        { boxShadow: '0 0 0 14px rgba(220,235,253,0)', offset: .6 },
        { boxShadow: '0 0 0 0 rgba(220,235,253,0)', offset: .62, easing: EASE },
        { boxShadow: '0 0 0 4px rgba(220,235,253,1)' }
      ], { duration: 1300, delay: 1150, easing: 'linear' });
      run($(c, '.al-seen'), RISE, { duration: 640, delay: 1700 });
      return 2400;
    },
    read(c) {
      const D = 2400, fills = $$(c, '.rd-bars b');
      fills.forEach((b, k) => run(b, GROW_Y, { duration: 400, delay: timeAt((k + .5) / fills.length) * D }));
      run($(c, '.rd-line'), [{ transform: 'translateX(0)', opacity: 0 }, { opacity: 1, offset: .04 }, { opacity: 1, offset: .985 }, { transform: 'translateX(100%)', opacity: 0 }], { duration: D });
      run($(c, '.rd-prog'), [{ strokeDashoffset: '100' }, { strokeDashoffset: '0' }], { duration: D });
      run($(c, '.rd-ok'), [{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 320, delay: D * .62 });
      return D + 200;
    },
    quotes(c) {
      $$(c, '.qt mark').forEach((m, k) => run(m, [{ backgroundSize: '0% 100%' }, { backgroundSize: '100% 100%' }], { duration: 640, delay: 200 + k * 450 }));
      $$(c, '.qt-tag').forEach((t, k) => run(t, [{ opacity: 0, transform: 'translateX(-6px)' }, { opacity: 1, transform: 'none' }], { duration: 320, delay: 600 + k * 450 }));
      return 2000;
    },
    group: null
  };
  const GP = { from: { dp: 21, tb: 20, hp: 9 }, rank0: { dp: 0, tb: 1, hp: 2 }, rank1: { tb: 0, dp: 1, hp: 2 }, drops: ['tb', 'hp', 'tb'], max: 24 };
  const groupFx = c => {
    const list = $(c, '.gp-list'), rows = {}, n = {};
    $$(list, 'li').forEach(li => { rows[li.dataset.p] = { li, cell: $(li, '.gp-n'), bar: $(li, '.gp-bar i'), dot: $(li, '.gp-dot') }; });
    let timers = [];
    const reset = () => {
      list.classList.add('rs');
      Object.keys(rows).forEach(k => {
        const r = rows[k];
        n[k] = GP.from[k];
        r.li.style.setProperty('--r', GP.rank0[k]);
        r.bar.style.setProperty('--s', n[k] / GP.max);
        const s = document.createElement('span'); s.textContent = n[k]; r.cell.replaceChildren(s);
      });
      requestAnimationFrame(() => requestAnimationFrame(() => list.classList.remove('rs')));
    };
    const drop = k => {
      const r = rows[k], to = `translateX(${(n[k] / GP.max) * 100}%)`;
      r.dot.animate([{ transform: 'translateX(0)', opacity: 0, easing: EASE }, { transform: to, opacity: 1, offset: .7 }, { transform: to, opacity: 0 }], { duration: 800 });
      timers.push(setTimeout(() => { n[k]++; roll(r.cell, n[k]); r.bar.style.setProperty('--s', n[k] / GP.max); }, 560));
    };
    const sequence = t0 => {
      GP.drops.forEach((k, j) => timers.push(setTimeout(() => drop(k), t0 + j * 600)));
      timers.push(setTimeout(() => Object.keys(rows).forEach(k => rows[k].li.style.setProperty('--r', GP.rank1[k])), t0 + GP.drops.length * 600 + 200));
    };
    reset();
    PLAY.group = (card, again) => {
      timers.forEach(clearTimeout); timers = [];
      if (!again) sequence(300);
      else {
        const out = list.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: EASE, fill: 'forwards' });
        out.onfinish = () => { reset(); out.cancel(); run(list, [{ opacity: 0 }, { opacity: 1 }], { duration: 320 }); sequence(420); };
      }
      return (again ? 420 : 300) + GP.drops.length * 600 + 700;
    };
  };
  const loop = (card, resumeMs, firstMs) => {
    const L = { on: false, t: 0, pend: null, fast: 1 };
    L.after = (ms, fn) => { L.pend = fn; clearTimeout(L.t); if (L.on) L.t = setTimeout(() => { L.pend = null; fn(); }, ms * L.fast); };
    L.start = () => { if (L.on) return; L.on = true; card.classList.add('live'); if (L.pend) L.after(firstMs || resumeMs, L.pend); firstMs = 0; };
    L.stop = () => { if (!L.on) return; L.on = false; clearTimeout(L.t); card.classList.remove('live'); };
    return L;
  };
  const TEAM = [['Tahap Brief', 'menyusun struktur halaman'], ['Tahap Desain', 'merancang tampilan mobile-first'], ['Tahap Kode', 'membangun fitur & integrasi WA'], ['Tahap Uji', 'cek kecepatan & responsivitas'], ['Tahap Rilis', 'setup domain, SSL & panduan']];
  const teamFx = c => {
    const box = $(c, '.tm'), discs = $$(c, '.tm-row .ini'), l1 = $(c, '.tm-v1'), l2 = $(c, '.tm-v');
    const L = loop(c, 1400, 2400);
    let i = 0;
    const sent = () => { swapText(l1, `${TEAM[i][0]} selesai`); box.classList.add('sent'); L.after(1700, next); };
    const next = () => {
      i = (i + 1) % TEAM.length;
      discs.forEach((d, k) => d.classList.toggle('on', k === i));
      swapText(l1, `${TEAM[i][0]} berjalan`);
      swapText(l2, `To ${TEAM[i][1]}`);
      box.classList.remove('sent');
      L.after(3200, sent);
    };
    L.pend = sent;   // Mara is already replying when the card comes into view
    return L;
  };
  const REPLIES = [
    { i: 'EX', ph: 'https://cdn.foldline.co/assets/clearday/foto/orang-ella.webp', n: 'Contoh Pertanyaan', s: 'Ilustrasi Bakery', q: '“Mau buat katalog kue dengan tombol pesan ke WA.”', r: 'Siap! Katalog produk lengkap dengan keranjang ke WhatsApp estimasi selesai dalam 7–10 hari kerja.' },
    { i: 'EX', ph: 'https://cdn.foldline.co/assets/clearday/foto/orang-owen.webp', n: 'Contoh Pertanyaan', s: 'Ilustrasi Bengkel', q: '“Apakah bisa tampilkan daftar layanan & lokasi?”', r: 'Bisa! Company profile mobile-friendly dengan peta Google Maps sudah termasuk di paket Starter.' },
    { i: 'EX', ph: 'https://cdn.foldline.co/assets/clearday/foto/orang-kyle.webp', n: 'Contoh Pertanyaan', s: 'Ilustrasi Toko', q: '“Butuh kasir web yang bisa cetak struk & cek stok.”', r: 'Cocok dengan konsep POS Web: pantau stok dan rekap omzet harian langsung dari HP atau laptop.' }
  ];
  const replyFx = c => {
    const box = $(c, '.cp'), out = $(c, '.cp-t'), btn = $(c, '.ink-sm'), fades = [$(c, '.cp-c'), $(c, '.cp-tx')];
    const ini = $(c, '.cp-i'), face = $(c, '.cp-i .ph'), nm = $(c, '.cp-n'), src = $(c, '.cp-s'), qt = $(c, '.cp-qt');
    const L = loop(c, 700, 1600);
    let i = 0, k = 0;
    const type = () => {
      const s = REPLIES[i].r, ch = s[k];
      box.classList.remove('wait');
      out.textContent = s.slice(0, ++k);
      if (k < s.length) L.after(ch === ',' ? 220 : ch === '.' ? 340 : 40, type);
      else { box.classList.add('wait'); L.after(1000, press); }
    };
    const press = () => {
      box.classList.remove('wait');
      btn.animate([{ transform: 'none' }, { transform: 'scale(.94)', offset: .4 }, { transform: 'none' }], { duration: 480, easing: EASE });
      L.after(220, done);
    };
    const done = () => { box.classList.add('sent'); warm(REPLIES[(i + 1) % REPLIES.length].ph); L.after(2800, next); };
    const next = () => {
      fades.forEach(el => el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: EASE, fill: 'forwards' }));
      L.after(200, () => {
        const r = REPLIES[i = (i + 1) % REPLIES.length];
        k = 0;
        ini.firstChild.nodeValue = r.i;   // the initials stay under the photo; a name without one shows them
        if (face) { face.hidden = !r.ph; if (r.ph) face.src = r.ph; }
        nm.textContent = r.n; src.textContent = '· ' + r.s; qt.textContent = r.q; out.textContent = '';
        box.classList.remove('sent'); box.classList.add('wait');
        fades.forEach(el => { el.getAnimations().forEach(a => a.cancel()); run(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 320 }); });
        L.after(900, type);
      });
    };
    box.classList.add('wait');
    k = REPLIES[0].r.length;
    L.pend = press;   // the first reply is already written when the card comes into view; the loop starts by sending it
    return L;
  };
  const loops = new Map(), seen = new Set(), busy = new WeakMap();
  cards.forEach(c => {
    const fx = c.dataset.fx;
    if (fx === 'team') loops.set(c, teamFx(c));
    else if (fx === 'reply') loops.set(c, replyFx(c));
    else { if (fx === 'group') groupFx(c); c.classList.add('pre'); }
  });
  const play = (c, again) => {
    const now = performance.now();
    if ((busy.get(c) || 0) > now) return;
    c.classList.remove('pre');
    busy.set(c, now + PLAY[c.dataset.fx](c, again));
  };
  let tabOn = !document.hidden;
  const io = new IntersectionObserver(es => es.forEach(e => {
    const c = e.target.closest('.bn'), L = loops.get(c);
    if (e.isIntersecting && e.intersectionRatio >= .5) {
      if (L) { seen.add(c); if (tabOn) L.start(); }
      else { play(c, false); io.unobserve(e.target); }
    } else if (!e.isIntersecting && L) { seen.delete(c); L.stop(); }
  }), { threshold: [0, .5] });
  cards.forEach(c => io.observe($(c, '.vg')));
  document.addEventListener('visibilitychange', () => {
    tabOn = !document.hidden;
    loops.forEach((L, c) => { if (tabOn && seen.has(c)) L.start(); else L.stop(); });
  });
  cards.forEach(c => {
    c.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'mouse' || !fine.matches) return;
      const L = loops.get(c);
      if (L) L.fast = .7;
      else if (!c.classList.contains('pre')) play(c, true);
    });
    c.addEventListener('pointerleave', () => { const L = loops.get(c); if (L) L.fast = 1; });
  });
  })();
  {
    const accBtns = [...cdRoot.querySelectorAll('#faq .acc-btn')];
    const setOpen = (btn, on) => { btn.closest('.acc-item').classList.toggle('open', on); btn.setAttribute('aria-expanded', String(on)); };
    accBtns.forEach((b, i) => setOpen(b, i === 0));
    accBtns.forEach((btn, i) => {
      btn.addEventListener('click', () => {
        const wasOpen = btn.getAttribute('aria-expanded') === 'true';
        accBtns.forEach(b => { if (b !== btn) setOpen(b, false); });
        setOpen(btn, !wasOpen);
      });
      btn.addEventListener('keydown', e => {
        const n = accBtns.length;
        const j = e.key === 'ArrowDown' ? (i + 1) % n : e.key === 'ArrowUp' ? (i - 1 + n) % n : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : -1;
        if (j < 0) return;
        e.preventDefault();
        accBtns[j].focus();
      });
    });
  }
  const flow = cdRoot.querySelector('#flow');
  const wires = flow.querySelector('svg.wires');
  const cvs = flow.querySelector('canvas.sparks');
  const ctx = cvs.getContext('2d');
  const glowEl = flow.querySelector('.n-glow');
  const nodeEl = flow.querySelector('.node');
  const ringEl = nodeEl.querySelector('.n-ring');
  const chips = [...flow.querySelectorAll('.schip')];
  const ports = chips.map(c => c.querySelector('.port'));
  const nums = [...flow.querySelectorAll('.st-n')];
  const NS = 'http://www.w3.org/2000/svg';
  const wideMQ = matchMedia('(min-width: 1024px)');
  const fineMQ = matchMedia('(hover: hover) and (pointer: fine)');
  const hex = getComputedStyle(cdRoot).getPropertyValue('--primary').trim() || '#1257E3';
  const RGB = [1, 3, 5].map(k => parseInt(hex.slice(k, k + 2), 16)).join(',');
  const col = a => `rgba(${RGB},${a.toFixed(3)})`;
  const IN_T = [2.7, 3.2, 2.5, 2.6, 3.3, 2.9];   // seconds per trip on a full-length curve, one per source
  const IN_P0 = [.14, .62, .38, .5, .02, .86];   // where each comet is when the diagram first shows
  const ANS_P = 4.2, RAIL_T = 2.4;               // the node answers every 4.2s; the rail light takes 2.4s end to end
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 64;
  { const s = sprite.getContext('2d'), g = s.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, col(.42)); g.addColorStop(.45, col(.13)); g.addColorStop(1, col(0));
    s.fillStyle = g; s.fillRect(0, 0, 64, 64); }
  let W = 0, H = 0, dpr = 1, ready = false, cx = 0, cy = 0, R = 0;
  let ins = [], rail = null, tail = 60;
  const ripples = [], waves = [];
  const comets = IN_T.map((T, i) => ({ T, p: IN_P0[i], wait: 0, speed: 1, alpha: 1, arrived: false }));
  let ansT = ANS_P - 1.2;
  let hover = -1, running = false, inView = false, raf = 0, last = 0, now = performance.now();
  const ease = p => p - Math.sin(2 * Math.PI * p) * .048;   // a calm flow: a touch slower at both ends
  function sample(el) {
    const len = el.getTotalLength(), step = 2, n = Math.max(2, Math.ceil(len / step) + 1), pts = new Float32Array(n * 2);
    for (let k = 0; k < n; k++) { const q = el.getPointAtLength(Math.min(len, k * step)); pts[2 * k] = q.x; pts[2 * k + 1] = q.y; }
    return { el, len, step, n, pts };
  }
  const P = [0, 0];
  function at(s, d) {
    const f = Math.max(0, Math.min(s.len, d)) / s.step, k = Math.min(s.n - 2, Math.floor(f)), t = f - k, a = s.pts;
    P[0] = a[2 * k] + (a[2 * k + 2] - a[2 * k]) * t;
    P[1] = a[2 * k + 1] + (a[2 * k + 3] - a[2 * k + 1]) * t;
    return P;
  }
  function firstLen(s, test) {
    for (let k = 0; k < s.n; k++) if (test(s.pts[2 * k], s.pts[2 * k + 1])) return Math.min(s.len, k * s.step);
    return s.len;
  }
  function addPath(d, cls) {
    const el = document.createElementNS(NS, 'path');
    el.setAttribute('d', d); el.setAttribute('class', cls); wires.appendChild(el);
    return el;
  }
  function build() {
    const box = flow.getBoundingClientRect();
    if (!box.width || !box.height) return;
    W = box.width; H = box.height;
    const wide = wideMQ.matches;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    cvs.width = Math.round(W * dpr); cvs.height = Math.round(H * dpr);
    wires.setAttribute('viewBox', `0 0 ${W} ${H}`);
    wires.textContent = '';
    const rel = el => { const r = el.getBoundingClientRect(); return { l: r.left - box.left, t: r.top - box.top, r: r.right - box.left, b: r.bottom - box.top, w: r.width, h: r.height }; };
    const n = rel(nodeEl);
    cx = n.l + n.w / 2; cy = n.t + n.h / 2; R = n.w / 2;
    glowEl.style.transform = `translate(${cx}px, ${cy}px)`; glowEl.style.opacity = '.85';
    const inNode = (x, y) => (x - cx) * (x - cx) + (y - cy) * (y - cy) <= R * R;
    tail = wide ? 64 : 40;
    rail = null;
    if (wide) {
      const a = rel(nums[0]), b = rel(nums[1]), c = rel(nums[2]);
      rail = { x1: a.l + a.w / 2, x3: c.l + c.w / 2, y: a.t + a.h / 2 };
      addPath(`M${rail.x1} ${rail.y}H${rail.x3}`, 'w-rail');
    }
    const rects = chips.map(rel);
    const midRowBottom = Math.max(rects[2].b, rects[3].b);
    ins = chips.map((c, i) => {
      const r = rects[i], sy = r.t + r.h / 2;
      let d;
      if (wide) {
        const left = i < 3, s = left ? 1 : -1, a = ((left ? i : i - 3) - 1) * .42;
        const ux = s * Math.cos(a), uy = -Math.sin(a), x0 = left ? r.r : r.l;
        const ex = cx - R * ux, ey = cy - R * uy, k = Math.abs(ex - x0);
        d = `M${x0 - s * 12} ${sy}H${x0}C${x0 + s * k * .5} ${sy} ${ex - ux * k * .42} ${ey - uy * k * .42} ${ex} ${ey}L${cx - ux * R * .3} ${cy - uy * R * .3}`;
      } else {
        const left = !(i & 1), s = left ? 1 : -1, row = i >> 1, x0 = left ? r.r : r.l;
        const start = `M${x0 - s * 12} ${sy}H${x0}`;
        if (row === 0) {
          const xc = cx - s * Math.max(3, (cx - (left ? r.r : 2 * cx - r.l)) * .35), yv = midRowBottom + 6;
          const b = 9 * Math.PI / 180, ex = cx - s * R * Math.sin(b), ey = cy - R * Math.cos(b), ux = s * Math.sin(b), uy = Math.cos(b), k = ey - yv;
          d = `${start}Q${xc} ${sy} ${xc} ${sy + 14}V${yv}C${xc} ${yv + k * .5} ${ex - ux * k * .45} ${ey - uy * k * .45} ${ex} ${ey}L${cx - ux * R * .3} ${cy - uy * R * .3}`;
        } else if (row === 1) {
          const b = 40 * Math.PI / 180, ex = cx - s * R * Math.sin(b), ey = cy - R * Math.cos(b), ux = s * Math.sin(b), uy = Math.cos(b), k = ey - sy;
          d = `${start}C${x0} ${sy + k * .5} ${ex - ux * k * .45} ${ey - uy * k * .45} ${ex} ${ey}L${cx - ux * R * .3} ${cy - uy * R * .3}`;
        } else {
          const b = 28 * Math.PI / 180, ex = cx - s * R * Math.sin(b), ey = cy + R * Math.cos(b), ux = s * Math.sin(b), uy = -Math.cos(b), k = sy - ey;
          d = `${start}C${x0} ${sy - k * .5} ${ex - ux * k * .45} ${ey - uy * k * .45} ${ex} ${ey}L${cx - ux * R * .3} ${cy - uy * R * .3}`;
        }
      }
      const s = sample(addPath(d, 'w-in'));
      s.vis0 = 12; s.arrive = firstLen(s, inNode);
      if (hover === i) s.el.classList.add('on');
      return s;
    });
    const ref = wide ? 260 : 200;
    ins.forEach((s, i) => { comets[i].T = IN_T[i] * Math.max(.55, Math.min(1.2, (s.arrive - s.vis0) / ref)); comets[i].arrived = ease(comets[i].p) * s.len >= s.arrive; });
    wires.classList.toggle('dim', hover >= 0);
    ready = true;
  }
  const PORT = [
    { backgroundColor: '#fff', boxShadow: `0 0 0 0 ${col(0)}`, easing: EASE },
    { backgroundColor: hex, boxShadow: `0 0 10px 3px ${col(.35)}`, offset: .25, easing: 'ease-in-out' },
    { backgroundColor: '#fff', boxShadow: `0 0 0 0 ${col(0)}` }];
  const RING = [{ scale: '1', easing: EASE }, { scale: '1.05', offset: .3, easing: 'ease-in-out' }, { scale: '1' }];
  const GLOW = [{ opacity: .85, easing: EASE }, { opacity: 1, offset: .3, easing: 'ease-in-out' }, { opacity: .85 }];
  const launch = i => ports[i].animate(PORT, { duration: 900 });
  function answer() {
    waves.push(now);
    ringEl.animate(RING, { duration: 1500 });
    glowEl.animate(GLOW, { duration: 1800 });
  }
  function tick(dt) {
    const f = Math.min(1, dt * 6);
    comets.forEach((c, i) => {
      const s = ins[i];
      c.speed += ((hover === i ? 2.2 : 1) - c.speed) * f;
      c.alpha += ((hover < 0 || hover === i ? 1 : .35) - c.alpha) * f;
      if (c.wait > 0) {
        c.wait -= dt * c.speed;
        if (c.wait <= 0) { c.wait = 0; c.p = 0; c.arrived = false; launch(i); }
        return;
      }
      c.p += dt * c.speed / c.T;
      if (!c.arrived && ease(c.p) * s.len >= s.arrive) { c.arrived = true; if (!ripples.length || now - ripples[ripples.length - 1] > 420) ripples.push(now); }
      if (c.p >= 1) { c.p = 1; c.wait = .25 + Math.random() * .9; }
    });
    ansT += dt;
    if (ansT >= ANS_P) { ansT -= ANS_P; answer(); }
    while (ripples.length && now - ripples[0] > 1100) ripples.shift();
    while (waves.length && now - waves[0] > 1900) waves.shift();
  }
  function comet(s, head, len, w, r, a, g) {
    const t0 = Math.max(0, head - len);
    at(s, t0); const x0 = P[0], y0 = P[1];
    ctx.beginPath(); ctx.moveTo(x0, y0);
    for (let d = t0 + 4; d < head; d += 4) { at(s, d); ctx.lineTo(P[0], P[1]); }
    at(s, head); const hx = P[0], hy = P[1];
    ctx.lineTo(hx, hy);
    const gr = ctx.createLinearGradient(x0, y0, hx, hy);
    gr.addColorStop(0, col(0)); gr.addColorStop(1, col(a));
    ctx.strokeStyle = gr; ctx.lineWidth = w; ctx.stroke();
    ctx.globalAlpha = a; ctx.drawImage(sprite, hx - g, hy - g, g * 2, g * 2); ctx.globalAlpha = 1;
    ctx.fillStyle = col(a); ctx.beginPath(); ctx.arc(hx, hy, r, 0, Math.PI * 2); ctx.fill();
  }
  function ring(t0, dur, grow, a0, w) {
    const k = (now - t0) / dur;
    if (k < 0 || k > 1) return;
    ctx.strokeStyle = col(a0 * (1 - k) * (1 - k)); ctx.lineWidth = w;
    ctx.beginPath(); ctx.arc(cx, cy, R + 2 + (1 - Math.pow(1 - k, 3)) * grow, 0, Math.PI * 2); ctx.stroke();
  }
  function paint(still) {
    if (!ready) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (still) {
      ins.forEach(s => comet(s, (s.vis0 + s.arrive) / 2 + tail * .4, tail, 2, 2.25, 1, 9));
      return;
    }
    for (const t0 of ripples) ring(t0, 1100, 18, .16, 1);
    for (const t0 of waves) ring(t0, 1800, 36, .26, 1.5);
    if (rail) {
      const u = ((ansT + RAIL_T / 2) % ANS_P) / RAIL_T;
      if (u <= 1) {
        const x = rail.x1 + (rail.x3 - rail.x1) * u, a = Math.pow(Math.sin(Math.PI * u), .7) * .55, half = 64;
        const g = ctx.createLinearGradient(x - half, 0, x + half, 0);
        g.addColorStop(0, col(0)); g.addColorStop(.5, col(a)); g.addColorStop(1, col(0));
        ctx.strokeStyle = g; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(x - half, rail.y); ctx.lineTo(x + half, rail.y); ctx.stroke();
      }
    }
    comets.forEach((c, i) => { if (c.wait <= 0) comet(ins[i], ease(c.p) * ins[i].len, tail, 2, 2.25, c.alpha, 9); });
  }
  function frame(t) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(.05, Math.max(0, (t - last) / 1000));
    last = t; now = t;
    if (!ready) return;
    tick(dt); paint(false);
  }
  function sync() {
    const go = ready && inView && !document.hidden && !reduce.matches;
    if (go && !running) { running = true; flow.classList.add('run'); last = now = performance.now(); raf = requestAnimationFrame(frame); }
    else if (!go && running) { running = false; flow.classList.remove('run'); cancelAnimationFrame(raf); }
    if (!running) paint(reduce.matches);
  }
  function setHover(i) {
    if (hover === i) return;
    hover = i;
    wires.classList.toggle('dim', i >= 0);
    ins.forEach((s, j) => s.el.classList.toggle('on', j === i));
  }
  chips.forEach((c, i) => {
    c.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && fineMQ.matches) setHover(i); });
    c.addEventListener('pointerleave', () => setHover(-1));
  });
  const rebuild = () => { build(); sync(); };
  rebuild();
  new ResizeObserver(rebuild).observe(flow);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(rebuild);
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { inView = es[es.length - 1].isIntersecting; sync(); }, { rootMargin: '64px 0px' }).observe(flow);
  else inView = true;
  document.addEventListener('visibilitychange', sync);
  reduce.addEventListener('change', sync);
})();
(() => {
  const hdr = cdRoot.querySelector('.site-header');
  const set = () => hdr.classList.toggle('is-solid', window.scrollY > 8);
  addEventListener('scroll', set, { passive: true });
  set();
})();
(() => {
  const sec = cdRoot.querySelector('#pricing');
  if (!sec) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const seg = sec.querySelector('.seg');
  const opts = [...seg.querySelectorAll('[role="radio"]')];
  const plans = sec.querySelector('.plans');
  const cards = [...plans.querySelectorAll('.plan-free, .plan-pro, .plan-team')];
  const fit = plans.querySelector('.fit');
  const live = cdRoot.querySelector('#fit-live');
  const NAMES = ['Starter', 'Bisnis', 'POS & Sistem'];
  let cur = Math.max(0, opts.findIndex(o => o.getAttribute('aria-checked') === 'true'));
  let sayT = 0, raf = 0;
  function place(animate) {
    const card = cards[cur];
    const face = card.querySelector('.face');
    const p = plans.getBoundingClientRect(), r = face.getBoundingClientRect();
    const still = !animate || reduce.matches;
    fit.classList.toggle('still', still);
    fit.style.transform = `translate(${r.left - p.left}px, ${r.top - p.top}px)`;
    fit.style.width = r.width + 'px';
    fit.style.height = r.height + 'px';
    fit.classList.toggle('is-sky', card.classList.contains('featured'));
    fit.classList.add('ready');
    if (still) { void fit.offsetWidth; cancelAnimationFrame(raf); raf = requestAnimationFrame(() => fit.classList.remove('still')); }
  }
  function say(t) { clearTimeout(sayT); live.textContent = ''; sayT = setTimeout(() => { live.textContent = t; }, 80); }
  function select(i, focus) {
    if (i !== cur) {
      cur = i;
      opts.forEach((o, j) => { const on = j === i; o.setAttribute('aria-checked', String(on)); o.tabIndex = on ? 0 : -1; });
      seg.style.setProperty('--i', i);
      cards.forEach((c, j) => { c.querySelector('.fit-sr').hidden = j !== i; });
      place(true);
      say(`Paling pas: ${NAMES[i]}`);
    }
    if (focus) opts[i].focus();
  }
  opts.forEach((o, i) => {
    o.addEventListener('click', () => select(i, false));
    o.addEventListener('keydown', e => {
      let n = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % opts.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + opts.length) % opts.length;
      else if (e.key === 'Home') n = 0;
      else if (e.key === 'End') n = opts.length - 1;
      if (n !== null) { e.preventDefault(); select(n, true); }
    });
  });
  seg.classList.add('still');
  place(false);
  requestAnimationFrame(() => requestAnimationFrame(() => seg.classList.remove('still')));
  if ('ResizeObserver' in window) new ResizeObserver(() => place(false)).observe(plans);
  else addEventListener('resize', () => place(false));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => place(false));
})();
(function () {
  'use strict';
  var ACCENT = [176, 212, 255], CORE = [255, 255, 255], DOT = [236, 244, 255];
  function KineticGrid(canvas, host, opts) {
    opts = opts || {};
    var ctx = canvas.getContext('2d');
    if (!ctx) return { attract: function () {}, release: function () {} };
    var RADIUS = 190, PULL = 20, PULL_R = 400, STIFF = 0.05, DAMP = 0.72, REST = 0.09;
    var reduceMQ = matchMedia('(prefers-reduced-motion: reduce)');
    var hoverMQ = matchMedia('(hover: hover) and (pointer: fine)');
    var conn = navigator.connection;
    var weak = (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) || !!(conn && conn.saveData);
    var isStatic = function () { return reduceMQ.matches || weak; };
    var W = 0, H = 0, dpr = 1, cell = 80, cols = 0, rows = 0, P = null, maxShift = 28;
    var raf = 0, running = false, visible = true, inView = true, last = 0, clock = 0, stillSince = 0;
    var ptr = { x: -1e4, y: -1e4, tx: -1e4, ty: -1e4, s: 0, ts: 0 };
    var magnet = null, ghost = { on: false, until: 0 }, ghostStarted = false, ripples = [];
    function layout() {
      var r = host.getBoundingClientRect();
      W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      var vw = window.innerWidth;
      cell = opts.cell ? opts.cell(vw) : vw >= 1100 ? 80 : vw >= 720 ? 64 : 56;
      maxShift = 0.35 * cell;
      var ax = opts.alignX ? +opts.alignX() || 0 : 0, ay = opts.alignY ? +opts.alignY() || 0 : 0;
      var ox = ((ax % cell) + cell) % cell, oy = ((ay % cell) + cell) % cell;
      var x0 = ox - cell, y0 = oy - cell;
      cols = Math.ceil((W + 2 * cell - x0) / cell) + 1;
      rows = Math.ceil((H + 2 * cell - y0) / cell) + 1;
      P = new Float32Array(cols * rows * 6);              // rest x, rest y, x, y, vx, vy
      for (var j = 0; j < rows; j++) for (var i = 0; i < cols; i++) {
        var k = (j * cols + i) * 6, x = x0 + i * cell, y = y0 + j * cell;
        P[k] = x; P[k + 1] = y; P[k + 2] = x; P[k + 3] = y; P[k + 4] = 0; P[k + 5] = 0;
      }
    }
    function infl(x, y) {
      if (ptr.s <= 0.001) return 0;
      var dx = x - ptr.x, dy = y - ptr.y, d = Math.sqrt(dx * dx + dy * dy);
      return d >= RADIUS ? 0 : Math.pow(1 - d / RADIUS, 3) * ptr.s;
    }
    function physics(now) {
      var n = cols * rows, energy = 0;
      ptr.x += (ptr.tx - ptr.x) * 0.2; ptr.y += (ptr.ty - ptr.y) * 0.2; ptr.s += (ptr.ts - ptr.s) * 0.08;
      energy += Math.abs(ptr.ts - ptr.s) * 10 + Math.abs(ptr.tx - ptr.x) + Math.abs(ptr.ty - ptr.y);
      ripples = ripples.filter(function (rp) { return now - rp.t0 < 900; });
      for (var p = 0; p < n; p++) {
        var b = p * 6, rx = P[b], ry = P[b + 1], gx = rx, gy = ry;
        if (ptr.s > 0.001) {
          var dx = ptr.x - rx, dy = ptr.y - ry, d = Math.sqrt(dx * dx + dy * dy);
          if (d > 0.001 && d < PULL_R) {
            var m = Math.min(maxShift, PULL * Math.pow(1 - d / PULL_R, 2) * ptr.s);
            gx += dx / d * m; gy += dy / d * m;
          }
        }
        for (var r = 0; r < ripples.length; r++) {
          var rp = ripples[r], k2 = (now - rp.t0) / 900, ring = 360 * k2;
          var ddx = rx - rp.x, ddy = ry - rp.y, dd = Math.sqrt(ddx * ddx + ddy * ddy) || 1;
          var band = 1 - Math.min(1, Math.abs(dd - ring) / 48);
          if (band > 0) { var push = 12 * band * (1 - k2); gx += ddx / dd * push; gy += ddy / dd * push; }
        }
        var vx = (P[b + 4] + (gx - P[b + 2]) * STIFF) * DAMP, vy = (P[b + 5] + (gy - P[b + 3]) * STIFF) * DAMP;
        P[b + 2] += vx; P[b + 3] += vy; P[b + 4] = vx; P[b + 5] = vy;
        energy = Math.max(energy, Math.abs(P[b + 2] - gx) + Math.abs(P[b + 3] - gy));
      }
      return energy + ripples.length;
    }
    function lineStyle(f) {
      var c, a;
      if (f < 0.6) { a = f / 0.6; c = [255 + (ACCENT[0] - 255) * a, 255 + (ACCENT[1] - 255) * a, 255 + (ACCENT[2] - 255) * a]; }
      else { a = (f - 0.6) / 0.4; c = [ACCENT[0] + (CORE[0] - ACCENT[0]) * a, ACCENT[1] + (CORE[1] - ACCENT[1]) * a, ACCENT[2] + (CORE[2] - ACCENT[2]) * a]; }
      return 'rgba(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ',' + (REST + 0.85 * f).toFixed(3) + ')';
    }
    function seg(x1, y1, x2, y2, f1) {
      var f = (f1 + infl(x2, y2)) / 2;
      if (f < 0.01) return;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
      ctx.lineWidth = 0.6 + 1.8 * f; ctx.strokeStyle = lineStyle(f); ctx.stroke();
    }
    function draw(restAlpha) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.beginPath();                                     // every rest line in one path
      for (var j = 0; j < rows; j++) for (var i = 0; i < cols; i++) {
        var b = (j * cols + i) * 6, x = P[b + 2], y = P[b + 3];
        if (i + 1 < cols) { ctx.moveTo(x, y); ctx.lineTo(P[b + 8], P[b + 9]); }
        if (j + 1 < rows) { var dn = b + cols * 6; ctx.moveTo(x, y); ctx.lineTo(P[dn + 2], P[dn + 3]); }
      }
      ctx.lineWidth = 0.5; ctx.strokeStyle = 'rgba(255,255,255,' + (restAlpha || REST) + ')'; ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.beginPath();
      for (var p = 0; p < cols * rows; p++) { var bb = p * 6; ctx.moveTo(P[bb + 2] + 0.9, P[bb + 3]); ctx.arc(P[bb + 2], P[bb + 3], 0.9, 0, 6.2832); }
      ctx.fill();
      if (ptr.s > 0.001) {                                 // a soft light under the pointer, then lit lines and dots
        var glow = ctx.createRadialGradient(ptr.x, ptr.y, 0, ptr.x, ptr.y, RADIUS * 1.3);
        glow.addColorStop(0, 'rgba(255,255,255,' + (0.10 * ptr.s).toFixed(3) + ')');
        glow.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = glow; ctx.fillRect(ptr.x - RADIUS * 1.3, ptr.y - RADIUS * 1.3, RADIUS * 2.6, RADIUS * 2.6);
        ctx.lineCap = 'round';
        var R = RADIUS + cell;
        for (var j2 = 0; j2 < rows; j2++) for (var i2 = 0; i2 < cols; i2++) {
          var b3 = (j2 * cols + i2) * 6, x1 = P[b3 + 2], y1 = P[b3 + 3];
          if (Math.abs(x1 - ptr.x) > R || Math.abs(y1 - ptr.y) > R) continue;
          var f1 = infl(x1, y1);
          if (i2 + 1 < cols) seg(x1, y1, P[b3 + 8], P[b3 + 9], f1);
          if (j2 + 1 < rows) { var d3 = b3 + cols * 6; seg(x1, y1, P[d3 + 2], P[d3 + 3], f1); }
          if (f1 > 0.01) {
            ctx.beginPath(); ctx.arc(x1, y1, 0.9 + 1.6 * f1, 0, 6.2832);
            ctx.fillStyle = 'rgba(' + DOT[0] + ',' + DOT[1] + ',' + DOT[2] + ',' + Math.min(1, 0.25 + f1).toFixed(3) + ')';
            ctx.fill();
          }
        }
      }
    }
    function ghostPos(t) { return { x: W * (0.5 + 0.32 * Math.sin(t * 0.00021)), y: H * (0.32 + 0.16 * Math.sin(t * 0.00033)) }; }
    function frame(now) {
      raf = 0;
      var dtms = Math.min(50, Math.max(1, now - last));
      if (ghost.on && now - last < 30) { raf = requestAnimationFrame(frame); return; }   // the ghost runs at 30fps
      last = now; clock += dtms;
      if (magnet) { ptr.tx = magnet.x; ptr.ty = magnet.y; ptr.ts = 1; }
      else if (ghost.on) {
        if (now > ghost.until) { ghost.on = false; ptr.ts = 0; }
        else { var g = ghostPos(clock); ptr.tx = g.x; ptr.ty = g.y; ptr.ts = 0.6; if (ptr.x < -9e3) { ptr.x = g.x; ptr.y = g.y; } }
      }
      var energy = physics(now);
      draw();
      var settled = energy < 0.05 && !ghost.on && !magnet && ripples.length === 0;
      if (settled) { if (!stillSince) stillSince = now; } else stillSince = 0;
      if (visible && !isStatic() && !(settled && now - stillSince > 1500)) raf = requestAnimationFrame(frame);
      else running = false;
    }
    function start() {
      if (running || !visible || isStatic()) return;
      running = true; last = performance.now(); stillSince = 0; raf = requestAnimationFrame(frame);
    }
    function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; running = false; }
    function staticFrame() {
      for (var p = 0; p < cols * rows; p++) { var b = p * 6; P[b + 2] = P[b]; P[b + 3] = P[b + 1]; P[b + 4] = 0; P[b + 5] = 0; }
      ptr.s = 0; ptr.ts = 0; draw(REST);
    }
    function toLocal(e) { var r = host.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    var downAt = null;
    window.addEventListener('pointermove', function (e) {
      if (isStatic() || (e.pointerType !== 'mouse' && e.pointerType !== 'pen')) return;
      var p = toLocal(e), inside = p.x >= 0 && p.y >= 0 && p.x <= W && p.y <= H;
      if (!magnet) { if (inside) { ptr.tx = p.x; ptr.ty = p.y; ptr.ts = 1; if (ptr.x < -9e3) { ptr.x = p.x; ptr.y = p.y; } } else ptr.ts = 0; }
      ghost.on = false; start();
    }, { passive: true });
    window.addEventListener('pointerdown', function (e) { if (e.pointerType === 'touch') downAt = { x: e.clientX, y: e.clientY }; }, { passive: true });
    window.addEventListener('pointerup', function (e) {
      if (e.pointerType !== 'touch' || !downAt || isStatic()) return;
      var moved = Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y); downAt = null;
      if (moved >= 10) return;
      var p = toLocal(e);
      if (p.x < 0 || p.y < 0 || p.x > W || p.y > H) return;
      ripples.push({ x: p.x, y: p.y, t0: performance.now() }); start();
    }, { passive: true });
    document.documentElement.addEventListener('mouseleave', function () { if (!magnet) { ptr.ts = 0; start(); } });
    var rT = 0;
    new ResizeObserver(function () {
      clearTimeout(rT);
      rT = setTimeout(function () { layout(); if (isStatic()) staticFrame(); else { draw(); start(); } }, 150);
    }).observe(host);
    new IntersectionObserver(function (es) {
      var e = es[es.length - 1]; inView = e.isIntersecting && e.intersectionRatio >= 0.01;
      visible = inView && !document.hidden;
      if (visible) {
        if (!ghostStarted && !hoverMQ.matches && !isStatic()) { ghostStarted = true; ghost.on = true; ghost.until = performance.now() + 5000; }
        start();
      } else stop();
    }, { threshold: [0, 0.01] }).observe(host);
    document.addEventListener('visibilitychange', function () { visible = inView && !document.hidden; visible ? start() : stop(); });
    if (reduceMQ.addEventListener) reduceMQ.addEventListener('change', function () { if (isStatic()) { stop(); staticFrame(); } else start(); });
    layout();
    if (isStatic()) staticFrame(); else draw();
    return {
      attract: function (el) {
        if (isStatic()) return;
        var r = el.getBoundingClientRect(), h = host.getBoundingClientRect();
        magnet = { x: r.left - h.left + r.width / 2, y: r.top - h.top + r.height / 2 };
        RADIUS = 220; ghost.on = false; start();
      },
      release: function () { magnet = null; RADIUS = 190; ptr.ts = 0; start(); }
    };
  }
  window.CleardayKineticGrid = KineticGrid;                   // shared with the closing card (opts.cell sets its cells)
  var sky = cdRoot.querySelector('.sky'), cv = sky && sky.querySelector('.kgrid');
  if (!cv) return;
  var grid = KineticGrid(cv, sky, { alignX: function () { return sky.clientWidth / 2; } });
  requestAnimationFrame(function () { cv.classList.add('is-on'); });
  var cta = sky.querySelector('.hero-actions .btn-ink');
  if (cta) {
    cta.addEventListener('pointerenter', function () { grid.attract(cta); });
    cta.addEventListener('pointerleave', function () { grid.release(); });
    cta.addEventListener('focus', function () { grid.attract(cta); });
    cta.addEventListener('blur', function () { grid.release(); });
  }
})();
(() => {
  'use strict';
  const sky = cdRoot.querySelector('.hero .sky');
  const stage = sky && sky.querySelector('.stage');
  if (!stage || !Element.prototype.animate) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const wideMQ = matchMedia('(min-width: 1024px)');
  const fineMQ = matchMedia('(hover: hover) and (pointer: fine)');
  const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
  const $ = (s, r = stage) => r.querySelector(s), $$ = (s, r = stage) => [...r.querySelectorAll(s)];
  const SRC = {
    store: { feed: 'Company Profile', icon: 'i-store', disc: 0 },
    market: { feed: 'Katalog Digital', icon: 'i-shop', disc: 1 },
    ios: { feed: 'Landing Page', icon: 'i-phone', disc: 2 },
    android: { feed: 'Kasir / POS', icon: 'i-tablet', disc: 2 },
    inbox: { feed: 'Konsultasi WA', icon: 'i-inbox', disc: 3 }
  };
  const FEED = [
    { q: '“Butuh sistem kasir & stok untuk kafe.”', s: 'android', t: 'sl' },
    { q: '“Mau buat katalog hijab ke WhatsApp.”', s: 'market', t: 'll' },
    { q: '“Company profile untuk usaha kontraktor.”', s: 'store', t: 'ld' },
    { q: '“Landing page promo launching cabang.”', s: 'ios' },
    { q: '“Tampilan website rapi dibuka dari HP.”', s: 'inbox', t: 'zs' },
    { q: '“Ingin fitur cetak struk thermal 58mm.”', s: 'android', t: 'sl' },
    { q: '“Perlu web profil agar muncul di Google.”', s: 'store', t: 'ld' },
    { q: '“Katalog kue lebaran dengan harga paket.”', s: 'market' },
    { q: '“Update stok produk mudah dari HP.”', s: 'market', t: 'll' },
    { q: '“Laporan omzet harian otomatis.”', s: 'android', t: 'sl' },
    { q: '“Konsultasi redesign web lama kami.”', s: 'inbox' }
  ];
  const REPLY = [
    { i: 'EX', ph: 'orang-leo', n: 'Contoh Brief', s: 'Simulasi', k: 'Ilustrasi UMKM', p: 'Kasir / POS Web',
      q: '“Rencana buat sistem kasir berbasis web yang mudah dipakai staf baru.”', short: '“Rencana sistem kasir web.”',
      r: 'Siap! Kami bisa rancang POS berbasis web yang ringan, mendukung stok real-time, cetak struk, dan laporan harian.' },
    { i: 'EX', ph: 'orang-ana', n: 'Contoh Brief', s: 'Simulasi', k: 'Ilustrasi Jasa', p: 'Katalog Digital',
      q: '“Bisa buat halaman daftar harga dan cek status layanan pelanggan?”', short: '“Halaman harga & cek status.”',
      r: 'Bisa! Pelanggan cukup masukkan kode nota untuk melihat progres layanan langsung dari browser HP.' },
    { i: 'EX', ph: 'orang-paula', n: 'Contoh Brief', s: 'Simulasi', k: 'Ilustrasi Usaha', p: 'Company Profile',
      q: '“Butuh web profil yang rapi untuk penawaran ke calon pelanggan.”', short: '“Web profil untuk penawaran.”',
      r: 'Tentu. Kami rancang tampilan profesional lengkap dengan daftar layanan, galeri, dan tombol penawaran WA.' },
    { i: 'EX', ph: 'orang-dana', n: 'Contoh Brief', s: 'Simulasi', k: 'Ilustrasi Kafe', p: 'Company Profile',
      q: '“Apakah domain dan SSL sudah sekalian dibantu setup?”', short: '“Setup domain dan SSL?”',
      r: 'Bisa dibantu sekaligus. Mulai dari koneksi domain .com/.id, SSL aman, hingga optimasi dasar agar muncul di Google.' },
    { i: 'EX', ph: 'orang-owen', n: 'Contoh Brief', s: 'Simulasi', k: 'Ilustrasi Bengkel', p: 'Landing Page',
      q: '“Estimasi pengerjaan landing page promo berapa lama?”', short: '“Estimasi landing page?”',
      r: 'Untuk landing page satu halaman biasanya 5–7 hari kerja sudah siap tayang dan terhubung langsung ke WhatsApp.' },
    { i: 'EX', ph: 'orang-marco', n: 'Contoh Brief', s: 'Simulasi', k: 'Ilustrasi Toko', p: 'Katalog Digital',
      q: '“Kalau nanti mau tambah produk sendiri apakah mudah?”', short: '“Tambah produk sendiri?”',
      r: 'Sangat mudah. Tersedia panel admin sederhana untuk tambah foto, ganti harga, dan atur stok dari HP.' },
    { i: 'EX', ph: 'orang-kyle', n: 'Contoh Brief', s: 'Simulasi', k: 'Ilustrasi Retail', p: 'Kasir / POS Web',
      q: '“Apakah laporan bulanan bisa diunduh ke Excel?”', short: '“Ekspor laporan Excel?”',
      r: 'Bisa. Rekap transaksi harian dan bulanan dapat dirancang agar bisa diekspor ke CSV/Excel untuk pembukuan.' },
    { i: 'EX', ph: 'orang-hana', n: 'Contoh Brief', s: 'Simulasi', k: 'Ilustrasi Bakery', p: 'Katalog Digital',
      q: '“Bisa pasang link katalog di bio Instagram kami?”', short: '“Link katalog di Instagram?”',
      r: 'Bisa sekali. Tampilan mobile-first sehingga pengunjung dari Instagram langsung nyaman memilih produk.' },
    { i: 'EX', ph: 'orang-ella', n: 'Contoh Brief', s: 'Simulasi', k: 'Ilustrasi Klinik', p: 'Company Profile',
      q: '“Apakah ada bantuan revisi setelah website jadi?”', short: '“Bantuan revisi website?”',
      r: 'Ada. Setiap pengerjaan sudah termasuk revisi desain dan panduan penggunaan agar mudah dikelola sendiri.' }
  ];
  const BASE = { read: 447, sl: 33, ll: 19, ld: 14, zs: 8 };
  const CAP = { sl: 36, ll: 22, ld: 17, zs: 10 };
  const part = { list: $('.in-list'), reply: $('.reply-card .face'), cap: $('.stack.r .chipcard .k-c'), bars: $('.a-bars'), read: $('.answer .a-head .roll') };
  const drawn = {};
  Object.keys(part).forEach(k => { drawn[k] = part[k].innerHTML; });
  const glass = { side: $$('.stack.side > .glass'), mid: $$('.stack.mid > .glass') };
  const S = { q: [], acc: 0, since: 0, live: false, timer: 0 };
  const clock = () => S.acc + (S.live ? performance.now() - S.since : 0);
  const arm = () => {
    clearTimeout(S.timer);
    if (S.live && S.q.length) S.timer = setTimeout(tick, Math.max(0, S.q[0].t - clock()));
  };
  const tick = () => { const now = clock(); while (S.q.length && S.q[0].t <= now + 4) S.q.shift().fn(); arm(); };
  const at = (ms, fn) => { S.q.push({ t: clock() + ms, fn }); S.q.sort((a, b) => a.t - b.t); arm(); };
  const setLive = on => {
    if (on === S.live) return;
    if (on) { S.since = performance.now(); S.live = true; arm(); }
    else { S.acc = clock(); S.live = false; clearTimeout(S.timer); }
  };
  let on = false, fi = 0, beat = 0, ri = 0, pages = [], dirty = false;
  const n = { read: BASE.read, sl: BASE.sl, ll: BASE.ll, ld: BASE.ld, zs: BASE.zs };
  const label = a => (a ? `${a} mnt lalu` : 'baru saja');
  function roll(el, v) {
    const kids = [...el.children], old = kids[kids.length - 1];
    kids.slice(0, -1).forEach(k => k.remove());
    const s = document.createElement('span');
    s.textContent = v;
    el.appendChild(s);
    old.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-.45em)' }], { duration: 200, easing: EASE, fill: 'forwards' }).onfinish = () => old.remove();
    s.animate([{ opacity: 0, transform: 'translateY(.45em)' }, { opacity: 1, transform: 'none' }], { duration: 360, delay: 60, easing: EASE, fill: 'backwards' });
  }
  const setFig = (el, v) => { const s = document.createElement('span'); s.textContent = v; el.replaceChildren(s); };
  const rowOf = t => part.bars.querySelector(`[data-t="${t}"]`);
  function bars() {
    const max = Math.max(n.sl, n.ll, n.ld, n.zs);
    ['sl', 'll', 'ld', 'zs'].forEach(t => { rowOf(t).querySelector('.bar i').style.transform = `scaleX(${(n[t] / max).toFixed(3)})`; });
  }
  function resetFigures() {
    if (!dirty) return;
    dirty = false;
    Object.assign(n, BASE);
    setFig(part.read, n.read);
    ['sl', 'll', 'ld', 'zs'].forEach(t => setFig(rowOf(t).querySelector('.roll'), n[t]));
    bars();
  }
  function feedItem(it) {
    const src = SRC[it.s], li = document.createElement('li');
    li.innerHTML = `<span class="sd"><svg class="ico"><use href="#${src.icon}"/></svg></span><div class="k-txt"><p class="m"></p><p class="k-c"></p></div>`;
    li.querySelector('.m').textContent = it.q;
    li.querySelector('.k-c').textContent = `${src.feed} · baru saja`;
    li.dataset.src = src.feed;
    li.dataset.age = 0;
    return li;
  }
  function arrive(it) {
    if (!wideMQ.matches) return;
    const ul = part.list, rows = $$(':scope > li:not(.out)', ul), dt = 1 + (beat % 2);
    rows.forEach(li => {
      const a = +li.dataset.age + dt;
      li.dataset.age = a;
      li.querySelector('.k-c').textContent = `${li.dataset.src} · ${label(a)}`;
    });
    const out = rows[rows.length - 1], li = feedItem(it);
    out.classList.add('out');
    ul.prepend(li);
    rows.slice(0, -1).forEach(r => r.animate([{ transform: 'translateY(-100%)' }, { transform: 'none' }], { duration: 420, easing: EASE }));
    out.animate([{ opacity: 1, transform: 'translateY(-100%)' }, { opacity: 0, transform: 'none' }], { duration: 420, easing: EASE, fill: 'forwards' }).onfinish = () => out.remove();
    li.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 100, easing: EASE, fill: 'backwards' });
    $$('.src-stack .lit')[SRC[it.s].disc].animate([
      { opacity: 0, easing: 'ease-out' }, { opacity: 1, offset: .2 }, { opacity: 1, offset: .45, easing: 'ease-in-out' }, { opacity: 0 }
    ], { duration: 1100 });
    $('.live-dot i').animate([{ opacity: .45, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(3.2)' }], { duration: 1000, easing: EASE });
  }
  function tickRead() { n.read++; dirty = true; roll(part.read, n.read); }
  function count(t) {
    if (n[t] >= CAP[t]) return;
    n[t]++; dirty = true;
    roll(rowOf(t).querySelector('.roll'), n[t]);
    bars();
  }
  function page(i) {
    const c = REPLY[i], nx = REPLY[(i + 1) % REPLY.length], pg = document.createElement('div');
    pg.className = 'rp-page';
    pg.innerHTML = '<div class="r-head"><span class="ini"></span><div class="k-txt"><p class="k-t"></p><p class="k-c"></p></div></div><p class="r-quote"></p>' +
      '<div class="r-reply"><p class="k-c"><svg class="ico"><use href="#i-check"/></svg>Sent from Clearday</p><p class="rr"></p></div>' +
      '<div class="r-reply r-next"><p class="k-c">Next in queue</p><p class="rq"></p></div>';
    pg.querySelector('.ini').textContent = c.i;
    pg.querySelector('.k-t').textContent = c.n;
    const kc = pg.querySelector('.r-head .k-c'), nxs = document.createElement('span');
    nxs.className = 'nx';
    nxs.textContent = ` · ${c.p}`;
    kc.append(c.k, nxs);
    pg.querySelector('.r-quote').textContent = c.q;
    pg.querySelector('.rr').textContent = c.r;
    pg.querySelector('.rq').textContent = `${nx.short} · ${nx.s}`;
    return pg;
  }
  function warm(i) {
    const ini = pages[i] && pages[i].querySelector('.ini');
    if (!ini || ini.querySelector('img')) return;
    const img = new Image(32, 32);
    img.className = 'ph';
    img.alt = '';
    img.decoding = 'async';
    img.src = `https://cdn.foldline.co/assets/clearday/foto/${REPLY[i].ph}.webp`;
    ini.appendChild(img);
  }
  const pop = (el, delay) => el && el.animate([{ opacity: 0, transform: 'scale(.4)' }, { opacity: 1, transform: 'none' }], { duration: 360, delay, easing: EASE, fill: 'backwards' });
  function nextReply() {
    if (!wideMQ.matches) return;
    const old = pages[ri];
    ri = (ri + 1) % pages.length;
    const nw = pages[ri];
    warm((ri + 1) % pages.length);
    nw.classList.add('on');
    const fade = old.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, easing: EASE, fill: 'forwards' });
    fade.onfinish = () => { old.classList.remove('on'); fade.cancel(); };
    nw.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 120, easing: EASE, fill: 'backwards' });
    pop(nw.querySelector('.r-reply .ico'), 500);
  }
  function posted() {
    if (!wideMQ.matches) return;
    const cap = part.cap, txt = `${REPLY[ri].s} · baru saja`;
    const out = cap.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: EASE, fill: 'forwards' });
    out.onfinish = () => {
      cap.textContent = txt;
      out.cancel();
      cap.animate([{ opacity: 0, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: EASE, fill: 'backwards' });
    };
    pop($('.stack.r .chipcard .st-ok .ico'), 160);
  }
  function beatOnce() {
    const it = FEED[fi];
    fi = (fi + 1) % FEED.length;
    arrive(it);
    at(1250, tickRead);
    if (it.t) at(1550, () => count(it.t));
    if (beat % 2) { at(2500, nextReply); at(3350, posted); }
    beat++;
    at(4000 + Math.random() * 400, beatOnce);
  }
  let vw = innerWidth, vh = innerHeight, tx = 0, ty = 0, cx = 0, cy = 0, praf = 0, plast = 0;
  const depthOn = () => on && wideMQ.matches && fineMQ.matches;
  function paint() {
    const s = `${(cx * 8).toFixed(2)}px ${(cy * 4).toFixed(2)}px`, m = `${(cx * 4).toFixed(2)}px ${(cy * 2).toFixed(2)}px`;
    glass.side.forEach(g => { g.style.translate = s; });
    glass.mid.forEach(g => { g.style.translate = m; });
  }
  function step(now) {
    praf = 0;
    const k = 1 - Math.exp(-Math.min(64, now - plast) / 220);
    plast = now;
    cx += (tx - cx) * k; cy += (ty - cy) * k;
    if (Math.abs(tx - cx) + Math.abs(ty - cy) < .002) { cx = tx; cy = ty; }
    paint();
    if ((cx !== tx || cy !== ty) && S.live) praf = requestAnimationFrame(step);
  }
  const kick = () => { if (!praf && S.live && depthOn()) { plast = performance.now(); praf = requestAnimationFrame(step); } };
  const flat = () => { cancelAnimationFrame(praf); praf = 0; tx = ty = cx = cy = 0; glass.side.concat(glass.mid).forEach(g => { g.style.translate = ''; }); };
  addEventListener('resize', () => { vw = innerWidth; vh = innerHeight; }, { passive: true });
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    tx = 1 - 2 * e.clientX / vw;
    ty = 1 - 2 * e.clientY / vh;
    kick();
  }, { passive: true });
  document.documentElement.addEventListener('mouseleave', () => { tx = ty = 0; kick(); });
  const onLayout = () => { if (!depthOn()) flat(); };
  wideMQ.addEventListener('change', onLayout);
  fineMQ.addEventListener('change', onLayout);
  function start() {
    if (on) return;
    on = true;
    fi = beat = ri = 0;
    Object.assign(n, BASE);
    dirty = false;
    $$(':scope > li', part.list).forEach(li => {
      const [src, t] = li.querySelector('.k-c').textContent.split(' · ');
      li.dataset.src = src;
      li.dataset.age = parseInt(t, 10) || 0;
    });
    const box = $('.rp-pages', part.reply);
    pages = [box.firstElementChild];
    for (let i = 1; i < REPLY.length; i++) { const pg = page(i); box.appendChild(pg); pages.push(pg); }
    warm(1);
    S.q = []; S.acc = 0;
    at(2400, beatOnce);   // the first review comes in once the still first screen has been read
  }
  function stop() {
    if (!on) return;
    on = false;
    setLive(false);
    S.q = [];
    flat();
    Object.keys(part).forEach(k => { part[k].getAnimations({ subtree: true }).forEach(a => a.cancel()); part[k].innerHTML = drawn[k]; });
    pages = [];
  }
  let inView = !('IntersectionObserver' in window);
  function sync() {
    if (reduce.matches) stop(); else start();
    const live = on && inView && !document.hidden;
    sky.classList.toggle('is-live', live);
    if (!inView) resetFigures();
    setLive(live);
    if (live) kick();
    else if (praf) { cancelAnimationFrame(praf); praf = 0; }
  }
  if (!inView) new IntersectionObserver(es => { inView = es[es.length - 1].isIntersecting; sync(); }).observe(sky);
  document.addEventListener('visibilitychange', sync);
  reduce.addEventListener('change', sync);
  sync();
})();
(function () {
  'use strict';
  var card = cdRoot.querySelector('#cta .cta');
  var cv = card && card.querySelector('.cta-grid'), KG = window.CleardayKineticGrid;
  if (!cv || !KG) return;
  var grid = KG(cv, card, {
    alignX: function () { return card.clientWidth / 2; },
    alignY: function () { return card.clientHeight / 2; },
    cell: function (vw) { return vw >= 1100 ? 64 : vw >= 720 ? 56 : 48; }
  });
  var PAD = 20, BLUR = 10, texts = card.querySelectorAll('.pill, .h, .intro, .facts');
  function knockout() {
    var c = card.getBoundingClientRect(), W = Math.round(c.width), H = Math.round(c.height), holes = '';
    texts.forEach(function (el) {
      var r;
      if (el.classList.contains('pill')) r = el.getBoundingClientRect();
      else { var rg = document.createRange(); rg.selectNodeContents(el); r = rg.getBoundingClientRect(); }
      if (!r.width) return;
      var h = r.height + 2 * PAD;
      holes += '<rect x="' + (r.left - c.left - PAD).toFixed(1) + '" y="' + (r.top - c.top - PAD).toFixed(1) +
        '" width="' + (r.width + 2 * PAD).toFixed(1) + '" height="' + h.toFixed(1) + '" rx="' + Math.min(h / 2, 48).toFixed(1) + '"/>';
    });
    var box = ' x="0" y="0" width="' + W + '" height="' + H + '"';
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '">' +
      '<filter id="b" filterUnits="userSpaceOnUse"' + box + '><feGaussianBlur stdDeviation="' + BLUR + '"/></filter>' +
      '<mask id="m" maskUnits="userSpaceOnUse"' + box + '><rect' + box + ' fill="#fff"/><g filter="url(#b)">' + holes + '</g></mask>' +
      '<rect' + box + ' mask="url(#m)"/></svg>';
    var url = 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
    cv.style.webkitMaskImage = url; cv.style.maskImage = url;
  }
  knockout();
  var kT = 0;
  if ('ResizeObserver' in window) new ResizeObserver(function () { clearTimeout(kT); kT = setTimeout(knockout, 120); }).observe(card);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(knockout);
  requestAnimationFrame(function () { cv.classList.add('is-on'); });
  var btn = card.querySelector('.cta-actions .btn-ink');
  if (btn) {
    btn.addEventListener('pointerenter', function () { grid.attract(btn); });
    btn.addEventListener('pointerleave', function () { grid.release(); });
    btn.addEventListener('focus', function () { grid.attract(btn); });
    btn.addEventListener('blur', function () { grid.release(); });
  }
})();
(() => {
  const w = cdRoot.querySelector('.site-footer .f-word');
  if (!w) return;
  if (!('IntersectionObserver' in window)) { w.classList.add('is-live'); return; }
  new IntersectionObserver(es => w.classList.toggle('is-live', es[es.length - 1].isIntersecting)).observe(w);
})();
})();
}
