// हनुमान जी को तेल क्यों? — synced to reference audio vo.m4a (187.64s, kept unchanged). Visuals 100% ours.
// Narration map: output/tel_vo_transcript.txt · Style: Divine Glow vector + Cinematic 2.5D light (v6 kit)
const cam = (c, z = 1, cx = 540, cy = 960, dx = 0, dy = 0) => `<g transform="translate(${f(cx + dx)},${f(cy + dy)}) scale(${f(z * 10000) / 10000}) translate(${-cx},${-cy})">${c}</g>`;
const mv = (t, a, b) => ease(seg(t, a, b));
const shake = (t, amt) => [Math.sin(t * 53) * amt, Math.cos(t * 47) * amt];
const flashAt = (t, times, dur = .3) => { let m = 0; for (const a of times) if (t >= a && t < a + dur) m = Math.max(m, 1 - (t - a) / dur); return m; };
function bolt(x1, y1, x2, y2, seed, w = 6, op = 1) {
  if (op <= 0) return '';
  const r = rng(seed); let d = `M${x1},${y1}`;
  for (let i = 1; i <= 9; i++) { const k = i / 9; d += ` L${f(lerp(x1, x2, k) + (i < 9 ? (r() - .5) * 90 : 0))},${f(lerp(y1, y2, k))}`; }
  return `<g opacity="${f(op)}"><path d="${d}" stroke="#9CC6FF" stroke-width="${w * 3}" fill="none" opacity=".35" filter="url(#blur6)"/><path d="${d}" stroke="#FFFFFF" stroke-width="${w}" fill="none" stroke-linejoin="round"/></g>`;
}
const halo = (x, y, r, t, col = '#FFD24A') => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${col}" stroke-width="10" opacity="${f(.55 + .15 * Math.sin(t * 2))}"/><circle cx="${x}" cy="${y}" r="${r + 26}" fill="none" stroke="${col}" stroke-width="3" opacity=".35"/>`;
function rays(t, cx, cy, n = 14, op = .07, col = '#FFF6D0') {
  let s = ''; for (let i = 0; i < n; i++) { const a = (i / n) * 360 + t * 3, a1 = (a - 2.4) * Math.PI / 180, a2 = (a + 2.4) * Math.PI / 180;
    s += `<path d="M${cx},${cy} L${f(cx + 2400 * Math.cos(a1))},${f(cy + 2400 * Math.sin(a1))} L${f(cx + 2400 * Math.cos(a2))},${f(cy + 2400 * Math.sin(a2))}Z" fill="${col}" opacity="${op}"/>`; }
  return s;
}

// ---------- worlds ----------
function divineGold(t) {
  return `${once('dvg', () => `<linearGradient id="dvg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A1240"/><stop offset=".4" stop-color="#7A2A3A"/><stop offset=".72" stop-color="#E07A2A"/><stop offset="1" stop-color="#5A1A0A"/></linearGradient>`)}
    <rect width="${W}" height="${H}" fill="url(#dvg)"/>${rays(t, 540, 1050, 16, .06)}${glow(540, 1050, 760, 'gGold', .55)}
    ${cloudBank(1560, '#FFD8A0', .35, 4)}${cloudBank(1700, '#7A2A10', .8, 5)}${particles(t, 3, 28, '#FFE69A', [0, 300, W, 1700], 14, 3)}`;
}
function stormSky(t, seed = 1) {
  return `${once('ss' + seed, () => `<linearGradient id="ssg${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05061A"/><stop offset=".45" stop-color="#1A1E48"/><stop offset=".75" stop-color="#2E3A66"/><stop offset="1" stop-color="#0E1428"/></linearGradient>`)}
    <rect width="${W}" height="${H}" fill="url(#ssg${seed})"/>${cloudBank(240, '#10122C', .95, seed)}${cloudBank(480, '#1C1E44', .85, seed + 1)}${cloudBank(760, '#2A2A58', .6, seed + 2)}
    ${once('ssr' + seed, () => `<path d="M0,1500 Q540,1420 1080,1500 L1080,1920 L0,1920Z" fill="#14243E"/><path d="M0,1600 Q540,1540 1080,1600 L1080,1920 L0,1920Z" fill="#1E3456"/>
      <path d="M200,1920 L260,1640 Q540,1560 820,1640 L880,1920Z" fill="#0C0E1A" stroke="#2A3050" stroke-width="4"/>`)}
    ${[...Array(6)].map((_, i) => { const x = ((i * 220 + t * 40) % 1300) - 100, y = 1560 + Math.sin(t * 2 + i) * 14; return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="90" ry="18" fill="#E8F0FF" opacity=".16"/>`; }).join('')}`;
}
function cosmicNight(t, seed = 1) {
  return `${once('cn' + seed, () => `<linearGradient id="cng${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#04061A"/><stop offset=".5" stop-color="#14205A"/><stop offset="1" stop-color="#0A0E2A"/></linearGradient>`)}
    <rect width="${W}" height="${H}" fill="url(#cng${seed})"/>${twinkle(t, seed, 90, [0, 0, W, H])}
    ${[...Array(4)].map((_, i) => `<ellipse cx="${160 + i * 260}" cy="${420 + (i % 3) * 300}" rx="200" ry="80" fill="${i % 2 ? '#3A4AAA' : '#2A2A7A'}" opacity=".16"/>`).join('')}`;
}
function kundli(t, cx, cy, R, vakri = 0) {
  const g = '#F6C850', a = R, h = R / 2;
  let s = `<rect x="${cx - a}" y="${cy - a}" width="${2 * a}" height="${2 * a}" fill="#0A0A1E" opacity=".75" stroke="${g}" stroke-width="5"/>
    <path d="M${cx - a},${cy - a} L${cx + a},${cy + a} M${cx + a},${cy - a} L${cx - a},${cy + a} M${cx},${cy - a} L${cx + a},${cy} L${cx},${cy + a} L${cx - a},${cy}Z" fill="none" stroke="${g}" stroke-width="4"/>`;
  const cells = [[0, -h], [-h, -h * 1.5], [-h * 1.5, -h], [-h, 0], [-h * 1.5, h], [-h, h * 1.5], [0, h], [h, h * 1.5], [h * 1.5, h]];
  cells.forEach(([dx, dy], i) => { const shani = i === 6, gl = shani ? vakri : 0;
    s += `${shani ? glow(cx + dx, cy + dy, 90 * (.4 + gl), 'gSilver', .4 + .5 * gl) : ''}<circle cx="${f(cx + dx)}" cy="${f(cy + dy)}" r="${shani ? 26 : 18}" fill="${GRAHA[i][1]}" stroke="#FFF6D8" stroke-width="3" opacity="${shani ? 1 : .8}"/>`;
    if (shani) s += `<g transform="translate(${f(cx + dx)},${f(cy + dy - 56)}) rotate(${f(180 * vakri)})"><path d="M-30,0 L22,0 M10,-12 L24,0 L10,12" fill="none" stroke="#9CC6FF" stroke-width="6" stroke-linecap="round"/></g>`; });
  return s;
}
function hangShani(t, x, top, s, o = {}) {
  const sw = Math.sin(t * .9) * 2.2;
  return `${chainLine(x - 46 * s, -20, x - 46 * s, top + 6, 0, 24)}${chainLine(x + 46 * s, -20, x + 46 * s, top + 6, 0, 24)}
    <g transform="translate(${x},${top}) rotate(${f(180 + sw)}) scale(${s})">${SHANI(t, { chained: true, pose: 'relaxed', lid: .7, glow: false, ...o })}</g>`;
}
const brokenChains = (y) => `${chainLine(380, y, 560, y + 20, 10, 22)}${chainLine(600, y + 10, 760, y - 6, 12, 22)}${shackle(570, y + 14, .9)}`;
const doorBurst = (t, k) => k <= 0 ? '' : `${glow(540, 1100, 900 * k, 'gFire', .7 * k)}${rays(t, 540, 1100, 18, .08 * k, '#FFE0A0')}`;

// ---------- shots on the narration's phrase breaks ----------
const VO_END = 187.64;
const SH = [0, 3.17, 10, 14.5, 21.5, 27.37, 35, 43.37, 51.17, 54.2, 60, 66.5, 71.7, 77.1, 86.97, 92.03, 99.57, 105.93, 109.7, 114.93, 123.27, 131.1, 136, 140.63, 147.13, 156.83, 163.6, 170.67, 174.5, 183, VO_END];
const SHOTS = [
  // B1 0–3.17 hook: answer image — Hanuman ji heals Shani Dev with oil
  t => cam(`${divineGold(t)}${halo(300, 1110, 230, t)}${place(300, 1860, .8, HANUMAN(t, { pose: 'relaxed', bowl: true, look: 2 }))}${place(790, 1860, .76, SHANI(t, { pose: 'namaste', sword: false }))}${oilStream(485, 1470, 669, 1290, t, 1)}${healGlow(t, 790, 1300, .5)}`, 1 + .03 * mv(t, 0, 3.1), 540, 1300),
  // B2 3.17–10 a deva hung upside down by Ravan, years in darkness
  t => cam(`${dungeon(t, 1)}${hangShani(t, 540, 520, .85)}`, 1 + .04 * mv(t, 3.3, 9.8), 540, 900),
  // B3 10–14.5 saved only by oil — glowing katori, Shani dim behind
  t => `${dungeon(t, 2)}<g opacity=".55">${hangShani(t, 770, 520, .55)}</g>${glow(380, 1560, 300, 'gGold', .7)}<g transform="translate(380,1600)">${katori(1.5, 1, t)}</g>`,
  // B4 14.5–21.5 Ravan — not only a king: the most feared tantrik
  t => cam(`${lankaNight(t, 3)}<circle cx="540" cy="1060" r="620" fill="url(#kDarkAura)"/>${place(540, 1880, .9, RAVAN(t))}${particles(t, 5, 24, '#FF5A3A', [100, 400, 980, 1500], -20, 3)}`, lerp(1, 1.04, mv(t, 14.6, 21.3)), 540, 1150),
  // B5 21.5–27.37 Meghnad's birth: Ravan on the cliff commands the sky
  t => { const k = mv(t, 23, 27); return cam(`${stormSky(t, 1)}${GRAHA.map((_, i) => { const a = Math.PI * (.15 + .7 * i / 8); return grahaOrb(i, 540 - 380 * Math.cos(a), 820 - 300 * Math.sin(a) + (1 - k) * 60, 26, t); }).join('')}${place(540, 1820, .8, RAVAN(t, { pose: 'abhaya' }))}${bolt(160, 0, 300, 700, 2, 5, flashAt(t, [24.2]))}`, 1, 540, 1100); },
  // B6 27.37–35 "सुनो हे नवग्रहों" — low angle on Ravan, nine orbs above
  t => cam(`${stormSky(t, 2)}${GRAHA.map((_, i) => { const a = Math.PI * (.12 + .76 * i / 8); return grahaOrb(i, 540 - 420 * Math.cos(a), 880 - 300 * Math.sin(a), 30, t); }).join('')}${place(540, 1960, .95, RAVAN(t, { pose: 'abhaya' }))}`, 1 + .03 * mv(t, 27.5, 34.8), 540, 1400),
  // B7 35–43.37 threat: tear the sky, break the stars
  t => { const fl = flashAt(t, [36.2, 39.4, 41.8], .35); return `${stormSky(t, 3)}${bolt(120, 0, 420, 900, 7, 7, fl)}${bolt(980, 0, 660, 900, 8, 6, fl)}<rect width="${W}" height="${H}" fill="#E8ECFF" opacity="${f(fl * .25)}"/>${GRAHA.map((_, i) => grahaOrb(i, 120 + i * 105, 580 + Math.sin(i + t) * 20, 26, t)).join('')}${place(540, 1880, .86, RAVAN(t))}`; },
  // B8 43.37–51.17 bow at my feet — grahas pulled low
  t => { const k = mv(t, 44, 50.5); return cam(`${stormSky(t, 4)}<circle cx="540" cy="1100" r="560" fill="url(#kDarkAura)"/>${GRAHA.map((_, i) => grahaOrb(i, 120 + i * 105, lerp(560, 700, k) + Math.sin(i + t) * 14, 24, t)).join('')}${place(540, 1880, .88, RAVAN(t, { pose: 'abhaya' }))}`, 1 + .03 * k, 540, 1200); },
  // B9 51.17–54.2 eight grahas bow
  t => { const k = mv(t, 51.3, 53.4); return `${stormSky(t, 5)}${GRAHA.map((_, i) => i === 6 ? grahaOrb(i, 540, 760, 56, t) : grahaOrb(i, 110 + (i > 6 ? i - 1 : i) * 122, lerp(900, 1380, k), 32, t, k)).join('')}${glow(540, 760, 280, 'gSilver', .6)}`; },
  // B10 54.2–60 except Shani Dev — he bows to no one
  t => cam(`${cosmicNight(t, 6)}${halo(540, 1060, 260, t, '#8AC0FF')}${glow(540, 1050, 600, 'gSilver', .5)}${place(540, 1880, .95, SHANI(t))}<g transform="translate(${f(860 - 30 * Math.sin(t))},${f(560 + 20 * Math.sin(t * 1.5))}) scale(.7)">${CROW(t, { fly: true })}</g>`, 1 + .03 * mv(t, 54.3, 59.8), 540, 1150),
  // B11 60–66.5 Shani changes his motion: vakri in Meghnad's kundli
  t => { const k = mv(t, 61.5, 64.5); return `${cosmicNight(t, 7)}${glow(540, 960, 520, 'gGold', .35)}${kundli(t, 540, 960, 330, k)}`; },
  // B12 66.5–71.7 Ravan's dream shattered — fury
  t => { const fl = flashAt(t, [67.2], .5); return cam(`${lankaNight(t, 8)}<circle cx="540" cy="1080" r="660" fill="url(#kRedAura)" opacity="${f(.6 + .3 * Math.sin(t * 5))}"/>${place(540, 1880, .9, RAVAN(t))}<rect width="${W}" height="${H}" fill="#FF2A1A" opacity="${f(fl * .3)}"/>`, 1, 540, 1150); },
  // B13 71.7–77.1 struck and bound in chains (shown only as red light)
  t => { const fl = flashAt(t, [72.4], .45), k = mv(t, 73, 76.5); return `${dungeon(t, 9)}${glow(540, 1200, 400, 'gSilver', .3)}${place(540, 1880, .9, SHANI(t, { chained: k > .05, pose: 'relaxed', lid: .5, glow: k < .5 }))}${chainLine(180, 1100, lerp(180, 420, k), lerp(1100, 1330, k), 30, 24)}${chainLine(900, 1100, lerp(900, 680, k), lerp(1100, 1330, k), 30, 24)}<rect width="${W}" height="${H}" fill="#FF2A1A" opacity="${f(fl * .35)}"/>`; },
  // B14 77.1–86.97 darkest cell — hung upside down
  t => { const d = mv(t, 77.2, 80); return cam(`${dungeon(t, 10)}${hangShani(t, 540, 520, .85)}<rect width="${W}" height="${H}" fill="#000" opacity="${f(.15 + .25 * d)}"/>`, 1 + .03 * mv(t, 78, 86.8), 540, 900); },
  // B15 86.97–92.03 his vakra drishti would turn golden Lanka to ash
  t => { const k = mv(t, 88.5, 91.5); return `${lankaNight(t, 11)}<path d="M540,0 L${f(540 - 260 * k)},1400 L${f(540 + 260 * k)},1400Z" fill="#8AC0FF" opacity="${f(.25 * k)}"/><rect width="${W}" height="${H}" fill="#8A8A90" opacity="${f(.45 * k)}" style="mix-blend-mode:saturation"/>${particles(t, 12, 30, '#C8C8D0', [0, 600, W, 1500], 10, 3)}`; },
  // B16 92.03–99.57 years of pain in the dark
  t => `${dungeon(t, 13)}${hangShani(t, 540, 520, .85)}<rect width="${W}" height="${H}" fill="#000" opacity="${f(.25 + .1 * Math.sin(t))}"/>${particles(t, 14, 30, '#8A98C0', [200, 300, 880, 1500], 6, 2)}`,
  // B17 99.57–105.93 that night — Lanka burns (Hanuman ji on the rooftops)
  t => cam(`${lankaNight(t, 15, 1)}${glow(540, 820, 340, 'gGold', .6)}${place(540, 1330, .44, HANUMAN(t, { look: 2 }))}`, 1 + .03 * mv(t, 99.7, 105.7), 540, 1000),
  // B18 105.93–109.7 a moan from a cell
  t => `${dungeon(t, 16, 1)}${place(400, 1880, .88, HANUMAN(t, { pose: 'relaxed', look: 5 }))}${glow(900, 900, 220, 'gSilver', .25 + .15 * Math.sin(t * 3))}`,
  // B19 109.7–114.93 Hanuman ji breaks the door
  t => { const k = flashAt(t, [110.4], 1.2), [sx, sy] = shake(t, 5 * flashAt(t, [110.4], .5)); return cam(`${dungeon(t, 17, 1)}${doorBurst(t, k)}${place(540, 1880, .95, HANUMAN(t))}`, 1, 540, 1150, sx, sy); },
  // B20 114.93–123.27 Shani Dev hanging, wounded — Hanuman ji's heart melts
  t => `${dungeon(t, 18, .5)}${place(280, 1860, .76, HANUMAN(t, { pose: 'namaste', gada: false, look: 4 }))}${hangShani(t, 770, 520, .62)}`,
  // B21 123.27–131.1 freed — but he cannot stand
  t => `${dungeon(t, 19, .4)}${brokenChains(1720)}${place(290, 1860, .78, HANUMAN(t, { pose: 'relaxed', gada: false, look: 4 }))}<g transform="translate(790,1870) rotate(-7)">${place(0, 0, .74, SHANI(t, { pose: 'relaxed', sword: false, lid: .75, glow: false }))}</g>`,
  // B22 131.1–136 Hanuman ji lifts the mustard oil
  t => cam(`${dungeon(t, 20, .4)}${glow(540, 1380, 380, 'gGold', .6)}${place(540, 1900, 1.0, HANUMAN(t, { pose: 'relaxed', bowl: true, look: 2 }))}`, 1 + .03 * mv(t, 131.2, 135.8), 540, 1350),
  // B23 136–140.63 massages Shani Dev with love, like a son
  t => `${dungeon(t, 21, .4)}${place(300, 1860, .8, HANUMAN(t, { pose: 'relaxed', bowl: true, look: 2 }))}${place(790, 1860, .76, SHANI(t, { pose: 'relaxed', sword: false, lid: .55, glow: false }))}${oilStream(485, 1470, 669, 1290, t, mv(t, 136.3, 137.5))}${healGlow(t, 790, 1300, .35)}`,
  // B24 140.63–147.13 the oil works — pain gone, wounds heal, tears of gratitude
  t => { const k = mv(t, 141, 145); return cam(`${dungeon(t, 22, .4)}${glow(540, 1200, 700 * k, 'gGold', .4 * k)}${place(300, 1860, .8, HANUMAN(t, { pose: 'relaxed', bowl: true, look: 2 }))}${place(790, 1860, .76, SHANI(t, { pose: 'relaxed', sword: false, lid: lerp(.55, .12, k), glow: k > .5 }))}${healGlow(t, 790, 1300, .4 + .6 * k)}`, 1 + .03 * k, 540, 1300); },
  // B25 147.13–156.83 Shani Dev: "हे अंजनी पुत्र…"
  t => `${cosmicNight(t, 23)}${glow(540, 1150, 600, 'gGold', .45)}${place(290, 1860, .78, HANUMAN(t, { pose: 'namaste', gada: false, look: 4 }))}${halo(790, 1170, 200, t, '#8AC0FF')}${place(790, 1860, .76, SHANI(t, { pose: 'namaste', sword: false, look: -3 }))}`,
  // B26 156.83–163.6 the vow — sade sati will never trouble
  t => cam(`${cosmicNight(t, 24)}${halo(540, 1060, 260, t, '#8AC0FF')}${glow(540, 1050, 640, 'gSilver', .55)}${place(540, 1880, .95, SHANI(t))}<g transform="translate(870,1700) scale(.8)">${CROW(t)}</g>`, 1 + .03 * mv(t, 157, 163.4), 540, 1150),
  // B27 163.6–170.67 all troubles removed — devotees at the shrine
  t => cam(`${templeSaturday(t, 25)}${halo(540, 1040, 220, t)}${glow(540, 1100, 520, 'gGold', .55)}${place(540, 1700, .76, HANUMAN(t))}${[...Array(7)].map((_, i) => devotee(110 + i * 143, 1880 + (i % 2) * 20, .46, t, i + 3, { hands: 'namaste' })).join('')}`, 1, 540, 1300),
  // B28 170.67–174.5 the tradition of offering oil began
  t => `${templeSaturday(t, 26)}${glow(540, 1200, 480, 'gGold', .6)}${place(540, 1880, .92, HANUMAN(t, { pose: 'relaxed', bowl: true }))}${petals(t, 27, 14)}`,
  // B29 174.5–183 when Shani weighs heavy — Hanuman ji's refuge
  t => cam(`${divineGold(t)}${halo(300, 1130, 220, t)}${place(300, 1860, .78, HANUMAN(t, { look: 2 }))}${halo(790, 1170, 200, t, '#8AC0FF')}${place(790, 1860, .74, SHANI(t, { pose: 'namaste', sword: false, look: -2 }))}${petals(t, 28, 16)}`, lerp(1.03, 1, mv(t, 174.6, 182.8)), 540, 1300),
  // B30 183–end CTA: echoes frame 1 so the reel loops
  t => `${divineGold(t)}${halo(300, 1110, 230, t)}${place(300, 1860, .8, HANUMAN(t, { pose: 'relaxed', bowl: true, look: 2 }))}${place(790, 1860, .76, SHANI(t, { pose: 'namaste', sword: false }))}${oilStream(485, 1470, 669, 1290, t, 1)}${healGlow(t, 790, 1300, .5)}${petals(t, 29, 18)}`,
];

// Keyword headlines (v6): one per beat, gold highlight word in <b>; optional cream sub-tag
const TITLES = [
  [0, 3.0, 'हनुमान जी को <b>तेल</b> क्यों?'],
  [3.5, 9.7, 'रावण ने <b>उल्टा</b> लटकाया', 'सालों तक अंधेरे में'],
  [10.3, 14.3, 'बचाया सिर्फ <b>तेल</b> से'],
  [14.8, 21.2, '<b>रावण</b> — महा तांत्रिक'],
  [21.8, 27.1, '<b>मेघनाद</b> का जन्म'],
  [27.7, 34.7, '“सुनो हे <b>नवग्रहों</b>!”', 'कुंडली में सिर्फ शुभ'],
  [35.3, 43.1, '“<b>चाल</b> बदल लो!”', 'आकाश फाड़ दूंगा'],
  [43.7, 50.9, 'चरणों में <b>झुको</b>!'],
  [51.4, 54.0, '<b>8</b> ग्रह झुक गए'],
  [54.5, 59.7, 'पर <b>शनि देव</b> नहीं'],
  [60.3, 66.2, 'शनि हुए <b>वक्री</b>', 'मेघनाद की कुंडली'],
  [66.8, 71.4, 'सपना <b>चूर-चूर</b>'],
  [72.0, 76.8, '<b>जंजीरों</b> में जकड़ा'],
  [77.4, 86.6, 'सबसे <b>अंधेरी</b> कोठरी', 'उल्टा लटका दिया'],
  [87.3, 91.8, 'शनि की <b>वक्र दृष्टि</b>', 'सोने की लंका भी राख'],
  [92.4, 99.3, 'सालों की <b>पीड़ा</b>'],
  [99.9, 105.6, '<b>लंका दहन</b>'],
  [106.2, 109.4, 'कराहने की <b>आवाज़</b>'],
  [110.0, 114.6, '<b>हनुमान जी</b> पहुँचे'],
  [115.2, 123.0, 'उल्टे लटके <b>शनि देव</b>', 'घावों से भरे'],
  [123.6, 130.8, '<b>आज़ाद</b>… पर खड़े न हो सके'],
  [131.4, 140.3, '<b>सरसों का तेल</b>', 'एक पुत्र की तरह मालिश'],
  [140.9, 146.8, 'दर्द <b>गायब</b>'],
  [147.4, 156.5, '“हे <b>अंजनी पुत्र</b>”', 'शनि देव का वचन'],
  [157.1, 163.3, '<b>साढ़े साती</b> नहीं सताएगी'],
  [163.9, 170.4, 'सारे <b>कष्ट</b> दूर'],
  [170.9, 174.2, 'तेल चढ़ाने की <b>परंपरा</b>'],
  [174.8, 182.7, 'शनि भारी हो तो — <b>हनुमान जी</b>'],
];
const CTA_AT = 183.3;
function overlay(t) {
  let h = '';
  for (const [a, b, txt, sub] of TITLES) if (t >= a && t < b + 6 / FPS) {
    const p = clamp((t - a) / (8 / FPS)), sc = a === 0 ? 1 : p < .6 ? lerp(.82, 1.06, p / .6) : lerp(1.06, 1, (p - .6) / .4), fade = Math.min(a === 0 ? 1 : p * 1.6, 1 - clamp((t - b) / (6 / FPS)));
    h += `<div class="hl${txt.replace(/<[^>]+>/g, '').length > 18 ? ' small' : ''}" style="opacity:${f(fade)};transform:scale(${f(sc * 100) / 100})">${txt}</div>`;
    if (sub && t >= a + .5) { const q = clamp((t - a - .5) / (8 / FPS)); h += `<div class="tagw" style="opacity:${f(Math.min(q, fade))}"><span class="tag">${sub}</span></div>`; }
  }
  if (t >= CTA_AT) {
    const q = k => clamp((t - CTA_AT - k) / (6 / FPS));
    h += `<div class="hl" style="opacity:${f(q(0))}">कमेंट में लिखें</div>
      <div class="chips"><div class="chip" style="opacity:${f(q(.4))};transform:scale(${f(lerp(.7, 1, q(.4)))})"><i>1</i>जय श्री राम</div><div class="chip" style="opacity:${f(q(1.2))};transform:scale(${f(lerp(.7, 1, q(1.2)))})"><i>2</i>जय शनि देव</div></div>
      <div class="brand" style="opacity:${f(q(2))}">सनातन धरोहर</div>`;
  }
  return h;
}
function frameSVG(t) {
  T = t; UID = 0; const XF = 7 / FPS; let out = '';
  for (let i = 0; i < SHOTS.length; i++) {
    const a = SH[i], b = SH[i + 1];
    if (t >= a - XF / 2 && t < b + XF / 2) { let op = 1; if (i > 0 && t < a + XF / 2) op = clamp((t - (a - XF / 2)) / XF); out += `<g opacity="${f(op * 1000) / 1000}">${SHOTS[i](t)}</g>`; }
  }
  const fadeOut = seg(t, VO_END - .6, VO_END);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs()}${kdefs()}${mdefs()}${skinDefs()}${jdefs()}${shdefs()}${out}<rect width="${W}" height="${H}" fill="url(#vign)"/><rect width="${W}" height="${H}" fill="#000" opacity="${f(fadeOut * 100) / 100}"/></svg>`;
}
window.renderAt = t => { document.getElementById('stage').innerHTML = frameSVG(t); document.getElementById('ov').innerHTML = overlay(t); };
