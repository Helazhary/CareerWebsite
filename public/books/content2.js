/* Levels 5–8. Sunny Bakery is made up; $ thousands. */
var C = window.CARDS, LEVELS = window.LEVELS;
C.ppe = `<div class="cc"><p class="k">PP&amp;E: PROPERTY, PLANT AND EQUIPMENT</p><p class="mid">Land, buildings and machines used for years</p><p class="s">Cost includes getting it working: delivery, installation. Buying it is <b>capital expenditure (capex)</b>.</p></div>`;
C.netppe = `<div class="cc"><p class="k">NET PP&amp;E</p><p class="eqn sm">Gross PP&amp;E − accumulated depreciation = net PP&amp;E</p><p class="s">Accumulated depreciation is a <b>contra account</b>: it sits under an asset and reduces it.</p><div class="mini3"><div><b>500</b><span>gross</span></div><div><b>− 300</b><span>3 years × 100</span></div><div><b>= 200</b><span>net</span></div></div></div>`;
C.ppeRoll = `<div class="cc"><p class="k">PP&amp;E ROLL-FORWARD</p><p class="eqn sm">Opening + capex − depreciation − book value sold = closing</p><p class="s">Course example: 4,000 − 800 + 500 − 100 = 3,600</p></div>`;
C.sale = `<div class="cc"><p class="k">SELLING AN OLD MACHINE</p><p class="big">Only its <b>net book value</b> leaves the sheet. Price above book value → a <b>gain</b>; below → a <b>loss</b>.</p><p class="s">Course: squeezer cost 15, depreciated 5 → book value 10. Sold for 12 → gain 2.</p></div>`;
C.intang = `<div class="cc two"><div><p class="k">AMORTIZED</p><p class="mid">Bought rights with a set life</p><p class="s">patents, licences, franchises, customer lists</p></div><div><p class="k">NOT AMORTIZED</p><p class="mid">Lasting forever</p><p class="s">trademarks, goodwill: tested for impairment instead</p></div></div>`;
C.goodwill = `<div class="cc"><p class="k">GOODWILL</p><p class="eqn sm">Price paid − fair value of what you bought = goodwill</p><p class="s">Course: Big-Time pays 8M for Johnny’s Interiors, worth 5M → 3M goodwill. Tested yearly; it can be cut (impaired) but never written back up.</p></div>`;
C.liabs = `<div class="cc"><p class="k">THREE THINGS SUNNY OWES</p><ul class="mv"><li><b>Accounts payable</b> · bills from suppliers</li><li><b>Accrued expenses</b> · costs already incurred, not yet billed or paid (wages, interest, tax)</li><li><b>Deferred revenue</b> · cash in, product not yet delivered (gift cards)</li></ul></div>`;
C.debt = `<div class="cc"><p class="k">DEBT, SPLIT BY WHEN IT’S DUE</p><div class="tl2"><div><b>Current</b><span>short-term debt + the current portion of long-term debt (due within 12 months)</span></div><div><b>Non-current</b><span>the rest of long-term debt</span></div></div><p class="s">Paying interest is an expense. It doesn’t shrink the loan; only repaying principal does.</p></div>`;
C.pv = `<div class="cc"><p class="k">PRESENT VALUE OF SUNNY’S LEASE (6%)</p><table class="pv"><tr><td>Year 1</td><td>18 ÷ 1.06</td><td>16.98</td></tr><tr><td>Year 2</td><td>18 ÷ 1.06²</td><td>16.02</td></tr><tr><td>Year 3</td><td>18 ÷ 1.06³</td><td>15.11</td></tr><tr><td>Year 4</td><td>18 ÷ 1.06⁴</td><td>14.26</td></tr><tr><td>Year 5</td><td>18 ÷ 1.06⁵</td><td>13.45</td></tr><tr class="t"><td>Lease liability</td><td></td><td>75.82</td></tr></table></div>`;
C.leaseTypes = `<div class="cc two"><div><p class="k">FINANCE LEASE</p><p class="mid">Like buying with a loan</p><p class="s">Income statement: depreciation + interest. Higher cost early on.</p></div><div><p class="k">OPERATING LEASE</p><p class="mid">Like renting</p><p class="s">Income statement: one straight-line lease cost each year.</p></div></div>`;
C.equity = `<div class="cc"><p class="k">WHERE EQUITY COMES FROM</p><ul class="mv"><li><b>Paid-in capital</b> · money from selling shares (common and preferred)</li><li><b>Retained earnings</b> · profit kept since the start</li><li><b>Less treasury stock</b> · shares bought back</li><li><b>AOCI</b> · gains and losses that skip net income</li></ul></div>`;
C.par = `<div class="cc"><p class="k">COURSE EXAMPLE: ONE GOOGLE SHARE, 2004 IPO</p><div class="bar2"><div class="u" style="width:6%">&nbsp;</div><div class="r" style="width:94%">APIC 84.99</div></div><p class="s"><b>Par value $0.01</b> → common stock. The other <b>$84.99</b> → additional paid-in capital (APIC). Cash +85.</p><p class="s">The course rounds: in Google’s filings, par is $0.001. The method is the same.</p></div>`;
C.treasury = `<div class="cc"><p class="k">A BUYBACK</p><p class="big">Cash down, and a <b>treasury stock</b> line that <b>reduces</b> equity.</p><p class="s">Course: Colgate spends $1B on 20M of its shares: Dr treasury stock 1B, Cr cash 1B.</p></div>`;
C.oci = `<div class="cc"><p class="k">OTHER COMPREHENSIVE INCOME (OCI)</p><p class="big">Some gains and losses skip net income and collect in equity as <b>AOCI</b>.</p><p class="s">Examples: translating a foreign subsidiary’s accounts; value changes on bonds held as “available for sale”.</p></div>`;
C.dtl = `<div class="cc"><p class="k">SUNNY’S TAX FOR 2026</p><div class="bar2"><div class="u" style="width:88.6%">31 paid now</div><div class="r" style="width:11.4%">4 later</div></div><p class="s">Tax expense 35 = 31 paid + 4 owed in later years (a <b>deferred tax liability</b>), because the tax rules let Sunny deduct its oven faster.</p></div>`;
C.ratios = `<div class="cc"><p class="k">WHAT A LENDER READS</p><ul class="mv"><li><b>Working capital</b> · current assets − current liabilities</li><li><b>Current ratio</b> · current assets ÷ current liabilities</li><li><b>Debt to equity</b> · debt ÷ shareholders’ equity</li></ul><p class="s">Not in the course chapter, but every lender and investor uses them.</p></div>`;

/* ======================================================================================= */
LEVELS.push({
  id: 'L5', n: 5, title: 'Wear and tear', date: '2026-12-31', when: 'December 2026',
  blurb: 'The oven ages, the old mixer is sold, and a deal creates goodwill.',
  outcomes: ['Read PP&E as gross cost minus accumulated depreciation',
    'Record depreciation, and the sale of an old machine with its gain or loss',
    'Explain intangible assets, amortization, goodwill and impairment'],
  words: ['PP&E', 'capital expenditure', 'accumulated depreciation', 'contra account', 'net book value', 'gain on sale', 'intangible asset', 'amortization', 'goodwill', 'fair market value', 'impairment'],
  mode: 'drcr', expand: ['ppe'],
  brief: [
    { say: 'PP&E stands for property, plant and equipment: the land, buildings and machines a business uses for years.', do: { start: [['card', 'ppe'], ['spot', '#right'], ['ring', '#row-ppe']] } },
    { say: 'Its cost includes everything needed to get it working, like delivery and installation. Buying it is called capital expenditure, or capex.' },
    { say: 'Each year, part of that cost becomes depreciation expense, and the asset shrinks by the same amount.' },
    { say: 'But the sheet keeps the original cost, and collects the depreciation in a separate line: {a}accumulated depreciation.', do: { a: [['ring', '#row-ppeAD']] } },
    { say: 'That’s a contra account: it sits under an asset and reduces it. Net PP&E is the gross cost minus accumulated depreciation.', do: { start: [['card', 'netppe']] } },
    { say: 'A 500 machine with a five-year life: after three years, gross 500, accumulated depreciation 300, net 200.' },
    { say: 'When an old machine is sold, its net book value leaves the sheet. Sell it for more than that, and the difference is a gain.', do: { start: [['card', 'sale'], ['noring']] } },
    { say: 'Over a year, PP&E moves like this: opening balance, plus capex, minus depreciation, minus what’s sold or written off.', do: { start: [['card', 'ppeRoll']] } },
    { say: 'Intangible assets are bought rights you can’t touch: {i}patents, licences, customer lists. They shrink through amortization.', do: { start: [['card', 'intang']], i: [['ring', '#row-intang']] } },
    { say: 'Trademarks and goodwill are treated as lasting forever, so they aren’t amortized. They’re tested for impairment instead.' },
    { say: 'Goodwill appears only when one company buys another, and pays more than the fair market value of its assets, net of its debts.', do: { start: [['card', 'goodwill'], ['noring']] } },
    { say: 'Pay 8 million for a business whose net assets are worth 5, and 3 million of goodwill goes on the sheet.' },
    { say: 'Goodwill is tested every year. If the business bought loses value, goodwill is cut, an impairment, and it can never be written back up.' },
    { say: 'Your turn. It’s the end of the year, and the oven has done twelve months of work.', do: { start: [['unspot'], ['card', null], ['tab', 'journal']] } },
  ],
  flow: [
    { type: 'timelapse', id: 'ovenLife' },
    { type: 'event', id: 'depOven', date: '2026-12-31', mode: 'drcr', who: 'Maya', title: 'A year of oven wear', story: 'The $50K oven lasts 10 years with nothing left at the end: $5K of depreciation for 2026. It bakes the cakes, so the cost goes to COGS.',
      tokens: [
        { t: 'A year of the oven’s cost used up', ic: 'oven', amt: 5, row: 'cogs', dc: 'D', lines: [{ acct: 'cogs', dr: 5 }], why: 'Depreciation is an expense. The oven makes the product, so it’s in COGS.', hints: { sga: 'The oven bakes the cakes. Which line holds the cost of making them?' } },
        { t: 'The oven’s wear so far', ic: 'clock', amt: 5, row: 'ppeAD', dc: 'C', lines: [{ acct: 'ppeAD', cr: 5 }], why: 'Credit accumulated depreciation. The cost line stays at 50; net PP&E falls by 5.', hints: { ppeGross: 'The original cost stays as it is. The wear builds up in its own line.' } },
      ] },
    { type: 'event', id: 'depReg', date: '2026-12-31', mode: 'drcr', who: 'Sam', title: 'The cash register wears too', story: 'The cash register depreciates by $1K a year. It’s used for selling, not baking.',
      tokens: [
        { t: 'A year of the register’s cost', ic: 'register', amt: 1, row: 'sga', dc: 'D', lines: [{ acct: 'sga', dr: 1 }], why: 'Depreciation sits in the line its asset works for: selling, so SG&A.' },
        { t: 'The register’s wear', ic: 'clock', amt: 1, row: 'ppeAD', dc: 'C', lines: [{ acct: 'ppeAD', cr: 1 }], why: 'Accumulated depreciation up: credit.' },
      ] },
    { type: 'fill', id: 'mixer', title: 'Sell the old mixer', story: 'The old mixer cost $6K and has been depreciated by $4K. A café buys it for $3K cash. Gain or loss?',
      html: `<div class="roll"><div><span>Cost of the mixer</span><b>6</b></div><div><span>− Accumulated depreciation</span><b>4</b></div><div><span>= Net book value</span><b class="q">?</b></div><div><span>Price the café pays</span><b>3</b></div><div class="t"><span>Gain (+) or loss (−)</span><b class="q">?</b></div></div>`,
      fields: [{ label: 'Net book value', ans: 2 }, { label: 'Gain', ans: 1 }], why: 'Book value 2, price 3: a gain of 1. Only the book value leaves the sheet; the difference goes to the income statement.' },
    { type: 'event', id: 'sellMixer', date: '2026-12-31', mode: 'drcr', who: 'Café', title: 'Post the sale', story: 'Now post it. The mixer’s cost and its accumulated depreciation both come off the sheet.',
      tokens: [
        { t: 'Cash from the café', ic: 'cash', amt: 3, row: 'cash', dc: 'D', lines: [{ acct: 'cash', dr: 3 }], why: 'Cash up: debit.' },
        { t: 'The mixer’s wear, removed', ic: 'clock', amt: 4, row: 'ppeAD', dc: 'D', lines: [{ acct: 'ppeAD', dr: 4 }], why: 'Its accumulated depreciation goes with it: debit (a contra account shrinking).', hints: { ppeAD: 'Right line. A contra account normally holds credits; removing some of it is a debit.' } },
        { t: 'The mixer’s cost, removed', ic: 'register', amt: 6, sign: -1, row: 'ppeGross', dc: 'C', lines: [{ acct: 'ppeGross', cr: 6 }], why: 'The original cost leaves: credit PP&E at cost.' },
        { t: 'The profit on the sale', ic: 'star', amt: 1, row: 'gain', dc: 'C', lines: [{ acct: 'gain', cr: 1 }], why: 'A gain raises profit: credit. Debits 3 + 4 = credits 6 + 1.', hints: { rev: 'Revenue is for selling cakes. Selling equipment is a separate gain.' } },
      ] },
    { type: 'event', id: 'amort', date: '2026-12-31', mode: 'drcr', who: 'Sam', title: 'The patent ages', story: 'The rye bread patent cost $50K and lasts 10 years: $5K of amortization for 2026.',
      tokens: [
        { t: 'A year of the patent used up', ic: 'doc', amt: 5, row: 'amort', dc: 'D', lines: [{ acct: 'amort', dr: 5 }], why: 'Amortization: depreciation’s twin for intangible assets.', hints: { cogs: 'Sunny shows patent amortization on its own line (as in Chapter 2).' } },
        { t: 'The patent’s value, reduced', ic: 'clock', amt: 5, sign: -1, row: 'intang', dc: 'C', lines: [{ acct: 'intang', cr: 5 }], why: 'Intangibles down to 45.' },
      ] },
    { type: 'event', id: 'millShares', date: '2026-12-31', mode: 'drcr', who: 'Mill', title: 'The mill’s shares rise', story: 'Sunny’s shares in the flour mill are now worth $12K, up from $10K.',
      tokens: [
        { t: 'The shares are worth more', ic: 'cert', amt: 2, row: 'invest', dc: 'D', lines: [{ acct: 'invest', dr: 2 }], why: 'Shares like these are carried at today’s value.' },
        { t: 'The gain', ic: 'star', amt: 2, row: 'invgain', dc: 'C', lines: [{ acct: 'invgain', cr: 2 }], why: 'Since 2018, changes in the value of shares held go through net income. (The course’s rule for bonds is in Level 7.)', hints: { rev: 'Revenue is from selling cakes. This is a gain on an investment.' } },
      ], done: 'One exception to “historical cost”: shares Sunny holds are shown at today’s value.' },
    { type: 'fill', id: 'ppeRoll', title: 'Roll PP&E forward', story: 'Check your PP&E line.',
      html: `<div class="roll"><div><span>Opening net PP&amp;E</span><b>6</b></div><div><span>+ Capex (the oven)</span><b>50</b></div><div><span>− Depreciation (5 + 1)</span><b>6</b></div><div><span>− Book value of the mixer sold</span><b>2</b></div><div class="t"><span>= Closing net PP&amp;E</span><b class="q">?</b></div></div>`,
      fields: [{ label: 'Closing net PP&E', ans: 48 }], why: '6 + 50 − 6 − 2 = 48: gross 55 less accumulated depreciation 7.' },
    { type: 'quest', id: 'deal' },
    { type: 'real', id: 'r5' },
    { type: 'wrap', recall: ['What is net PP&E?', 'When does selling equipment create a gain?', 'When does goodwill appear, and what makes it shrink?'], slides: ['s8', 's9'] },
  ],
});

/* ======================================================================================= */
LEVELS.push({
  id: 'L6', n: 6, title: 'Who we owe', date: '2026-12-31', when: 'December 2026',
  blurb: 'Gift cards, unpaid wages, the loan and the shop lease.',
  outcomes: ['Tell accounts payable, accrued expenses and deferred revenue apart',
    'Split debt into what’s due within a year and the rest',
    'Explain how a lease’s asset and liability change each year'],
  words: ['accounts payable', 'accrued expense', 'deferred revenue', 'contract liability', 'current portion of long-term debt', 'commercial paper', 'lessee', 'lessor', 'operating lease', 'finance lease', 'present value', 'discount rate', 'deferred tax liability'],
  mode: 'drcr',
  brief: [
    { say: 'Liabilities are what the business owes to others: probable, measurable, and from something that has already happened.', do: { start: [['spot', '#right'], ['ring', '#colLE .sec[data-sec=cl]']] } },
    { say: 'Accounts payable, A/P, are unpaid bills from suppliers. You’ve posted plenty of those.', do: { start: [['card', 'liabs'], ['ring', '#row-ap']] } },
    { say: 'Accrued expenses are costs already incurred but not yet paid, like wages for work done in the last week of December.', do: { start: [['ring', '#row-accrued']] } },
    { say: 'Deferred revenue is cash received for something not yet delivered, like gift cards. It’s a liability until the cakes are handed over.' },
    { say: 'Today’s rules call it a contract liability. It turns into revenue as the cakes are delivered.' },
    { say: 'Debt is split by when it’s due. Short-term debt is due within a year, and so is the current portion of long-term debt.', do: { start: [['card', 'debt'], ['ring', '#row-ltd']] } },
    { say: 'So when part of a five-year loan falls due next year, that part moves into current liabilities. The rest stays long-term.' },
    { say: 'Paying interest is an expense. It doesn’t reduce the loan; only repaying the principal does.' },
    { say: 'Now leases. Since 2019, a lease longer than a year puts a right-of-use asset and a lease liability on the sheet.', do: { start: [['ring', '#row-leaseN']] } },
    { say: 'The liability is the present value of the payments: what they’re worth today, using an interest rate called the discount rate.', do: { start: [['card', 'pv']] } },
    { say: 'Sunny’s five payments of 18, at 6%, are worth 75.8 today. Each year the liability grows by interest, and shrinks by the payment.' },
    { say: 'U.S. rules have two kinds. A finance lease is treated like buying the asset with a loan: depreciation plus interest expense.', do: { start: [['card', 'leaseTypes'], ['noring']] } },
    { say: 'An operating lease shows one straight-line lease cost instead. Sunny’s shop is an operating lease: 18 a year, in SG&A.' },
    { say: 'Last, a deferred tax liability is tax owed in later years, because the tax rules let a business deduct some costs sooner. You’ll post Sunny’s in the final level.' },
    { say: 'Your turn. December is busy: gift cards, unpaid wages, and the year-end bills.', do: { start: [['unspot'], ['card', null], ['tab', 'journal']] } },
  ],
  flow: [
    { type: 'event', id: 'giftcards', date: '2026-12-20', mode: 'drcr', who: 'Counter', title: 'Gift card season', story: 'Customers buy $6K of Sunny gift cards as Christmas presents. Nobody has used one yet.', scene: 'gift',
      tokens: [
        { t: 'Cash for the gift cards', ic: 'cash', amt: 6, row: 'cash', dc: 'D', lines: [{ acct: 'cash', dr: 6 }], why: 'Cash up: debit.' },
        { t: 'Cakes Sunny now owes', ic: 'gift', amt: 6, row: 'defrev', dc: 'C', lines: [{ acct: 'defrev', cr: 6 }], why: 'Not earned yet: deferred revenue, a liability until the cards are used.', hints: { rev: 'Has Sunny baked anything for these customers yet? Then it hasn’t earned revenue.' } },
      ], done: 'When a card is used next year: debit deferred revenue, credit revenue.' },
    { type: 'event', id: 'accrue', date: '2026-12-31', mode: 'drcr', who: 'Sam', title: 'The last week’s wages', story: 'The cashiers worked the last week of December. Their $7K is paid on 2 January.',
      tokens: [
        { t: 'The cashiers’ December work', ic: 'people', amt: 7, row: 'sga', dc: 'D', lines: [{ acct: 'sga', dr: 7 }], why: 'The work happened in 2026, so the expense belongs in 2026 (matching).' },
        { t: 'Wages owed', ic: 'clock', amt: 7, row: 'accrued', dc: 'C', lines: [{ acct: 'accrued', cr: 7 }], why: 'Incurred, not yet paid: an accrued expense.', hints: { ap: 'Accounts payable is for suppliers’ invoices. Pay owed to staff is an accrued expense.' } },
      ] },
    { type: 'event', id: 'interest', date: '2026-12-31', mode: 'drcr', who: 'Bank', title: 'Interest on the loan', story: 'The bank charges 10% a year on the $80K loan: $8K, paid today.',
      tokens: [
        { t: 'A year of borrowing', ic: 'bank', amt: 8, row: 'intexp', dc: 'D', lines: [{ acct: 'intexp', dr: 8 }], why: 'Interest is an expense: debit.', hints: { ltd: 'Paying interest doesn’t reduce the loan. Only repaying the principal does.' } },
        { t: 'Paid from the bank', ic: 'cash', amt: 8, sign: -1, row: 'cash', dc: 'C', lines: [{ acct: 'cash', cr: 8 }], why: 'Cash down: credit. The loan stays at 80.' },
      ] },
    { type: 'event', id: 'intinc', date: '2026-12-31', mode: 'drcr', who: 'Bank', title: 'Interest on savings', story: 'Sunny’s savings account pays $2K of interest.',
      tokens: [
        { t: 'Interest arrives', ic: 'cash', amt: 2, row: 'cash', dc: 'D', lines: [{ acct: 'cash', dr: 2 }], why: 'Cash up: debit.' },
        { t: 'Interest earned', ic: 'star', amt: 2, row: 'intinc', dc: 'C', lines: [{ acct: 'intinc', cr: 2 }], why: 'Income, but not from selling cakes: interest income, below operating profit.', hints: { rev: 'Revenue is from selling cakes. This is interest income.' } },
      ] },
    { type: 'event', id: 'reclass', date: '2026-12-31', mode: 'drcr', who: 'Bank', title: 'Next year’s repayment', story: 'The bank’s schedule: $10K of the loan is due during 2027. Move that part to current liabilities.',
      tokens: [
        { t: 'Out of long-term debt', ic: 'bank', amt: 10, row: 'ltd', dc: 'D', lines: [{ acct: 'ltd', dr: 10 }], why: 'Long-term debt down: debit.' },
        { t: 'Due within 12 months', ic: 'clock', amt: 10, row: 'cpltd', dc: 'C', lines: [{ acct: 'cpltd', cr: 10 }], why: 'The current portion of long-term debt. Total debt is still 80; only its label moved.' },
      ], done: 'The course labels “a 5-year loan due this year” as long-term. Under U.S. rules, the part due within 12 months is current.' },
    { type: 'event', id: 'rent', date: '2026-12-31', mode: 'drcr', who: 'Landlord', title: 'Rent day', story: 'Sunny pays the shop landlord the year’s $18K.',
      tokens: [
        { t: 'Rent promise, partly paid off', ic: 'doc', amt: 18, row: 'leaseN', dc: 'D', lines: [{ acct: 'leaseN', dr: 18 }], why: 'A payment reduces the lease liability, like repaying a loan.', hints: { sga: 'The lease cost comes next. A payment first reduces what Sunny owes.' } },
        { t: 'Paid from the bank', ic: 'cash', amt: 18, sign: -1, row: 'cash', dc: 'C', lines: [{ acct: 'cash', cr: 18 }], why: 'Cash down: credit.' },
      ] },
    { type: 'event', id: 'leaseCost', date: '2026-12-31', mode: 'drcr', who: 'Landlord', title: 'The year’s lease cost', story: 'An operating lease costs the same 18 every year in SG&A. It’s made of two pieces: 4.5 of interest (6% × 75.8) that grows the liability, and 13.5 of the right-of-use asset used up.',
      tokens: [
        { t: 'Interest piece', s: '6% × 75.8', ic: 'clock', amt: 4.5, row: 'sga', dc: 'D', lines: [{ acct: 'sga', dr: 4.5 }], why: 'Part of the lease cost, in SG&A. (A finance lease would show it as interest expense.)', hints: { intexp: 'For an operating lease, both pieces show as one lease cost in SG&A.' } },
        { t: 'Liability grows by interest', ic: 'doc', amt: 4.5, row: 'leaseN', dc: 'C', lines: [{ acct: 'leaseN', cr: 4.5 }], why: 'Unpaid interest adds to what Sunny owes: credit.' },
        { t: 'A year of the shop used', ic: 'shop', amt: 13.5, row: 'sga', dc: 'D', lines: [{ acct: 'sga', dr: 13.5 }], why: 'The rest of the lease cost: 4.5 + 13.5 = 18.' },
        { t: 'Right-of-use asset used up', ic: 'shop', amt: 13.5, sign: -1, row: 'rou', dc: 'C', lines: [{ acct: 'rou', cr: 13.5 }], why: 'The asset shrinks to 62.3, the same as the liability.' },
      ] },
    { type: 'ff', id: 'leaseSplit', title: 'Split the lease liability', story: 'Of the 62.3 still owed, 14.3 of principal is paid off in 2027 (18 minus 3.7 of interest). That part moves to current.',
      lines: [{ acct: 'leaseN', dr: 14.3 }, { acct: 'leaseC', cr: 14.3 }], why: 'Same idea as the loan: what’s due within 12 months is current.' },
    { type: 'quest', id: 'leaseQ' },
    { type: 'real', id: 'r6' },
    { type: 'wrap', recall: ['Accounts payable, accrued expense, deferred revenue: one example of each.', 'Which part of a long-term loan is a current liability?', 'What two things does a lease put on the balance sheet, and how is the liability measured?'], slides: ['s10', 's11'] },
  ],
});

/* ======================================================================================= */
LEVELS.push({
  id: 'L7', n: 7, title: 'Who owns us', date: '2026-07-01', when: 'July to December 2026',
  blurb: 'A new investor, a manager paid in shares, a dividend and a buyback.',
  outcomes: ['Split money from new shares into par value and APIC',
    'Record stock pay, dividends and a buyback, and say which touch net income',
    'Explain preferred stock, treasury stock and other comprehensive income'],
  words: ['common stock', 'par value', 'APIC', 'preferred stock', 'treasury stock', 'share repurchase', 'stock-based compensation', 'OCI', 'AOCI', 'available for sale'],
  mode: 'drcr', split: true,
  brief: [
    { say: 'Equity is the owners’ claim. It comes from two places: money investors put in, and profit the business kept.', do: { start: [['card', 'equity'], ['spot', '#right'], ['ring', '.sec[data-sec=eq]']] } },
    { say: 'When a company sells common stock, an old convention splits the price in two.', do: { start: [['ring', '#row-cs, #row-apic']] } },
    { say: 'Par value is a tiny nominal amount per share. Everything above it goes to additional paid-in capital, or APIC.' },
    { say: 'Take the course’s Google example: a share sold for 85 dollars, with a par value of one cent. One cent goes to common stock, and 84.99 to APIC.', do: { start: [['card', 'par'], ['noring']] } },
    { say: 'Equity is recorded at what investors paid, and never marked up to today’s share price. So it says little about market value.' },
    { say: 'Preferred stock has special rights: dividends before common shareholders, and an earlier claim if the company fails. Startups often raise money this way.', do: { start: [['card', 'equity']] } },
    { say: 'When a company buys back its own shares, they become treasury stock: a contra account that reduces equity.', do: { start: [['card', 'treasury']] } },
    { say: 'Buybacks cut the number of shares, which lifts earnings per share. Over time, treasury stock can grow bigger than all the paid-in capital.' },
    { say: 'Stock-based compensation, shares given as pay, is an expense that lowers retained earnings and raises paid-in capital. No cash moves.' },
    { say: 'Dividends lower retained earnings and cash. They never touch net income.' },
    { say: 'Last, other comprehensive income. Some gains and losses skip net income, like translating a foreign subsidiary’s accounts.', do: { start: [['card', 'oci']] } },
    { say: 'They collect in equity as accumulated other comprehensive income, A-O-C-I, next to retained earnings.', spoken: 'They collect in equity as accumulated other comprehensive income, A O C I, next to retained earnings.' },
    { say: 'Your turn. It’s July, and an investor wants in.', do: { start: [['unspot'], ['noring'], ['card', null], ['tab', 'journal']] } },
  ],
  flow: [
    { type: 'reveal', id: 'splitPaid', title: 'Paid-in capital, split', story: 'Sunny’s 20,000 shares have a par value of $1 each. So the owners’ 50 splits into common stock of 20 (20,000 × $1) and APIC of 30.' },
    { type: 'event', id: 'investor', date: '2026-07-01', mode: 'drcr', who: 'Investor', title: 'A new investor', story: 'An investor buys 4,000 new Sunny shares at $10 each: $40K in cash. Par value is $1 a share.', scene: 'investor',
      tokens: [
        { t: 'The investor’s cash', ic: 'cash', amt: 40, row: 'cash', dc: 'D', lines: [{ acct: 'cash', dr: 40 }], why: 'Cash up: debit.' },
        { t: 'Par value', s: '4,000 × $1', ic: 'cert', amt: 4, row: 'cs', dc: 'C', lines: [{ acct: 'cs', cr: 4 }], why: 'Par value to common stock: credit.', hints: { apic: 'APIC is the part above par. Par goes to common stock.' } },
        { t: 'The rest of the price', s: '4,000 × $9', ic: 'cert', amt: 36, row: 'apic', dc: 'C', lines: [{ acct: 'apic', cr: 36 }], why: 'Everything above par: additional paid-in capital.', hints: { re: 'Selling shares isn’t profit, so it never touches retained earnings.', rev: 'Selling shares isn’t revenue: no cakes were sold.' } },
      ], done: 'No profit was made, so the income statement didn’t move.' },
    { type: 'event', id: 'sbc', date: '2026-12-31', mode: 'drcr', who: 'Sam', title: 'The manager’s shares', story: 'The shop manager earns $5K of Sunny shares as part of her pay this year. No cash changes hands.',
      tokens: [
        { t: 'Pay in shares', ic: 'people', amt: 5, row: 'sga', dc: 'D', lines: [{ acct: 'sga', dr: 5 }], why: 'Still an expense: she runs the shop, so SG&A.' },
        { t: 'Shares given', ic: 'cert', amt: 5, row: 'apic', dc: 'C', lines: [{ acct: 'apic', cr: 5 }], why: 'Paid-in capital goes up, as if she paid for the shares with her work.', hints: { cash: 'No cash moves at all here.' } },
      ] },
    { type: 'event', id: 'dividend', date: '2026-12-31', mode: 'drcr', who: 'Sam', title: 'Dividend day', story: 'Sunny pays its owners a dividend of $31.5K. That’s 30% of the year’s final profit of 105, after the tax you’ll post in Level 8.',
      tokens: [
        { t: 'Profit paid out', ic: 'jar', amt: 31.5, row: 're', dc: 'D', lines: [{ acct: 're', dr: 31.5 }], why: 'Dividends come straight out of retained earnings.', hints: { sga: 'A dividend isn’t an expense. It skips the income statement.', cogs: 'A dividend isn’t an expense. It skips the income statement.' } },
        { t: 'Paid from the bank', ic: 'cash', amt: 31.5, sign: -1, row: 'cash', dc: 'C', lines: [{ acct: 'cash', cr: 31.5 }], why: 'Cash down: credit.' },
      ], done: 'Net income didn’t change. Retained earnings did.' },
    { type: 'event', id: 'buyback', date: '2026-12-31', mode: 'drcr', who: 'Partner', title: 'A partner sells back', story: 'An early partner retires and sells Sunny 1,000 of its own shares at $12 each: $12K.',
      tokens: [
        { t: 'Shares bought back', s: '1,000 × $12', ic: 'cert', amt: 12, row: 'treasury', dc: 'D', lines: [{ acct: 'treasury', dr: 12 }], why: 'Treasury stock: a contra account that reduces equity. It holds a debit balance.', hints: { invest: 'Sunny can’t own itself as an investment. Its own shares bought back reduce equity.', cs: 'Common stock keeps its original amount. Bought-back shares sit in their own line.' } },
        { t: 'Paid from the bank', ic: 'cash', amt: 12, sign: -1, row: 'cash', dc: 'C', lines: [{ acct: 'cash', cr: 12 }], why: 'Cash down: credit. Shares outstanding: 24,000 − 1,000 = 23,000.' },
      ] },
    { type: 'quest', id: 'pref' },
    { type: 'quest', id: 'bond' },
    { type: 'real', id: 'r7' },
    { type: 'wrap', recall: ['A share sells for $10 with a $1 par value. Where does each part go?', 'Which of these change net income: stock pay, a dividend, a buyback?', 'What is AOCI?'], slides: ['s12', 's13'] },
  ],
});

/* ======================================================================================= */
LEVELS.push({
  id: 'L8', n: 8, title: 'Close the year', date: '2026-12-31', when: '31 December 2026',
  blurb: 'The tax bill, the closing entry, the auditor and the bank.',
  outcomes: ['Record income tax, including the part owed in later years',
    'Close the year: move net income into retained earnings, and check the sheet',
    'Read a balance sheet like a lender: working capital, current ratio, debt to equity'],
  words: ['deferred tax liability', 'closing entry', 'working capital', 'current ratio', 'debt to equity', 'market capitalization'],
  mode: 'drcr',
  brief: [
    { say: 'It’s 31 December. Two jobs left: the tax bill, and closing the books.' },
    { say: 'Sunny’s tax expense for the year is 35, worked out on the profit in its books.', do: { start: [['tab', 'is'], ['spot', '#dock'], ['ring', '#dock']] } },
    { say: 'But the tax rules let Sunny deduct the new oven faster, so it pays only 31 now. The other 4 is a deferred tax liability: tax owed in later years.', do: { start: [['card', 'dtl'], ['unspot'], ['noring']] } },
    { say: 'Then the closing entry: the year’s net income moves into retained earnings, and the income statement resets to zero.', do: { start: [['card', 'reRoll'], ['spot', '#right'], ['ring', '#row-re']] } },
    { say: 'Retained earnings should roll forward exactly: the opening balance, plus net income, minus dividends.' },
    { say: 'Then you’ll meet the bank. Lenders read the balance sheet for three things.', do: { start: [['card', 'ratios'], ['noring']] } },
    { say: 'Working capital: current assets minus current liabilities. Can the business pay what falls due this year?', do: { start: [['ring', '.sec[data-sec=ca], .sec[data-sec=cl]']] } },
    { say: 'The current ratio is the same idea as a ratio: current assets divided by current liabilities. Above 1 means the assets turning into cash within a year cover the bills due within that year.' },
    { say: 'Debt to equity compares borrowing with the owners’ money. The higher it is, the riskier the business if profits fall.', do: { start: [['ring', '#row-ltd, .sec[data-sec=eq]']] } },
    { say: 'These ratios aren’t in the course chapter, but every lender and investor uses them.' },
    { say: 'Your turn. Finish the year.', do: { start: [['unspot'], ['noring'], ['card', null], ['tab', 'is']] } },
  ],
  flow: [
    { type: 'event', id: 'tax', date: '2026-12-31', mode: 'drcr', who: 'Sam', title: 'The tax bill', story: 'Tax expense for 2026 is $35K (25% of pretax profit of 140). Sunny pays $31K now; the other $4K is owed in later years.',
      tokens: [
        { t: 'The year’s tax expense', ic: 'bank', amt: 35, row: 'tax', dc: 'D', lines: [{ acct: 'tax', dr: 35 }], why: 'Tax is an expense on the book profit: debit.' },
        { t: 'Paid now', ic: 'cash', amt: 31, sign: -1, row: 'cash', dc: 'C', lines: [{ acct: 'cash', cr: 31 }], why: 'Cash down: credit.' },
        { t: 'Owed in later years', ic: 'clock', amt: 4, row: 'dtl', dc: 'C', lines: [{ acct: 'dtl', cr: 4 }], why: 'A deferred tax liability: non-current. Debits 35 = credits 31 + 4.', hints: { accrued: 'This isn’t due within the year. It’s owed in later years.' } },
      ], done: 'Net income for 2026: 105. The same number as your Chapter 2 income statement.' },
    { type: 'close', id: 'closeBooks', title: 'Close the books', story: 'Press the button to close 2026: every income statement line moves into retained earnings.' },
    { type: 'fill', id: 'reRoll', title: 'Roll retained earnings forward', story: 'Check that retained earnings ties out.',
      html: `<div class="roll"><div><span>Opening retained earnings (31 Dec 2025)</span><b>27</b></div><div><span>+ Net income 2026</span><b>105</b></div><div><span>− Dividends</span><b>31.5</b></div><div class="t"><span>= Closing retained earnings</span><b class="q">?</b></div></div>`,
      fields: [{ label: 'Closing retained earnings', ans: 100.5 }], why: '27 + 105 − 31.5 = 100.5, exactly the line on the sheet.' },
    { type: 'audit', id: 'audit' },
    { type: 'bank', id: 'bank' },
    { type: 'summary', id: 'yearEnd' },
    { type: 'real', id: 'r8' },
    { type: 'wrap', recall: ['Why can tax expense differ from tax paid?', 'What does the closing entry do?', 'Sunny’s current ratio is about 3.6. What does that tell a lender?'], slides: ['s14', 's15', 's16'] },
  ],
});
