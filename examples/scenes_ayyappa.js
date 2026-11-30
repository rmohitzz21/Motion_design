// ---------- helpers ----------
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
function stormSky(t, seed = 1, warm = false) {
  const st = once('storm' + seed + warm, () => `<linearGradient id="stg${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${warm ? '#2A0E14' : '#0A0A1E'}"/><stop offset=".5" stop-color="${warm ? '#6A1E1A' : '#26244A'}"/><stop offset="1" stop-color="${warm ? '#B8461E' : '#4A3E6A'}"/></linearGradient><rect width="${W}" height="${H}" fill="url(#stg${seed})"/>
    ${cloudBank(260, warm ? '#3A1214' : '#14142E', .9, seed)}${cloudBank(520, warm ? '#4A1A16' : '#1E1C3E', .85, seed + 1)}${cloudBank(820, warm ? '#5A2418' : '#2A2650', .7, seed + 2)}`);
  return st;
}
function keralaTemple(cx, by, s, t) { // own design: stone base, two sloping copper-gold roofs, lamp row
  return g(`translate(${cx},${by}) scale(${s})`, `${glow(0, -300, 600, 'gGold', .25)}
  <rect x="-380" y="-260" width="760" height="260" fill="#5A4A3E" stroke="#1A120C" stroke-width="3"/>${[-300, -180, 180, 300].map(x => `<rect x="${x - 26}" y="-250" width="52" height="250" fill="#7A6A5A" stroke="#1A120C" stroke-width="2"/>`).join('')}
  <path d="M-110,0 L-110,-180 Q0,-240 110,-180 L110,0Z" fill="#2A1A10"/><path d="M-80,0 L-80,-176 Q0,-220 80,-176 L80,0Z" fill="#FFC85A"/>${glow(0, -100, 220, 'gGold', .8)}
  <path d="M-500,-250 L500,-250 L380,-420 L-380,-420Z" fill="#B87A3A" stroke="#3a1e08" stroke-width="3"/>${[...Array(12)].map((_, i) => `<line x1="${-480 + i * 87}" y1="-252" x2="${-370 + i * 67}" y2="-418" stroke="#7A4A1A" stroke-width="3"/>`).join('')}
  <rect x="-300" y="-520" width="600" height="100" fill="#5A4A3E" stroke="#1A120C" stroke-width="3"/>
  <path d="M-400,-520 L400,-520 L260,-680 L-260,-680Z" fill="url(#gold)" stroke="#5a3606" stroke-width="3"/>${[...Array(9)].map((_, i) => `<line x1="${-380 + i * 95}" y1="-522" x2="${-250 + i * 62}" y2="-678" stroke="#8a5a0c" stroke-width="3"/>`).join('')}
  ${[-1, 0, 1].map(k => `<path d="M${k * 160 - 14},-680 L${k * 160 + 14},-680 L${k * 160 + 6},-760 L${k * 160 - 6},-760Z" fill="url(#gold)"/><circle cx="${k * 160}" cy="-770" r="12" fill="url(#gold)"/>`).join('')}
  ${diyaRow(-360, 360, -262, 16, t, 1.2)}`);
}
function templeSteps(t, seed = 3) {
  let steps = ''; for (let i = 0; i < 9; i++) { const y = 1920 - i * 70, w = 1300 - i * 70; steps += `<path d="M${540 - w / 2},${y} L${540 + w / 2},${y} L${540 + w / 2 - 10},${y - 70} L${540 - w / 2 + 10},${y - 70}Z" fill="${i % 2 ? '#6A5E54' : '#7A6E62'}" stroke="#2A2018" stroke-width="2"/><rect x="${540 - w / 2 + 10}" y="${y - 70}" width="${w - 20}" height="10" fill="#9A8E80"/>`; }
  return `${stormSky(t, seed)}${keralaTemple(540, 1290, .9, t)}${steps}`;
}
function fortress(t) {
  return `${stormSky(t, 7, true)}${once('fort', () => { let s = ''; [[120, 760, 120], [300, 600, 140], [540, 380, 200], [780, 600, 140], [960, 760, 120]].forEach(([x, top, w]) => { s += `<path d="M${x - w / 2},1500 L${x - w / 2},${top + 80} L${x},${top} L${x + w / 2},${top + 80} L${x + w / 2},1500Z" fill="#0C0A12" stroke="#2A1A20" stroke-width="3"/>`; for (let y = top + 140; y < 1400; y += 120) s += `<rect x="${x - 10}" y="${y}" width="20" height="40" rx="10" fill="#FF3A1A" opacity=".75"/>`; }); return s + `<rect x="0" y="1480" width="${W}" height="440" fill="#120C14"/>`; })}
    <path d="M330,1500 L330,980 Q540,860 750,980 L750,1500Z" fill="#1A1218" stroke="#5A1A1A" stroke-width="5"/>${[360, 450, 540, 630, 720].map(x => `<path d="M${x - 16},${x === 540 ? 900 : 950} L${x},${x === 540 ? 840 : 900} L${x + 16},${x === 540 ? 900 : 950}Z" fill="#3A1A1A"/>`).join('')}
    <rect x="360" y="1300" width="360" height="60" fill="#2A1A1E"/>${glow(540, 1200, 400, 'gFire', .35)}`;
}
function cliffStorm(t) {
  return `${stormSky(t, 11)}${once('cliff', () => `<path d="M0,1500 L200,1380 L380,1460 L560,1360 L760,1450 L1080,1380 L1080,1920 L0,1920Z" fill="#14122A"/><path d="M200,1920 L320,1560 Q540,1500 760,1560 L880,1920Z" fill="#2A2438" stroke="#0A0814" stroke-width="3"/><path d="M320,1560 Q540,1500 760,1560 Q540,1540 320,1560Z" fill="#4A4060"/>`)}`;
}
function heavens(t, seed = 21) {
  return `${once('hev' + seed, () => `<linearGradient id="hv${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A2A7A"/><stop offset=".5" stop-color="#C88AC8"/><stop offset="1" stop-color="#FFD8A0"/></linearGradient><rect width="${W}" height="${H}" fill="url(#hv${seed})"/>`)}
    ${glow(540, 700, 800, 'gGold', .55)}${[...Array(12)].map((_, i) => { const a = -90 + (i - 5.5) * 12 + Math.sin(t * .3) * 2; return `<path d="M540,700 L${f(540 + 2000 * Math.cos((a - 2) * Math.PI / 180))},${f(700 + 2000 * Math.sin((a - 2) * Math.PI / 180))} L${f(540 + 2000 * Math.cos((a + 2) * Math.PI / 180))},${f(700 + 2000 * Math.sin((a + 2) * Math.PI / 180))}Z" fill="#FFF6D0" opacity=".06"/>`; }).join('')}
    ${cloudBank(1500, '#FFF2E8', .85, seed)}${cloudBank(1640, '#F8DCD0', .9, seed + 1)}`;
}
function battlefield(t, seed = 31) {
  let fires = ''; [[120, 1520], [420, 1580], [860, 1540], [980, 1620], [660, 1640]].forEach(([x, y], i) => { const fl = Math.sin(t * 9 + i) * 8; fires += `${glow(x, y - 40, 140, 'gFire', .8)}<path d="M${x - 40},${y} Q${x - 30 + fl},${y - 90} ${x},${y - 150 - fl} Q${x + 30 - fl},${y - 90} ${x + 40},${y}Z" fill="#FF7A1A" opacity=".9"/><path d="M${x - 20},${y} Q${x - 10},${y - 60} ${x},${y - 90} Q${x + 10},${y - 60} ${x + 20},${y}Z" fill="#FFE07a"/>`; });
  let smoke = ''; for (let i = 0; i < 6; i++) { const x = ((i * 220 + t * 18) % 1400) - 150, y = 900 + (i % 3) * 120 - (t * 10 % 200); smoke += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="260" ry="90" fill="#2A1414" opacity=".35"/>`; }
  return `${stormSky(t, seed, true)}${once('bf' + seed, () => { let s = `<path d="M0,1400 L1080,1400 L1080,1920 L0,1920Z" fill="#2A1612"/><path d="M0,1400 Q540,1360 1080,1400" stroke="#5A2A1A" stroke-width="4" fill="none"/>`;
      [[160, 1420, -12], [330, 1440, 8], [760, 1430, -6], [920, 1450, 10]].forEach(([x, y, a]) => { s += `<g transform="translate(${x},${y}) rotate(${a})"><line x1="0" y1="0" x2="0" y2="-300" stroke="#3A2A1A" stroke-width="8"/><path d="M0,-300 L90,-280 L70,-240 L90,-200 L0,-210Z" fill="#8A1A14" stroke="#3A0A08" stroke-width="2"/></g>`; });
      [[250, 1720], [700, 1760], [480, 1820]].forEach(([x, y]) => { s += `<ellipse cx="${x}" cy="${y}" rx="70" ry="22" fill="#6A5A3A" stroke="#2A1A0A" stroke-width="3" transform="rotate(-12,${x},${y})"/><circle cx="${x}" cy="${y}" r="12" fill="#C8A040"/>`; }); return s; })}
    ${smoke}${fires}`;
}
function templeHall(t) {
  return `${once('hall', () => { let s = `<linearGradient id="hallg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A1A10"/><stop offset=".6" stop-color="#8A4A1E"/><stop offset="1" stop-color="#4A2410"/></linearGradient><rect width="${W}" height="${H}" fill="url(#hallg)"/>`;
      [[60, 1.2], [260, .8], [820, .8], [1020, 1.2]].forEach(([x, k]) => { s += `<rect x="${x - 45 * k}" y="0" width="${90 * k}" height="1600" fill="url(#goldH)" stroke="#3a1e08" stroke-width="3"/>${[300, 900, 1450].map(y => `<rect x="${x - 60 * k}" y="${y}" width="${120 * k}" height="30" fill="url(#gold)"/>`).join('')}`; });
      s += `<path d="M0,1600 L1080,1600 L1080,1920 L0,1920Z" fill="#C8A878"/>`; for (let i = 0; i < 6; i++) s += `<line x1="0" y1="${1600 + i * 55}" x2="1080" y2="${1600 + i * 55}" stroke="#8A6A4A" stroke-width="2"/>`; return s; })}
    ${[[260, 1500], [820, 1500]].map(([x, y], i) => `${glow(x, y - 30, 110 + Math.sin(t * 7 + i) * 8, 'gFire', .9)}<path d="M${x - 22},${y} Q${x},${y + 20} ${x + 22},${y}Z" fill="url(#gold)"/><path d="M${x},${y - 4} Q${x - 9},${y - 24} ${x},${y - 46} Q${x + 9},${y - 24} ${x},${y - 4}Z" fill="#FFE07a"/>`).join('')}`;
}
function sunriseCliff(t) {
  return `${once('sun', () => `<linearGradient id="sung" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A2A6A"/><stop offset=".4" stop-color="#C8607A"/><stop offset=".62" stop-color="#FFB25A"/><stop offset="1" stop-color="#FFE0A0"/></linearGradient><rect width="${W}" height="${H}" fill="url(#sung)"/>`)}
    ${glow(540, 1180, 600, 'gFire', .7)}<circle cx="540" cy="1200" r="130" fill="#FFF0C0"/>
    ${once('sunm', () => `<path d="M0,1250 L180,1120 L360,1220 L560,1100 L760,1210 L940,1120 L1080,1200 L1080,1920 L0,1920Z" fill="#5A3A5A"/><path d="M0,1400 L240,1300 L520,1380 L800,1290 L1080,1380 L1080,1920 L0,1920Z" fill="#3A2440"/>
      <path d="M100,1920 L250,1560 Q540,1500 830,1560 L980,1920Z" fill="#2A1A2A" stroke="#120812" stroke-width="3"/><path d="M250,1560 Q540,1500 830,1560 Q540,1540 250,1560Z" fill="#6A4A5A"/>`)}`;
}
function shrine(t) {
  return `${once('shr', () => { let s = `<linearGradient id="shg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A0A06"/><stop offset=".6" stop-color="#6A2410"/><stop offset="1" stop-color="#2A0A04"/></linearGradient><rect width="${W}" height="${H}" fill="url(#shg)"/>`;
      for (let i = 0; i < 9; i++) { const y = 1920 - i * 46, w = 1000 - i * 50; s += `<rect x="${540 - w / 2}" y="${y - 46}" width="${w}" height="46" fill="${i % 2 ? '#C8962A' : '#E8B23A'}" stroke="#5a3606" stroke-width="2"/>`; }
      return s; })}
    ${[[120, 1300], [960, 1300], [220, 1450], [860, 1450]].map(([x, y], i) => `${glow(x, y - 30, 120 + Math.sin(t * 7 + i) * 8, 'gFire', .95)}<path d="M${x - 24},${y} Q${x},${y + 22} ${x + 24},${y}Z" fill="url(#gold)"/><path d="M${x},${y - 4} Q${x - 10},${y - 26} ${x},${y - 50} Q${x + 10},${y - 26} ${x},${y - 4}Z" fill="#FFE07a"/><rect x="${x - 6}" y="${y}" width="12" height="${1920 - y}" fill="url(#goldH)"/>`).join('')}
    ${petals(t, 40, 14)}`;
}
function oceanWave(t) {
  const k = seg(t, 56.9, 59.5), crest = lerp(1500, 700, easeOut(k)), curl = lerp(0, 1, k);
  return `${stormSky(t, 51, true)}<rect x="0" y="1300" width="${W}" height="620" fill="#1A0E2A"/>
    <path d="M-100,1920 L-100,${f(crest + 300)} C200,${f(crest)} 500,${f(crest - 120)} ${f(760 + curl * 60)},${f(crest - 60)} C${f(900 + curl * 40)},${f(crest - 30)} ${f(940 + curl * 30)},${f(crest + 120)} ${f(860 + curl * 20)},${f(crest + 160)} C${f(980)},${f(crest + 200)} 1180,${f(crest + 300)} 1180,1920Z" fill="#2A1E4E" stroke="#120A2A" stroke-width="3"/>
    <path d="M200,${f(crest + 40)} C420,${f(crest - 80)} 640,${f(crest - 110)} ${f(760 + curl * 60)},${f(crest - 60)}" stroke="#FFFFFF" stroke-width="18" fill="none" opacity=".75" stroke-linecap="round"/>
    ${particles(t, 52, 40, '#FFFFFF', [300, crest - 200, 1000, crest + 200], 60, 5)}${glow(540, crest, 600, 'kRedAura', .9)}`;
}
// big hands meeting (union shot)
function handsMeet(t, k) {
  const L1 = reskin(`${cap(-300, 1010, lerp(200, 430, k), 990, 34, 24, 'url(#kSkin)')}${handAbhaya(0, 0, 0, 0).slice(0, 0)}`, 'shiv');
  const hm = reskin(`<g transform="translate(${f(lerp(260, 486, k))},982) rotate(90)">${handAbhaya(0, 0, 1.25, 0)}</g>`, 'shiv');
  const R1 = reskin(`${cap(1380, 1010, lerp(880, 650, k), 990, 30, 22, 'url(#kSkin)')}${[.8, .86].map(q => `<circle cx="${f(lerp(1380, lerp(880, 650, k), q))}" cy="${f(lerp(1010, 990, q))}" r="26" fill="none" stroke="url(#kGold)" stroke-width="6"/>`).join('')}`, 'fair');
  const hf = reskin(`<g transform="translate(${f(lerp(820, 594, k))},982) rotate(-90) scale(-1,1)">${handAbhaya(0, 0, 1.15, 0)}</g>`, 'fair');
  return L1 + hm + R1 + hf;
}

// ---------- shots ----------
const SH = [0, 4.9, 15.25, 20.4, 28.9, 35.7, 49.4, 53.65, 56.8, 62.5, 71.8, 77.5, 82.25, 90.1, 95.2, 102.7, 105.95, 110.3, 116.0, 123.0, 127.8, 132.1, 138.4, 144.5, 147.3, 156.1, 160.3, 166.43];
const SHOTS = [
  t => cam(`${templeSteps(t)}${twinkle(t, 2, 0, [0, 0, 1, 1])}<g transform="translate(0,0)">${place(330, 1820, .62, MAHADEV(t, { look: 3 }))}${place(760, 1820, .66, VISHNU(t, { look: -3 }))}</g>${rain(t, 3, 50, .25)}${bolt(880, 0, 760, 520, 4, 6, flashAt(t, [2.2]))}<rect width="${W}" height="${H}" fill="#fff" opacity="${f(flashAt(t, [2.2]) * .25)}"/>`, 1, 540, 1200),
  t => { const k = mv(t, 5.3, 7.5); return cam(`${templeSteps(t)}${place(300, 1820, .62, MAHADEV(t, { look: 3 }))}${place(790, 1820, .66, VISHNU(t, { look: -3 }))}
    ${glow(545, 1180, 360 * k, 'gGold', k)}<circle cx="545" cy="1180" r="${f(190 * k)}" fill="none" stroke="#FFE08A" stroke-width="8" opacity="${f(k)}"/><g opacity="${f(k * .9)}">${place(545, 1340, .26, `<g filter="url(#blur6)">${BALAYYAPPA(t).replace(/url\(#k[A-Za-z_]+\)/g, '#FFE8A0').replace(/#[0-9A-Fa-f]{6}/g, '#FFE8A0')}</g>`)}</g>${rain(t, 3, 40, .2)}`, 1 + .04 * mv(t, 5, 15), 540, 1180); },
  t => cam(`${fortress(t)}${place(540, 1560, .74, MAHISHI(t, { pose: 'stand' }))}${rain(t, 8, 40, .2)}${bolt(140, 0, 260, 600, 9, 5, flashAt(t, [17.2]))}`, 1, 540, 1000),
  t => { const up = mv(t, 20.6, 28.6); return `<g transform="translate(0,${f(up * 40)})">${cliffStorm(t)}</g><g transform="translate(0,${f(up * 70)})">${place(540, 1590, .62, MAHISHI(t, { pose: 'oneLeg' }))}</g>${rain(t, 12, 90, .35)}${bolt(220, 0, 380, 900, 13, 7, flashAt(t, [22.6, 26.9]))}${bolt(900, 0, 780, 700, 14, 6, flashAt(t, [24.4]))}<rect width="${W}" height="${H}" fill="#E8E8FF" opacity="${f(flashAt(t, [22.6, 26.9]) * .25)}"/>`; },
  t => { const rise = easeOut(seg(t, 29.0, 32.5)); return `${heavens(t)}<rect x="${f(540 - 160 * rise)}" y="0" width="${f(320 * rise)}" height="1700" fill="#FFF8E0" opacity="${f(.35 * rise)}"/>${glow(540, 1100, 500, 'gWhite', rise * .8)}${place(540, lerp(2100, 1520, rise), .78, BRAHMA(t))}${petals(t, 22, 12)}`; },
  t => cam(`${heavens(t, 23)}${place(700, 1300, .62, BRAHMA(t))}${place(300, 1840, .58, MAHISHI(t, { pose: 'kneel' }))}`, 1 + .04 * mv(t, 35.8, 49.2), 520, 1300),
  t => cam(`${fortress(t)}<rect width="${W}" height="${H}" fill="#000" opacity=".3"/>${place(540, 2150, 1.05, MAHISHI(t, { pose: 'stand' }))}`, 1, 540, 960),
  t => { const gl = seg(t, 54.0, 55.6); return cam(`${heavens(t, 25)}${place(540, 2050, 1.2, BRAHMA(t))}${glow(355, 1290, 300 * gl, 'gWhite', gl)}`, 1, 540, 1000); },
  t => { const [sx, sy] = shake(t, 10 * seg(t, 57.5, 58.2) * (1 - seg(t, 59.5, 62))); return cam(oceanWave(t), 1, 540, 960, sx, sy); },
  t => { const p = mv(t, 62.6, 71.6); return cam(`${battlefield(t)}<g transform="translate(${f(lerp(60, -60, p))},0)"><ellipse cx="640" cy="1650" rx="120" ry="34" fill="#6A6A7A" stroke="#2A2A3A" stroke-width="4" transform="rotate(-8,640,1650)"/><circle cx="640" cy="1650" r="20" fill="#C8A040"/><path d="M500,1700 l60,-30 l20,20 l-50,30Z" fill="#5A5A6A"/><path d="M760,1690 l40,-50 l18,10 l-36,54Z" fill="#5A5A6A"/>${place(520, 1700, .74, MAHISHI(t, { pose: 'stand' }))}</g>`, 1, 540, 1000); },
  t => { let dv = ''; [[200, 1840], [380, 1880], [560, 1850], [740, 1890], [900, 1850]].forEach(([x, y], i) => dv += place(x, y, .28, DEVA(t + i, { pose: 'namaste' }))); return cam(`${battlefield(t, 33)}${place(540, 1500, 1.0, MAHISHI(t, { pose: 'raise', roar: Math.max(0, Math.sin((t - 72) * 2)) * .8 }))}<rect width="${W}" height="${H}" fill="#000" opacity=".15"/>${dv}`, 1, 540, 1200); },
  t => { let dv = ''; [[180, 1880], [380, 1910], [700, 1910], [900, 1880]].forEach(([x, y], i) => dv += place(x, y, .3, DEVA(t + i, { pose: 'namaste' }))); return cam(`${templeSteps(t, 5)}${place(320, 1620, .5, MAHADEV(t, { look: 2 }))}${place(760, 1620, .54, VISHNU(t, { look: -2 }))}${dv}`, 1 + .04 * mv(t, 77.6, 82.1), 540, 1400); },
  t => { const k = seg(t, 84.6, 88.4), sw = Math.sin(k * Math.PI); let swirl = ''; for (let i = 0; i < 26; i++) { const an = i * .55 + t * 5, rr = (180 + (i % 5) * 50) * (1 - k * .3); swirl += sparkle(540 + Math.cos(an) * rr, 1100 + Math.sin(an) * rr * 1.3, .55, sw, '#FFE48A'); }
    return `${templeHall(t)}${glow(540, 1100, 520, 'gGold', .5 + sw * .5)}${place(540, 1720, .64, VISHNU(t), 1 - seg(t, 86.0, 87.2))}${place(lerp(540, 600, seg(t, 87.5, 90)), 1720, .66, MOHINI(t), seg(t, 86.2, 87.4))}${swirl}`; },
  t => { const k = mv(t, 90.4, 92.4), pil = seg(t, 92.2, 93.6); return `${heavens(t, 27)}${place(270, 1780, .56, MAHADEV(t, { look: 4 }))}${place(820, 1780, .6, MOHINI(t))}<rect width="${W}" height="${H}" fill="#2A1A4A" opacity=".25"/>
    ${handsMeet(t, k)}<rect x="${f(540 - 70 * pil)}" y="0" width="${f(140 * pil)}" height="1920" fill="#FFFFFF" opacity="${f(.85 * pil)}" filter="url(#blur20)"/>${glow(540, 980, 700 * pil, 'gWhite', pil)}${glow(540, 980, 400 * pil, 'gGold', pil * .7)}`; },
  t => { const k = seg(t, 95.4, 98.5), walk = seg(t, 98.5, 102.5); return `${heavens(t, 29)}${glow(540, 1150, 700, 'gGold', .5)}<circle cx="540" cy="1150" r="${f(lerp(20, 330, easeOut(k)))}" fill="#FFF4C8" opacity="${f(.9 - walk * .4)}"/>${glow(540, 1150, 500 * k, 'gWhite', k)}
    ${place(540, lerp(1500, 1640, walk), lerp(.36, .44, walk), BALAYYAPPA(t), seg(t, 97.5, 99))}${particles(t, 30, 26, '#FFF2C8', [100, 600, 980, 1700], 20, 3)}`; },
  t => `${shrine(t)}${place(540, 1480, 1.2, MURTI())}`,
  t => { const z = lerp(1.05, 1, mv(t, 106, 110.2)); return cam(`${heavens(t, 31)}<g opacity=".55">${place(280, 1700, 1.25, MAHADEV(t, { look: 2 }))}${place(820, 1700, 1.25, VISHNU(t, { look: -2, chakra: false }))}</g>${cloudBank(1150, '#FFF0E4', .95, 33)}${cloudBank(1300, '#FBE2D6', .95, 34)}${glow(540, 1500, 360, 'gGold', .7)}${place(540, 1800, .42, BALAYYAPPA(t))}`, z, 540, 1300); },
  t => `${sunriseCliff(t)}${place(540, 1600, .74, AYYAPPA(t))}${particles(t, 35, 20, '#FFE6B0', [0, 600, W, 1600], 10, 2.5)}`,
  t => { const p = mv(t, 116.2, 122.8), ax = lerp(180, 360, seg(t, 116, 123)); return cam(`${battlefield(t, 37)}<g transform="translate(${f(lerp(80, -80, p))},0)">${place(800, 1660, 1.0, MAHISHI(t, { pose: 'stand' }))}${place(ax, 1820, .44, AYYAPPA(t, { look: 3 }))}</g>`, 1, 540, 1000); },
  t => { let dv = ''; [[150, 1600], [330, 1640], [540, 1600], [750, 1640], [930, 1600]].forEach(([x, y], i) => dv += place(x, y, .36, DEVA(t + i, { pose: 'namaste' }))); return `${heavens(t, 39)}${dv}${cloudBank(1620, '#FFF2E8', .95, 41)}`; },
  t => cam(`${battlefield(t, 43)}<rect width="${W}" height="${H}" fill="#000" opacity=".2"/>${place(540, 2160, 1.05, MAHISHI(t, { pose: 'stand', roar: Math.max(0, Math.sin((t - 128) * 1.6)) }))}`, 1, 540, 960),
  t => cam(`${battlefield(t, 45)}${place(540, 2080, 1.25, AYYAPPA(t))}`, 1 + .04 * mv(t, 132.2, 138.3), 540, 900),
  t => { const hit = seg(t, 140.0, 140.3), on = t > 140 && t < 144.4; return `${battlefield(t, 47)}<rect width="${W}" height="${H}" fill="#0A0418" opacity=".35"/>${place(470, 1840, .9, AYYAPPA(t))}${on ? bolt(800, 0, 642, 1840 - 1240 * .9, 48 + Math.floor(t * 6), 8, .7 + .3 * Math.sin(t * 30)) : ''}${on ? glow(642, 1840 - 1240 * .9, 160, 'gWhite', .9) : ''}<rect width="${W}" height="${H}" fill="#fff" opacity="${f((1 - hit) * (t > 140 ? .35 : 0))}"/>`; },
  t => { const k = easeOut(seg(t, 144.6, 145.8)), fl = Math.max(0, 1 - Math.abs(t - 145.9) / .5), [sx, sy] = shake(t, 12 * fl); return cam(`${battlefield(t, 49)}${place(800, 1700, .9, MAHISHI(t, { pose: 'stand' }))}<g transform="translate(${f(lerp(200, 600, k))},${f(lerp(1820, 1520, Math.sin(k * Math.PI * .9)))}) rotate(${f(k * 18)}) scale(.62)">${AYYAPPA(t)}</g>${glow(700, 1200, 900 * fl, 'gGold', fl)}${glow(700, 1200, 400 * fl, 'gWhite', fl)}`, 1, 540, 960, sx, sy); },
  t => { const up = mv(t, 147.5, 155.9), soul = seg(t, 150.5, 155.5); let lights = ''; for (let i = 0; i < 14; i++) { const ph = (soul * 1.4 + i / 14) % 1; lights += sparkle(760 + Math.sin(i * 2 + t) * 60, 1400 - ph * 900, .5, Math.sin(ph * Math.PI) * soul, '#FFF6D8'); }
    return `<g transform="translate(0,${f(up * 50)})">${battlefield(t, 51)}</g><rect width="${W}" height="${H}" fill="#FFE0A0" opacity="${f(.12 + .1 * soul)}"/><g transform="translate(0,${f(up * 80)})">${place(330, 1740, .66, AYYAPPA(t, { look: 3 }))}${place(780, 1780, .5, MAHISHI(t, { pose: 'kneel', calm: soul > .3 }))}${glow(780, 1200, 300 * soul, 'gWhite', soul)}${lights}</g>`; },
  t => `${shrine(t)}${place(540, 1480, 1.2, MURTI())}${petals(t, 55, 10)}`,
  t => { const z = lerp(1.05, 1, mv(t, 160.4, 166.2)); return cam(`${heavens(t, 57)}${glow(540, 1000, 700, 'gGold', .7)}${place(320, 1760, .64, MAHADEV(t, { look: 3 }))}${place(770, 1760, .68, VISHNU(t, { look: -3 }))}${petals(t, 58, 22)}`, z, 540, 1100); },
];

// ---------- captions ----------
const TITLES = [[15.6, 18.6, 'महिषी'], [41.3, 49.2, 'ब्रह्मा जी का वरदान', 'केवल <b>शिव</b> और <b>विष्णु</b> का <b>पुत्र</b> ही वध कर सके', 42.4], [85.0, 89.6, 'मोहिनी रूप'], [106.1, 110.1, 'हरिहरपुत्र अयप्पा'], [144.6, 147.2, 'महिषी का अंत'], [163.5, 166.43, 'स्वामीये शरणम् अय्यप्पा']];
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
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs()}${kdefs()}${mdefs()}${skinDefs()}${out}<rect width="${W}" height="${H}" fill="url(#vign)"/></svg>`;
}
window.renderAt = t => { document.getElementById('stage').innerHTML = frameSVG(t); document.getElementById('ov').innerHTML = overlay(t); };
