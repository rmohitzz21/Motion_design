// ---------- Jambavan ji, Hanuman ji, Ravan, Vaman ji, vanara sena, asuras ----------
// All built on the Krishna rig (krishnaHD + KOPT.head / KOPT.prop / KOPT.extraFeet) so they stay "one family".
Object.assign(SKINS, {
  bear: { g: ['#2A180E', '#4A2E1E', '#62402A', '#30200F'], f: ['#72503A', '#4E3222', '#2C1A0E'], ear: '#3A2416', toe: '#5A3A26', sh: '#1A0E06', hl: '#9A7458' },
  bearOld: { g: ['#3A2E28', '#5C4C42', '#74645A', '#40342C'], f: ['#867468', '#5E4E44', '#3A2E26'], ear: '#4A3C34', toe: '#6A5A50', sh: '#221812', hl: '#B8A89C' },
  ivory: { g: ['#D2BC94', '#F2E2C2', '#FFF6E2', '#D8C29C'], f: ['#FFF8EA', '#F0DEBE', '#D2BA92'], ear: '#E6D0AA', toe: '#F0DCBA', sh: '#B0946A', hl: '#FFFFFF' },
  vanara: { g: ['#5E4024', '#82603A', '#9C784C', '#664628'], f: ['#AA865A', '#86623A', '#5A3C20'], ear: '#76542E', toe: '#94704A', sh: '#3A2410', hl: '#C8A47A' },
  ravan: { g: ['#4E3022', '#744A34', '#8A5C42', '#563626'], f: ['#9A6A4C', '#784C34', '#4E2E1E'], ear: '#6A4430', toe: '#86583E', sh: '#2E180C', hl: '#B88A6A' },
  asura: { g: ['#283238', '#3E5058', '#52666E', '#2C383E'], f: ['#647A82', '#465A62', '#2A363C'], ear: '#3A4C54', toe: '#4E6268', sh: '#141C20', hl: '#8AA0A8' },
});
function jdefs() {
  const lg = (id, c) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${c[0]}"/><stop offset=".3" stop-color="${c[1]}"/><stop offset=".55" stop-color="${c[2]}"/><stop offset=".8" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[0]}"/></linearGradient>`;
  const rg = (id, c, cx = .45, cy = .38) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r=".7"><stop offset="0" stop-color="${c[0]}"/><stop offset=".6" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient>`;
  return `<defs>${lg('kPitMaroon', ['#4A0A14', '#7A1A2A', '#A0304A'])}${lg('kPitBlack', ['#0E0608', '#2A0E14', '#4A1820'])}${lg('kPitSaffron', ['#B8460A', '#E8701A', '#FF9A3A'])}
    ${rg('kMuzzle', ['#D8B48C', '#B88E66', '#8A6644'])}${rg('kMuzzleOld', ['#F4EEE4', '#D8CEC2', '#A89C90'])}${rg('kPeach', ['#FFE2C8', '#F6C6A0', '#D89C74'])}${rg('kPeach2', ['#FFEEDC', '#FAD4B4', '#E0AA82'])}
    ${rg('kManeOld', ['#F2EEE8', '#C8C0B6', '#8A8278'], .5, .3)}${rg('kMane', ['#5A3A26', '#3A2416', '#1E120A'], .5, .3)}
    ${rg('kIrisAmber', ['#E8A040', '#9A5A1A', '#3A1E08'])}${rg('kIrisRed', ['#C84A2A', '#6A1A0A', '#200604'])}
    <linearGradient id="kSteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5A6270"/><stop offset=".45" stop-color="#E8EEF6"/><stop offset=".6" stop-color="#B8C2D0"/><stop offset="1" stop-color="#4A5260"/></linearGradient>
    ${rg('kUmb', ['#F2C870', '#C8902E', '#7A4E12'], .5, .2)}${rg('kHeroAura', ['#FFF2C8', '#FFC850', '#FF9A20'], .5, .5)}
    <radialGradient id="kDarkAura"><stop offset="0" stop-color="#8A0A1A" stop-opacity=".55"/><stop offset=".55" stop-color="#3A0410" stop-opacity=".3"/><stop offset="1" stop-color="#1A0008" stop-opacity="0"/></radialGradient></defs>`;
}

// tufted fur outline around an ellipse
function furRing(cx, cy, rx, ry, n, amp, seed, fill, sw = 2.6, stroke = KOL) {
  const r = rng(seed), pt = (a, k) => `${r1(cx + (rx + k) * Math.cos(a))},${r1(cy + (ry + k) * Math.sin(a))}`;
  let d = `M${pt(0, 0)}`;
  for (let i = 0; i < n; i++) {
    const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n, da = b - a, k = amp * (.65 + .55 * r());
    d += ` Q${pt(a + da * .25, k * .7)} ${pt(a + da * .62, k)} Q${pt(a + da * .7, k * .2)} ${pt(b, 0)}`;
  }
  return P(d + 'Z', fill, sw, stroke);
}
// fur strands inside a patch, for texture
function furStrokes(cx, cy, rx, ry, n, seed, col, op = .45, w = 2) {
  const r = rng(seed); let d = '';
  for (let i = 0; i < n; i++) { const a = r() * Math.PI * 2, rr = Math.sqrt(r()), x = cx + Math.cos(a) * rx * rr, y = cy + Math.sin(a) * ry * rr, len = 8 + r() * 10, ang = Math.atan2(y - cy, x - cx) * .4 + Math.PI / 2;
    d += `M${r1(x)},${r1(y)} q${r1(Math.cos(ang) * len * .5 + 3)},${r1(Math.sin(ang) * len * .5)} ${r1(Math.cos(ang) * len)},${r1(Math.sin(ang) * len)} `; }
  return L(d, col, w, op);
}
// almond eye: side -1 / 1, centred at (side*dx, y)
function heroEye(dx, y, side, o = {}) {
  const u = 'he' + (UID++), sy = Math.max(.07, 1 - Math.max(o.bl || 0, o.lid || 0)), s = o.w || 1;
  const shape = 'M-14,2 C-8,-10 8,-12 17,-3 C8,6 -6,7 -14,2Z';
  return `<g transform="translate(${r1(side * dx)},${y}) scale(${r1(side * s * 100) / 100},${s})">
    <clipPath id="${u}"><path d="${shape}" transform="scale(1,${r1(sy * 100) / 100})"/></clipPath>
    <g transform="scale(1,${r1(sy * 100) / 100})">${P(shape, o.white || '#FCF8F0', 1.2, '#2a1a30')}</g>
    <g clip-path="url(#${u})"><circle cx="1.5" cy="-1.5" r="${o.ir || 7.8}" fill="${o.iris || 'url(#kIris)'}"/><circle cx="1.5" cy="-1.5" r="3.6" fill="#050203"/><circle cx="4.4" cy="-4.6" r="2.4" fill="#fff"/><circle cx="-1" cy="2" r="1.1" fill="#fff" opacity=".85"/>${L('M-14,-6 C-6,-11 8,-12 17,-6', '#000', 3, .3)}</g>
    ${L(`M-15,2 C-8,${r1(-10 * sy)} 8,${r1(-12 * sy)} 17,${r1(-3 * sy)} Q22,${r1(-5 * sy)} 26,${r1(-10 * sy)}`, '#07030A', o.liner || 3.4)}
    ${L('M-12,4 C-4,8 8,7 16,0', '#07030A', 1.4, .55)}</g>`;
}

// ---------- props ----------
function gadaK(t, w, s = 1) {
  const x = w[0] + 4, hy = -975;
  return `<g transform="translate(${x},${w[1] + 22}) scale(${s}) translate(${-x},${-(w[1] + 22)})">
    <rect x="${x - 10}" y="-905" width="20" height="580" rx="8" fill="url(#kGoldH)" stroke="#5a3606" stroke-width="2.5"/>${[-840, -660, -420].map(y => `<rect x="${x - 14}" y="${y}" width="28" height="14" rx="5" fill="url(#kGold)" stroke="#5a3606" stroke-width="2"/>`).join('')}
    <circle cx="${x}" cy="-322" r="15" fill="url(#kGold)" stroke="#5a3606" stroke-width="2.5"/>
    <circle cx="${x}" cy="${hy}" r="130" fill="url(#kAura)" opacity=".35"/>
    <path d="M${x - 26},-900 L${x + 26},-900 L${x + 18},-918 L${x - 18},-918Z" fill="url(#kGoldH)" stroke="#5a3606" stroke-width="2"/>
    <ellipse cx="${x}" cy="${hy}" rx="72" ry="86" fill="url(#kGold)" stroke="#5a3606" stroke-width="3"/>
    ${[48, 24].map(rx => `<ellipse cx="${x}" cy="${hy}" rx="${rx}" ry="86" fill="none" stroke="#8a5a0c" stroke-width="3"/>`).join('')}
    <rect x="${x - 73}" y="${hy - 10}" width="146" height="20" rx="8" fill="url(#kGoldH)" stroke="#5a3606" stroke-width="2"/>${[-40, 0, 40].map(dx => `<circle cx="${x + dx}" cy="${hy}" r="${dx ? 6 : 9}" fill="url(#kGem)" stroke="#5a3606" stroke-width="1.5"/>`).join('')}
    ${L(`M${x - 40},${hy - 60} Q${x - 52},${hy - 10} ${x - 44},${hy + 40}`, '#FFF6C8', 6, .6)}
    <path d="M${x - 16},${hy - 84} L${x},${hy - 128} L${x + 16},${hy - 84}Z" fill="url(#kGold)" stroke="#5a3606" stroke-width="2.5"/><circle cx="${x}" cy="${hy - 132}" r="7" fill="url(#kGem)"/></g>
    ${handFlute(x, w[1] + 22, .82, -90)}`;
}
function swordK(t, w) {
  const x = w[0] + 2;
  return `${P(`M${x - 9},-500 C${x - 16},-760 ${x + 8},-990 ${x + 70},-1160 C${x + 44},-970 ${x + 24},-760 ${x + 13},-500Z`, 'url(#kSteel)', 2.5, '#1A1C24')}${L(`M${x + 2},-520 C${x - 2},-760 ${x + 20},-980 ${x + 64},-1140`, '#FFFFFF', 2, .7)}
    <rect x="${x - 36}" y="-512" width="74" height="16" rx="6" fill="url(#kGoldH)" stroke="#5a3606" stroke-width="2"/><circle cx="${x - 38}" cy="-504" r="8" fill="url(#kGem)"/><circle cx="${x + 40}" cy="-504" r="8" fill="url(#kGem)"/>
    <rect x="${x - 8}" y="-496" width="18" height="70" rx="5" fill="#2A1010" stroke="#0A0404" stroke-width="2"/><circle cx="${x + 1}" cy="-414" r="12" fill="url(#kGold)" stroke="#5a3606" stroke-width="2"/>
    ${handFlute(x + 1, w[1] + 18, .82, -90)}`;
}
function umbrellaK(t, w) {
  const x = w[0] + 4, cx = 40, cy = -1290, sw = Math.sin(t * 1.2) * 2;
  let ribs = '', fringe = '';
  for (let i = 0; i <= 8; i++) { const k = i / 8, ex = cx - 210 + 420 * k, ey = cy + 70 - Math.sin(k * Math.PI) * 10; ribs += L(`M${cx},${cy - 110} Q${r1((cx + ex) / 2)},${r1(cy - 90 + Math.abs(k - .5) * 40)} ${r1(ex)},${r1(ey)}`, '#7A4E12', 2.5, .8);
    if (i < 8) fringe += `<path d="M${r1(ex)},${r1(ey)} q26,${r1(18 + sw)} 52,0" fill="none" stroke="#D41A2A" stroke-width="5"/>`; }
  return `${L(`M${x},${w[1] + 60} L${cx},${cy - 100}`, '#5A3410', 12)}${L(`M${x},${w[1] + 60} L${cx},${cy - 100}`, '#B87A3A', 7)}
    ${P(`M${cx - 214},${cy + 72} Q${cx - 150},${cy - 70} ${cx},${cy - 112} Q${cx + 150},${cy - 70} ${cx + 214},${cy + 72} Q${cx},${cy + 50} ${cx - 214},${cy + 72}Z`, 'url(#kUmb)', 3, '#5a3606')}${ribs}${fringe}
    <circle cx="${cx}" cy="${cy - 118}" r="12" fill="url(#kGold)" stroke="#5a3606" stroke-width="2"/>${handFlute(x, w[1] + 22, .82, -90)}`;
}

// ---------- Jambavan ji: bear-king (Riksharaj), son of Brahma ji ----------
function bearHead(t, o, old) {
  const bl = blinkK(t, 2), fur = 'url(#kFace)', brow = old ? '#F2EEE8' : '#24140A';
  const ears = [-1, 1].map(s => `<circle cx="${s * 62}" cy="-966" r="27" fill="${fur}" stroke="${KOL}" stroke-width="3"/><circle cx="${s * 62}" cy="-963" r="14" fill="${old ? '#A88878' : '#8A5A44'}"/>`).join('');
  const back = `${furRing(0, -880, 96, 98, 24, 16, 11, old ? 'url(#kManeOld)' : 'url(#kMane)')}${furStrokes(0, -860, 80, 80, 30, 4, old ? '#8A8278' : '#120A04', .5)}${ears}`;
  const beard = old ? (() => { let d = 'M-50,-862 C-56,-830 -46,-800 -32,-784'; const n = 8; for (let i = 0; i <= n; i++) { const x = -32 + 64 * i / n, y = -784 + (i % 2 ? 26 : 0) + Math.sin(i / n * Math.PI) * 34; d += ` L${r1(x)},${r1(y)}`; }
    return P(d + ' C46,-800 56,-830 50,-862 Q0,-838 -50,-862Z', 'url(#kManeOld)', 2.4, '#8A8278') + L('M-26,-830 Q-22,-800 -14,-770 M0,-834 L0,-756 M26,-830 Q22,-800 14,-770 M-40,-836 Q-38,-810 -30,-790 M40,-836 Q38,-810 30,-790', '#A8A096', 2, .7); })() : '';
  const face = `${furRing(0, -903, 70, 66, 20, 10, 5, fur)}${furStrokes(0, -920, 54, 34, 18, 9, old ? '#A8988C' : '#22140A', .4)}
    ${L('M-50,-934 Q-30,-950 -10,-940 M50,-934 Q30,-950 10,-940', '#1A0E06', 3, .35)}
    ${beard}
    ${[-1, 1].map(s => heroEye(25, -912, s, { bl, lid: .26, iris: 'url(#kIrisAmber)', w: .86, white: '#F2E6D6' })).join('')}
    ${[-1, 1].map(s => P(`M${s * 7},-926 C${s * 16},-940 ${s * 38},-944 ${s * 52},-930 C${s * 44},-934 ${s * 32},-933 ${s * 22},-926 C${s * 16},-922 ${s * 10},-922 ${s * 7},-926Z`, brow, 1.4, old ? '#9A9288' : '#05030A')).join('')}
    ${old ? [-1, 1].map(s => L(`M${s * 12},-898 Q${s * 25},-892 ${s * 38},-899 M${s * 40},-918 q${s * 6},4 ${s * 8},10`, '#2A1E16', 1.6, .55)).join('') : ''}
    ${P('M-38,-894 C-50,-872 -48,-846 -30,-835 Q0,-824 30,-835 C48,-846 50,-872 38,-894 Q0,-908 -38,-894Z', old ? 'url(#kMuzzleOld)' : 'url(#kMuzzle)', 2.6)}
    <ellipse cx="-14" cy="-878" rx="14" ry="7" fill="#FFFFFF" opacity=".18"/>
    ${P('M-19,-888 C-21,-876 -10,-867 0,-867 C10,-867 21,-876 19,-888 C12,-896 -12,-896 -19,-888Z', '#140C08', 2, '#05030A')}<ellipse cx="-6" cy="-886" rx="7" ry="3" fill="#7A6A62" opacity=".75"/>
    ${L('M-8,-874 q-3,3 -6,2 M8,-874 q3,3 6,2', '#3A2A22', 1.6, .8)}
    ${L('M0,-867 L0,-855 M-19,-851 Q-9,-845 0,-855 Q9,-845 19,-851', '#2A1810', 2.6)}
    ${P('M-6,-934 Q0,-962 6,-934 L3,-934 Q0,-954 -3,-934Z', '#FFF2C8', 1, '#C8A040')}<path d="M0,-937 L0,-956" stroke="#D41A2A" stroke-width="3"/>
    <g transform="translate(0,-966)">${P('M-54,6 L-50,-26 L-32,-14 L-18,-44 L0,-22 L18,-44 L32,-14 L50,-26 L54,6Z', 'url(#kGold)', 3, '#5a3606')}<rect x="-58" y="-4" width="116" height="16" rx="6" fill="url(#kGoldH)" stroke="#5a3606" stroke-width="2"/>
      ${[-36, -18, 18, 36].map(x => `<circle cx="${x}" cy="4" r="3.6" fill="#FFF6D8"/>`).join('')}<path d="M0,-30 l10,14 -10,14 -10,-14Z" fill="url(#kGem)" stroke="#5a3606" stroke-width="1.5"/><circle cx="-18" cy="-44" r="5" fill="url(#kEm)"/><circle cx="18" cy="-44" r="5" fill="url(#kEm)"/></g>`;
  return { back, front: face };
}
function bearChest(old) {
  const col = old ? 'url(#kManeOld)' : 'url(#kMuzzle)', st = old ? '#8A8278' : '#5A3A22';
  let d = 'M-92,-806 Q0,-780 92,-806 C98,-760 86,-720 66,-690'; const n = 10;
  for (let i = 0; i <= n; i++) { const k = i / n, x = 66 - 132 * k, y = -690 + Math.sin(k * Math.PI) * 60 + (i % 2 ? 18 : 0); d += ` L${r1(x)},${r1(y)}`; }
  return P(d + ' C-86,-720 -98,-760 -92,-806Z', col, 2.4, st) + furStrokes(0, -730, 60, 46, 26, 8, st, .55);
}
const bearClaws = [1, -1].map(sx => `<g transform="scale(${sx},1)">${[-96, -86, -76, -66].map((x, i) => `<path d="M${x - 4},${4 - i} q-9,1 -12,7 q8,-1 13,-3Z" fill="#F4EADA" stroke="#3a2a1a" stroke-width="1.2"/>`).join('')}</g>`).join('');
function JAMBAVAN(t, o = {}) {
  const old = o.old !== false;
  const shoulders = [-1, 1].map(s => furRing(s * 128, -778, 46, 36, 12, 10, 30 + s, 'url(#kSkin)') + furStrokes(s * 128, -780, 34, 24, 10, 31 + s, old ? '#A8988C' : '#9A7458', .45)).join('');
  const prop = (t2, w) => shoulders + (o.gada === false ? handRelax(w[0], w[1] + 16, .82, -4) : gadaK(t2, w, 1.05));
  const svg = withOpt({ crown: false, feather: false, flute: false, garland: false, shawl: true, tilak: false, head: (t2, o2) => bearHead(t2, o2, old), prop, extraChest: bearChest(old) + rudMala, extraFeet: bearClaws },
    () => krishnaHD(t, { pose: o.pose || 'abhaya', look: o.look || 0 }));
  return rim(`<g transform="scale(1.14,1)">${reskin(svg, old ? 'bearOld' : 'bear', { kPit: 'kPitMaroon' })}</g>`);
}

// ---------- Hanuman ji (locked: creamy-ivory fur, peach muzzle, black top knot under gold crown) ----------
function vanaraHead(t, o, opt = {}) {
  const bl = blinkK(t, opt.seed || 5), fur = 'url(#kFace)', crown = opt.crown !== false, hair = '#120C1E';
  const ears = [-1, 1].map(s => `<ellipse cx="${s * 70}" cy="-898" rx="19" ry="25" fill="${fur}" stroke="${KOL}" stroke-width="2.6"/><ellipse cx="${s * 71}" cy="-897" rx="10" ry="15" fill="${opt.mask || 'url(#kPeach)'}"/>`).join('');
  const knot = crown ? `${P('M-26,-1000 C-30,-1040 -12,-1062 0,-1062 C12,-1062 30,-1040 26,-1000Z', hair, 2.4)}${curl(-10, -1034, 9, 1)}${curl(10, -1032, 9, -1)}${curl(0, -1052, 8, 1)}` : '';
  const back = `${knot}${furRing(0, -894, 80, 84, 22, 11, opt.seed || 7, fur)}${ears}`;
  const mask = opt.mask || 'url(#kPeach)', jaw = opt.jaw || 'url(#kPeach2)';
  const front = `${furRing(0, -902, 64, 66, 18, 8, (opt.seed || 7) + 3, fur)}
    ${P('M-50,-928 C-63,-904 -59,-876 -43,-862 C-35,-854 -31,-847 -23,-843 L23,-843 C31,-847 35,-854 43,-862 C59,-876 63,-904 50,-928 C38,-942 16,-938 0,-926 C-16,-938 -38,-942 -50,-928Z', mask, 2.2, '#A8705A')}
    ${P('M-33,-868 C-46,-848 -36,-818 0,-811 C36,-818 46,-848 33,-868 C14,-861 -14,-861 -33,-868Z', jaw, 2.4, '#A8705A')}${L('M-14,-822 Q0,-816 14,-822', '#C8906A', 2, .6)}
    ${L('M0,-902 L0,-884', '#D8A888', 2.2, .6)}${P('M-10,-881 Q0,-872 10,-881 Q0,-877 -10,-881Z', '#B8806A', 1.2, '#7A4A3A')}<circle cx="-5" cy="-877" r="2.2" fill="#6A3A2A"/><circle cx="5" cy="-877" r="2.2" fill="#6A3A2A"/>
    ${L('M-21,-850 Q0,-837 21,-850', '#7A3A2A', 2.6)}${L('M-23,-853 q-3,3 -2,6 M23,-853 q3,3 2,6', '#A8705A', 1.6, .7)}
    ${[-1, 1].map(s => heroEye(21, -905, s, { bl, lid: opt.lid || .08, w: .95 })).join('')}
    ${L('M-38,-924 Q-24,-934 -8,-925 M38,-924 Q24,-934 8,-925', '#3A2414', 3.6)}
    ${crown ? `${P('M-58,-934 C-44,-962 44,-962 58,-934 Q30,-948 0,-946 Q-30,-948 -58,-934Z', hair, 2)}
      ${P('M-6,-926 Q0,-952 6,-926 L3,-926 Q0,-946 -3,-926Z', '#FF6A1A', 1, '#A82A0A')}<path d="M0,-929 L0,-948" stroke="#D41A2A" stroke-width="3"/>
      <g transform="translate(0,-950)">${P('M-58,6 L-52,-30 Q-42,-44 -32,-42 L-22,-68 L0,-100 L22,-68 L32,-42 Q42,-44 52,-30 L58,6Z', 'url(#kGold)', 3, '#5a3606')}
        ${L('M-54,-14 Q0,-28 54,-14 M-30,-46 Q0,-56 30,-46', '#8a5a0c', 3)}<rect x="-62" y="-6" width="124" height="16" rx="6" fill="url(#kGoldH)" stroke="#5a3606" stroke-width="2"/>
        ${[-40, -20, 20, 40].map(x => `<circle cx="${x}" cy="2" r="3.8" fill="#FFF6D8"/>`).join('')}<path d="M0,-62 l13,18 -13,20 -13,-20Z" fill="url(#kGem)" stroke="#5a3606" stroke-width="2"/><circle cx="0" cy="-104" r="8" fill="url(#kGold)" stroke="#5a3606" stroke-width="2"/>
        <circle cx="-30" cy="-22" r="5" fill="url(#kEm)"/><circle cx="30" cy="-22" r="5" fill="url(#kEm)"/></g>
      ${[-1, 1].map(s => `<circle cx="${s * 72}" cy="-870" r="9" fill="url(#kGold)" stroke="#5a3606" stroke-width="1.6"/><path d="M${s * 72},-862 c-12,6 -12,22 0,28 c12,-6 12,-22 0,-28Z" fill="url(#kGold)" stroke="#5a3606" stroke-width="1.6"/><circle cx="${s * 72}" cy="-848" r="4" fill="url(#kGem)"/>`).join('')}`
      : `${furStrokes(0, -950, 40, 14, 10, 3, '#3A2410', .5)}`}`;
  return { back, front };
}
function tailV(t, side = -1, fill = 'url(#kSkin)') {
  const w = Math.sin(t * 1.3) * 18, s = side;
  const d = `M${s * 60},-480 C${s * 230},-470 ${s * (310 + w * .3)},-640 ${s * (270 + w)},-840 C${s * (240 + w)},-980 ${s * (150 + w)},-1010 ${s * (120 + w * 1.2)},-960`;
  return `${L(d, KOL, 33)}${L(d, fill, 27)}${L(d, '#FFFFFF', 6, .25)}${furRing(s * (120 + w * 1.2), -960, 14, 16, 8, 9, 12, fill, 2.2)}`;
}
const hanumanChest = rudMala + L('M-112,-760 Q-60,-680 -8,-718 M112,-760 Q60,-680 8,-718', '#B0946A', 5, .5) + L('M-26,-640 Q-14,-634 -4,-640 M26,-640 Q14,-634 4,-640 M-24,-604 Q-14,-598 -4,-604 M24,-604 Q14,-598 4,-604', '#B0946A', 3, .45)
  + [-1, 1].map(s => furRing(s * 126, -780, 40, 30, 11, 7, 40 + s, 'url(#kSkin)', 2.2)).join('');
// o: pose, look, gada (false = empty hand), bowl (oil katori in the left hand), bulk (default 1.24 heroic build)
function HANUMAN(t, o = {}) {
  const prop = o.bowl ? (t2, w) => `<g transform="translate(${w[0] - 6},${w[1] - 6})">${typeof katori === 'function' ? katori(.62, 1, t2) : ''}</g>${handFlute(w[0], w[1] + 20, .9, -90)}`
    : o.gada === false ? null : (t2, w) => gadaK(t2, w, 1.12);
  const svg = withOpt({ crown: false, feather: false, flute: false, garland: false, shawl: false, tilak: false, bulk: o.bulk || 1.42, head: (t2, o2) => vanaraHead(t2, o2, { seed: 5 }), prop, extraChest: hanumanChest },
    () => krishnaHD(t, { pose: o.pose || 'abhaya', look: o.look || 0 }));
  return rim(`<g transform="scale(1.04,1)">${reskin(tailV(t, -1), 'ivory')}${reskin(svg, 'ivory', { kPit: 'kPitRed' })}</g>`);
}
// vanara sena: same head, no crown, warm brown fur
function VANARA(t, o = {}) {
  const seed = o.seed || 1;
  const svg = withOpt({ crown: false, feather: false, flute: false, garland: false, shawl: false, tilak: false, head: (t2, o2) => vanaraHead(t2 + seed, o2, { crown: false, seed: 20 + seed, mask: 'url(#kMuzzle)', jaw: 'url(#kMuzzle)' }), extraChest: rudMala },
    () => krishnaHD(t, { pose: o.pose || 'namaste', look: o.look || 0 }));
  return `${reskin(tailV(t + seed, seed % 2 ? -1 : 1), 'vanara')}${reskin(svg, 'vanara', { kPit: seed % 2 ? 'kPitCream' : 'kPitSaffron' })}`;
}

// ---------- Ravan (ten heads, Shiva-bhakt tripundra; menacing, never gory) ----------
const ravanHair = len => P(`M-60,-930 C-92,-880 -98,${-len - 30} -90,${-len} L90,${-len} C98,${-len - 30} 92,-880 60,-930Z`, '#0A0608', 2.4);
function ravanFace(hair) {
  const H = '#0A0608';
  return `${hair ? ravanHair(830) : ''}
    ${P('M-55,-914 C-56,-884 -50,-862 -36,-848 C-24,-838 -12,-834 0,-834 C12,-834 24,-838 36,-848 C50,-862 56,-884 55,-914 C54,-948 30,-964 0,-964 C-30,-964 -54,-948 -55,-914Z', 'url(#kFace)')}
    ${P('M30,-940 C50,-922 54,-890 46,-864 C40,-852 30,-844 18,-838 C34,-856 42,-880 40,-906 C38,-924 34,-934 30,-940Z', '#16306E', 0, 'none', 'opacity=".35"')}
    <ellipse cx="-57" cy="-896" rx="8" ry="15" fill="#2E58B8" stroke="${KOL}" stroke-width="2"/><ellipse cx="57" cy="-896" rx="8" ry="15" fill="#2E58B8" stroke="${KOL}" stroke-width="2"/>
    ${[-1, 1].map(s => heroEye(21, -903, s, { lid: .34, iris: 'url(#kIrisRed)', liner: 4.2 })).join('')}
    ${[-1, 1].map(s => P(`M${s * 5},-916 L${s * 44},-934 L${s * 49},-925 L${s * 8},-909Z`, H, 1)).join('')}
    ${L('M-4,-912 C-5,-898 -6,-886 -9,-874', '#16306E', 2.4, .6)}${L('M-10,-874 Q0,-866 10,-874', '#16306E', 2.4, .8)}
    ${P('M-47,-874 C-47,-846 -30,-826 0,-818 C30,-826 47,-846 47,-874 C40,-856 26,-844 0,-842 C-26,-844 -40,-856 -47,-874Z', H, 1.2)}
    ${[-1, 1].map(s => P(`M${s * 2},-866 C${s * 14},-875 ${s * 34},-873 ${s * 47},-860 C${s * 54},-851 ${s * 50},-840 ${s * 41},-844 C${s * 37},-856 ${s * 20},-860 ${s * 2},-857Z`, H, 1.2)).join('')}
    ${L('M-12,-851 Q0,-849 12,-853', '#3A0E10', 2.4)}
    ${L('M-26,-954 Q0,-958 26,-954 M-28,-947 Q0,-951 28,-947 M-26,-940 Q0,-944 26,-940', '#F4F0E8', 3)}<circle cx="0" cy="-947" r="4" fill="#D41A2A"/>
    <g transform="translate(0,-960)">${P('M-62,4 L-56,-38 L-40,-48 L-34,-88 L-18,-98 L-10,-146 L0,-184 L10,-146 L18,-98 L34,-88 L40,-48 L56,-38 L62,4Z', 'url(#kGold)', 3, '#5a3606')}
      ${L('M-56,-36 Q0,-52 56,-36 M-36,-86 Q0,-98 36,-86 M-16,-128 Q0,-134 16,-128', '#8a5a0c', 3)}<rect x="-66" y="-6" width="132" height="16" rx="6" fill="url(#kGoldH)" stroke="#5a3606" stroke-width="2"/>
      <path d="M0,-80 l12,18 -12,20 -12,-20Z" fill="url(#kGem)" stroke="#5a3606" stroke-width="2"/>${[-40, 40].map(x => `<circle cx="${x}" cy="-20" r="7" fill="url(#kGem)"/>`).join('')}<circle cx="0" cy="-130" r="6" fill="url(#kGem)"/><circle cx="0" cy="-188" r="8" fill="url(#kGold)" stroke="#5a3606" stroke-width="2"/></g>
    ${[-1, 1].map(s => `<circle cx="${s * 60}" cy="-866" r="15" fill="none" stroke="url(#kGold)" stroke-width="6"/>`).join('')}`;
}
function ravanHeads(t) {
  const sides = [[-1, 4], [1, 5]]; let heads = '';
  for (let i = 5; i >= 1; i--) for (const [s, n] of sides) if (i <= n) {
    const sc = [0, .76, .67, .59, .52, .46][i], x = s * [0, 112, 200, 278, 346, 406][i], dy = i * 10 + Math.sin(t * 1.4 + i * 1.3 + s) * 3;
    heads += `<g transform="translate(${x},${r1(dy)}) translate(0,-900) scale(${sc}) translate(0,900)" opacity="${r1((1 - i * .06) * 100) / 100}">${ravanFace('short')}</g>`;
  }
  return { back: ravanHair(730), front: heads + ravanFace(false) };
}
const ravanArmour = `${P('M-112,-786 Q0,-704 112,-786 L98,-624 Q0,-592 -98,-624Z', 'url(#kArmour)', 2.6)}${L('M-112,-786 Q0,-704 112,-786 M-98,-624 Q0,-592 98,-624', 'url(#kGoldH)', 7)}
  ${[-60, 0, 60].map(x => `<circle cx="${x}" cy="${x ? -688 : -672}" r="${x ? 10 : 15}" fill="url(#kGem)" stroke="url(#kGold)" stroke-width="4"/>`).join('')}${L('M-80,-740 Q0,-680 80,-740', '#C8A040', 2.5, .7)}`;
function RAVAN(t, o = {}) {
  const svg = withOpt({ crown: false, feather: false, flute: false, garland: false, shawl: true, tilak: false, head: t2 => ravanHeads(t2), prop: (t2, w) => swordK(t2, w), extraChest: ravanArmour },
    () => krishnaHD(t, { pose: o.pose || 'relaxed', look: o.look || 0 }));
  return `<circle cx="0" cy="-760" r="700" fill="url(#kDarkAura)" opacity="${r1((.75 + .2 * Math.sin(t * 2)) * 100) / 100}"/>${reskin(svg, 'ravan', { kPit: 'kPitBlack', kShawl: 'kRobe' })}`;
}

// ---------- Vaman ji (boy brahmin with chhatri) and asuras ----------
function VAMAN(t, o = {}) {
  const svg = withOpt({ crown: false, topknot: true, feather: false, garland: false, shawl: false, flute: false, headScale: 1.62, prop: (t2, w) => umbrellaK(t2, w), extraChest: rudMala },
    () => krishnaHD(t, { pose: o.pose || 'abhaya', look: o.look || 0 }));
  return rim(reskin(svg, 'krishna', { kPit: 'kPitWhite', kRed: 'kPitCream' }));
}
function ASURA(t, o = {}) {
  const svg = withOpt({ crown: false, feather: false, flute: false, garland: false, shawl: false, tilak: false }, () => krishnaHD(t, { pose: o.pose || 'namaste', look: o.look || 0, smile: -2 }));
  return reskin(svg, 'asura', { kPit: 'kRobe' });
}
