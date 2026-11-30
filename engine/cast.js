// ---------- multi-skin support (several characters in one SVG) ----------
const SKINS = {
  krishna: { g: ['#1F3C8E', '#3460C0', '#4C7BD6', '#22449A'], f: ['#5A88DE', '#3763C2', '#21418F'], ear: '#2E58B8', toe: '#3E6ACA', sh: '#16306E', hl: '#9CC0F8' },
  shiv: { g: ['#465A80', '#6A82AA', '#8CA2C6', '#506488'], f: ['#9CB2D2', '#7690B6', '#566C92'], ear: '#6880A8', toe: '#8CA2C6', sh: '#2E3E60', hl: '#C8D8F0' },
  warm: { g: ['#A8662E', '#D8964E', '#ECB474', '#B0703A'], f: ['#F2C690', '#DCA064', '#B0703A'], ear: '#C8844A', toe: '#E0A868', sh: '#7A3E14', hl: '#FFE0B0' },
  fair: { g: ['#C08458', '#E4B48A', '#F4CCA4', '#C88E62'], f: ['#FAD8B8', '#E8B890', '#C48C62'], ear: '#D49E74', toe: '#ECC09A', sh: '#9A5E3A', hl: '#FFEEDC' },
};
function skinDefs() {
  let s = '<defs>';
  for (const [k, v] of Object.entries(SKINS)) {
    s += `<linearGradient id="kSkin_${k}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${v.g[0]}"/><stop offset=".35" stop-color="${v.g[1]}"/><stop offset=".62" stop-color="${v.g[2]}"/><stop offset="1" stop-color="${v.g[3]}"/></linearGradient>`;
    s += `<radialGradient id="kFace_${k}" cx=".46" cy=".42" r=".66"><stop offset="0" stop-color="${v.f[0]}"/><stop offset=".65" stop-color="${v.f[1]}"/><stop offset="1" stop-color="${v.f[2]}"/></radialGradient>`;
  }
  const lg = (id, c) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${c[0]}"/><stop offset=".3" stop-color="${c[1]}"/><stop offset=".55" stop-color="${c[2]}"/><stop offset=".8" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[0]}"/></linearGradient>`;
  s += lg('kPitRed', ['#A8320E', '#E8541E', '#FF7A3A']) + lg('kPitCream', ['#C8A060', '#F2DCA8', '#FFF2D0']) + lg('kPitWhite', ['#B8B4AA', '#F2EEE4', '#FFFFFF'])
    + lg('kSaree', ['#D8806E', '#F4A898', '#FFC8BA']) + lg('kRobe', ['#8A1E10', '#C8401E', '#E8602E']) + lg('kArmour', ['#14182A', '#2E3550', '#4A5272'])
    + `<radialGradient id="kRedAura"><stop offset="0" stop-color="#FF3A1A" stop-opacity=".55"/><stop offset=".5" stop-color="#A80A0A" stop-opacity=".3"/><stop offset="1" stop-color="#600000" stop-opacity="0"/></radialGradient>`
    + `<radialGradient id="kBuff" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#4A5070"/><stop offset=".7" stop-color="#262A40"/><stop offset="1" stop-color="#12141E"/></radialGradient>`
    + `<radialGradient id="kLotus" cx=".5" cy=".2" r=".9"><stop offset="0" stop-color="#FFE4EE"/><stop offset=".6" stop-color="#FF9AB8"/><stop offset="1" stop-color="#D0507A"/></radialGradient>`;
  return s + '</defs>';
}
let UID = 0;
function reskin(svg, set, cloth = {}) {
  const v = SKINS[set], u = 'u' + (UID++);
  let s = svg.replace(/url\(#kSkin\)/g, `url(#kSkin_${set})`).replace(/url\(#kFace\)/g, `url(#kFace_${set})`)
    .replace(/"(m?ec)(R|L)"/g, `"$1$2${u}"`).replace(/url\(#(m?ec)(R|L)\)/g, `url(#$1$2${u})`);
  if (set !== 'krishna') s = s.replace(/#2E58B8/g, v.ear).replace(/#3E6ACA/g, v.toe).replace(/#16306E/g, v.sh).replace(/#9CC0F8|#8FB2F0|#9ABCF4|#A8C8FF|#7AA2E8/g, v.hl);
  for (const [a, b] of Object.entries(cloth)) s = s.split(`url(#${a})`).join(`url(#${b})`);
  return s;
}
const withOpt = (opt, fn) => { const old = KOPT; KOPT = opt; try { return fn(); } finally { KOPT = old; } };
const rim = b => `<g filter="url(#kRim)" opacity=".8">${b}</g>${b}`;

// ---------- the cast ----------
function MAHADEV(t, o = {}) { return rim(reskin(mahadevHD(t, o), 'shiv')); }
function VISHNU(t, o = {}) { return rim(reskin(withOpt({ feather: false, flute: false, chakra: o.chakra !== false }, () => krishnaHD(t, { pose: o.pose || 'abhaya', look: o.look || 0 })), 'krishna')); }
const bell = `<path d="M0,-800 L0,-760" stroke="#D41A2A" stroke-width="3"/><path d="M-14,-726 C-14,-752 -8,-762 0,-762 C8,-762 14,-752 14,-726Z" fill="url(#kGold)" stroke="#5a3606" stroke-width="2"/><circle cx="0" cy="-722" r="4" fill="#5a3606"/>`;
const rudMala = (() => { let s = ''; for (let i = 0; i <= 18; i++) { const a = Math.PI * i / 18; s += `<circle cx="${r1(-56 * Math.cos(a))}" cy="${r1(-812 + 120 * Math.sin(a))}" r="6" fill="#6a2c14" stroke="#2a1006" stroke-width="1"/>`; } return s; })();
function AYYAPPA(t, o = {}) { // young warrior
  const svg = withOpt({ crown: false, feather: false, garland: false, shawl: false, spear: true, tilak: false, extraChest: rudMala + bell }, () => krishnaHD(t, { pose: o.pose || 'abhaya', look: o.look || 0 }));
  return rim(reskin(svg, 'warm', { kPit: 'kPitRed' }));
}
function BALAYYAPPA(t, o = {}) { // boy ~6: big head, small body
  const svg = withOpt({ crown: false, topknot: true, feather: false, garland: false, shawl: false, flute: false, tilak: false, headScale: 1.62, extraChest: rudMala + bell }, () => krishnaHD(t, { pose: o.pose || 'abhaya', look: o.look || 0 }));
  return rim(reskin(svg, 'warm', { kPit: 'kPitCream', kRed: 'kPitCream' }));
}
function DEVA(t, o = {}) {
  const svg = withOpt({ feather: false, flute: false, garland: false, shawl: false }, () => krishnaHD(t, { pose: o.pose || 'namaste', look: o.look || 0, smile: -1.5 }));
  return reskin(svg, 'fair', { kPit: 'kPitWhite' });
}

// ---------- Mohini ----------
function femaleHead(t, o = {}) {
  const bl = o.blink || 0, sy = Math.max(.07, 1 - bl), u = 'f' + (UID++);
  const eye = side => `<g transform="translate(${side * 20},-902) scale(${side},1)"><clipPath id="fe${side}${u}"><path d="M-13,2 C-7,-10 8,-11 16,-2 C8,6 -6,7 -13,2Z" transform="scale(1,${r1(sy * 100) / 100})"/></clipPath>
    <g transform="scale(1,${r1(sy * 100) / 100})">${P('M-13,2 C-7,-10 8,-11 16,-2 C8,6 -6,7 -13,2Z', '#FCF8F0', 1.2, '#2a1a30')}</g>
    <g clip-path="url(#fe${side}${u})"><circle cx="1.5" cy="-1" r="7.2" fill="url(#kIris)"/><circle cx="1.5" cy="-1" r="3.2" fill="#050203"/><circle cx="4" cy="-3.8" r="2.2" fill="#fff"/></g>
    ${L(`M-14,2 C-7,${r1(-10 * sy)} 8,${r1(-12 * sy)} 16,${r1(-2 * sy)} Q22,${r1(-4 * sy)} 26,${r1(-9 * sy)}`, '#07030A', 3.2)}${[-6, 2, 10].map(x => L(`M${x},${r1(-9 * sy)} l${x / 6},-5`, '#07030A', 1.6)).join('')}
    ${P('M-12,-17 C-4,-23 10,-24 22,-18 C10,-20 -2,-18 -12,-13Z', '#07030A', .8, '#07030A')}</g>`;
  return `${P('M-52,-912 C-53,-880 -46,-858 -32,-846 C-20,-838 -10,-836 0,-836 C10,-836 20,-838 32,-846 C46,-858 53,-880 52,-912 C51,-946 28,-962 0,-962 C-28,-962 -51,-946 -52,-912Z', 'url(#kFace)')}
    ${P('M28,-938 C46,-920 50,-890 44,-866 C38,-852 28,-844 16,-840 C32,-858 40,-882 38,-906 C36,-924 32,-934 28,-938Z', '#9A5E3A', 0, 'none', 'opacity=".25"')}
    <ellipse cx="-30" cy="-874" rx="12" ry="7" fill="url(#kBlush)"/><ellipse cx="30" cy="-874" rx="12" ry="7" fill="url(#kBlush)"/>
    ${eye(-1)}${eye(1)}${L('M-3,-900 C-4,-890 -5,-882 -7,-876 Q0,-871 6,-875', '#9A5E3A', 2, .8)}<circle cx="-7" cy="-876" r="2.4" fill="none" stroke="url(#kGold)" stroke-width="1.6"/>
    ${P('M-12,-857 Q-6,-861 -2,-859 Q0,-860 2,-859 Q6,-861 12,-857 Q0,-855 -12,-857Z', '#C8405A', 1, '#7A1830')}${P('M-10,-856 Q0,-848 10,-856 Q0,-853 -10,-856Z', '#E0607A', 1, '#7A1830')}
    <circle cx="0" cy="-922" r="4.5" fill="#D41A2A"/>
    ${P('M-54,-922 C-48,-952 -26,-964 0,-962 C26,-964 48,-952 54,-922 C40,-940 20,-950 2,-946 L0,-934 L-2,-946 C-20,-950 -40,-940 -54,-922Z', '#120C1E', 1.6)}
    ${L('M0,-966 L0,-944', 'url(#kGold)', 3)}<circle cx="0" cy="-940" r="6" fill="url(#kGold)" stroke="#5a3606" stroke-width="1.5"/><circle cx="0" cy="-940" r="2.6" fill="url(#kGem)"/>
    <g transform="translate(0,-952) scale(.62)">${P('M-50,0 L-44,-40 L-24,-26 L0,-62 L24,-26 L44,-40 L50,0Z', 'url(#kGold)', 3, '#5a3606')}<circle cx="0" cy="-30" r="8" fill="url(#kGem)"/><rect x="-54" y="-6" width="108" height="12" rx="5" fill="url(#kGoldH)" stroke="#5a3606" stroke-width="2"/></g>
    ${[-1, 1].map(sd => `<circle cx="${sd * 56}" cy="-872" r="7" fill="url(#kGold)" stroke="#5a3606" stroke-width="1.5"/><path d="M${sd * 56},-866 c-10,6 -10,18 0,24 c10,-6 10,-18 0,-24Z" fill="url(#kGold)" stroke="#5a3606" stroke-width="1.4"/><circle cx="${sd * 56}" cy="-840" r="3.6" fill="#FFF8EC"/>`).join('')}`;
}
function MOHINI(t, o = {}) {
  const sw = Math.sin(t * 1.1) * 6, hair = Math.sin(t * .9) * 8;
  const S = 'url(#kSkin)';
  const back = `${P(`M-58,-930 C-96,-860 -100,-720 -96,-600 C${-104 + hair},-480 ${-92 + hair},-400 ${-70 + hair},-360 L${70 + hair},-360 C${92 + hair},-400 ${104 + hair},-480 96,-600 C100,-720 96,-860 58,-930Z`, '#120C1E', 2.5)}${L(`M-70,-820 C-84,-700 -80,-560 ${-74 + hair},-400 M70,-820 C84,-700 80,-560 ${74 + hair},-400`, '#3A2E5A', 4, .6)}`;
  const skirt = `${P(`M-82,-560 C-104,-420 -126,-220 ${-140 + sw},-20 Q0,14 ${140 + sw},-20 C126,-220 104,-420 82,-560Z`, 'url(#kSaree)')}
    ${L(`M${-140 + sw},-20 Q0,14 ${140 + sw},-20`, 'url(#kGoldH)', 16)}${L('M-30,-540 Q-44,-300 -50,-20 M0,-540 Q2,-300 6,-10 M30,-540 Q48,-300 62,-20 M-58,-520 Q-82,-300 -98,-30', '#B8605A', 2.5, .5)}
    ${P(`M-34,-540 C-40,-420 -44,-260 ${-48 + sw},-30 L${-6 + sw},-30 C-6,-260 -8,-420 -10,-540Z`, 'url(#kSaree)', 2)}${L(`M${-48 + sw},-30 L${-6 + sw},-30`, 'url(#kGoldH)', 10)}`;
  const torso = `${P('M-20,-846 L20,-846 L28,-800 L-28,-800Z', S, 2.5)}
    ${P('M-70,-560 C-76,-620 -98,-680 -108,-758 Q-104,-796 -52,-804 L52,-804 Q104,-796 108,-758 C98,-680 76,-620 70,-560 Q0,-546 -70,-560Z', S)}
    ${P('M-104,-760 Q-90,-690 -64,-668 Q0,-648 64,-668 Q90,-690 104,-760 Q60,-730 0,-726 Q-60,-730 -104,-760Z', 'url(#kSaree)', 2)}${L('M-64,-668 Q0,-648 64,-668', 'url(#kGoldH)', 5)}
    ${P(`M86,-796 C40,-720 -30,-640 -70,-560 L-30,-560 C20,-640 76,-700 106,-760Z`, 'url(#kSaree)', 2)}${L('M86,-796 C40,-720 -30,-640 -70,-560', 'url(#kGoldH)', 7)}
    ${P(`M98,-780 C134,-660 ${130 + sw},-440 ${120 + sw},-260 L${92 + sw},-262 C100,-440 104,-640 80,-770Z`, 'url(#kSaree)', 2)}${L(`M${120 + sw},-260 L${92 + sw},-262`, 'url(#kGoldH)', 8)}
    ${L('M-48,-800 Q0,-740 48,-800', 'url(#kGold)', 5)}${L('M-56,-796 Q0,-700 56,-796', 'url(#kGold)', 3)}<circle cx="0" cy="-706" r="6" fill="url(#kGem)"/>
    <rect x="-74" y="-570" width="148" height="14" rx="6" fill="url(#kGoldH)" stroke="#5a3606" stroke-width="1.5"/>`;
  const SR = [-104, -768], SL = [104, -768];
  const e = [-150, -630], w = [-118, -520], e2 = [146, -640], w2 = [176, -760];
  const arms = `${seg2(SR, e, 19, 15, -1)}${seg2(e, w, 14, 11, -1)}${seg2(SL, e2, 19, 15, 1)}${seg2(e2, w2, 14, 11, 1)}
    ${[.86, .92].map(k => `<circle cx="${r1(e[0] + (w[0] - e[0]) * k)}" cy="${r1(e[1] + (w[1] - e[1]) * k)}" r="13" fill="none" stroke="url(#kGold)" stroke-width="3.5"/>`).join('')}
    ${handRelax(w[0], w[1] + 12, .66, 10)}${handAbhaya(w2[0], w2[1] - 12, .66, 10)}`;
  const head = `<g transform="translate(0,-842) scale(1.12) translate(0,842)">${femaleHead(t, o)}</g>`;
  const feet = `${P('M-60,-14 C-70,-6 -74,4 -64,8 L-24,8 C-20,0 -22,-10 -28,-14Z', S, 2)}${P('M60,-14 C70,-6 74,4 64,8 L24,8 C20,0 22,-10 28,-14Z', S, 2)}`;
  return rim(reskin(`<g transform="translate(0,-842) scale(1.12) translate(0,842)">${back}</g>${feet}${skirt}${torso}${head}${arms}`, 'fair'));
}

// ---------- Brahma ji (seated on a lotus; seat at 0,0) ----------
function brahmaFace(sx = 1) {
  return `<g transform="scale(${sx},1)">${P('M-52,-912 C-53,-880 -46,-858 -32,-846 C-20,-838 -10,-836 0,-836 C10,-836 20,-838 32,-846 C46,-858 53,-880 52,-912 C51,-946 28,-962 0,-962 C-28,-962 -51,-946 -52,-912Z', 'url(#kFace)')}
    ${[-1, 1].map(sd => `<g transform="translate(${sd * 20},-902) scale(${sd},1)">${P('M-13,1 C-7,-6 8,-7 15,-1 C8,4 -6,5 -13,1Z', '#FCF8F0', 1, '#2a1a30')}<circle cx="1" cy="-1" r="5" fill="#3A1E0C"/>${L('M-14,0 C-7,-8 8,-9 16,-2', '#2A1A10', 3)}${P('M-13,-14 C-4,-20 10,-21 21,-14 C10,-16 -2,-14 -13,-10Z', '#F4F2EC', 1, '#B8B4AA')}</g>`).join('')}
    ${L('M-3,-898 C-4,-888 -5,-880 -8,-874 Q0,-869 7,-873', '#7A3E14', 2, .8)}
    ${P('M-48,-880 C-50,-830 -36,-770 0,-740 C36,-770 50,-830 48,-880 C40,-858 24,-850 0,-852 C-24,-850 -40,-858 -48,-880Z', '#F4F2EC', 2, '#9A968C')}
    ${L('M-30,-840 C-28,-800 -16,-770 0,-756 M30,-840 C28,-800 16,-770 0,-756 M0,-850 L0,-762', '#C8C4BA', 2, .8)}
    ${P('M-22,-862 C-12,-868 -4,-864 0,-860 C4,-864 12,-868 22,-862 C14,-856 6,-856 0,-858 C-6,-856 -14,-856 -22,-862Z', '#F4F2EC', 1.4, '#9A968C')}
    ${P('M-5,-925 L5,-925 L3,-912 L-3,-912Z', '#D41A2A', 0, 'none')}
    <g transform="translate(0,-936)">${P('M-56,0 L-50,-70 Q-30,-100 0,-150 Q30,-100 50,-70 L56,0Z', 'url(#kGold)', 3, '#5a3606')}<rect x="-60" y="-12" width="120" height="16" rx="6" fill="url(#kGoldH)" stroke="#5a3606" stroke-width="2"/><path d="M0,-80 l12,18 -12,18 -12,-18Z" fill="url(#kGem)"/><circle cx="0" cy="-152" r="8" fill="url(#kGold)"/>${L('M-44,-40 Q0,-56 44,-40 M-36,-80 Q0,-94 36,-80', '#8a5a0c', 3)}</g></g>`;
}
function BRAHMA(t, o = {}) {
  const S = 'url(#kSkin)', gl = .7 + .3 * Math.sin(t * 2);
  const lotus = (() => { let s = ''; for (let i = 0; i < 13; i++) { const a = -90 + i * 15; s += `<ellipse cx="0" cy="-110" rx="62" ry="150" fill="url(#kLotus)" stroke="#B83A62" stroke-width="3" transform="rotate(${a})"/>`; }
    let s2 = ''; for (let i = 0; i < 9; i++) { const a = -64 + i * 16; s2 += `<ellipse cx="0" cy="-80" rx="50" ry="110" fill="#FFD0E0" stroke="#C8507A" stroke-width="2.5" transform="rotate(${a})"/>`; }
    return `<ellipse cx="0" cy="30" rx="430" ry="70" fill="#2E8A4A" stroke="#1A4A2A" stroke-width="3"/>${s}${s2}`; })();
  const body = `${P('M-300,-60 C-320,-160 -240,-230 -100,-240 L100,-240 C240,-230 320,-160 300,-60 C200,-20 -200,-20 -300,-60Z', 'url(#kRobe)')}${L('M-260,-100 Q-140,-70 -20,-90 M260,-100 Q140,-70 20,-90', '#6A1408', 3, .55)}
    ${P('M-96,-240 C-104,-330 -128,-400 -136,-470 Q-130,-500 -60,-506 L60,-506 Q130,-500 136,-470 C128,-400 104,-330 96,-240Z', 'url(#kRobe)')}
    ${P('M-130,-490 Q-30,-380 70,-250 L110,-262 Q10,-400 -96,-506Z', 'url(#kShawl)', 2)}${L('M-130,-490 Q-30,-380 70,-250', 'url(#kGoldH)', 5)}
    <rect x="-100" y="-262" width="200" height="16" rx="6" fill="url(#kGoldH)" stroke="#5a3606" stroke-width="2"/>`;
  const SR = [-122, -480], SL = [122, -480];
  const arms = `${seg2(SR, [-200, -360], 24, 18, -1)}${seg2([-200, -360], [-196, -520], 17, 13, -1)}<circle cx="-196" cy="-600" r="${r1(80 * gl)}" fill="url(#kAura)"/>${handAbhaya(-196, -536, .8, 2)}
    ${seg2(SL, [190, -350], 24, 18, 1)}${seg2([190, -350], [120, -280], 17, 13, 1)}<g transform="translate(110,-300) rotate(-10)">${P('M-46,-30 L46,-30 L46,30 L-46,30Z', '#C83A1A', 2.5, '#5a1a08')}${L('M-40,-18 L40,-18 M-40,0 L40,0 M-40,18 L40,18', '#F2DCA8', 3)}</g>${handRelax(118, -300, .78, 160)}`;
  const heads = `<g transform="translate(0,-842) scale(1.12) translate(-72,842) translate(0,-520)">${brahmaFace(.62)}</g><g transform="translate(0,-842) scale(1.12) translate(72,842) translate(0,-520)">${brahmaFace(.62)}</g>
    <g transform="translate(0,-842) scale(1.12) translate(0,842) translate(0,-520)">${brahmaFace(1)}</g>`;
  const fig = `${body}${P('M-22,-500 L22,-500 L28,-470 L-28,-470Z', S, 2)}${heads}${arms}`;
  return `${lotus}${rim(reskin(fig.replace(/translate\(0,-520\)/g, 'translate(0,340)'), 'warm'))}`;
}

// ---------- Mahishi (buffalo-headed demoness, fully armoured; feet at 0) ----------
function buffaloHead(t, roar = 0) {
  const eg = .7 + .3 * Math.sin(t * 4);
  return `${P('M-150,-1010 C-230,-1040 -270,-1110 -250,-1190 C-230,-1130 -190,-1090 -120,-1060Z', '#E8DCC0', 3, '#3A3020')}${P('M150,-1010 C230,-1040 270,-1110 250,-1190 C230,-1130 190,-1090 120,-1060Z', '#E8DCC0', 3, '#3A3020')}
    ${L('M-200,-1060 C-226,-1090 -238,-1130 -244,-1170 M200,-1060 C226,-1090 238,-1130 244,-1170', '#B8A888', 3, .7)}${P('M-250,-1190 L-242,-1160 L-232,-1170Z M250,-1190 L242,-1160 L232,-1170Z', '#2A2418', 1)}
    ${P('M-110,-1010 C-150,-1000 -168,-980 -160,-966 C-140,-960 -120,-976 -100,-990Z', 'url(#kBuff)', 2.5)}${P('M110,-1010 C150,-1000 168,-980 160,-966 C140,-960 120,-976 100,-990Z', 'url(#kBuff)', 2.5)}
    ${P('M-96,-1050 C-110,-980 -96,-900 -60,-850 C-40,-822 40,-822 60,-850 C96,-900 110,-980 96,-1050 C70,-1080 -70,-1080 -96,-1050Z', 'url(#kBuff)', 3)}
    ${P(`M-58,-880 C-66,-850 -50,${-812 + roar * 20} 0,${-806 + roar * 26} C50,${-812 + roar * 20} 66,-850 58,-880 C40,-892 -40,-892 -58,-880Z`, '#3A3E58', 3)}
    <ellipse cx="-24" cy="-858" rx="9" ry="6" fill="#0A0A12"/><ellipse cx="24" cy="-858" rx="9" ry="6" fill="#0A0A12"/>
    ${roar > .05 ? P(`M-30,-834 Q0,${-822 + roar * 30} 30,-834 Q0,${-826 + roar * 14} -30,-834Z`, '#5A0A10', 1.5, '#200') : L('M-26,-830 Q0,-822 26,-830', '#0A0A12', 3)}
    <circle cx="-44" cy="-960" r="${r1(22 * eg)}" fill="url(#kRedAura)"/><circle cx="44" cy="-960" r="${r1(22 * eg)}" fill="url(#kRedAura)"/>
    ${P('M-58,-962 C-50,-972 -34,-972 -28,-960 C-36,-954 -50,-954 -58,-962Z', '#FF2A1A', 1.5, '#600')}${P('M58,-962 C50,-972 34,-972 28,-960 C36,-954 50,-954 58,-962Z', '#FF2A1A', 1.5, '#600')}<circle cx="-42" cy="-962" r="3" fill="#FFE07A"/><circle cx="42" cy="-962" r="3" fill="#FFE07A"/>
    ${L('M-66,-984 L-26,-972 M66,-984 L26,-972', '#05050A', 6)}
    <g transform="translate(0,-1050)">${P('M-70,10 L-60,-40 L-30,-20 L0,-60 L30,-20 L60,-40 L70,10Z', 'url(#kGold)', 3, '#5a3606')}<circle cx="0" cy="-22" r="9" fill="#C0182A" stroke="#5a3606" stroke-width="2"/><rect x="-74" y="2" width="148" height="16" rx="6" fill="url(#kGoldH)" stroke="#5a3606" stroke-width="2"/></g>`;
}
function MAHISHI(t, o = {}) {
  const pose = o.pose || 'stand', sw = Math.sin(t * 1.1) * 6, hair = Math.sin(t * .8) * 10;
  const S = '#1E2234';
  const aura = `<circle cx="0" cy="-620" r="640" fill="url(#kRedAura)" opacity="${r1(.7 + .2 * Math.sin(t * 2))}"/>`;
  const hairB = P(`M-90,-1040 C-170,-940 -180,-760 ${-160 + hair},-520 L${160 + hair},-520 C180,-760 170,-940 90,-1040Z`, '#08080E', 2.5) + L(`M-120,-900 C-140,-780 -140,-660 ${-130 + hair},-540 M120,-900 C140,-780 140,-660 ${130 + hair},-540`, '#2A2A40', 5, .6);
  const kneel = pose === 'kneel';
  const skirtH = kneel ? -200 : -10;
  let plates = ''; for (let i = 0; i < 6; i++) { const y = -540 + i * ((skirtH + 540) / 6); plates += L(`M${-110 - i * 14},${r1(y)} Q0,${r1(y + 24)} ${110 + i * 14},${r1(y)}`, '#C8A040', 3, .8); }
  const skirt = P(`M-110,-560 C-140,-400 -170,${kneel ? -280 : -160} ${-190 + sw},${skirtH} Q0,${skirtH + 30} ${190 + sw},${skirtH} C170,${kneel ? -280 : -160} 140,-400 110,-560Z`, 'url(#kArmour)') + plates + L(`M${-190 + sw},${skirtH} Q0,${skirtH + 30} ${190 + sw},${skirtH}`, 'url(#kGoldH)', 10);
  const kneelBase = kneel ? `${P('M-200,-200 C-230,-120 -220,-30 -160,0 L160,0 C220,-30 230,-120 200,-200Z', 'url(#kArmour)')}${L('M-210,-60 Q0,-20 210,-60', 'url(#kGoldH)', 8)}` : `${P('M-80,-16 L-30,-16 L-28,4 L-90,4Z M80,-16 L30,-16 L28,4 L90,4Z', '#0A0C14', 2)}`;
  const torso = `${P('M-110,-560 C-118,-640 -150,-700 -160,-790 Q-150,-836 -70,-846 L70,-846 Q150,-836 160,-790 C150,-700 118,-640 110,-560Z', 'url(#kArmour)')}
    ${P('M-110,-780 Q0,-700 110,-780 L100,-640 Q0,-600 -100,-640Z', '#2E3550', 2.5)}${L('M-110,-780 Q0,-700 110,-780 M-100,-640 Q0,-600 100,-640', 'url(#kGoldH)', 6)}<circle cx="0" cy="-690" r="16" fill="#C0182A" stroke="url(#kGold)" stroke-width="5"/>
    ${P('M-180,-830 C-210,-800 -214,-750 -196,-720 L-140,-750 L-130,-830Z', 'url(#kArmour)')}${P('M180,-830 C210,-800 214,-750 196,-720 L140,-750 L130,-830Z', 'url(#kArmour)')}${L('M-196,-722 L-140,-752 M196,-722 L140,-752', 'url(#kGoldH)', 5)}
    ${P('M-40,-900 L40,-900 L56,-846 L-56,-846Z', S, 2.5)}<rect x="-118" y="-576" width="236" height="22" rx="8" fill="url(#kGoldH)" stroke="#5a3606" stroke-width="2"/>`;
  const SR = [-160, -790], SL = [160, -790];
  const armC = (a, b, w1, w2) => cap(a[0], a[1], b[0], b[1], w1, w2, '#1E2234', 3);
  let arms = '', mace = '';
  if (pose === 'namaste' || pose === 'kneel' || pose === 'oneLeg') {
    const up = pose === 'oneLeg';
    const e = up ? [-150, -980] : [-170, -660], w = up ? [-20, -1120] : [-24, -720], e2 = up ? [150, -980] : [170, -660], w2 = up ? [20, -1120] : [24, -720];
    arms = `${armC(SR, e, 30, 24)}${armC(e, w, 24, 18)}${armC(SL, e2, 30, 24)}${armC(e2, w2, 24, 18)}${[e, e2].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="22" fill="url(#kArmour)" stroke="url(#kGoldH)" stroke-width="4"/>`).join('')}
      ${P(`M-24,${w[1] + 30} Q-28,${w[1] - 30} -2,${w[1] - 80} L2,${w[1] - 80} Q28,${w[1] - 30} 24,${w[1] + 30} Q0,${w[1] + 42} -24,${w[1] + 30}Z`, '#1E2234', 2.5)}`;
  } else {
    const e = [-230, -640], w = [-250, -480], e2 = [210, -660], w2 = [240, -520];
    arms = `${armC(SR, e, 30, 24)}${armC(e, w, 24, 18)}${armC(SL, e2, 30, 24)}${armC(e2, w2, 24, 18)}${[e, e2].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="22" fill="url(#kArmour)" stroke="url(#kGoldH)" stroke-width="4"/>`).join('')}`;
    mace = `<g transform="translate(-250,-470) rotate(${pose === 'raise' ? 160 : 8})"><rect x="-10" y="-40" width="20" height="420" rx="8" fill="#3A2A1A" stroke="#0A0604" stroke-width="2.5"/>
      <ellipse cx="0" cy="430" rx="80" ry="96" fill="url(#kArmour)" stroke="#0A0C14" stroke-width="3"/>${[...Array(10)].map((_, i) => { const a = i * .628; return `<path d="M${r1(70 * Math.cos(a))},${r1(430 + 84 * Math.sin(a))} l${r1(30 * Math.cos(a))},${r1(30 * Math.sin(a))}" stroke="#8A94A6" stroke-width="10" stroke-linecap="round"/>`; }).join('')}${L('M-74,410 Q0,440 74,410', 'url(#kGoldH)', 6)}</g>`
      + `<circle cx="-250" cy="-470" r="26" fill="#1E2234" stroke="${KOL}" stroke-width="2.5"/><circle cx="240" cy="-510" r="24" fill="#1E2234" stroke="${KOL}" stroke-width="2.5"/>`;
  }
  return `${aura}${hairB}${kneelBase}${skirt}${torso}${buffaloHead(t, o.roar || 0)}${arms}${mace}`;
}

// ---------- Sabarimala murti (static, never animated) ----------
function MURTI() {
  const G = 'url(#kGold)';
  return `<circle cx="0" cy="-360" r="420" fill="url(#kAura)"/>
  ${P('M-260,40 L-260,-640 Q-260,-800 0,-840 Q260,-800 260,-640 L260,40Z', 'url(#kGoldH)', 4, '#5a3606')}${P('M-220,40 L-220,-620 Q-220,-760 0,-790 Q220,-760 220,-620 L220,40Z', '#5A1010', 3, '#3a0a04')}
  ${P('M-170,0 C-190,-60 -150,-120 -60,-130 L60,-130 C150,-120 190,-60 170,0Z', G, 3, '#5a3606')}${L('M-150,-70 Q0,-40 150,-70', '#8a5a0c', 4)}
  ${P('M-160,-90 Q0,-150 160,-90 L150,-70 Q0,-130 -150,-70Z', '#C8302A', 2, '#5a1a08')}
  ${P('M-70,-130 C-76,-200 -96,-260 -100,-330 Q-94,-360 -40,-366 L40,-366 Q94,-360 100,-330 C96,-260 76,-200 70,-130Z', G, 3, '#5a3606')}
  ${cap(-96, -330, -140, -200, 22, 17, G)}${cap(-140, -200, -40, -200, 17, 14, G)}${cap(96, -330, 130, -200, 22, 17, G)}${cap(130, -200, 100, -120, 17, 14, G)}
  <circle cx="-38" cy="-206" r="12" fill="${G}" stroke="#5a3606" stroke-width="2"/>${L('M-46,-212 q-6,-14 4,-22', '#5a3606', 3)}
  ${P('M-16,-366 L16,-366 L20,-346 L-20,-346Z', G, 2, '#5a3606')}
  <ellipse cx="0" cy="-420" rx="44" ry="52" fill="${G}" stroke="#5a3606" stroke-width="3"/>${L('M-20,-428 q8,-5 16,0 M4,-428 q8,-5 16,0', '#5a3606', 3)}${L('M-6,-400 Q0,-396 6,-400', '#5a3606', 2.5)}
  ${P('M-30,-462 C-30,-500 -14,-516 0,-516 C14,-516 30,-500 30,-462Z', G, 3, '#5a3606')}<circle cx="0" cy="-470" r="5" fill="#C0182A"/>
  ${[0, 1, 2].map(k => { let s = ''; const w = 120 - k * 20, y0 = -360 + k * 12, d = 200 - k * 30; for (let i = 0; i <= 20; i++) { const a = Math.PI * i / 20; s += `<circle cx="${r1(-w * Math.cos(a))}" cy="${r1(y0 + d * Math.sin(a))}" r="9" fill="${(i + k) % 2 ? '#FF9A1E' : '#FFC83A'}" stroke="#A8520A" stroke-width="1.2"/>`; } return s; }).join('')}
  ${[-200, 200].map(x => `<rect x="${x - 8}" y="-200" width="16" height="240" fill="url(#kGoldH)"/><path d="M${x - 24},-200 Q${x},-186 ${x + 24},-200Z" fill="url(#kGoldH)"/><path d="M${x},-204 Q${x - 8},-222 ${x},-244 Q${x + 8},-222 ${x},-204Z" fill="#FFE07a"/><circle cx="${x}" cy="-222" r="40" fill="url(#kAura)"/>`).join('')}`;
}

// ---------- Shivling reel helpers (smooth black lingam — never face/eyes) ----------
function SHIVLING(o = {}) {
  const gAmt = o.glow || 0, silver = o.silver || 0, cosmos = o.cosmos || 0, shakti = o.shakti || 0;
  let galaxies = '';
  if (cosmos > 0) for (let i = 0; i < 18; i++) { const a = i * .7 + T * .4, rr = 20 + (i % 5) * 14; galaxies += `<circle cx="${r1(Math.cos(a) * rr)}" cy="${r1(-200 + Math.sin(a) * rr * 1.6)}" r="${2 + i % 3}" fill="#FFF6D8" opacity="${r1(cosmos * (.4 + .4 * Math.sin(T * 2 + i)))}"/>`; }
  return `${glow(0, -220, 180 + 80 * gAmt, 'gSilver', .35 + .4 * gAmt + .3 * silver)}${glow(0, 20, 220, 'gGold', .25 + .45 * shakti)}
  <ellipse cx="0" cy="48" rx="300" ry="55" fill="#000" opacity=".35"/>
  <path d="M-280,12 L-280,52 Q0,108 280,52 L280,12Z" fill="#3a2a12" stroke="#120a02" stroke-width="3"/>
  <ellipse cx="0" cy="12" rx="280" ry="68" fill="url(#goldH)" stroke="#5a3606" stroke-width="3"/><ellipse cx="0" cy="8" rx="236" ry="52" fill="#2A221A" stroke="#7a5a1a" stroke-width="3"/>
  <path d="M230,2 L420,22 Q440,42 420,58 L250,48Z" fill="url(#goldH)" stroke="#5a3606" stroke-width="3"/>
  <path d="M-118,4 L-118,-270 C-118,-410 118,-410 118,-270 L118,4Z" fill="url(#rock)" stroke="#0A0808" stroke-width="3"/>
  <path d="M-70,-300 C-40,-360 20,-368 70,-330" stroke="#C8D0DC" stroke-width="5" fill="none" opacity="${r1(.35 + .45 * silver)}"/>
  ${galaxies}${o.flowers === false ? '' : [...Array(14)].map((_, i) => { const a = Math.PI * i / 13; return `<circle cx="${r1(-190 * Math.cos(a))}" cy="${r1(8 + 42 * Math.sin(a))}" r="14" fill="${i % 2 ? '#FF9A1E' : '#FFC83A'}" stroke="#A8520A" stroke-width="1.4"/>`; }).join('')}`;
}
function RISHI(t, o = {}) {
  const svg = withOpt({ crown: false, topknot: true, feather: false, flute: false, garland: false, shawl: true, tilak: false, extraChest: rudMala }, () => krishnaHD(t, { pose: o.pose || 'namaste', look: o.look || 0, smile: .2 }));
  return rim(reskin(svg, 'fair', { kPit: 'kPitCream', kShawl: 'kRobe' }));
}
function DEVOTEE_Y(t, o = {}) {
  const svg = withOpt({ crown: false, feather: false, flute: false, garland: false, shawl: false, tilak: false, extraChest: rudMala }, () => krishnaHD(t, { pose: o.pose || 'abhaya', look: o.look || 0 }));
  return rim(reskin(svg, 'warm', { kPit: 'kPitRed' }));
}
function HAMSA(t) {
  const flap = Math.sin(t * 6) * 18;
  return `<g transform="translate(0,${r1(Math.sin(t * 2) * 8)})">${glow(0, -20, 120, 'gWhite', .7)}
    <ellipse cx="0" cy="0" rx="70" ry="36" fill="#F8F4EC" stroke="#C8C0B0" stroke-width="2.5"/>
    <path d="M60,-8 Q110,-40 130,-10 Q100,10 60,8Z" fill="#F2EEE4" stroke="#C8C0B0" stroke-width="2"/>
    <ellipse cx="-40" cy="-28" rx="22" ry="18" fill="#FFFFFF" stroke="#C8C0B0" stroke-width="2"/><circle cx="-48" cy="-30" r="3" fill="#1A1010"/>
    <path d="M-58,-24 L-78,-18" stroke="#E8701A" stroke-width="4" stroke-linecap="round"/>
    <path d="M-10,-10 Q${r1(-40 + flap)},-80 20,-20" fill="#E8E4DC" stroke="#B8B0A0" stroke-width="2"/><path d="M10,-8 Q${r1(50 - flap)},-70 40,-6" fill="#E8E4DC" stroke="#B8B0A0" stroke-width="2"/>
    <path d="M50,10 Q70,40 40,36" fill="none" stroke="#C8C0B0" stroke-width="6"/></g>`;
}
function VARAHA(t) {
  const dig = Math.sin(t * 4) * 6;
  return `<g transform="translate(0,${r1(dig)})">${glow(0, -30, 140, 'gGold', .45)}
    <ellipse cx="0" cy="10" rx="80" ry="48" fill="url(#kSkin_krishna)" stroke="#16306E" stroke-width="3"/>
    <ellipse cx="-70" cy="-10" rx="36" ry="30" fill="url(#kFace_krishna)" stroke="#16306E" stroke-width="2.5"/>
    <path d="M-95,-20 L-120,-40 L-100,-8Z" fill="#F2EAD8" stroke="#16306E" stroke-width="2"/><path d="M-95,0 L-118,16 L-98,12Z" fill="#F2EAD8" stroke="#16306E" stroke-width="2"/>
    <circle cx="-82" cy="-18" r="4" fill="#0A0608"/><ellipse cx="50" cy="-20" rx="18" ry="28" fill="url(#kSkin_krishna)" stroke="#16306E" stroke-width="2" transform="rotate(20,50,-20)"/>
    <path d="M40,40 L55,70 M20,44 L25,74 M0,46 L-5,76 M-20,44 L-30,72" stroke="#16306E" stroke-width="8" stroke-linecap="round"/></g>`;
}
function chakras(t, lit = 7) {
  const cols = ['#E02020', '#FF7A1A', '#F5C542', '#2E9A4A', '#2A6AD0', '#3A2A8A', '#8A2AB0'];
  let s = '';
  for (let i = 0; i < 7; i++) {
    const on = i < lit, y = -120 - i * 95, pulse = on ? .7 + .3 * Math.sin(t * 4 + i) : .15;
    s += `${glow(0, y, 50, 'gGold', on ? pulse * .6 : 0)}<circle cx="0" cy="${y}" r="${18 + (on ? 4 * Math.sin(t * 3 + i) : 0)}" fill="${cols[i]}" opacity="${r1(pulse)}" stroke="#FFF6D8" stroke-width="${on ? 3 : 1}"/>`;
  }
  return s;
}

