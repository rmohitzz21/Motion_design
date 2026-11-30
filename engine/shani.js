// ---------- Shani Dev (new, Nov 2026) + crow, chains, oil katori, navagraha, Lanka/prison worlds ----------
// Iconography: नीलांजन (sapphire-dark) skin, blue clothes, gold jewellery, gold mukut with sapphire, khadga, crow vahana.
Object.assign(SKINS, {
  shani: { g: ['#141C3A', '#24346A', '#36508E', '#1A2650'], f: ['#3E5698', '#2A3C74', '#16224A'], ear: '#24346A', toe: '#33467E', sh: '#0A1028', hl: '#7A98DC' },
});
function shdefs() {
  const lg = (id, c) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${c[0]}"/><stop offset=".3" stop-color="${c[1]}"/><stop offset=".55" stop-color="${c[2]}"/><stop offset=".8" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[0]}"/></linearGradient>`;
  return `<defs>${lg('kPitBlue', ['#0C163E', '#1C3584', '#3A5CB8'])}${lg('kBeltIndigo', ['#140A30', '#34206A', '#55389A'])}
    <linearGradient id="kShawlNavy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A6AB0"/><stop offset=".6" stop-color="#2E3A80"/><stop offset="1" stop-color="#18205A"/></linearGradient>
    <radialGradient id="kSapph" cx=".35" cy=".35"><stop offset="0" stop-color="#D8ECFF"/><stop offset=".5" stop-color="#2A6AE8"/><stop offset="1" stop-color="#0A1E6A"/></radialGradient>
    <radialGradient id="kIrisShani" cx=".45" cy=".35" r=".7"><stop offset="0" stop-color="#8AB8FF"/><stop offset=".55" stop-color="#2A4A9A"/><stop offset="1" stop-color="#0A1430"/></radialGradient>
    <linearGradient id="kBlueSteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3A4A70"/><stop offset=".45" stop-color="#E4F0FF"/><stop offset=".6" stop-color="#A8C0E8"/><stop offset="1" stop-color="#2A3A60"/></linearGradient>
    <linearGradient id="kIron" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7A808C"/><stop offset=".5" stop-color="#3A3E48"/><stop offset="1" stop-color="#1A1C22"/></linearGradient>
    <radialGradient id="kOil" cx=".45" cy=".35"><stop offset="0" stop-color="#FFF4A8"/><stop offset=".5" stop-color="#F0B21E"/><stop offset="1" stop-color="#A86A08"/></radialGradient>
    <radialGradient id="kBrass" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#FFE7A0"/><stop offset=".5" stop-color="#D49A2A"/><stop offset="1" stop-color="#7A4A0A"/></radialGradient>
    <radialGradient id="kBlueAura"><stop offset="0" stop-color="#E0EEFF" stop-opacity=".9"/><stop offset=".35" stop-color="#6AA8FF" stop-opacity=".45"/><stop offset="1" stop-color="#2A5AD0" stop-opacity="0"/></radialGradient>
    <filter id="kRimBlue" x="-30%" y="-30%" width="160%" height="160%"><feMorphology in="SourceAlpha" operator="dilate" radius="6" result="d"/><feGaussianBlur in="d" stdDeviation="14" result="b"/><feFlood flood-color="#6AAEFF"/><feComposite in2="b" operator="in" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="g"/></feMerge></filter></defs>`;
}
const rimBlue = b => `<g filter="url(#kRimBlue)" opacity=".85">${b}</g>${b}`;

function shaniCrown(t) {
  const gem = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#kSapph)" stroke="#5a3606" stroke-width="1.6"/>`;
  return `${P('M-66,-930 L-60,-972 L-44,-984 L-40,-1022 L-22,-1034 L-16,-1074 L0,-1118 L16,-1074 L22,-1034 L40,-1022 L44,-984 L60,-972 L66,-930Z', 'url(#kGold)', 3, '#5a3606')}
    ${L('M-60,-970 Q0,-990 60,-970 M-40,-1020 Q0,-1036 40,-1020 M-18,-1070 Q0,-1078 18,-1070', '#8a5a0c', 3)}
    ${[-46, -24, 24, 46].map(x => `<path d="M${x - 7},-974 l7,-16 l7,16Z" fill="url(#kGoldH)" stroke="#5a3606" stroke-width="1.5"/>`).join('')}
    <path d="M0,-1048 l17,24 -17,28 -17,-28Z" fill="url(#kSapph)" stroke="#5a3606" stroke-width="2.2"/>${L('M-6,-1036 L0,-1044', '#FFFFFF', 2.5, .8)}
    ${gem(-30, -1000, 6)}${gem(30, -1000, 6)}<circle cx="0" cy="-1124" r="10" fill="url(#kGold)" stroke="#5a3606" stroke-width="2"/>${gem(0, -1124, 4.5)}
    ${P('M-70,-916 L70,-916 L68,-944 L-68,-944Z', 'url(#kGoldH)', 2.5, '#5a3606')}
    ${[-52, -34, -17, 0, 17, 34, 52].map(x => x === 0 ? gem(0, -930, 7) : `<circle cx="${x}" cy="-930" r="4" fill="#FFF6D8"/>`).join('')}
    ${[-1, 1].map(s => `<g transform="scale(${s},1)">${P('M-64,-930 C-84,-930 -96,-950 -94,-972 C-84,-960 -74,-954 -62,-952Z', 'url(#kGold)', 2, '#5a3606')}${P('M-66,-944 C-90,-958 -94,-986 -82,-1004 C-76,-986 -70,-974 -62,-966Z', 'url(#kGold)', 2, '#5a3606')}${gem(-72, -948, 4)}</g>`).join('')}`;
}
function shaniHead(t, o) {
  const lid = clamp((o.lid || .18) + blinkK(t, 3));
  const h = headK(t, { blink: lid, look: o.look || 0, smile: -1.2 });
  const hair = '#0A0814';
  const longHair = P('M-70,-930 C-104,-880 -118,-800 -114,-700 C-112,-650 -100,-620 -86,-600 L86,-600 C100,-620 112,-650 114,-700 C118,-800 104,-880 70,-930Z', hair, 2.5)
    + L('M-96,-820 C-104,-760 -102,-690 -92,-630 M96,-820 C104,-760 102,-690 92,-630 M-80,-850 C-86,-780 -84,-700 -76,-640 M80,-850 C86,-780 84,-700 76,-640', '#2A2850', 3, .7);
  const brows = [-1, 1].map(s => P(`M${s * 6},-919 C${s * 16},-934 ${s * 36},-938 ${s * 50},-926 C${s * 40},-928 ${s * 28},-926 ${s * 18},-918 C${s * 13},-914 ${s * 9},-914 ${s * 6},-919Z`, hair, 1.2, '#000')).join('');
  const beard = `${P('M-30,-852 C-44,-850 -52,-838 -56,-822 Q-40,-832 -16,-844 Q0,-848 16,-844 Q40,-832 56,-822 C52,-838 44,-850 30,-852 Q0,-842 -30,-852Z', hair, 1.4, '#000')}
    ${P('M-40,-842 C-40,-814 -26,-792 0,-780 C26,-792 40,-814 40,-842 C26,-830 14,-826 0,-826 C-14,-826 -26,-830 -40,-842Z', hair, 1.4, '#000')}
    ${L('M-24,-824 Q-18,-806 -8,-792 M24,-824 Q18,-806 8,-792 M0,-826 L0,-786', '#2A2850', 2, .7)}`;
  const tilak = `${P('M-8,-912 Q0,-950 8,-912 L4,-912 Q0,-942 -4,-912Z', '#E8EEF8', 1, '#8A9AB8')}<path d="M0,-914 L0,-944" stroke="#3A7AFF" stroke-width="3.2"/><circle cx="0" cy="-908" r="3" fill="#3A7AFF"/>`;
  const ear = [-1, 1].map(s => `<circle cx="${s * 62}" cy="-866" r="9" fill="url(#kGold)" stroke="#5a3606" stroke-width="1.6"/><path d="M${s * 62},-858 c-12,6 -12,22 0,28 c12,-6 12,-22 0,-28Z" fill="url(#kGold)" stroke="#5a3606" stroke-width="1.6"/><circle cx="${s * 62}" cy="-844" r="4.5" fill="url(#kSapph)"/>`).join('');
  return { back: longHair + h.back, front: (h.front + brows + beard + tilak + ear + shaniCrown(t)).replace(/url\(#kIris\)/g, 'url(#kIrisShani)') };
}
function khadga(t, w) {
  const x = w[0] + 2, gl = .5 + .25 * Math.sin(t * 2.4);
  return `<circle cx="${x + 30}" cy="-930" r="150" fill="url(#kBlueAura)" opacity="${r1(gl)}"/>
    ${P(`M${x - 13},-520 L${x - 15},-1100 C${x - 12},-1160 ${x + 22},-1200 ${x + 44},-1214 C${x + 30},-1180 ${x + 18},-1140 ${x + 15},-1100 L${x + 13},-520Z`, 'url(#kBlueSteel)', 2.6, '#101828')}
    ${L(`M${x},-540 L${x},-1150`, '#FFFFFF', 2.4, .7)}${L(`M${x - 6},-560 L${x - 7},-1080`, '#5A70A0', 2, .5)}
    <path d="M${x - 46},-534 Q${x},-514 ${x + 46},-534 L${x + 40},-512 Q${x},-494 ${x - 40},-512Z" fill="url(#kGoldH)" stroke="#5a3606" stroke-width="2"/>
    <circle cx="${x}" cy="-520" r="10" fill="url(#kSapph)" stroke="#5a3606" stroke-width="1.6"/>
    <rect x="${x - 9}" y="-500" width="18" height="74" rx="5" fill="#141A30" stroke="#05070E" stroke-width="2"/>${[-488, -468, -448].map(y => `<rect x="${x - 10}" y="${y}" width="20" height="5" fill="url(#kGoldH)"/>`).join('')}
    <circle cx="${x}" cy="-418" r="12" fill="url(#kGold)" stroke="#5a3606" stroke-width="2"/>${handFlute(x, w[1] + 18, .9, -90)}`;
}
function shackle(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-30" y="-14" width="60" height="28" rx="10" fill="url(#kIron)" stroke="#0A0A10" stroke-width="2.5"/>${L('M-26,-4 L26,-4', '#A8AEB8', 2, .6)}<circle cx="0" cy="0" r="5" fill="#1A1A20"/></g>`;
}
function chainLine(x1, y1, x2, y2, sag = 0, link = 22) {
  const n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / link)); let s = '';
  for (let i = 0; i < n; i++) {
    const k = (i + .5) / n, x = lerp(x1, x2, k), y = lerp(y1, y2, k) + Math.sin(k * Math.PI) * sag;
    const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
    s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${link * .62}" ry="${link * (i % 2 ? .22 : .36)}" transform="rotate(${f(a)},${f(x)},${f(y)})" fill="none" stroke="#2A2C34" stroke-width="7"/><ellipse cx="${f(x)}" cy="${f(y)}" rx="${link * .62}" ry="${link * (i % 2 ? .22 : .36)}" transform="rotate(${f(a)},${f(x)},${f(y)})" fill="none" stroke="#8A909C" stroke-width="2.6"/>`;
  }
  return s;
}
// o: pose ('abhaya' | 'namaste' | 'relaxed'), look, lid (0..1 heavy eyelids = weak), chained (shackles on wrists/ankles), sword (default true)
function SHANI(t, o = {}) {
  const prop = o.sword === false || o.chained ? (t2, w) => handRelax(w[0], w[1] + 16, .86, -4) : (t2, w) => khadga(t2, w);
  const chest = rudMala + L('M-96,-760 Q0,-650 96,-760', 'url(#kGold)', 5) + `<path d="M0,-668 l14,16 -14,22 -14,-22Z" fill="url(#kSapph)" stroke="#5a3606" stroke-width="2"/>`;
  const feet = o.chained ? `${shackle(-58, -52, .9)}${shackle(58, -52, .9)}${chainLine(-58, -48, 58, -48, 26, 20)}` : '';
  const B = 1.3, SX = (B - 1) * 122;
  const svg = withOpt({ crown: false, topknot: false, feather: false, flute: false, garland: false, shawl: true, tilak: false, bulk: B, head: (t2, o2) => shaniHead(t2, { ...o2, lid: o.lid }), prop, extraChest: chest, extraFeet: feet },
    () => krishnaHD(t, { pose: o.pose || 'abhaya', look: o.look || 0 }));
  let body = reskin(svg, 'shani', { kPit: 'kPitBlue', kShawl: 'kShawlNavy', kRed: 'kBeltIndigo' });
  if (o.chained) body += o.pose === 'namaste' ? shackle(0, -716, 1.1) : `${shackle(-156 - SX, -470, 1.05)}${shackle(172 + SX, -474, 1.05)}`;
  return o.glow === false ? body : rimBlue(body);
}

// ---------- Shani's crow (vahana) ----------
function CROW(t, o = {}) {
  const fl = Math.sin(t * (o.fly ? 9 : 1.6)) * (o.fly ? 34 : 4), hop = o.fly ? 0 : Math.abs(Math.sin(t * 1.3)) * -4;
  const wing = s => P(`M${s * 10},-120 C${s * 70},${-170 - fl} ${s * 170},${-160 - fl * 1.4} ${s * 230},${-110 - fl * 1.6} C${s * 170},-100 ${s * 110},-80 ${s * 40},-70Z`, 'url(#crowBody)', 2.5, '#05060C')
    + L(`M${s * 80},${-128 - fl * .7} L${s * 150},${-118 - fl} M${s * 110},${-120 - fl * .8} L${s * 190},${-112 - fl * 1.2} M${s * 60},-104 L${s * 130},${-96 - fl * .6}`, '#5A6A9A', 2.4, .6);
  return `<g transform="translate(0,${f(hop)})"><defs><linearGradient id="crowBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A4468"/><stop offset=".5" stop-color="#161A2C"/><stop offset="1" stop-color="#06070E"/></linearGradient></defs>
    ${glow(0, -110, 160, 'gSilver', .35)}
    ${o.fly ? wing(-1) : ''}
    ${[-14, 0, 14].map(a => `<g transform="rotate(${a},-66,-62)">${P('M-62,-70 C-90,-60 -120,-40 -142,-18 C-128,-14 -110,-22 -96,-30 C-108,-16 -112,-6 -110,2 C-86,-14 -70,-34 -56,-52Z', 'url(#crowBody)', 2, '#05060C')}</g>`).join('')}
    ${P('M-70,-110 C-64,-150 -10,-162 30,-140 C70,-120 70,-70 40,-50 C10,-34 -50,-40 -70,-110Z', 'url(#crowBody)', 2.6, '#05060C')}
    ${o.fly ? '' : `${P('M-60,-112 C-30,-142 30,-136 50,-90 C30,-84 -10,-80 -60,-112Z', '#2A3254', 2, '#05060C')}${L('M-40,-108 Q0,-100 36,-92 M-30,-120 Q4,-114 40,-104 M-50,-100 Q-10,-90 26,-84', '#6A7AB0', 2.2, .55)}`}
    ${L('M-40,-130 Q0,-150 30,-140', '#7A8AC0', 3, .45)}
    ${P('M22,-140 C30,-176 70,-188 92,-168 C108,-152 102,-128 84,-122 C62,-116 40,-120 22,-140Z', 'url(#crowBody)', 2.6, '#05060C')}
    ${P('M98,-160 L148,-150 L100,-138Z', '#1A1C26', 2, '#05060C')}${L('M100,-150 L140,-150', '#5A6070', 1.6, .7)}
    <circle cx="80" cy="-158" r="9" fill="#F6C850" stroke="#5a3606" stroke-width="1.6"/><circle cx="82" cy="-158" r="4.5" fill="#05060C"/><circle cx="84" cy="-160" r="1.6" fill="#fff"/>
    ${o.fly ? wing(1) : ''}
    ${L('M-6,-44 L-14,0 M18,-46 L22,0 M-14,0 l-14,4 M-14,0 l6,6 M22,0 l14,4 M22,0 l-6,6', '#C89A3A', 4)}</g>`;
}

// ---------- oil: brass katori + golden drops ----------
function katori(s = 1, fill = 1, t = 0) {
  const shim = .5 + .4 * Math.sin(t * 3);
  return `<g transform="scale(${s})">${glow(0, -30, 120, 'gGold', .5 * fill)}
    <path d="M-80,-40 Q-76,30 0,40 Q76,30 80,-40Z" fill="url(#kBrass)" stroke="#5a3606" stroke-width="3"/>
    <ellipse cx="0" cy="-40" rx="80" ry="18" fill="#7A4A0A" stroke="#5a3606" stroke-width="3"/>
    ${fill > 0 ? `<ellipse cx="0" cy="-38" rx="70" ry="13" fill="url(#kOil)"/><ellipse cx="-18" cy="-42" rx="24" ry="4" fill="#FFFBE0" opacity="${r1(shim)}"/>` : ''}
    ${L('M-60,-10 Q-50,20 -20,28', '#FFF0B0', 4, .5)}<ellipse cx="0" cy="40" rx="34" ry="8" fill="#5a3606"/></g>`;
}
function oilStream(x1, y1, x2, y2, t, k = 1) {
  if (k <= 0) return '';
  let s = `<path d="M${x1},${y1} Q${f((x1 + x2) / 2 + 30)},${f(Math.min(y1, y2) - 40)} ${x2},${y2}" fill="none" stroke="#F6C850" stroke-width="10" opacity="${f(.55 * k)}" filter="url(#blur6)"/><path d="M${x1},${y1} Q${f((x1 + x2) / 2 + 30)},${f(Math.min(y1, y2) - 40)} ${x2},${y2}" fill="none" stroke="#FFF2A8" stroke-width="4" opacity="${f(.9 * k)}"/>`;
  for (let i = 0; i < 6; i++) { const p = ((t * .8 + i / 6) % 1), x = lerp(x1, x2, p) + Math.sin(p * Math.PI) * 30, y = lerp(y1, y2, p) - Math.sin(p * Math.PI) * 40; s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(7 + 3 * Math.sin(i))}" fill="url(#kOil)" opacity="${f(k)}"/>`; }
  return s;
}
// golden healing shimmer over a figure
function healGlow(t, cx, cy, k) {
  if (k <= 0) return '';
  return `${glow(cx, cy, 380 * k, 'gGold', .55 * k)}${particles(t, 77, 26, '#FFE69A', [cx - 260, cy - 420, cx + 260, cy + 420], 22, 3)}`;
}

// ---------- navagraha: nine planet orbs ----------
const GRAHA = [['सूर्य', '#FFB020'], ['चंद्र', '#E8F0FF'], ['मंगल', '#E83A2A'], ['बुध', '#3AB86A'], ['गुरु', '#F6D24A'], ['शुक्र', '#FFF4F0'], ['शनि', '#2A4A9A'], ['राहु', '#5A4A7A'], ['केतु', '#9A6A4A']];
function grahaOrb(i, x, y, r, t, dim = 0) {
  const [, c] = GRAHA[i], p = .8 + .2 * Math.sin(t * 2 + i);
  return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 2.2)}" fill="url(#gWhite)" opacity="${f((1 - dim) * .35 * p)}"/><circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${c}" stroke="#FFF6D8" stroke-width="3" opacity="${f(1 - dim * .55)}"/>
    <circle cx="${f(x - r * .3)}" cy="${f(y - r * .3)}" r="${f(r * .3)}" fill="#fff" opacity=".45"/>${i === 6 ? `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(r * 1.7)}" ry="${f(r * .4)}" fill="none" stroke="#9AB8F0" stroke-width="4" opacity="${f(1 - dim * .5)}"/>` : ''}`;
}

// ---------- worlds ----------
function lankaNight(t, seed = 1, fire = 0) {
  const sky = fire > 0 ? ['#1A0604', '#5A1408', '#C8401A', '#3A0A04'] : ['#06081C', '#1A1A44', '#3A2A5A', '#140E28'];
  return `${once('ln' + seed + (fire > 0), () => `<linearGradient id="lng${seed}${fire > 0 ? 'f' : ''}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset=".45" stop-color="${sky[1]}"/><stop offset=".75" stop-color="${sky[2]}"/><stop offset="1" stop-color="${sky[3]}"/></linearGradient>`)}
    <rect width="${W}" height="${H}" fill="url(#lng${seed}${fire > 0 ? 'f' : ''})"/>${fire > 0 ? '' : twinkle(t, seed, 40, [0, 0, W, 800])}
    ${cloudBank(420, fire > 0 ? '#3A0E08' : '#14142E', .8, seed)}
    ${once('lnc' + seed, () => { const r = rng(seed); let s = ''; for (let i = 0; i < 9; i++) { const x = i * 130 - 20 + r() * 30, h = 320 + r() * 380, w = 90 + r() * 50, b = 1340;
      s += `<path d="M${f(x)},${b} L${f(x)},${f(b - h)} Q${f(x + w / 2)},${f(b - h - 120)} ${f(x + w)},${f(b - h)} L${f(x + w)},${b}Z" fill="#2A1E10" stroke="#C8962A" stroke-width="3"/><path d="M${f(x + w / 2)},${f(b - h - 120)} L${f(x + w / 2)},${f(b - h - 170)}" stroke="#F6C850" stroke-width="5"/><circle cx="${f(x + w / 2)}" cy="${f(b - h - 176)}" r="8" fill="#F6C850"/>`;
      for (let y = b - h + 30; y < b - 30; y += 60) s += `<rect x="${f(x + w * .3)}" y="${f(y)}" width="${f(w * .4)}" height="30" rx="12" fill="#FFC85A" opacity=".55"/>`; } return s; })}
    <path d="M0,1340 L1080,1340 L1080,1920 L0,1920Z" fill="#1A1208"/>${[...Array(7)].map((_, i) => `<rect x="${i * 160}" y="1340" width="150" height="16" fill="#C8962A" opacity=".5"/>`).join('')}
    ${fire > 0 ? flames(t, fire, seed) : ''}`;
}
function flames(t, k, seed = 3) {
  const r = rng(seed); let s = `<rect width="${W}" height="${H}" fill="#FF5A1A" opacity="${f(.12 * k)}"/>`;
  for (let i = 0; i < 16; i++) { const x = r() * W, base = 1180 + r() * 260, h = (180 + r() * 260) * k * (.85 + .15 * Math.sin(t * 7 + i)), w = 50 + r() * 60, sw = Math.sin(t * 5 + i) * 18;
    s += `${glow(x, base - h * .4, h * .9, 'gFire', .8 * k)}<path d="M${f(x - w)},${f(base)} Q${f(x - w * .6 + sw)},${f(base - h * .55)} ${f(x + sw * 1.5)},${f(base - h)} Q${f(x + w * .6 + sw)},${f(base - h * .55)} ${f(x + w)},${f(base)}Z" fill="#FF8A1A" opacity=".85"/><path d="M${f(x - w * .5)},${f(base)} Q${f(x - w * .2 + sw)},${f(base - h * .35)} ${f(x + sw)},${f(base - h * .65)} Q${f(x + w * .2 + sw)},${f(base - h * .35)} ${f(x + w * .5)},${f(base)}Z" fill="#FFE07A"/>`; }
  return s + particles(t, seed + 9, 30, '#FFB040', [0, 600, W, 1600], -60, 3.5);
}
function dungeon(t, seed = 1, fire = 0) {
  return `${once('dg' + seed, () => `<linearGradient id="dgg${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05060C"/><stop offset=".5" stop-color="#141826"/><stop offset="1" stop-color="#0A0C14"/></linearGradient>`)}
    <rect width="${W}" height="${H}" fill="url(#dgg${seed})"/>
    ${once('dgw' + seed, () => { let s = ''; for (let y = 0; y < 1500; y += 90) for (let x = (y / 90) % 2 ? -60 : 0; x < W; x += 140) s += `<rect x="${x + 4}" y="${y + 4}" width="132" height="82" rx="6" fill="#1E2232" stroke="#0A0C14" stroke-width="4"/>`; return s; })}
    ${[180, 900].map((x, i) => `<rect x="${x - 70}" y="0" width="140" height="1500" fill="#10131E" stroke="#05060A" stroke-width="5"/>${glow(x, 640, 200 + 14 * Math.sin(t * 8 + i), 'gFire', .9)}<rect x="${x - 8}" y="650" width="16" height="90" fill="#4A2A10"/><path d="M${x},${f(648)} Q${x - 22},${f(610)} ${x + Math.sin(t * 9 + i) * 6},${f(560)} Q${x + 22},610 ${x},648Z" fill="#FFB040"/><path d="M${x},646 Q${x - 10},620 ${x},592 Q${x + 10},620 ${x},646Z" fill="#FFF0A0"/>`).join('')}
    <path d="M0,1500 L1080,1500 L1080,1920 L0,1920Z" fill="#0E1018"/>${[...Array(6)].map((_, i) => `<path d="M${i * 200},1500 L${i * 200 - 120},1920" stroke="#1A1E2C" stroke-width="4"/>`).join('')}
    ${fire > 0 ? `<rect width="${W}" height="${H}" fill="#FF6A1A" opacity="${f(.14 * fire)}"/>${glow(540, 900, 700 * fire, 'gFire', .35 * fire)}` : ''}
    ${particles(t, seed + 4, 18, fire > 0 ? '#FFB040' : '#8A98C0', [0, 300, W, 1500], fire > 0 ? -40 : 8, 2.4)}`;
}
function himalaya(t, seed = 1) {
  return `${once('hm' + seed, () => `<linearGradient id="hmg${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A2A58"/><stop offset=".5" stop-color="#4A6AA8"/><stop offset="1" stop-color="#D8E4F4"/></linearGradient><rect width="${W}" height="${H}" fill="url(#hmg${seed})"/>
    <path d="M0,1200 L200,820 L360,1000 L560,700 L780,980 L960,780 L1080,920 L1080,1920 L0,1920Z" fill="#E8F0FA"/><path d="M200,820 L250,900 L300,880 L360,1000Z M560,700 L620,800 L680,770 L780,980Z" fill="#B8C8E0"/>
    <path d="M0,1460 Q540,1360 1080,1460 L1080,1920 L0,1920Z" fill="#F4F8FF"/>`)}${particles(t, seed + 5, 30, '#FFFFFF', [0, 0, W, H], 30, 3)}`;
}
function templeSaturday(t, seed = 1) {
  return `${once('ts' + seed, () => `<linearGradient id="tsg${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A0E06"/><stop offset=".5" stop-color="#7A2A0E"/><stop offset="1" stop-color="#3A1206"/></linearGradient><rect width="${W}" height="${H}" fill="url(#tsg${seed})"/>
    ${[...Array(9)].map((_, i) => { const y = 1920 - i * 46, w = 1000 - i * 46; return `<rect x="${540 - w / 2}" y="${y - 46}" width="${w}" height="46" fill="${i % 2 ? '#C8862A' : '#E8A83A'}" stroke="#5a3606" stroke-width="2"/>`; }).join('')}`)}
    ${diyaRow(120, 960, 1500, 7, t, 1.3)}${petals(t, seed + 3, 12)}`;
}
