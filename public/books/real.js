/* Real companies, from their own 10-K filings (checked 25 Nov 2026), and the key slides. $ billions unless marked. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const APPLE_SRC = 'Apple Form 10-K for the year ended 26 Sep 2026 (filed 3 Nov 2026), consolidated balance sheet and notes · $ billions';
  // Apple, 26 Sep 2026, $ millions → shown in billions
  const APPLE = {
    title: 'Apple Inc. · Balance sheet, 26 September 2026', src: APPLE_SRC,
    left: [['h', 'Current assets'], ['cash', 'Cash and cash equivalents', 36.3], ['msc', 'Marketable securities', 20.4], ['ar', 'Accounts receivable', 43.8], ['vntr', 'Vendor non-trade receivables', 39.9], ['inv', 'Inventories', 14.5], ['oca', 'Other current assets', 18.9], ['t', 'Total current assets', 173.9, 'tca'],
      ['h', 'Non-current assets'], ['msn', 'Marketable securities', 80.2], ['ppe', 'Property, plant and equipment, net', 52.1], ['intang', 'Intangible assets, net', 20.3], ['onca', 'Other non-current assets', 78.1], ['t', 'Total assets', 404.5, 'ta']],
    right: [['h', 'Current liabilities'], ['ap', 'Accounts payable', 82.3], ['ocl', 'Other current liabilities', 66.1], ['defrev', 'Deferred revenue', 9.6], ['cp', 'Commercial paper', 2.0], ['tdc', 'Term debt', 9.9], ['t', 'Total current liabilities', 169.9, 'tcl'],
      ['h', 'Non-current liabilities'], ['tdn', 'Term debt', 68.2], ['oncl', 'Other non-current liabilities', 54.3], ['t', 'Total liabilities', 292.5, 'tl'],
      ['h', 'Shareholders’ equity'], ['csapic', 'Common stock and APIC', 104.8], ['re', 'Retained earnings', 13.7], ['aoci', 'Accumulated other comprehensive loss', -6.4], ['t', 'Total shareholders’ equity', 112.1, 'te'], ['t', 'Total liabilities and equity', 404.5, 'tle']],
  };
  const PG = {
    title: 'Procter & Gamble · Shareholders’ equity, 30 June 2026', src: 'P&G Form 10-K for the year ended 30 Jun 2026 (filed 4 Aug 2026) · $ billions',
    left: [['h', 'Shareholders’ equity'], ['cs', 'Common stock (stated value $1)', 4.0], ['apic', 'Additional paid-in capital', 69.5], ['ts', 'Treasury stock', -143.0], ['re', 'Retained earnings', 135.9], ['aoci', 'Accumulated other comprehensive loss', -12.5], ['oth', 'Other (ESOP reserve, preferred, minority)', 0.4], ['t', 'Total shareholders’ equity', 54.3, 'te']],
    right: [],
  };
  const fmtB = v => (v < 0 ? '(' + Math.abs(v).toFixed(1) + ')' : v.toFixed(1));
  const sheetHtml = (S, hot) => {
    const col = rows => rows.map(([k, nm, v, id]) => k === 'h' ? `<div class="rwr h">${esc(nm)}</div>` : `<div class="rwr ${k === 't' ? 't' : ''} ${hot.includes(id || k) ? 'pick' : ''}" data-k="${id || k}"><span>${esc(nm)}</span><span class="v">${fmtB(v)}</span></div>`).join('');
    return `<div class="rwsheet"><p class="kick" style="color:var(--ink3)">${esc(S.title)}</p><div class="${S.right.length ? 'cols2' : ''}"><div>${col(S.left)}</div>${S.right.length ? `<div>${col(S.right)}</div>` : ''}</div></div>`;
  };

  /* each level’s real-world stop: find things on a real balance sheet, one prompt at a time */
  const R = {
    r1: { co: 'Apple', sheet: APPLE, intro: 'The same equation, at the world’s most valuable company. Find each thing on Apple’s real balance sheet.',
      hunts: [
        { find: 'Apple’s total resources on 26 September 2026', want: ['ta'], note: '$404.5 billion of assets = $292.5B of liabilities + $112.1B of equity. The equation holds at any size.' },
        { find: 'The owners’ stake, on paper', want: ['te'], note: 'Book value: $112.1B. That week the stock market valued Apple at about $4.96 trillion (14.53B shares × $341.07, the 25 Sep close per Yahoo Finance), about 44 times book. Historical cost, and a brand Apple built itself, which never goes on the sheet.' },
        { find: 'Investments Apple expects to turn into cash within a year', want: ['msc'], note: 'Current marketable securities, $20.4B. The $80.2B of non-current ones are the same kind of investment; the split is only about timing (12 months).' },
      ] },
    r2: { co: 'Apple', sheet: APPLE, intro: 'Every Apple transaction has two sides too. For each one, click the two lines it changed.',
      hunts: [
        { find: 'Apple declared $15.7B of dividends. Which two lines did paying them change?', want: ['cash', 're'], note: 'Dr retained earnings 15.7, Cr cash 15.7. Both sides of the sheet fell by the same amount.' },
        { find: 'Apple bought back $86.5B of its own shares. Which two lines?', want: ['cash', 're'], note: 'A surprise: Apple has no treasury stock line. It retires the shares it buys back, and charged the whole $86.5B to retained earnings. Dr retained earnings, Cr cash.' },
        { find: 'Apple’s commercial paper fell from $8.0B to $2.0B as it repaid those short-term IOUs. Which two lines?', want: ['cp', 'cash'], note: 'Dr commercial paper, Cr cash: both sides down, like Sunny paying its flour bill.' },
      ] },
    r3: { co: 'Apple', sheet: APPLE, intro: 'Apple’s income statement flows into its balance sheet exactly as Sunny’s does.',
      hunts: [
        { find: 'The line where Apple’s fiscal 2026 net income of $132.2B ended up', want: ['re'], note: 'Retained earnings went from a $14.3B deficit to +$13.7B: (14.3) + 132.2 net income − 15.7 dividends − 86.5 buybacks − 2.0 shares withheld for employees’ taxes = 13.7. Apple pays out most of what it earns.' },
        { find: 'The other equity line that grew this year, without any profit', want: ['csapic'], note: 'Common stock and APIC rose from $93.6B to $104.8B, mostly from stock-based pay to employees. Like Sunny’s manager’s shares: an expense, with paid-in capital going up.' },
      ] },
    r4: { co: 'Apple, Walmart and Exxon', sheet: APPLE, intro: 'Working assets at Apple, with Walmart and Exxon for the inventory rules Apple doesn’t use.',
      hunts: [
        { find: 'Money Apple’s customers owe it', want: ['ar'], note: 'Accounts receivable, $43.8B: mostly phone carriers and retailers that buy on credit.' },
        { find: 'Money Apple’s suppliers owe it', want: ['vntr'], note: 'Vendor non-trade receivables, $39.9B: Apple sells components to the factories that assemble its products, and they pay Apple later.' },
        { find: 'Goods waiting to be sold', want: ['inv'], note: 'Inventories, $14.5B (FIFO), against $478.8B of sales: about 3% of a year’s sales. Walmart held $58.9B on $713.2B of revenue, about 8%, and uses LIFO for Walmart U.S. Exxon Mobil, also on LIFO, says its inventories would be about $7B higher at today’s costs: its LIFO reserve (31 Dec 2025).' },
      ], extraSrc: 'Walmart 10-K, year ended 31 Jan 2026; Exxon Mobil 10-K for 2025, note 14' },
    r5: { co: 'Apple, Microsoft and Warner Bros. Discovery', sheet: APPLE, intro: 'Long-term assets: Apple’s equipment, and goodwill at two companies that bought others.',
      hunts: [
        { find: 'Apple’s buildings, machines and equipment, net of wear', want: ['ppe'], note: 'Net PP&E $52.1B = $129.9B at cost − $77.9B of accumulated depreciation (note 5). Depreciation in fiscal 2026: $8.7B.' },
        { find: 'Bought rights Apple can’t touch', want: ['intang'], note: 'Intangible assets, $20.3B: a new line this year. Apple shows no goodwill at all. Microsoft does: $119.7B (30 Jun 2026), of which $51.0B came from buying Activision Blizzard for $75.4B in 2023. And in 2024 Warner Bros. Discovery wrote down $9.1B of goodwill in its TV networks business, after advertising weakened and its market value fell below its book value.' },
      ], extraSrc: 'Microsoft 10-K, year ended 30 Jun 2026, note 7; Warner Bros. Discovery 10-K for 2024' },
    r6: { co: 'Apple', sheet: APPLE, intro: 'What Apple owes: find each kind of liability you just posted for Sunny.',
      hunts: [
        { find: 'Bills Apple owes its suppliers', want: ['ap'], note: 'Accounts payable, $82.3B: Apple’s biggest current liability, nearly twice what its customers owe it.' },
        { find: 'Cash customers paid for things Apple hasn’t delivered yet', want: ['defrev'], note: 'Deferred revenue, $9.6B: for example services like iCloud and AppleCare paid up front. Like Sunny’s gift cards.' },
        { find: 'Debt due within 12 months (two lines)', want: ['cp', 'tdc'], note: 'Commercial paper $2.0B and the current portion of term debt $9.9B. The other $68.2B of term debt is non-current. Apple’s operating leases ($11.6B of right-of-use assets) sit inside the “other” lines.' },
      ] },
    r7: { co: 'P&G and Apple', sheet: PG, intro: 'P&G keeps the shares it buys back as treasury stock. Look at the size of it.',
      hunts: [
        { find: 'Shares P&G has bought back', want: ['ts'], note: 'Treasury stock: $143.0B at cost.' },
        { find: 'Everything investors ever paid P&G for its shares (two lines)', want: ['cs', 'apic'], note: '$4.0B + $69.5B = $73.5B. Treasury stock is almost twice that: P&G bought shares back at today’s prices, but paid-in capital stays at historical prices. Apple, by contrast, retires its shares, so it has no treasury line. And a famous preferred stock deal: in 2011 Berkshire Hathaway paid $5B for Bank of America preferred stock paying 6% a year, plus warrants (rights to buy 700 million common shares at $7.14). It exercised them in 2017.' },
      ], extraSrc: 'Bank of America 8-K, 25 Aug 2011; Berkshire Hathaway 10-K for 2017' },
    r8: { co: 'Apple', sheet: APPLE, intro: 'Read Apple like a lender. Find the lines, then do the maths.',
      hunts: [
        { find: 'The two totals you need for working capital', want: ['tca', 'tcl'], note: 'Current assets $173.9B − current liabilities $169.9B = working capital of $4.0B. Current ratio: 173.9 ÷ 169.9 = 1.02. Tight on paper, but Apple also holds $80.2B of non-current marketable securities it could sell.' },
        { find: 'All of Apple’s borrowing (three lines)', want: ['cp', 'tdc', 'tdn'], note: 'Debt: 2.0 + 9.9 + 68.2 = $80.1B. Debt to equity: 80.1 ÷ 112.1 = 0.71. Sunny’s is 80 ÷ 183.5 = 0.44.' },
      ] },
  };
  function run(id, done) {
    const c = R[id]; if (!c) return done();
    let k = 0, miss = 0, picked = new Set();
    const box = openModal(`<p class="kick">Real world · ${esc(c.co)}</p><h2>Find it on a real balance sheet</h2><p class="lead">${esc(c.intro)}</p>
      <div class="rw"><div id="rwSheet">${sheetHtml(c.sheet, [])}</div><div><div class="find" id="rwFind"></div><div id="rwNotes"></div><p class="src" style="font-size:12px;color:var(--ink3);margin-top:10px">${esc(c.sheet.src)}${c.extraSrc ? ' · ' + esc(c.extraSrc) : ''}</p></div></div>
      <div class="foot"><span class="sp"></span><button class="btn gold hide" id="rwDone">Back to the bakery →</button></div>`, true);
    const prompt = () => { const h = c.hunts[k]; $('#rwFind').innerHTML = `Find ${k + 1} of ${c.hunts.length}: ${esc(h.find)}${h.want.length > 1 ? ` <span style="font-weight:400">(${tapify('click')} ${h.want.length} lines)</span>` : ''}`; picked = new Set(); };
    prompt();
    $$('#rwSheet .rwr[data-k]').forEach(r => r.addEventListener('click', () => {
      if (k >= c.hunts.length) return;
      const h = c.hunts[k], key = r.dataset.k;
      if (h.want.includes(key)) {
        picked.add(key); r.classList.add('seen'); SFX.ok();
        if (h.want.every(w => picked.has(w))) {
          const n = document.createElement('div'); n.className = 'rwnote'; n.style.marginTop = '10px'; n.innerHTML = `<h4>${esc(h.find.replace(/\s*\(.*\)$/, ''))}</h4><p>${esc(h.note)}</p>`; $('#rwNotes').prepend(n); GAMEAPI.glossify(n);
          k++;
          if (k < c.hunts.length) prompt(); else { $('#rwFind').textContent = 'All found.'; $('#rwDone').classList.remove('hide'); GAMEAPI.star(Math.max(1, 3 - Math.floor(miss / 2))); }
        }
      } else { miss++; SFX.bad(); r.classList.remove('wrong'); r.style.background = 'var(--badsoft)'; setTimeout(() => r.style.background = '', 500); }
    }));
    $('#rwDone').addEventListener('click', () => { closeModal(); done(); });
  }

  /* ---------------- key slides: concept first, the gold box is the example ---------------- */
  const SL = {
    s1: { k: 'Level 1 · The snapshot', t: 'A balance sheet shows what a business owns and owes on one date', c: ['<b>Assets</b>: resources the business owns or controls, with future value and a measurable cost', '<b>Liabilities</b>: what it owes others, probable and measurable', '<b>Equity</b>: the owners’ share, money put in plus profit kept'], f: 'Assets = Liabilities + Equity', c2: ['A photo of one day; the income statement is a video of a period', 'Recorded at <b>historical cost</b>, so <b>book value</b> ≠ market value'], x: ['SUNNY · 31 DEC 2025', 'Assets 174 = liabilities 97 + equity 77', 'APPLE · 26 SEP 2026', 'Assets $404.5B = $292.5B + $112.1B. Market value ≈ $4.96T, about 44× book'] },
    s2: { k: 'Level 1 · Sorting', t: 'Each side is sorted by time: current within 12 months', c: ['<b>Current</b>: turns into cash, or is due, within 12 months', '<b>Non-current</b>: everything longer', 'Assets run from most <b>liquid</b> (cash) to least (equipment)', 'Not on the sheet: things built not bought (reputation), not owned (the owner’s car), not yet happened (next year’s sales), not probable (a rumoured strike)'], x: ['SUNNY', 'Café invoices 10 → current asset. Bank loan 80, first repayment in 2027 → non-current liability'] },
    s3: { k: 'Level 2 · Double entry', t: 'Every transaction has a source and a use of funds', c: ['<b>Source</b>: where the money came from (loan, owners, sale, supplier credit)', '<b>Use</b>: what it went to (cash, oven, flour, paying a bill)', 'Three moves: asset swap · both sides up · both sides down'], f: 'Total debits = total credits', x: ['SUNNY · 2 JAN 2026', 'Oven 50 for cash: PP&E +50, cash −50. Shop lease: ROU asset +75.8, lease liability +75.8'] },
    s4: { k: 'Level 2 · Debits and credits', t: 'Debits are left, credits are right', c: ['<b>Debit (Dr)</b>: increases assets and expenses; decreases liabilities, equity, revenue', '<b>Credit (Cr)</b>: increases liabilities, equity, revenue; decreases assets and expenses', 'A <b>T-account</b> shows one account: debits left, credits right', 'A <b>journal entry</b>: date, description, debits first, credits indented'], x: ['SUNNY', 'Pay December’s flour bill: Dr accounts payable 12, Cr cash 12', 'APPLE', 'Dividends: Dr retained earnings 15.7B, Cr cash 15.7B'] },
    s5: { k: 'Level 3 · The link', t: 'Net income flows into retained earnings', c: ['Revenue raises equity (<b>credit</b>); expenses lower it (<b>debits</b>)', 'They build up in the income statement during the year', 'The <b>closing entry</b> moves net income into retained earnings', '<b>Dividends</b> and new shares skip the income statement'], f: 'Opening RE + net income − dividends = closing RE', x: ['SUNNY', '27 + 105 − 31.5 = 100.5', 'APPLE · FY2026', '(14.3) + 132.2 − 15.7 dividends − 86.5 buybacks − 2.0 = 13.7'] },
    s6: { k: 'Level 4 · Working assets', t: 'Current assets turn into cash within a year', c: ['<b>Cash equivalents</b>: safe investments maturing within 90 days (T-bills)', '<b>Marketable securities</b>: stocks and bonds it could sell quickly', '<b>Accounts receivable</b>: delivered first, paid later (already revenue)', '<b>Prepaid expense</b>: paid first, used later (an asset until used)'], x: ['SUNNY', 'Cafés’ invoices 14 · January’s kitchen rent paid early 2', 'APPLE', 'Receivables $43.8B · vendor non-trade receivables $39.9B'] },
    s7: { k: 'Level 4 · Inventory', t: 'Inventory becomes COGS when it’s sold', c: ['Shop: goods to resell. Maker: raw materials, work in process, finished goods', '<b>FIFO</b> oldest costs out first · <b>LIFO</b> newest first · <b>average cost</b>', 'Rising prices: LIFO → higher COGS, lower profit and tax. IFRS bans LIFO', '<b>LIFO reserve</b> = FIFO inventory − LIFO inventory', 'Never written up; <b>written down</b> if it spoils or loses value (lower of cost and NRV)'], f: 'Opening + purchases − COGS = closing', x: ['SUNNY', '15 + 140 − 2 − 118 = 35', 'REAL', 'Walmart U.S. uses LIFO. Exxon’s LIFO reserve: about $7B (2025)'] },
    s8: { k: 'Level 5 · PP&E', t: 'PP&E is shown at cost less accumulated depreciation', c: ['Cost includes getting it working; buying it is <b>capex</b>', '<b>Accumulated depreciation</b>: a contra account under PP&E', 'Selling: only <b>net book value</b> leaves; the difference is a gain or loss'], f: 'Net PP&E = gross − accumulated depreciation', c2: ['Roll-forward: opening + capex − depreciation − book value sold = closing'], x: ['SUNNY', '6 + 50 − 6 − 2 = 48 (gross 55 − 7). Mixer: book value 2, sold for 3 → gain 1', 'APPLE', '$129.9B − $77.9B = $52.1B'] },
    s9: { k: 'Level 5 · Intangibles and goodwill', t: 'Goodwill is the price paid above fair value', c: ['<b>Intangible assets</b>: bought rights (patents, licences, customer lists), amortized over their life', 'Trademarks and <b>goodwill</b>: not amortized, tested for <b>impairment</b> yearly', 'Goodwill can be written down, never back up'], f: 'Goodwill = price − fair value of net assets', x: ['COURSE', 'Big-Time pays 8M for Johnny’s, worth 5M → goodwill 3M', 'REAL', 'Microsoft: $51.0B of goodwill from Activision ($75.4B price). WBD: $9.1B impairment, 2024'] },
    s10: { k: 'Level 6 · Liabilities', t: 'Liabilities are split by when they’re due', c: ['<b>Accounts payable</b>: suppliers’ bills', '<b>Accrued expenses</b>: incurred, not yet paid (wages, interest)', '<b>Deferred revenue</b> (contract liability): paid, not yet delivered', '<b>Current portion of long-term debt</b>: due within 12 months, so current', 'Interest is an expense; only repaying <b>principal</b> reduces debt'], x: ['SUNNY', 'Gift cards 6 · wages owed 7 · loan: 10 current + 70 non-current', 'APPLE', 'Payables $82.3B · deferred revenue $9.6B · term debt $9.9B current, $68.2B non-current'] },
    s11: { k: 'Level 6 · Leases', t: 'A lease puts an asset and a liability on the sheet', c: ['Since 2019 (U.S.): leases over 12 months → <b>right-of-use asset</b> + <b>lease liability</b>', 'Liability = <b>present value</b> of the payments at the <b>discount rate</b>', '<b>Finance lease</b>: depreciation + interest. <b>Operating lease</b>: one straight-line cost', 'Each year: liability + interest − payment'], x: ['SUNNY', '5 × 18 at 6% = 75.8 → after year 1: 62.3 (14.3 current)', 'COURSE', '4 × 500K at 10% = 1,585K. Year 1: finance 554.7K vs operating 500K'] },
    s12: { k: 'Level 7 · Paid-in capital', t: 'Money from shares splits into par value and APIC', c: ['<b>Common stock</b>: par value × shares issued', '<b>APIC</b>: everything above par; also raised by <b>stock-based compensation</b>', '<b>Preferred stock</b>: fixed dividend first, paid ahead of common if the company fails', 'Never marked up to today’s share price'], x: ['SUNNY', '4,000 × $10: common stock 4, APIC 36', 'COURSE', 'Google IPO, $85 a share, par $0.01 (really $0.001): 0.01 to common stock, 84.99 to APIC'] },
    s13: { k: 'Level 7 · Buybacks, dividends, OCI', t: 'Buybacks and dividends shrink equity without touching profit', c: ['<b>Treasury stock</b>: shares bought back, a contra account reducing equity', '<b>Dividends</b>: lower retained earnings and cash, never net income', '<b>OCI</b>: gains and losses that skip net income (currency translation, available-for-sale bonds), collected as <b>AOCI</b>'], x: ['SUNNY', 'Buyback 1,000 × $12 = treasury stock (12). Dividend 31.5', 'REAL', 'P&G treasury stock $143.0B vs $73.5B ever paid in. Apple retires its shares instead'] },
    s14: { k: 'Level 8 · Closing the year', t: 'Tax expense follows the books; tax paid follows the tax code', c: ['<b>Deferred tax liability</b>: tax owed later because tax rules allow faster deductions', 'The <b>closing entry</b> moves net income into retained earnings', 'A balanced sheet can still be wrong: gift cards booked as revenue, debt not split, a home-grown brand booked as an asset'], x: ['SUNNY', 'Tax 35 = 31 paid + 4 deferred. Net income 105, as in Chapter 2'] },
    s16: { k: '2026 updates', t: 'Where the course is out of date in 2026', c: ['<b>Current portion of debt</b>: due within 12 months is current (ASC 470-10-45). The course calls “a 5-year loan due this year” long-term', '<b>Inventory</b>: FIFO and average cost use lower of cost and net realizable value since 2017 (ASU 2015-11); LIFO keeps lower of cost or market', '<b>Shares held</b>: value changes go through net income since 2018 (ASU 2016-01); “available for sale” and OCI now apply only to bonds', '<b>Goodwill</b>: one-step impairment test (ASU 2017-04); private companies may amortize it over up to 10 years (ASU 2014-02)', '<b>Deferred revenue</b> is a “contract liability” under ASC 606 (2018); the old name is still allowed', '<b>Deferred taxes</b> are all non-current (ASU 2015-17). <b>Receivables</b> carry expected credit losses (CECL, ASU 2016-13; ASU 2025-05)'], x: ['LEASES', 'ASC 842 (2019) put operating leases on the sheet; leases of 12 months or less can stay off', 'COMING', 'IFRS 18 (2027) makes goodwill its own line. IAS 1 covenant rules changed in 2024', 'REAL', 'Apple retires bought-back shares: no treasury stock line'] },
    s15: { k: 'Level 8 · Reading it', t: 'Lenders read liquidity, leverage and book value', c: ['<b>Working capital</b> = current assets − current liabilities', '<b>Current ratio</b> = current assets ÷ current liabilities', '<b>Debt to equity</b> = debt ÷ shareholders’ equity', 'Book value vs <b>market capitalization</b>'], x: ['SUNNY · 31 DEC 2026', 'Working capital 138.2 · current ratio 3.6 · debt/equity 0.44', 'APPLE', 'Working capital $4.0B · current ratio 1.02 · debt/equity 0.71'] },
  };
  const ALL = Object.keys(SL).sort((a, b) => +a.slice(1) - +b.slice(1));
  const slideHtml = (id, i, n) => { const s = SL[id]; return `<div class="slide"><p class="sk">${esc(s.k)}</p><h3>${esc(s.t)}</h3><div class="sb"><div class="sc"><ul>${s.c.map(x => `<li>${x}</li>`).join('')}</ul>${s.f ? `<div class="f">${esc(s.f)}</div>` : ''}${s.c2 ? `<ul>${s.c2.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}</div><div class="sx">${s.x.map((x, k) => k % 2 === 0 ? `<p class="k">${esc(x)}</p>` : `<p style="margin-bottom:6%">${esc(x)}</p>`).join('')}</div></div><span class="pg">Chapter 3 · The balance sheet · ${i + 1}/${n}</span></div>`; };
  function show(ids, opts = {}) {
    ids = ids || ALL; let i = 0;
    const box = openModal(`<p class="kick">${opts.level ? 'Level ' + opts.level.n + ' summary' : 'All key slides'}</p><h2>${opts.level ? esc(opts.level.title) : 'Chapter 3 · The balance sheet'}</h2><div id="slideHost"></div>
      <div class="slideNav"><button class="btn ghost sm" id="sPrev">←</button><span class="c" id="sCnt"></span><button class="btn ghost sm" id="sNext">→</button><span style="flex:1"></span><button class="btn ghost sm" id="sPrint">Print / save as PDF</button>${opts.onNext ? '<button class="btn gold" id="sGo">Next level →</button>' : '<button class="btn" id="sClose">Close</button>'}</div>`, true);
    const draw = () => { $('#slideHost').innerHTML = slideHtml(ids[i], ALL.indexOf(ids[i]), ALL.length); $('#sCnt').textContent = `${i + 1} / ${ids.length}`; $('#sPrev').disabled = i === 0; $('#sNext').disabled = i === ids.length - 1; GAMEAPI.glossify($('#slideHost')); };
    draw();
    $('#sPrev').addEventListener('click', () => { if (i > 0) { i--; draw(); } });
    $('#sNext').addEventListener('click', () => { if (i < ids.length - 1) { i++; draw(); } });
    $('#sPrint').addEventListener('click', () => { $('#slideHost').classList.add('printdeck'); $('#slideHost').innerHTML = ids.map(id => slideHtml(id, ALL.indexOf(id), ALL.length)).join(''); setTimeout(() => { print(); draw(); $('#slideHost').classList.remove('printdeck'); }, 100); });
    if (opts.onNext) $('#sGo').addEventListener('click', opts.onNext); else $('#sClose').addEventListener('click', closeModal);
    const key = e => { if (!$('#slideHost')) return removeEventListener('keydown', key); if (e.key === 'ArrowRight') $('#sNext').click(); if (e.key === 'ArrowLeft') $('#sPrev').click(); };
    addEventListener('keydown', key);
  }
  window.REAL = { run, R, APPLE }; window.SLIDES = { show, SL, ALL, slideHtml };
})();
