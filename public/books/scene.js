/* Sunny Bakery, drawn. The picture follows the books: sacks = inventory, notes on the board = receivables and
   payables, the till shows cash, a new oven appears when it's bought. SCENE.update(balances, date). */
window.SCENE = (() => {
  const sack = (x, y, i) => `<g class="sack" data-i="${i}" transform="translate(${x},${y})"><path d="M2 40 Q0 10 8 6 L34 6 Q42 10 40 40 Q21 46 2 40Z" fill="#EFDDB9" stroke="#C9A86F" stroke-width="2"/><path d="M8 6 Q21 0 34 6" fill="none" stroke="#C9A86F" stroke-width="2"/><text x="21" y="29" text-anchor="middle" font-size="7.5" font-weight="700" fill="#8A6A33" font-family="Plex Mono, monospace">FLOUR</text></g>`;
  const note = (x, y, c, r, i, cls) => `<g class="${cls}" data-i="${i}" transform="translate(${x},${y}) rotate(${r})"><rect width="34" height="26" rx="2" fill="${c}"/><circle cx="17" cy="3" r="2.4" fill="#C0392B"/><path d="M6 11h22M6 16h16M6 21h19" stroke="rgba(0,0,0,.25)" stroke-width="1.6"/></g>`;
  const cake = (x, y, c) => `<g transform="translate(${x},${y})"><rect x="0" y="10" width="26" height="16" rx="3" fill="${c}"/><rect x="0" y="8" width="26" height="5" rx="2.5" fill="#FFF6E8"/><circle cx="13" cy="6" r="3" fill="#D9473A"/></g>`;
  const SVG = `
<svg viewBox="0 0 960 450" xmlns="http://www.w3.org/2000/svg" font-family="Plex Sans, Arial, sans-serif">
 <defs>
  <radialGradient id="glow" cx="50%" cy="60%" r="70%"><stop offset="0" stop-color="#FFD08A"/><stop offset="1" stop-color="#E4722C"/></radialGradient>
  <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EAF4FA"/><stop offset="1" stop-color="#CFE2EE"/></linearGradient>
  <pattern id="tile" width="27" height="27" patternUnits="userSpaceOnUse"><rect width="27" height="27" fill="#EEF2F3"/><path d="M27 0H0V27" fill="none" stroke="#DCE3E6" stroke-width="1.5"/></pattern>
  <pattern id="awn" width="28" height="20" patternUnits="userSpaceOnUse"><rect width="14" height="20" fill="#C9572F"/><rect x="14" width="14" height="20" fill="#F8EBD6"/></pattern>
 </defs>
 <rect width="960" height="450" fill="#F6E9D3"/>
 <rect x="330" y="56" width="270" height="330" fill="url(#tile)"/>
 <rect x="600" y="56" width="160" height="330" fill="#F0E0C2"/>
 <rect x="760" y="56" width="200" height="330" fill="#EDE4D5"/>
 <path d="M330 56V386M600 56V386M760 56V386" stroke="#E1D2B8" stroke-width="2"/>
 <rect y="386" width="960" height="64" fill="#C9A07A"/>
 <path d="M0 404H960M0 424H960M120 386v18M300 404v20M470 386v18M640 404v20M820 386v18M90 424v26M380 424v26M700 424v26" stroke="#B88E67" stroke-width="2"/>
 <rect width="960" height="56" fill="#16243A"/>
 <g transform="translate(330,28)"><circle r="13" fill="#E9A23B"/><g stroke="#E9A23B" stroke-width="3" stroke-linecap="round"><path d="M0-24v5M0 19v5M-24 0h5M19 0h5M-17-17l4 4M13 13l4 4M-17 17l4-4M13-13l4-4"/></g></g>
 <text x="360" y="37" font-family="Source Serif, Georgia, serif" font-size="25" font-weight="700" fill="#F6E9D3" letter-spacing="3">SUNNY BAKERY</text>
 <text x="610" y="35" font-size="12" fill="#9FB0C9" font-family="Plex Mono, monospace" letter-spacing="1.5">EST. 2019</text>
 <g font-family="Plex Mono, monospace" font-size="11" fill="#9A8A70" letter-spacing="2"><text x="16" y="76">SHOP</text><text x="344" y="76">KITCHEN</text><text x="612" y="76">PANTRY</text><text x="774" y="76">OFFICE</text></g>

 <!-- shop -->
 <rect x="22" y="96" width="156" height="148" rx="6" fill="url(#glass)" stroke="#8E6B4B" stroke-width="6"/>
 <path d="M100 96v148M22 170h156" stroke="#8E6B4B" stroke-width="4"/>
 <path d="M14 84h172l-8 22H22z" fill="url(#awn)"/><path d="M22 106q9 8 18 0t18 0 18 0 18 0 18 0 18 0 18 0 18 0 18 0" fill="none" stroke="#C9572F" stroke-width="3"/>
 <rect x="198" y="168" width="76" height="218" rx="4" fill="#8E5E37"/><rect x="210" y="182" width="52" height="76" rx="3" fill="url(#glass)"/><circle cx="262" cy="290" r="4" fill="#E9A23B"/>
 <text x="236" y="160" text-anchor="middle" font-size="10" fill="#9A8A70" font-family="Plex Mono, monospace">OPEN</text>
 <rect x="10" y="300" width="306" height="86" fill="#B07A4E"/><rect x="4" y="292" width="318" height="12" rx="3" fill="#8E5E37"/>
 <g id="case" data-tip="Display case · cakes for sale"><rect x="24" y="240" width="164" height="54" rx="7" fill="#EAF4FA" stroke="#9BB3C4" stroke-width="2.5"/>${cake(34, 258, '#F2B8C6')}${cake(66, 258, '#E7C27A')}${cake(98, 258, '#C98A5C')}${cake(130, 258, '#F2B8C6')}${cake(160, 258, '#E7C27A')}</g>
 <g id="register" data-tip="cash"><rect x="200" y="246" width="78" height="48" rx="7" fill="#24344F"/><rect x="208" y="252" width="62" height="22" rx="3" fill="#0B1424"/><text id="cashText" x="239" y="268" text-anchor="middle" font-size="12" font-weight="700" fill="#E9A23B" font-family="Plex Mono, monospace">$0K</text><rect x="206" y="280" width="66" height="9" rx="2" fill="#3A4D6E"/></g>
 <g id="cust"></g>
 <g id="giftbox" data-tip="defrev" opacity="0"><rect x="284" y="262" width="34" height="30" rx="4" fill="#E9A23B"/><path d="M301 262v30M284 274h34" stroke="#C9572F" stroke-width="3"/><text x="301" y="256" text-anchor="middle" font-size="8.5" font-weight="700" fill="#7A4D00" font-family="Plex Mono, monospace">GIFT</text></g>

 <!-- kitchen -->
 <rect x="342" y="176" width="246" height="7" rx="2" fill="#9C7350"/>
 <g id="mixer" data-tip="The old mixer · PP&amp;E"><rect x="354" y="160" width="48" height="16" rx="4" fill="#D6DCE1"/><path d="M362 160V122q0-8 8-8h20q8 0 8 8v10" fill="none" stroke="#D6DCE1" stroke-width="9" stroke-linecap="round"/><path d="M372 160q-6-24 10-26q16 2 10 26z" fill="#BFC7CE"/></g>
 <g fill="#E9EEF1" stroke="#C3CCD2" stroke-width="2"><path d="M430 176q0-22 20-22t20 22"/><rect x="494" y="146" width="22" height="30" rx="4"/><rect x="530" y="140" width="22" height="36" rx="4"/></g>
 <g id="oven1" data-tip="The old oven · fully depreciated"><rect x="344" y="236" width="104" height="150" rx="8" fill="#A9B2BB"/><rect x="356" y="262" width="80" height="58" rx="6" fill="#3F4852"/><rect x="362" y="268" width="68" height="46" rx="4" fill="url(#glow)" opacity=".55"/><rect x="356" y="244" width="80" height="10" rx="3" fill="#8E98A2"/><circle cx="366" cy="249" r="3" fill="#E9A23B"/><rect x="356" y="332" width="80" height="44" rx="5" fill="#97A1AB"/></g>
 <g id="oven2" data-tip="The new oven · PP&amp;E" opacity="0"><rect x="462" y="220" width="126" height="166" rx="9" fill="#5E6B78"/><rect x="474" y="252" width="102" height="66" rx="7" fill="#2D3640"/><rect x="480" y="258" width="90" height="54" rx="5" fill="url(#glow)"/><rect x="474" y="230" width="102" height="12" rx="3" fill="#4B5764"/><circle cx="486" cy="236" r="3.5" fill="#7CD3A3"/><circle cx="500" cy="236" r="3.5" fill="#E9A23B"/><rect x="474" y="330" width="102" height="46" rx="6" fill="#4B5764"/><g id="newTag"><rect x="540" y="206" width="44" height="18" rx="9" fill="#E9A23B"/><text x="562" y="219" text-anchor="middle" font-size="10" font-weight="700" fill="#16243A" font-family="Plex Mono, monospace">NEW</text></g></g>

 <!-- pantry -->
 <g id="pantry" data-tip="inv">
  <rect x="610" y="96" width="140" height="290" fill="#E8D3AE" rx="4"/>
  <g fill="#9C7350"><rect x="606" y="176" width="148" height="8" rx="2"/><rect x="606" y="268" width="148" height="8" rx="2"/><rect x="606" y="360" width="148" height="8" rx="2"/></g>
  <g id="sacks">${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => sack(614 + (i % 3) * 46, 132 + Math.floor(i / 3) * 92 - (i >= 6 ? 0 : 0), i)).join('')}</g>
 </g>

 <!-- office -->
 <g id="cork"><rect x="772" y="88" width="178" height="120" rx="5" fill="#C99A63" stroke="#8E6B4B" stroke-width="5"/><path d="M861 92v112" stroke="#A97F4E" stroke-width="2" stroke-dasharray="4 4"/>
  <text x="816" y="104" text-anchor="middle" font-size="8.5" font-weight="700" fill="#5A3D1E" font-family="Plex Mono, monospace" letter-spacing="1">OWED TO US</text>
  <text x="906" y="104" text-anchor="middle" font-size="8.5" font-weight="700" fill="#5A3D1E" font-family="Plex Mono, monospace" letter-spacing="1">WE OWE</text>
  <g id="ious" data-tip="ar">${[[780, 112, -6], [818, 114, 5], [784, 146, 4], [820, 150, -5], [800, 176, 2]].map(([x, y, r], i) => note(x, y, '#FFF3C4', r, i, 'iou')).join('')}</g>
  <g id="bills" data-tip="ap">${[[870, 112, 5], [908, 114, -4], [872, 148, -3], [910, 150, 6], [890, 176, -2]].map(([x, y, r], i) => note(x, y, '#FFFFFF', r, i, 'bill')).join('')}</g>
 </g>
 <g id="calendar"><rect x="776" y="220" width="66" height="74" rx="6" fill="#fff" stroke="#D5CBB8" stroke-width="2"/><rect x="776" y="220" width="66" height="20" rx="6" fill="#C9572F"/><rect x="776" y="232" width="66" height="8" fill="#C9572F"/><text id="calM" x="809" y="235" text-anchor="middle" font-size="11" font-weight="700" fill="#fff" font-family="Plex Mono, monospace">DEC</text><text id="calD" x="809" y="276" text-anchor="middle" font-size="28" font-weight="700" fill="#16243A">31</text><text id="calY" x="809" y="289" text-anchor="middle" font-size="9" fill="#737C8C" font-family="Plex Mono, monospace">2025</text></g>
 <g id="millcert" data-tip="invest"><rect x="858" y="222" width="88" height="62" rx="4" fill="#FFFBEF" stroke="#C9A86F" stroke-width="4"/><text x="902" y="246" text-anchor="middle" font-size="8.5" font-weight="700" fill="#7A4D00" font-family="Plex Mono, monospace">FLOUR MILL</text><text x="902" y="259" text-anchor="middle" font-size="8.5" fill="#7A4D00" font-family="Plex Mono, monospace">SHARES</text><circle cx="902" cy="272" r="6" fill="#E9A23B"/></g>
 <rect x="768" y="318" width="186" height="68" fill="#8E5E37"/><rect x="762" y="310" width="198" height="12" rx="3" fill="#6E4728"/>
 <g id="docs">
  <g id="docLoan" data-tip="ltd"><rect x="776" y="282" width="38" height="28" rx="2" fill="#DCE8F8" stroke="#8FB0DE" stroke-width="1.5" transform="rotate(-6 795 296)"/><text x="795" y="300" text-anchor="middle" font-size="7" font-weight="700" fill="#1D56B0" font-family="Plex Mono, monospace" transform="rotate(-6 795 296)">LOAN</text></g>
  <g id="docLease" data-tip="rou" opacity="0"><rect x="820" y="284" width="38" height="26" rx="2" fill="#E3F1E8" stroke="#8CC5A3" stroke-width="1.5" transform="rotate(4 839 297)"/><text x="839" y="300" text-anchor="middle" font-size="7" font-weight="700" fill="#1A6B43" font-family="Plex Mono, monospace" transform="rotate(4 839 297)">LEASE</text></g>
  <g id="docPatent" data-tip="intang" opacity="0"><rect x="864" y="282" width="38" height="28" rx="2" fill="#FFF6DE" stroke="#E2BE6E" stroke-width="1.5" transform="rotate(-3 883 296)"/><circle cx="883" cy="292" r="5" fill="#E9A23B" transform="rotate(-3 883 296)"/><text x="883" y="306" text-anchor="middle" font-size="6.5" font-weight="700" fill="#7A4D00" font-family="Plex Mono, monospace" transform="rotate(-3 883 296)">PATENT</text></g>
  <g id="docShares" data-tip="paidin"><rect x="908" y="284" width="40" height="26" rx="2" fill="#F0EAF8" stroke="#B9A6DA" stroke-width="1.5" transform="rotate(5 928 297)"/><text x="928" y="300" text-anchor="middle" font-size="6.5" font-weight="700" fill="#6A4D9E" font-family="Plex Mono, monospace" transform="rotate(5 928 297)">SHARES</text></g>
 </g>
</svg>`;
  let root, tipEl, bal = null;
  const TIP = {
    cash: b => `The till and the bank · cash ${LEDGER.fmt(b.cash)}`,
    inv: b => `The pantry · inventory ${LEDGER.fmt(b.inv)}`,
    ar: b => `Invoices customers owe · accounts receivable ${LEDGER.fmt(b.ar)}`,
    ap: b => `Bills Sunny owes · accounts payable ${LEDGER.fmt(b.ap)}`,
    defrev: b => `Gift cards sold, not yet used · deferred revenue ${LEDGER.fmt(b.defrev)}`,
    invest: b => `Shares in the flour mill · investments ${LEDGER.fmt(b.invest)}`,
    ltd: b => `The bank loan · debt ${LEDGER.fmt(b.ltd + b.cpltd)}`,
    rou: b => `The shop lease · right-of-use asset ${LEDGER.fmt(b.rou)}`,
    intang: b => `The rye bread patent · intangible asset ${LEDGER.fmt(b.intang)}`,
    paidin: b => `Share certificates · paid-in capital ${LEDGER.fmt(b.cs + b.apic)}`,
  };
  const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  function mount(el) {
    root = el; el.innerHTML = SVG + '<div class="tip"></div>'; tipEl = el.querySelector('.tip');
    el.querySelectorAll('[data-tip]').forEach(g => {
      g.style.cursor = 'help';
      g.addEventListener('mouseenter', () => { const k = g.dataset.tip; tipEl.textContent = TIP[k] && bal ? TIP[k](bal) : k; const r = g.getBoundingClientRect(), p = el.getBoundingClientRect(); tipEl.style.left = (r.left + r.width / 2 - p.left) + 'px'; tipEl.style.top = (r.top - p.top) + 'px'; tipEl.style.opacity = 1; });
      g.addEventListener('mouseleave', () => { tipEl.style.opacity = 0; });
    });
  }
  const show = (id, on) => { const e = root.querySelector('#' + id); if (!e) return; const was = e.getAttribute('opacity') !== '0'; e.setAttribute('opacity', on ? 1 : 0); if (on && !was && window.gsap) gsap.fromTo(e, { y: -10 }, { y: 0, duration: .5, ease: 'back.out(2)' }); };
  function update(b, date) {
    bal = b; if (!root) return;
    root.querySelector('#cashText').textContent = '$' + LEDGER.fmt(b.cash) + 'K';
    const n = Math.max(0, Math.min(9, Math.ceil(b.inv / 4)));
    root.querySelectorAll('.sack').forEach(s => s.setAttribute('opacity', +s.dataset.i < n ? 1 : 0));
    const ni = Math.min(5, Math.ceil(b.ar / 3)), nb = Math.min(5, Math.ceil(b.ap / 4));
    root.querySelectorAll('.iou').forEach(s => s.setAttribute('opacity', +s.dataset.i < ni ? 1 : 0));
    root.querySelectorAll('.bill').forEach(s => s.setAttribute('opacity', +s.dataset.i < nb ? 1 : 0));
    show('oven2', b.ppeGross > 40); show('mixer', !(b.ppeGross > 40 && b.ppeGross < 60.5));
    show('docLease', b.rou > 0); show('docPatent', b.intang > 0); show('docLoan', b.ltd + b.cpltd > 0);
    show('giftbox', b.defrev > 0); show('millcert', b.invest > 0);
    if (date) { const [y, m, d] = date.split('-').map(Number); root.querySelector('#calM').textContent = MON[m - 1]; root.querySelector('#calD').textContent = d; root.querySelector('#calY').textContent = y; }
  }
  const ANCHOR = { cash: '#register', ar: '#ious', inv: '#pantry', ap: '#bills', ppe: '#oven2', ppeGross: '#oven1', intang: '#docPatent', rou: '#docLease', ltd: '#docLoan', invest: '#millcert', defrev: '#giftbox', paidin: '#docShares', cs: '#docShares', apic: '#docShares', counter: '#case', cal: '#calendar', office: '#docs', kitchen: '#oven1' };
  function anchor(k) { const e = root && root.querySelector(ANCHOR[k] || '#case'); return e ? e.getBoundingClientRect() : null; }
  function pulse(k) { const e = root && root.querySelector(ANCHOR[k] || k); if (e && window.gsap) gsap.fromTo(e, { scale: 1 }, { scale: 1.06, duration: .18, yoyo: true, repeat: 1, transformOrigin: '50% 50%', ease: 'power2.out' }); }
  const PEOPLE = ['#C9572F', '#1D56B0', '#1A6B43', '#6A4D9E', '#E9A23B', '#3A4D6E'];
  let custN = 0;
  function customer(on = true) {
    const g = root.querySelector('#cust');
    if (!on) { g.innerHTML = ''; custN = 0; return; }
    const i = custN++ % 3, x = 46 + i * 62, c = PEOPLE[custN % PEOPLE.length];
    if (g.children.length >= 3) g.firstElementChild.remove();
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    p.innerHTML = `<circle cx="${x}" cy="326" r="14" fill="#E8C4A0"/><path d="M${x - 22} 388q0-46 22-48 22 2 22 48z" fill="${c}"/>`;
    g.append(p); if (window.gsap) gsap.from(p, { x: -60, opacity: 0, duration: .45, ease: 'power2.out' });
  }
  return { mount, update, anchor, pulse, customer };
})();
