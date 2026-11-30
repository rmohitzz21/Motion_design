// ---------- generic front figure (feet at 0, head centre at -910) ----------
function humanFront(t, o = {}) {
  const k = o.closed ? 1 : blinkK(t, o.seed || 3), S = o.skin || 'url(#fair)', HS = o.skinS || '#E2B48A', br = Math.sin(t * 1.5 + (o.seed || 0)) * 2.4;
  const dh = o.dhoti || 'url(#pitambar)', bc = o.bandCol || 'url(#gold)';
  const legs = o.noLegs ? '' : o.legsShort ? `${limb(-50, -330, -54, -50, 34, 24, S)}${limb(50, -330, 54, -50, 34, 24, S)}
    <ellipse cx="-58" cy="-22" rx="38" ry="14" fill="${HS}" stroke="${OL}" stroke-width="2"/><ellipse cx="58" cy="-22" rx="38" ry="14" fill="${HS}" stroke="${OL}" stroke-width="2"/>
    <path d="M-84,-90 L-26,-90 M26,-90 L84,-90" stroke="#6a2c14" stroke-width="9" stroke-dasharray="9 4"/>
    <path d="M-80,-560 C-104,-470 -116,-380 -110,-290 Q-60,-270 -20,-300 Q0,-260 20,-300 Q60,-270 110,-290 C116,-380 104,-470 80,-560Z" fill="${dh}" stroke="${OL}" stroke-width="2.5"/>
    <path d="M-110,-290 Q-60,-270 -20,-300 Q0,-260 20,-300 Q60,-270 110,-290" fill="none" stroke="#7a4a1a" stroke-width="5"/>`
    : `<path d="M-78,-560 C-100,-400 -110,-200 -100,-36 L-20,-36 L0,-300 L20,-36 L100,-36 C110,-200 100,-400 78,-560Z" fill="${dh}" stroke="${OL}" stroke-width="2.5"/>
    <path d="M-100,-36 L-20,-36 M20,-36 L100,-36" stroke="url(#gold)" stroke-width="12"/>
    <path d="M-50,-520 Q-60,-300 -60,-50 M50,-520 Q60,-300 60,-50 M0,-540 L0,-320 M-20,-520 Q-30,-420 -10,-330" stroke="#000" stroke-width="2" opacity=".18" fill="none"/>
    <ellipse cx="-58" cy="-16" rx="36" ry="14" fill="${HS}" stroke="${OL}" stroke-width="2"/><ellipse cx="58" cy="-16" rx="36" ry="14" fill="${HS}" stroke="${OL}" stroke-width="2"/>`;
  const torso = `<path d="M-74,-560 C-80,-630 -110,-690 -120,-778 Q-110,-812 -46,-818 L46,-818 Q110,-812 120,-778 C110,-690 80,-630 74,-560Z" fill="${S}" stroke="${OL}" stroke-width="2.5"/>
    <path d="M-90,-770 Q-50,-700 -6,-748 M90,-770 Q50,-700 6,-748 M0,-730 L0,-600" fill="none" stroke="#000" stroke-width="2.5" opacity=".14"/>
    <path d="M-112,-770 C-104,-700 -86,-640 -76,-570" fill="none" stroke="#fff" stroke-width="5" opacity=".18"/>
    <path d="M-96,-800 Q-20,-690 64,-570" fill="none" stroke="#FFF8EA" stroke-width="4"/>
    ${limb(-24, -845, 24, -845, 26, 26, S)}${o.chest || necklace(-816, 52, 2)}${o.garland ? garland(-810, 92, 270, o.garland) : ''}
    <rect x="-80" y="-572" width="160" height="22" rx="9" fill="url(#goldH)" stroke="#6a4208" stroke-width="2"/>
    ${o.shawl === 'none' ? '' : `<path d="M-124,-790 Q-150,-700 -150,-600 Q-128,-570 -110,-640 Q-104,-740 -96,-790Z M124,-790 Q150,-700 150,-600 Q128,-570 110,-640 Q104,-740 96,-790Z" fill="${o.shawl || 'url(#shawlK)'}" stroke="${OL}" stroke-width="2"/>`}`;
  const SL = [-120, -778], SR = [120, -778];
  const arm = (s, e, h, ang, open) => `${limb(s[0], s[1], e[0], e[1], 32, 26, S)}${limb(e[0], e[1], h[0], h[1], 26, 19, S)}${band(s[0], s[1], e[0], e[1], .4, 30, bc)}${band(e[0], e[1], h[0], h[1], .85, 21, bc)}${hand(h[0], h[1], ang, HS, .95, open)}`;
  const P = o.pose || 'down';
  let arms = '';
  if (P === 'abhaya') arms = arm(SL, [-150, -630], [-124, -490], 175) + arm(SR, [168, -650], [150, -790], -5, true);
  else if (P === 'offer') arms = arm(SL, [-150, -630], [-124, -490], 175) + arm(SR, [210, -660], [300, -720], 70, true);
  else if (P === 'receive') arms = arm(SL, [-210, -660], [-300, -720], -70, true) + arm(SR, [150, -630], [124, -490], -175);
  else if (P === 'giveL') arms = arm(SL, [-150, -630], [-124, -490], 175) + arm(SR, [200, -690], [290, -780], 80, true); // reaches right
  else if (P === 'giveR') arms = arm(SL, [-200, -690], [-290, -780], -80, true) + arm(SR, [150, -630], [124, -490], -175);
  else if (P === 'namaste') arms = `${limb(SL[0], SL[1], -140, -620, 32, 26, S)}${limb(SR[0], SR[1], 140, -620, 32, 26, S)}${limb(-140, -620, -18, -670, 26, 19, S)}${limb(140, -620, 18, -670, 26, 19, S)}<path d="M-22,-652 Q-26,-700 -2,-746 L2,-746 Q26,-700 22,-652 Q0,-640 -22,-652Z" fill="${HS}" stroke="${OL}" stroke-width="2"/>`;
  else if (P === 'carry') arms = arm(SL, [-170, -880], [-120, -1000], 160, false) + arm(SR, [150, -630], [124, -490], -175);
  else if (P === 'carryR') arms = arm(SL, [-150, -630], [-124, -490], 175) + arm(SR, [170, -880], [120, -1000], -160, false);
  else if (P === 'torch') arms = arm(SL, [-150, -630], [-124, -490], 175) + arm(SR, [190, -760], [200, -900], -10, false);
  else arms = arm(SL, [-150, -630], [-132, -480], 175) + arm(SR, [150, -630], [132, -480], -175);
  const head = g(`translate(0,-910)${o.tilt ? ` rotate(${o.tilt})` : ''}`, faceHuman({ skin: o.face || 'url(#fairFace)', skinS: HS, blink: k, lid: o.lid || 0, smile: o.smile, tilak: o.tilak || 'dot', crown: o.crown || '', line: o.line || '#7a4a30', look: o.look || 0, hair: o.hair, earring: o.earring }) + (o.headExtra || ''));
  return `${o.behind || ''}${legs}${g(`translate(0,${f(br * .4)})`, g('translate(0,-910)', o.hairBig || hairBack(o.hair)) + torso + head + arms + (o.front || ''))}`;
}

// ---------- Mahadev ji ----------
const jataBack = `<path d="M-72,-40 C-122,40 -134,160 -152,300 Q-60,334 0,322 Q60,334 152,300 C134,160 122,40 72,-40Z" fill="#14100c"/>
  <path d="M-112,60 Q-122,180 -132,290 M-74,80 Q-84,200 -74,312 M-36,90 Q-40,200 -32,318 M36,90 Q40,200 32,318 M74,80 Q84,200 74,312 M112,60 Q122,180 132,290" stroke="#33281c" stroke-width="6" fill="none"/>`;
function shivHead() {
  const mg = .45 + .2 * Math.sin(T * 2);
  return `<path d="M-60,-46 C-70,-120 -30,-170 0,-170 C30,-170 70,-120 60,-46Z" fill="#14100c"/>
  <ellipse cx="0" cy="-152" rx="50" ry="46" fill="#1c150f" stroke="#000" stroke-width="2"/>
  <path d="M-42,-152 Q0,-188 42,-152 M-46,-132 Q0,-162 46,-132 M-30,-178 Q0,-196 30,-178" stroke="#3a2c20" stroke-width="5" fill="none"/>
  <path d="M-46,-120 C-30,-110 30,-110 46,-120" stroke="#6a2c14" stroke-width="8" stroke-dasharray="8 3"/>
  ${glow(54, -168, 56, 'gSilver', mg)}<path d="M30,-200 A40,40 0 1 0 72,-136 A30,30 0 1 1 30,-200Z" fill="#F2F7FF" stroke="#9fb4d0" stroke-width="2"/>
  <path d="M-34,-44 L34,-44 M-36,-36 L36,-36 M-34,-28 L34,-28" stroke="#FFFFFF" stroke-width="3.5"/>
  <path d="M0,-58 Q-6,-48 0,-38 Q6,-48 0,-58Z" fill="#c0182a" stroke="#600" stroke-width="1"/>${glow(0, -48, 18, 'gGold', .6)}
  <circle cx="-62" cy="34" r="15" fill="none" stroke="#ECE6D8" stroke-width="5"/><circle cx="62" cy="34" r="15" fill="none" stroke="#ECE6D8" stroke-width="5"/>`;
}
function cobra() {
  const fl = Math.sin(T * 8) > .6;
  return `<path d="M-74,-822 Q0,-760 74,-822" stroke="#1d3a14" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M-74,-822 Q0,-760 74,-822" stroke="#4a7a2e" stroke-width="22" fill="none" stroke-linecap="round"/>
  <path d="M-66,-814 Q0,-764 66,-814" stroke="#C9B24A" stroke-width="4" fill="none" stroke-dasharray="6 8" opacity=".7"/>
  <path d="M74,-822 Q112,-852 102,-912" stroke="#4a7a2e" stroke-width="22" fill="none" stroke-linecap="round"/>
  <g transform="translate(102,-932)"><path d="M0,30 C-32,10 -34,-30 0,-42 C34,-30 32,10 0,30Z" fill="#3D6E2E" stroke="#122a0c" stroke-width="2"/><path d="M0,22 C-14,8 -16,-14 0,-20 C16,-14 14,8 0,22Z" fill="#C9B24A" opacity=".7"/><circle cx="-6" cy="-26" r="2.6" fill="#ffd23a"/><circle cx="6" cy="-26" r="2.6" fill="#ffd23a"/>${fl ? '<path d="M0,-42 l0,-12 l-4,-6 M0,-54 l4,-6" stroke="#c01818" stroke-width="2" fill="none"/>' : ''}</g>`;
}
function trishul(x, y0, y1, w = 1) {
  return `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y1}" stroke="#3a3a46" stroke-width="${13 * w}"/><line x1="${x}" y1="${y0}" x2="${x}" y2="${y1}" stroke="#D2D7E0" stroke-width="${7 * w}"/>
  <g transform="translate(${x},${y0}) scale(${w})"><path d="M0,0 L0,-150 M-70,-110 Q-70,-10 0,0 Q70,-10 70,-110" stroke="#3a3a46" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M0,0 L0,-150 M-70,-110 Q-70,-10 0,0 Q70,-10 70,-110" stroke="#E2E6EE" stroke-width="10" fill="none" stroke-linecap="round"/>
  <path d="M0,-176 l-14,28 l28,0Z M-70,-134 l-12,26 l20,-2Z M70,-134 l12,26 l-20,-2Z" fill="#F2F5FA" stroke="#3a3a46" stroke-width="2"/>
  <path d="M-24,34 L24,34 L-24,76 L24,76Z" fill="#B5651D" stroke="#3a1a04" stroke-width="2.5"/><path d="M-24,55 L24,55" stroke="#E8C88A" stroke-width="3"/></g>`;
}
function mahadev(t, o = {}) {
  return humanFront(t, {
    skin: 'url(#shiv)', skinS: '#B9CADC', face: 'url(#shivFace)', tilak: 'none', crown: '', dhoti: 'url(#leopard)', shawl: 'none', line: '#5a6a80', smile: .4, seed: 9, lid: .32,
    hair: '#14100c', hairBig: jataBack, headExtra: shivHead(), chest: mala(-842, 72) + mala(-832, 52, 16) + cobra(), bandCol: 'rud', legsShort: true,
    behind: o.noTrishul ? '' : trishul(-180, -1120, 0), ...o
  });
}
// ---------- Shri Krishna ----------
function krishna(t, o = {}) {
  const flute = o.noFlute ? '' : `<line x1="-64" y1="-604" x2="40" y2="-474" stroke="#6a3410" stroke-width="15" stroke-linecap="round"/><line x1="-64" y1="-604" x2="40" y2="-474" stroke="#C07A30" stroke-width="10" stroke-linecap="round"/><path d="M-40,-574 l8,-6 M-20,-548 l8,-6" stroke="#3a1a04" stroke-width="3"/>`;
  return humanFront(t, {
    skin: 'url(#krish)', skinS: '#3557A3', face: 'url(#krishFace)', tilak: 'u', crown: 'krishna', line: '#1a2e5a', garland: 'vaij', shawl: 'url(#shawlK)', dhoti: 'url(#pitambar)', smile: .85, seed: 4,
    front: flute, ...o
  });
}
function vishnuGlow(op) {
  if (op <= 0) return '';
  const arm = (a, item) => g(`rotate(${a})`, `${limb(0, 0, 0, -330, 34, 24, '#FFE7A0', '#C99A2A', 2)}<g transform="translate(0,-360) rotate(${-a})">${item}</g>`);
  const conch = `<path d="M-30,10 C-40,-30 -10,-60 20,-50 C44,-40 40,-6 18,10 C6,18 -20,22 -30,10Z" fill="#FFF8EC" stroke="#C9A050" stroke-width="3"/><path d="M-10,-30 C0,-40 18,-36 22,-20" stroke="#E0B060" stroke-width="3" fill="none"/>`;
  const chakra = `<circle r="44" fill="none" stroke="#FFD64A" stroke-width="10"/>${[...Array(12)].map((_, i) => `<line x1="0" y1="0" x2="${f(40 * Math.cos(i * .5236 + T * 3))}" y2="${f(40 * Math.sin(i * .5236 + T * 3))}" stroke="#FFE58A" stroke-width="4"/>`).join('')}<circle r="10" fill="#FFF6D0"/>`;
  const gada = `<rect x="-7" y="-10" width="14" height="110" rx="5" fill="#FFD64A" stroke="#B5791A" stroke-width="2"/><ellipse cx="0" cy="-36" rx="34" ry="40" fill="#FFD64A" stroke="#B5791A" stroke-width="3"/>`;
  const lotus = `${[-50, -25, 0, 25, 50].map(a => `<ellipse cx="0" cy="-22" rx="14" ry="30" fill="#FFB6CC" stroke="#D0507A" stroke-width="2" transform="rotate(${a})"/>`).join('')}<circle cy="-6" r="10" fill="#FFD64A"/>`;
  return `<g opacity="${f(op * 100) / 100}" transform="translate(0,-760)">${glow(0, -120, 520, 'gGold', .9)}${arm(-128, conch)}${arm(128, chakra)}${arm(-158, gada)}${arm(158, lotus)}</g>`;
}

// ---------- sacred objects (never animated) ----------
function mukhauta(s = 1) {
  return g(`scale(${s})`, `${glow(0, -10, 200, 'gSilver', .55)}
  <path d="M-96,-40 C-100,-140 -50,-190 0,-190 C50,-190 100,-140 96,-40 C94,50 60,120 0,132 C-60,120 -94,50 -96,-40Z" fill="url(#silverFace)" stroke="#5A6474" stroke-width="3"/>
  <path d="M-96,-90 C-60,-150 60,-150 96,-90 C80,-170 40,-200 0,-200 C-40,-200 -80,-170 -96,-90Z" fill="url(#silver)" stroke="#5A6474" stroke-width="2.5"/>
  <path d="M26,-226 A34,34 0 1 0 62,-170 A26,26 0 1 1 26,-226Z" fill="#FFFFFF" stroke="#8A94A6" stroke-width="2"/>
  <path d="M-48,-96 L48,-96 M-50,-84 L50,-84 M-48,-72 L48,-72" stroke="#FFFFFF" stroke-width="4"/><path d="M0,-110 Q-6,-98 0,-86 Q6,-98 0,-110Z" fill="#c0182a"/>
  <path d="M-64,-30 Q-40,-44 -16,-30 M16,-30 Q40,-44 64,-30" stroke="#3a4250" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M-58,-14 Q-40,-4 -20,-14 M20,-14 Q40,-4 58,-14" stroke="#2a3240" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M0,-20 Q-6,30 -14,40 Q0,48 14,40" stroke="#6a7484" stroke-width="3" fill="none"/>
  <path d="M-24,72 Q0,84 24,72" stroke="#6a3a3a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-40,86 Q0,112 40,86" stroke="#8A94A6" stroke-width="2" fill="none"/>
  <circle cx="-100" cy="20" r="18" fill="none" stroke="url(#silver)" stroke-width="7"/><circle cx="100" cy="20" r="18" fill="none" stroke="url(#silver)" stroke-width="7"/>
  ${mala(110, 86, 20)}`);
}
function gopalMurti(s = 1) { // static murti: dark Gopal ji with gold crown and flute
  const B = '#1E2440';
  return g(`scale(${s})`, `${glow(0, -150, 220, 'gGold', .5)}
  <path d="M-70,0 L-60,-150 Q0,-170 60,-150 L70,0Z" fill="url(#pitambar)" stroke="#6a4208" stroke-width="2.5"/><path d="M-70,0 L70,0" stroke="url(#gold)" stroke-width="10"/>
  <path d="M-52,-150 C-56,-200 -66,-230 -70,-260 Q-40,-280 0,-280 Q40,-280 70,-260 C66,-230 56,-200 52,-150Z" fill="${B}" stroke="#000" stroke-width="2"/>
  ${garland(-275, 58, 160)}
  ${limb(-66, -255, -40, -190, 15, 12, B, '#000', 2)}${limb(66, -255, 40, -190, 15, 12, B, '#000', 2)}<line x1="-70" y1="-200" x2="80" y2="-210" stroke="#C07A30" stroke-width="9" stroke-linecap="round"/>
  <ellipse cx="0" cy="-320" rx="42" ry="48" fill="${B}" stroke="#000" stroke-width="2"/>
  <ellipse cx="-16" cy="-326" rx="9" ry="6" fill="#FFF8EC"/><ellipse cx="16" cy="-326" rx="9" ry="6" fill="#FFF8EC"/><circle cx="-16" cy="-326" r="3" fill="#000"/><circle cx="16" cy="-326" r="3" fill="#000"/>
  <path d="M-10,-298 Q0,-292 10,-298" stroke="#C02020" stroke-width="3" fill="none"/><path d="M-6,-356 Q0,-338 6,-356" stroke="#FFF3D6" stroke-width="3" fill="none"/>
  <g transform="translate(0,-340) scale(.62)">${crownTall(.7)}<g transform="translate(-6,10)">${peacockStatic()}</g></g>`);
}
function peacockStatic() { return `<g transform="translate(30,-142) rotate(18)"><path d="M0,40 Q-4,-60 0,-150" stroke="#6a8a2a" stroke-width="4" fill="none"/><ellipse cx="0" cy="-152" rx="34" ry="48" fill="#1f8a5a"/><ellipse cx="0" cy="-148" rx="24" ry="34" fill="#E8B62A"/><ellipse cx="0" cy="-144" rx="16" ry="22" fill="#1a6ad0"/></g>`; }
function shivling(s = 1, glowAmt = 0) {
  return g(`scale(${s})`, `
  <ellipse cx="0" cy="40" rx="300" ry="60" fill="#000" opacity=".4"/>
  <path d="M-280,10 L-280,50 Q0,110 280,50 L280,10Z" fill="#3a2a12" stroke="#120a02" stroke-width="3"/>
  <ellipse cx="0" cy="10" rx="280" ry="70" fill="url(#goldH)" stroke="#5a3606" stroke-width="3"/><ellipse cx="0" cy="6" rx="240" ry="56" fill="#2A221A" stroke="#7a5a1a" stroke-width="3"/>
  <path d="M230,0 L420,20 Q440,40 420,56 L250,46Z" fill="url(#goldH)" stroke="#5a3606" stroke-width="3"/>
  <path d="M-120,0 L-120,-260 C-120,-400 120,-400 120,-260 L120,0Z" fill="url(#rock)" stroke="#000" stroke-width="3"/>
  <path d="M-80,-300 C-60,-360 0,-370 40,-350" stroke="#7a756e" stroke-width="5" fill="none" opacity=".5"/>
  <path d="M-84,-250 L84,-250 M-90,-226 L90,-226 M-84,-202 L84,-202" stroke="#F4F2EC" stroke-width="9" stroke-linecap="round"/><circle cx="0" cy="-226" r="11" fill="#c0182a"/>
  ${[...Array(16)].map((_, i) => { const a = Math.PI * i / 15; return `<circle cx="${f(-200 * Math.cos(a))}" cy="${f(6 + 46 * Math.sin(a))}" r="15" fill="${i % 2 ? '#FF9A1E' : '#FFC83A'}" stroke="#A8520A" stroke-width="1.5"/>`; }).join('')}
  ${glow(0, -380, 140, 'gGreen', glowAmt)}`);
}
function tulsiLeaf(x, y, s, rot, gl = 0) {
  return `${glow(x, y, 90 * s, 'gGreen', gl)}<g transform="translate(${f(x)},${f(y)}) rotate(${f(rot)}) scale(${s})"><path d="M0,-40 C26,-26 30,14 0,40 C-30,14 -26,-26 0,-40Z" fill="#4FB83A" stroke="#1E5A12" stroke-width="2.5"/><path d="M0,-36 L0,46 M0,-12 L14,-22 M0,4 L16,-6 M0,-12 L-14,-22 M0,4 L-16,-6" stroke="#2E7A1E" stroke-width="2" fill="none"/></g>`;
}

// ---------- people ----------
function bearer(t, o = {}) { // white dhoti, saffron turban
  return humanFront(t, { skin: 'url(#fair)', dhoti: 'url(#white)', shawl: 'url(#saffron)', crown: '', earring: false, smile: .3, seed: o.seed || 1, tilak: 'dot', pose: o.pose || 'carry',
    headExtra: `<path d="M-66,-30 C-80,-90 -30,-118 0,-118 C40,-118 82,-92 66,-30 Q0,-56 -66,-30Z" fill="url(#saffron)" stroke="#7a3206" stroke-width="2.5"/><path d="M-60,-46 Q0,-80 64,-50 M-56,-64 Q0,-96 60,-70" stroke="#B8460A" stroke-width="3" fill="none"/>`,
    chest: '', ...o });
}
function devotee(x, y, s, t, i, o = {}) { // small front figure with diya or folded hands
  const r = rng(i * 13 + 5), cloth = ['#C8301A', '#E8701E', '#F3E6C8', '#7A1E5A', '#1E6A5A', '#D8A21E'][Math.floor(r() * 6)], fem = r() > .5, skin = ['#C48C62', '#A87048', '#D8A880'][Math.floor(r() * 3)];
  const b = Math.sin(t * 2 + i) * 2;
  const hands = o.hands === 'namaste' ? `<path d="M-6,-112 L0,-140 L6,-112Z" fill="${skin}" stroke="${OL}" stroke-width="1.5"/>` : `<path d="M-22,-104 Q0,-90 22,-104 L16,-96 Q0,-86 -16,-96Z" fill="#B5651D" stroke="#5a2a04" stroke-width="1.5"/><path d="M0,-108 Q-6,-118 0,-130 Q6,-118 0,-108Z" fill="#FFE07a"/>${glow(0, -116, 40, 'gFire', .9)}`;
  return g(`translate(${f(x)},${f(y + b)}) scale(${s})`, `<ellipse cy="2" rx="40" ry="9" fill="#000" opacity=".3"/>
    <path d="M-30,0 L-34,-130 Q0,-150 34,-130 L30,0Z" fill="${cloth}" stroke="${OL}" stroke-width="2"/><path d="M-30,-6 L30,-6" stroke="#F2C24A" stroke-width="4"/>
    ${o.hands === 'namaste' ? `<path d="M-30,-130 L-12,-112 M30,-130 L12,-112" stroke="${cloth}" stroke-width="14" stroke-linecap="round"/>` : `<path d="M-30,-128 L-16,-100 M30,-128 L16,-100" stroke="${cloth}" stroke-width="14" stroke-linecap="round"/>`}
    <circle cy="-162" r="22" fill="${skin}" stroke="${OL}" stroke-width="2"/>${fem ? `<path d="M-26,-160 C-30,-196 30,-196 26,-160 L30,-120 L-30,-120Z" fill="${cloth}" opacity=".95"/><circle cy="-166" r="3" fill="#c0182a"/>` : `<path d="M-22,-170 C-20,-190 20,-190 22,-170 Q0,-178 -22,-170Z" fill="#1a120c"/><path d="M-3,-176 L-3,-162 M3,-176 L3,-162" stroke="#d01818" stroke-width="2"/>`}
    ${hands}`);
}
function devoteeBack(x, y, s, t, i) { // seen from behind, hands folded above head
  const r = rng(i * 7 + 3), cloth = ['#C8301A', '#E8701E', '#F3E6C8', '#7A1E5A', '#1E6A5A'][Math.floor(r() * 5)], fem = r() > .5, skin = '#B98058', b = Math.sin(t * 1.6 + i) * 3;
  return g(`translate(${f(x)},${f(y + b)}) scale(${s})`, `<path d="M-90,200 L-80,40 Q0,0 80,40 L90,200Z" fill="${cloth}" stroke="${OL}" stroke-width="2.5"/>
    ${limb(-70, 40, -30, -120, 18, 14, skin)}${limb(70, 40, 30, -120, 18, 14, skin)}<path d="M-16,-110 L0,-170 L16,-110Z" fill="${skin}" stroke="${OL}" stroke-width="2"/>
    ${fem ? `<path d="M-50,40 C-60,-40 -40,-74 0,-76 C40,-74 60,-40 50,40Z" fill="${cloth}" stroke="${OL}" stroke-width="2"/>` : `<ellipse cy="-20" rx="44" ry="52" fill="#1a120c"/><path d="M-30,30 L30,30" stroke="${skin}" stroke-width="20"/>`}`);
}
function torchBearer(t, o = {}) {
  const fl = Math.sin(T * 14 + (o.seed || 0)) * 6;
  return humanFront(t, { skin: 'url(#fair)', dhoti: 'url(#white)', shawl: 'url(#redCloth)', earring: false, seed: o.seed || 2, pose: 'torch', chest: '',
    headExtra: `<path d="M-66,-30 C-80,-90 -30,-118 0,-118 C40,-118 82,-92 66,-30 Q0,-56 -66,-30Z" fill="url(#saffron)" stroke="#7a3206" stroke-width="2.5"/>`,
    front: `<line x1="200" y1="-860" x2="214" y2="-1120" stroke="#5a3410" stroke-width="16"/><path d="M196,-1110 Q${190 + fl},-1210 214,-1260 Q${232 - fl},-1200 228,-1110Z" fill="#FFB43A"/><path d="M204,-1112 Q${204 + fl / 2},-1170 214,-1200 Q${222},-1160 222,-1112Z" fill="#FFF0A0"/>${glow(214, -1160, 200, 'gFire', .9)}`, ...o });
}
