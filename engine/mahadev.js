// ---------- Mahadev HD character (2-arm and 4-arm Mahakal) — uses helpers from krishna.js ----------
function mdefs() {
  let spots = ''; let sd = 11; const rr = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 16; i++) spots += `<path d="M${r1(rr() * 70)},${r1(rr() * 70)} m-6,0 a6,5 0 1 0 12,0 a6,5 0 1 0 -12,0" fill="none" stroke="#3a1e08" stroke-width="3"/><circle cx="${r1(rr() * 70)}" cy="${r1(rr() * 70)}" r="2.6" fill="#3a1e08"/>`;
  return `<defs><pattern id="mLeo" width="70" height="70" patternUnits="userSpaceOnUse"><rect width="70" height="70" fill="#D8A24A"/>${spots}</pattern>
  <linearGradient id="mSaff" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C8580E"/><stop offset=".35" stop-color="#F08A26"/><stop offset=".6" stop-color="#FFA640"/><stop offset="1" stop-color="#B84E0C"/></linearGradient>
  <linearGradient id="mSnake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ABA4A"/><stop offset="1" stop-color="#2E6A22"/></linearGradient>
  <linearGradient id="mSteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8A94A6"/><stop offset=".5" stop-color="#F4F7FC"/><stop offset="1" stop-color="#9AA4B6"/></linearGradient>
  <radialGradient id="mEye3"><stop offset="0" stop-color="#FFF4C0"/><stop offset=".5" stop-color="#FF8A1A"/><stop offset="1" stop-color="#C8300A"/></radialGradient>
  <radialGradient id="mFire"><stop offset="0" stop-color="#FFF6C8" stop-opacity="1"/><stop offset=".35" stop-color="#FFA53A" stop-opacity=".6"/><stop offset="1" stop-color="#FF5A00" stop-opacity="0"/></radialGradient>
  <radialGradient id="mMoon"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".95"/><stop offset=".4" stop-color="#CFE4FF" stop-opacity=".45"/><stop offset="1" stop-color="#9CC6F4" stop-opacity="0"/></radialGradient></defs>`;
}
const ashStripes = (a, b, k = .5, w = 22) => { const x = a[0] + (b[0] - a[0]) * k, y = a[1] + (b[1] - a[1]) * k, ang = angOf(a, b) + 90; return `<g transform="translate(${r1(x)},${r1(y)}) rotate(${r1(ang)})">${[-9, 0, 9].map(o => `<path d="M${-w * .75},${o} Q0,${o + 3} ${w * .75},${o}" stroke="#F4F2EC" stroke-width="3.6" fill="none" stroke-linecap="round" opacity=".92"/>`).join('')}</g>`; };
const rudBand = (c, ang, w) => { let s = ''; for (let i = -3; i <= 3; i++) s += `<circle cx="${r1(i * w / 3.4)}" cy="0" r="5.5" fill="#6a2c14" stroke="#2a1006" stroke-width="1.2"/>`; return `<g transform="translate(${r1(c[0])},${r1(c[1])}) rotate(${r1(ang)})">${s}</g>`; };
function trishulM(x, top, t) {
  const rib = Math.sin(t * 2) * 6;
  return `<rect x="${x - 8}" y="${top}" width="16" height="${-top}" rx="6" fill="url(#kFlute)" stroke="#4a2408" stroke-width="2.5"/>
  ${[.08, .3, .55, .8].map(k => `<rect x="${x - 10}" y="${r1(top * (1 - k))}" width="20" height="12" rx="4" fill="url(#kGoldH)" stroke="#5a3606" stroke-width="1.5"/>`).join('')}
  <g transform="translate(${x},${top})">
    ${P('M-12,0 L12,0 L16,-24 L-16,-24Z', 'url(#kGoldH)', 2, '#5a3606')}<circle cx="0" cy="-12" r="5" fill="url(#kGem)"/>
    ${P('M-6,-24 L-6,-170 L0,-212 L6,-170 L6,-24Z', 'url(#mSteel)', 2.5, '#3a3a46')}
    ${P('M-16,-24 C-62,-30 -78,-80 -66,-150 L-58,-190 L-52,-146 C-58,-96 -44,-58 -10,-44Z', 'url(#mSteel)', 2.5, '#3a3a46')}
    ${P('M16,-24 C62,-30 78,-80 66,-150 L58,-190 L52,-146 C58,-96 44,-58 10,-44Z', 'url(#mSteel)', 2.5, '#3a3a46')}
    ${L('M0,-30 L0,-196 M-60,-140 C-66,-90 -52,-56 -16,-40 M60,-140 C66,-90 52,-56 16,-40', '#FFFFFF', 2, .6)}
    <g transform="translate(0,46)">${P('M-24,-16 L24,-16 L-24,16 L24,16Z', '#B5651D', 2.5, '#3a1a04')}${L('M-24,0 L24,0', '#E8C88A', 3)}${P('M-26,-18 L26,-18', 'none', 4, '#7a3a10')}${P('M-26,18 L26,18', 'none', 4, '#7a3a10')}</g>
    ${L(`M8,40 C28,${60 + rib} 22,${110 + rib} 36,150 M4,44 C18,${80 - rib} 10,${120 - rib} 18,170`, '#D41A2A', 5)}</g>`;
}
function damruHand(x, y, s = 1, rot = 0) {
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">${handFlute(0, 0, 1, 0).replace(/^<g[^>]*>/, '<g>')}<g transform="translate(0,-58)">${P('M-26,-24 L26,-24 L-26,24 L26,24Z', '#B5651D', 2.5, '#3a1a04')}${L('M-26,0 L26,0', '#E8C88A', 3)}${L('M-28,-26 L28,-26 M-28,26 L28,26', '#7a3a10', 5)}<circle cx="-34" cy="6" r="5" fill="#3a1a04"/><circle cx="34" cy="-6" r="5" fill="#3a1a04"/>${L('M-26,0 Q-34,2 -34,6 M26,0 Q34,-2 34,-6', '#3a1a04', 1.5)}</g>${L('M14,-30 q22,20 14,50', '#D41A2A', 4)}</g>`;
}
function flameHand(x, y, s, t, rot = 0) {
  const fl = Math.sin(t * 9) * 4;
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><circle cx="0" cy="-110" r="120" fill="url(#mFire)"/>
  ${P(`M-34,-60 C-46,-110 -20,-150 ${-6 + fl},-200 C0,-160 20,-150 24,-120 C30,-140 40,-140 38,-110 C44,-80 30,-56 0,-52 C-20,-52 -30,-56 -34,-60Z`, '#FF7A1A', 2, '#B8300A')}
  ${P(`M-18,-62 C-24,-96 -8,-120 ${0 + fl / 2},-150 C6,-120 18,-100 16,-76 C14,-62 4,-56 -4,-56Z`, '#FFD84A', 0, 'none')}<ellipse cx="0" cy="-74" rx="8" ry="14" fill="#FFF8E0"/>
  ${handAbhaya(0, 0, 1, 0).replace(/^<g[^>]*>/, '<g>')}</g>`;
}
function snakeCoil(t) { // cobra coiled around the neck, hood rising over the left shoulder (viewer right)
  const fl = Math.sin(t * 8) > .55;
  return `${L('M-64,-818 Q0,-772 64,-818', '#173210', 26)}${L('M-64,-818 Q0,-772 64,-818', 'url(#mSnake)', 19)}${L('M-58,-812 Q0,-772 58,-812', '#D8C870', 3, .7).replace('/>', ' stroke-dasharray="7 9"/>')}
  ${L('M64,-818 C96,-830 104,-858 96,-880', '#173210', 24)}${L('M64,-818 C96,-830 104,-858 96,-880', 'url(#mSnake)', 17)}
  <g transform="translate(96,-900)">${P('M0,34 C-30,22 -36,-14 -20,-36 C-10,-48 10,-48 20,-36 C36,-14 30,22 0,34Z', 'url(#mSnake)', 2.5, '#122a0c')}
    ${P('M0,26 C-14,14 -16,-8 -8,-20 C-4,-26 4,-26 8,-20 C16,-8 14,14 0,26Z', '#E8D890', 1, '#8A7A30')}${L('M-8,-4 Q0,2 8,-4 M-9,6 Q0,12 9,6', '#8A7A30', 1.5)}
    <ellipse cx="0" cy="-44" rx="13" ry="10" fill="url(#mSnake)" stroke="#122a0c" stroke-width="2"/><circle cx="-5" cy="-47" r="2.4" fill="#FFD23A"/><circle cx="5" cy="-47" r="2.4" fill="#FFD23A"/>
    ${fl ? L('M0,-54 L0,-66 M0,-66 l-4,-6 M0,-66 l4,-6', '#C01818', 2) : ''}</g>`;
}
function jataBun(t) {
  const strands = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#15101E" stroke="#05030A" stroke-width="2"/>${[-.6, -.2, .2, .6].map(k => L(`M${r1(cx - rx * .9)},${r1(cy + ry * k * .6)} Q${cx},${r1(cy + ry * (k * .6 - .5))} ${r1(cx + rx * .9)},${r1(cy + ry * k * .6)}`, '#3E3460', 3, .8)).join('')}`;
  const g = Math.sin(t * 1.5) * 3;
  return `${L(`M10,-1086 C30,-1120 ${60 + g},-1110 ${70 + g},-1060 C${78 + g},-1020 ${66 + g},-990 ${80 + g},-950`, '#CFE8FF', 6, .65)}${L(`M10,-1086 C30,-1120 ${60 + g},-1110 ${70 + g},-1060`, '#FFFFFF', 2, .8)}
  ${strands(0, -980, 54, 34)}${strands(0, -1018, 44, 28)}${strands(0, -1052, 32, 22)}${strands(0, -1078, 18, 14)}
  ${rudBand([0, -962], 0, 52)}
  <circle cx="-40" cy="-1030" r="56" fill="url(#mMoon)"/>${P('M-30,-1074 A30,30 0 1 0 -8,-1006 A22,22 0 1 1 -30,-1074Z', '#F6FAFF', 2, '#8A9CB8')}`;
}
function headM(t, o = {}) {
  const lid = .28, bl = o.blink || 0, look = o.look || 0;
  const eye = side => {
    const sy = Math.max(.07, 1 - Math.max(bl, lid)), id = 'mec' + (side > 0 ? 'R' : 'L');
    const shape = 'M-14,2 C-8,-10 8,-12 17,-3 C8,6 -6,7 -14,2Z';
    return `<g transform="translate(${side * 21},-903) scale(${side},1)">
      <clipPath id="${id}"><path d="${shape}" transform="scale(1,${r1(sy * 100) / 100})"/></clipPath>
      <g transform="scale(1,${r1(sy * 100) / 100})">${P(shape, '#FCF8F0', 1.2, '#2a1a30')}</g>
      <g clip-path="url(#${id})"><circle cx="${r1(1.5 + look * side)}" cy="0" r="7.8" fill="url(#kIris)"/><circle cx="${r1(1.5 + look * side)}" cy="0" r="3.4" fill="#050203"/><circle cx="${r1(4 + look * side)}" cy="-2.6" r="2" fill="#fff"/></g>
      ${L(`M-15,2 C-8,${r1(-10 * sy)} 8,${r1(-12 * sy)} 17,${r1(-3 * sy)} Q22,${r1(-5 * sy)} 26,${r1(-9 * sy)}`, '#07030A', 3.6)}
      ${L(`M-13,-11 C-4,-18 9,-19 17,-11`, '#2A3A5E', 1.5, .7)}${L('M-12,4 C-4,8 8,7 16,0', '#07030A', 1.4, .55)}
      ${P('M-14,-17 C-5,-25 10,-27 25,-20 C11,-22 -2,-20 -14,-12Z', '#07030A', 1, '#07030A')}</g>`;
  };
  // long matted locks behind
  let back = P('M-60,-950 C-94,-900 -104,-830 -104,-760 C-110,-700 -100,-660 -92,-640 L92,-640 C100,-660 110,-700 104,-760 C104,-830 94,-900 60,-950Z', '#120C1E', 2.5);
  [-92, -74, -56, 56, 74, 92].forEach((x, i) => { const d = `M${x * .7},-930 C${x * 1.05},-860 ${x * .95},-760 ${x * 1.1},-650`; back += L(d, '#05030A', 15) + L(d, '#2A2244', 5, .7); });
  const face = `
    ${P('M-55,-914 C-56,-882 -50,-860 -36,-846 C-24,-836 -12,-832 0,-832 C12,-832 24,-836 36,-846 C50,-860 56,-882 55,-914 C54,-948 30,-964 0,-964 C-30,-964 -54,-948 -55,-914Z', 'url(#kFace)')}
    ${P('M30,-940 C50,-922 54,-890 46,-864 C40,-850 30,-842 18,-836 C34,-856 42,-880 40,-906 C38,-924 34,-934 30,-940Z', '#2E3E60', 0, 'none', 'opacity=".4"')}
    ${L('M-40,-920 C-44,-900 -44,-880 -38,-866', '#C8D8F0', 4, .35)}
    <ellipse cx="-57" cy="-896" rx="8" ry="15" fill="#6880A8" stroke="${KOL}" stroke-width="2"/><ellipse cx="57" cy="-896" rx="8" ry="15" fill="#6880A8" stroke="${KOL}" stroke-width="2"/>
    ${eye(-1)}${eye(1)}
    ${L('M-4,-914 C-5,-900 -6,-888 -8,-876', '#2E3E60', 2.2, .55)}${L('M3,-910 C4,-898 4,-888 3,-880', '#C8D8F0', 3, .5)}
    ${L('M-9,-874 Q-12,-866 -6,-864 Q0,-861 6,-864 Q12,-866 9,-874', '#2E3E60', 2.2, .9)}
    ${P('M-15,-857 Q-8,-860 -3,-858.5 Q0,-860 3,-858.5 Q8,-860 15,-857 Q0,-855 -15,-857Z', '#5A3A5A', 1.3, '#2A0A20')}${P('M-11,-855.5 Q0,-848 11,-855.5 Q0,-853 -11,-855.5Z', '#7A5274', 1, '#2A0A20')}
    ${L('M-17,-858 Q0,-853 17,-858', '#2A0A20', 2)}
    ${[-938, -929, -920].map(y => L(`M-40,${y} Q0,${y - 6} 40,${y}`, '#F6F4EE', 4.4)).join('')}
    <circle cx="0" cy="-930" r="16" fill="url(#mEye3)" opacity=".55"/>${P('M0,-944 Q-6,-930 0,-916 Q6,-930 0,-944Z', 'url(#mEye3)', 1.4, '#7A1A04')}<circle cx="0" cy="-930" r="2.4" fill="#3A0A02"/>
    ${P('M-56,-934 C-46,-956 -24,-962 0,-958 C24,-962 46,-956 56,-934 L58,-952 Q0,-984 -58,-952Z', '#120C1E', 2)}
    ${[-1, 1].map(sd => L(`M${sd * 56},-930 C${sd * 70},-890 ${sd * 64},-860 ${sd * 74},-820`, '#05030A', 13) + L(`M${sd * 56},-930 C${sd * 70},-890 ${sd * 64},-860 ${sd * 74},-820`, '#2A2244', 4, .7)).join('')}
    <circle cx="-62" cy="-862" r="13" fill="none" stroke="url(#kGold)" stroke-width="6"/><circle cx="62" cy="-862" r="13" fill="none" stroke="url(#kGold)" stroke-width="6"/>`;
  return { back, front: face + jataBun(t) };
}
function malasM() {
  const strand = (y0, w, depth, n, skulls) => { let s = ''; for (let i = 0; i <= n; i++) { const a = Math.PI * i / n, x = -w * Math.cos(a), y = y0 + depth * Math.sin(a);
    if (skulls && i % 4 === 2) s += `<g transform="translate(${r1(x)},${r1(y)})"><path d="M-8,-8 C-8,-14 8,-14 8,-8 L7,2 L3,6 L-3,6 L-7,2Z" fill="#F4F0E2" stroke="#5A5040" stroke-width="1.2"/><circle cx="-3.2" cy="-4" r="2" fill="#2a2018"/><circle cx="3.2" cy="-4" r="2" fill="#2a2018"/><path d="M-2,4 L2,4" stroke="#5A5040" stroke-width="1"/></g>`;
    else s += `<circle cx="${r1(x)}" cy="${r1(y)}" r="6.5" fill="#6a2c14" stroke="#2a1006" stroke-width="1.2"/><circle cx="${r1(x - 2)}" cy="${r1(y - 2)}" r="1.6" fill="#A8603A"/>`; } return s; };
  return strand(-818, 50, 50, 16, false) + strand(-822, 64, 150, 24, false) + strand(-826, 76, 250, 30, true);
}
function lowerM(t) {
  const sw = Math.sin(t * 1.1) * 4;
  const legs = `${seg2([-52, -150], [-56, -40], 26, 21, -1)}${seg2([52, -150], [56, -40], 26, 21, 1)}`;
  const foot = sx => `<g transform="scale(${sx},1)">${P('M-44,-40 C-50,-22 -66,-12 -92,-8 C-106,-6 -110,6 -98,10 L-52,10 C-40,10 -34,0 -34,-14 L-36,-40Z', 'url(#kSkin)', 2.5)}${[-96, -86, -76, -66].map((x, i) => `<ellipse cx="${x}" cy="${5 - i}" rx="6" ry="5" fill="#8CA2C6" stroke="${KOL}" stroke-width="1.4"/>`).join('')}</g>`;
  const anklets = rudBand([-54, -52], 0, 30) + rudBand([54, -52], 0, 30);
  const dhoti = P('M-104,-540 C-118,-440 -124,-300 -112,-150 L-6,-150 L0,-330 L6,-150 L112,-150 C124,-300 118,-440 104,-540Z', 'url(#mSaff)')
    + L('M-80,-500 C-92,-400 -96,-280 -92,-160 M-50,-480 C-56,-380 -58,-260 -54,-160 M80,-500 C92,-400 96,-280 92,-160 M50,-480 C56,-380 58,-260 54,-160', '#9A3E08', 3, .55)
    + P('M-114,-160 L-4,-160 L-4,-142 L-114,-142Z M114,-160 L4,-160 L4,-142 L114,-142Z', 'url(#kRed)', 2) + L('M-112,-151 L-6,-151 M112,-151 L6,-151', 'url(#kGoldH)', 3.5)
    + P(`M-22,-520 C-28,-420 -24,-320 ${-18 + sw},-220 L${18 + sw},-220 C24,-320 28,-420 22,-520Z`, 'url(#mSaff)', 2.5) + L(`M-6,-500 Q${-6 + sw / 2},-360 ${-4 + sw},-226 M8,-500 Q${10 + sw / 2},-360 ${8 + sw},-226`, '#9A3E08', 2.5, .6);
  let hem = 'M-118,-540 L118,-540 L122,-390 '; for (let i = 0; i <= 10; i++) { const x = 122 - i * 24.4; hem += `L${r1(x - 12)},${r1(-368 - (i % 2) * 22)} L${r1(x - 24)},-386 `; } hem += 'Z';
  const leo = P(hem, 'url(#mLeo)', 2.5, '#3a1e08') + L('M-118,-470 Q0,-450 118,-470', '#8A5A1A', 3, .5)
    + P(`M84,-420 C100,-360 ${96 + sw},-280 ${104 + sw},-220 C${110 + sw},-200 ${100 + sw},-190 ${92 + sw},-200 C${86 + sw},-260 80,-340 70,-410Z`, 'url(#mLeo)', 2.2, '#3a1e08');
  const belt = `${P('M-110,-556 Q0,-534 110,-556 L112,-526 Q0,-504 -112,-526Z', 'url(#kRed)', 2.5)}${L('M-110,-548 Q0,-526 110,-548 M-111,-532 Q0,-510 111,-532', 'url(#kGoldH)', 3.5)}<path d="M0,-540 l12,14 -12,14 -12,-14Z" fill="url(#kGold)" stroke="#5a3606" stroke-width="2"/>`;
  return `${legs}${foot(1)}${foot(-1)}${anklets}${dhoti}${leo}${belt}`;
}
function sashM(t) { // saffron uttariya across the chest, from left shoulder to right hip
  const sw = Math.sin(t * 1.2) * 5;
  return P('M100,-806 L130,-790 L-74,-552 L-108,-566Z', 'url(#mSaff)', 2.5) + L('M112,-798 L-90,-560', '#9A3E08', 2.5, .5) + L('M128,-792 L-76,-554', 'url(#kGoldH)', 3)
    + P(`M-108,-566 C-130,-520 ${-136 + sw},-440 ${-128 + sw},-380 L${-100 + sw},-384 C${-104 + sw},-440 -96,-510 -80,-552Z`, 'url(#mSaff)', 2.5) + L(`M${-128 + sw},-380 L${-100 + sw},-384`, 'url(#kGoldH)', 6);
}
function mahadevHD(t = 0, o = {}) {
  const four = !!o.four, SR = [-122, -772], SL = [122, -772];
  const arm = (s, e, w, side) => seg2(s, e, 26, 20, side) + seg2(e, w, 19, 14, side) + ashStripes(s, e, .55, 22) + rudBand([s[0] + (e[0] - s[0]) * .3, s[1] + (e[1] - s[1]) * .3], angOf(s, e) + 90, 22) + rudBand([e[0] + (w[0] - e[0]) * .88, e[1] + (w[1] - e[1]) * .88], angOf(e, w) + 90, 16);
  let upper = '', lower = '', props = '';
  // lower right: abhaya; lower left: holds trishul
  const eR = [-196, -626], wR = [-188, -776];
  lower += arm(SR, eR, wR, -1) + handAbhaya(wR[0], wR[1] - 14, .82, 4);
  const eL = [176, -610], wL = [212, -500];
  lower += arm(SL, eL, wL, 1);
  const TX = 238;
  props += trishulM(TX, -1140, t) + handFlute(TX - 2, -486, .82, 90);
  if (four) { // upper arms attach just behind the shoulders
    const uR = [-104, -790], ueR = [-236, -800], uwR = [-262, -952];
    const uL = [104, -790], ueL = [232, -806], uwL = [256, -956];
    upper += seg2(uR, ueR, 23, 18, -1) + seg2(ueR, uwR, 17, 13, -1) + ashStripes(uR, ueR, .6, 20) + rudBand([ueR[0] + (uwR[0] - ueR[0]) * .88, ueR[1] + (uwR[1] - ueR[1]) * .88], angOf(ueR, uwR) + 90, 15);
    upper += seg2(uL, ueL, 23, 18, 1) + seg2(ueL, uwL, 17, 13, 1) + ashStripes(uL, ueL, .6, 20) + rudBand([ueL[0] + (uwL[0] - ueL[0]) * .88, ueL[1] + (uwL[1] - ueL[1]) * .88], angOf(ueL, uwL) + 90, 15);
    upper += flameHand(uwR[0], uwR[1] - 16, .8, t, -6) + damruHand(uwL[0], uwL[1] - 4, .8, 6);
  }
  const torso = `${P('M-24,-846 L24,-846 L34,-796 L-34,-796Z', 'url(#kSkin)', 2.5)}
    ${P('M-94,-560 C-100,-620 -130,-676 -142,-756 Q-140,-800 -66,-808 L66,-808 Q140,-800 142,-756 C130,-676 100,-620 94,-560 Q0,-542 -94,-560Z', 'url(#kSkin)')}
    ${L('M-122,-734 Q-62,-664 -6,-718 M122,-734 Q62,-664 6,-718', '#2E3E60', 4, .55)}${L('M0,-714 L0,-590 M-36,-662 Q-18,-654 -6,-662 M36,-662 Q18,-654 6,-662 M-32,-620 Q-16,-612 -6,-620 M32,-620 Q16,-612 6,-620', '#2E3E60', 3, .45)}
    ${L('M-130,-756 C-122,-698 -104,-638 -96,-580', '#2E3E60', 11, .3)}${L('M70,-782 Q112,-772 136,-742', '#C8D8F0', 6, .45)}
    ${[-700, -690, -680].map(y => L(`M-70,${y} Q0,${y - 10} 70,${y}`, '#F4F2EC', 3.6, .85)).join('')}`;
  const h = headM(t, o);
  const hs = 'translate(0,-842) scale(1.14) translate(0,842)';
  return `${upper}<g transform="${hs}">${h.back}</g>${lowerM(t)}${torso}${sashM(t)}${malasM()}${snakeCoil(t)}<g transform="${hs}">${h.front}</g>${lower}${props}`;
}
function mahadevWithRim(t, o = {}) { const b = mahadevHD(t, o); return `<g filter="url(#kRim)" opacity=".8">${b}</g>${b}`; }
