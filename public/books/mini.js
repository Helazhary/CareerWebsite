/* Mini-games and side quests. Side quests are what-ifs: they never change Sunny's books. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const L = LEDGER, fmt = L.fmt, G = () => GAMEAPI;
  const near = (a, b, tol = 0.051) => Math.abs(a - b) < tol;
  const num = v => readNum(v);

  /* ---------- small drag helper: draggable el onto any of targets ---------- */
  function dragTo(el, targets, onDrop) {
    el.addEventListener('pointerdown', e => {
      e.preventDefault(); const sx = e.clientX, sy = e.clientY; let gh = null, over = null;
      const mv = ev => {
        if (!gh) { if (Math.hypot(ev.clientX - sx, ev.clientY - sy) < 5) return; gh = el.cloneNode(true); gh.classList.add('dragghost'); gh.style.width = el.offsetWidth + 'px'; document.body.append(gh); el.style.opacity = .35; SFX.pick(); }
        gh.style.left = ev.clientX - 30 + 'px'; gh.style.top = ev.clientY - 24 + 'px';
        const t = document.elementFromPoint(ev.clientX, ev.clientY), tg = t && targets.find(x => x.contains(t));
        if (over && over !== tg) over.classList.remove('over'); over = tg; if (tg) tg.classList.add('over');
      };
      const up = ev => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); if (ev && ev.type === 'pointercancel' && over) { over.classList.remove('over'); over = null; } if (gh) gh.remove(); el.style.opacity = ''; if (over) { over.classList.remove('over'); onDrop(over); } };
      addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    });
  }

  /* ---------- the order rush (level 3) ---------- */
  function rush(it, done) {
    const api = G(); let k = 0, miss = 0, t0 = performance.now(), timer;
    api.tab('is');
    setStage(`<div class="ev" id="evCard"><div class="hd">${api.whoHtml('Counter')}<div><p class="when">One week in April 2026</p><h3>${esc(it.title)}</h3></div></div><p class="story">${esc(it.story)}</p>
      <div class="rushbar"><span>Order <b id="rN">1</b> of ${it.orders.length}</span><span>Revenue this week <b id="rRev">0.0</b></span><span>Time <b id="rT">0s</b></span></div><div class="queue">${it.orders.map(() => '<i></i>').join('')}</div>
      <div id="slipHost" style="margin-top:12px"></div>
      <div class="bins2"><div class="tgt" data-pay="cash">Cash<small>paid now · keyboard C</small></div><div class="tgt" data-pay="ar">Accounts receivable<small>pay later · keyboard R</small></div></div><div id="evDone"></div></div>`);
    coach('Revenue counts when the cake is delivered, whatever day the cash comes. Your call is only: cash now, or a receivable?', '');
    const tg = $$('.bins2 .tgt'); let rev = 0;
    timer = setInterval(() => { const e = $('#rT'); if (e) e.textContent = Math.round((performance.now() - t0) / 1000) + 's'; else clearInterval(timer); }, 500);
    const draw = () => {
      const o = it.orders[k]; $('#rN').textContent = k + 1; $$('.queue i').forEach((q, j) => { if (j === k) q.classList.add('now'); });
      $('#slipHost').innerHTML = `<div class="slip" id="slip"><span class="who">${api.icon(o.amt < 0 ? 'cash' : 'cake')}</span><div><b>${esc(o.who)} · ${esc(o.t)}</b><span>${esc(o.note)}</span></div><span class="a">${o.amt < 0 ? '−' : ''}${fmt(Math.abs(o.amt))}</span></div>`;
      SCENE.customer(); if (window.gsap) gsap.from('#slip', { x: -30, opacity: 0, duration: .3 });
      dragTo($('#slip'), tg, t => answer(t.dataset.pay));
    };
    const answer = pay => {
      const o = it.orders[k]; if (!o) return;
      if (pay !== o.pay) { miss++; SFX.bad(); $('#slip').classList.remove('shake'); void $('#slip').offsetWidth; $('#slip').classList.add('shake'); coach(o.pay === 'ar' ? '<b>Not quite.</b> Nothing has been paid yet: the customer owes Sunny. That’s a receivable.' : (o.amt < 0 ? '<b>Not quite.</b> The refund came out of the till, so cash goes down, and revenue with it.' : '<b>Not quite.</b> This one was paid on the spot.'), 'bad'); return; }
      const a = Math.abs(o.amt), ac = o.pay === 'cash' ? 'cash' : 'ar';
      api.post(o.amt > 0 ? [{ acct: ac, dr: a }, { acct: 'rev', cr: a }] : [{ acct: 'rev', dr: a }, { acct: ac, cr: a }]);
      rev = L.r1(rev + o.amt); $('#rRev').textContent = fmt(rev); (ac === 'cash' ? SFX.coin : SFX.ok)();
      const hit = tg.find(x => x.dataset.pay === pay); hit.classList.add('hit'); setTimeout(() => hit.classList.remove('hit'), 350);
      coach(o.amt < 0 ? '<b>Yes.</b> A refund lowers revenue and cash: Dr revenue 0.5, Cr cash 0.5.' : `<b>Yes.</b> ${ac === 'cash' ? 'Dr cash' : 'Dr accounts receivable'} ${fmt(a)}, Cr revenue ${fmt(a)}.`, 'ok');
      $$('.queue i')[k].className = 'ok'; k++;
      if (k < it.orders.length) draw(); else finish();
    };
    tg.forEach(t => t.addEventListener('click', () => { if ($('#slip')) answer(t.dataset.pay); }));
    const key = e => { if (!$('#slip')) return removeEventListener('keydown', key); if (/^[cC]$/.test(e.key)) answer('cash'); if (/^[rR]$/.test(e.key)) answer('ar'); };
    addEventListener('keydown', key);
    const finish = () => {
      clearInterval(timer); removeEventListener('keydown', key); SCENE.customer(false);
      const secs = Math.round((performance.now() - t0) / 1000), st = Math.max(1, 3 - miss); G().star(st);
      const lines = []; it.orders.forEach(o => { const a = Math.abs(o.amt), ac = o.pay === 'cash' ? 'cash' : 'ar'; lines.push(...(o.amt > 0 ? [{ acct: ac, dr: a }, { acct: 'rev', cr: a }] : [{ acct: 'rev', dr: a }, { acct: ac, cr: a }])); });
      G().journal('Order rush (one week)', lines);
      $('#slipHost').innerHTML = ''; $('.bins2').remove();
      $('#evDone').innerHTML = `<div class="done">${'★'.repeat(st)}${'☆'.repeat(3 - st)} &nbsp; ${secs}s, ${miss} mistake${miss === 1 ? '' : 's'}. Revenue for the week: 14.0, of which 8.0 arrived as cash and 6.0 is still owed. The revenue is the same either way; only the asset differs.</div><div class="btns"><button class="btn gold" id="evNext">Next →</button></div>`;
      G().glossify($('#evDone')); $('#evNext').addEventListener('click', done);
    };
    draw();
  }

  /* ---------- the oven over ten years (level 5) ---------- */
  function timelapse(it, done) {
    const sl = y => 5 * y, dd = [0]; { let bv = 50; for (let y = 1; y <= 10; y++) { const d = y <= 5 ? bv * .2 : 50 * Math.pow(.8, 5) / 5; bv -= d; dd.push(50 - bv); } }
    setStage(`<div class="ev" id="evCard"><div class="hd">${G().whoHtml('Maya')}<div><p class="when">2026 to 2035</p><h3>The oven over ten years</h3></div></div>
      <p class="story">Drag the slider through the oven’s life. The cost line never moves; accumulated depreciation grows until net book value reaches zero.</p>
      <div class="modes" id="tlM"><button class="on" data-m="sl">Straight-line</button><button data-m="dd">Accelerated (double-declining)</button></div>
      <input type="range" min="0" max="10" value="1" class="slider" id="tlY" style="margin-top:14px">
      <div class="roll" id="tlR"></div><div class="chart" id="tlC" style="height:120px;margin-bottom:28px"></div>
      <div id="evDone"><div class="btns"><button class="btn gold" id="evNext">Next →</button></div></div></div>`);
    let m = 'sl';
    const draw = () => {
      const y = +$('#tlY').value, ad = m === 'sl' ? sl(y) : dd[y], dep = y ? (m === 'sl' ? 5 : L.r1(dd[y] - dd[y - 1])) : 0;
      $('#tlR').innerHTML = `<div><span>End of ${2025 + Math.max(1, y)}${y === 0 ? ' (bought 2 Jan 2026)' : ''}</span><b></b></div><div><span>PP&amp;E at cost (gross)</span><b>50</b></div><div><span>− Accumulated depreciation</span><b>${fmt(L.r1(ad))}</b></div><div class="t"><span>= Net book value</span><b>${fmt(L.r1(50 - ad))}</b></div><div><span>Depreciation expense that year</span><b>${fmt(dep)}</b></div>`;
      $('#tlC').innerHTML = Array.from({ length: 10 }, (_, i) => { const d = m === 'sl' ? 5 : L.r1(dd[i + 1] - dd[i]); return `<div class="yr"><div class="b" style="height:${d * 9}px;background:${i + 1 <= y ? 'var(--L)' : 'var(--line2)'}"><span>${fmt(d)}</span></div><span class="lbl">${String(26 + i)}</span></div>`; }).join('');
    };
    $$('#tlM button').forEach(b => b.addEventListener('click', () => { m = b.dataset.m; $$('#tlM button').forEach(x => x.classList.toggle('on', x === b)); draw(); }));
    $('#tlY').addEventListener('input', draw); draw();
    coach('Both methods expense the same 50 in total. Accelerated puts more in the early years; that’s what tax returns often use.', '');
    $('#evNext').addEventListener('click', done);
  }

  /* ---------- side quests ---------- */
  const Q = {};
  Q.fifo = done => {
    const sacks = [[10, 'Jan'], [10, 'Jan'], [12, 'May'], [12, 'May'], [15, 'Oct'], [15, 'Oct']];
    const box = openModal(`<p class="kick">Side quest · a what-if, Sunny’s books don’t change</p><h2>Rising flour prices</h2>
      <p class="lead">The pantry holds 6 sacks bought at three prices: $10 in January, $12 in May, $15 in October. Maya bakes bread from 3 sacks and sells it for $60. Which costs go to cost of goods sold?</p>
      <div class="modes" id="qM"><button class="on" data-m="FIFO">FIFO</button><button data-m="LIFO" disabled>LIFO</button><button data-m="AVG" disabled>Average cost</button></div>
      <p id="qTask" style="margin-top:10px;font-weight:600"></p>
      <div class="pantry"><div class="shelf"><span class="lbl">PANTRY · OLDEST AT THE BOTTOM</span><div id="qSacks"></div></div><div class="oven2"><span style="font:600 12px var(--mono);letter-spacing:.1em">OVEN</span><div class="win" id="qOven"></div><span id="qCogs" style="font:600 14px var(--mono)">COGS 0</span></div></div>
      <table class="cmp" id="qTab"><tr><th></th><th>COGS</th><th>Closing inventory</th><th>Gross profit (sales 60)</th><th>Tax at 25%</th></tr></table>
      <div class="fb hide" id="qFb"></div><div class="foot"><span class="sp"></span><button class="btn gold hide" id="qDone">Back to the bakery →</button></div>`, true);
    let mode = 'FIFO', used = [], miss = 0; const res = {};
    const draw = () => {
      $('#qSacks').innerHTML = [[4, 5], [2, 3], [0, 1]].map(row => `<div class="layer"><span class="tag">${sacks[row[0]][1]} · $${sacks[row[0]][0]}</span>${row.map(i => `<div class="sackb c${sacks[i][0]} ${used.includes(i) ? 'gone' : ''}" data-i="${i}">$${sacks[i][0]}<small>FLOUR</small></div>`).join('')}</div>`).join('');
      $('#qOven').innerHTML = used.map(i => `<i>${sacks[i][0]}</i>`).join('');
      $('#qCogs').textContent = 'COGS ' + used.reduce((s, i) => s + sacks[i][0], 0);
      $$('#qSacks .sackb').forEach(s => s.addEventListener('click', () => pick(+s.dataset.i)));
    };
    const order = { FIFO: [0, 1, 2, 3, 4, 5], LIFO: [5, 4, 3, 2, 1, 0] };
    const pick = i => {
      if (used.length >= 3 || mode === 'AVG') return;
      const want = order[mode][used.length], okPrice = sacks[i][0] === sacks[want][0];
      if (!okPrice) { miss++; SFX.bad(); $('#qTask').innerHTML = mode === 'FIFO' ? 'FIFO uses the <u>oldest</u> sacks first: start with January’s.' : 'LIFO uses the <u>newest</u> sacks first: start with October’s.'; return; }
      const swap = order[mode].slice(used.length).find(j => sacks[j][0] === sacks[i][0] && !used.includes(j)); used.push(used.includes(i) ? swap : i); SFX.ok(); draw();
      if (used.length === 3) record(mode, used.reduce((s, j) => s + sacks[j][0], 0));
    };
    const record = (m, cogs) => {
      res[m] = cogs; const inv = 74 - cogs, gp = 60 - cogs;
      $('#qTab').insertAdjacentHTML('beforeend', `<tr><td>${m === 'AVG' ? 'Average cost' : m}</td><td>${fmt(cogs)}</td><td>${fmt(inv)}</td><td>${fmt(gp)}</td><td>${fmt(L.r1(gp * .25))}</td></tr>`);
      const nextM = { FIFO: 'LIFO', LIFO: 'AVG' }[m];
      if (nextM) setTimeout(() => { mode = nextM; used = []; $$('#qM button').forEach(b => { b.classList.toggle('on', b.dataset.m === mode); if (b.dataset.m === mode) b.disabled = false; }); task(); draw(); if (mode === 'AVG') avg(); }, 700);
      else finish();
    };
    const task = () => { $('#qTask').textContent = tapify(mode === 'FIFO' ? 'FIFO: click the 3 sacks that go into the oven, in order.' : mode === 'LIFO' ? 'Now LIFO: click the 3 sacks LIFO would use.' : 'Average cost: every sack costs the average, 74 ÷ 6 = 12.33.'); };
    const avg = () => setTimeout(() => record('AVG', 37), 900);
    const finish = () => {
      $('#qFb').classList.remove('hide');
      $('#qFb').innerHTML = `With rising prices, <b>LIFO</b> gives the highest COGS (42), the lowest profit (18) and the lowest tax. That’s why U.S. companies like it; IFRS doesn’t allow it.<br><br>The <b>LIFO reserve</b> is FIFO inventory minus LIFO inventory: 42 − 32 = <b>10</b>. LIFO companies must disclose it so investors can compare them with FIFO companies. Exxon Mobil’s was about $7 billion at the end of 2025.`;
      G().glossify($('#qFb')); G().star(Math.max(1, 3 - miss)); $('#qDone').classList.remove('hide'); SFX.win();
    };
    task(); draw();
    $('#qDone').addEventListener('click', () => { closeModal(); done(); });
  };

  Q.deal = done => {
    const box = openModal(`<p class="kick">Side quest · the course’s example, a what-if for Sunny</p><h2>The deal room</h2>
      <p class="lead">Big-Time Furniture wants to buy Johnny’s Interiors, a New York furniture shop. Its assets minus its debts are worth $5M at fair market value. Big-Time thinks its management can make Johnny’s worth much more.</p>
      <div class="dealgrid"><div class="panel"><h4>Big-Time’s bid</h4><div class="big2" id="dBid">$8.0M</div><input type="range" class="slider" id="dS" min="5" max="10" step="0.5" value="8"><p style="font-size:13.5px;color:var(--ink2);margin-top:8px">Move the slider: whatever is paid above the $5M fair value becomes goodwill.</p>
        <div class="roll" style="margin-top:10px"><div><span>Fair value of Johnny’s net assets</span><b>5.0</b></div><div class="t"><span>Goodwill = bid − fair value</span><b id="dGw">3.0</b></div></div>
        <div class="btns" style="justify-content:flex-start;margin-top:12px"><button class="btn" id="dSign">Sign at $8M (the course’s price)</button></div></div>
        <div class="panel"><h4>What Big-Time pays for</h4><div class="stack" id="dStack"><div style="background:var(--A)" id="dNA">Net assets 5.0</div><div style="background:var(--gold);color:var(--navy)" id="dG">Goodwill 3.0</div></div></div></div>
      <div id="dStep2"></div><div class="foot"><span class="sp"></span><button class="btn gold hide" id="dDone">Back to the bakery →</button></div>`, true);
    let miss = 0;
    const draw = () => { const b = +$('#dS').value, g = L.r1(b - 5); $('#dBid').textContent = '$' + b.toFixed(1) + 'M'; $('#dGw').textContent = g.toFixed(1); $('#dNA').style.height = (5 / 10 * 240) + 'px'; $('#dG').style.height = (g / 10 * 240) + 'px'; $('#dG').textContent = g ? 'Goodwill ' + g.toFixed(1) : ''; };
    $('#dS').addEventListener('input', draw); draw();
    $('#dSign').addEventListener('click', () => {
      $('#dS').value = 8; draw(); $('#dS').disabled = true; $('#dSign').disabled = true; SFX.ok();
      $('#dStep2').innerHTML = `<div class="panel" style="margin-top:14px"><h4>Big-Time’s journal entry</h4><div class="je" style="font-family:var(--mono);font-size:14px">Dr Johnny’s assets, net of debts &nbsp;5.0<br>Dr Goodwill &nbsp;3.0<br>&nbsp;&nbsp;&nbsp;&nbsp;Cr Cash &nbsp;8.0</div>
        <h4 style="margin-top:14px">One year later</h4><p style="font-size:14.5px">Johnny’s loses two big customers. The whole business is now worth <b>$6.5M</b>, but Big-Time carries it at <b>$8.0M</b> (5.0 + 3.0 goodwill). How much goodwill must be written off?</p>
        <div class="fillrow"><label>Impairment ($M)</label><input id="dImp" inputmode="decimal"><button class="btn sm" id="dChk">Check</button><span class="mk" id="dMk"></span></div><div id="dStep3"></div></div>`;
      if (!isPhone()) $('#dImp').focus();
      const chk = () => {
        if (near(num($('#dImp').value), 1.5)) {
          SFX.ok(); $('#dImp').classList.add('ok'); $('#dChk').disabled = true; $('#dG').style.height = (1.5 / 10 * 240) + 'px'; $('#dG').textContent = 'Goodwill 1.5'; $('#dG').style.background = '#F0BF77';
          $('#dStep3').innerHTML = `<p class="fb">Carrying amount 8.0 − fair value 6.5 = <b>1.5</b>, never more than the goodwill itself. Dr impairment loss 1.5 (income statement), Cr goodwill 1.5. Goodwill is now 1.5.</p><p style="font-size:14.5px;margin-top:12px"><b>Two years later</b> Johnny’s recovers and is worth $9M. Can Big-Time write goodwill back up to 3?</p><div class="opts"><button class="opt" data-a="0">Yes: the value came back</button><button class="opt" data-a="1">No: goodwill can only go down</button></div><div id="dFb"></div>`;
          $$('#dStep3 .opt').forEach(o => o.addEventListener('click', () => {
            if (o.dataset.a === '1') { o.classList.add('ok'); SFX.win(); $('#dFb').innerHTML = `<p class="fb">Right: conservatism. Impairments are never reversed for goodwill. Real example: Microsoft paid $75.4B for Activision Blizzard in 2023 and recorded $51.0B of goodwill. In 2024 Warner Bros. Discovery wrote off $9.1B of goodwill in its TV networks business.</p>`; G().glossify($('#dFb')); G().star(Math.max(1, 3 - miss)); $('#dDone').classList.remove('hide'); $$('#dStep3 .opt').forEach(x => x.disabled = true); }
            else { o.classList.add('no'); miss++; SFX.bad(); }
          }));
        } else { miss++; SFX.bad(); $('#dImp').classList.add('bad'); setTimeout(() => $('#dImp').classList.remove('bad'), 600); }
      };
      $('#dChk').addEventListener('click', chk); $('#dImp').addEventListener('keydown', e => { if (e.key === 'Enter') chk(); });
    });
    $('#dDone').addEventListener('click', () => { closeModal(); done(); });
  };

  Q.leaseQ = done => {
    const L0 = 1584.93, yrs = [1, 2, 3, 4]; let bal = L0; const intr = yrs.map(() => { const i = bal * .1; bal = bal + i - 500; return i; }), dep = L0 / 4;
    const box = openModal(`<p class="kick">Side quest · the course’s example, a what-if for Sunny</p><h2>Own or rent?</h2>
      <p class="lead">A 4-year lease: $500K at the end of each year, at a 10% discount rate. On day one both lease types put the same <b>$1,585K</b> right-of-use asset and lease liability on the sheet. The difference is on the income statement.</p>
      <div class="modes" id="lM"><button class="on" data-m="both">Both</button><button data-m="fin">Finance lease</button><button data-m="op">Operating lease</button></div>
      <div class="chart" id="lC"></div><div class="legend"><span><i style="background:var(--L)"></i>Finance: depreciation 396.2 + interest</span><span><i style="background:var(--A)"></i>Operating: one lease cost, 500</span></div>
      <p style="margin-top:16px;font-weight:600">In year 1, which lease type shows the higher expense?</p><div class="opts" id="lQ"><button class="opt" data-a="fin">Finance lease</button><button class="opt" data-a="op">Operating lease</button><button class="opt" data-a="same">The same</button></div><div id="lFb"></div>
      <div class="foot"><span class="sp"></span><button class="btn gold hide" id="lDone">Back to the bakery →</button></div>`, true);
    let m = 'both', miss = 0;
    const draw = () => { $('#lC').innerHTML = yrs.map((y, i) => { const f = dep + intr[i]; return `<div class="yr">${m !== 'op' ? `<div class="b" style="height:${f / 600 * 160}px;background:var(--L)"><span>${f.toFixed(1)}</span></div>` : ''}${m !== 'fin' ? `<div class="b" style="height:${500 / 600 * 160}px;background:var(--A)"><span>500</span></div>` : ''}<span class="lbl">Year ${y}</span></div>`; }).join(''); };
    $$('#lM button').forEach(b => b.addEventListener('click', () => { m = b.dataset.m; $$('#lM button').forEach(x => x.classList.toggle('on', x === b)); draw(); })); draw();
    $$('#lQ .opt').forEach(o => o.addEventListener('click', () => {
      if (o.dataset.a === 'fin') { o.classList.add('ok'); SFX.win(); $$('#lQ .opt').forEach(x => x.disabled = true); $('#lFb').innerHTML = `<p class="fb">Finance: 396.2 of depreciation + 158.5 of interest = <b>554.7</b> in year 1, falling to 441.7 in year 4 as the liability shrinks. Operating: 500 every year. Both add up to 2,000 over the four years; only the timing differs.</p>`; G().star(Math.max(1, 3 - miss)); $('#lDone').classList.remove('hide'); }
      else { o.classList.add('no'); miss++; SFX.bad(); }
    }));
    $('#lDone').addEventListener('click', () => { closeModal(); done(); });
  };

  Q.pref = done => {
    const box = openModal(`<p class="kick">Side quest · a what-if, Sunny’s books don’t change</p><h2>Two offers</h2>
      <p class="lead">An investor offers Sam $50K for new shares, as either <b>common stock</b> (votes, no fixed dividend) or <b>preferred stock</b> (6% a year paid before any common dividend, ahead of common shareholders if Sunny fails, and convertible into common later). Startup investors usually choose preferred.</p>
      <p style="margin-top:14px;font-weight:600">If Sunny ever failed and its assets were sold, who gets paid first? Drag them into order, first at the top, or use the arrows.</p>
      <div class="ladder" id="pL"></div><div class="btns" style="justify-content:flex-start;margin-top:10px"><button class="btn" id="pChk">Check the order</button></div><div id="pFb"></div>
      <div class="foot"><span class="sp"></span><button class="btn gold hide" id="pDone">Back to the bakery →</button></div>`, true);
    let order = ['Common shareholders', 'Lenders (the bank)', 'Preferred shareholders'], miss = 0;
    const want = ['Lenders (the bank)', 'Preferred shareholders', 'Common shareholders'];
    const draw = () => {
      $('#pL').innerHTML = order.map((o, i) => `<div class="rung" data-i="${i}"><span class="n">${i + 1}</span><span style="flex:1">${esc(o)}</span>${i ? `<button class="up" data-i="${i}" aria-label="Move ${esc(o)} up">↑</button>` : ''}</div>`).join('');
      $$('#pL .up').forEach(b => { b.addEventListener('pointerdown', e => e.stopPropagation()); b.addEventListener('click', () => { const i = +b.dataset.i; [order[i - 1], order[i]] = [order[i], order[i - 1]]; SFX.pick(); draw(); }); });
      $$('#pL .rung').forEach(r => dragTo(r, $$('#pL .rung'), t => { const a = +r.dataset.i, b = +t.dataset.i; if (a === b) return; const x = order.splice(a, 1)[0]; order.splice(b, 0, x); SFX.pick(); draw(); }));
    };
    draw();
    $('#pChk').addEventListener('click', () => {
      if (order.every((o, i) => o === want[i])) {
        $$('#pL .rung').forEach(r => r.classList.add('ok')); SFX.win(); $('#pChk').disabled = true;
        $('#pFb').innerHTML = `<p class="fb">Lenders first, then preferred, then common, who get whatever is left. Real example: in 2011 Berkshire Hathaway paid $5 billion for Bank of America preferred stock paying 6% a year, plus warrants to buy 700 million common shares at $7.14. In 2017 it swapped the preferred to exercise them, ending up with 700 million common shares.</p>`;
        G().glossify($('#pFb')); G().star(Math.max(1, 3 - miss)); $('#pDone').classList.remove('hide');
      } else { miss++; SFX.bad(); $('#pFb').innerHTML = '<p class="fb">Not yet. Who has a contract that says they must be repaid, whatever happens?</p>'; }
    });
    $('#pDone').addEventListener('click', () => { closeModal(); done(); });
  };

  Q.bond = done => {
    const box = openModal(`<p class="kick">Side quest · a what-if, Sunny’s books don’t change</p><h2>The bond</h2>
      <p class="lead">Suppose Sunny bought a 2-year government bond for $20K, as an investment it may sell before it matures (“available for sale”). Interest rates fall, and the bond is now worth $21K. Where does the $1K gain go?</p>
      <div style="display:flex;justify-content:center;margin-top:16px"><div class="tok" id="bTok" style="width:260px"><span class="ic">${G().icon('star')}</span><span class="tt"><b>+1 on the bond</b><span>not sold yet</span></span><span class="amt">1</span></div></div>
      <div class="bins2"><div class="tgt" data-t="ni">Net income<small>through the income statement</small></div><div class="tgt" data-t="oci">AOCI<small>equity, skipping net income</small></div></div>
      <div id="bFb"></div><div class="foot"><span class="sp"></span><button class="btn gold hide" id="bDone">Back to the bakery →</button></div>`, true);
    let miss = 0; const tg = $$('.bins2 .tgt');
    const land = t => {
      if ($('#bTok').style.visibility === 'hidden') return;
      if (t.dataset.t === 'oci') { t.classList.add('hit'); SFX.win(); $('#bTok').style.visibility = 'hidden';
        $('#bFb').innerHTML = `<p class="fb">Right: an unrealized gain on an available-for-sale <b>bond</b> goes to other comprehensive income, and builds up in equity as AOCI. When the bond is sold, it moves into net income.<br><br>Compare Sunny’s flour-mill <b>shares</b> in level 5: since 2018 value changes on shares go straight through net income. Apple’s AOCI is a loss of $6.4B, including value changes on its marketable debt securities.</p>`;
        G().glossify($('#bFb')); G().star(Math.max(1, 3 - miss)); $('#bDone').classList.remove('hide'); }
      else { miss++; SFX.bad(); t.classList.add('shake'); setTimeout(() => t.classList.remove('shake'), 400); $('#bFb').innerHTML = '<p class="fb">That’s where it would go for shares. For a bond held as “available for sale”, the gain skips net income until it’s sold.</p>'; }
    };
    dragTo($('#bTok'), tg, land); tg.forEach(t => t.addEventListener('click', () => land(t)));
    $('#bDone').addEventListener('click', () => { closeModal(); done(); });
  };
  function quest(id, done) {
    if (!Q[id]) return done();
    const names = { fifo: 'Rising flour prices', deal: 'The deal room', leaseQ: 'Own or rent?', pref: 'Two offers', bond: 'The bond' };
    G().card({ title: 'Side quest: ' + names[id], story: 'A short what-if. It teaches a rule Sunny’s own books don’t need this year, so nothing you do there changes the sheet.', who: 'Sam' }, '', null);
    $('#evDone').innerHTML = '<div class="btns" style="justify-content:flex-start"><button class="btn gold" id="qGo">Open the side quest</button><button class="btn ghost" id="qSkip">Skip it</button></div>';
    $('#qGo').addEventListener('click', () => Q[id](done)); $('#qSkip').addEventListener('click', done);
  }

  /* ---------- the audit (level 8) ---------- */
  function audit(it, done) {
    const rows = [
      ['A', 'Cash', '140.5'], ['A', 'Accounts receivable', '14.0'], ['A', 'Inventory', '35.0'], ['A', 'Prepaid expenses', '2.0'], ['A', 'Long-term investments', '12.0'], ['A', 'PP&E, net', '48.0'], ['A', 'Intangible assets', '85.0', 'brand'], ['A', 'Right-of-use asset', '62.3'], ['A', 'Total assets', '398.8', 't'],
      ['L', 'Accounts payable', '16.0'], ['L', 'Accrued expenses', '7.0'], ['L', 'Deferred revenue', '0.0', 'gift'], ['L', 'Current portion of long-term debt', '0.0', 'debt'], ['L', 'Lease liability, current', '14.3'], ['L', 'Long-term debt', '80.0', 'debt'], ['L', 'Lease liability, non-current', '48.0'], ['L', 'Deferred tax liability', '4.0'],
      ['E', 'Common stock and APIC', '95.0'], ['E', 'Retained earnings', '146.5', 'both'], ['E', 'Treasury stock', '(12.0)'], ['L', 'Total liabilities and equity', '398.8', 't']];
    const ERR = {
      gift: 'The $6K of gift cards were booked as revenue. Nothing has been baked for those customers yet: they belong in deferred revenue, and retained earnings is 6 too high.',
      debt: 'The whole loan sits in long-term debt. $10K is due during 2027, so it belongs in current liabilities.',
      brand: 'Intangibles include a $40K “Sunny brand” the old bookkeeper valued himself. A brand built in-house has no measurable cost, so it can’t be an asset; retained earnings was inflated by the same 40.',
    };
    const box = openModal(`<p class="kick">The auditor’s visit</p><h2>Find the three mistakes</h2>
      <p class="lead">Before you joined, the old bookkeeper drafted his own 31 December sheet. It balances: 398.8 on both sides. But the auditor says three things are wrong. Click the lines that are wrong.</p>
      <div class="draft"><div class="col">${rows.filter(r => r[0] === 'A').map((r, i) => `<div class="row ${r[3] === 't' ? 'grand' : ''}" data-e="${r[3] || ''}"><span class="nm">${esc(r[1])}</span><span class="v num">${r[2]}</span></div>`).join('')}</div>
      <div class="col">${rows.filter(r => r[0] !== 'A').map(r => `<div class="row ${r[3] === 't' ? 'grand' : ''}" data-e="${r[3] || ''}"><span class="nm">${esc(r[1])}</span><span class="v num">${r[2]}</span></div>`).join('')}</div></div>
      <div id="aFb" class="fixbox"></div><div class="foot"><span class="sp" id="aCnt">0 of 3 found</span><button class="btn gold hide" id="aDone">Next →</button></div>`, true);
    const found = new Set(); let miss = 0;
    $$('.draft .row').forEach(r => r.addEventListener('click', () => {
      let e = r.dataset.e; if (e === 't') return;
      if (e === 'both') e = !found.has('gift') ? 'gift' : !found.has('brand') ? 'brand' : '';
      if (e && !found.has(e)) {
        found.add(e); SFX.ok(); $$(`.draft .row[data-e="${e}"]`).forEach(x => x.classList.add('fixed')); if (found.has('gift') && found.has('brand')) $$('.draft .row[data-e="both"]').forEach(x => x.classList.add('fixed'));
        const n = document.createElement('p'); n.className = 'fb'; n.innerHTML = `<b>Mistake ${found.size}.</b> ${esc(ERR[e])}`; $('#aFb').prepend(n); G().glossify(n);
        $('#aCnt').textContent = `${found.size} of 3 found`;
        if (found.size === 3) { SFX.win(); G().star(Math.max(1, 3 - Math.floor(miss / 2))); $('#aFb').insertAdjacentHTML('afterbegin', '<p class="fb" style="background:var(--oksoft)"><b>The lesson:</b> a balance sheet can balance and still be wrong. Balancing proves every entry had two equal sides, not that each side was the right line. Your sheet fixes all three.</p>'); $('#aDone').classList.remove('hide'); }
      } else if (!e) { miss++; SFX.bad(); r.classList.add('err'); setTimeout(() => r.classList.remove('err'), 500); }
    }));
    $('#aDone').addEventListener('click', () => { closeModal(); done(); });
  }

  /* ---------- the bank meeting (level 8) ---------- */
  function bank(it, done) {
    const t = L.totals(G().state().bal), debt = L.r1(G().state().bal.ltd + G().state().bal.cpltd);
    const F = [['Working capital (current assets − current liabilities)', L.r1(t.CA - t.CL), .051], ['Current ratio (current assets ÷ current liabilities)', L.r1((t.CA / t.CL) * 100) / 100, .06], ['Debt to equity (loan ÷ shareholders’ equity)', Math.round(debt / t.E * 100) / 100, .015]];
    const box = openModal(`<p class="kick">31 December 2026 · the bank</p><h2>The bank meeting</h2>
      <p class="lead">Sunny’s loan comes up for review. The bank manager pulls three numbers from your balance sheet. Work them out from the totals: current assets <b>${fmt(t.CA)}</b>, current liabilities <b>${fmt(t.CL)}</b>, the loan <b>${fmt(debt)}</b> (10 current + 70 long-term), equity <b>${fmt(t.E)}</b>.</p>
      ${F.map((f, i) => `<div class="fillrow"><label style="min-width:380px">${esc(f[0])}</label><input data-i="${i}" inputmode="decimal"><span class="mk"></span></div>`).join('')}
      <div class="btns" style="justify-content:flex-start;margin-top:12px"><button class="btn" id="bkChk">Check</button></div><div id="bkFb"></div>
      <div class="foot"><span class="sp"></span><button class="btn gold hide" id="bkDone">Next →</button></div>`, true);
    let tries = 0; if (!isPhone()) $$('#modal input')[0].focus();
    const chk = () => {
      tries++; let all = true;
      $$('#modal input').forEach((x, i) => { const ok = near(num(x.value), F[i][1], F[i][2]); x.classList.toggle('ok', ok); x.classList.toggle('bad', !ok); if (!ok) all = false; });
      if (all || tries >= 3) {
        if (!all) $$('#modal input').forEach((x, i) => { x.value = F[i][1]; x.classList.add('ok'); x.classList.remove('bad'); });
        SFX[all ? 'win' : 'bad'](); G().star(all ? Math.max(1, 4 - tries) : 1); $('#bkChk').disabled = true;
        $('#bkFb').innerHTML = `<p class="fb"><b>The bank manager:</b> “Working capital of ${fmt(F[0][1])}, so you can pay next year’s bills ${fmt(F[1][1])} times over, and you’ve borrowed ${fmt(F[2][1])} dollars for every dollar the owners have in. Loan renewed.”</p>`;
        $('#bkDone').classList.remove('hide');
      } else { SFX.bad(); $('#bkFb').innerHTML = '<p class="fb">Not all of them yet. Round the ratios to two decimals.</p>'; }
    };
    $('#bkChk').addEventListener('click', chk); $$('#modal input').forEach(x => x.addEventListener('keydown', e => { if (e.key === 'Enter') chk(); }));
    $('#bkDone').addEventListener('click', () => { closeModal(); done(); });
  }

  /* ---------- the year in one picture (level 8) ---------- */
  function summary(it, done) {
    const S = G().state(), open = replayTo(1).b, close = S.bal, isb = S.isAtClose || close;
    const t0 = L.totals(open), t1 = L.totals(close), ti = L.totals(isb);
    const line = (n, a, b, cls = '') => `<div class="${cls}" style="display:grid;grid-template-columns:1fr 70px 70px;gap:8px;padding:4px 8px;border-top:1px solid var(--line);font-size:13.5px"><span>${n}</span><span class="num" style="text-align:right;color:var(--ink3)">${a}</span><span class="num" style="text-align:right;font-weight:600">${b}</span></div>`;
    const isl = (n, v, b) => `<div style="display:flex;justify-content:space-between;padding:4px 8px;border-top:1px solid var(--line);font-size:13.5px;${b ? 'font-weight:700' : ''}"><span>${n}</span><span class="num">${v}</span></div>`;
    openModal(`<p class="kick">Sunny Bakery · 2026 in one picture</p><h2>Your books for 2026</h2><p class="lead">You posted the whole year. The income statement you built is the one from Chapter 2, and the balance sheet balances.</p>
      <div class="dealgrid"><div class="panel"><h4>Income statement · 2026</h4>${isl('Revenue', fmt(isb.rev))}${isl('Cost of goods sold', '(' + fmt(isb.cogs) + ')')}${isl('Gross profit', fmt(ti.is.gp), 1)}${isl('SG&A', '(' + fmt(isb.sga) + ')')}${isl('R&D', '(' + fmt(isb.rnd) + ')')}${isl('Amortization', '(' + fmt(isb.amort) + ')')}${isl('Gain on sale of equipment', fmt(isb.gain))}${isl('Operating income (EBIT)', fmt(ti.is.ebit), 1)}${isl('Net interest', '(' + fmt(L.r1(isb.intexp - isb.intinc)) + ')')}${isl('Gain on investments', fmt(isb.invgain))}${isl('Pretax income', fmt(ti.is.pretax), 1)}${isl('Income tax', '(' + fmt(isb.tax) + ')')}${isl('Net income', fmt(ti.is.ni), 1)}</div>
      <div class="panel"><h4>Balance sheet · 31 Dec 2025 → 31 Dec 2026</h4>${line('', '2025', '2026')}${line('Current assets', fmt(t0.CA), fmt(t1.CA))}${line('Non-current assets', fmt(t0.NCA), fmt(t1.NCA))}${line('<b>Total assets</b>', fmt(t0.A), '<b>' + fmt(t1.A) + '</b>')}${line('Current liabilities', fmt(t0.CL), fmt(t1.CL))}${line('Non-current liabilities', fmt(t0.NCL), fmt(t1.NCL))}${line('Equity', fmt(t0.E), fmt(t1.E))}${line('<b>Total liabilities and equity</b>', fmt(t0.LE), '<b>' + fmt(t1.LE) + '</b>')}
      <p style="font-size:13.5px;color:var(--ink2);margin-top:10px">Equity grew by ${fmt(L.r1(t1.E - t0.E))}: net income 105 − dividends 31.5 + new shares 40 + stock pay 5 − buyback 12.</p></div></div>
      <div class="foot"><span class="sp"></span><button class="btn gold" id="yDone">Next →</button></div>`, true);
    SFX.win(); $('#yDone').addEventListener('click', () => { closeModal(); done(); });
  }

  window.MINI = { rush, timelapse, quest, audit, bank, summary, Q };
})();
