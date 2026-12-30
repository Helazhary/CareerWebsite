/* Levels 1–4. Sunny Bakery is made up; $ thousands. A token is one side of a transaction: drop it on its row
   (and, in debit/credit mode, on the Dr or Cr half). Briefing steps are narrated; {mark} fires that step's cues on the word. */
var LEVELS = window.LEVELS = [];
var C = window.CARDS = window.CARDS || {};

/* ---------- concept cards shown during briefings (left panel) ---------- */
C.bsDef = `<div class="cc"><p class="k">THE BALANCE SHEET</p><p class="big">What a business <b>owns</b>, what it <b>owes</b>, and what belongs to its <b>owners</b>, on one date.</p></div>`;
C.photo = `<div class="cc two"><div><p class="k">BALANCE SHEET</p><p class="mid">A photo of one day</p><p class="s">“as of 31 December 2025”</p></div><div><p class="k">INCOME STATEMENT</p><p class="mid">A video of a period</p><p class="s">“for the year 2026”</p></div></div>`;
C.eqn = `<div class="cc"><p class="k">THE ACCOUNTING EQUATION</p><p class="eqn"><span class="a">Assets</span> = <span class="l">Liabilities</span> + <span class="e">Equity</span></p><p class="s">What it owns = what it owes + what the owners have in it</p></div>`;
C.found = `<div class="cc"><p class="k">OPENING A BAKERY</p><p class="eqn sm"><span class="a">Cash 50</span> = <span class="l">Loan 20</span> + <span class="e">Owner 30</span></p><p class="s">The cash is the resource. The loan and the owner’s money are how it was funded.</p></div>`;
C.assetTest = `<div class="cc"><p class="k">IT’S AN ASSET ONLY IF THE BUSINESS…</p><ol class="chk"><li><b>owns or controls it</b>, not the owner personally</li><li><b>it has value</b> for the future</li><li><b>it was bought at a cost you can measure</b></li></ol><p class="s">A liability must be <b>probable</b> and <b>measurable</b>, from something that already happened.</p></div>`;
C.current = `<div class="cc"><p class="k">SORTED BY TIME</p><div class="tl2"><div><b>Current</b><span>becomes cash, or is due, within 12 months</span></div><div><b>Non-current</b><span>everything longer</span></div></div><p class="s">Assets run from most <b>liquid</b> (closest to cash) to least: cash first, equipment last.</p></div>`;
C.histCost = `<div class="cc"><p class="k">HISTORICAL COST</p><p class="big">Assets stay at <b>what was paid</b>, not what they’d sell for today.</p><p class="s">So equity on the sheet, the <b>book value</b>, is not the price a buyer would pay for the business.</p></div>`;
C.srcUse = `<div class="cc two"><div><p class="k">SOURCE OF FUNDS</p><p class="mid">Where the money came from</p><p class="s">a loan, the owners, a sale, a supplier’s credit</p></div><div><p class="k">USE OF FUNDS</p><p class="mid">What it was used for</p><p class="s">cash in the bank, an oven, flour, paying a bill</p></div></div>`;
C.drcr = `<div class="cc"><p class="k">DEBITS AND CREDITS</p><table class="dc"><tr><th></th><th>Debit (Dr) · left</th><th>Credit (Cr) · right</th></tr><tr><td>Assets</td><td class="up">increase</td><td class="dn">decrease</td></tr><tr><td>Liabilities, equity</td><td class="dn">decrease</td><td class="up">increase</td></tr></table><p class="s">Every entry: total debits = total credits. That’s why the sheet balances.</p></div>`;
C.tacct = `<div class="cc"><p class="k">A T-ACCOUNT: CASH</p><div class="tacc"><div class="th">Cash</div><div class="tl"><span class="h">Debit (in)</span><span>Opening 133</span><span>Café pays 10</span></div><div class="tr"><span class="h">Credit (out)</span><span>Oven 50</span><span>Wages 5</span></div></div><p class="s">Debits on the left, credits on the right. The balance is the difference.</p></div>`;
C.journal = `<div class="cc"><p class="k">A JOURNAL ENTRY</p><div class="je"><p class="d">31 Dec 2025 · Borrow from the bank</p><p>Dr Cash <b>80</b></p><p class="ind">Cr Long-term debt <b>80</b></p></div><p class="s">Debits first, credits indented. Date and a short description on top.</p></div>`;
C.three = `<div class="cc"><p class="k">THREE MOVES YOU’LL SEE ALL THE TIME</p><ul class="mv"><li><b>Asset swap</b> · buy an oven with cash: one asset up, another down</li><li><b>Both sides up</b> · borrow: cash up, debt up</li><li><b>Both sides down</b> · pay a bill: cash down, payables down</li></ul></div>`;
C.lease = `<div class="cc two"><div><p class="k">RIGHT-OF-USE ASSET</p><p class="mid">The right to use the shop for 5 years</p></div><div><p class="k">LEASE LIABILITY</p><p class="mid">The rent Sunny has promised to pay</p></div></div>`;
C.link = `<div class="cc"><p class="k">THE LINK BETWEEN THE STATEMENTS</p><p class="big">Revenue − expenses = <b>net income</b> → into <b>retained earnings</b></p><p class="s">Revenue raises equity, so it’s a <b>credit</b>. Expenses lower it, so they’re <b>debits</b>.</p></div>`;
C.reRoll = `<div class="cc"><p class="k">RETAINED EARNINGS ROLL-FORWARD</p><p class="eqn sm">Opening RE + net income − dividends = closing RE</p><p class="s">Dividends and new shares skip the income statement.</p></div>`;
C.cashEq = `<div class="cc"><p class="k">CASH AND NEAR-CASH</p><ul class="mv"><li><b>Cash equivalents</b> · very safe investments maturing within 90 days, like U.S. Treasury bills (T-bills)</li><li><b>Marketable securities</b> · stocks and bonds the company could sell quickly</li></ul></div>`;
C.arPre = `<div class="cc two"><div><p class="k">ACCOUNTS RECEIVABLE</p><p class="mid">Delivered first, paid later</p><p class="s">Already revenue. The cash is still owed.</p></div><div><p class="k">PREPAID EXPENSE</p><p class="mid">Paid first, used later</p><p class="s">An asset until it’s used up, then an expense.</p></div></div>`;
C.prepaid = `<div class="cc"><p class="k">PREPAY A YEAR OF INSURANCE: 12</p><div class="bar2"><div class="u" style="width:50%">6 used → expense</div><div class="r" style="width:50%">6 left → prepaid asset</div></div><p class="s">After 6 months, half is still an asset.</p></div>`;
C.invKinds = `<div class="cc"><p class="k">INVENTORY</p><p class="mid">Goods waiting to be sold</p><ul class="mv"><li><b>A shop</b> · products bought to resell</li><li><b>A maker</b> · raw materials → work in process (half-made) → finished goods</li></ul></div>`;
C.invRoll = `<div class="cc"><p class="k">INVENTORY ROLL-FORWARD</p><p class="eqn sm">Opening + purchases − COGS = closing</p><p class="s">Course example: 500 + 300 − 200 = 600</p></div>`;
C.fifo = `<div class="cc"><p class="k">WHICH COST GOES TO COGS?</p><ul class="mv"><li><b>FIFO</b> · first in, first out: oldest costs sold first</li><li><b>LIFO</b> · last in, first out: newest costs sold first</li><li><b>Average cost</b> · every unit at the average</li></ul><p class="s">Rising prices: LIFO → higher COGS, lower profit, lower tax. IFRS bans LIFO.</p></div>`;
C.writedown = `<div class="cc"><p class="k">NEVER UP, SOMETIMES DOWN</p><p class="big">Inventory is never marked <b>up</b> to market value. If it spoils or its value drops, it’s <b>written down</b> and the loss hits the income statement at once.</p></div>`;

/* ======================================================================================= */
LEVELS.push({
  id: 'L1', n: 1, title: 'Stocktake', date: '2025-12-31', when: '31 December 2025',
  blurb: 'Count everything in the bakery and build its first balance sheet.',
  outcomes: ['Say what a balance sheet shows, and how it differs from an income statement',
    'Use Assets = Liabilities + Equity to check any balance sheet',
    'Tell assets, liabilities and equity apart, and current from non-current',
    'Explain why book value isn’t what a business is worth'],
  words: ['balance sheet', 'asset', 'liability', 'equity', 'current', 'non-current', 'liquidity', 'historical cost', 'book value'],
  mode: 'simple', empty: true,
  brief: [
    { say: 'Welcome to Sunny Bakery. You’re the new bookkeeper, and your first job is the {bs}balance sheet.', do: { start: [['card', 'bsDef'], ['spot', '#right']] } },
    { say: 'A balance sheet shows what a business owns and how it paid for it, on {date}one particular date.', do: { date: [['ring', '#asof']] } },
    { say: 'That makes it a photo of a single day. The income statement from Chapter 2 is a video of a whole year.', do: { start: [['card', 'photo'], ['noring']] } },
    { say: 'On the left are the {a}assets: the resources the business owns, like cash, flour and ovens.', do: { a: [['ring', '#colA']] } },
    { say: 'On the right is how those assets were paid for. {l}Liabilities are what the business owes to others, like a bank loan.', do: { l: [['ring', '.sec[data-sec=cl], .sec[data-sec=ncl]']] } },
    { say: '{e}Equity is the owners’ share: the money they put in, plus the profit the business has kept over the years.', do: { e: [['ring', '.sec[data-sec=eq]']] } },
    { say: 'The two sides always match. Assets equal liabilities plus equity. That’s the {q}accounting equation.', do: { start: [['card', 'eqn']], q: [['ring', '#scaleBox']] } },
    { say: 'The simplest case: you open a bakery with {o}30 thousand dollars of your own money, and {b}20 thousand from a bank.', do: { start: [['card', 'found'], ['noring'], ['demo', {}]], o: [['demo', { cash: 30, cs: 30 }], ['ring', '#row-paidin']], b: [['demo', { cash: 50, cs: 30, ltd: 20 }], ['ring', '#row-ltd']] } },
    { say: 'The bakery now holds {c}50 in cash, funded by 20 of debt and 30 of equity. Fifty equals twenty plus thirty.', do: { c: [['ring', '#row-cash']], end: [['ring', '#scaleBox']] } },
    { say: 'Something is an asset only if the business {t}owns it, it has value, and it was bought at a cost you can measure.', do: { start: [['card', 'assetTest'], ['noring'], ['demo', null]] } },
    { say: 'So the flour in the pantry is an asset. Sunny’s great reputation isn’t: it was built, not bought, so it has no measurable cost.' },
    { say: 'A liability must be probable and measurable. Money owed to a supplier counts. A rumour that staff might strike doesn’t.' },
    { say: 'Each side is sorted by time. {c}Current means it turns into cash, or must be paid, within 12 months.', do: { start: [['card', 'current']], c: [['ring', '.sec[data-sec=ca], .sec[data-sec=cl]']] } },
    { say: 'Everything else is {n}non-current: an oven used for ten years, or a loan due in five.', do: { n: [['ring', '.sec[data-sec=nca], .sec[data-sec=ncl]']] } },
    { say: 'Assets are listed by liquidity, meaning how quickly they become cash: {c}cash first, {p}equipment last.', do: { c: [['ring', '#row-cash']], p: [['ring', '#row-ppe']] } },
    { say: 'Last idea: the sheet records things at historical cost, what was paid for them, not what they’d sell for today.', do: { start: [['card', 'histCost'], ['noring']] } },
    { say: 'So the equity figure, called book value, is not what the business is worth. Buyers usually pay more.' },
    { say: 'Your turn. It’s the evening of 31 December 2025. Count everything in the bakery, and put each item where it belongs.', do: { start: [['unspot'], ['card', null]] } },
  ],
  flow: [
    { type: 'event', id: 'own', who: 'Sam', title: 'What Sunny owns', story: 'Sam, the owner, walks you through the bakery. Put each thing Sunny owns on the asset side. Two of these don’t belong on the balance sheet at all: drop those in the bin.',
      tokens: [
        { t: 'Cash in the bank and the till', ic: 'cash', amt: 133, row: 'cash', lines: [{ acct: 'cash', dr: 133 }], why: 'Cash is the most liquid asset, so it’s always first.' },
        { t: 'Cafés’ unpaid invoices', s: 'due in January', ic: 'iou', amt: 10, row: 'ar', lines: [{ acct: 'ar', dr: 10 }], why: 'Cakes already delivered, cash still to come: accounts receivable, a current asset.', hints: { cash: 'The cafés haven’t paid yet, so it isn’t cash. It’s money owed to Sunny.' } },
        { t: 'Flour, sugar and butter', s: 'in the pantry', ic: 'sack', amt: 15, row: 'inv', lines: [{ acct: 'inv', dr: 15 }], why: 'Ingredients waiting to become cakes: inventory, a current asset.' },
        { t: 'Shares in the flour mill', s: 'a long-term stake', ic: 'cert', amt: 10, row: 'invest', lines: [{ acct: 'invest', dr: 10 }], why: 'Sunny plans to keep these for years, so they’re a non-current investment.', hints: { inv: 'Inventory is what Sunny bakes and sells. These are shares in another company.' } },
        { t: 'Cash register and old mixer', s: 'cost 11, worn down by 5', ic: 'register', amt: 6, row: 'ppe', lines: [{ acct: 'ppeGross', dr: 11 }, { acct: 'ppeAD', cr: 5 }], why: 'Equipment used for years: property, plant and equipment (PP&E), at cost minus wear so far.', hints: { inv: 'Inventory is for things Sunny will sell. Will Sunny sell its cash register?' } },
        { t: 'Sunny’s great reputation', s: 'locals love it', ic: 'star', amt: 0, row: 'bin', lines: [], why: 'Built over the years, not bought: no measurable cost, so it’s not on the sheet.', hints: { any: 'It’s valuable, but was it bought at a cost you can measure?' } },
        { t: 'Sam’s own car', s: 'parked outside', ic: 'car', amt: 0, row: 'bin', lines: [], why: 'It belongs to Sam, not to the business. The business is a separate entity (Chapter 1).', hints: { any: 'Who owns the car: the bakery, or Sam personally?' } },
      ] },
    { type: 'event', id: 'owe', who: 'Sam', title: 'What Sunny owes', story: 'Now the papers in the office. Put what Sunny owes on the liabilities side. One of these isn’t a liability.',
      tokens: [
        { t: 'Unpaid flour bills', s: 'due in 30 days', ic: 'invoice', amt: 12, row: 'ap', lines: [{ acct: 'ap', cr: 12 }], why: 'Bills from a supplier: accounts payable, due within the year, so current.' },
        { t: 'December wages not yet paid', s: 'paid on 2 January', ic: 'people', amt: 5, row: 'accrued', lines: [{ acct: 'accrued', cr: 5 }], why: 'Work already done, pay still owed: an accrued expense.', hints: { ap: 'Accounts payable is for suppliers’ bills. This is pay owed to staff.' } },
        { t: 'Bank loan', s: 'first repayment in 2027', ic: 'bank', amt: 80, row: 'ltd', lines: [{ acct: 'ltd', cr: 80 }], why: 'Nothing is due within 12 months, so all of it is a non-current liability.', hints: { cpltd: 'Is any of it due within the next 12 months?' } },
        { t: 'Rumour the bakers may strike', ic: 'chat', amt: 0, row: 'bin', lines: [], why: 'Not probable and not measurable: no liability.', hints: { any: 'Is it probable? Can you put a number on it?' } },
      ] },
    { type: 'event', id: 'owners', who: 'Sam', title: 'What belongs to the owners', story: 'Last, the owners’ share. Watch the scale: it should level out when you’re done.',
      tokens: [
        { t: 'Money the owners paid for their shares', ic: 'cert', amt: 50, row: 'paidin', lines: [{ acct: 'cs', cr: 20 }, { acct: 'apic', cr: 30 }], why: 'Money put in by the owners: paid-in capital, part of equity.' },
        { t: 'Profit kept from past years', ic: 'jar', amt: 27, row: 're', lines: [{ acct: 're', cr: 27 }], why: 'Profit earned and kept in the business since it opened: retained earnings.' },
        { t: 'Sales Sam expects next year', s: 'about 500', ic: 'chart', amt: 0, row: 'bin', lines: [], why: 'It hasn’t happened yet. The sheet only records what already has.', hints: { any: 'Has this happened yet?' } },
      ],
      done: 'Balanced: assets of 174 = liabilities of 97 + equity of 77.' },
    { type: 'choice', id: 'worth', who: 'Sam', title: 'What’s Sunny worth?', story: 'A rival bakery offers Sam $300K for the whole business. “But your sheet says equity is only 77,” Sam says. “Who’s right?”',
      options: [
        { t: 'The rival is overpaying: Sunny is worth 77', fb: 'Not quite. 77 is the book value, built from historical costs. It leaves out what was never bought, like the reputation and future profits.' },
        { t: 'Both: 77 is book value at historical cost; a buyer also pays for the reputation and future profits', ok: true, fb: 'Right. The sheet records what things cost, not what they’re worth. Market value is usually higher than book value.' },
        { t: 'The balance sheet must be wrong', fb: 'The sheet is right; it just answers a different question. It shows historical cost, not market value.' },
      ] },
    { type: 'real', id: 'r1' },
    { type: 'wrap', recall: ['What does a balance sheet show, and on what date?', 'Write the accounting equation.', 'What makes an asset or a liability current?'], slides: ['s1', 's2'] },
  ],
});

/* ======================================================================================= */
LEVELS.push({
  id: 'L2', n: 2, title: 'The new shop', date: '2026-01-02', when: 'January 2026',
  blurb: 'Every deal has two sides. Post Sam’s big January moves, then switch to debits and credits.',
  outcomes: ['Explain why every transaction has two sides: a source and a use of funds',
    'Post a transaction as debits and credits, and read a journal entry',
    'Track an account in a T-account'],
  words: ['double-entry accounting', 'debit', 'credit', 'T-account', 'journal entry', 'right-of-use asset', 'lease liability'],
  mode: 'simple',
  brief: [
    { say: 'It’s January, and Sam has big plans: a new oven, a secret recipe, and a bigger shop.' },
    { say: 'Every transaction like these has two sides: where the money came from, and what it was used for.', do: { start: [['card', 'srcUse']] } },
    { say: 'Accountants call them the {s}source of funds and the {u}use of funds.' },
    { say: 'Take the bank loan Sunny took in December. {l}The loan is the source, and {c}the cash it brought in is the use.', do: { l: [['spot', '#right'], ['ring', '#row-ltd']], c: [['ring', '#row-cash']] } },
    { say: 'Because both sides are always recorded, the sheet always balances. This is double-entry accounting.', do: { start: [['ring', '#scaleBox']] } },
    { say: 'Each side gets a label. A {d}debit is an entry on the left, and a {c}credit is an entry on the right.', do: { start: [['card', 'drcr'], ['noring']] } },
    { say: 'The rule to remember: debits increase assets, and decrease liabilities and equity.' },
    { say: 'Credits do the opposite. They increase liabilities and equity, and decrease assets.' },
    { say: 'In every entry, total debits equal total credits. That’s the balance sheet balancing, one deal at a time.' },
    { say: 'A T-account shows one account as a letter T: debits on the left side, credits on the right.', do: { start: [['card', 'tacct']] } },
    { say: 'A {j}journal entry lists the debits first, then the credits indented below, under a date and a short description.', do: { start: [['card', 'journal']], j: [['tab', 'journal'], ['ring', '#dock']] } },
    { say: 'Three moves come up again and again. An asset swap: buying an oven with cash. One asset goes up, another goes down.', do: { start: [['card', 'three'], ['noring']] } },
    { say: 'Both sides up: borrowing raises cash and debt together. Both sides down: paying a bill lowers cash and what you owe.' },
    { say: 'One of Sam’s plans is new to you. A five-year lease on a shop goes on the balance sheet too.', do: { start: [['card', 'lease']] } },
    { say: 'Sunny gets a right-of-use asset, its right to use the shop, and a lease liability, the rent it has promised to pay.' },
    { say: 'First, post the moves the simple way. Then you’ll switch to debits and credits, like a real accountant.', do: { start: [['unspot'], ['card', null], ['tab', 'journal']] } },
  ],
  flow: [
    { type: 'event', id: 'oven', date: '2026-01-02', who: 'Sam', title: 'A new oven', story: 'Sam buys a new oven for $50K, paid from the bakery’s bank account. It should last 10 years.', scene: 'oven',
      tokens: [
        { t: 'The new oven', s: 'cost 50, lasts 10 years', ic: 'oven', amt: 50, row: 'ppe', lines: [{ acct: 'ppeGross', dr: 50 }], why: 'Equipment Sunny will use for years: PP&E, a non-current asset.', hints: { inv: 'Inventory is for things Sunny will sell. Will Sunny sell its oven?' } },
        { t: 'Paid from the bank', ic: 'cash', amt: 50, sign: -1, row: 'cash', lines: [{ acct: 'cash', cr: 50 }], why: 'Cash goes down by the same 50. One asset swapped for another.' },
      ], done: 'An asset swap: total assets didn’t change, so liabilities and equity didn’t move.' },
    { type: 'event', id: 'patent', date: '2026-01-02', who: 'Sam', title: 'A secret recipe', story: 'A rival bakery sells Sam the patent on its famous rye bread for $50K cash. The patent runs for 10 more years.', scene: 'patent',
      tokens: [
        { t: 'The rye bread patent', s: 'bought for 50', ic: 'doc', amt: 50, row: 'intang', lines: [{ acct: 'intang', dr: 50 }], why: 'A right you can’t touch, bought at a measurable cost: an intangible asset.', hints: { ppe: 'PP&E is physical: land, buildings, machines. Can you touch a patent?' } },
        { t: 'Paid from the bank', ic: 'cash', amt: 50, sign: -1, row: 'cash', lines: [{ acct: 'cash', cr: 50 }], why: 'Another asset swap: cash down, intangibles up.' },
      ] },
    { type: 'event', id: 'leaseSign', date: '2026-01-02', who: 'Sam', title: 'The new shop', story: 'Sam signs a 5-year lease on a bigger shop: $18K rent each year, paid every 31 December. Valued today at 6% a year, those 5 payments are worth $75.8K.', scene: 'shop',
      tokens: [
        { t: 'The right to use the shop', s: 'for 5 years', ic: 'shop', amt: 75.8, row: 'rou', lines: [{ acct: 'rou', dr: 75.8 }], why: 'A right Sunny controls for 5 years: a right-of-use asset.' },
        { t: 'The promise to pay rent', s: '5 × 18, worth 75.8 today', ic: 'doc', amt: 75.8, row: 'leaseN', lines: [{ acct: 'leaseN', cr: 75.8 }], why: 'An obligation to pay for years: a lease liability. You’ll split off the part due within a year in Level 6.', hints: { ltd: 'Close: it is like a debt. But it has its own line: lease liability.' } },
      ], done: 'Both sides up by 75.8. Why 75.8 and not 90 (5 × 18)? Money paid later is worth less today. Level 6 shows the maths.' },
    { type: 'switch', title: 'Now do it like an accountant', html: `<p>From here on, every row has two halves. Drop on the <b>left half to debit</b> it, the <b>right half to credit</b> it.</p>${C.drcr}` },
    { type: 'event', id: 'payWages', date: '2026-01-02', mode: 'drcr', who: 'Maya', title: 'Pay last month’s wages', story: 'Maya, the head baker, reminds you: December’s wages of $5K are still owed. You pay them today.',
      tokens: [
        { t: 'Wages owed are settled', ic: 'people', amt: 5, row: 'accrued', dc: 'D', lines: [{ acct: 'accrued', dr: 5 }], why: 'A liability goes down: that’s a debit.' },
        { t: 'Paid from the bank', ic: 'cash', amt: 5, sign: -1, row: 'cash', dc: 'C', lines: [{ acct: 'cash', cr: 5 }], why: 'An asset goes down: that’s a credit.' },
      ], done: 'Both sides down. Debits 5 = credits 5.' },
    { type: 'event', id: 'payFlour', date: '2026-01-05', mode: 'drcr', who: 'Mill', title: 'Pay December’s flour bill', story: 'The flour mill’s $12K invoice from December is due. You pay it.',
      tokens: [
        { t: 'The flour bill is paid off', ic: 'invoice', amt: 12, row: 'ap', dc: 'D', lines: [{ acct: 'ap', dr: 12 }], why: 'Less owed to suppliers: debit accounts payable.' },
        { t: 'Paid from the bank', ic: 'cash', amt: 12, sign: -1, row: 'cash', dc: 'C', lines: [{ acct: 'cash', cr: 12 }], why: 'Cash down: credit cash.' },
      ] },
    { type: 'event', id: 'cafePays', date: '2026-01-09', mode: 'drcr', who: 'Café', title: 'A café pays up', story: 'The cafés pay their December invoices: $10K arrives in the bank.',
      tokens: [
        { t: 'Cash arrives', ic: 'cash', amt: 10, row: 'cash', dc: 'D', lines: [{ acct: 'cash', dr: 10 }], why: 'Cash up: debit cash.' },
        { t: 'The cafés’ invoices are settled', ic: 'iou', amt: 10, sign: -1, row: 'ar', dc: 'C', lines: [{ acct: 'ar', cr: 10 }], why: 'Less owed to Sunny: credit accounts receivable. No new revenue: the sale was counted in December.', hints: { rev: 'The cakes were sold and counted as revenue in December. This is just the cash arriving.' } },
      ], done: 'Another asset swap, this time between receivables and cash.' },
    { type: 'fill', id: 'tcash', title: 'Balance the cash T-account', story: 'Here is Sunny’s cash account for January so far. What’s the balance?',
      html: `<div class="tacc big"><div class="th">Cash</div><div class="tl"><span class="h">Debit (in)</span><span>Opening 133</span><span>Café invoices 10</span><span class="sum">143</span></div><div class="tr"><span class="h">Credit (out)</span><span>Oven 50</span><span>Patent 50</span><span>Wages 5</span><span>Flour bill 12</span><span class="sum">117</span></div></div>`,
      fields: [{ label: 'Balance = 143 − 117', ans: 26 }], why: 'Debits 143 minus credits 117 leaves a debit balance of 26: the cash row on your sheet.' },
    { type: 'real', id: 'r2' },
    { type: 'wrap', recall: ['What are the two sides of every transaction?', 'Does a debit increase or decrease an asset? A liability?', 'What does a lease put on the balance sheet?'], slides: ['s3', 's4'] },
  ],
});

/* ======================================================================================= */
LEVELS.push({
  id: 'L3', n: 3, title: 'Open for business', date: '2026-04-15', when: 'Spring to autumn 2026',
  blurb: 'Sell cakes, pay the staff, and watch profit flow into retained earnings.',
  outcomes: ['Show how revenue and expenses change retained earnings',
    'Follow net income from the income statement into the balance sheet',
    'Tell which moves skip the income statement: dividends and new shares'],
  words: ['revenue', 'expense', 'net income', 'retained earnings', 'dividend', 'roll-forward'],
  mode: 'drcr',
  brief: [
    { say: 'So far, every move changed only the balance sheet. Selling cakes is different: it creates revenue.' },
    { say: 'Remember the income statement: revenue minus expenses is {n}net income for the year.', do: { n: [['tab', 'is'], ['spot', '#dock'], ['ring', '#dock']] } },
    { say: 'Here’s the link between the two statements. Net income belongs to the owners, so it lands in {r}retained earnings, inside equity.', do: { start: [['card', 'link']], r: [['spot', '#right'], ['ring', '#row-re']] } },
    { say: 'Sell a cake for 3 in cash: {c}cash goes up 3, and {r}retained earnings go up 3, through revenue.', do: { c: [['demoAdd', { cash: 3, rev: 3 }], ['ring', '#row-cash']], r: [['ring', '#row-re']] } },
    { say: 'Pay a baker 2: cash goes down 2, and retained earnings go down 2, through an expense.', do: { start: [['demoAdd', { cash: -2, cogs: 2 }]] } },
    { say: 'So revenue is a credit, because it raises equity. Expenses are debits, because they lower it.', do: { start: [['demo', null], ['noring']] } },
    { say: 'Through the year these build up in the {d}income statement, in the panel under the sheet.', do: { d: [['spot', '#dock'], ['ring', '#dock']] } },
    { say: 'At year end the books are closed: the year’s net income moves into retained earnings, and the income statement starts again at zero.' },
    { say: 'Retained earnings is all the profit kept since the business began. Each year: the opening balance, plus net income, minus dividends.', do: { start: [['card', 'reRoll'], ['unspot'], ['noring']] } },
    { say: 'Dividends are profit paid out to the owners. They aren’t an expense, so they skip the income statement.' },
    { say: 'Selling new shares skips it too. Cash comes in and paid-in capital goes up, but no profit was earned.' },
    { say: 'Your turn. It’s spring, and the orders are coming in. For each one, decide where the money goes.', do: { start: [['card', null], ['tab', 'is']] } },
  ],
  flow: [
    { type: 'rush', id: 'rush', title: 'Order rush', story: 'One busy week of big orders. Each order is revenue. Your job: where does the money go? Drag each payment slip to Cash (paid now) or Accounts receivable (pay later).',
      orders: [
        { who: 'Wedding', t: 'Three-tier wedding cake', amt: 2.5, pay: 'cash', note: 'Paid by card at pickup' },
        { who: 'Café Lune', t: 'Weekly croissants', amt: 1.5, pay: 'ar', note: 'Invoice, pay in 30 days' },
        { who: 'Office', t: 'Party platters', amt: 1.0, pay: 'cash', note: 'Paid on delivery' },
        { who: 'Hotel', t: 'Breakfast pastries', amt: 2.0, pay: 'ar', note: 'Invoice, pay in 30 days' },
        { who: 'Counter', t: 'Birthday cakes', amt: 1.5, pay: 'cash', note: 'Paid in the shop' },
        { who: 'Refund', t: 'A dropped cake, money back', amt: -0.5, pay: 'cash', note: 'Refund from the till' },
        { who: 'Counter', t: 'The week’s shop sales', amt: 3.5, pay: 'cash', note: 'Cash and card' },
        { who: 'Café Lune', t: 'Bread order', amt: 2.5, pay: 'ar', note: 'Invoice, pay in 30 days' },
      ] },
    { type: 'ff', id: 'salesYear', title: 'The rest of the year’s sales', story: 'That was one week. Fast-forward through 2026: the rest of the year’s sales come to 486, of which 24 is on credit to cafés and hotels.',
      lines: [{ acct: 'cash', dr: 462 }, { acct: 'ar', dr: 24 }, { acct: 'rev', cr: 486 }], why: 'Revenue for the year: 500. Every sale raised retained earnings through the income statement.' },
    { type: 'event', id: 'bakers', mode: 'drcr', who: 'Maya', title: 'Pay the bakers', story: 'The bakers are paid $90K for the year, from the bank. Which expense line? (Think back to Chapter 2: what job do bakers do?)',
      tokens: [
        { t: 'The bakers’ work this year', ic: 'people', amt: 90, row: 'cogs', dc: 'D', lines: [{ acct: 'cogs', dr: 90 }], why: 'Bakers make the product, so their pay is cost of goods sold. An expense is a debit: it lowers retained earnings.', hints: { sga: 'SG&A is for selling and running the business. Bakers make the cakes.', re: 'Close. Expenses do lower retained earnings, but through a line in the income statement first.' } },
        { t: 'Paid from the bank', ic: 'cash', amt: 90, sign: -1, row: 'cash', dc: 'C', lines: [{ acct: 'cash', cr: 90 }], why: 'Cash down: credit.' },
      ] },
    { type: 'event', id: 'cashiers', mode: 'drcr', who: 'Sam', title: 'Pay the cashiers', story: 'The cashiers are paid $53K for their work up to early December.',
      tokens: [
        { t: 'The cashiers’ work', ic: 'people', amt: 53, row: 'sga', dc: 'D', lines: [{ acct: 'sga', dr: 53 }], why: 'Selling the cakes, not making them: SG&A (selling, general and administrative).', hints: { cogs: 'Cashiers sell the cakes; they don’t make them.' } },
        { t: 'Paid from the bank', ic: 'cash', amt: 53, sign: -1, row: 'cash', dc: 'C', lines: [{ acct: 'cash', cr: 53 }], why: 'Cash down: credit.' },
      ] },
    { type: 'event', id: 'rnd', mode: 'drcr', who: 'Maya', title: 'Invent a pastry', story: 'Maya spends $8K developing a gluten-free croissant.',
      tokens: [
        { t: 'Developing the new croissant', ic: 'flask', amt: 8, row: 'rnd', dc: 'D', lines: [{ acct: 'rnd', dr: 8 }], why: 'Research and development is expensed in the year it’s spent, even if it pays off later.', hints: { intang: 'Tempting, but R&D done in-house isn’t an asset under U.S. rules. It’s expensed as it’s spent.' } },
        { t: 'Paid from the bank', ic: 'cash', amt: 8, sign: -1, row: 'cash', dc: 'C', lines: [{ acct: 'cash', cr: 8 }], why: 'Cash down: credit.' },
      ] },
    { type: 'ff', id: 'otherCosts', title: 'The year’s other bills', story: 'Kitchen rent and power (25, cost of goods sold), advertising (12) and the accountant (8, both SG&A), all paid from the bank.',
      lines: [{ acct: 'cogs', dr: 25 }, { acct: 'sga', dr: 20 }, { acct: 'cash', cr: 45 }], why: 'The kitchen is rented month to month, so it stays off the balance sheet: only leases longer than 12 months go on it.' },
    { type: 'real', id: 'r3' },
    { type: 'wrap', recall: ['How does net income get onto the balance sheet?', 'Is revenue a debit or a credit? Why?', 'Name two things that change equity without touching net income.'], slides: ['s5'] },
  ],
});

/* ======================================================================================= */
LEVELS.push({
  id: 'L4', n: 4, title: 'The pantry and the till', date: '2026-03-10', when: 'All of 2026',
  blurb: 'Receivables, prepaid rent and a pantry full of flour. Then: which flour did you bake with?',
  outcomes: ['Explain cash equivalents, accounts receivable and prepaid expenses',
    'Roll inventory forward: opening + purchases − cost of goods sold = closing',
    'Compare FIFO, LIFO and average cost, and say what a write-down does'],
  words: ['cash equivalents', 'marketable securities', 'accounts receivable', 'prepaid expense', 'inventory', 'raw materials', 'work in process', 'finished goods', 'FIFO', 'LIFO', 'average cost', 'LIFO reserve', 'write-down', 'net realizable value'],
  mode: 'drcr',
  brief: [
    { say: 'This level is about the assets that turn into cash within a year: the {c}current assets.', do: { c: [['spot', '#right'], ['ring', '.sec[data-sec=ca]']] } },
    { say: 'Cash includes cash equivalents: very safe investments that mature within 90 days, like U.S. Treasury bills.', do: { start: [['card', 'cashEq'], ['ring', '#row-cash']] } },
    { say: 'Companies also hold marketable securities: stocks and bonds they could sell quickly.' },
    { say: '{a}Accounts receivable is money customers owe for things already delivered. The sale already counted as revenue; only the cash is still to come.', do: { start: [['card', 'arPre']], a: [['ring', '#row-ar']] } },
    { say: 'A prepaid expense is the opposite: Sunny pays first, and uses the service later. Until it’s used, it’s an asset.' },
    { say: 'Prepay 12 months of insurance, and after 6 months half of it is still an asset, while half has become an expense.', do: { start: [['card', 'prepaid'], ['noring']] } },
    { say: '{i}Inventory is goods waiting to be sold. For a maker, that’s raw materials, work in process, and finished goods.', do: { start: [['card', 'invKinds']], i: [['ring', '#row-inv']] } },
    { say: 'Inventory leaves the balance sheet as cost of goods sold when it’s sold. That’s the matching rule from Chapter 1.' },
    { say: 'So opening inventory, plus purchases, minus cost of goods sold, equals closing inventory.', do: { start: [['card', 'invRoll']] } },
    { say: 'When prices rise, which cost goes to COGS? FIFO, first in, first out, sells the oldest costs first.', do: { start: [['card', 'fifo'], ['noring']] } },
    { say: 'LIFO, last in, first out, sells the newest costs first. With rising prices that means higher COGS, lower profit and lower tax.' },
    { say: 'Average cost uses the average of all the units. U.S. rules allow LIFO; the international rules, IFRS, don’t.' },
    { say: 'A company using LIFO must also show what its inventory would be under FIFO. The gap between them is the LIFO reserve.' },
    { say: 'And inventory is never marked up to market value. But if flour spoils, or prices collapse, it’s written down, and the loss hits the income statement at once.', do: { start: [['card', 'writedown']] } },
    { say: 'Your turn. The flour mill is at the door.', do: { start: [['unspot'], ['noring'], ['card', null], ['tab', 'journal']] } },
  ],
  flow: [
    { type: 'event', id: 'delivery', date: '2026-03-10', mode: 'drcr', who: 'Mill', title: 'Flour delivery', story: 'The flour mill delivers $20K of flour and butter, with an invoice due in 30 days.', scene: 'delivery',
      tokens: [
        { t: 'Sacks of flour and butter', ic: 'sack', amt: 20, row: 'inv', dc: 'D', lines: [{ acct: 'inv', dr: 20 }], why: 'Inventory up: debit. It stays an asset until the cakes it becomes are sold.', hints: { cogs: 'Not yet: it’s only an expense when the cakes are sold. Until then it waits in the pantry.' } },
        { t: 'The mill’s invoice', s: 'due in 30 days', ic: 'invoice', amt: 20, row: 'ap', dc: 'C', lines: [{ acct: 'ap', cr: 20 }], why: 'Owed to a supplier: credit accounts payable. No cash has moved yet.', hints: { cash: 'Nothing has been paid yet. What does Sunny now owe?' } },
      ] },
    { type: 'ff', id: 'deliveries', title: 'The year’s other deliveries', story: 'The mill delivers another $120K of ingredients through the year, all on 30-day invoices.',
      lines: [{ acct: 'inv', dr: 120 }, { acct: 'ap', cr: 120 }], why: 'Purchases for the year: 140.' },
    { type: 'event', id: 'payMill', date: '2026-12-15', mode: 'drcr', who: 'Mill', title: 'Pay the mill', story: 'Over the year Sunny pays the mill $124K of those invoices.',
      tokens: [
        { t: 'Invoices settled', ic: 'invoice', amt: 124, row: 'ap', dc: 'D', lines: [{ acct: 'ap', dr: 124 }], why: 'Less owed: debit accounts payable.' },
        { t: 'Paid from the bank', ic: 'cash', amt: 124, sign: -1, row: 'cash', dc: 'C', lines: [{ acct: 'cash', cr: 124 }], why: 'Cash down: credit. Paying a bill is never an expense: the expense came when the flour was used.', hints: { cogs: 'The cost hits the income statement when the flour is used, not when the bill is paid.' } },
      ] },
    { type: 'event', id: 'collect', date: '2026-12-20', mode: 'drcr', who: 'Café', title: 'Cafés and hotels pay', story: 'Customers who bought on credit pay $16K of their invoices.',
      tokens: [
        { t: 'Cash arrives', ic: 'cash', amt: 16, row: 'cash', dc: 'D', lines: [{ acct: 'cash', dr: 16 }], why: 'Cash up: debit.' },
        { t: 'Invoices settled', ic: 'iou', amt: 16, sign: -1, row: 'ar', dc: 'C', lines: [{ acct: 'ar', cr: 16 }], why: 'Receivables down: credit. The revenue was already counted when the cakes were delivered.', hints: { rev: 'The revenue was counted when the cakes were delivered. This is just the cash arriving.' } },
      ] },
    { type: 'event', id: 'spoiled', date: '2026-12-28', mode: 'drcr', who: 'Maya', title: 'Spoiled flour', story: 'A leak in the pantry ruins $2K of flour. It can’t be used or sold.', scene: 'spoil',
      tokens: [
        { t: 'The ruined flour’s cost', ic: 'trash', amt: 2, row: 'cogs', dc: 'D', lines: [{ acct: 'cogs', dr: 2 }], why: 'A write-down is a loss now: here it’s added to cost of goods sold. (Big write-downs get their own line.)' },
        { t: 'Flour gone from the pantry', ic: 'sack', amt: 2, sign: -1, row: 'inv', dc: 'C', lines: [{ acct: 'inv', cr: 2 }], why: 'Inventory down: credit.' },
      ] },
    { type: 'event', id: 'prepay', date: '2026-12-28', mode: 'drcr', who: 'Sam', title: 'Pay January’s rent early', story: 'The kitchen landlord offers a discount for paying January 2027’s rent now: $2K.',
      tokens: [
        { t: 'January’s kitchen, already paid for', ic: 'clock', amt: 2, row: 'prepaid', dc: 'D', lines: [{ acct: 'prepaid', dr: 2 }], why: 'Paid now, used next month: a prepaid expense, an asset until January.', hints: { cogs: 'Not yet an expense: Sunny hasn’t used January’s kitchen yet.' } },
        { t: 'Paid from the bank', ic: 'cash', amt: 2, sign: -1, row: 'cash', dc: 'C', lines: [{ acct: 'cash', cr: 2 }], why: 'Cash down: credit.' },
      ] },
    { type: 'fill', id: 'count', title: 'Count the pantry', story: 'On 31 December Maya counts the pantry: $35K of ingredients left. How much was used in cakes this year?',
      html: `<div class="roll"><div><span>Opening inventory</span><b>15</b></div><div><span>+ Purchases</span><b>140</b></div><div><span>− Spoiled, written off</span><b>2</b></div><div><span>− Used in cakes (COGS)</span><b class="q">?</b></div><div class="t"><span>= Closing inventory (counted)</span><b>35</b></div></div>`,
      fields: [{ label: 'Used in cakes', ans: 118 }], why: '15 + 140 − 2 − 35 = 118. Counting what’s left to work out what was used is how many small businesses find COGS.' },
    { type: 'event', id: 'used', date: '2026-12-31', mode: 'drcr', who: 'Maya', title: 'Record the ingredients used', story: 'Post the 118 of ingredients that went into cakes sold this year.',
      tokens: [
        { t: 'Ingredients baked and sold', ic: 'cake', amt: 118, row: 'cogs', dc: 'D', lines: [{ acct: 'cogs', dr: 118 }], why: 'Matched to the year’s sales: cost of goods sold.' },
        { t: 'Out of the pantry', ic: 'sack', amt: 118, sign: -1, row: 'inv', dc: 'C', lines: [{ acct: 'inv', cr: 118 }], why: 'Inventory down to 35, the number Maya counted.' },
      ] },
    { type: 'quest', id: 'fifo' },
    { type: 'real', id: 'r4' },
    { type: 'wrap', recall: ['What’s the difference between accounts receivable and a prepaid expense?', 'Write the inventory roll-forward.', 'When prices rise, which method gives the lowest profit, and why?'], slides: ['s6', 's7'] },
  ],
});
