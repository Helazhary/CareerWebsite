/* The books: accounts, posting, totals. Works in the browser (window.LEDGER) and in Node (tests). $ thousands. */
(function (root) {
  // side: A asset · L liability · E equity · I income statement (flows into retained earnings)
  // normal: D (debit balance: grows with debits) or C. sec: where it sits on the sheet.
  const ACCOUNTS = {
    cash:     { name: 'Cash', side: 'A', normal: 'D', sec: 'ca' },
    ar:       { name: 'Accounts receivable', short: 'A/R', side: 'A', normal: 'D', sec: 'ca' },
    inv:      { name: 'Inventory', side: 'A', normal: 'D', sec: 'ca' },
    prepaid:  { name: 'Prepaid expenses', side: 'A', normal: 'D', sec: 'ca' },
    invest:   { name: 'Long-term investments', side: 'A', normal: 'D', sec: 'nca' },
    ppeGross: { name: 'PP&E at cost (gross)', side: 'A', normal: 'D', sec: 'nca', part: 'ppe' },
    ppeAD:    { name: 'Less: accumulated depreciation', side: 'A', normal: 'C', sec: 'nca', part: 'ppe', contra: true },
    intang:   { name: 'Intangible assets', side: 'A', normal: 'D', sec: 'nca' },
    rou:      { name: 'Right-of-use asset (lease)', short: 'ROU asset', side: 'A', normal: 'D', sec: 'nca' },
    ap:       { name: 'Accounts payable', short: 'A/P', side: 'L', normal: 'C', sec: 'cl' },
    accrued:  { name: 'Accrued expenses', side: 'L', normal: 'C', sec: 'cl' },
    defrev:   { name: 'Deferred revenue', side: 'L', normal: 'C', sec: 'cl' },
    cpltd:    { name: 'Current portion of long-term debt', side: 'L', normal: 'C', sec: 'cl' },
    leaseC:   { name: 'Lease liability, current', side: 'L', normal: 'C', sec: 'cl' },
    ltd:      { name: 'Long-term debt', side: 'L', normal: 'C', sec: 'ncl' },
    leaseN:   { name: 'Lease liability, non-current', side: 'L', normal: 'C', sec: 'ncl' },
    dtl:      { name: 'Deferred tax liability', side: 'L', normal: 'C', sec: 'ncl' },
    cs:       { name: 'Common stock (par value)', side: 'E', normal: 'C', sec: 'eq', part: 'paidin' },
    apic:     { name: 'Additional paid-in capital', short: 'APIC', side: 'E', normal: 'C', sec: 'eq', part: 'paidin' },
    re:       { name: 'Retained earnings', side: 'E', normal: 'C', sec: 'eq' },
    treasury: { name: 'Treasury stock', side: 'E', normal: 'D', sec: 'eq', contra: true },
    // income statement lines: they live inside retained earnings until the year is closed
    rev:      { name: 'Revenue', side: 'I', normal: 'C' },
    cogs:     { name: 'Cost of goods sold', short: 'COGS', side: 'I', normal: 'D' },
    sga:      { name: 'SG&A', side: 'I', normal: 'D' },
    rnd:      { name: 'R&D', side: 'I', normal: 'D' },
    amort:    { name: 'Amortization', side: 'I', normal: 'D' },
    gain:     { name: 'Gain on sale of equipment', side: 'I', normal: 'C' },
    intexp:   { name: 'Interest expense', side: 'I', normal: 'D' },
    intinc:   { name: 'Interest income', side: 'I', normal: 'C' },
    invgain:  { name: 'Gain on investments', side: 'I', normal: 'C' },
    tax:      { name: 'Income tax expense', side: 'I', normal: 'D' },
  };
  // rows the sheet shows: a row can stand for several accounts (PP&E is gross less depreciation; paid-in capital is common stock + APIC)
  const GROUPS = { ppe: ['ppeGross', 'ppeAD'], paidin: ['cs', 'apic'] };
  const SECTIONS = [
    { id: 'ca', side: 'A', name: 'Current assets' },
    { id: 'nca', side: 'A', name: 'Non-current assets' },
    { id: 'cl', side: 'L', name: 'Current liabilities' },
    { id: 'ncl', side: 'L', name: 'Non-current liabilities' },
    { id: 'eq', side: 'E', name: "Shareholders' equity" },
  ];
  const ROWS = { // display order within each section
    ca: ['cash', 'ar', 'inv', 'prepaid'],
    nca: ['invest', 'ppe', 'intang', 'rou'],
    cl: ['ap', 'accrued', 'defrev', 'cpltd', 'leaseC'],
    ncl: ['ltd', 'leaseN', 'dtl'],
    eq: ['paidin', 'cs', 'apic', 're', 'treasury'],
  };
  const r1 = v => Math.round(v * 10) / 10;

  function blank() { const b = {}; Object.keys(ACCOUNTS).forEach(k => (b[k] = 0)); return b; }
  // the signed change a journal line makes to an account's own balance
  function delta(acct, line) { const a = ACCOUNTS[acct]; const d = line.dr || 0, c = line.cr || 0; return a.normal === 'D' ? d - c : c - d; }
  function post(bal, lines) { lines.forEach(l => { if (!ACCOUNTS[l.acct]) throw new Error('No account ' + l.acct); bal[l.acct] = r1(bal[l.acct] + delta(l.acct, l)); }); return bal; }
  function checkLines(lines) { const d = r1(lines.reduce((s, l) => s + (l.dr || 0), 0)), c = r1(lines.reduce((s, l) => s + (l.cr || 0), 0)); return { d, c, ok: Math.abs(d - c) < 0.05 }; }
  function netIncome(b) {
    return r1(b.rev + b.gain + b.intinc + b.invgain - b.cogs - b.sga - b.rnd - b.amort - b.intexp - b.tax);
  }
  function value(b, row) { // what a row on the sheet shows
    if (row === 'ppe') return r1(b.ppeGross - b.ppeAD);
    if (row === 'paidin') return r1(b.cs + b.apic);
    if (row === 're') return r1(b.re + netIncome(b));
    return b[row];
  }
  function totals(b) {
    const A = r1(b.cash + b.ar + b.inv + b.prepaid + b.invest + b.ppeGross - b.ppeAD + b.intang + b.rou);
    const CA = r1(b.cash + b.ar + b.inv + b.prepaid);
    const CL = r1(b.ap + b.accrued + b.defrev + b.cpltd + b.leaseC);
    const L = r1(CL + b.ltd + b.leaseN + b.dtl);
    const E = r1(b.cs + b.apic + b.re + netIncome(b) - b.treasury);
    const is = {
      rev: b.rev, gp: r1(b.rev - b.cogs), ebit: r1(b.rev - b.cogs - b.sga - b.rnd - b.amort + b.gain),
      pretax: r1(b.rev - b.cogs - b.sga - b.rnd - b.amort + b.gain - b.intexp + b.intinc + b.invgain), ni: netIncome(b),
    };
    return { A, CA, NCA: r1(A - CA), CL, NCL: r1(L - CL), L, E, LE: r1(L + E), is, balanced: Math.abs(A - (L + E)) < 0.05 };
  }
  function closeYear(b) { // move the year's income statement into retained earnings
    b.re = r1(b.re + netIncome(b));
    Object.keys(ACCOUNTS).forEach(k => { if (ACCOUNTS[k].side === 'I') b[k] = 0; });
    return b;
  }
  const fmt = v => { const x = r1(v); const s = Math.abs(x).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(x) ? 0 : 1, maximumFractionDigits: 1 }); return x < 0 ? '(' + s + ')' : s; };
  const API = { ACCOUNTS, GROUPS, SECTIONS, ROWS, blank, delta, post, checkLines, netIncome, value, totals, closeYear, fmt, r1 };
  if (typeof module !== 'undefined') module.exports = API; else root.LEDGER = API;
})(typeof window !== 'undefined' ? window : globalThis);
