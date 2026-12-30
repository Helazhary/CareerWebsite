/* The game: levels, the board, dragging, the scale, the coach. Content is in content*.js, mini-games in mini.js. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const L = LEDGER, A = L.ACCOUNTS, fmt = L.fmt;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

  /* ---------------- saved progress ---------------- */
  const KEY = 'sunny-books-ch3-v1';
  const save = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })();
  save.done = save.done || {}; save.set = Object.assign({ voice: true, speed: 1, sfx: true }, save.set || {});
  save.cps = save.cps || {};   // one mid-level checkpoint per level
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) { } };

  /* ---------------- phone layout: one view at a time, pieces docked at the bottom ---------------- */
  const PH = matchMedia('(max-width:900px),(max-height:500px)'), HOVER = matchMedia('(hover:hover)');
  const isPhone = window.isPhone = () => PH.matches;
  window.tapify = h => isPhone() ? String(h).replace(/\bClick\b/g, 'Tap').replace(/\bclick\b/g, 'tap').replace(/ · keyboard [CR]/g, '').replace('Drag each payment slip to Cash', 'For each payment, tap Cash').replace(/the panel below the sheet/g, 'the Income tab').replace(/in the panel under the sheet/g, 'in the Income tab') : h;
  window.readNum = v => { v = String(v).replace(/[\s$]/g, ''); if (/^[^.,]*,\d{1,2}$/.test(v)) v = v.replace(',', '.'); return parseFloat(v.replace(/,/g, '')); };
  const viewOf = el => !el || !el.closest ? null : el.closest('#colA') ? 'a' : el.closest('#colLE') ? 'le' : el.closest('#jrnPane') ? 'j' : el.closest('#isPane') ? 'is' : el.id === 'dock' ? ($('#jrnPane').classList.contains('hide') ? 'is' : 'j') : null;
  function setView(v) {
    const b = document.body; b.dataset.view = v === 'task' ? 'task' : 'sheet'; if (v !== 'task') b.dataset.sheet = v;
    if (isPhone() && (v === 'is' || v === 'j')) tab(v === 'is' ? 'is' : 'journal');
    $$('#phTabs button').forEach(t => { const on = t.dataset.v === v; t.classList.toggle('on', on); if (on) t.classList.remove('dot'); });
  }
  const lastSheet = () => document.body.dataset.sheet || 'a';
  function toDock(sel) { const e = $(sel); if (isPhone() && e) $('#phDock').append(e); }
  function layout() {
    document.body.classList.toggle('ph', isPhone());
    if (isPhone()) { toDock('#tray'); if (EV && EV.done) toDock('#evDone'); }
    else { [...$('#phDock').children].forEach(e => $('#stage').append(e)); }
  }
  PH.addEventListener('change', layout);

  /* ---------------- state ---------------- */
  const S = { li: 0, fi: -1, bal: L.blank(), world: null, mode: 'simple', flags: {}, journal: [], evStars: [], demo: null, busy: false, isAtClose: null };
  window.GAME = S;

  /* replay the canonical year up to the start of level i (and its journal) */
  function replay(upto) {
    const b = L.blank(), jr = [], flags = {};
    for (let i = 0; i < upto; i++) {
      const lv = LEVELS[i];
      lv.flow.forEach(it => {
        if (it.type === 'event') { const lines = it.tokens.flatMap(t => t.lines); L.post(b, lines); if (lv.id !== 'L1') jr.push({ date: it.date || lv.date, title: it.title, lines }); }
        else if (it.type === 'ff') { L.post(b, it.lines); jr.push({ date: it.date || lv.date, title: it.title, lines: it.lines }); }
        else if (it.type === 'rush') { const lines = rushLines(it); L.post(b, lines); jr.push({ date: lv.date, title: 'Order rush (one week)', lines: compact(lines) }); }
        else if (it.type === 'close') { S.isAtClose = { ...b }; L.closeYear(b); jr.push({ date: '2026-12-31', title: 'Close the year into retained earnings', lines: [] , closing: true }); }
        else if (it.type === 'reveal') flags.split = true;
      });
    }
    return { b, jr, flags };
  }
  function rushLines(it) { return it.orders.flatMap(o => { const a = Math.abs(o.amt), ac = o.pay === 'cash' ? 'cash' : 'ar'; return o.amt > 0 ? [{ acct: ac, dr: a }, { acct: 'rev', cr: a }] : [{ acct: 'rev', dr: a }, { acct: ac, cr: a }]; }); }
  function compact(lines) { const m = {}; lines.forEach(l => { const k = l.acct; m[k] = (m[k] || 0) + (l.dr || 0) - (l.cr || 0); }); return Object.entries(m).filter(([, v]) => Math.abs(v) > 0.01).map(([acct, v]) => v > 0 ? { acct, dr: L.r1(v) } : { acct, cr: L.r1(-v) }).sort((a, b) => (b.dr ? 1 : 0) - (a.dr ? 1 : 0)); }
  window.replayTo = replay;

  /* ---------------- glossary links ---------------- */
  const GT = (window.GLOSSARY || []).slice().sort((a, b) => b.match.length - a.match.length);
  function glossify(el) {
    if (!el || !GT.length) return;
    const seen = new Set();
    const walk = node => {
      if (node.nodeType === 3) {
        let txt = node.nodeValue; if (!txt.trim()) return;
        for (const g of GT) {
          if (seen.has(g.key)) continue;
          const re = new RegExp('(^|[^A-Za-z&])(' + g.match.replace(/[.*+?^${}()|[\]\\&]/g, m => '\\' + m) + ')(?![A-Za-z])', g.cs ? '' : 'i');
          const m = re.exec(txt);
          if (!m) continue;
          seen.add(g.key);
          const start = m.index + m[1].length, end = start + m[2].length;
          const after = node.splitText(start); after.splitText(m[2].length);
          const span = document.createElement('span'); span.className = 'gt'; span.dataset.g = g.key; span.textContent = after.nodeValue; after.replaceWith(span);
          walk(span.nextSibling || document.createTextNode('')); return;
        }
      } else if (node.nodeType === 1 && !['BUTTON', 'INPUT', 'SCRIPT', 'STYLE', 'SVG', 'svg'].includes(node.tagName) && !node.classList.contains('gt') && !node.classList.contains('nogt')) [...node.childNodes].forEach(walk);
    };
    walk(el);
  }
  const pop = $('#pop');
  function showPop(t) { const g = (window.GLOSSARY || []).find(x => x.key === t.dataset.g); if (!g) return; pop.innerHTML = `<b>${esc(g.term)}</b>${g.abbr ? `<div class="ab">${esc(g.abbr)}</div>` : ''}${esc(g.def)}`; pop.style.display = 'block'; const r = t.getBoundingClientRect(); const w = pop.offsetWidth, h = pop.offsetHeight; pop.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left)) + 'px'; pop.style.top = (r.bottom + 8 + h > innerHeight ? r.top - h - 8 : r.bottom + 8) + 'px'; }
  /* a mouse hovers; a finger taps. (Popping on a finger's fake hover would swallow the tap on iOS.) */
  document.addEventListener('mouseover', e => { if (!HOVER.matches) return; const t = e.target.closest('.gt, .chip[data-g]'); if (t) showPop(t); });
  document.addEventListener('click', e => { if (HOVER.matches) return; const t = !sel && !e.target.closest('.tgt, .opt, .draft .row, #rwSheet .rwr') && e.target.closest('.gt, .chip[data-g]'); if (t) showPop(t); else pop.style.display = 'none'; });
  document.addEventListener('mouseout', e => { if (HOVER.matches && e.target.closest('.gt, .chip[data-g]')) pop.style.display = 'none'; });

  /* ---------------- sounds (made on the fly, no files) ---------------- */
  let ac = null;
  function tone(freqs, { dur = .12, type = 'sine', gap = .07, vol = .08 } = {}) {
    if (!save.set.sfx) return;
    try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    if (ac.state !== 'running') ac.resume().catch(() => { });
    freqs.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t0 = ac.currentTime + i * gap; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + .01); g.gain.exponentialRampToValueAtTime(.0001, t0 + dur); o.connect(g); g.connect(ac.destination); o.start(t0); o.stop(t0 + dur + .02); });
  }
  const SFX = { pick: () => tone([880], { dur: .06, vol: .04 }), ok: () => tone([784, 1047], { dur: .16 }), coin: () => tone([1568, 2093], { dur: .1, type: 'triangle', gap: .05, vol: .05 }), bad: () => tone([196, 165], { dur: .18, type: 'sawtooth', vol: .035 }), bal: () => tone([523, 659, 784], { dur: .22, gap: .09 }), win: () => tone([523, 659, 784, 1047], { dur: .3, gap: .11 }) };
  window.SFX = SFX;

  /* ---------------- board ---------------- */
  function shown() { return S.demo || S.bal; }
  function visibleRows() {
    const lv = LEVELS[S.li], v = new Set();
    const b = S.bal;
    const add = k => { if (!A[k] || A[k].side === 'I') return; v.add(A[k].part || k); };
    Object.keys(A).forEach(k => { if (Math.abs(b[k]) > 0.001) add(k); });
    LEVELS.slice(0, S.li + 1).forEach(l => l.flow.forEach(it => {
      (it.tokens || []).forEach(t => { if (t.row === 'paidin') v.add('paidin'); else if (t.row && t.row !== 'bin') add(t.row); (t.lines || []).forEach(x => add(x.acct)); });
      (it.lines || []).forEach(x => add(x.acct)); if (it.type === 'rush') { add('cash'); add('ar'); }
    }));
    ['prepaid', 'defrev', 'cpltd'].forEach(r => v.add(r));
    return v;
  }
  function rowName(k) { if (k === 'ppe') return 'Property, plant & equipment (PP&E)'; if (k === 'paidin') return 'Paid-in capital'; return A[k].name; }
  function renderBoard() {
    const vis = visibleRows(), ex = !!S.flags.expand, split = !!S.flags.split;
    const half = '<span class="half l">DR</span><span class="half r">CR</span>';
    const row = (k, cls = '', drop = true) => `<div class="row ${cls} ${drop ? 'drop' : ''}" id="row-${k}" ${drop ? `data-row="${k}"` : ''}><span class="nm">${esc(rowName(k))}</span>${k === 're' ? '<span class="is hide" id="reNI"></span>' : ''}<span class="delta"></span><span class="v num" data-v="${k}">—</span>${drop ? half : ''}</div>`;
    const sec = (s, rows) => `<div class="sec" data-sec="${s.id}" data-side="${s.side}"><h4>${s.name}</h4>${rows}<div class="row tot" id="tot-${s.id}"><span class="nm">Total ${s.name.toLowerCase().replace("shareholders' ", 'shareholders’ ')}</span><span class="v num">—</span></div></div>`;
    const rowsFor = id => L.ROWS[id].filter(k => {
      if (k === 'paidin') return !split && vis.has('paidin');
      if (k === 'cs' || k === 'apic') return split;
      return vis.has(k);
    }).map(k => k === 'ppe' && ex ? row('ppe', 'parent', false) + row('ppeGross', 'sub') + row('ppeAD', 'sub') : row(k)).join('');
    const S_ = id => L.SECTIONS.find(s => s.id === id);
    $('#board').innerHTML = `<div class="col" id="colA"><h3>Assets</h3>${sec(S_('ca'), rowsFor('ca'))}${sec(S_('nca'), rowsFor('nca'))}<div class="row grand" id="tot-A"><span class="nm">Total assets</span><span class="v num">—</span></div></div>
      <div class="col" id="colLE"><h3>Liabilities &amp; equity</h3>${sec(S_('cl'), rowsFor('cl'))}${sec(S_('ncl'), rowsFor('ncl'))}<div class="row tot" id="tot-L"><span class="nm">Total liabilities</span><span class="v num">—</span></div>${sec(S_('eq'), rowsFor('eq'))}<div class="row grand" id="tot-LE"><span class="nm">Total liabilities and equity</span><span class="v num">—</span></div></div>`;
    $('#board').classList.toggle('drcr', S.mode === 'drcr');
    $('#bin').classList.toggle('hide', !LEVELS[S.li].flow.some(it => (it.tokens || []).some(t => t.row === 'bin')));
    $$('#tot-ca .nm, #tot-nca .nm, #tot-cl .nm, #tot-ncl .nm, #tot-eq .nm').forEach(e => { e.textContent = e.textContent.replace(/^Total /, 'Total '); });
    renderIS(); refresh([], true); glossify($('#board'));
  }
  function setVal(el, v, animate) {
    const cur = parseFloat(el.dataset.cur || 'NaN');
    if (!animate || isNaN(cur) || !window.gsap) { el.textContent = v === 0 ? '—' : fmt(v); el.dataset.cur = v; return; }
    const o = { x: cur }; gsap.to(o, { x: v, duration: .7, ease: 'power2.out', onUpdate: () => { el.textContent = Math.abs(o.x) < .05 ? '—' : fmt(L.r1(o.x)); }, onComplete: () => { el.textContent = v === 0 ? '—' : fmt(v); } });
    el.dataset.cur = v;
  }
  function refresh(changed = [], instant = false) {
    const b = shown(), t = L.totals(b);
    $$('#board [data-v]').forEach(el => { const k = el.dataset.v; let v = k === 'ppe' ? L.value(b, 'ppe') : k === 'paidin' ? L.value(b, 'paidin') : k === 're' ? L.value(b, 're') : (A[k].contra ? -b[k] : b[k]); if (k === 'ppeAD') v = -b.ppeAD; setVal(el, L.r1(v), !instant); el.closest('.row').classList.toggle('zero', Math.abs(v) < .001); });
    const tot = { 'tot-ca': t.CA, 'tot-nca': t.NCA, 'tot-cl': t.CL, 'tot-ncl': t.NCL, 'tot-eq': t.E, 'tot-A': t.A, 'tot-L': t.L, 'tot-LE': t.LE };
    Object.entries(tot).forEach(([id, v]) => { const e = $('#' + id + ' .v'); if (e) setVal(e, v, !instant); });
    const ni = L.netIncome(b), reNI = $('#reNI'); if (reNI) { reNI.classList.toggle('hide', Math.abs(ni) < .01); reNI.textContent = (ni < 0 ? '−' : '+') + fmt(Math.abs(ni)) + ' in 2026'; }
    changed.forEach(k => { const r = $('#row-' + k) || $('#row-' + (A[k] && A[k].part)); if (r) { r.classList.remove('flash'); void r.offsetWidth; r.classList.add('flash'); } });
    scale(t.A, t.LE, instant);
    renderIS(changed, instant);
    if (!instant && isPhone()) changed.forEach(k => { const v = viewOf($('#row-' + k) || $('#row-' + (A[k] && A[k].part))), t = v && $(`#phTabs [data-v=${v}]`); if (t && !t.classList.contains('on')) t.classList.add('dot'); });
    if (!S.demo) SCENE.update(S.li === 0 && S.world ? S.world : b, S.date);
  }
  /* the income statement in the dock */
  const IS_ROWS = [['rev'], ['cogs'], ['=gp', 'Gross profit'], ['sga'], ['rnd'], ['amort'], ['gain'], ['=ebit', 'Operating income (EBIT)'], ['intexp'], ['intinc'], ['invgain'], ['=pretax', 'Pretax income'], ['tax'], ['=ni', 'Net income']];
  function renderIS(changed = [], instant = true) {
    const pane = $('#isPane'), b = shown(), t = L.totals(b);
    if (!pane.dataset.built || pane.dataset.drcr !== S.mode) {
      const half = '<span class="half l">DR</span><span class="half r">CR</span>';
      const col = list => list.map(([k, nm]) => k[0] === '=' ? `<div class="isrow st ${k === '=ni' ? 'ni' : ''}" id="is-${k.slice(1)}"><span class="nm">${nm}</span>${k === '=ni' ? '<span class="flow" title="flows into retained earnings">→ RE</span>' : ''}<span class="v num">—</span></div>` : `<div class="isrow drop" id="row-${k}" data-row="${k}"><span class="nm" title="${esc(A[k].name)}">${esc(k === 'gain' ? 'Gain on equipment sold' : A[k].name)}</span><span class="delta"></span><span class="v num" data-is="${k}">—</span>${half}</div>`).join('');
      pane.innerHTML = `<div>${col(IS_ROWS.slice(0, 5))}</div><div>${col(IS_ROWS.slice(5, 10))}</div><div>${col(IS_ROWS.slice(10))}</div>`;
      pane.dataset.built = 1; pane.dataset.drcr = S.mode; pane.classList.toggle('drcr', S.mode === 'drcr'); glossify(pane);
    }
    $$('[data-is]', pane).forEach(el => { const k = el.dataset.is, v = b[k]; const neg = A[k].normal === 'D' && v !== 0; el.textContent = v === 0 ? '—' : (neg ? '(' + fmt(v) + ')' : fmt(v)); el.closest('.isrow').classList.toggle('zero', v === 0); });
    [['gp', t.is.gp], ['ebit', t.is.ebit], ['pretax', t.is.pretax], ['ni', t.is.ni]].forEach(([k, v]) => { const e = $('#is-' + k + ' .v'); if (e) e.textContent = v === 0 ? '—' : fmt(v); });
    changed.forEach(k => { const r = $('#row-' + k, pane); if (r) { r.classList.remove('flash'); void r.offsetWidth; r.classList.add('flash'); } });
  }
  function renderJournal(flashLast) {
    const p = $('#jrnPane');
    if (!S.journal.length) { p.innerHTML = '<p class="empty">No entries yet. Every transaction you post is written here as a journal entry: debits first, credits indented.</p>'; return; }
    p.innerHTML = `<div class="hd"><span>DATE</span><span>ENTRY</span><span>DEBIT</span><span>CREDIT</span></div>` + S.journal.slice().reverse().map((j, i) => {
      const d = j.date.split('-'), dt = `${+d[2]} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+d[1] - 1]} ${d[0]}`;
      const lines = j.closing ? `<span class="ln">All income statement lines → retained earnings (net income ${fmt(j.ni || 105)})</span>` : compact(j.lines).map(l => l.dr ? `<span class="ln">${esc(A[l.acct].name)}</span><span class="d">${fmt(l.dr)}</span><span></span>` : `<span class="ln cr">${esc(A[l.acct].name)}</span><span></span><span class="c">${fmt(l.cr)}</span>`).join('');
      return `<div class="je ${flashLast && i === 0 ? 'new' : ''}"><span class="dt">${dt}</span><span class="ds">${esc(j.title)}</span><span></span><span></span>${lines}</div>`;
    }).join('');
  }
  function tab(which) { $$('#dock .tabs button[data-tab]').forEach(b => b.classList.toggle('on', b.dataset.tab === which)); $('#isPane').classList.toggle('hide', which !== 'is'); $('#jrnPane').classList.toggle('hide', which !== 'journal'); }
  $$('#dock .tabs button[data-tab]').forEach(b => b.addEventListener('click', () => tab(b.dataset.tab)));

  /* ---------------- the scale ---------------- */
  const SC = { th: 0 };
  function buildScale() {
    $('#scaleBox').innerHTML = `<svg viewBox="0 0 330 92"><path d="M153 90h24l-7-62h-10z" fill="#16202E"/><circle cx="165" cy="26" r="6" fill="#E9A23B"/>
      <g id="beam"><rect x="40" y="23" width="250" height="6" rx="3" fill="#16202E"/></g>
      <g id="panA"><path d="M-20 0L0-22L20 0" fill="none" stroke="#9AA3B2" stroke-width="1.5"/><path d="M-28 0h56q-4 12-28 12t-28-12z" fill="#1D56B0"/><text y="26" text-anchor="middle" font-size="10" font-weight="700" fill="#1D56B0" font-family="Plex Mono, monospace">ASSETS</text><text id="vA" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="#16202E" font-family="Plex Mono, monospace">0</text></g>
      <g id="panB"><path d="M-20 0L0-22L20 0" fill="none" stroke="#9AA3B2" stroke-width="1.5"/><path d="M-28 0h56q-4 12-28 12t-28-12z" fill="#1A6B43"/><text y="26" text-anchor="middle" font-size="10" font-weight="700" fill="#1A6B43" font-family="Plex Mono, monospace">LIAB. + EQUITY</text><text id="vB" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="#16202E" font-family="Plex Mono, monospace">0</text></g></svg>`;
    drawScale(0);
  }
  function drawScale(th) {
    const r = th * Math.PI / 180, ax = 165 - 120 * Math.cos(r), ay = 26 - 120 * Math.sin(r), bx = 165 + 120 * Math.cos(r), by = 26 + 120 * Math.sin(r);
    $('#beam').setAttribute('transform', `rotate(${th} 165 26)`); $('#panA').setAttribute('transform', `translate(${ax},${ay + 22})`); $('#panB').setAttribute('transform', `translate(${bx},${by + 22})`);
  }
  let wasBal = true;
  function scale(a, le, instant) {
    if (!$('#beam')) buildScale();
    $('#vA').textContent = fmt(a); $('#vB').textContent = fmt(le);
    const m = Math.max(Math.abs(a), Math.abs(le), 1), th = Math.max(-8, Math.min(8, 8 * (le - a) / m * 1.6));
    if (instant || !window.gsap) { SC.th = th; drawScale(th); } else gsap.to(SC, { th, duration: .9, ease: 'elastic.out(1,.55)', onUpdate: () => drawScale(SC.th) });
    const bal = Math.abs(a - le) < .05, chip = $('#balChip');
    chip.classList.toggle('off', !bal); chip.innerHTML = bal ? '✓ Balanced' : `Off by ${fmt(Math.abs(L.r1(a - le)))}`;
    if (bal && !wasBal && !instant) SFX.bal();
    wasBal = bal;
  }

  /* ---------------- spotlight, ring, coach ---------------- */
  function rectOf(sel) {
    const els = typeof sel === 'string' ? $$(sel) : [sel]; if (!els.length) return null;
    let x1 = 1e9, y1 = 1e9, x2 = -1e9, y2 = -1e9;
    els.forEach(e => { if (!e.getClientRects().length) return; const r = e.getBoundingClientRect(); x1 = Math.min(x1, r.left); y1 = Math.min(y1, r.top); x2 = Math.max(x2, r.right); y2 = Math.max(y2, r.bottom); });
    return x2 > x1 ? { x: x1, y: y1, w: x2 - x1, h: y2 - y1 } : null;
  }
  function place(el, sel, pad) { const r = rectOf(sel); if (!r) { el.style.opacity = 0; return; } Object.assign(el.style, { left: r.x - pad + 'px', top: r.y - pad + 'px', width: r.w + 2 * pad + 'px', height: r.h + 2 * pad + 'px', opacity: 1 }); }
  let spotSel = null, ringSel = null;
  /* on a phone, bring the view that holds the target on screen; if it spans two, show one then the other */
  function follow(sel, still) {
    if (!isPhone()) return; const vs = [...new Set($$(sel).map(viewOf).filter(Boolean))]; if (!vs.length) { if ($(sel) && $(sel).closest('#boardHead') && !['a', 'le'].includes(lastSheet())) setView('a'); else if (document.body.dataset.view === 'task' && $(sel) && $(sel).closest('#right')) setView(lastSheet()); return; }
    if (vs.length === 1 || !vs.includes(lastSheet())) setView(vs[0]);
    if (vs.length > 1) { setView(vs[0]); setTimeout(() => { if (still()) { setView(vs[1]); place($('#ring'), sel, 5); } }, 2300); }
  }
  function spot(sel) { spotSel = sel; if (!sel) { $('#spot').style.opacity = 0; return; } follow(sel, () => false); const els = $$(sel); if (els[0]) els[0].scrollIntoView({ block: 'nearest' }); place($('#spot'), sel, 6); }
  function ring(sel) { ringSel = sel; if (!sel) { $('#ring').style.opacity = 0; return; } follow(sel, () => ringSel === sel); const els = $$(sel); if (els[0] && els[0].closest('#boardWrap, #dock')) els[0].scrollIntoView({ block: 'nearest', behavior: isPhone() ? 'auto' : 'smooth' }); setTimeout(() => place($('#ring'), sel, 5), 60); }
  addEventListener('resize', () => { if (spotSel) spot(spotSel); if (ringSel) ring(ringSel); });
  /* on a phone the card above the board changes height mid-sentence, so keep the ring on its target */
  if (window.ResizeObserver) { const ro = new ResizeObserver(() => { if (!isPhone()) return; if (spotSel) place($('#spot'), spotSel, 6); if (ringSel) { const e = $(ringSel); if (e && e.closest('#boardWrap, #dock')) e.scrollIntoView({ block: 'nearest' }); place($('#ring'), ringSel, 5); } }); ['#stage', '#boardWrap', '#dock'].forEach(s => ro.observe($(s))); }
  $('#boardWrap').addEventListener('scroll', () => { if (ringSel) place($('#ring'), ringSel, 5); });
  function coach(html, kind = '') { html = tapify(html); const c = $('#coach'); c.className = kind; $('#coachTxt').innerHTML = html; glossify($('#coachTxt')); }
  window.coach = coach;

  /* ---------------- narration ---------------- */
  let voice = null, briefCtl = null, run = 0;
  /* one audio element for every clip: iOS only lets sound start from a tap, and then only on the element that was tapped into life */
  const player = new Audio(); player.preload = 'auto';
  /* leaving a level mid-briefing (or mid-animation) must stop it, or it would carry on inside the next level */
  function leave() {
    run++; player.pause(); voice = null; briefCtl = null; S.demo = null; sel = null; EV = null;
    $('#coachCtl').classList.add('hide'); document.body.classList.remove('briefing'); spot(null); ring(null); $('#phDock').innerHTML = '';
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden && briefCtl && !briefCtl.isPaused()) briefCtl.pause(); });
  const est = say => { const words = say.replace(/\{\w+\}/g, '').split(/\s+/).filter(Boolean); const marks = {}; let n = 0; say.split(/\s+/).forEach(w => { const m = w.match(/^\{(\w+)\}/); if (m) marks[m[1]] = n * 0.36; if (w.replace(/\{\w+\}/, '')) n++; }); return { dur: words.length * 0.36 + .3, marks }; };
  async function runBrief(lv) {
    const steps = lv.brief || []; if (!steps.length) return;
    const V = (window.VOICE || {})[lv.id] || [];
    const my = run; let skipAll = false, skipOne = false, paused = false;
    briefCtl = { isPaused: () => paused, skipAll: () => { skipAll = true; skipOne = true; if (voice) voice.pause(); }, next: () => { skipOne = true; if (voice) voice.pause(); }, pause: () => { paused = !paused; if (voice) paused ? voice.pause() : voice.play().catch(() => { }); $('#cPause').innerHTML = paused ? ICON.play : ICON.pause; return paused; } };
    $('#coachCtl').classList.remove('hide'); $('#cPause').innerHTML = ICON.pause; document.body.classList.add('briefing');
    $('#coach').className = 'brief';
    for (let i = 0; i < steps.length && !skipAll; i++) {
      const st = steps[i]; skipOne = false;
      $('#coachTxt').innerHTML = tapify(esc(st.say.replace(/\{\w+\}\s*/g, '')));
      glossify($('#coachTxt'));
      const acts = st.do || {}; (acts.start || []).forEach(doAct);
      const timing = V[i] && save.set.voice ? V[i] : est(st.say);
      const sp = save.set.speed || 1, marks = Object.entries(acts).filter(([k]) => k !== 'start' && k !== 'end').map(([k, a]) => ({ t: (timing.marks && timing.marks[k] != null ? timing.marks[k] : (est(st.say).marks[k] || 0)) / sp, a }));
      let t0 = performance.now(), elapsed = 0;
      if (V[i] && save.set.voice) { voice = player; voice.src = (window.VOICE_DATA && VOICE_DATA[`${lv.id}-${i}`]) || `voice/${lv.id}-${i}.mp3`; voice.defaultPlaybackRate = voice.playbackRate = sp; voice.play().catch(() => { }); }
      const total = (timing.dur / sp) * 1000 + 250;
      while (!skipOne) {
        await wait(50); if (run !== my) return;
        if (paused) { t0 = performance.now() - elapsed; continue; }
        elapsed = performance.now() - t0;
        const said = voice && V[i] && !voice.paused && voice.currentTime > 0 ? voice.currentTime / sp * 1000 : elapsed;   // cues follow the voice itself, not the clock
        marks.forEach(m => { if (!m.done && said >= m.t * 1000) { m.done = true; m.a.forEach(doAct); } });
        if (voice && save.set.voice && V[i]) { if (voice.ended) break; if (elapsed > total + (voice.paused || !voice.currentTime ? 1500 : 6000)) break; }
        else if (elapsed >= total + (save.set.voice ? 0 : 900)) break;
      }
      if (voice) { voice.pause(); voice = null; }
      marks.forEach(m => { if (!m.done) m.a.forEach(doAct); });
      (acts.end || []).forEach(doAct);
      if (!skipOne) await wait(320); if (run !== my) return;
    }
    briefCtl = null; $('#coachCtl').classList.add('hide'); document.body.classList.remove('briefing');
    spot(null); ring(null); S.demo = null; refresh([], true); setStage('');
  }
  function doAct(a) {
    const [k, x] = a;
    if (k === 'spot') spot(x); else if (k === 'unspot') spot(null);
    else if (k === 'ring') ring(x); else if (k === 'noring') ring(null);
    else if (k === 'card') setStage(x ? `<div class="ccWrap">${CARDS[x]}</div>` : '');
    else if (k === 'tab') tab(x);
    else if (k === 'demo') { S.demo = x ? Object.assign(L.blank(), x) : null; refresh(Object.keys(x || {}), !x); }
    else if (k === 'demoAdd') { const b = Object.assign({}, S.demo || S.bal); Object.entries(x).forEach(([a, v]) => b[a] = L.r1(b[a] + v)); S.demo = b; refresh(Object.keys(x)); }
  }
  function setStage(html) { const st = $('#stage'); $('#phDock').innerHTML = ''; st.innerHTML = tapify(html); st.scrollTop = 0; glossify(st); if (window.gsap && html) gsap.from(st.children, { y: 10, opacity: 0, duration: .35, stagger: .05 }); }
  window.setStage = setStage;

  /* ---------------- icons ---------------- */
  const IC = {
    cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 9v6M18 9v6"/>',
    iou: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    invoice: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 11h7M9 15h7M9 7h3"/>',
    sack: '<path d="M7 7q-3 6-1 12 6 3 12 0 2-6-1-12z"/><path d="M8 7q4-4 8 0"/>',
    cert: '<rect x="3" y="5" width="18" height="13" rx="2"/><circle cx="16" cy="16" r="3"/><path d="M7 9h8M7 12h5"/>',
    register: '<rect x="4" y="10" width="16" height="10" rx="2"/><rect x="7" y="4" width="10" height="5" rx="1"/><path d="M8 14h3M13 14h3"/>',
    star: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
    car: '<path d="M4 15l2-6h12l2 6v4H4z"/><circle cx="8" cy="18" r="1.6"/><circle cx="16" cy="18" r="1.6"/>',
    people: '<circle cx="9" cy="8" r="3"/><path d="M3 20q0-6 6-6t6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.4q5.5-.4 5.5 5.6"/>',
    bank: '<path d="M3 9l9-5 9 5z"/><path d="M5 10v7M10 10v7M14 10v7M19 10v7M3 20h18"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    jar: '<path d="M8 3h8v3l2 3v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9l2-3z"/><path d="M8 13h8"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-8M3 20h18"/>',
    oven: '<rect x="3" y="4" width="18" height="16" rx="2"/><rect x="6" y="9" width="12" height="8" rx="1"/><path d="M6 6.5h2M10 6.5h2"/>',
    doc: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/><circle cx="11" cy="14" r="2.5"/>',
    shop: '<path d="M3 9l2-5h14l2 5"/><path d="M4 9v11h16V9"/><path d="M3 9h18M9 20v-6h6v6"/>',
    flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    cake: '<path d="M4 20h16v-7H4z"/><path d="M4 13q2-3 4 0t4 0 4 0 4 0"/><path d="M12 9V6"/><circle cx="12" cy="4.5" r="1.2"/>',
    gift: '<rect x="3" y="9" width="18" height="11" rx="1"/><path d="M12 9v11M3 13h18M12 9q-6-6-4 0M12 9q6-6 4 0"/>',
  };
  const icon = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${IC[k] || IC.doc}</svg>`;
  window.ICONS = icon;
  const ICON = { play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5l12 7-12 7z"/></svg>', pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/></svg>' };
  const WHO = { Sam: ['S', '#1D56B0'], Maya: ['M', '#C9572F'], Mill: ['F', '#8A6A33'], 'Café': ['C', '#6A4D9E'], Bank: ['B', '#16202E'], Counter: ['$', '#1A6B43'], Landlord: ['L', '#5E6B78'], Investor: ['I', '#1A6B43'], Partner: ['P', '#6A4D9E'], Auditor: ['A', '#B4532A'] };
  window.WHO = WHO;
  const whoHtml = w => { const [l, c] = WHO[w] || [w ? w[0] : '?', '#5E6B78']; return `<span class="who" style="background:${c}">${l}</span>`; };
  const dateTxt = d => { if (!d) return ''; const [y, m, dd] = d.split('-'); return `${+dd} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]} ${y}`; };
  function setDate(d) { if (!d) return; S.date = d; const [y, m, dd] = d.split('-'); $('#cal .m').textContent = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'][+m - 1]; $('#cal .d').textContent = +dd; $('#cal .y').textContent = y; $('#asof').textContent = 'as of ' + dateTxt(d); SCENE.update(S.li === 0 && S.world ? S.world : S.bal, d); }

  /* ---------------- events: drag tokens onto the sheet ---------------- */
  let EV = null;
  function runEvent(it) {
    const lv = LEVELS[S.li];
    if (it.mode && it.mode !== S.mode) { S.mode = it.mode; renderBoard(); }
    setDate(it.date || lv.date);
    EV = { it, left: it.tokens.map((t, i) => ({ ...t, i })), mistakes: 0, done: false };
    const n = it.tokens.length;
    setStage(`<div class="ev" id="evCard"><div class="hd">${whoHtml(it.who)}<div><p class="when">${dateTxt(it.date || lv.date)}</p><h3>${esc(it.title)}</h3></div></div><p class="story">${esc(it.story)}</p>
      <div class="goal"><span>${isPhone() ? (S.mode === 'drcr' && it.tokens.some(t => t.dc) ? 'Tap a piece below, tap its line, then choose debit or credit' : 'Tap a piece below, then tap the line where it belongs') : S.mode === 'drcr' && it.tokens.some(t => t.dc) ? 'Drag each piece onto its line: left half to debit, right half to credit' : 'Drag each piece onto the line where it belongs'}</span><span class="dots">${'<i></i>'.repeat(n)}</span></div><div id="evDone"></div></div>
      <div id="tray">${it.tokens.map((t, i) => `<div class="tok ${t.row === 'bin' ? 'trap' : ''}" data-i="${i}"><span class="ic">${icon(t.ic)}</span><span class="tt"><b>${esc(t.t)}</b>${t.s ? `<span>${esc(t.s)}</span>` : ''}</span><span class="amt num">${t.amt ? fmt(t.amt) : ''}</span></div>`).join('')}</div>`);
    toDock('#tray');
    coach(S.mode === 'drcr' ? 'Debits on the left half of a line, credits on the right. Increases of assets and expenses are debits; increases of liabilities, equity and revenue are credits.' : isPhone() ? 'Read the story, then tap a piece at the bottom.' : 'Pick up a piece and drop it on the line where it belongs. Watch the scale.', '');
    if (it.scene === 'oven') SCENE.pulse('ppe'); if (it.scene === 'delivery') SCENE.pulse('inv');
    $$('#tray .tok').forEach(el => bindDrag(el, it.tokens[+el.dataset.i]));
    if (window.gsap) gsap.from('#tray .tok', { y: 16, opacity: 0, duration: .35, stagger: .06, delay: .15 });
  }
  /* drag and drop, or click a piece then click a line */
  let sel = null;
  function bindDrag(el, tok) {
    el.addEventListener('pointerdown', e => {
      if (S.busy || EV?.done) return;
      e.preventDefault();
      const sx = e.clientX, sy = e.clientY; let ghost = null, over = null, half = null;
      const move = ev => {
        if (!ghost) { if (Math.hypot(ev.clientX - sx, ev.clientY - sy) < (e.pointerType === 'touch' ? 10 : 5)) return; if (isPhone()) { unpick(); if (document.body.dataset.view === 'task') setView(lastSheet()); } ghost = el.cloneNode(true); ghost.classList.add('dragghost'); document.body.append(ghost); el.style.opacity = .35; SFX.pick(); }
        ghost.style.left = ev.clientX - 30 + 'px'; ghost.style.top = ev.clientY - 26 + 'px';
        const t = document.elementFromPoint(ev.clientX, ev.clientY), tb = t && t.closest('#phTabs button'); if (tb && tb.dataset.v !== 'task' && !tb.classList.contains('on')) setView(tb.dataset.v);
        if (isPhone()) { const w = $('#boardWrap'), r = w.getBoundingClientRect(); if (ev.clientY > r.bottom - 40 && ev.clientY < r.bottom + 10) w.scrollTop += 8; else if (ev.clientY < r.top + 90 && ev.clientY > r.top) w.scrollTop -= 8; }
        const tgt = t && (t.closest('[data-row]') || t.closest('#bin'));
        if (over && over !== tgt) { over.classList.remove('over'); $$('.half', over).forEach(h => h.classList.remove('on')); }
        over = tgt; half = null;
        if (tgt) { tgt.classList.add('over'); if (S.mode === 'drcr' && tgt.dataset.row) { const r = tgt.getBoundingClientRect(); half = ev.clientX < r.left + r.width / 2 ? 'D' : 'C'; $$('.half', tgt).forEach(h => h.classList.toggle('on', h.classList.contains(half === 'D' ? 'l' : 'r'))); } }
      };
      const up = ev => {
        removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
        if (ev.type === 'pointercancel') { if (ghost) ghost.remove(); el.style.opacity = ''; if (over) over.classList.remove('over'); return; }   // the finger was scrolling the pieces
        if (!ghost) { select(el, tok); return; }
        ghost.remove(); el.style.opacity = '';
        if (over) { over.classList.remove('over'); $$('.half', over).forEach(h => h.classList.remove('on')); drop(el, tok, over.dataset.row || 'bin', half); }
      };
      addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    });
  }
  const unpick = () => $$('.pickdc').forEach(x => x.remove());
  function select(el, tok) { unpick(); $$('#tray .tok').forEach(x => x.classList.remove('sel')); if (sel && sel.tok === tok) { sel = null; return; } sel = { el, tok }; el.classList.add('sel'); coach(`<b>${esc(tok.t)}</b>: now click the line where it goes${S.mode === 'drcr' ? ' (left half = debit, right half = credit)' : ''}.`.replace(isPhone() ? / \(left half.*?\)/ : /$^/, ', then choose debit or credit')); if (isPhone() && document.body.dataset.view === 'task') setView(lastSheet()); }
  $$('#phTabs button').forEach(b => b.addEventListener('click', () => setView(b.dataset.v)));
  document.addEventListener('click', e => {
    if (!sel || e.target.closest('.pickdc')) return; const t = e.target.closest('[data-row]') || e.target.closest('#bin'); if (!t) return;
    if (isPhone()) {
      const s = sel, put = half => { unpick(); if (drop(s.el, s.tok, t.dataset.row || 'bin', half)) { sel = null; s.el.classList.remove('sel'); } };
      if (S.mode !== 'drcr' || !s.tok.dc || !t.dataset.row) return put(null);
      unpick(); const p = document.createElement('div'); p.className = 'pickdc'; p.innerHTML = '<button data-h="D">Debit · left</button><button data-h="C">Credit · right</button>';
      p.addEventListener('click', ev => { const b = ev.target.closest('button'); if (b) { ev.stopPropagation(); put(b.dataset.h); } }); t.append(p); return;
    }
    let half = null; if (S.mode === 'drcr' && t.dataset.row) { const r = t.getBoundingClientRect(); half = e.clientX < r.left + r.width / 2 ? 'D' : 'C'; }
    const s = sel; sel = null; s.el.classList.remove('sel'); drop(s.el, s.tok, t.dataset.row || 'bin', half);
  });
  function hintFor(tok, row, half) {
    const h = tok.hints || {};
    if (row === tok.row && S.mode === 'drcr' && tok.dc && half !== tok.dc) { if (h[row]) return h[row]; const side = A[row] ? A[row].normal : 'D'; const up = tok.dc === side; return `Right line, wrong side. ${up ? 'This line goes up here' : 'This line goes down here'}: ${A[row] && A[row].side === 'A' || (A[row] && A[row].side === 'I' && A[row].normal === 'D') ? 'for an asset or an expense, up is a debit (left), down is a credit (right).' : 'for a liability, equity or revenue, up is a credit (right), down is a debit (left).'}`; }
    if (h[row]) return h[row]; if (h.any && (row === 'bin' || tok.row === 'bin')) return h.any;
    if (tok.row === 'bin') return h.any || 'Does this belong on the balance sheet at all? Think about the tests for an asset or a liability.';
    if (row === 'bin') return 'This one does belong on the books. Where?';
    const want = A[tok.row] || {}, got = A[row] || {};
    if (want.side === 'I' && row === 're') return 'Close: it does change retained earnings, but through a line in the income statement first. Find it in the panel below the sheet.';
    if (want.side === 'I' && got.side !== 'I') return 'This is a revenue, cost or gain of the year: it goes through the income statement (the panel below the sheet).';
    if (want.side !== 'I' && got.side === 'I') return 'This doesn’t change profit. It stays on the balance sheet.';
    if (want.side === 'A' && got.side !== 'A') return 'Is this something Sunny owns? Look on the assets side.';
    if (want.side === 'L' && got.side !== 'L') return 'Is this something Sunny owes to someone? Look under liabilities.';
    if (want.side === 'E' && got.side !== 'E') return 'This belongs to the owners. Look under equity.';
    return EV.mistakes > 1 ? `Right side of the sheet, wrong line. It belongs under ${(L.SECTIONS.find(s => s.id === want.sec) || { name: 'the income statement' }).name.toLowerCase()}.` : 'Right side of the sheet, wrong line. What is this piece, exactly?';
  }
  function drop(el, tok, row, half) {
    if (!EV || EV.done || el.classList.contains('used')) return;
    const ok = row === tok.row && (S.mode !== 'drcr' || !tok.dc || half === tok.dc);
    if (!ok) {
      EV.mistakes++; SFX.bad();
      const r = row === 'bin' ? $('#bin') : $('#row-' + row); if (r) { r.classList.remove('wrong'); void r.offsetWidth; r.classList.add('wrong'); }
      el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
      coach(`<b>Not quite.</b> ${esc(hintFor(tok, row, half))}`, 'bad'); return false;
    }
    el.classList.add('used'); EV.left = EV.left.filter(t => t.i !== +el.dataset.i);
    if (tok.lines.length) { L.post(S.bal, tok.lines); refresh(tok.lines.map(l => l.acct)); (tok.lines.some(l => l.acct === 'cash') ? SFX.coin : SFX.ok)(); const rr = $('#row-' + row); if (rr) { const d = $('.delta', rr); if (d && window.gsap) { const sgn = tok.lines[0].dr ? (A[tok.lines[0].acct].normal === 'D' ? 1 : -1) : (A[tok.lines[0].acct].normal === 'C' ? 1 : -1); d.textContent = (sgn > 0 ? '+' : '−') + fmt(tok.amt); d.classList.toggle('neg', sgn < 0); gsap.fromTo(d, { opacity: 1, y: 0 }, { opacity: 0, y: -14, duration: 1.2, ease: 'power1.in' }); } } }
    else { SFX.ok(); const b = $('#bin'); b.classList.add('flash'); }
    $$('#evCard .dots i').forEach((d, k) => d.classList.toggle('on', k < EV.it.tokens.length - EV.left.length));
    coach(`<b>Yes.</b> ${esc(tok.why)}`, 'ok');
    if (!EV.left.length) finishEvent();
    return true;
  }
  function finishEvent() {
    EV.done = true; const it = EV.it, lv = LEVELS[S.li];
    const stars = Math.max(1, 3 - EV.mistakes); S.evStars.push(stars);
    const lines = it.tokens.flatMap(t => t.lines);
    if (lv.id !== 'L1' && lines.length) { S.journal.push({ date: it.date || lv.date, title: it.title, lines }); renderJournal(true); tab(lines.some(l => A[l.acct].side === 'I') ? 'is' : 'journal'); }
    const c = L.checkLines(lines);
    $('#evDone').innerHTML = `<div class="done">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)} &nbsp; ${it.done ? esc(it.done) : (lv.id === 'L1' ? 'All posted.' : `Debits ${fmt(c.d)} = credits ${fmt(c.c)}. Still balanced.`)}</div><div class="btns"><button class="btn gold" id="evNext">Next →</button></div>`;
    glossify($('#evDone')); updateStars(); if (isPhone()) { $('#phDock').innerHTML = ''; toDock('#evDone'); }
    $('#evNext').addEventListener('click', next); $('#evNext').focus();
  }

  /* ---------------- other step types ---------------- */
  function card(it, body, btn = 'Next →') {
    const lv = LEVELS[S.li];
    setStage(`<div class="ev" id="evCard"><div class="hd">${it.who ? whoHtml(it.who) : ''}<div><p class="when">${dateTxt(it.date || S.date || lv.date)}</p><h3>${esc(it.title)}</h3></div></div><p class="story">${esc(it.story || '')}</p>${body || ''}<div id="evDone"></div>${btn ? `<div class="btns"><button class="btn gold" id="evNext">${btn}</button></div>` : ''}</div>`);
    if (btn) $('#evNext').addEventListener('click', next);
  }
  function runChoice(it) {
    card(it, `<div class="opts">${it.options.map((o, i) => `<button class="opt" data-i="${i}">${esc(o.t)}</button>`).join('')}</div><div class="fb hide" id="fb"></div>`, null);
    let miss = 0;
    $$('.opt').forEach(b => b.addEventListener('click', () => {
      const o = it.options[+b.dataset.i]; b.classList.add(o.ok ? 'ok' : 'no');
      $('#fb').classList.remove('hide'); $('#fb').textContent = o.fb; glossify($('#fb'));
      if (o.ok) { SFX.ok(); S.evStars.push(Math.max(1, 3 - miss)); updateStars(); $$('.opt').forEach(x => x.disabled = true); $('#evDone').innerHTML = '<div class="btns"><button class="btn gold" id="evNext">Next →</button></div>'; $('#evNext').addEventListener('click', next); }
      else { miss++; SFX.bad(); }
    }));
    coach('Your call.', '');
  }
  function runFill(it) {
    card(it, `${it.html || ''}${it.fields.map((f, i) => `<div class="fillrow"><label>${esc(f.label)}</label><input inputmode="decimal" data-i="${i}" autocomplete="off"><span class="mk"></span></div>`).join('')}<div class="btns" style="justify-content:flex-start"><button class="btn" id="chk">Check</button></div>`, null);
    let tries = 0; const ins = $$('#stage input'); if (!isPhone()) ins[0].focus();
    ins.forEach(x => x.addEventListener('keydown', e => { if (e.key === 'Enter') $('#chk').click(); }));
    $('#chk').addEventListener('click', () => {
      tries++; let all = true;
      ins.forEach((x, i) => { const v = readNum(x.value), ok = Math.abs(v - it.fields[i].ans) < 0.051; x.classList.toggle('ok', ok); x.classList.toggle('bad', !ok); if (!ok) all = false; });
      if (all || tries >= 3) {
        if (!all) ins.forEach((x, i) => { x.value = it.fields[i].ans; x.classList.add('ok'); x.classList.remove('bad'); });
        SFX[all ? 'ok' : 'bad'](); S.evStars.push(all ? Math.max(1, 4 - tries) : 1); updateStars();
        $('#chk').remove(); $('#evDone').innerHTML = `<div class="done">${all ? '' : 'Here’s the answer. '}${esc(it.why)}</div><div class="btns"><button class="btn gold" id="evNext">Next →</button></div>`; glossify($('#evDone'));
        $('#evNext').addEventListener('click', next); coach(`<b>${all ? 'Correct.' : 'Shown.'}</b> ${esc(it.why)}`, all ? 'ok' : 'hint');
      } else { SFX.bad(); coach('<b>Not quite.</b> Check the signs: what’s added, and what’s taken away?', 'bad'); }
    });
    coach(isPhone() ? 'Type your answer, then tap Check.' : 'Type your answer and press Enter.', '');
  }
  async function runFF(it) {
    const my = run; card(it, '', null);
    $('#evDone').innerHTML = '<div class="btns" style="justify-content:flex-start"><button class="btn" id="ffGo">⏩ Fast-forward</button></div>';
    coach('This part repeats what you’ve just done, so it runs on its own.', '');
    await new Promise(r => $('#ffGo').addEventListener('click', r, { once: true }));
    $('#ffGo').disabled = true;
    const d0 = S.date || LEVELS[S.li].date; let [y, m] = d0.split('-').map(Number);
    for (let k = 0; k < 6; k++) { m = Math.min(12, m + 2); setDate(`${y}-${String(m).padStart(2, '0')}-28`); SCENE.customer(); await wait(140); if (run !== my) return; }
    SCENE.customer(false);
    L.post(S.bal, it.lines); refresh(it.lines.map(l => l.acct)); SFX.coin();
    S.journal.push({ date: it.date || S.date, title: it.title, lines: it.lines }); renderJournal(true);
    $('#evDone').innerHTML = `<div class="done">${esc(it.why)}</div><div class="btns"><button class="btn gold" id="evNext">Next →</button></div>`; glossify($('#evDone'));
    $('#evNext').addEventListener('click', next);
  }
  function runSwitch(it) {
    openModal(`<p class="kick">New skill</p><h2>${esc(it.title)}</h2><div class="lead">${it.html}</div><div class="foot"><button class="btn gold" id="mOk">Got it</button></div>`);
    $('#mOk').addEventListener('click', () => { closeModal(); S.mode = 'drcr'; renderBoard(); next(); });
  }
  function runReveal(it) {
    card(it, '', null);
    $('#evDone').innerHTML = '<div class="btns" style="justify-content:flex-start"><button class="btn" id="go">Split it</button></div>';
    toDock('#evDone'); if (!isPhone()) ring('#row-paidin');
    $('#go').addEventListener('click', () => { ring(null); S.flags.split = true; renderBoard(); refresh(['cs', 'apic']); SFX.ok(); ring('#row-cs, #row-apic'); setTimeout(() => ring(null), 2200); $('#evDone').innerHTML = '<div class="done">Common stock 20 + APIC 30 = paid-in capital 50. Nothing changed but the labels.</div><div class="btns"><button class="btn gold" id="evNext">Next →</button></div>'; glossify($('#evDone')); $('#evNext').addEventListener('click', next); });
    coach('A share’s price splits into par value and everything above it.', '');
  }
  function runClose(it) {
    card(it, '', null);
    $('#evDone').innerHTML = '<div class="btns" style="justify-content:flex-start"><button class="btn" id="go">Close the books</button></div>';
    toDock('#evDone'); tab('is'); if (!isPhone()) ring('#dock');
    $('#go').addEventListener('click', async () => {
      const my = run; $('#go').disabled = true; S.isAtClose = { ...S.bal }; const ni = L.netIncome(S.bal);
      ring('#is-ni'); await wait(700); ring('#row-re'); await wait(600); if (run !== my) return;
      L.closeYear(S.bal); refresh(['re']); SFX.bal(); ring(null);
      S.journal.push({ date: '2026-12-31', title: 'Close the year into retained earnings', lines: [], closing: true, ni }); renderJournal(true);
      $('#evDone').innerHTML = `<div class="done">Net income of ${fmt(ni)} moved into retained earnings. The income statement is back to zero, ready for 2027, and the balance sheet total didn’t change.</div><div class="btns"><button class="btn gold" id="evNext">Next →</button></div>`;
      glossify($('#evDone')); $('#evNext').addEventListener('click', next);
    });
    coach('The year’s profit was already inside retained earnings on the sheet. Closing makes it permanent.', '');
  }

  /* ---------------- modal ---------------- */
  function openModal(html, wide) { const m = $('#modal'); m.classList.add('on'); m.innerHTML = `<div class="box ${wide ? 'wide' : ''}">${tapify(html)}</div>`; pop.style.display = 'none'; glossify(m.querySelector('.box')); return m.querySelector('.box'); }
  function closeModal() { $('#modal').classList.remove('on'); $('#modal').innerHTML = ''; }
  window.openModal = openModal; window.closeModal = closeModal;

  /* ---------------- levels ---------------- */
  function updateStars() { const tot = Object.values(save.done).reduce((s, v) => s + v, 0); $('#stars').textContent = '★ ' + tot + ' / ' + LEVELS.length * 3; $$('#progress i').forEach((p, i) => { p.className = save.done[LEVELS[i].id] ? 'done' : (i === S.li ? 'now' : ''); }); }
  function startLevel(i, cp) {
    closeTitle(); leave(); document.body.dataset.sheet = 'a'; setView('task');
    S.li = i; S.fi = -1; S.evStars = []; S.demo = null;
    const lv = LEVELS[i], r = replay(i);
    S.bal = r.b; S.journal = r.jr; S.flags = { expand: i >= 4, split: !!r.flags.split };
    S.world = i === 0 ? replay(1).b : null;
    S.mode = lv.mode || 'drcr'; S.date = lv.date;
    if (cp) { S.bal = Object.assign(L.blank(), cp.bal); S.journal = cp.journal; S.flags = cp.flags; S.mode = cp.mode; S.date = cp.date; S.evStars = cp.stars; S.isAtClose = cp.close; S.fi = cp.fi - 1; }
    $('#lvlName').textContent = lv.title; $('#lvlNo').textContent = `${isPhone() ? '' : 'Chapter 3 · '}Level ${lv.n} of ${LEVELS.length}`;
    $('#isPane').dataset.built = '';
    renderBoard(); renderJournal(); setDate(S.date); tab(i >= 2 ? 'is' : 'journal'); updateStars(); setStage('');
    coach(`Level ${lv.n}: ${esc(lv.blurb)}`, '');
    save.cur = i; persist();
    if (cp) return next();
    introCard(lv);
  }
  /* where you left off inside a level, if the saved spot still fits the level */
  function spotIn(i) { const c = save.cps[LEVELS[i].id]; return c && c.fi > 0 && c.fi < LEVELS[i].flow.length && c.n === LEVELS[i].flow.length ? c : null; }
  function introCard(lv) {
    const box = openModal(`<p class="kick">Level ${lv.n} · ${esc(lv.when)}</p><h2>${esc(lv.title)}</h2><p class="lead">${esc(lv.blurb)}</p>
      <div class="intro"><div><h4>You’ll be able to</h4><ul class="oc">${lv.outcomes.map((o, k) => `<li><i>${k + 1}</i><span>${esc(o)}</span></li>`).join('')}</ul></div>
      <div><h4>New words (${HOVER.matches ? 'hover' : 'tap'} for meaning)</h4><div class="chips nogt">${lv.words.map(w => { const g = (window.GLOSSARY || []).find(x => x.term.toLowerCase() === w.toLowerCase() || x.match.toLowerCase() === w.toLowerCase()); return `<span class="chip" ${g ? `data-g="${g.key}"` : ''}>${esc(w)}</span>`; }).join('')}</div>
      <h4 style="margin-top:18px">How it goes</h4><p style="font-size:14px;color:var(--ink2)">A narrated briefing on the board (about ${Math.max(1, Math.round((lv.brief || []).length * 8.5 / 60))} min), then you play. Pause or skip the briefing any time.</p></div></div>
      <div class="foot"><button class="btn ghost" id="mMap">Map</button><span class="sp"></span><button class="btn ghost" id="mSkip">Skip briefing</button><button class="btn ${spotIn(S.li) ? '' : 'gold'}" id="mGo">▶ ${spotIn(S.li) ? 'Start over' : 'Start briefing'}</button>${spotIn(S.li) ? '<button class="btn gold" id="mRes">Resume</button>' : ''}</div>`);
    if ($('#mRes', box)) $('#mRes', box).addEventListener('click', () => { closeModal(); startLevel(S.li, spotIn(S.li)); });
    $('#mMap', box).addEventListener('click', () => { closeModal(); showTitle(); });
    $('#mSkip', box).addEventListener('click', () => { closeModal(); next(); });
    $('#mGo', box).addEventListener('click', async () => { closeModal(); const my = run; await runBrief(lv); if (run === my) next(); });
  }
  function next() {
    spot(null); ring(null); const lv = LEVELS[S.li];
    S.fi++; EV = null; sel = null; setView('task'); $$('#phTabs .dot').forEach(t => t.classList.remove('dot'));
    if (S.fi >= lv.flow.length) return;
    save.cps[lv.id] = { fi: S.fi, n: lv.flow.length, bal: S.bal, journal: S.journal, flags: S.flags, mode: S.mode, date: S.date, stars: S.evStars, close: S.isAtClose }; persist();
    const it = lv.flow[S.fi];
    const H = { event: runEvent, choice: runChoice, fill: runFill, ff: runFF, switch: runSwitch, reveal: runReveal, close: runClose, wrap: runWrap };
    if (H[it.type]) return H[it.type](it);
    if (it.type === 'real') return REAL.run(it.id, next);
    if (it.type === 'quest') return MINI.quest(it.id, next);
    if (MINI[it.type]) return MINI[it.type](it, next);
    next();
  }
  window.nextStep = next;
  window.GAMEAPI = { post: lines => { L.post(S.bal, lines); refresh(lines.map(l => l.acct)); }, journal: (title, lines, date) => { S.journal.push({ date: date || S.date, title, lines }); renderJournal(true); }, star: n => { S.evStars.push(n); updateStars(); }, ring, spot, coach, card, setDate, refresh, renderBoard, tab, state: () => S, glossify, dateTxt, whoHtml, icon };

  function runWrap(it) {
    const lv = LEVELS[S.li], st = S.evStars.length ? Math.round(S.evStars.reduce((a, b) => a + b, 0) / S.evStars.length) : 3;
    save.done[lv.id] = Math.max(save.done[lv.id] || 0, st); delete save.cps[lv.id]; persist(); updateStars(); SFX.win();
    setStage(''); coach(`Level ${lv.n} complete.`, 'ok');
    const box = openModal(`<p class="kick">Level ${lv.n} complete</p><h2>${esc(lv.title)}</h2><div class="starsBig">${'★'.repeat(st)}${'☆'.repeat(3 - st)}</div>
      <p class="lead">Before you look at the summary, answer these from memory, out loud or on paper. Recalling first is what makes it stick.</p>
      <div class="recall">${it.recall.map((q, k) => `<div class="q"><b>${k + 1}</b>${esc(q)}</div>`).join('')}</div>
      <div class="foot"><button class="btn ghost" id="mMap">Map</button><span class="sp"></span><button class="btn" id="mSum">Show the summary</button></div>`);
    $('#mMap', box).addEventListener('click', () => { closeModal(); showTitle(); });
    $('#mSum', box).addEventListener('click', () => SLIDES.show(it.slides, { level: lv, onNext: S.li + 1 < LEVELS.length ? () => { closeModal(); startLevel(S.li + 1); } : () => { closeModal(); showTitle(true); } }));
  }

  /* ---------------- title screen and map ---------------- */
  function showTitle(finished) {
    leave(); const t = $('#title'); t.classList.remove('hide'); t.scrollTop = 0;
    const nextI = LEVELS.findIndex(l => !save.done[l.id]);
    const cur = save.cur || 0, back = spotIn(cur);
    t.innerHTML = `<div class="in"><p class="kick">Accounting · Chapter 3 · The balance sheet</p><h1>Keep the Books</h1>
      <p class="sub">You’re the new bookkeeper at Sunny Bakery. Post a whole year, 2026, onto a live balance sheet, from the first stocktake to the auditor’s visit. The scale only levels out when you get it right.</p>
      ${finished ? '<p class="sub" style="color:var(--gold);margin-top:10px">All eight levels done. Your 2026 books balance, and they match your Chapter 2 income statement.</p>' : ''}
      <div class="how ${nextI !== 0 || back ? 'seen' : ''}"><div><b>Watch</b>A narrated briefing on the board itself: the coach rings what to look at.</div><div><b>Play</b>${isPhone() ? 'Tap a piece of a transaction, then tap its line.' : 'Drag each piece of a transaction onto its line.'} Wrong line? The coach tells you why.</div><div><b>Real world</b>Each level ends on a real company’s balance sheet: Apple, Walmart, Microsoft, P&amp;G and more.</div></div>
      <div class="map">${LEVELS.map((l, i) => `<button class="lv ${save.done[l.id] ? 'done' : ''} ${i === (nextI < 0 ? -1 : nextI) ? 'next' : ''}" data-i="${i}"><span class="n">LEVEL ${l.n} · ${esc(l.when).toUpperCase()}</span><b>${esc(l.title)}</b><span>${esc(l.blurb)}</span><span class="st">${save.done[l.id] ? '★'.repeat(save.done[l.id]) + '☆'.repeat(3 - save.done[l.id]) : '☆☆☆'}</span></button>`).join('')}</div>
      <div class="tfoot"><button class="btn gold" id="tGo">${back ? `▶ Resume level ${cur + 1}, step ${back.fi + 1} of ${LEVELS[cur].flow.length}` : nextI < 0 ? 'Play again from level 1' : nextI === 0 ? '▶ Start level 1' : '▶ Continue: level ' + (nextI + 1)}</button><button class="btn ghost" id="tGloss">Glossary</button><button class="btn ghost" id="tSlides">All slides</button><button class="btn ghost" id="tSet">Settings</button><span class="tag">Sunny Bakery is made up · $ thousands · AI-narrated</span></div></div>`;
    $$('.lv', t).forEach(b => b.addEventListener('click', () => startLevel(+b.dataset.i)));
    $('#tGo', t).addEventListener('click', () => back ? startLevel(cur, back) : startLevel(Math.max(0, nextI)));
    $('#tGloss', t).addEventListener('click', openGloss); $('#tSlides', t).addEventListener('click', () => SLIDES.show(null)); $('#tSet', t).addEventListener('click', settings);
  }
  function closeTitle() { $('#title').classList.add('hide'); }

  /* ---------------- glossary drawer, settings ---------------- */
  function openGloss() {
    const g = $('#gloss'); g.classList.add('on');
    const list = () => { const q = $('#gq').value.trim().toLowerCase(); $('#glist').innerHTML = (window.GLOSSARY || []).filter(x => !q || (x.term + ' ' + (x.abbr || '') + ' ' + x.def).toLowerCase().includes(q)).filter((x, i, a) => a.findIndex(y => y.term === x.term) === i).sort((a, b) => a.term.localeCompare(b.term)).map(x => `<div class="g"><b>${esc(x.term)}</b>${x.abbr ? `<small>${esc(x.abbr)}</small>` : ''}<p>${esc(x.def)}</p></div>`).join(''); };
    $('#gq').oninput = list; list(); if (!isPhone()) $('#gq').focus();
  }
  $('#gClose').addEventListener('click', () => $('#gloss').classList.remove('on'));
  function settings() {
    const box = openModal(`<p class="kick">Settings</p><h2>Sound and voice</h2>
      <div class="fillrow"><label>Narration voice</label><select id="sV"><option value="1">On</option><option value="0">Off (read the captions)</option></select></div>
      <div class="fillrow"><label>Narration speed</label><select id="sS"><option value="1">1×</option><option value="1.15">1.15×</option><option value="1.3">1.3×</option><option value="1.5">1.5×</option></select></div>
      <div class="fillrow"><label>Sound effects</label><select id="sF"><option value="1">On</option><option value="0">Off</option></select></div>
      <div class="fillrow"><label>Progress</label><button class="btn ghost sm" id="sR">Reset all stars</button></div>
      <div class="backup"><label for="sB">Backup code. Copy it somewhere safe, or paste one here to move your progress to another device.</label><textarea id="sB" rows="3" spellcheck="false" autocapitalize="off"></textarea><div><button class="btn ghost sm" id="sC">Copy code</button><button class="btn ghost sm" id="sL">Load this code</button><span id="sM"></span></div></div>
      <div class="foot"><button class="btn gold" id="sOk">Done</button></div>`);
    $('#sV').value = save.set.voice ? '1' : '0'; $('#sS').value = String(save.set.speed); $('#sF').value = save.set.sfx ? '1' : '0';
    $('#sR').addEventListener('click', () => { save.done = {}; save.cps = {}; persist(); updateStars(); $('#sR').textContent = 'Reset ✓'; });
    const code = btoa(unescape(encodeURIComponent(JSON.stringify(save)))); $('#sB').value = code;
    $('#sC').addEventListener('click', async () => { try { await navigator.clipboard.writeText(code); $('#sM').textContent = 'Copied ✓'; } catch (e) { $('#sB').select(); $('#sM').textContent = 'Selected: copy it now.'; } });
    $('#sL').addEventListener('click', () => { try { const s = JSON.parse(decodeURIComponent(escape(atob($('#sB').value.trim())))); if (!s || typeof s.done !== 'object') throw 0; localStorage.setItem(KEY, JSON.stringify(s)); location.reload(); } catch (e) { $('#sM').textContent = 'That code isn’t complete.'; } });
    $('#sOk').addEventListener('click', () => { save.set.voice = $('#sV').value === '1'; save.set.speed = +$('#sS').value; save.set.sfx = $('#sF').value === '1'; persist(); closeModal(); if (!$('#title').classList.contains('hide')) showTitle(); });
  }

  /* ---------------- top bar wiring ---------------- */
  $('#btnMap').addEventListener('click', () => showTitle());
  $('#btnGloss').addEventListener('click', openGloss);
  $('#btnSlides').addEventListener('click', () => SLIDES.show(null));
  $('#btnSet').addEventListener('click', settings);
  $('#cPause').addEventListener('click', () => briefCtl && briefCtl.pause());
  $('#cNext').addEventListener('click', () => briefCtl && briefCtl.next());
  $('#cSkip').addEventListener('click', () => briefCtl && briefCtl.skipAll());
  addEventListener('keydown', e => { if (e.key === 'Escape') { $('#gloss').classList.remove('on'); } if (briefCtl && e.key === ' ' && !/INPUT|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); briefCtl.pause(); } if (briefCtl && e.key === 'ArrowRight') briefCtl.next(); });
  $('#progress').innerHTML = LEVELS.map(() => '<i></i>').join('');
  $('#cPause').innerHTML = ICON.pause; $('#cNext').innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 5l9 7-9 7zM15 5h3v14h-3z"/></svg>'; $('#cSkip').innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  /* ---------------- start ---------------- */
  SCENE.mount($('#scene')); buildScale();
  S.li = Math.min(save.cur || 0, LEVELS.length - 1);
  const r0 = replay(S.li); S.bal = r0.b; S.journal = r0.jr; S.flags = { expand: S.li >= 4, split: !!r0.flags.split }; S.world = S.li === 0 ? replay(1).b : null; S.mode = LEVELS[S.li].mode || 'drcr';
  renderBoard(); renderJournal(); setDate(LEVELS[S.li].date); updateStars();
  layout(); setView('task'); showTitle();
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
  window.TEST = { startLevel, next, drop: (i, row, half) => { const el = $(`#tray .tok[data-i="${i}"]`); drop(el, EV.it.tokens[i], row, half); }, ev: () => EV, S };
})();
