// शिवलिंग कथा — synced to reference audio vo.m4a (140.125s). Visuals 100% ours.
// Narration map: output/shivling_vo_transcript.txt
const cam = (c, z = 1, cx = 540, cy = 960, dx = 0, dy = 0) => `<g transform="translate(${f(cx + dx)},${f(cy + dy)}) scale(${f(z * 10000) / 10000}) translate(${-cx},${-cy})">${c}</g>`;
const mv = (t, a, b) => ease(seg(t, a, b));

function cosmos(t, seed = 1) {
  return `${once('cx' + seed, () => `<linearGradient id="cxg${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060218"/><stop offset=".4" stop-color="#1A0E42"/><stop offset=".75" stop-color="#2A1858"/><stop offset="1" stop-color="#0C081C"/></linearGradient><rect width="${W}" height="${H}" fill="url(#cxg${seed})"/>`)}
    ${twinkle(t, seed, 100, [0, 0, W, H])}${[...Array(4)].map((_, i) => `<ellipse cx="${160 + i * 240}" cy="${380 + (i % 3) * 260}" rx="180" ry="80" fill="${i % 2 ? '#4A2A8A' : '#2A3A7A'}" opacity=".14"/>`).join('')}`;
}
function shrineWarm(t) {
  return `${once('sw', () => `<linearGradient id="swg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A0A08"/><stop offset=".45" stop-color="#5A2412"/><stop offset="1" stop-color="#2A1008"/></linearGradient><rect width="${W}" height="${H}" fill="url(#swg)"/>`)}
    ${[...Array(9)].map((_, i) => { const y = 1920 - i * 48, w = 1000 - i * 48; return `<rect x="${540 - w / 2}" y="${y - 48}" width="${w}" height="48" fill="${i % 2 ? '#C8962A' : '#E8B23A'}" stroke="#5a3606" stroke-width="2"/>`; }).join('')}
    ${[[140, 1280], [940, 1280], [260, 1460], [820, 1460]].map(([x, y], i) => `${glow(x, y - 28, 110 + Math.sin(t * 6 + i) * 8, 'gFire', .95)}<path d="M${x - 22},${y} Q${x},${y + 18} ${x + 22},${y}Z" fill="url(#gold)"/><path d="M${x},${y - 4} Q${x - 9},${y - 24} ${x},${y - 46} Q${x + 9},${y - 24} ${x},${y - 4}Z" fill="#FFE07a"/>`).join('')}
    ${petals(t, 7, 14)}`;
}
function himalayaNight(t) {
  return `${once('hn', () => `<linearGradient id="hng" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0A1024"/><stop offset=".55" stop-color="#2A3A5A"/><stop offset="1" stop-color="#8AA8C8"/></linearGradient><rect width="${W}" height="${H}" fill="url(#hng)"/>`)}
    ${twinkle(t, 3, 50, [0, 0, W, 900])}${once('hnr', () => `<path d="M0,1920 L0,1080 L220,780 L400,1000 L560,680 L760,960 L980,740 L1080,980 L1080,1920Z" fill="#C8D8E8"/><path d="M0,1920 L180,1180 L420,1380 L580,980 L820,1260 L1080,1080 L1080,1920Z" fill="#A0B8D0"/><path d="M0,1920 L0,1480 Q540,1360 1080,1480 L1080,1920Z" fill="#6A8498"/>`)}`;
}
function formlessGlow(t, power = 1) {
  const p = .55 + .2 * Math.sin(t * 1.5);
  return `${glow(540, 960, 520 * power, 'gWhite', p)}${glow(540, 960, 280 * power, 'gGold', p * .8)}<circle cx="540" cy="960" r="${f(90 + 20 * Math.sin(t * 2))}" fill="#FFF8E0" opacity="${f(.35 * power)}"/>
    ${particles(t, 11, 28, '#FFF6D8', [200, 500, 880, 1500], 16, 2.5)}`;
}

const VO_END = 140.125;
// Cuts on phrase boundaries from Whisper transcript of vo.m4a
const SH = [0, 3.4, 7.5, 11.4, 14.0, 18.4, 22.2, 28.4, 32.5, 36.5, 41.5, 45.5, 51.5, 59.5, 62.5, 67.5, 71.5, 76.5, 81.5, 86.5, 91.5, 100.5, 106.5, 112.5, 116.5, 121.5, 127.5, VO_END];
const SHOTS = [
  // 0 0–3.4 beautiful Mahadev murti present
  t => cam(`${shrineWarm(t)}${glow(540, 1000, 520, 'gGold', .55)}${place(540, 1720, .88, MAHADEV(t))}`, 1 + .03 * mv(t, 0.2, 3.2), 540, 1100),
  // 1 3.4–7.5 crores worship Shivling — why?
  t => cam(`${shrineWarm(t)}${place(540, 1480, 1.05, SHIVLING({ glow: .55, flowers: true }))}${[...Array(7)].map((_, i) => devotee(130 + i * 120, 1800 + (i % 2) * 25, .3, t, i + 2, { hands: 'namaste' })).join('')}`, 1, 540, 1350),
  // 2 7.5–11.4 not a body part
  t => `${cosmos(t, 4)}${place(540, 1500, 1.15, SHIVLING({ glow: .4, flowers: false, silver: .5 }))}`,
  // 3 11.4–14.0 symbol of infinite Shiva
  t => cam(`${cosmos(t, 5)}${glow(540, 1000, 600, 'gGold', .5)}${place(540, 1480, 1.2, SHIVLING({ cosmos: .85, glow: .6, flowers: false }))}`, 1 + .03 * mv(t, 11.5, 13.8), 540, 1150),
  // 4 14.0–18.4 which form does it show?
  t => `${cosmos(t, 6)}<g opacity=".4">${place(300, 1760, .55, MAHADEV(t))}</g>${place(760, 1500, .95, SHIVLING({ glow: .45, silver: .4 }))}`,
  // 5 18.4–22.2 answer in Shiv Purana
  t => { const k = mv(t, 19, 21.5); return `${cosmos(t, 7)}<rect x="120" y="480" width="840" height="980" rx="20" fill="#F2E2C2" stroke="#8A6A3A" stroke-width="7"/>
    <rect x="160" y="520" width="760" height="900" fill="#FFF8EC"/>${[...Array(7)].map((_, i) => `<line x1="200" y1="${600 + i * 80}" x2="880" y2="${600 + i * 80}" stroke="#E0D0B0" stroke-width="3"/>`).join('')}
    <text x="540" y="900" text-anchor="middle" font-family="Yatra One" font-size="${f(90 + 20 * k)}" fill="#C8902E" opacity="${f(.5 + .5 * k)}">शिव पुराण</text>`; },
  // 6 22.2–28.4 rishis ask
  t => { let r = ''; [[220, 1860], [540, 1700], [860, 1860]].forEach(([x, y], i) => r += place(x, y, i === 1 ? .58 : .4, RISHI(t + i, { pose: i === 1 ? 'abhaya' : 'namaste' })));
    return cam(`${himalayaNight(t)}${glow(540, 1200, 350, 'gGold', .35)}${r}`, 1, 540, 1400); },
  // 7 28.4–32.5 murti AND ling — why both?
  t => cam(`${shrineWarm(t)}${place(280, 1720, .62, MAHADEV(t))}${place(800, 1520, .85, SHIVLING({ glow: .5, flowers: true }))}`, 1, 540, 1250),
  // 8 32.5–36.5 repeat question beat — locked
  t => `${shrineWarm(t)}${place(280, 1720, .62, MAHADEV(t))}${place(800, 1520, .85, SHIVLING({ glow: .5, flowers: true }))}`,
  // 9 36.5–41.5 sakala AND nishkala
  t => { const k = mv(t, 37, 41); return `${cosmos(t, 8)}${place(260, 1760, .58, MAHADEV(t))}<g opacity="${f(.4 + .6 * k)}">${formlessGlow(t, k)}${place(820, 1500, .75, SHIVLING({ glow: k, silver: k, flowers: false }))}</g>`; },
  // 10 41.5–45.5 sakala = visible Shiva
  t => cam(`${himalayaNight(t)}${glow(540, 1000, 500, 'gGold', .5)}${place(540, 1740, .82, MAHADEV(t))}`, 1 + .03 * mv(t, 41.6, 45.3), 540, 1100),
  // 11 45.5–51.5 jata, moon, third eye, trishul — hero detail medium
  t => cam(`${cosmos(t, 9)}${glow(540, 900, 550, 'gGold', .55)}${place(540, 1880, 1.05, MAHADEV(t))}`, 1, 540, 900),
  // 12 51.5–59.5 nishkala — cannot bind to face/body
  t => { const k = mv(t, 52, 58); return `${cosmos(t, 10)}${formlessGlow(t, .7 + .3 * k)}<g opacity="${f(1 - k * .85)}">${place(540, 1760, .7, MAHADEV(t))}</g>`; },
  // 13 59.5–62.5 Shivling points to that
  t => cam(`${cosmos(t, 11)}${glow(540, 1000, 500, 'gSilver', .55)}${place(540, 1480, 1.2, SHIVLING({ silver: .9, glow: .7, cosmos: .4, flowers: false }))}`, 1 + .03 * mv(t, 59.6, 62.3), 540, 1150),
  // 14 62.5–67.5 ling = चिह्न / संकेत (caption via TITLES only)
  t => cam(`${cosmos(t, 12)}${glow(540, 1000, 450, 'gGold', .45)}${place(540, 1480, 1.15, SHIVLING({ glow: .55, silver: .5, flowers: false }))}`, 1 + .03 * mv(t, 62.7, 67.2), 540, 1150),
  // 15 67.5–71.5 not a body part
  t => `${cosmos(t, 13)}${place(540, 1480, 1.15, SHIVLING({ glow: .5, flowers: false, silver: .5 }))}`,
  // 16 71.5–76.5 infinite Shiva beyond limited form
  t => cam(`${cosmos(t, 14)}${glow(540, 1000, 650, 'gGold', .55)}${place(540, 1460, 1.25, SHIVLING({ cosmos: 1, glow: .7, flowers: false }))}${particles(t, 15, 24, '#FFE8A0', [100, 400, 980, 1600], 12, 2.5)}`, 1 + .04 * mv(t, 71.6, 76.2), 540, 1100),
  // 17 76.5–81.5 no eyes yet sees all
  t => `${cosmos(t, 16)}${place(540, 1480, 1.15, SHIVLING({ glow: .6, silver: .8, flowers: false }))}${glow(540, 900, 400, 'gWhite', .4 + .2 * Math.sin(t * 2))}`,
  // 18 81.5–86.5 no ears / no mouth — knowledge in mind
  t => cam(`${cosmos(t, 17)}${place(540, 1500, 1.1, SHIVLING({ glow: .55, silver: .7, flowers: false }))}${sparkle(400, 900, .8, .7, '#FFF')}${sparkle(700, 1100, .7, .6, '#FFE8A0')}${sparkle(540, 700, .9, .8, '#FFF')}`, 1, 540, 1200),
  // 19 86.5–91.5 saints explain
  t => cam(`${himalayaNight(t)}${glow(540, 1100, 400, 'gGold', .4)}${place(540, 1760, .72, RISHI(t, { pose: 'abhaya' }))}`, 1 + .03 * mv(t, 86.7, 91.2), 540, 1200),
  // 20 91.5–100.5 rise above senses / three gunas
  t => { const up = mv(t, 92, 99.5); const cols = ['#E02020', '#F5C542', '#2A6AD0'];
    return cam(`${cosmos(t, 18)}${place(540, lerp(1780, 1500, up), .65, RISHI(t))}${cols.map((c, i) => { const y = lerp(1500, 900, up) - i * 80; return `<circle cx="540" cy="${f(y)}" r="${f(22 + 6 * Math.sin(t * 3 + i))}" fill="${c}" opacity="${f(.5 + .4 * up)}" stroke="#FFF6D8" stroke-width="3"/>`; }).join('')}${glow(540, lerp(1200, 700, up), 200 * up, 'gWhite', up * .7)}`, 1, 540, lerp(1300, 1000, up)); },
  // 21 100.5–106.5 consciousness beyond form
  t => cam(`${cosmos(t, 19)}${formlessGlow(t, 1)}${place(540, 1650, .5, RISHI(t), .45)}`, 1 + .03 * mv(t, 100.7, 106), 540, 1100),
  // 22 106.5–112.5 murti and ling not opposed
  t => cam(`${shrineWarm(t)}${place(300, 1740, .6, MAHADEV(t))}${place(780, 1520, .9, SHIVLING({ glow: .55, flowers: true }))}`, 1, 540, 1250),
  // 23 112.5–116.5 murti shows how Shiva appears
  t => cam(`${himalayaNight(t)}${glow(540, 1000, 500, 'gGold', .5)}${place(540, 1740, .8, MAHADEV(t))}`, 1 + .03 * mv(t, 112.7, 116.2), 540, 1100),
  // 24 116.5–121.5 ling reminds — more than eyes see
  t => cam(`${cosmos(t, 20)}${glow(540, 1000, 550, 'gSilver', .55)}${place(540, 1480, 1.2, SHIVLING({ cosmos: .7, glow: .65, silver: .8, flowers: false }))}`, 1 + .03 * mv(t, 116.7, 121), 540, 1150),
  // 25 121.5–127.5 share + Har Har Mahadev
  t => `${shrineWarm(t)}${place(320, 1740, .55, MAHADEV(t, { look: 2 }))}${place(780, 1520, .85, SHIVLING({ glow: .5, flowers: true }))}${petals(t, 21, 16)}`,
  // 26 127.5–end brand hold
  t => cam(`${cosmos(t, 22)}${glow(540, 1000, 600, 'gGold', .6)}${place(540, 1700, .78, MAHADEV(t))}${petals(t, 23, 20)}`, lerp(1.02, 1, mv(t, 128, 139)), 540, 1100),
];

// Captions = key phrases from the narration (exact sense of words heard)
const TITLES = [
  [3.8, 7.2, 'शिवलिंग की पूजा', 'करोड़ों लोग — <b>क्यों</b>?', 4.8],
  [8.2, 13.5, 'अनंत शिव का प्रतीक'],
  [18.8, 21.5, 'शिव पुराण'],
  [28.8, 35.8, 'मूर्ति और लिंग', 'दोनों रूपों में <b>क्यों</b>?', 30.5],
  [37.0, 44.8, 'सकल · निषकल'],
  [46.0, 51.0, 'साकार स्वरूप'],
  [52.5, 61.8, 'निराकार शिव'],
  [63.0, 70.5, 'लिंग = चिह्न', '<b>संकेत</b>', 65.5],
  [72.0, 76.0, 'सीमित रूप से परे'],
  [77.0, 85.5, 'आँखें नहीं…', 'फिर भी <b>सब देखते</b> हैं', 78.5],
  [107.0, 115.0, 'विरोधी नहीं', 'मूर्ति और <b>शिवलिंग</b>', 109.0],
  [122.0, 127.2, 'हर हर महादेव'],
  [128.5, 139.5, 'सनातन धरोहर'],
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
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs()}${kdefs()}${mdefs()}${skinDefs()}${typeof jdefs === 'function' ? jdefs() : ''}${out}<rect width="${W}" height="${H}" fill="url(#vign)"/><rect width="${W}" height="${H}" fill="#000" opacity="${f(Math.max(fadeIn, fadeOut) * 100) / 100}"/></svg>`;
}
window.renderAt = t => { document.getElementById('stage').innerHTML = frameSVG(t); document.getElementById('ov').innerHTML = overlay(t); };
