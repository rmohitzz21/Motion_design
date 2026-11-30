// नवकलेवर का रहस्य — भाग 1. Master audio: jag/part1.mp3 (Viraj, 136.05s, unchanged). Visuals 100% ours.
// Phrase map: output/jag_part1_transcript.txt · Style: Divine Glow vector + Pattachitra flashback (v6)
const cam = (c, z = 1, cx = 540, cy = 960, dx = 0, dy = 0) => `<g transform="translate(${f(cx + dx)},${f(cy + dy)}) scale(${f(z * 10000) / 10000}) translate(${-cx},${-cy})">${c}</g>`;
const mv = (t, a, b) => ease(seg(t, a, b));
const halo = (x, y, r, t, col = '#FFD24A') => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${col}" stroke-width="10" opacity="${f(.55 + .15 * Math.sin(t * 2))}"/><circle cx="${x}" cy="${y}" r="${r + 26}" fill="none" stroke="${col}" stroke-width="3" opacity=".35"/>`;
function rays(t, cx, cy, n = 14, op = .07, col = '#FFF6D0') {
  let s = ''; for (let i = 0; i < n; i++) { const a = (i / n) * 360 + t * 3, a1 = (a - 2.4) * Math.PI / 180, a2 = (a + 2.4) * Math.PI / 180;
    s += `<path d="M${cx},${cy} L${f(cx + 2400 * Math.cos(a1))},${f(cy + 2400 * Math.sin(a1))} L${f(cx + 2400 * Math.cos(a2))},${f(cy + 2400 * Math.sin(a2))}Z" fill="${col}" opacity="${op}"/>`; }
  return s;
}
function goldNight(t, seed = 1) {
  return `${once('gn' + seed, () => `<linearGradient id="gng${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05040E"/><stop offset=".5" stop-color="#1A1030"/><stop offset="1" stop-color="#0A0614"/></linearGradient>`)}<rect width="${W}" height="${H}" fill="url(#gng${seed})"/>${twinkle(t, seed, 60, [0, 0, W, H])}`;
}
function ashadhaCards(t, k) {
  const card = (x, i) => { const p = clamp(k * 2 - i); return `<g transform="translate(${x},1060) scale(${f(.8 + .2 * p)})" opacity="${f(p)}">${glow(0, 0, 260, 'gGold', .5)}<rect x="-170" y="-230" width="340" height="460" rx="26" fill="#140C24" stroke="#F6C850" stroke-width="8"/>
    <circle cx="0" cy="-70" r="90" fill="#F6F2E6"/><circle cx="34" cy="-92" r="80" fill="#140C24"/><text x="0" y="140" text-anchor="middle" font-family="Yatra One" font-size="84" fill="#F6C850">आषाढ़</text></g>`; };
  return card(330, 0) + card(750, 1);
}
function walkers(t, x0, x1, a, b, n = 3, y = 1820, s = .5) {
  const p = mv(t, a, b); let s2 = '';
  for (let i = 0; i < n; i++) s2 += place(lerp(x0, x1, p) - i * 190, y + (i % 2) * 12, s, DAITAPATI(t + i, { pose: i === 0 ? 'relaxed' : 'namaste', prop: i === 0 ? holdMala : null, seed: 2 + i, look: 3 }));
  return s2;
}
const nilaGlow = (t, x, y, r = 160) => `${glow(x, y, r * 2, 'gSilver', .6)}<circle cx="${x}" cy="${y}" r="${f(r * .5 + 8 * Math.sin(t * 2))}" fill="#9CC6FF" opacity=".55"/>`;

const VO_END = 136.05;
const SH = [0, 4.4, 10.7, 14.3, 17.3, 25.4, 34.4, 39.1, 42.2, 47.5, 51.7, 59.7, 64.7, 73.7, 82.8, 92.3, 103.3, 109.5, 114.4, 122.0, 128.8, VO_END];
const SHOTS = [
  // B1 0–4.4 hook: the answer image — the four on the Ratna Simhasana, glowing
  t => cam(`${sanctum(t)}${rays(t, 540, 1050, 16, .05)}${place(540, 1560, .88, TRINITY(t))}`, 1 + .03 * mv(t, 0, 4.3), 540, 1200),
  // B2 4.4–10.7 the final farewell; sevaks shave heads and mourn 10 days
  t => cam(`${puriNight(t, 'night', 2)}<rect width="${W}" height="${H}" fill="#000" opacity=".45"/>${[200, 540, 880].map((x, i) => place(x, 1860 + (i === 1 ? 20 : 0), i === 1 ? .72 : .6, DAITAPATI(t + i, { shaved: true, pose: 'namaste', smile: -1, seed: 3 + i }))).join('')}${diyaRow(120, 960, 1880, 5, t, 1.2)}`, 1, 540, 1300),
  // B3 10.7–14.3 why? — Shri Jagannath Dham, Puri
  t => cam(`${forestDawn(t, 3, 'dusk')}${puriTemple(540, 1830, .85, 'day', t)}${particles(t, 4, 18, '#FFE69A', [0, 400, W, 1400], 8, 2.5)}`, lerp(1.04, 1, mv(t, 10.8, 14.2)), 540, 1100),
  // B4 14.3–17.3 the mystery's name: Nabakalevar (temple at night, title beat)
  t => cam(`${puriNight(t, 'night', 4)}${rays(t, 540, 400, 12, .05)}`, 1 + .03 * mv(t, 14.4, 17.2), 540, 1100),
  // B5 17.3–25.4 the four forms — not stone, sacred neem wood
  t => { const k = mv(t, 23.3, 24.5); return cam(`${sanctum(t)}${place(540, 1560, .9, TRINITY(t))}${k > 0 ? `<g opacity="${f(k * .9)}">${particles(t, 6, 24, '#C8A060', [120, 700, 960, 1500], 6, 3)}</g>` : ''}`, 1.05, 540, 1250); },
  // B6 25.4–34.4 wood is not forever — when Ashadha comes twice, a new body
  t => `${goldNight(t, 7)}${ashadhaCards(t, mv(t, 27.6, 30.6))}${glow(540, 1600, 300, 'gGold', .4 * mv(t, 30.8, 33))}`,
  // B7 34.4–39.1 every 8 · 12 · 19 years (number chips in overlay)
  t => cam(`${goldNight(t, 8)}${glow(540, 1150, 520, 'gGold', .4)}${place(540, 1700, .7, DEITY('jagannath'))}`, 1 + .03 * mv(t, 34.5, 39), 540, 1250),
  // B8 39.1–42.2 not from just any tree
  t => `${forestDawn(t, 9, 'dusk')}<rect width="${W}" height="${H}" fill="#000" opacity=".2"/>${place(260, 1820, .48, neemTree(t, { seed: 3 }), .7)}${place(820, 1820, .52, neemTree(t, { seed: 5 }), .7)}${place(540, 1880, .62, neemTree(t, { seed: 7 }))}`,
  // B9 42.2–47.5 Chaitra Shukla Dashami: the Agyan Mala from the Lord's feet
  t => { const k = mv(t, 43, 46.5); return cam(`${sanctum(t)}${place(380, 1640, 1.0, DEITY('jagannath'))}<g transform="translate(${f(lerp(380, 760, k))},${f(lerp(1540, 1420, k))})">${glow(0, 0, 140, 'gGold', .8)}${garlandU(-90, 90, 0, 90, 18, 2)}</g>${place(820, 1900, .62, DAITAPATI(t, { pose: 'namaste', look: -4 }))}`, 1, 540, 1300); },
  // B10 47.5–51.7 Daitapati sevaks set out — Banajaga Yatra
  t => cam(`${forestDawn(t, 10, 'dawn')}${walkers(t, 520, 900, 47.6, 51.6, 3, 1840, .55)}`, 1, 540, 1300),
  // B11 51.7–59.7 Pattachitra flashback: descendants of Vishwavasu's daughter Lalita & Vidyapati
  t => pattachitraFrame(t, `${nilaGlow(t, 540, 1000, 170)}${place(280, 1700, .58, VISHWAVASU(t, { pose: 'abhaya' }))}${place(800, 1700, .58, LALITA(t))}${particles(t, 11, 14, '#FFF2C8', [140, 500, 940, 1500], 6, 2.5)}`),
  // B12 59.7–64.7 barefoot, simple cloth — where is the tree?
  t => { const p = mv(t, 59.8, 64.5); return `${forestDawn(t, 12, 'day')}<g transform="translate(${f(lerp(30, -30, p))},0)">${place(120, 1860, .45, neemTree(t, { seed: 11 }), .9)}${place(960, 1860, .45, neemTree(t, { seed: 13 }), .9)}</g>${place(540, 1880, .74, DAITAPATI(t, { pose: 'relaxed', look: f(4 * Math.sin(t * .8)) }))}`; },
  // B13 64.7–73.7 Kakatpur, Maa Mangala — prayers all night, a sign in a dream
  t => { const d = mv(t, 70.9, 72.5); return `${goldNight(t, 13)}${glow(540, 1100, 520, 'gGold', .4 + .3 * d)}${place(540, 1640, 1.0, MANGALA_MURTI(t))}${place(220, 1880, .56, DAITAPATI(t, { pose: 'namaste', look: 4 }))}${place(860, 1880, .56, DAITAPATI(t + 1, { pose: 'namaste', look: -4, seed: 4 }))}${d > 0 ? `${[1, 2, 3].map(i => `<circle cx="540" cy="900" r="${f(120 * i + 200 * d)}" fill="none" stroke="#FFE69A" stroke-width="5" opacity="${f(d * (1 - i * .25))}"/>`).join('')}` : ''}`; },
  // B14 73.7–82.8 the signs: neem, dark trunk, four branches, shankha & chakra
  t => cam(`${forestDawn(t, 14, 'day')}${place(540, 1880, .95, neemTree(t, { seed: 15, marks: mv(t, 78, 80.5), glow: mv(t, 78, 80.5) }))}`, 1 + .04 * mv(t, 73.8, 82.6), 540, 1300),
  // B15 82.8–92.3 river / cremation ground / Shiva temple, anthill with a guardian cobra, no nest
  t => `${forestDawn(t, 15, 'day')}<path d="M0,1700 Q540,1650 1080,1720 L1080,1800 Q540,1740 0,1790Z" fill="#5A8AB8" opacity=".7"/>${place(800, 1700, .7, shivShrine(1))}${place(420, 1800, .7, neemTree(t, { seed: 17 }))}${place(600, 1830, 1.3, anthill(t))}`,
  // B16 92.3–103.3 a distant village: shankha, chakra, Shiva temple — and a black cobra raising its hood
  t => { const c = mv(t, 99.5, 101); return cam(`${forestDawn(t, 16, 'dusk')}${place(860, 1640, .5, shivShrine(1))}${place(640, 1840, .82, neemTree(t, { seed: 19, marks: 1, glow: .6 }))}${place(700, 1860, lerp(.6, 1.2, c), anthill(t, c > .02))}${place(200, 1880, .6, DAITAPATI(t, { pose: 'namaste', look: 5 }))}`, 1 + .03 * mv(t, 92.4, 103), 540, 1300); },
  // B17 103.3–109.5 now it is Daru Brahma — yajna, mantras
  t => `${forestDawn(t, 17, 'dusk')}${place(560, 1780, .8, neemTree(t, { seed: 19, marks: 1, glow: 1 }))}${glow(540, 1760, 260 + 20 * Math.sin(t * 7), 'gFire', .9)}<path d="M460,1840 L620,1840 L600,1800 L480,1800Z" fill="#8A5A2A" stroke="#3a2010" stroke-width="3"/><path d="M540,1800 Q500,1740 ${540 + 8 * Math.sin(t * 9)},1680 Q580,1740 540,1800Z" fill="#FFB040"/><path d="M540,1800 Q520,1760 540,1720 Q560,1760 540,1800Z" fill="#FFF0A0"/>${place(200, 1880, .6, PRIEST(t, { pose: 'namaste', look: 4 }))}${place(900, 1880, .6, DAITAPATI(t, { pose: 'namaste', look: -4 }))}`,
  // B18 109.5–114.4 first touch: gold axe, then silver, then iron
  t => { const a = i => mv(t, [109.8, 111.4, 113][i], [110.4, 112, 113.6][i]); return `${forestDawn(t, 18, 'dusk')}<rect width="${W}" height="${H}" fill="#000" opacity=".25"/>${['gold', 'silver', 'iron'].map((k, i) => `<g transform="translate(${260 + i * 280},${f(1500 - 40 * a(i))}) scale(${f(1.15 + .3 * a(i))})" opacity="${f(a(i))}">${glow(60, -220, 200, i === 0 ? 'gGold' : 'gSilver', .7)}${axe(k)}</g>`).join('')}`; },
  // B19 114.4–122.0 a new wooden cart; devotees pull it with bhajans to Puri
  t => { const p = mv(t, 114.5, 121.8); return `${forestDawn(t, 19, 'day')}${puriTemple(900, 1440, .32, 'day', t)}<g transform="translate(${f(lerp(-120, 80, p))},0)">${place(300, 1840, .8, cart(t, { move: 1 }))}${[0, 1, 2, 3].map(i => place(660 + i * 130, 1860 + (i % 2) * 12, .5, DAITAPATI(t + i, { pose: 'relaxed', seed: 3 + i, look: 5 }))).join('')}</g>${petals(t, 20, 12)}`; },
  // B20 122.0–128.8 teaser: the night all of Puri sinks into darkness
  t => { const d = mv(t, 123, 126.5); return `${puriNight(t, d > .5 ? 'dark' : 'night', 21)}<rect width="${W}" height="${H}" fill="#000" opacity="${f(.6 * d)}"/>`; },
  // B21 128.8–end: what has no one ever seen? → Part 2 (end card)
  t => `${sanctum(t, .82)}${glow(540, 1200, 220 + 30 * Math.sin(t * 3), 'jgPadartha', .9)}${particles(t, 22, 16, '#FFE69A', [300, 900, 780, 1500], 10, 2.5)}`,
];

// Keyword headlines (v6): gold highlight word in <b>; optional cream sub-tag
const TITLES = [
  [0, 4.2, 'जहाँ भगवान <b>देह त्यागते</b> हैं'],
  [4.7, 10.4, 'सेवक मनाते हैं <b>10 दिन</b> शोक'],
  [10.9, 14.1, 'श्री <b>जगन्नाथ</b> धाम', 'पुरी'],
  [14.5, 17.1, '<b>नवकलेवर</b> का रहस्य'],
  [17.6, 25.2, 'पत्थर नहीं — <b>नीम की लकड़ी</b>', 'जगन्नाथ · बलभद्र · सुभद्रा · सुदर्शन'],
  [25.7, 34.2, 'जब <b>दो आषाढ़</b> आते हैं', 'प्रभु धारण करते हैं नया शरीर'],
  [34.6, 38.9, 'कब आता है <b>नवकलेवर</b>?'],
  [39.3, 42.0, 'किसी भी पेड़ से <b>नहीं</b>'],
  [42.4, 47.3, '<b>आज्ञा माला</b>', 'चैत्र शुक्ल दशमी'],
  [47.7, 51.5, '<b>वनजागा</b> यात्रा'],
  [51.9, 59.5, 'भगवान का अपना <b>परिवार</b>', 'विश्वावसु · ललिता · विद्यापति'],
  [59.9, 64.5, 'वह पेड़ <b>कहाँ</b> है?'],
  [64.9, 73.5, '<b>माँ मंगला</b> · काकटपुर', 'स्वप्न में संकेत'],
  [73.9, 82.6, 'दारु के <b>लक्षण</b>', 'नीम · साँवला तना · 4 शाखाएँ'],
  [83.0, 92.1, 'जड़ में <b>नाग</b> की बाँबी', 'न घोंसला · न टूटी शाखा'],
  [92.5, 103.1, 'दूर गाँव में… <b>मिल गया!</b>', 'शंख · चक्र · काला नाग'],
  [103.5, 109.3, '<b>दारु ब्रह्म</b>', 'यज्ञ और मंत्र'],
  [109.7, 114.2, 'सोना · चाँदी · <b>लोहा</b>'],
  [114.6, 121.8, 'भक्तों के हाथ — <b>पुरी</b> की ओर'],
  [122.2, 128.6, 'उस <b>रात</b> का रहस्य…'],
  [129.0, 136.0, 'जिसे किसी ने <b>नहीं</b> देखा'],
];
const CHIPS = [[35.2, 38.9, ['8 वर्ष', '12 वर्ष', '19 वर्ष']], [130.4, 136.05, ['भाग 2 →']]];
const BRAND_AT = 131.6;
function overlay(t) {
  let h = '';
  for (const [a, b, txt, sub] of TITLES) if (t >= a && t < b + 6 / FPS) {
    const p = clamp((t - a) / (8 / FPS)), sc = a === 0 ? 1 : p < .6 ? lerp(.82, 1.06, p / .6) : lerp(1.06, 1, (p - .6) / .4), fade = Math.min(a === 0 ? 1 : p * 1.6, 1 - clamp((t - b) / (6 / FPS)));
    h += `<div class="hl${txt.replace(/<[^>]+>/g, '').length > 18 ? ' small' : ''}" style="opacity:${f(fade)};transform:scale(${f(sc * 100) / 100})">${txt}</div>`;
    if (sub && t >= a + .5) { const q = clamp((t - a - .5) / (8 / FPS)); h += `<div class="tagw" style="opacity:${f(Math.min(q, fade))}"><span class="tag">${sub}</span></div>`; }
  }
  for (const [a, b, list] of CHIPS) if (t >= a && t < b + 6 / FPS) {
    const out = 1 - clamp((t - b) / (6 / FPS));
    h += `<div class="chips" style="top:${list.length > 1 ? 420 : 430}px">${list.map((c, i) => { const q = clamp((t - a - i * .5) / (6 / FPS)); return `<div class="chip" style="opacity:${f(Math.min(q, out))};transform:scale(${f(lerp(.7, 1, q))})"><i>${list.length > 1 ? i + 1 : '▶'}</i>${c}</div>`; }).join('')}</div>`;
  }
  if (t >= BRAND_AT) h += `<div class="brand" style="top:560px;opacity:${f(clamp((t - BRAND_AT) / (8 / FPS)))}">सनातन धरोहर</div>`;
  return h;
}
function frameSVG(t) {
  T = t; UID = 0; const XF = 7 / FPS; let out = '';
  for (let i = 0; i < SHOTS.length; i++) {
    const a = SH[i], b = SH[i + 1];
    if (t >= a - XF / 2 && t < b + XF / 2) { let op = 1; if (i > 0 && t < a + XF / 2) op = clamp((t - (a - XF / 2)) / XF); out += `<g opacity="${f(op * 1000) / 1000}">${SHOTS[i](t)}</g>`; }
  }
  const fadeOut = seg(t, VO_END - .5, VO_END);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs()}${kdefs()}${mdefs()}${skinDefs()}${jdefs()}${shdefs()}${jgdefs()}${out}<rect width="${W}" height="${H}" fill="url(#vign)"/><rect width="${W}" height="${H}" fill="#000" opacity="${f(fadeOut * 100) / 100}"/></svg>`;
}
window.renderAt = t => { document.getElementById('stage').innerHTML = frameSVG(t); document.getElementById('ov').innerHTML = overlay(t); };
