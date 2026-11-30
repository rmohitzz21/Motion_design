// नवकलेवर का रहस्य — भाग 2. Master audio: jag/part2.mp3 (Viraj, 146.29s, unchanged). Visuals 100% ours.
// Phrase map: output/jag_part2_transcript.txt · YouTube film joins Part 1 [0–122.0] + Part 2 [7.5–end].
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
const padartha = (t, x, y, k = 1) => `${glow(x, y, f(240 * k + 30 * Math.sin(t * 6)), 'jgPadartha', .95)}<circle cx="${x}" cy="${y}" r="${f(26 * k + 6 * Math.sin(t * 6))}" fill="#FFFFFF" opacity=".95"/>`;
function roughLog(x, y, s, k) { // carving stages: k 0 = log, 1 = finished form outline
  return `<g transform="translate(${x},${y}) scale(${s})">${P('M-120,0 L-110,-560 Q0,-600 110,-560 L120,0Z', 'url(#jgWood)', 4, '#2a1606')}${[...Array(6)].map((_, i) => L(`M${-100 + i * 40},-20 L${-96 + i * 40},-540`, '#3a2410', 3, .4)).join('')}
    ${k > 0 ? `<g opacity="${f(k)}">${L('M-80,-520 Q-90,-300 -70,-320 M80,-520 Q90,-300 70,-320', '#2a1606', 4)}<circle cx="-46" cy="-420" r="40" fill="none" stroke="#2a1606" stroke-width="5"/><circle cx="46" cy="-420" r="40" fill="none" stroke="#2a1606" stroke-width="5"/>${L('M-60,-300 Q0,-260 60,-300', '#2a1606', 5)}</g>` : ''}</g>`;
}
function doorway(t, open, x = 540, y = 1500, w = 300, h = 520) {
  const o = clamp(open);
  return `${P(`M${x - w / 2 - 40},${y} L${x - w / 2 - 40},${y - h - 40} L${x + w / 2 + 40},${y - h - 40} L${x + w / 2 + 40},${y}Z`, '#5A2A10', 4, '#1a0a04')}<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" fill="#FFF2C0"/>${glow(x, y - h / 2, 320 * o, 'gGold', .9 * o)}
    <rect x="${x - w / 2}" y="${y - h}" width="${f(w / 2 * (1 - o))}" height="${h}" fill="url(#jgWood)" stroke="#2a1606" stroke-width="4"/><rect x="${f(x + w / 2 * o)}" y="${y - h}" width="${f(w / 2 * (1 - o))}" height="${h}" fill="url(#jgWood)" stroke="#2a1606" stroke-width="4"/>
    ${o < .05 ? `<circle cx="${x}" cy="${y - h / 2}" r="14" fill="url(#kGold)" stroke="#5a3606" stroke-width="2"/>` : ''}`;
}
function pots(t, k) {
  let s = ''; for (let i = 0; i < 9; i++) { const x = 140 + i * 100, y = 860 + (i % 2) * 40, p = clamp(k * 1.4 - i * .05);
    s += `<g transform="translate(${x},${y})"><ellipse cx="0" cy="0" rx="36" ry="40" fill="url(#kBrass)" stroke="#5a3606" stroke-width="2.5"/><rect x="-16" y="-50" width="32" height="18" fill="url(#kBrass)" stroke="#5a3606" stroke-width="2"/></g>
      ${p > 0 ? `<path d="M${x},${y + 30} Q${x + 10},${y + 200} ${540 + (i - 4) * 60},1150" stroke="#BFE6FF" stroke-width="${f(8 * p)}" fill="none" opacity="${f(.7 * p)}"/>` : ''}`; }
  return s;
}
function curtain(t, op = 1) {
  return `<g opacity="${f(op)}">${[...Array(10)].map((_, i) => `<path d="M${i * 108},0 Q${i * 108 + 54},${f(60 + 10 * Math.sin(t + i))} ${i * 108 + 108},0 L${i * 108 + 108},1700 L${i * 108},1700Z" fill="${i % 2 ? '#B8401A' : '#D85A2A'}" stroke="#5a1a08" stroke-width="2"/>`).join('')}${[300, 700, 1100, 1500].map(y => L(`M0,${y} L1080,${y}`, 'url(#kGoldH)', 12)).join('')}</g>`;
}
function crowd(t, y0 = 1700, rows = 4, seed = 1) {
  const r = rng(seed); let s = '';
  for (let j = 0; j < rows; j++) for (let i = 0; i < 16; i++) { const x = i * 72 - 20 + r() * 30 + (j % 2) * 36, y = y0 + j * 60, bob = Math.sin(t * 3 + i + j) * 4, up = r() > .6;
    s += `${up ? L(`M${f(x - 14)},${f(y - 20 + bob)} L${f(x - 26)},${f(y - 70 + bob)} M${f(x + 14)},${f(y - 20 + bob)} L${f(x + 26)},${f(y - 70 + bob)}`, '#2A1A10', 10) : ''}<circle cx="${f(x)}" cy="${f(y - 40 + bob)}" r="22" fill="#2A1A10"/><path d="M${f(x - 34)},${f(y + 60)} Q${f(x)},${f(y - 30 + bob)} ${f(x + 34)},${f(y + 60)}Z" fill="${['#E8701A', '#F2C24A', '#C83A2A', '#F2EEE4'][(i + j) % 4]}"/>`; }
  return s;
}
function rath(t, s = 1) {
  const spin = t * 20, wheel = x => `<g transform="translate(${x},-90) rotate(${f(spin)})"><circle r="96" fill="none" stroke="#3a2010" stroke-width="20"/><circle r="96" fill="none" stroke="#C8302A" stroke-width="8"/>${[...Array(12)].map((_, k) => L(`M0,0 L${f(92 * Math.cos(k * .524))},${f(92 * Math.sin(k * .524))}`, '#6A3A18', 8)).join('')}<circle r="20" fill="url(#kGold)"/></g>`;
  let stripes = ''; for (let i = 0; i < 9; i++) { const k = i / 9; stripes += `<path d="M${f(-300 + 300 * k)},${f(-560 - 600 * k)} L${f(-300 + 300 * (k + 1 / 9))},${f(-560 - 600 * (k + 1 / 9))} L${f(300 - 300 * (k + 1 / 9))},${f(-560 - 600 * (k + 1 / 9))} L${f(300 - 300 * k)},${f(-560 - 600 * k)}Z" fill="${i % 2 ? '#F2C21E' : '#D4141E'}" stroke="#5a1a08" stroke-width="2"/>`; }
  return `<g transform="scale(${s})">${P('M-380,-140 L380,-140 L400,-60 L-400,-60Z', 'url(#jgWood)', 4, '#2a1606')}${[-300, -100, 100, 300].map(wheel).join('')}
    ${P('M-340,-140 L340,-140 L320,-560 L-320,-560Z', '#3A2010', 3, '#1a0a04')}${[...Array(6)].map((_, i) => `<rect x="${-300 + i * 100}" y="-540" width="20" height="400" fill="url(#jgWood)"/>`).join('')}
    ${stripes}<circle cx="0" cy="-1180" r="40" fill="url(#kGold)" stroke="#5a3606" stroke-width="3"/>${L('M0,-1220 L0,-1340', '#3a2a1a', 6)}<path d="M0,-1340 Q70,-1330 140,-1310 L0,-1290Z" fill="#E8241A"/>
    ${place(0, -160, .46, DEITY('jagannath'))}${L('M-380,-120 L-760,-40 M380,-120 L760,-40', '#C8A060', 10)}</g>`;
}

const VO_END = 146.29;
const SH = [0, 1.8, 7.5, 12.9, 18.9, 27.3, 35.4, 42.7, 50.1, 55.2, 61.2, 67.1, 73.2, 78.4, 85.3, 90.9, 99.5, 108.9, 115.6, 127.0, 136.7, VO_END];
const SHOTS = [
  // B1 0–1.8 hook image: a dark sanctum, only the Brahma Padartha glows
  t => `${sanctum(t, .85)}${padartha(t, 540, 1150, 1)}${particles(t, 1, 16, '#FFE69A', [300, 800, 780, 1500], 10, 2.5)}`,
  // B2 1.8–7.5 recap: the Daru Brahma reaches Puri
  t => { const p = mv(t, 1.9, 7.3); return `${forestDawn(t, 2, 'dawn')}${puriTemple(840, 1540, .5, 'day', t)}<g transform="translate(${f(lerp(-80, 60, p))},0)">${place(300, 1840, .8, cart(t, { move: 1 }))}${[0, 1, 2].map(i => place(680 + i * 130, 1860, .5, DAITAPATI(t + i, { pose: 'relaxed', seed: 3 + i, look: 5 }))).join('')}</g>${petals(t, 3, 12)}`; },
  // B3 7.5–12.9 why is all of Puri plunged into darkness that night?
  t => { const d = mv(t, 9.5, 12.5); return `${puriNight(t, d > .5 ? 'dark' : 'night', 4)}<rect width="${W}" height="${H}" fill="#000" opacity="${f(.5 * d)}"/>`; },
  // B4 12.9–18.9 Koili Vaikuntha: new forms carved by Vishwakarma-lineage carvers
  t => `${mandapHall(t, 5)}${roughLog(300, 1640, .9, mv(t, 13.5, 18.5))}${roughLog(560, 1640, .8, mv(t, 14, 18.5) * .7)}${place(840, 1880, .7, CARVER(t, { look: -4 }))}${particles(t, 6, 20, '#E8C890', [200, 1100, 700, 1600], 20, 2.5)}`,
  // B5 18.9–27.3 Pattachitra flashback: the old carver tells King Indradyumna — "21 days, do not open the door"
  t => pattachitraFrame(t, `${place(300, 1720, .6, INDRADYUMNA(t, { pose: 'namaste', look: 4 }))}${place(780, 1720, .6, CARVER(t, { pose: 'abhaya', prop: null, look: -4 }))}`),
  // B6 27.3–35.4 Queen Gundicha opens the door early — the Lord appears with great round eyes, unfinished arms
  t => { const o = mv(t, 28.5, 31); return pattachitraFrame(t, `${doorway(t, o, 640, 1640, 360, 620)}${o > .5 ? place(640, 1600, .5, DEITY('jagannath'), clamp((o - .5) * 2)) : ''}${place(250, 1740, .58, GUNDICHA(t))}`); },
  // B7 35.4–42.7 this time no door opens; drums play outside to hide the chisel's sound
  t => `${mandapHall(t, 7, 3)}${doorway(t, 0, 540, 1520, 340, 640)}`,
  // B8 42.7–50.1 Snana Purnima: bathed with water from 108 pots
  t => cam(`${forestDawn(t, 8, 'day')}${pots(t, mv(t, 43.5, 46))}${place(540, 1700, .82, TRINITY(t, { diyas: false }))}`, 1, 540, 1250),
  // B9 50.1–55.2 Anasara: 15 days behind the curtain, only Daitapatis serve
  t => `${sanctum(t, .3)}${curtain(t, .92)}${place(260, 1880, .6, DAITAPATI(t, { pose: 'relaxed', look: 4 }))}${place(820, 1880, .6, DAITAPATI(t + 1, { pose: 'namaste', look: -4, seed: 4 }))}`,
  // B10 55.2–61.2 this fever is not ordinary — the Lord is about to leave his body
  t => { const d = mv(t, 56, 60.8); return cam(`${sanctum(t, .2 + .45 * d)}${place(540, 1700, 1.0, DEITY('jagannath', { aura: .55 * (1 - d) }))}`, 1 + .03 * mv(t, 55.3, 61), 540, 1250); },
  // B11 61.2–67.1 Ashadha Krishna Chaturdashi night — all of Puri's power is cut
  t => { const d = mv(t, 64.8, 66.2); return `${puriNight(t, d > .5 ? 'dark' : 'night', 11)}<rect width="${W}" height="${H}" fill="#000" opacity="${f(.65 * d)}"/>`; },
  // B12 67.1–73.2 only the senior-most Daitapatis — blindfolded, hands wrapped
  t => `${sanctum(t, .88)}${glow(540, 1200, 500, 'gSilver', .18)}${place(330, 1880, .72, DAITAPATI(t, { blind: true, pose: 'namaste' }))}${place(760, 1880, .72, DAITAPATI(t + 1, { blind: true, pose: 'namaste', seed: 4 }))}`,
  // B13 73.2–78.4 the Brahma Padartha moves from the old form to the new
  t => { const p = mv(t, 74, 77.6); return `${sanctum(t, .9)}<g opacity=".45">${place(250, 1600, .6, DEITY('jagannath', { aura: 0 }))}</g>${place(830, 1600, .6, DEITY('jagannath', { aura: .25 * p }))}${padartha(t, lerp(250, 830, p), lerp(1260, 1260, p) - Math.sin(p * Math.PI) * 140, .8)}`; },
  // B14 78.4–85.3 no one has told what it is — "like something alive, throbbing in the hands"
  t => cam(`${sanctum(t, .92)}${padartha(t, 540, 1240, 1.1 + .15 * Math.abs(Math.sin(t * 4.5)))}${place(540, 1920, .9, DAITAPATI(t, { blind: true, pose: 'namaste' }))}`, 1 + .03 * mv(t, 78.5, 85), 540, 1300),
  // B15 85.3–90.9 that night the old forms are laid to rest in Koili Vaikuntha
  t => `${goldNight(t, 15)}<path d="M0,1500 Q540,1440 1080,1500 L1080,1920 L0,1920Z" fill="#1E1A10"/><ellipse cx="540" cy="1620" rx="360" ry="90" fill="#0A0806" stroke="#3a2a1a" stroke-width="5"/>${glow(540, 1600, 300, 'gGold', .3)}${[...Array(18)].map((_, i) => marigold(220 + i * 38, 1560 + Math.sin(i) * 20, 14, i % 2 ? '#FF9A1E' : '#FFC23A')).join('')}${place(180, 1880, .55, DAITAPATI(t, { pose: 'namaste', look: 4 }))}${place(900, 1880, .55, DAITAPATI(t + 1, { pose: 'namaste', look: -4, seed: 4 }))}${diyaRow(260, 820, 1760, 4, t, 1.2)}`,
  // B16 90.9–99.5 the Daitapatis mourn: no cooking fire for 10 days, then they shave their heads
  t => `${puriNight(t, 'night', 16)}<rect width="${W}" height="${H}" fill="#000" opacity=".5"/>${[200, 540, 880].map((x, i) => place(x, 1880 + (i === 1 ? 16 : 0), i === 1 ? .74 : .62, DAITAPATI(t + i, { shaved: true, pose: 'namaste', smile: -1, seed: 3 + i }))).join('')}`,
  // B17 99.5–108.9 Nava Yauvana Darshan — the Lord returns, eyes shining anew
  t => { const k = mv(t, 100, 102.5); return cam(`${sanctum(t, .6 * (1 - k))}${rays(t, 540, 1150, 18, .07 * k)}${glow(540, 1150, 800, 'gGold', .5 * k)}${place(540, 1580, .9, TRINITY(t))}${crowd(t, 1820, 2, 17)}`, 1 + .03 * k, 540, 1250); },
  // B18 108.9–115.6 the very next day, in his new body, on the Rath
  t => cam(`${forestDawn(t, 18, 'day')}${rays(t, 540, 700, 12, .05)}${place(540, 1600, .82, rath(t))}${crowd(t, 1720, 4, 18)}${petals(t, 19, 18)}`, lerp(1.03, 1, mv(t, 109, 115.4)), 540, 1200),
  // B19 115.6–127.0 Gita 2.22 — Shri Krishna: as one sheds old clothes for new
  t => { const k = mv(t, 121, 124); return cam(`${goldNight(t, 20)}${rays(t, 540, 1050, 14, .05)}${halo(540, 1080, 230, t)}${glow(540, 1100, 560, 'gGold', .5)}${place(540, 1880, .92, KRISHNA(t))}<g transform="translate(190,1480) rotate(-6)" opacity="${f(1 - k)}">${P('M-70,-120 L70,-120 L90,120 L-90,120Z', '#8A7A6A', 3, '#3a2a1a')}</g><g transform="translate(190,1480) rotate(-6)" opacity="${f(k)}">${glow(0, 0, 160, 'gGold', .7)}${P('M-70,-120 L70,-120 L90,120 L-90,120Z', 'url(#jgSilkYellow)', 3, '#5a3606')}${L('M-90,110 L90,110', 'url(#kGoldH)', 10)}</g>`, 1, 540, 1250); },
  // B20 127.0–136.7 wood changes, the form changes — what is within never changes: the living deity
  t => cam(`${sanctum(t)}${rays(t, 540, 1150, 16, .05)}${place(540, 1580, .9, TRINITY(t))}`, 1 + .03 * mv(t, 127.1, 136.5), 540, 1250),
  // B21 136.7–end CTA (echo of the bright sanctum, loops to Part 1's opening)
  t => `${sanctum(t)}${rays(t, 540, 1150, 16, .06)}${place(540, 1580, .9, TRINITY(t))}${petals(t, 21, 18)}`,
];

const TITLES = [
  [0, 1.7, 'उस रात पुरी में <b>अंधेरा</b> क्यों?'],
  [2.0, 7.3, 'भाग 1 में…', 'दारु ब्रह्म पुरी पहुँचा'],
  [7.7, 12.7, 'नवकलेवर की <b>वह रात</b>'],
  [13.1, 18.7, '<b>कोइली वैकुंठ</b>', 'विश्वकर्मा वंश के कारीगर'],
  [19.1, 27.1, '“<b>21 दिन</b> द्वार मत खोलना”', 'राजा इंद्रद्युम्न की कथा'],
  [27.5, 35.2, 'रानी <b>गुंडिचा</b> ने खोला द्वार', 'बड़ी गोल आँखें · अधूरे हाथ'],
  [35.6, 42.5, 'इस बार द्वार <b>बंद</b>', 'ढोल की गूँज में छेनी'],
  [42.9, 49.9, '<b>स्नान पूर्णिमा</b>'],
  [50.3, 55.0, '<b>अनासर</b>', '15 दिन · सेवा केवल दैतापति'],
  [55.4, 61.0, 'इस बार <b>देह त्याग</b>'],
  [61.4, 66.9, 'आषाढ़ कृष्ण <b>चतुर्दशी</b>', 'पूरी पुरी में अंधेरा'],
  [67.3, 73.0, 'आँखों पर <b>पट्टी</b>', 'हाथों पर कपड़ा'],
  [73.4, 78.2, '<b>ब्रह्म पदार्थ</b>', 'पुराने विग्रह से नए में'],
  [78.6, 85.1, 'जैसे कुछ <b>जीवित</b> धड़क रहा हो'],
  [85.5, 90.7, '<b>कोइली वैकुंठ</b> में समाधि'],
  [91.1, 99.3, '<b>10 दिन</b> शोक · मुंडन', 'जैसे पुत्र ने पिता को विदा किया'],
  [99.7, 108.7, '<b>नवयौवन</b> दर्शन!'],
  [109.1, 115.4, 'नए शरीर में <b>रथ</b> पर', 'पीढ़ियों में एक बार'],
  [115.8, 126.8, '“<b>वासांसि जीर्णानि</b>…”', 'श्रीमद्भगवद्गीता 2.22'],
  [127.2, 133.0, 'भीतर जो है — <b>कभी नहीं बदलता</b>'],
  [133.2, 136.5, '<b>जीवित</b> देवता'],
  [136.9, 146.2, 'कमेंट में लिखें'],
];
const CHIPS = [[44.0, 49.9, ['108 घड़े']], [138.0, 146.29, ['जय जगन्नाथ']]];
const BRAND_AT = 139.2;
function overlay(t) {
  let h = '';
  for (const [a, b, txt, sub] of TITLES) if (t >= a && t < b + 6 / FPS) {
    const p = clamp((t - a) / (8 / FPS)), sc = a === 0 ? 1 : p < .6 ? lerp(.82, 1.06, p / .6) : lerp(1.06, 1, (p - .6) / .4), fade = Math.min(a === 0 ? 1 : p * 1.6, 1 - clamp((t - b) / (6 / FPS)));
    h += `<div class="hl${txt.replace(/<[^>]+>/g, '').length > 18 ? ' small' : ''}" style="opacity:${f(fade)};transform:scale(${f(sc * 100) / 100})">${txt}</div>`;
    if (sub && t >= a + .5) { const q = clamp((t - a - .5) / (8 / FPS)); h += `<div class="tagw" style="opacity:${f(Math.min(q, fade))}"><span class="tag">${sub}</span></div>`; }
  }
  for (const [a, b, list] of CHIPS) if (t >= a && t < b + 6 / FPS) {
    const out = 1 - clamp((t - b) / (6 / FPS));
    h += `<div class="chips" style="top:430px">${list.map((c, i) => { const q = clamp((t - a - i * .5) / (6 / FPS)); return `<div class="chip" style="opacity:${f(Math.min(q, out))};transform:scale(${f(lerp(.7, 1, q))})"><i>${list.length > 1 ? i + 1 : 'ॐ'}</i>${c}</div>`; }).join('')}</div>`;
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
