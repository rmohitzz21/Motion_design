// जाम्बवान जी — timed to engine/vo.mp3 (Viraj, 110.29s). Never cut/re-time the MP3.
// Phrase map: output/vo_transcript.txt | Script: output/Jambavan_ElevenLabs_Script.md
const cam = (c, z = 1, cx = 540, cy = 960, dx = 0, dy = 0) => `<g transform="translate(${f(cx + dx)},${f(cy + dy)}) scale(${f(z * 10000) / 10000}) translate(${-cx},${-cy})">${c}</g>`;
const mv = (t, a, b) => ease(seg(t, a, b));
const shake = (t, amt) => [Math.sin(t * 53) * amt, Math.cos(t * 47) * amt];
function bolt(x1, y1, x2, y2, seed, w = 6, op = 1) {
  if (op <= 0) return '';
  const r = rng(seed); let d = `M${x1},${y1}`; const n = 9;
  for (let i = 1; i <= n; i++) { const k = i / n; d += ` L${f(lerp(x1, x2, k) + (i < n ? (r() - .5) * 90 : 0))},${f(lerp(y1, y2, k))}`; }
  return `<g opacity="${f(op)}"><path d="${d}" stroke="#9CC6FF" stroke-width="${w * 3}" fill="none" opacity=".35" filter="url(#blur6)"/><path d="${d}" stroke="#FFFFFF" stroke-width="${w}" fill="none" stroke-linejoin="round"/></g>`;
}
const flashAt = (t, times, dur = .25) => { let m = 0; for (const a of times) if (t >= a && t < a + dur) m = Math.max(m, 1 - (t - a) / dur); return m; };
function rain(t, seed, n = 80, op = .35) { const r = rng(seed); let s = ''; for (let i = 0; i < n; i++) { const x = r() * W, sp = 1400 + r() * 600, y = ((r() * H + t * sp) % (H + 200)) - 100; s += `<line x1="${f(x)}" y1="${f(y)}" x2="${f(x - 12)}" y2="${f(y + 46)}" stroke="#C8D4F0" stroke-width="2" opacity="${op}"/>`; } return s; }

// ---------- backgrounds ----------
function stormCoast(t, seed = 1) {
  return `${once('sc' + seed, () => `<linearGradient id="scg${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0A0A1E"/><stop offset=".45" stop-color="#1E2448"/><stop offset=".72" stop-color="#2A3858"/><stop offset="1" stop-color="#1A2438"/></linearGradient><rect width="${W}" height="${H}" fill="url(#scg${seed})"/>`)}
    ${cloudBank(280, '#14142E', .9, seed)}${cloudBank(520, '#1E1C3E', .85, seed + 1)}${cloudBank(780, '#2A2650', .7, seed + 2)}
    ${once('scr' + seed, () => `<path d="M0,1280 L160,1180 L340,1260 L540,1140 L760,1240 L980,1160 L1080,1220 L1080,1920 L0,1920Z" fill="#14122A"/><path d="M0,1480 Q540,1400 1080,1480 L1080,1920 L0,1920Z" fill="#1A3048"/><path d="M0,1580 Q270,1500 540,1560 Q810,1620 1080,1540 L1080,1920 L0,1920Z" fill="#243E5A"/>`)}
    ${[...Array(6)].map((_, i) => { const x = ((i * 220 + t * 40) % 1300) - 100, y = 1520 + Math.sin(t * 2 + i) * 18; return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="90" ry="22" fill="#E8F0FF" opacity=".18"/>`; }).join('')}
    ${twinkle(t, seed + 3, 40, [0, 0, W, 900])}`;
}
function cosmos(t, seed = 21) {
  return `${once('cos' + seed, () => `<linearGradient id="cos${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0A0620"/><stop offset=".4" stop-color="#2A1A6A"/><stop offset=".75" stop-color="#6A3A8A"/><stop offset="1" stop-color="#C88868"/></linearGradient><rect width="${W}" height="${H}" fill="url(#cos${seed})"/>`)}
    ${glow(540, 700, 900, 'gGold', .45)}${[...Array(10)].map((_, i) => { const a = -90 + (i - 4.5) * 14 + Math.sin(t * .25) * 2; return `<path d="M540,700 L${f(540 + 2200 * Math.cos((a - 2) * Math.PI / 180))},${f(700 + 2200 * Math.sin((a - 2) * Math.PI / 180))} L${f(540 + 2200 * Math.cos((a + 2) * Math.PI / 180))},${f(700 + 2200 * Math.sin((a + 2) * Math.PI / 180))}Z" fill="#FFF6D0" opacity=".05"/>`; }).join('')}
    ${twinkle(t, seed, 70, [0, 0, W, 1400])}${cloudBank(1500, '#FFF2E8', .8, seed)}${cloudBank(1640, '#F8DCD0', .85, seed + 1)}`;
}
function mountainPeak(t, seed = 11) {
  return `${once('mp' + seed, () => `<linearGradient id="mpg${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A1428"/><stop offset=".55" stop-color="#3A2A48"/><stop offset="1" stop-color="#6A4A3A"/></linearGradient><rect width="${W}" height="${H}" fill="url(#mpg${seed})"/>`)}
    ${cloudBank(400, '#2A2438', .85, seed)}${once('mpr' + seed, () => `<path d="M0,1920 L0,1100 L220,860 L400,1040 L560,720 L760,980 L980,800 L1080,980 L1080,1920Z" fill="#2A2438"/><path d="M0,1920 L180,1200 L400,1400 L560,1000 L800,1300 L1080,1100 L1080,1920Z" fill="#3A3248" stroke="#120C1A" stroke-width="3"/><path d="M200,1920 L360,1480 Q540,1380 720,1480 L880,1920Z" fill="#4A4060"/>`)}
    ${twinkle(t, seed + 2, 30, [0, 0, W, 800])}`;
}
function manthanSea(t) {
  const spin = t * 40;
  return `${stormCoast(t, 31)}
    <ellipse cx="540" cy="1500" rx="420" ry="90" fill="#0A1828" opacity=".7"/>
    <g transform="translate(540,1480)">${[...Array(8)].map((_, i) => { const a = spin + i * 45; return `<ellipse cx="${f(Math.cos(a * Math.PI / 180) * 280)}" cy="${f(Math.sin(a * Math.PI / 180) * 40)}" rx="70" ry="16" fill="#4A6A8A" opacity=".35"/>`; }).join('')}
      <ellipse cx="0" cy="-40" rx="80" ry="220" fill="#5A4A3E" stroke="#2A1A10" stroke-width="4" transform="rotate(${f(spin * .2)})"/><ellipse cx="0" cy="-200" rx="110" ry="40" fill="#7A6A5A" stroke="#2A1A10" stroke-width="3"/>
    </g>
    ${glow(540, 1280, 300, 'gGold', .35 + .15 * Math.sin(t * 3))}`;
}
function oceanShore(t, seed = 41) {
  return `${stormCoast(t, seed)}${once('osh' + seed, () => `<path d="M0,1400 L200,1320 L420,1380 L640,1280 L860,1360 L1080,1300 L1080,1920 L0,1920Z" fill="#1A2438"/><path d="M0,1580 Q540,1500 1080,1580 L1080,1920 L0,1920Z" fill="#243E5A"/><path d="M0,1700 Q540,1640 1080,1700 L1080,1920 L0,1920Z" fill="#C8B090"/>`)}
    ${[...Array(5)].map((_, i) => `<ellipse cx="${f(120 + i * 220 + Math.sin(t * 1.5 + i) * 20)}" cy="${f(1560 + Math.sin(t * 2 + i) * 12)}" rx="100" ry="18" fill="#E8F4FF" opacity=".2"/>`).join('')}`;
}
function shrineEnd(t) {
  return `${once('she', () => `<linearGradient id="sheg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A0A06"/><stop offset=".55" stop-color="#5A2410"/><stop offset="1" stop-color="#2A0A04"/></linearGradient><rect width="${W}" height="${H}" fill="url(#sheg)"/>`)}
    ${[...Array(8)].map((_, i) => { const y = 1920 - i * 48, w = 980 - i * 48; return `<rect x="${540 - w / 2}" y="${y - 48}" width="${w}" height="48" fill="${i % 2 ? '#C8962A' : '#E8B23A'}" stroke="#5a3606" stroke-width="2"/>`; }).join('')}
    ${[[140, 1320], [940, 1320], [240, 1480], [840, 1480]].map(([x, y], i) => `${glow(x, y - 30, 110 + Math.sin(t * 7 + i) * 8, 'gFire', .95)}<path d="M${x - 22},${y} Q${x},${y + 20} ${x + 22},${y}Z" fill="url(#gold)"/><path d="M${x},${y - 4} Q${x - 9},${y - 24} ${x},${y - 48} Q${x + 9},${y - 24} ${x},${y - 4}Z" fill="#FFE07a"/>`).join('')}
    ${petals(t, 50, 16)}`;
}

// ---------- shots timed to vo.mp3 phrase breaks ----------
const VO_END = 110.29;
const SH = [0, 4.4, 8.12, 12.88, 17.08, 23.92, 27.76, 32.52, 34.6, 40.8, 49.84, 57.84, 66.84, 74.84, 80.84, 85.84, 91.84, 99.84, 107.84, VO_END];
const SHOTS = [
  // 0 0–4.4 Hook — जिस योद्धा ने…
  t => cam(`${stormCoast(t, 1)}${rain(t, 2, 40, .2)}${glow(540, 1100, 500, 'gGold', .4)}${place(540, 1780, .88, HANUMAN(t))}${bolt(200, 0, 360, 700, 3, 5, flashAt(t, [1.6]))}`, 1 + .03 * mv(t, 0.2, 4.2), 540, 1000),
  // 1 4.4–8.12 Question
  t => `${stormCoast(t, 2)}<rect width="${W}" height="${H}" fill="#000" opacity=".35"/>${place(540, 1900, 1.05, HANUMAN(t, { pose: 'relaxed' }))}`,
  // 2 8.12–12.88 Title जाम्बवान / ऋक्षराज
  t => cam(`${mountainPeak(t, 5)}${glow(540, 1000, 600, 'gGold', .55)}${place(540, 1760, .78, JAMBAVAN(t))}${particles(t, 6, 20, '#FFE6B0', [0, 400, W, 1500], 12, 2.5)}`, 1 + .04 * mv(t, 8.2, 12.7), 540, 1100),
  // 3 12.88–17.08 असली बल — mysterious hold
  t => cam(`${mountainPeak(t, 6)}${glow(540, 1050, 500, 'gGold', .45)}${place(540, 1760, .82, JAMBAVAN(t, { pose: 'relaxed' }))}`, lerp(1.02, 1, mv(t, 13, 16.8)), 540, 1100),
  // 4 17.08–23.92 ब्रह्मा birth + young appears
  t => { const rise = easeOut(seg(t, 17.2, 20.5)), k = mv(t, 20.5, 23.5); return `${cosmos(t, 7)}<rect x="${f(540 - 140 * rise)}" y="0" width="${f(280 * rise)}" height="1600" fill="#FFF8E0" opacity="${f(.28 * rise)}"/>${glow(540, 1050, 480, 'gWhite', rise * .65)}${place(300, 1680, .55, BRAHMA(t))}${glow(760, 1200, 320 * k, 'gGold', k)}${place(760, 1760, .58, JAMBAVAN(t, { old: false }), .35 + .65 * k)}${petals(t, 8, 12)}`; },
  // 5 23.92–27.76 बाल्यकाल चंचल
  t => `${mountainPeak(t, 12)}${place(540, 1720, .7, JAMBAVAN(t, { old: false, pose: 'relaxed', look: 2 }))}${particles(t, 13, 16, '#FFF2C8', [100, 600, 980, 1600], 14, 2)}`,
  // 6 27.76–32.52 शाप setup
  t => { const fl = flashAt(t, [30.8], .3); return `${mountainPeak(t, 14)}${place(540, 1720, .7, JAMBAVAN(t, { old: false }))}${bolt(540, 200, 540, 1100, 15, 7, fl)}${glow(540, 900, 400 * fl, 'gWhite', fl)}`; },
  // 7 32.52–34.6 “तुम वृद्ध हो जाओगे”
  t => { const fl = flashAt(t, [32.7, 33.6], .4); return `${mountainPeak(t, 15)}${place(540, 1720, .72, JAMBAVAN(t, { old: false }))}${bolt(200, 0, 500, 1000, 16, 8, fl)}${bolt(900, 0, 580, 1000, 17, 6, fl)}<rect width="${W}" height="${H}" fill="#E8E8FF" opacity="${f(fl * .4)}"/>`; },
  // 8 34.6–40.8 transform + शक्ति नहीं घटी
  t => { const k = seg(t, 34.7, 38.5); return cam(`${stormCoast(t, 17)}${glow(540, 1100, 550, 'gGold', .4 + .3 * k)}${place(540, 1740, .74, JAMBAVAN(t, { old: false }), 1 - k)}${place(540, 1740, .78, JAMBAVAN(t), k)}${rain(t, 18, 25, .12)}`, 1 + .03 * mv(t, 37, 40.5), 540, 1050); },
  // 9 40.8–49.84 समुद्र मंथन — देव/दानव
  t => { let row = ''; [[160, 1680], [300, 1700], [440, 1680]].forEach(([x, y], i) => row += place(x, y, .32, DEVA(t + i, { pose: 'namaste' })));
    [[680, 1700], [820, 1680], [960, 1700]].forEach(([x, y], i) => row += place(x, y, .32, ASURA(t + i)));
    return cam(`${manthanSea(t)}${row}`, 1, 540, 1200); },
  // 10 49.84–57.84 अकेले घुमा + गति
  t => { const [sx, sy] = shake(t, 6 * seg(t, 50.5, 56)); return cam(`${manthanSea(t)}${place(540, 1780, .72, JAMBAVAN(t, { old: false, pose: 'abhaya' }))}${glow(540, 1200, 400, 'gGold', .5 + .2 * Math.sin(t * 4))}`, 1, 540, 1100, sx, sy); },
  // 11 57.84–66.84 वामन + परिक्रमा
  t => { const p = mv(t, 62, 66.5); return cam(`${cosmos(t, 22)}${glow(540, 1100, 500, 'gGold', .55)}${place(lerp(540, 360, p), 1760, .52, VAMAN(t))}${place(lerp(900, 720, p), 1780, .58, JAMBAVAN(t, { old: false }), seg(t, 61.5, 63))}${particles(t, 23, 22, '#FFE8A0', [0, 400, W, 1600], 10, 2.5)}`, 1 + .03 * mv(t, 58, 66), 540, 1150); },
  // 12 66.84–74.84 सोचो / दौड़ रहे थे
  t => { const p = mv(t, 67, 74.5); return cam(`${cosmos(t, 24)}<g transform="translate(${f(lerp(50, -70, p))},0)">${place(340, 1760, .48, VAMAN(t))}${place(700, 1780, .64, JAMBAVAN(t, { old: false }))}</g>${glow(540, 1000, 600, 'gWhite', .35)}`, 1, 540, 1200); },
  // 13 74.84–80.84 रामायण क्षण — वानर सेना
  t => { let v = ''; [[140, 1820], [300, 1860], [480, 1820], [660, 1860], [840, 1820], [980, 1850]].forEach(([x, y], i) => v += place(x, y, .28, VANARA(t + i, { seed: i + 1, pose: i % 2 ? 'namaste' : 'abhaya' })));
    return cam(`${oceanShore(t, 41)}${v}${rain(t, 42, 50, .25)}`, 1, 540, 1300); },
  // 14 80.84–85.84 कोई हिम्मत नहीं
  t => { let v = ''; [[200, 1840], [400, 1880], [700, 1880], [900, 1840]].forEach(([x, y], i) => v += place(x, y, .3, VANARA(t + i, { seed: i + 8, pose: 'namaste' })));
    return `${oceanShore(t, 43)}<rect width="${W}" height="${H}" fill="#000" opacity=".22"/>${v}${place(540, 1760, .55, HANUMAN(t, { pose: 'relaxed', look: 2 }))}`; },
  // 15 85.84–91.84 शक्ति याद दिलाई
  t => cam(`${oceanShore(t, 45)}${glow(400, 1200, 300, 'gGold', .4)}${place(320, 1780, .58, JAMBAVAN(t, { look: 4 }))}${place(760, 1800, .62, HANUMAN(t, { look: -3, gada: false }))}${rain(t, 46, 25, .15)}`, 1 + .03 * mv(t, 86, 91.5), 540, 1250),
  // 16 91.84–99.84 असली रूप देखा
  t => { const k = mv(t, 92, 97); const [sx, sy] = shake(t, 3 * seg(t, 94, 98)); return cam(`${stormCoast(t, 49)}${place(220, 1800, .42, JAMBAVAN(t, { look: 3 }), .55)}${glow(580, 1050, 220 + 480 * k, 'gGold', .4 + .5 * k)}${place(580, 1760, .78 + .14 * k, HANUMAN(t))}${bolt(160, 0, 420, 800, 50, 6, flashAt(t, [94.5, 97]))}${rain(t, 51, 50, .28)}${particles(t, 48, Math.max(1, 28 * k), '#FFF2C8', [200, 600, 980, 1600], 18, 3)}`, 1 + .04 * mv(t, 92, 99.5), 540, 1000, sx, sy); },
  // 17 99.84–107.84 moral
  t => cam(`${mountainPeak(t, 52)}${glow(540, 1050, 550, 'gGold', .55)}${place(540, 1740, .8, JAMBAVAN(t, { pose: 'relaxed' }))}${petals(t, 53, 18)}`, lerp(1.03, 1, mv(t, 100, 107.5)), 540, 1100),
  // 18 107.84–110.29 जय / brand
  t => `${shrineEnd(t)}${glow(540, 1100, 480, 'gGold', .55)}${place(300, 1760, .52, JAMBAVAN(t, { look: 3 }))}${place(780, 1760, .56, HANUMAN(t, { look: -3 }))}${petals(t, 55, 16)}`,
];

const TITLES = [
  [0.4, 3.9, 'किसने जगाई', 'हनुमान की <b>असली शक्ति</b>?', 1.5],
  [8.3, 12.5, 'जाम्बवान जी'],
  [17.3, 23.5, 'ब्रह्मा जी का अंश'],
  [28.2, 34.3, 'पर्वत का शाप', '“तुम <b>वृद्ध</b> हो जाओगे”', 32.5],
  [37.6, 40.5, 'आयु बढ़ी… शक्ति नहीं'],
  [43.3, 49.5, 'समुद्र मंथन'],
  [50.2, 56.5, 'मंदर पर्वत', '<b>अकेले</b> चक्र की तरह', 51.0],
  [58.2, 66.0, 'वामन के साथ', 'ब्रह्मांड की <b>परिक्रमा</b>', 59.5],
  [75.2, 80.5, 'सागर के किनारे'],
  [81.2, 85.5, 'लंका की छलांग', 'किसी में नहीं थी <b>हिम्मत</b>', 82.0],
  [86.2, 91.5, 'शक्ति की स्मृति'],
  [92.2, 99.3, 'असली रूप'],
  [103.0, 107.5, 'सच्ची शक्ति', 'धर्म और <b>स्मृति</b> में', 104.0],
  [108.0, 110.1, 'सनातन धरोहर', 'जय <b>जाम्बवान</b> · जय <b>हनुमान</b>', 108.4],
];
function overlay(t) {
  let h = '';
  for (const [a, b, txt, second, a2] of TITLES) if (t >= a && t < b + 8 / FPS) {
    const rev = clamp((t - a) / (12 / FPS)), fade = 1 - clamp((t - b) / (8 / FPS));
    h += `<div class="tband" style="opacity:${fade}"></div><div class="title${txt.length > 14 ? ' small' : ''}" style="opacity:${fade};clip-path:inset(0 ${f((1 - rev) * 100)}% 0 0)">${txt}</div>`;
    if (second && t >= a2) { const p = clamp((t - a2) / (12 / FPS)); h += `<div class="cap" style="opacity:${f(fade)};clip-path:inset(0 ${f((1 - p) * 100)}% 0 0)">${second}</div>`; }
  }
  return h;
}
function frameSVG(t) {
  T = t; UID = 0; const XF = 7 / FPS; let out = '';
  for (let i = 0; i < SHOTS.length; i++) {
    const a = SH[i], b = SH[i + 1];
    if (t >= a - XF / 2 && t < b + XF / 2) { let op = 1; if (i > 0 && t < a + XF / 2) op = clamp((t - (a - XF / 2)) / XF); out += `<g opacity="${f(op * 1000) / 1000}">${SHOTS[i](t)}</g>`; }
  }
  const fadeIn = 1 - seg(t, 0, .5), fadeOut = seg(t, VO_END - 1.2, VO_END);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs()}${kdefs()}${mdefs()}${skinDefs()}${jdefs()}${out}<rect width="${W}" height="${H}" fill="url(#vign)"/><rect width="${W}" height="${H}" fill="#000" opacity="${f(Math.max(fadeIn, fadeOut) * 100) / 100}"/></svg>`;
}
window.renderAt = t => { document.getElementById('stage').innerHTML = frameSVG(t); document.getElementById('ov').innerHTML = overlay(t); };
