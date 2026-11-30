let KOPT = {};
// ---------- Shri Krishna HD character (original design) ----------
// local coords: feet at y=0, centre x=0, head centre (0,-900). Character's right = viewer's left (x<0).
const KOL = '#1a1030';
const r1 = n => Math.round(n * 10) / 10;
function kdefs() {
  return `<defs>
  <linearGradient id="kSkin" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1F3C8E"/><stop offset=".35" stop-color="#3460C0"/><stop offset=".62" stop-color="#4C7BD6"/><stop offset="1" stop-color="#22449A"/></linearGradient>
  <radialGradient id="kFace" cx=".46" cy=".42" r=".66"><stop offset="0" stop-color="#5A88DE"/><stop offset=".65" stop-color="#3763C2"/><stop offset="1" stop-color="#21418F"/></radialGradient>
  <linearGradient id="kPit" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E89A14"/><stop offset=".3" stop-color="#FFC93A"/><stop offset=".55" stop-color="#FFDA5C"/><stop offset=".8" stop-color="#F4B01E"/><stop offset="1" stop-color="#C77A0E"/></linearGradient>
  <linearGradient id="kShawl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC23A"/><stop offset=".6" stop-color="#F59A1A"/><stop offset="1" stop-color="#D8700C"/></linearGradient>
  <linearGradient id="kRed" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E8303A"/><stop offset=".6" stop-color="#B8141E"/><stop offset="1" stop-color="#7A0A14"/></linearGradient>
  <linearGradient id="kGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF4B8"/><stop offset=".35" stop-color="#F6C850"/><stop offset=".72" stop-color="#C98C1C"/><stop offset="1" stop-color="#8A560A"/></linearGradient>
  <linearGradient id="kGoldH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9E6A12"/><stop offset=".45" stop-color="#FFE88E"/><stop offset="1" stop-color="#B5791A"/></linearGradient>
  <radialGradient id="kGem" cx=".35" cy=".35"><stop offset="0" stop-color="#FFB8C0"/><stop offset=".5" stop-color="#D8142E"/><stop offset="1" stop-color="#6A0614"/></radialGradient>
  <radialGradient id="kEm" cx=".35" cy=".35"><stop offset="0" stop-color="#C8FFD8"/><stop offset=".5" stop-color="#18A85A"/><stop offset="1" stop-color="#065A2A"/></radialGradient>
  <radialGradient id="kIris" cx=".45" cy=".35" r=".7"><stop offset="0" stop-color="#9A5A24"/><stop offset=".6" stop-color="#4A2410"/><stop offset="1" stop-color="#1A0A04"/></radialGradient><radialGradient id="kBlush"><stop offset="0" stop-color="#D86AAA" stop-opacity=".35"/><stop offset="1" stop-color="#D86AAA" stop-opacity="0"/></radialGradient>
  <linearGradient id="kFlute" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F0B060"/><stop offset=".5" stop-color="#C47A2E"/><stop offset="1" stop-color="#7A4210"/></linearGradient>
  <radialGradient id="kAura"><stop offset="0" stop-color="#FFF6D0" stop-opacity=".95"/><stop offset=".35" stop-color="#FFD866" stop-opacity=".5"/><stop offset="1" stop-color="#FFB020" stop-opacity="0"/></radialGradient>
  <filter id="kRim" x="-30%" y="-30%" width="160%" height="160%"><feMorphology in="SourceAlpha" operator="dilate" radius="6" result="d"/><feGaussianBlur in="d" stdDeviation="14" result="b"/><feFlood flood-color="#FFD24A"/><feComposite in2="b" operator="in" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="g"/></feMerge></filter>
  </defs>`;
}
const P = (d, fill, sw = 3, stroke = KOL, extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const L = (d, col, sw, op = 1) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" opacity="${op}"/>`;
function cap(x1, y1, x2, y2, w1, w2, fill, sw = 3) {
  const dx = x2 - x1, dy = y2 - y1, Ln = Math.hypot(dx, dy) || 1, nx = -dy / Ln, ny = dx / Ln;
  return P(`M${r1(x1 + nx * w1)},${r1(y1 + ny * w1)} L${r1(x2 + nx * w2)},${r1(y2 + ny * w2)} A${w2},${w2} 0 0 0 ${r1(x2 - nx * w2)},${r1(y2 - ny * w2)} L${r1(x1 - nx * w1)},${r1(y1 - ny * w1)} A${w1},${w1} 0 0 0 ${r1(x1 + nx * w1)},${r1(y1 + ny * w1)}Z`, fill, sw);
}
// muscular limb segment with a soft shadow side and a highlight
function seg2(a, b, w1, w2, shadeSide = 1) {
  const dx = b[0] - a[0], dy = b[1] - a[1], Ln = Math.hypot(dx, dy), nx = -dy / Ln * shadeSide, ny = dx / Ln * shadeSide;
  const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], bulge = (w1 + w2) / 2 * 1.12;
  const body = P(`M${r1(a[0] + nx * w1)},${r1(a[1] + ny * w1)} Q${r1(mid[0] + nx * bulge)},${r1(mid[1] + ny * bulge)} ${r1(b[0] + nx * w2)},${r1(b[1] + ny * w2)} A${w2},${w2} 0 0 ${shadeSide > 0 ? 0 : 1} ${r1(b[0] - nx * w2)},${r1(b[1] - ny * w2)} Q${r1(mid[0] - nx * bulge * .96)},${r1(mid[1] - ny * bulge * .96)} ${r1(a[0] - nx * w1)},${r1(a[1] - ny * w1)} A${w1},${w1} 0 0 ${shadeSide > 0 ? 0 : 1} ${r1(a[0] + nx * w1)},${r1(a[1] + ny * w1)}Z`, 'url(#kSkin)');
  const sh = L(`M${r1(a[0] - nx * w1 * .7)},${r1(a[1] - ny * w1 * .7)} Q${r1(mid[0] - nx * bulge * .8)},${r1(mid[1] - ny * bulge * .8)} ${r1(b[0] - nx * w2 * .7)},${r1(b[1] - ny * w2 * .7)}`, '#16306E', w1 * .45, .55);
  const hl = L(`M${r1(a[0] + nx * w1 * .45)},${r1(a[1] + ny * w1 * .45)} Q${r1(mid[0] + nx * bulge * .6)},${r1(mid[1] + ny * bulge * .6)} ${r1(b[0] + nx * w2 * .4)},${r1(b[1] + ny * w2 * .4)}`, '#8FB2F0', 4, .55);
  return body + sh + hl;
}
function armlet(c, ang, w) { // gold armband with gem, centred at c, perpendicular to limb angle
  return `<g transform="translate(${r1(c[0])},${r1(c[1])}) rotate(${r1(ang)})"><rect x="${-w}" y="-9" width="${2 * w}" height="18" rx="7" fill="url(#kGoldH)" stroke="#5a3606" stroke-width="2"/><path d="M${-w},0 L${w},0" stroke="#8a5a0c" stroke-width="1.5" stroke-dasharray="4 4"/><path d="M0,-20 l11,13 -11,13 -11,-13Z" fill="url(#kGem)" stroke="#5a3606" stroke-width="2"/></g>`;
}
const angOf = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;

// ---------- hands ----------
function handAbhaya(x, y, s = 1, rot = 0) { // open palm facing viewer, fingers up
  const fing = [[-20, -36, 62], [-7, -42, 72], [7, -40, 68], [20, -32, 56]].map(([fx, fy, len], i) => {
    const tip = [fx * 1.15, fy - len + 20];
    return cap(fx, fy + 6, tip[0], tip[1], 7.6, 6.4, 'url(#kSkin)', 2.4) + L(`M${fx - 3},${fy - 14} q3,3 6,0 M${r1(fx * 1.08 - 3)},${r1(fy - len * .62 + 16)} q3,3 6,0`, '#16306E', 1.6, .7);
  }).join('');
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">${fing}
  ${P('M-30,-36 C-34,0 -26,30 -14,40 L16,40 C28,28 34,0 30,-36 C14,-46 -14,-46 -30,-36Z', 'url(#kSkin)', 2.6)}
  ${cap(28, 4, 52, -26, 9, 7, 'url(#kSkin)', 2.4)}${L('M-14,-10 Q0,6 16,-12 M-6,14 Q4,22 14,10', '#16306E', 2, .6)}
  <circle cx="0" cy="0" r="7" fill="#C8303A" opacity=".85"/>
  <rect x="-22" y="38" width="44" height="14" rx="6" fill="url(#kGoldH)" stroke="#5a3606" stroke-width="2"/></g>`;
}
function handFlute(x, y, s = 1, rot = 0) { // fist wrapped around a flute running left-right
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">
  ${P('M-26,-26 C-36,-6 -30,24 -10,30 L20,30 C36,20 38,-14 26,-28 C10,-36 -12,-36 -26,-26Z', 'url(#kSkin)', 2.6)}
  ${[-18, -6, 6, 18].map(fx => P(`M${fx - 7},-6 C${fx - 8},12 ${fx + 8},12 ${fx + 7},-6`, 'url(#kSkin)', 2.2)).join('')}
  ${cap(-24, -20, -44, -2, 8, 7, 'url(#kSkin)', 2.4)}
  <rect x="-22" y="-44" width="44" height="14" rx="6" fill="url(#kGoldH)" stroke="#5a3606" stroke-width="2"/></g>`;
}
function handRelax(x, y, s = 1, rot = 0) {
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">${[-14, -4, 6, 15].map((fx, i) => cap(fx, 20, fx * 1.1, 58 - Math.abs(i - 1.5) * 5, 7, 6, 'url(#kSkin)', 2.2)).join('')}
  ${P('M-24,-24 C-30,0 -24,22 -14,30 L18,30 C26,20 30,0 24,-24 C10,-30 -10,-30 -24,-24Z', 'url(#kSkin)', 2.6)}${cap(-20, 0, -30, 34, 8, 6.5, 'url(#kSkin)', 2.2)}
  <rect x="-22" y="-34" width="44" height="14" rx="6" fill="url(#kGoldH)" stroke="#5a3606" stroke-width="2"/></g>`;
}
function flute(x1, y1, x2, y2) {
  const ang = angOf([x1, y1], [x2, y2]), Ln = Math.hypot(x2 - x1, y2 - y1);
  return `<g transform="translate(${x1},${y1}) rotate(${r1(ang)})"><rect x="0" y="-8" width="${r1(Ln)}" height="16" rx="8" fill="url(#kFlute)" stroke="#4a2408" stroke-width="2.5"/>
  ${[.12, .2].map(k => `<rect x="${r1(Ln * k)}" y="-9" width="10" height="18" fill="url(#kGoldH)"/>`).join('')}${[.5, .58, .66, .74, .82].map(k => `<circle cx="${r1(Ln * k)}" cy="0" r="3.4" fill="#2a1204"/>`).join('')}
  <path d="M${r1(Ln - 4)},8 q6,30 -4,52 M${r1(Ln - 2)},8 q14,24 8,46" stroke="#D8142E" stroke-width="4" fill="none"/><circle cx="${r1(Ln + 4)}" cy="58" r="6" fill="url(#kGold)"/></g>`;
}

// ---------- garment pieces ----------
function garlandK(t) { // dense white jasmine + red roses, long V to the thighs
  const pts = []; const N = 60;
  for (let i = 0; i <= N; i++) { const k = i / N, side = k < .5 ? -1 : 1, u = k < .5 ? k * 2 : (1 - k) * 2; // u 0 at neck -> 1 at bottom
    const x = side * (62 - 48 * u) + Math.sin(u * 3.1) * side * 6, y = -806 + u * 366; pts.push([x, y, i]); }
  let s = '';
  pts.forEach(([x, y, i]) => { if (i % 5 === 0) s += `<circle cx="${r1(x)}" cy="${r1(y)}" r="13" fill="#D41A2A" stroke="#6a0a10" stroke-width="2"/><path d="M${r1(x - 6)},${r1(y - 2)} q6,-8 12,0 q-6,8 -12,0" fill="none" stroke="#7A0A14" stroke-width="2"/><circle cx="${r1(x)}" cy="${r1(y)}" r="4" fill="#8A0A14"/>`;
    else s += `<circle cx="${r1(x)}" cy="${r1(y)}" r="10" fill="#FFFDF4" stroke="#B8A888" stroke-width="1.6"/><circle cx="${r1(x + 2)}" cy="${r1(y - 2)}" r="3" fill="#FFF4C8"/>`; });
  const sw = Math.sin(t * 1.4) * 4;
  s += `<path d="M-12,-430 L${r1(-8 + sw)},-380 M12,-430 L${r1(8 + sw)},-380" stroke="#D41A2A" stroke-width="5"/><path d="M${r1(-14 + sw)},-384 l14,40 l14,-40Z" fill="url(#kGold)" stroke="#5a3606" stroke-width="2"/><circle cx="0" cy="-436" r="16" fill="#D41A2A" stroke="#6a0a10" stroke-width="2"/>`;
  return s;
}
function jewels() {
  return `${P('M-58,-806 Q0,-768 58,-806 L56,-794 Q0,-756 -56,-794Z', 'url(#kGoldH)', 2, '#5a3606')}
  ${[-40, -20, 0, 20, 40].map(x => `<circle cx="${x}" cy="${r1(-786 + Math.abs(x) * -.28 + 6)}" r="5" fill="${x === 0 ? 'url(#kGem)' : 'url(#kEm)'}"/>`).join('')}
  ${L('M-66,-800 Q0,-694 66,-800', 'url(#kGold)', 6)}${L('M-74,-796 Q0,-656 74,-796', 'url(#kGold)', 4)}
  <path d="M0,-664 l16,18 -16,26 -16,-26Z" fill="url(#kGold)" stroke="#5a3606" stroke-width="2"/><circle cx="0" cy="-642" r="7" fill="url(#kGem)"/>`;
}
function dhoti(t) {
  const sw = Math.sin(t * 1.1) * 4;
  const legL = P(`M-96,-520 C-120,-420 -138,-300 -134,-190 C-130,-120 -106,-70 -84,-44 L-28,-44 C-24,-120 -22,-260 -4,-420 Z`, 'url(#kPit)');
  const legR = P(`M96,-520 C120,-420 138,-300 134,-190 C130,-120 106,-70 84,-44 L28,-44 C24,-120 22,-260 4,-420 Z`, 'url(#kPit)');
  const pleats = L('M-84,-480 C-102,-380 -112,-260 -108,-120 M-60,-460 C-72,-360 -76,-240 -72,-80 M-38,-440 C-42,-340 -44,-200 -48,-64 M84,-480 C102,-380 112,-260 108,-120 M60,-460 C72,-360 76,-240 72,-80 M38,-440 C42,-340 44,-200 48,-64', '#B8720C', 3, .6)
    + L('M-110,-300 C-98,-220 -92,-140 -94,-74 M110,-300 C98,-220 92,-140 94,-74', '#FFF0A0', 5, .5) + L('M-128,-200 C-110,-196 -96,-170 -90,-130 M128,-200 C110,-196 96,-170 90,-130', '#B8720C', 3, .5);
  const hems = `${P('M-88,-50 L-26,-50 L-30,-30 L-86,-30Z', 'url(#kRed)', 2.5)}${P('M88,-50 L26,-50 L30,-30 L86,-30Z', 'url(#kRed)', 2.5)}${L('M-86,-40 L-28,-40 M86,-40 L28,-40', 'url(#kGoldH)', 4)}`;
  const front = P(`M-30,-500 C-40,-420 -52,-330 ${-56 + sw},-262 L${-36 + sw},-272 L${-18 + sw},-256 L${0 + sw},-270 L${18 + sw},-256 L${36 + sw},-272 L${56 + sw},-262 C52,-330 40,-420 30,-500Z`, 'url(#kPit)', 2.5)
    + L(`M-18,-490 Q-28,-380 ${-36 + sw},-272 M0,-490 Q0,-380 ${0 + sw},-270 M18,-490 Q28,-380 ${36 + sw},-272`, '#B8720C', 2.5, .65)
    + L(`M${-56 + sw},-262 L${-36 + sw},-272 L${-18 + sw},-256 L${0 + sw},-270 L${18 + sw},-256 L${36 + sw},-272 L${56 + sw},-262`, '#D41A2A', 5);
  return legL + legR + pleats + hems + front;
}
function sash(t) { // red kamarband with knot and hanging flap
  const sw = Math.sin(t * 1.2) * 3;
  return `${P('M-98,-560 Q0,-538 98,-560 L106,-508 Q0,-484 -106,-508Z', 'url(#kRed)')}${L('M-100,-552 Q0,-530 100,-552 M-105,-514 Q0,-492 105,-514', 'url(#kGoldH)', 4)}
  ${P(`M-48,-520 C-60,-470 -58,-420 ${-44 + sw},-370 L${44 + sw},-370 C58,-420 60,-470 48,-520Z`, 'url(#kRed)', 2.5)}
  ${L(`M${-44 + sw},-372 L${44 + sw},-372`, 'url(#kGoldH)', 7)}${L(`M-20,-500 Q${-22 + sw / 2},-440 ${-16 + sw},-380 M18,-500 Q${20 + sw / 2},-440 ${16 + sw},-380`, '#6A0610', 2.5, .6)}
  ${P('M-26,-546 C-40,-530 -36,-506 -18,-500 L18,-500 C36,-506 40,-530 26,-546 C10,-556 -10,-556 -26,-546Z', 'url(#kRed)', 2.5)}
  <rect x="-104" y="-568" width="208" height="14" rx="6" fill="url(#kGoldH)" stroke="#5a3606" stroke-width="2"/>${[-70, -35, 0, 35, 70].map(x => `<circle cx="${x}" cy="-561" r="4" fill="url(#kGem)"/>`).join('')}`;
}
function shawlBack(t) {
  const w = Math.sin(t * 1.0) * 6;
  return P(`M-128,-800 Q0,-830 128,-800 C150,-760 158,-720 ${150 + w},-680 L${-150 + w},-680 C-158,-720 -150,-760 -128,-800Z`, 'url(#kShawl)') + L('M-120,-790 Q0,-818 120,-790', '#C8640A', 3, .5);
}
function ribbon(x0, y0, pts, w0, w1, fill) {
  const all = [[x0, y0], ...pts], n = all.length, Lp = [], Rp = [];
  for (let i = 0; i < n; i++) { const a = all[Math.max(0, i - 1)], b = all[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], ln = Math.hypot(dx, dy) || 1, nx = -dy / ln, ny = dx / ln, w = w0 + (w1 - w0) * i / (n - 1);
    Lp.push([all[i][0] + nx * w, all[i][1] + ny * w]); Rp.push([all[i][0] - nx * w, all[i][1] - ny * w]); }
  const path = 'M' + Lp.map(p => `${r1(p[0])},${r1(p[1])}`).join(' L') + ' L' + Rp.reverse().map(p => `${r1(p[0])},${r1(p[1])}`).join(' L') + 'Z';
  const end = Rp[0];
  return P(path, fill, 2.5) + L(`M${r1(Lp[n - 1][0])},${r1(Lp[n - 1][1])} L${r1(end[0])},${r1(end[1])}`, 'url(#kGoldH)', 7);
}
function shawlFront(t, la, ra) {
  const w = Math.sin(t * 1.0 + 1) * 10;
  const curve = (o, side) => { const pts = []; for (let i = 1; i <= 14; i++) { const k = i / 14; pts.push([o[0] + side * (k * 36 + Math.sin(k * Math.PI * 1.6) * 18) + side * w * k, o[1] + k * 330]); } return pts; };
  const left = ribbon(la[0] + 6, la[1] - 8, curve([la[0] + 6, la[1] - 8], -1), 14, 28, 'url(#kShawl)');
  const right = ribbon(ra[0] - 6, ra[1] - 8, curve([ra[0] - 6, ra[1] - 8], 1), 14, 28, 'url(#kShawl)');
  const fold = (o, side) => { const c = curve(o, side); return L('M' + c.slice(2, 12).map(p => `${r1(p[0] - side * 6)},${r1(p[1])}`).join(' L'), '#C8640A', 2.5, .55); };
  return left + right + fold([la[0] + 6, la[1] - 8], -1) + fold([ra[0] - 6, ra[1] - 8], 1);
}
// ---------- head ----------
function crownK(t) {
  const fw = Math.sin(t * 1.3) * 3;
  const feather = `<g transform="translate(-34,-1004) rotate(${r1(-24 + fw)})">${L('M0,0 Q-6,-80 0,-170', '#5A7A1A', 4)}
    ${[...Array(12)].map((_, i) => L(`M0,${-20 - i * 12} q${i % 2 ? 30 : -30},-6 ${i % 2 ? 44 : -44},-24`, i % 3 ? '#2FA06A' : '#1A7A9A', 3)).join('')}
    <ellipse cx="0" cy="-176" rx="38" ry="52" fill="#178A5A" stroke="#0A4A2A" stroke-width="2"/><ellipse cx="0" cy="-172" rx="27" ry="38" fill="#E8B62A"/><ellipse cx="0" cy="-168" rx="18" ry="25" fill="#1A6AD0"/><ellipse cx="0" cy="-165" rx="9" ry="13" fill="#0B2A6A"/></g>`;
  return `${KOPT.feather === false ? '' : feather}
  ${P('M-62,-932 L-56,-968 Q-50,-992 -40,-1000 L-34,-1030 Q-20,-1046 -14,-1060 L0,-1100 L14,-1060 Q20,-1046 34,-1030 L40,-1000 Q50,-992 56,-968 L62,-932Z', 'url(#kGold)', 3, '#5a3606')}
  ${L('M-58,-966 Q0,-982 58,-966 M-44,-1000 Q0,-1012 44,-1000 M-30,-1032 Q0,-1040 30,-1032', '#8a5a0c', 3)}
  ${[-40, -20, 0, 20, 40].map(x => `<path d="M${x},-980 l7,-14 l7,14Z" fill="url(#kGoldH)" stroke="#5a3606" stroke-width="1.5" transform="translate(-7,0)"/>`).join('')}
  <path d="M0,-1030 l16,22 -16,26 -16,-26Z" fill="url(#kGem)" stroke="#5a3606" stroke-width="2"/>
  <circle cx="-26" cy="-1012" r="6" fill="url(#kEm)"/><circle cx="26" cy="-1012" r="6" fill="url(#kEm)"/><circle cx="0" cy="-1106" r="9" fill="url(#kGold)" stroke="#5a3606" stroke-width="2"/>
  ${P('M-66,-918 L66,-918 L64,-944 L-64,-944Z', 'url(#kGoldH)', 2.5, '#5a3606')}
  ${[-48, -32, -16, 0, 16, 32, 48].map(x => `<circle cx="${x}" cy="-931" r="${x === 0 ? 6 : 4}" fill="${x === 0 ? 'url(#kGem)' : '#FFF6D8'}"/>`).join('')}
  <g transform="scale(1,1)">${P('M-60,-930 C-76,-934 -86,-950 -84,-966 C-74,-956 -66,-950 -58,-950Z', 'url(#kGold)', 2, '#5a3606')}${P('M-62,-940 C-82,-952 -86,-976 -76,-992 C-70,-976 -64,-966 -58,-962Z', 'url(#kGold)', 2, '#5a3606')}${P('M-60,-952 C-70,-972 -66,-996 -54,-1006 C-54,-988 -52,-976 -50,-968Z', 'url(#kGold)', 2, '#5a3606')}<circle cx="-66" cy="-944" r="4" fill="url(#kGem)"/></g><g transform="scale(-1,1)">${P('M-60,-930 C-76,-934 -86,-950 -84,-966 C-74,-956 -66,-950 -58,-950Z', 'url(#kGold)', 2, '#5a3606')}${P('M-62,-940 C-82,-952 -86,-976 -76,-992 C-70,-976 -64,-966 -58,-962Z', 'url(#kGold)', 2, '#5a3606')}${P('M-60,-952 C-70,-972 -66,-996 -54,-1006 C-54,-988 -52,-976 -50,-968Z', 'url(#kGold)', 2, '#5a3606')}<circle cx="-66" cy="-944" r="4" fill="url(#kGem)"/></g>`;
}
function curl(x, y, r, dir = 1, col = '#120C1E') { // one spiral lock
  const hl = `M${r1(x + dir * r * .55)},${r1(y)} A${r1(r * .55)},${r1(r * .55)} 0 1 ${dir > 0 ? 0 : 1} ${r1(x)},${r1(y - r * .55)} A${r1(r * .32)},${r1(r * .32)} 0 1 ${dir > 0 ? 0 : 1} ${r1(x - dir * r * .1)},${r1(y + r * .05)}`;
  return `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${col}" stroke="#05030A" stroke-width="1.6"/>${L(hl, '#3A3060', Math.max(1.2, r * .11), .75)}<circle cx="${r1(x - r * .35)}" cy="${r1(y - r * .4)}" r="${r1(r * .18)}" fill="#5A4E90" opacity=".45"/>`;
}
function curlChain(x0, y0, x1, y1, n, r0, r1_, dir) { let s = ''; for (let i = 0; i < n; i++) { const k = i / (n - 1), sw = Math.sin(k * Math.PI * 2) * 6 * dir; s += curl(x0 + (x1 - x0) * k + sw, y0 + (y1 - y0) * k, r0 + (r1_ - r0) * k, (i % 2 ? -1 : 1) * dir); } return s; }
function headK(t, o = {}) {
  const bl = o.blink || 0, look = o.look || 0, sm = o.smile == null ? 1 : o.smile, sway = Math.sin(t * 1.2) * 2;
  const eye = side => {
    const sy = Math.max(.07, 1 - bl), id = 'ec' + (side > 0 ? 'R' : 'L');
    const shape = 'M-14,2 C-8,-10 8,-12 17,-3 C8,6 -6,7 -14,2Z';
    return `<g transform="translate(${side * 21},-903) scale(${side},1)">
      <clipPath id="${id}"><path d="${shape}" transform="scale(1,${r1(sy * 100) / 100})"/></clipPath>
      <g transform="scale(1,${r1(sy * 100) / 100})">${P(shape, '#FCF8F0', 1.2, '#2a1a30')}</g>
      <g clip-path="url(#${id})"><circle cx="${r1(1.5 + look * side)}" cy="-1.5" r="7.8" fill="url(#kIris)"/><circle cx="${r1(1.5 + look * side)}" cy="-1.5" r="3.6" fill="#050203"/>
        <circle cx="${r1(4.4 + look * side)}" cy="-4.6" r="2.4" fill="#fff"/><circle cx="${r1(-1 + look * side)}" cy="2" r="1.1" fill="#fff" opacity=".85"/>${L('M-14,-6 C-6,-11 8,-12 17,-6', '#000', 3, .25)}</g>
      ${L(`M-15,2 C-8,${r1(-10 * sy)} 8,${r1(-12 * sy)} 17,${r1(-3 * sy)} Q22,${r1(-5 * sy)} 26,${r1(-10 * sy)}`, '#07030A', 3.4)}
      ${L(`M-12,${r1(-6 - 6 * sy)} C-4,${r1(-14 - 5 * sy)} 9,${r1(-16 - 4 * sy)} 16,${r1(-8 - 3 * sy)}`, '#18306E', 1.5, .7)}
      ${L('M-12,4 C-4,8 8,7 16,0', '#07030A', 1.4, .55)}
      ${P('M-13,-19 C-6,-28 9,-31 24,-22 C10,-26 -3,-24 -13,-14Z', '#07030A', 1, '#07030A')}</g>`;
  };
  let back = P('M-62,-940 C-92,-900 -104,-840 -100,-790 C-104,-750 -98,-712 -86,-690 L86,-690 C98,-712 104,-750 100,-790 C104,-840 92,-900 62,-940Z', '#120C1E', 2.5);
  back += curlChain(-86, -860, -104, -700, 6, 15, 19, -1) + curlChain(86, -860, 104, -700, 6, 15, 19, 1) + curlChain(-66, -800, -82, -690, 4, 14, 17, 1) + curlChain(66, -800, 82, -690, 4, 14, 17, -1);
  const face = `
    ${P('M-55,-914 C-56,-884 -50,-862 -36,-848 C-24,-838 -12,-834 0,-834 C12,-834 24,-838 36,-848 C50,-862 56,-884 55,-914 C54,-948 30,-964 0,-964 C-30,-964 -54,-948 -55,-914Z', 'url(#kFace)')}
    ${P('M30,-940 C50,-922 54,-890 46,-864 C40,-852 30,-844 18,-838 C34,-856 42,-880 40,-906 C38,-924 34,-934 30,-940Z', '#16306E', 0, 'none', 'opacity=".35"')}
    ${L('M-40,-920 C-44,-900 -44,-880 -38,-866', '#9CC0F8', 4, .35)}
    <ellipse cx="-32" cy="-874" rx="13" ry="8" fill="url(#kBlush)"/><ellipse cx="32" cy="-874" rx="13" ry="8" fill="url(#kBlush)"/>
    <ellipse cx="-57" cy="-896" rx="8" ry="15" fill="#2E58B8" stroke="${KOL}" stroke-width="2"/><ellipse cx="57" cy="-896" rx="8" ry="15" fill="#2E58B8" stroke="${KOL}" stroke-width="2"/>
    ${eye(-1)}${eye(1)}
    ${L('M-4,-914 C-5,-900 -6,-888 -8,-876', '#16306E', 2.2, .55)}${L('M3,-910 C4,-898 4,-888 3,-880', '#9CC0F8', 3, .5)}
    ${L('M-9,-874 Q-12,-866 -6,-864 Q0,-861 6,-864 Q12,-866 9,-874', '#16306E', 2.2, .9)}<ellipse cx="2" cy="-872" rx="4" ry="2.4" fill="#A8C8FF" opacity=".55"/>
    ${P(`M-16,${-857 - sm} Q-8,-861 -3,-859 Q0,-861 3,-859 Q8,-861 16,${-857 - sm} Q0,-854 -16,${-857 - sm}Z`, '#7A2A4E', 1.3, '#3A0618')}
    ${P('M-12,-855 Q0,-845 12,-855 Q0,-852.5 -12,-855Z', '#A4527C', 1.1, '#3A0618')}<ellipse cx="0" cy="-850" rx="5" ry="1.6" fill="#E8A0C0" opacity=".6"/>
    ${L(`M-19,${-860 - sm * 1.6} q-3,3 -1,6 M19,${-860 - sm * 1.6} q3,3 1,6`, '#16306E', 1.6, .6)}
    <ellipse cx="0" cy="-840" rx="8" ry="3" fill="#7AA2E8" opacity=".4"/>
    ${KOPT.tilak === false ? '' : `${P('M-7,-916 Q0,-948 7,-916 L4,-916 Q0,-940 -4,-916Z', '#FFF2C8', 1, '#C8A040')}<path d="M0,-918 L0,-942" stroke="#D41A2A" stroke-width="3"/>`}<circle cx="0" cy="-912" r="2.4" fill="#D41A2A"/>
    ${P('M-56,-928 C-46,-946 -24,-952 0,-948 C24,-952 46,-946 56,-928 L58,-946 Q0,-978 -58,-946Z', '#120C1E', 2)}
    ${[-50, -38, 38, 50].map((x, i) => curl(x, -934 + Math.abs(x) * .08, 7.5, x < 0 ? 1 : -1)).join('')}
    ${curlChain(-60, -918, -70, -800, 5, 9, 12, 1)}${curlChain(60, -918, 70, -800, 5, 9, 12, -1)}
    <g transform="translate(0,${r1(sway)})"><g><circle cx="-62" cy="-866" r="8" fill="url(#kGold)" stroke="#5a3606" stroke-width="1.6"/><path d="M-62,-858 c-12,6 -12,20 0,26 c12,-6 12,-20 0,-26Z" fill="url(#kGold)" stroke="#5a3606" stroke-width="1.6"/><circle cx="-62" cy="-845" r="4" fill="url(#kGem)"/><circle cx="-62" cy="-826" r="4" fill="#FFF8EC" stroke="#B8A888"/></g>
    <g><circle cx="62" cy="-866" r="8" fill="url(#kGold)" stroke="#5a3606" stroke-width="1.6"/><path d="M62,-858 c-12,6 -12,20 0,26 c12,-6 12,-20 0,-26Z" fill="url(#kGold)" stroke="#5a3606" stroke-width="1.6"/><circle cx="62" cy="-845" r="4" fill="url(#kGem)"/><circle cx="62" cy="-826" r="4" fill="#FFF8EC" stroke="#B8A888"/></g></g>`;
  const top = KOPT.crown === false ? (KOPT.topknot ? `${P('M-30,-958 C-34,-1000 -16,-1022 0,-1022 C16,-1022 34,-1000 30,-958Z', '#120C1E', 2)}${curl(-12, -1004, 9, 1)}${curl(12, -1002, 9, -1)}${curl(0, -1020, 8, 1)}<path d="M-26,-962 Q0,-972 26,-962" stroke="url(#kGoldH)" stroke-width="6" fill="none"/>` : `${P('M-56,-940 C-50,-972 -26,-986 0,-986 C26,-986 50,-972 56,-940Z', '#120C1E', 2)}${[-40, -20, 0, 20, 40].map((x, i) => curl(x, -962 - (2 - Math.abs(i - 2)) * 6, 10, i % 2 ? 1 : -1)).join('')}<path d="M-56,-940 Q0,-958 56,-940" stroke="url(#kGoldH)" stroke-width="5" fill="none"/>`) : `<g transform="translate(0,-12)">${crownK(t)}</g>`;
  return { back, front: face + top };
}
// ---------- torso ----------
function torsoK() {
  return `${P('M-24,-846 L24,-846 L34,-796 L-34,-796Z', 'url(#kSkin)', 2.5)}${L('M-18,-830 Q0,-818 18,-830','#16306E',4,.4)}
  ${P('M-90,-560 C-96,-620 -124,-676 -136,-752 Q-134,-798 -64,-806 L64,-806 Q134,-798 136,-752 C124,-676 96,-620 90,-560 Q0,-542 -90,-560Z', 'url(#kSkin)')}
  ${L('M-118,-730 Q-60,-664 -6,-716 M118,-730 Q60,-664 6,-716', '#16306E', 4, .55)}
  ${L('M0,-712 L0,-590 M-34,-660 Q-18,-652 -6,-660 M34,-660 Q18,-652 6,-660 M-30,-620 Q-16,-612 -6,-620 M30,-620 Q16,-612 6,-620', '#16306E', 3, .45)}
  <ellipse cx="0" cy="-580" rx="4" ry="6" fill="#16306E" opacity=".6"/>
  ${L('M-126,-752 C-118,-696 -100,-636 -92,-580', '#16306E', 11, .3)}${L('M70,-780 Q110,-770 132,-740', '#9ABCF4', 6, .5)}${L('M-66,-772 Q-30,-790 -6,-760', '#8FB2F0', 5, .45)}
  ${L('M-120,-790 Q-10,-680 96,-566', '#FFF8EA', 4.5)}`;
}

// ---------- full character ----------
// KOPT.bulk (default 1): broad heroic build — wider shoulders/chest, thicker limbs, muscle lines.
function krishnaHD(t = 0, o = {}) {
  const B = KOPT.bulk || 1;
  return krishnaCore(t, o, B, (B - 1) * 122);
}
function muscleLines(B) {
  const k = (B - 1) * 4;
  return `${L('M-132,-748 Q-70,-690 -8,-726 M132,-748 Q70,-690 8,-726', '#000', 5, .22 + k * .1)}
  ${L('M-26,-686 Q-14,-678 -4,-686 M26,-686 Q14,-678 4,-686 M-28,-646 Q-14,-638 -4,-646 M28,-646 Q14,-638 4,-646 M-26,-606 Q-14,-598 -4,-606 M26,-606 Q14,-598 4,-606', '#000', 3.5, .2 + k * .08)}
  ${L('M-118,-700 C-110,-650 -100,-610 -92,-570 M118,-700 C110,-650 100,-610 92,-570', '#000', 4, .16)}
  ${L('M-104,-780 Q-60,-796 -20,-772 M104,-780 Q60,-796 20,-772', '#FFFFFF', 6, .28)}`;
}
function krishnaCore(t = 0, o = {}, B = 1, SX = 0) {
  const pose = o.pose || 'abhaya', bl = o.blink || 0;
  const S = p => Math.abs(p[0]) > 60 ? [p[0] + Math.sign(p[0]) * SX, p[1]] : p;
  const seg2 = (a, b, w1, w2, s) => window.seg2(a, b, w1 * B, w2 * B, s), armlet = (c, ang, w) => window.armlet(c, ang, w * B), HS = .82 * (1 + (B - 1) * .6);
  const SR = S([-122, -772]), SL = S([122, -772]); // shoulders (character right, left)
  let rArm = '', lArm = '', props = '', rFore = SR, lFore = SL, drapeR, drapeL;
  if (pose === 'abhaya') {
    const e = S([-196, -626]), w = S([-190, -778]);
    rArm = seg2(SR, e, 25, 19, -1) + seg2(e, w, 18, 13, -1) + armlet([lerpK(SR[0], e[0], .42), lerpK(SR[1], e[1], .42)], angOf(SR, e) + 90, 25) + handAbhaya(w[0], w[1] - 14, HS, 4);
    drapeR = e;
    const e2 = S([168, -604]), w2 = S([184, -470]);
    lArm = seg2(SL, e2, 25, 19, 1) + seg2(e2, w2, 18, 13, 1) + armlet([lerpK(SL[0], e2[0], .42), lerpK(SL[1], e2[1], .42)], angOf(SL, e2) + 90, 25);
    props = KOPT.prop ? KOPT.prop(t, w2) : KOPT.spear ? spearK(t, w2[0] + 4) + handFlute(w2[0] + 4, w2[1] + 22, .82, -90) : KOPT.flute === false ? handRelax(w2[0], w2[1] + 16, .82, -4) : flute(136, -370, 300, -560) + handFlute(w2[0] + 2, w2[1] + 22, .82, -40);
    if (KOPT.chakra) props += chakraK(t, w[0] - 4, w[1] - 108);
    drapeL = e2;
  } else if (pose === 'flute') { // playing the flute held to the lips, pointing to viewer's right
    const e = S([-150, -610]), w = [-40, -770]; const e2 = S([180, -650]), w2 = S([100, -800]);
    rArm = seg2(SR, e, 25, 19, -1) + seg2(e, w, 18, 13, -1) + armlet([lerpK(SR[0], e[0], .42), lerpK(SR[1], e[1], .42)], angOf(SR, e) + 90, 25);
    lArm = seg2(SL, e2, 25, 19, 1) + seg2(e2, w2, 18, 13, 1) + armlet([lerpK(SL[0], e2[0], .42), lerpK(SL[1], e2[1], .42)], angOf(SL, e2) + 90, 25);
    props = flute(-60, -848, 260, -790) + handFlute(w[0] + 2, w[1] - 52, .82, 100) + handFlute(w2[0] + 8, w2[1] - 20, .82, 80);
    drapeR = e; drapeL = e2;
  } else if (pose === 'namaste') {
    const e = S([-150, -640]), w = [-22, -700]; const e2 = S([150, -640]), w2 = [22, -700];
    rArm = seg2(SR, e, 25, 19, -1) + seg2(e, w, 18, 13, -1) + armlet([lerpK(SR[0], e[0], .42), lerpK(SR[1], e[1], .42)], angOf(SR, e) + 90, 25);
    lArm = seg2(SL, e2, 25, 19, 1) + seg2(e2, w2, 18, 13, 1) + armlet([lerpK(SL[0], e2[0], .42), lerpK(SL[1], e2[1], .42)], angOf(SL, e2) + 90, 25);
    props = P('M-20,-680 Q-24,-736 -2,-786 L2,-786 Q24,-736 20,-680 Q0,-668 -20,-680Z', 'url(#kSkin)', 2.4) + L('M0,-782 L0,-676', KOL, 1.8);
    drapeR = e; drapeL = e2;
  } else { // relaxed, flute in left hand
    const e = S([-160, -612]), w = S([-156, -462]); const e2 = S([164, -610]), w2 = S([172, -466]);
    rArm = seg2(SR, e, 25, 19, -1) + seg2(e, w, 18, 13, -1) + armlet([lerpK(SR[0], e[0], .42), lerpK(SR[1], e[1], .42)], angOf(SR, e) + 90, 25) + handRelax(w[0], w[1] + 16, HS, 4);
    lArm = seg2(SL, e2, 25, 19, 1) + seg2(e2, w2, 18, 13, 1) + armlet([lerpK(SL[0], e2[0], .42), lerpK(SL[1], e2[1], .42)], angOf(SL, e2) + 90, 25);
    props = KOPT.prop ? KOPT.prop(t, w2) : flute(150, -360, 230, -600) + handFlute(w2[0] + 2, w2[1] + 20, .82, -72);
    drapeR = e; drapeL = e2;
  }
  const h = KOPT.head ? KOPT.head(t, o) : headK(t, { blink: bl, look: o.look || 0, smile: o.smile });
  const foot = sx => `<g transform="scale(${sx},1)">${P('M-44,-36 C-50,-20 -66,-10 -92,-6 C-106,-4 -110,6 -98,10 L-52,10 C-40,10 -34,0 -34,-12 L-36,-36Z', 'url(#kSkin)', 2.5)}${[-96, -86, -76, -66].map((x, i) => `<ellipse cx="${x}" cy="${5 - i}" rx="6" ry="5" fill="#3E6ACA" stroke="${KOL}" stroke-width="1.4"/>`).join('')}${L('M-46,-24 Q-60,-14 -78,-12', '#16306E', 2.5, .5)}</g>`;
  const feet = `${foot(1)}${foot(-1)}
    ${L('M-34,-30 Q-40,-22 -52,-22 M34,-30 Q40,-22 52,-22', '#F2C24A', 6)}${KOPT.extraFeet || ''}`;
  const hs = `translate(0,-842) scale(${KOPT.headScale || 1.14}) translate(0,842)`;
  const wx = sc => B === 1 ? '' : `transform="scale(${r1(sc * 100) / 100},1)"`;
  const body = `${KOPT.shawl === false ? '' : `<g ${wx(B)}>${shawlBack(t)}</g>`}<g transform="${hs}">${h.back}</g>${feet}<g ${wx(1 + (B - 1) * .55)}>${dhoti(t)}</g><g ${wx(B)}>${torsoK()}${B === 1 ? '' : muscleLines(B)}</g>${jewels()}<g ${wx(1 + (B - 1) * .7)}>${sash(t)}</g>${KOPT.garland === false ? '' : garlandK(t)}<g ${wx(B)}>${KOPT.extraChest || ''}</g><g transform="${hs}">${h.front}</g>${rArm}${lArm}${props}${KOPT.shawl === false ? '' : shawlFront(t, [drapeR[0], drapeR[1]], [drapeL[0], drapeL[1]])}`;
  return body;
}
function chakraK(t, x, y) { const a = t * 150; let teeth = 'M'; for (let i = 0; i < 48; i++) { const an = i * Math.PI / 24, rr = i % 2 ? 36 : 30; teeth += `${r1(Math.cos(an) * rr)},${r1(Math.sin(an) * rr)} `; }
  return `<circle cx="${x}" cy="${y}" r="110" fill="url(#kAura)"/><g transform="translate(${x},${y}) rotate(${r1(a)})"><path d="${teeth}Z" fill="url(#kGold)" stroke="#7a4806" stroke-width="2"/><circle r="26" fill="#E8A82A" stroke="#7a4806" stroke-width="2"/>${[...Array(8)].map((_, i) => `<line x1="0" y1="0" x2="${r1(24 * Math.cos(i * .785))}" y2="${r1(24 * Math.sin(i * .785))}" stroke="#8a5a0c" stroke-width="3"/>`).join('')}<circle r="8" fill="#FFF8D8"/></g>`; }
function spearK(t, x) { return `<rect x="${x - 6}" y="-1100" width="12" height="1100" rx="5" fill="url(#kFlute)" stroke="#4a2408" stroke-width="2"/>${[-1000, -700, -300].map(y => `<rect x="${x - 8}" y="${y}" width="16" height="10" rx="3" fill="url(#kGoldH)"/>`).join('')}<path d="M${x},-1240 C${x + 26},-1180 ${x + 22},-1130 ${x + 10},-1100 L${x - 10},-1100 C${x - 22},-1130 ${x - 26},-1180 ${x},-1240Z" fill="url(#kGold)" stroke="#5a3606" stroke-width="2.5"/>${L(`M${x},-1230 L${x},-1106`, '#FFF4C0', 2)}<path d="M${x - 18},-1100 L${x + 18},-1100 L${x + 10},-1086 L${x - 10},-1086Z" fill="url(#kGoldH)" stroke="#5a3606" stroke-width="2"/>`; }
function lerpK(a, b, k) { return a + (b - a) * k; }
function krishnaWithRim(t, o = {}) { const b = krishnaHD(t, o); return `<g filter="url(#kRim)" opacity=".85">${b}</g>${b}`; }
