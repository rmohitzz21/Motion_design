// ---------- Puri Jagannath / Nabakalevar cast (Nov 2026) ----------
// Murtis (Jagannath, Balabhadra, Subhadra, Sudarshan, Maa Mangala) are darshan forms: drawn with reverence, NEVER animated (only light/flowers/diyas move).
Object.assign(SKINS, {
  odia: { g: ['#6E4024', '#9A6038', '#B47A50', '#764628'], f: ['#C08A5A', '#9E6A3E', '#704424'], ear: '#8E5A32', toe: '#A87048', sh: '#40220E', hl: '#E0AE80' },
  sabara: { g: ['#3E2616', '#603C22', '#7A5034', '#462C1A'], f: ['#86603E', '#664428', '#422818'], ear: '#5A3A22', toe: '#6E4A2E', sh: '#22140A', hl: '#B08A64' },
});
function jgdefs() {
  const lg = (id, c) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${c[0]}"/><stop offset=".3" stop-color="${c[1]}"/><stop offset=".55" stop-color="${c[2]}"/><stop offset=".8" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[0]}"/></linearGradient>`;
  const rg = (id, c, cx = .4, cy = .32) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r=".78"><stop offset="0" stop-color="${c[0]}"/><stop offset=".55" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient>`;
  return `<defs>${rg('jgBlack', ['#3A3C52', '#121320', '#040408'])}${rg('jgWhite', ['#FFFFFF', '#F2EEE4', '#C8C2B4'])}${rg('jgYellow', ['#FFF0A0', '#F6C430', '#C88A10'])}${rg('jgRed', ['#FF7A5A', '#D2241A', '#7A0A08'])}
    ${lg('jgSilkRed', ['#7A0A14', '#C8182A', '#F0404A'])}${lg('jgSilkYellow', ['#B87A08', '#F2B81E', '#FFE070'])}${lg('jgSilkGreen', ['#0A4A2A', '#168A4A', '#3ABA6A'])}${lg('jgSilkBlue', ['#0A2A6A', '#1A5AB8', '#4A8AE8'])}${lg('jgSilkPink', ['#8A1A4A', '#D8407A', '#FF8AB0'])}
    ${lg('kSareeGreen', ['#0E4A28', '#1E7A40', '#3EA860'])}${lg('kSareeRed', ['#7A0A14', '#B8182A', '#E04A4A'])}${lg('kPitOchre', ['#8A4A10', '#C87A1E', '#E8A040'])}
    <linearGradient id="jgWood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3A2410"/><stop offset=".4" stop-color="#6E4A26"/><stop offset=".7" stop-color="#8A5E34"/><stop offset="1" stop-color="#3E2812"/></linearGradient>
    <linearGradient id="jgBark" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1E1610"/><stop offset=".45" stop-color="#4A3A2A"/><stop offset=".7" stop-color="#5E4A36"/><stop offset="1" stop-color="#241A12"/></linearGradient>
    <linearGradient id="jgStone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C8B89A"/><stop offset=".5" stop-color="#9A8A70"/><stop offset="1" stop-color="#5E5242"/></linearGradient>
    <linearGradient id="jgTemple" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7A6A58"/><stop offset=".45" stop-color="#E8DCC4"/><stop offset=".7" stop-color="#C8B89C"/><stop offset="1" stop-color="#6A5A48"/></linearGradient>
    <linearGradient id="jgTempleN" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#14122A"/><stop offset=".45" stop-color="#3A3660"/><stop offset=".7" stop-color="#2A2848"/><stop offset="1" stop-color="#100E22"/></linearGradient>
    <linearGradient id="jgOchre" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2D29A"/><stop offset="1" stop-color="#D8A866"/></linearGradient>
    <linearGradient id="jgIron" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3A3E48"/><stop offset=".5" stop-color="#9AA0AC"/><stop offset="1" stop-color="#2A2C34"/></linearGradient>
    <radialGradient id="jgPadartha"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".3" stop-color="#FFF4C0" stop-opacity=".9"/><stop offset=".7" stop-color="#FFC040" stop-opacity=".35"/><stop offset="1" stop-color="#FF9A00" stop-opacity="0"/></radialGradient></defs>`;
}

// ---------- murti parts ----------
const marigold = (x, y, r = 12, c = '#FF9A1E') => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${c}" stroke="#A8520A" stroke-width="1.4"/><circle cx="${f(x - r * .25)}" cy="${f(y - r * .25)}" r="${f(r * .35)}" fill="#FFD25A"/>`;
function garlandU(x1, x2, yTop, drop, n = 26, seed = 1) {
  let s = ''; for (let i = 0; i <= n; i++) { const k = i / n, x = lerp(x1, x2, k), y = yTop + Math.sin(k * Math.PI) * drop; s += i % 4 === 2 ? `<path d="M${f(x - 8)},${f(y)} q8,-14 16,0 q-8,14 -16,0Z" fill="#2E8A3A" stroke="#14501E" stroke-width="1.2"/>` : marigold(x, y, 12, (i + seed) % 3 ? '#FF9A1E' : '#FFC23A'); }
  return s;
}
function silkDrape(w0, w1, top, fill, border = 'url(#kGoldH)') {
  return `${P(`M${-w0},${top} C${-w0 - 10},${top + 160} ${-w1 + 10},${-120} ${-w1},0 L${w1},0 C${w1 - 10},-120 ${w0 + 10},${top + 160} ${w0},${top}Z`, fill, 3, '#2a1006')}
    ${L(`M${-w1 + 6},-14 L${w1 - 6},-14`, border, 14)}${L(`M${-w0 + 4},${top + 10} L${w0 - 4},${top + 10}`, border, 10)}
    ${[-.5, 0, .5].map(k => L(`M${f(k * w0)},${top + 20} Q${f(k * (w0 + w1) / 2 + 6)},${f(top / 2)} ${f(k * w1)},-24`, '#000', 3, .18)).join('')}
    ${[...Array(5)].map((_, i) => { const k = (i - 2) / 2.4; return `<circle cx="${f(k * w1 * .8)}" cy="-46" r="7" fill="url(#kGold)" opacity=".85"/>`; }).join('')}`;
}
// big round Jagannath eye; ovalX >1 for Balabhadra's elongated eye
function jgEye(x, y, r, ovalX = 1) {
  return `<g transform="translate(${x},${y}) scale(${ovalX},1)"><circle r="${r + 10}" fill="#05050A"/><circle r="${r}" fill="#FFFFFF" stroke="#D4141E" stroke-width="${f(r * .2)}"/>
    <circle r="${f(r * .44)}" fill="#05050A"/><circle cx="${f(-r * .16)}" cy="${f(-r * .18)}" r="${f(r * .12)}" fill="#FFFFFF"/><circle cx="${f(r * .14)}" cy="${f(r * .14)}" r="${f(r * .05)}" fill="#FFFFFF" opacity=".8"/></g>`;
}
function jgCrown(w, h, gem = 'url(#kGem)') {
  return `${P(`M${-w},0 L${-w * .9},${-h * .45} Q${-w * .6},${-h * .62} ${-w * .5},${-h * .5} L${-w * .3},${-h * .82} Q${-w * .12},${-h * .9} 0,${-h} Q${w * .12},${-h * .9} ${w * .3},${-h * .82} L${w * .5},${-h * .5} Q${w * .6},${-h * .62} ${w * .9},${-h * .45} L${w},0Z`, 'url(#kGold)', 3, '#5a3606')}
    ${L(`M${-w * .9},${-h * .3} Q0,${-h * .42} ${w * .9},${-h * .3} M${-w * .4},${-h * .62} Q0,${-h * .72} ${w * .4},${-h * .62}`, '#8a5a0c', 3)}
    <path d="M0,${-h * .62} l${w * .1},${h * .14} -${w * .1},${h * .16} -${w * .1},-${h * .16}Z" fill="${gem}" stroke="#5a3606" stroke-width="2"/>
    ${[-.62, .62].map(k => `<circle cx="${f(k * w)}" cy="${f(-h * .3)}" r="${f(w * .06)}" fill="url(#kEm)"/>`).join('')}<circle cx="0" cy="${-h - 10}" r="${f(w * .07)}" fill="url(#kGold)" stroke="#5a3606" stroke-width="2"/>
    <rect x="${-w - 6}" y="-14" width="${2 * w + 12}" height="22" rx="8" fill="url(#kGoldH)" stroke="#5a3606" stroke-width="2"/>${[...Array(9)].map((_, i) => `<circle cx="${f(-w + (i + .5) * 2 * w / 9)}" cy="-3" r="5" fill="#FFF6D8"/>`).join('')}
    ${[-1, 1].map(s => `${marigold(s * (w + 18), -30, 16)}${marigold(s * (w + 30), 0, 14, '#FFC23A')}${marigold(s * (w + 14), 26, 13)}`).join('')}`;
}
// one deity (feet/pedestal at 0). kind: jagannath | balabhadra | subhadra
function DEITY(kind, o = {}) {
  const J = kind === 'jagannath', B = kind === 'balabhadra', S = kind === 'subhadra';
  const face = J ? 'url(#jgBlack)' : B ? 'url(#jgWhite)' : 'url(#jgYellow)', edge = J ? '#000' : B ? '#8A8478' : '#8A5A08';
  const fw = S ? 150 : 200, top = S ? -820 : B ? -960 : -930, chin = S ? -470 : -490;
  const silk = J ? 'url(#jgSilkYellow)' : B ? 'url(#jgSilkBlue)' : 'url(#jgSilkRed)', silk2 = J ? 'url(#jgSilkRed)' : B ? 'url(#jgSilkGreen)' : 'url(#jgSilkPink)';
  const eyeY = top + (chin - top) * .48, er = S ? 52 : J ? 80 : 66;
  const body = `${silkDrape(S ? 150 : 190, S ? 190 : 240, chin + 30, silk)}${P(`M${S ? -60 : -80},${chin + 40} L${S ? 60 : 80},${chin + 40} L${S ? 70 : 92},-30 L${S ? -70 : -92},-30Z`, silk2, 2.5, '#2a1006')}${L(`M${S ? -70 : -92},-40 L${S ? 70 : 92},-40`, 'url(#kGoldH)', 8)}`;
  const arms = S ? '' : [-1, 1].map(s => `${P(`M${s * (fw - 30)},${chin + 6} C${s * (fw + 30)},${chin - 10} ${s * (fw + 110)},${chin - 6} ${s * (fw + 120)},${chin + 22} C${s * (fw + 118)},${chin + 58} ${s * (fw + 30)},${chin + 64} ${s * (fw - 30)},${chin + 56}Z`, face, 3, edge)}
      <ellipse cx="${s * (fw + 112)}" cy="${chin + 26}" rx="22" ry="30" fill="${J ? '#1A1A28' : B ? '#E8E2D6' : '#E8B830'}" stroke="${edge}" stroke-width="2.5"/>
      <rect x="${s > 0 ? fw + 50 : -fw - 74}" y="${chin - 8}" width="24" height="68" rx="9" fill="url(#kGoldH)" stroke="#5a3606" stroke-width="2"/><circle cx="${s * (fw + 62)}" cy="${chin + 26}" r="8" fill="url(#kGem)"/>`).join('');
  const head = `${B ? [...Array(7)].map((_, i) => { const a = -90 + (i - 3) * 22; return `<ellipse cx="${f(Math.cos(a * Math.PI / 180) * 210)}" cy="${f(top + 140 + Math.sin(a * Math.PI / 180) * 210)}" rx="54" ry="70" fill="url(#kGold)" stroke="#5a3606" stroke-width="2.5" transform="rotate(${a + 90},${f(Math.cos(a * Math.PI / 180) * 210)},${f(top + 140 + Math.sin(a * Math.PI / 180) * 210)})"/>`; }).join('') : ''}
    ${P(`M${-fw},${top + 60} Q${-fw},${top} ${-fw + 60},${top} L${fw - 60},${top} Q${fw},${top} ${fw},${top + 60} L${fw - 10},${chin - 40} Q${fw - 20},${chin} ${fw - 70},${chin} L${-fw + 70},${chin} Q${-fw + 20},${chin} ${-fw + 10},${chin - 40}Z`, face, 4, edge)}
    <ellipse cx="${-fw * .45}" cy="${top + 70}" rx="${fw * .32}" ry="34" fill="#FFFFFF" opacity="${J ? .14 : .35}"/>
    ${jgEye(-fw * .46, eyeY, er, B ? 1.25 : 1)}${jgEye(fw * .46, eyeY, er, B ? 1.25 : 1)}
    ${P(`M-10,${eyeY - er * .9} L10,${eyeY - er * .9} L${S ? 14 : 18},${eyeY + er * 1.1} L0,${eyeY + er * 1.3} L${S ? -14 : -18},${eyeY + er * 1.1}Z`, J ? '#D4141E' : '#C81E1E', 2, '#5a0606')}${L(`M0,${eyeY - er * .8} L0,${eyeY + er * 1.1}`, '#FFF6D8', 4, .9)}
    ${P(`M${-fw * .62},${chin - 78} Q0,${chin - 8} ${fw * .62},${chin - 78} Q0,${chin - 40} ${-fw * .62},${chin - 78}Z`, '#D4141E', 2.5, '#5a0606')}${L(`M${-fw * .5},${chin - 70} Q0,${chin - 26} ${fw * .5},${chin - 70}`, '#FF7A6A', 3, .6)}
    <g transform="translate(0,${top + 26})"><path d="M0,-26 l26,26 -26,26 -26,-26Z" fill="url(#kGold)" stroke="#5a3606" stroke-width="2.5"/><circle r="9" fill="url(#kGem)"/></g>
    ${S ? `<circle cx="${-fw * .12}" cy="${eyeY + er * 1.32}" r="9" fill="none" stroke="url(#kGold)" stroke-width="3"/>` : ''}
    ${[-1, 1].map(s => `<circle cx="${s * (fw + 6)}" cy="${eyeY + 40}" r="14" fill="url(#kGold)" stroke="#5a3606" stroke-width="2"/><path d="M${s * (fw + 6)},${eyeY + 54} c-16,10 -16,34 0,44 c16,-10 16,-34 0,-44Z" fill="url(#kGold)" stroke="#5a3606" stroke-width="2"/><circle cx="${s * (fw + 6)}" cy="${eyeY + 76}" r="6" fill="url(#kGem)"/>`).join('')}
    <g transform="translate(0,${top + 4})">${jgCrown(fw * .78, S ? 150 : 190, J ? 'url(#kGem)' : B ? 'url(#kEm)' : 'url(#kGem)')}</g>`;
  const collar = `${L(`M${-fw + 30},${chin + 16} Q0,${chin + 74} ${fw - 30},${chin + 16}`, '#5a3606', 24)}${L(`M${-fw + 30},${chin + 16} Q0,${chin + 74} ${fw - 30},${chin + 16}`, 'url(#kGoldH)', 18)}${[-.6, -.3, 0, .3, .6].map(k => `<circle cx="${f(k * (fw - 30))}" cy="${f(chin + 16 + 58 * (1 - k * k))}" r="${k ? 8 : 12}" fill="${k ? 'url(#kEm)' : 'url(#kGem)'}" stroke="#5a3606" stroke-width="2"/>`).join('')}`;
  const garl = collar + `${garlandU(-(fw + 40), fw + 40, chin + 10, S ? 220 : 300, 30, 1)}${garlandU(-(fw - 10), fw - 10, chin + 20, S ? 150 : 210, 22, 2)}`;
  return `<circle cx="0" cy="${f(top + 220)}" r="${S ? 380 : 460}" fill="url(#kAura)" opacity="${o.aura == null ? .55 : o.aura}"/>${body}${head}${arms}${garl}`;
}
function SUDARSHAN() {
  let bands = ''; for (let i = 0; i < 9; i++) { const y = -900 + i * 96; bands += `<rect x="-58" y="${y}" width="116" height="16" fill="url(#kGoldH)"/>${i % 2 ? `<circle cx="0" cy="${y + 50}" r="20" fill="none" stroke="#FFF6D8" stroke-width="4"/>${[...Array(8)].map((_, k) => L(`M0,${y + 50} L${f(20 * Math.cos(k * .785))},${f(y + 50 + 20 * Math.sin(k * .785))}`, '#FFF6D8', 2)).join('')}` : ''}`; }
  return `<circle cx="0" cy="-520" r="300" fill="url(#kAura)" opacity=".45"/>${P('M-60,-950 Q0,-990 60,-950 L66,0 L-66,0Z', 'url(#jgRed)', 3, '#4A0606')}${bands}${garlandU(-70, 70, -880, 120, 12, 3)}
    <g transform="translate(0,-1010)"><circle r="44" fill="url(#kGold)" stroke="#5a3606" stroke-width="3"/>${[...Array(12)].map((_, k) => L(`M0,0 L${f(40 * Math.cos(k * .524))},${f(40 * Math.sin(k * .524))}`, '#8a5a0c', 3)).join('')}<circle r="10" fill="url(#kGem)"/></g>`;
}
function simhasana(w = 1000) {
  return `${P(`M${-w / 2},0 L${w / 2},0 L${w / 2 + 30},120 L${-w / 2 - 30},120Z`, 'url(#jgStone)', 3, '#3a2a1a')}${P(`M${-w / 2 - 30},120 L${w / 2 + 30},120 L${w / 2 + 50},200 L${-w / 2 - 50},200Z`, 'url(#kGoldH)', 3, '#5a3606')}
    ${[...Array(9)].map((_, i) => { const x = -w / 2 + (i + .5) * w / 9; return `<rect x="${f(x - 36)}" y="20" width="72" height="80" rx="8" fill="url(#kGold)" stroke="#5a3606" stroke-width="2"/><circle cx="${f(x)}" cy="60" r="16" fill="${i % 2 ? 'url(#kGem)' : 'url(#kEm)'}" stroke="#5a3606" stroke-width="2"/>`; }).join('')}
    ${garlandU(-w / 2 - 30, w / 2 + 30, 120, 40, 40, 5)}`;
}
// the four on the Ratna Simhasana (seat at 0). Viewer order: Sudarshan · Balabhadra · Subhadra · Jagannath
function TRINITY(t, o = {}) {
  const fl = .7 + .3 * Math.sin(t * 2);
  return `${glow(0, -560, 900, 'gGold', .4 * fl)}${simhasana(1060)}
    ${place(-470, 0, .62, SUDARSHAN())}${place(-250, 0, .72, DEITY('balabhadra', o))}${place(10, 0, .66, DEITY('subhadra', o))}${place(270, 0, .72, DEITY('jagannath', o))}
    ${o.diyas === false ? '' : [-560, -360, 360, 560].map((x, i) => `${glow(x, 100, 70 + 6 * Math.sin(t * 8 + i), 'gFire', .9)}<path d="M${x - 18},110 Q${x},126 ${x + 18},110Z" fill="url(#gold)"/><path d="M${x},106 Q${x - 8},88 ${x},68 Q${x + 8},88 ${x},106Z" fill="#FFE07a"/>`).join('')}`;
}
function MANGALA_MURTI(t) {
  return `<circle cx="0" cy="-520" r="380" fill="url(#kAura)" opacity=".55"/>${silkDrape(150, 200, -420, 'url(#jgSilkRed)')}
    ${P('M-120,-760 Q-120,-820 -60,-820 L60,-820 Q120,-820 120,-760 L110,-470 Q0,-430 -110,-470Z', 'url(#jgYellow)', 3, '#8A5A08')}
    ${[-1, 1].map(s => `<g transform="translate(${s * 46},-660)"><ellipse rx="30" ry="20" fill="#fff" stroke="#D4141E" stroke-width="6"/><circle r="11" fill="#05050A"/></g>`).join('')}
    ${P('M-56,-540 Q0,-500 56,-540 Q0,-522 -56,-540Z', '#D4141E', 2, '#5a0606')}<circle cx="0" cy="-740" r="12" fill="#D4141E"/>
    <g transform="translate(0,-816)">${jgCrown(110, 150)}</g>${garlandU(-150, 150, -460, 200, 22, 4)}`;
}

// ---------- people (Krishna rig, our designs) ----------
function manExtras(o) {
  const hair = '#0E0A12';
  let s = '';
  if (o.moustache) s += P('M-30,-858 C-20,-866 -6,-864 0,-860 C6,-864 20,-866 30,-858 C22,-852 10,-852 0,-856 C-10,-852 -22,-852 -30,-858Z', o.white ? '#F2EEE6' : hair, 1.2, o.white ? '#A8A296' : '#000');
  if (o.beard) s += P('M-50,-880 C-52,-830 -36,-780 0,-760 C36,-780 52,-830 50,-880 C40,-856 22,-846 0,-848 C-22,-846 -40,-856 -50,-880Z', o.white ? '#F2EEE6' : hair, 1.6, o.white ? '#A8A296' : '#000')
    + L('M-28,-836 C-26,-806 -14,-784 0,-772 M28,-836 C26,-806 14,-784 0,-772 M0,-846 L0,-776', o.white ? '#C8C2B6' : '#2A2440', 2, .8);
  if (o.tilak) s += `${P('M-10,-912 Q0,-952 10,-912 L6,-912 Q0,-944 -6,-912Z', '#FFF8EC', 1, '#C8B898')}<path d="M0,-914 L0,-946" stroke="#D41A2A" stroke-width="3.4"/>`;
  if (o.shaved) s += `${P('M-58,-930 C-58,-990 -26,-1000 0,-1000 C26,-1000 58,-990 58,-930 C40,-950 20,-958 0,-958 C-20,-958 -40,-950 -58,-930Z', 'url(#kFace)', 2.4)}${P('M-6,-998 C-14,-1030 -4,-1050 6,-1060 C4,-1040 10,-1020 6,-998Z', hair, 1.4)}`;
  if (o.band) s += `${L('M-58,-936 Q0,-956 58,-936', o.band, 9)}${o.feather ? `<path d="M30,-950 C40,-1010 70,-1060 90,-1080 C80,-1030 60,-990 44,-948Z" fill="#E8D4A0" stroke="#5a3a1a" stroke-width="2"/>${L('M34,-960 L84,-1070', '#8A5A2A', 2)}` : ''}`;
  if (o.crownKing) s += `<g transform="translate(0,-940)">${P('M-62,6 L-56,-50 L-34,-34 L-18,-80 L0,-110 L18,-80 L34,-34 L56,-50 L62,6Z', 'url(#kGold)', 3, '#5a3606')}<rect x="-66" y="-6" width="132" height="16" rx="6" fill="url(#kGoldH)" stroke="#5a3606" stroke-width="2"/><path d="M0,-70 l12,16 -12,18 -12,-18Z" fill="url(#kGem)"/><circle cx="-36" cy="-24" r="5" fill="url(#kEm)"/><circle cx="36" cy="-24" r="5" fill="url(#kEm)"/></g>`;
  return s;
}
function MAN(t, o = {}) {
  const head = (t2, o2) => { const h = headK(t2, { blink: blinkK(t2, o.seed || 2) * (o.blind ? 0 : 1), look: o2.look || 0, smile: o.smile == null ? .4 : o.smile });
    let front = h.front + manExtras(o);
    if (o.blind) front += `${P('M-62,-918 Q0,-930 62,-918 L60,-890 Q0,-902 -60,-890Z', '#F6F0E2', 2, '#9A8E78')}${L('M60,-904 q24,10 30,40 M60,-900 q14,16 12,44', '#F6F0E2', 6)}`;
    return { back: o.shaved ? '' : h.back, front }; };
  const svg = withOpt({ crown: false, topknot: !o.shaved && !o.crownKing && o.topknot !== false, feather: false, flute: false, garland: !!o.garland, shawl: !!o.shawl, tilak: false, bulk: o.bulk || 1.12,
    head, prop: o.prop || null, extraChest: (o.thread === false ? '' : L('M-110,-790 Q-10,-680 96,-566', '#FFF8EA', 4.5)) + (o.mala === false ? '' : rudMala) + (o.chest || '') },
    () => krishnaHD(t, { pose: o.pose || 'namaste', look: o.look || 0, smile: o.smile }));
  const body = reskin(svg, o.skin || 'odia', { kPit: o.dhoti || 'kPitWhite', kShawl: o.cloth || 'kShawl', kRed: o.belt || 'kPitCream' });
  return o.glow ? rim(body) : body;
}
// prop helpers (hand at w)
const holdMala = (t, w) => `${garlandU(w[0] - 70, w[0] + 50, w[1] - 10, 120, 16, 2)}${handFlute(w[0], w[1] + 18, .86, -90)}`;
function axe(kind = 'gold') {
  const head = kind === 'gold' ? 'url(#kGold)' : kind === 'silver' ? 'url(#silverH)' : 'url(#jgIron)';
  return `<rect x="-8" y="-420" width="16" height="420" rx="6" fill="url(#jgWood)" stroke="#2a1606" stroke-width="2"/>${P('M8,-420 C60,-440 110,-430 130,-380 C110,-360 70,-350 8,-360Z', head, 3, '#2a2010')}${L('M20,-410 Q80,-420 118,-386', '#FFFFFF', 3, .5)}`;
}
const holdAxe = kind => (t, w) => `<g transform="translate(${w[0]},${w[1] + 40})">${axe(kind)}</g>${handFlute(w[0], w[1] + 18, .86, -90)}`;
const holdChisel = (t, w) => `<g transform="translate(${w[0]},${w[1] + 10}) rotate(${f(-30 + 6 * Math.sin(t * 6))})"><rect x="-6" y="-120" width="12" height="120" fill="url(#jgIron)" stroke="#1a1a20" stroke-width="2"/><rect x="-10" y="0" width="20" height="60" rx="5" fill="url(#jgWood)" stroke="#2a1606" stroke-width="2"/></g>${handFlute(w[0], w[1] + 18, .86, -90)}`;
const DAITAPATI = (t, o = {}) => MAN(t, { skin: 'odia', moustache: true, tilak: true, dhoti: 'kPitWhite', shawl: false, ...o });
const CARVER = (t, o = {}) => MAN(t, { skin: 'odia', beard: true, moustache: true, white: true, tilak: true, dhoti: 'kPitOchre', prop: holdChisel, pose: 'abhaya', seed: 4, smile: .2, ...o });
const PRIEST = (t, o = {}) => MAN(t, { skin: 'warm', tilak: true, dhoti: 'kPitCream', shawl: true, cloth: 'kShawl', seed: 5, ...o });
const VISHWAVASU = (t, o = {}) => MAN(t, { skin: 'sabara', moustache: true, beard: true, band: '#C8401E', feather: true, dhoti: 'kPitOchre', topknot: false, seed: 6, bulk: 1.22, ...o });
const INDRADYUMNA = (t, o = {}) => MAN(t, { skin: 'fair', moustache: true, crownKing: true, dhoti: 'kRobe', shawl: true, garland: true, seed: 7, glow: true, mala: false, ...o });
const KRISHNA = (t, o = {}) => rim(reskin(krishnaHD(t, { pose: o.pose || 'abhaya', look: o.look || 0 }), 'krishna'));
function LADY(t, sari, skin = 'fair') { return MOHINI(t).replace(/url\(#kSaree\)/g, `url(#${sari})`).replace(/url\(#kSkin_fair\)/g, `url(#kSkin_${skin})`).replace(/url\(#kFace_fair\)/g, `url(#kFace_${skin})`); }
const LALITA = t => LADY(t, 'kSareeGreen', 'odia');
const GUNDICHA = t => LADY(t, 'kSareeRed', 'fair');

// ---------- props ----------
function cobra(t, s = 1) {
  const sw = Math.sin(t * 2) * 6;
  return `<g transform="scale(${s})">${P('M-60,0 C-60,-30 40,-30 40,-10 C40,10 -40,14 -40,-6', 'none', 0, 'none')}
    ${L('M-70,4 C-40,-14 30,-10 30,-40 C30,-70 0,-90 ' + f(sw) + ',-130', '#0A0A0A', 26)}${L('M-70,4 C-40,-14 30,-10 30,-40 C30,-70 0,-90 ' + f(sw) + ',-130', '#2A2A30', 18)}
    <g transform="translate(${f(sw)},-150)">${P('M-40,10 C-46,-30 -20,-56 0,-56 C20,-56 46,-30 40,10 C20,20 -20,20 -40,10Z', '#16161C', 2.5, '#000')}${L('M-20,-10 Q0,4 20,-10 M-14,-26 Q0,-14 14,-26', '#C8B878', 3, .7)}
    <circle cx="-9" cy="-38" r="4" fill="#E8C040"/><circle cx="9" cy="-38" r="4" fill="#E8C040"/>${L(`M0,-56 l0,-${f(10 + 6 * Math.abs(Math.sin(t * 6)))} m0,0 l-5,-6 m5,6 l5,-6`, '#D41A2A', 2)}</g></g>`;
}
function anthill(t, cob = true) {
  return `${P('M-130,0 C-120,-60 -80,-110 -40,-120 C-20,-150 20,-150 40,-120 C80,-110 120,-60 130,0Z', '#8A6A42', 3, '#3a2a1a')}${L('M-80,-40 Q-60,-70 -30,-80 M30,-60 Q60,-50 80,-20', '#5A4228', 3, .6)}<ellipse cx="0" cy="-60" rx="22" ry="14" fill="#2A1A0A"/>${cob ? `<g transform="translate(0,-60)">${cobra(t, .9)}</g>` : ''}`;
}
// sacred neem (daru): feet at 0, ~1300 tall. marks = shankha + chakra on the trunk
function neemTree(t, o = {}) {
  const sw = Math.sin(t * .8) * 6, mk = o.marks || 0;
  const branch = (x1, y1, x2, y2, w) => `${L(`M${x1},${y1} Q${(x1 + x2) / 2 - 30},${(y1 + y2) / 2} ${x2},${y2}`, '#1A120C', w + 6)}${L(`M${x1},${y1} Q${(x1 + x2) / 2 - 30},${(y1 + y2) / 2} ${x2},${y2}`, 'url(#jgBark)', w)}`;
  let leaves = ''; const r = rng(o.seed || 9);
  for (let i = 0; i < 60; i++) { const a = r() * Math.PI * 2, rr = Math.sqrt(r()), x = Math.cos(a) * 520 * rr + sw * (1 - rr), y = -1180 + Math.sin(a) * 300 * rr; leaves += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(70 + r() * 50)}" ry="${f(46 + r() * 30)}" fill="${['#1E5A2A', '#2E7A36', '#3E9A44', '#246A30'][i % 4]}" stroke="#123A1A" stroke-width="2" opacity=".96"/>`; }
  let leafDots = ''; for (let i = 0; i < 80; i++) { const x = (r() - .5) * 1000, y = -1180 + (r() - .5) * 560; leafDots += `<path d="M${f(x)},${f(y)} q8,-10 16,0 q-8,10 -16,0Z" fill="#6ABA5A" opacity=".7"/>`; }
  return `${glow(0, -700, 700, 'gGold', .25 * (o.glow || 0))}
    ${P('M-90,0 C-80,-300 -70,-600 -60,-820 L60,-820 C70,-600 80,-300 90,0Z', 'url(#jgBark)', 4, '#120C08')}
    ${[...Array(9)].map((_, i) => L(`M${-60 + i * 14},-60 C${-56 + i * 14},-300 ${-50 + i * 13},-560 ${-46 + i * 12},-800`, '#120C08', 3, .35)).join('')}
    ${branch(-40, -780, -340, -1080, 46)}${branch(40, -780, 340, -1060, 46)}${branch(-20, -810, -130, -1200, 38)}${branch(20, -810, 150, -1220, 38)}
    ${leaves}${leafDots}
    ${mk > 0 ? `<g opacity="${f(mk)}">${glow(0, -440, 160, 'gGold', .8)}<g transform="translate(-22,-500)">${P('M0,-40 C26,-40 34,-10 22,14 C14,30 -6,40 -18,30 C-30,20 -22,0 -6,2 C6,4 8,-14 -4,-18 C-20,-22 -28,-8 -24,8 C-34,-12 -26,-40 0,-40Z', '#FFF2C8', 2.5, '#C8902E')}</g>
      <g transform="translate(26,-380)"><circle r="34" fill="none" stroke="#FFF2C8" stroke-width="7"/>${[...Array(8)].map((_, k) => L(`M0,0 L${f(30 * Math.cos(k * .785))},${f(30 * Math.sin(k * .785))}`, '#FFF2C8', 4)).join('')}<circle r="8" fill="#FFF2C8"/></g></g>` : ''}`;
}
function shivShrine(s = 1) {
  return `<g transform="scale(${s})">${P('M-90,0 L-90,-140 L90,-140 L90,0Z', '#D8C8A8', 3, '#5a4a32')}${P('M-110,-140 L0,-280 L110,-140Z', '#C8B490', 3, '#5a4a32')}<path d="M0,-280 L0,-330" stroke="#5a3a1a" stroke-width="4"/><path d="M0,-330 L40,-318 L0,-306Z" fill="#E8701A"/>
    <path d="M-40,0 L-40,-90 Q0,-120 40,-90 L40,0Z" fill="#2A1A10"/><ellipse cx="0" cy="-8" rx="30" ry="8" fill="#5A5A60"/><path d="M-12,-8 L-12,-50 Q0,-62 12,-50 L12,-8Z" fill="#2A2A30"/></g>`;
}
function cart(t, o = {}) {
  const spin = t * (o.move || 0) * 60;
  const wheel = x => `<g transform="translate(${x},-70) rotate(${f(spin)})"><circle r="80" fill="none" stroke="#4A2A10" stroke-width="16"/><circle r="80" fill="none" stroke="#8A5A2A" stroke-width="8"/>${[...Array(8)].map((_, k) => L(`M0,0 L${f(76 * Math.cos(k * .785))},${f(76 * Math.sin(k * .785))}`, '#6A4220', 8)).join('')}<circle r="16" fill="url(#kGold)"/></g>`;
  return `${P('M-320,-160 L320,-160 L340,-120 L-340,-120Z', 'url(#jgWood)', 3, '#2a1606')}
    <g transform="translate(0,-210)">${P('M-300,-60 Q-310,0 -300,60 L300,60 Q310,0 300,-60Z', 'url(#jgWood)', 3, '#2a1606')}${L('M-280,-30 L280,-30 M-280,20 L280,20', '#3a2410', 3, .6)}
      ${[-200, 0, 200].map(x => `<rect x="${x - 26}" y="-64" width="52" height="128" fill="url(#jgSilkRed)" stroke="#5a0a0a" stroke-width="2"/>${L(`M${x - 26},-50 L${x + 26},-50 M${x - 26},50 L${x + 26},50`, 'url(#kGoldH)', 6)}`).join('')}${garlandU(-300, 300, -60, 50, 30, 6)}</g>
    ${wheel(-220)}${wheel(220)}${L('M340,-140 L700,-110', '#C8A060', 8)}${L('M340,-130 L700,-90', '#C8A060', 8)}`;
}

// ---------- worlds ----------
function puriTemple(cx, by, s = 1, mode = 'day', t = 0) {
  const st = mode === 'night' || mode === 'dark' ? 'url(#jgTempleN)' : 'url(#jgTemple)', edge = mode === 'day' ? '#5a4a32' : '#0a0818';
  const ribs = (x, b, w, h) => [...Array(11)].map((_, i) => { const k = (i + 1) / 12, ww = w / 2 * (1 - k * k * .55); return L(`M${f(x - ww)},${f(b - h * k)} Q${x},${f(b - h * k + 6)} ${f(x + ww)},${f(b - h * k)}`, mode === 'day' ? '#8A7A62' : '#4A4670', 4, .7); }).join('');
  const flagW = Math.sin(t * 3) * 14, lit = mode === 'night';
  return g(`translate(${cx},${by}) scale(${s})`, `
    ${glow(0, -600, 900, lit ? 'gGold' : 'gWhite', lit ? .25 : mode === 'dark' ? 0 : .2)}
    ${P('M-170,-420 C-180,-760 -110,-1050 0,-1160 C110,-1050 180,-760 170,-420Z', st, 4, edge)}${ribs(0, -420, 340, 740)}
    <ellipse cx="0" cy="-1170" rx="70" ry="22" fill="${st}" stroke="${edge}" stroke-width="3"/><path d="M-40,-1190 Q0,-1220 40,-1190Z" fill="url(#kGoldH)"/>
    <g transform="translate(0,-1260)"><circle r="44" fill="none" stroke="url(#kGold)" stroke-width="8"/>${[...Array(8)].map((_, k) => L(`M0,0 L${f(42 * Math.cos(k * .785))},${f(42 * Math.sin(k * .785))}`, 'url(#kGold)', 5)).join('')}</g>
    ${L('M0,-1300 L0,-1440', '#3a2a1a', 6)}<path d="M0,-1440 Q90,${-1430 - flagW} 180,-1410 L0,-1380Z" fill="#E8241A"/>
    ${P('M-320,-420 L-320,-560 Q-240,-640 -180,-560 L-180,-420Z M320,-420 L320,-560 Q240,-640 180,-560 L180,-420Z', st, 3, edge)}
    ${P('M-420,0 L-420,-420 L420,-420 L420,0Z', st, 4, edge)}${[-300, -150, 150, 300].map(x => `<rect x="${x - 30}" y="-380" width="60" height="340" fill="#000" opacity=".18"/>`).join('')}
    ${P('M-560,0 L-560,-260 L-320,-460 L-80,-260 L-80,0Z', st, 3, edge)}
    ${P('M-110,0 L-110,-220 Q0,-320 110,-220 L110,0Z', lit ? '#FFC85A' : '#1a1206', 3, edge)}${lit ? glow(0, -120, 260, 'gGold', .8) : ''}
    ${lit ? diyaRow(-420, 420, -424, 16, t, 1.1) : ''}
    <path d="M-640,0 L640,0 L680,60 L-680,60Z" fill="${mode === 'day' ? '#B8A884' : '#14122A'}"/>`);
}
function sanctum(t, dark = 0) {
  return `${once('sct', () => `<radialGradient id="sctg" cx=".5" cy=".55" r=".75"><stop offset="0" stop-color="#5A2A10"/><stop offset=".6" stop-color="#2A1008"/><stop offset="1" stop-color="#0A0402"/></radialGradient>`)}<rect width="${W}" height="${H}" fill="url(#sctg)"/>
    ${P('M60,1920 L60,520 Q540,180 1020,520 L1020,1920Z', 'none', 0)}${L('M80,1700 L80,560 Q540,230 1000,560 L1000,1700', 'url(#kGoldH)', 16)}${L('M120,1700 L120,600 Q540,300 960,600 L960,1700', '#8a5a0c', 6, .7)}
    ${[...Array(14)].map((_, i) => { const a = Math.PI * (i + .5) / 14; return marigold(540 - 450 * Math.cos(a), 600 - 330 * Math.sin(a), 16, i % 2 ? '#FF9A1E' : '#FFC23A'); }).join('')}
    ${diyaRow(160, 920, 1760, 6, t, 1.4)}${dark ? `<rect width="${W}" height="${H}" fill="#000" opacity="${f(dark)}"/>` : ''}`;
}
function forestDawn(t, seed = 1, sky = 'dawn') {
  const c = sky === 'dusk' ? ['#2A1A4A', '#C85A3A', '#F8B060'] : sky === 'day' ? ['#6AA8E8', '#B8DAF4', '#F4EAD0'] : ['#3A2A6A', '#E07A5A', '#FFD08A'];
  return `${once('fd' + seed + sky, () => `<linearGradient id="fdg${seed}${sky}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset=".55" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient>`)}
    <rect width="${W}" height="${H}" fill="url(#fdg${seed}${sky})"/>${glow(760, 1000, 380, 'gGold', .6)}<circle cx="760" cy="1000" r="90" fill="#FFF2C8" opacity=".9"/>
    ${once('fdh' + seed, () => `<path d="M0,1180 Q200,1080 420,1160 Q680,1060 1080,1150 L1080,1920 L0,1920Z" fill="#3A5A3A" opacity=".75"/><path d="M0,1380 Q300,1300 600,1370 Q860,1320 1080,1360 L1080,1920 L0,1920Z" fill="#2E4A2A"/>
      ${[80, 260, 880, 1010].map((x, i) => `<path d="M${x},1400 L${x + 6},${1100 - i * 20}" stroke="#2A1A0E" stroke-width="10"/>${[...Array(7)].map((_, k) => `<path d="M${x + 6},${1100 - i * 20} q${(k - 3) * 30},${-30 + Math.abs(k - 3) * 14} ${(k - 3) * 70},${20 + Math.abs(k - 3) * 22}" stroke="#1E3A1A" stroke-width="12" fill="none" stroke-linecap="round"/>`).join('')}`).join('')}
      <path d="M0,1620 Q540,1560 1080,1620 L1080,1920 L0,1920Z" fill="#5A4A2A"/>`)}${particles(t, seed + 3, 16, '#FFF2C8', [0, 600, W, 1500], 8, 2.4)}`;
}
function puriNight(t, mode = 'night', seed = 1) {
  return `${once('pn' + seed + mode, () => `<linearGradient id="png${seed}${mode}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mode === 'dark' ? '#020208' : '#0A0A2A'}"/><stop offset=".6" stop-color="${mode === 'dark' ? '#06061A' : '#1E1E4A'}"/><stop offset="1" stop-color="${mode === 'dark' ? '#04040C' : '#2A2040'}"/></linearGradient>`)}
    <rect width="${W}" height="${H}" fill="url(#png${seed}${mode})"/>${twinkle(t, seed, mode === 'dark' ? 70 : 40, [0, 0, W, 900])}
    ${mode === 'dark' ? '' : `${glow(880, 700, 240, 'gWhite', .45)}<circle cx="880" cy="700" r="58" fill="#F6F2E6"/>`}
    ${puriTemple(540, 1820, .84, mode, t)}
    ${once('pnh' + seed + mode, () => { const r = rng(seed); let s = ''; for (let i = 0; i < 12; i++) { const x = i * 95 - 20, h = 120 + r() * 160; s += `<rect x="${f(x)}" y="${f(1700 - h)}" width="90" height="${f(h + 300)}" fill="${mode === 'dark' ? '#05050E' : '#141230'}"/>${mode === 'dark' ? '' : `<rect x="${f(x + 30)}" y="${f(1730 - h)}" width="22" height="30" fill="#FFC85A" opacity=".6"/>`}`; } return s; })}`;
}
function pattachitraFrame(t, inner) {
  let flowers = ''; for (let i = 0; i < 22; i++) { const x = 40 + i * 48; flowers += `<circle cx="${x}" cy="60" r="14" fill="#FFF2C8" stroke="#7A1A0A" stroke-width="3"/><circle cx="${x}" cy="1860" r="14" fill="#FFF2C8" stroke="#7A1A0A" stroke-width="3"/>`; }
  for (let i = 0; i < 38; i++) { const y = 110 + i * 46; flowers += `<path d="M60,${y} q-14,-18 0,-36 q14,18 0,36Z M1020,${y} q-14,-18 0,-36 q14,18 0,36Z" fill="#2A6A3A" stroke="#0A2A10" stroke-width="2"/>`; }
  return `<rect width="${W}" height="${H}" fill="url(#jgOchre)"/>${inner}<rect x="0" y="0" width="${W}" height="${H}" fill="none" stroke="#B8301A" stroke-width="120"/><rect x="60" y="60" width="${W - 120}" height="${H - 120}" fill="none" stroke="#2A1206" stroke-width="8"/><rect x="84" y="84" width="${W - 168}" height="${H - 168}" fill="none" stroke="#F2D29A" stroke-width="5"/>${flowers}`;
}
function mandapHall(t, seed = 1, drums = 0) {
  return `${once('mh' + seed, () => `<linearGradient id="mhg${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A0E06"/><stop offset=".6" stop-color="#4A2A12"/><stop offset="1" stop-color="#2A160A"/></linearGradient>`)}<rect width="${W}" height="${H}" fill="url(#mhg${seed})"/>
    ${[140, 940].map(x => `<rect x="${x - 50}" y="300" width="100" height="1400" fill="url(#jgWood)" stroke="#1a0e06" stroke-width="4"/>`).join('')}${L('M0,300 L1080,300', 'url(#jgWood)', 60)}
    ${[...Array(5)].map((_, i) => `<path d="M${200 + i * 170},330 q85,${60 + 10 * Math.sin(t + i)} 170,0" fill="#B8301A" opacity=".75"/>`).join('')}
    ${[300, 780].map((x, i) => `${glow(x, 640, 180 + 12 * Math.sin(t * 8 + i), 'gFire', .85)}<rect x="${x - 6}" y="650" width="12" height="70" fill="#4A2A10"/><path d="M${x},648 Q${x - 18},614 ${x},570 Q${x + 18},614 ${x},648Z" fill="#FFC040"/>`).join('')}
    <path d="M0,1700 L1080,1700 L1080,1920 L0,1920Z" fill="#2A1A0C"/>${drums ? [...Array(Math.ceil(drums))].map((_, i) => `<g transform="translate(${180 + i * 360},1700)">${glow(0, -60, 80 * Math.abs(Math.sin(t * 10 + i)), 'gGold', .6)}<ellipse cx="0" cy="-60" rx="70" ry="40" fill="#8A3A1A" stroke="#2a0e06" stroke-width="3"/><ellipse cx="0" cy="-90" rx="70" ry="22" fill="#E8D4A8" stroke="#2a0e06" stroke-width="3"/></g>`).join('') : ''}
    ${particles(t, seed + 7, 18, '#E8C890', [100, 400, 980, 1600], 6, 2.4)}`;
}
