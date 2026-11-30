const cam = (c, z = 1, cx = 540, cy = 960, dx = 0, dy = 0) => `<g transform="translate(${f(cx + dx)},${f(cy + dy)}) scale(${f(z * 10000) / 10000}) translate(${-cx},${-cy})">${c}</g>`;
const mv = (t, a, b) => ease(seg(t, a, b)); // eased camera progress
const aura = (x, y, r, id, op = .8) => glow(x, y, r, id, op);

const SH = [0, 8.68, 13.53, 18.2, 29.23, 33.79, 38.06, 43.85, 49.4, 55.51, 58.78, 63.73, 66.85];

function shot1(t) { // Ujjain night: crane up river → shikhara, then push-in on door
  const up = mv(t, .3, 6.0), off = lerp(780, 0, up), z = 1 + .04 * mv(t, 6.0, 8.6);
  const temple = mahakalTemple(600, 1650, .62, 'night', t);
  const world = `<g transform="translate(0,${f(off * .4)})">${nightSky(1, [250, 330, 100], 2700)}${twinkle(t, 3, 14, [0, 0, W, 1200])}</g>
    ${cityRow(1660, 11, '#1A1236', '#FFC86A', .9, 300)}${temple}${cityRow(1700, 12, '#120C26', '#FFB45A', 1.1, 160).replace(/<rect x="(\d+\.?\d*)" y="([\d.]+)" width="([\d.]+)"/g, (m, x, y, w) => (+x > 330 && +x < 860) ? '<rect x="-999" y="0" width="0"' : m)}
    <path d="M0,1700 L1080,1700 L1080,1720 L0,1720Z" fill="#2A2048"/><path d="M0,1720 L1080,1720 L1080,1745 L0,1745Z" fill="#1E1638"/><path d="M0,1745 L1080,1745 L1080,1770 L0,1770Z" fill="#160F2C"/>
    ${diyaRow(30, 1050, 1716, 26, t, 1)}${diyaRow(60, 1020, 1742, 22, t, 1.1)}
    ${river(1770, 2700, t, temple + cityRow(1660, 11, '#1A1236', '#FFC86A', .9, 300))}
    <g transform="translate(0,${f(-off * .15)})">${floatingDiyas(t, 1800, 2700, 16, 5)}</g>`;
  return cam(`<g transform="translate(0,${f(-off)})">${world}</g>`, z, 600, 1575 - 0);
}
function shot2(t) { // trishul & chakra meet in a yantra
  const beam = mv(t, 9.1, 10.6), burst = Math.sin(clamp((t - 10.4) / 2.8) * Math.PI);
  return `${nightSky(2, [0, 0, 0])}${glow(540, 960, 760, 'gMist', .6)}${yantra(t, 540, 960, 470)}${twinkle(t, 6, 18, [0, 0, W, H])}
  ${aura(290, 960, 360, 'gSilver', .9)}${trishul(290, 760, 1340, 1.25)}
  ${chakraDisc(t, 790, 930, 120, 1)}
  <line x1="290" y1="610" x2="${f(lerp(290, 540, beam))}" y2="${f(lerp(610, 960, beam))}" stroke="#CFE6FF" stroke-width="10" stroke-linecap="round" opacity=".9"/>
  <line x1="790" y1="930" x2="${f(lerp(790, 540, beam))}" y2="${f(lerp(930, 960, beam))}" stroke="#FFE08A" stroke-width="10" stroke-linecap="round" opacity=".9"/>
  ${glow(540, 960, 80 + 200 * burst, 'gWhite', burst)}${sparkle(540, 960, 2.4 * burst, burst)}${particles(t, 8, 30, '#FFF2C8', [0, 0, W, H], 14, 2.5)}`;
}
function deitySky(t, extra = '') { return `${nightSky(3, [900, 300, 70])}${twinkle(t, 9, 16, [0, 0, W, 1100])}${cloudBank(1520, '#2E2060', .9, 5)}${cityRow(1920, 21, '#100A22', '#FFB45A', 1, 220)}${diyaRow(0, 1080, 1905, 30, t, .8)}${extra}`; }
function shot3(t) {
  const z = 1 + .03 * mv(t, 13.6, 18.1);
  return cam(`${deitySky(t)}${aura(300, 900, 420, 'gSilver', .85)}${aura(780, 900, 420, 'gGold', .8)}${cloudBank(1490, '#5A4A9A', .55, 6)}
  ${place(300, 1500, .78, mahadev(t, { look: 3 }))}${place(780, 1500, .78, krishna(t, { look: -3 }))}${particles(t, 10, 24, '#FFF2C8', [0, 300, W, 1500], 12, 2.5)}`, z, 540, 1000);
}
function shot4(t) { // creation handed over: pan from Mahadev to Krishna following the orb
  const pan = mv(t, 20.6, 26.4), dx = -1080 * pan, S = 1.42;
  const p0 = [540 + 300 * S, 2250 - 766 * S], p1 = [1620 - 300 * S, 2250 - 766 * S];
  const k = mv(t, 20.6, 26.4), ox = lerp(p0[0], p1[0], k), oy = lerp(p0[1], p1[1], k) - Math.sin(k * Math.PI) * 220, born = seg(t, 18.9, 20.0), recv = seg(t, 26.3, 27.4);
  let trail = ''; if (k > 0 && k < 1) for (let i = 1; i <= 10; i++) { const kk = Math.max(0, k - i * .02); trail += glow(lerp(p0[0], p1[0], kk), lerp(p0[1], p1[1], kk) - Math.sin(kk * Math.PI) * 220, 60 - i * 4, 'gWhite', .7 - i * .06); }
  const orbR = 46 * born * (1 - recv * .6);
  const orb = orbR > 0 ? `${glow(ox, oy, orbR * 4, 'gWhite', .9)}<circle cx="${f(ox)}" cy="${f(oy)}" r="${f(orbR)}" fill="#F4F6FF"/><g transform="translate(${f(ox)},${f(oy)}) rotate(${f(t * 40)})" opacity=".8"><ellipse rx="${f(orbR * 1.6)}" ry="${f(orbR * .45)}" fill="none" stroke="#9CC6F4" stroke-width="3"/><ellipse rx="${f(orbR * 1.6)}" ry="${f(orbR * .45)}" fill="none" stroke="#FFD866" stroke-width="3" transform="rotate(60)"/>${twinkle(t, 12, 6, [-orbR, -orbR, orbR, orbR])}</g>` : '';
  const sky = `<g transform="translate(${f(-dx * .5)},0)">${nightSky(4, [200, 300, 64])}<g transform="translate(1080,0)">${nightSky(5, [0, 0, 0])}</g></g>`;
  const world = `${sky}${cloudBank(1700, '#2E2060', .9, 7)}<g transform="translate(1080,0)">${cloudBank(1700, '#2E2060', .9, 8)}</g>
    ${aura(540, 1150, 520, 'gSilver', .8)}${aura(1620, 1150, 520, 'gGold', .7 + .3 * recv)}
    ${place(540, 2250, S, mahadev(t, { pose: 'offer', look: 4 }))}
    <g transform="translate(1620,2250) scale(${S})">${vishnuGlow(recv)}</g>
    ${place(1620, 2250, S, krishna(t, { pose: t > 25.4 ? 'receive' : 'down', look: -4 }))}
    ${trail}${orb}${recv > 0 ? glow(p1[0], p1[1], 120, 'gWhite', recv * .8) : ''}`;
  return `<g transform="translate(${f(dx)},0)">${world}</g>`;
}
function shot5(t) { // silver palki leaves the gate, dolly back
  const k = mv(t, 29.3, 33.7), bz = lerp(1.04, 1, k), pz = lerp(.93, .98, k), bob = Math.abs(Math.sin(t * 3.2)) * 8;
  const bg = cam(`${nightSky(6, [880, 260, 60])}${mahakalTemple(540, 1500, .9, 'night', t)}<rect x="0" y="1500" width="${W}" height="420" fill="#1E1438"/>${diyaRow(0, 1080, 1520, 24, t, 1.1)}`, bz, 540, 1200);
  const grp = `<g transform="translate(540,${f(1360 - bob)}) scale(${pz}) translate(-540,0)">
    ${place(300, 1000 * .62 + 0, .62, bearer(t, { pose: 'carry', seed: 1 }))}${place(780, 620, .62, bearer(t, { pose: 'carryR', seed: 2 }))}
    <g transform="translate(540,0) scale(.95)">${palkiFront(t, 'mahakal')}</g></g>`;
  return `${bg}${place(90, 1950, .5, torchBearer(t, { seed: 3 }))}${flipX(990, place(990, 1950, .5, torchBearer(t, { seed: 5 })))}${grp}${petals(t, 14, 16, [0, 0, W, 1500])}`;
}
const flipX = (x, c) => `<g transform="translate(${2 * x},0) scale(-1,1)">${c}</g>`;
function shot6(t) { // high-angle procession to Gopal Mandir
  const track = mv(t, 33.9, 36.0), off = lerp(320, 0, track), z = 1 + .04 * mv(t, 36.0, 37.95);
  const r = rng(61); let houses = '', crowd = '';
  for (let i = 0; i < 9; i++) { const k = i / 8, y = lerp(2150, 1080, k), s = lerp(1.1, .42, k), xl = lerp(-40, 330, k), xr = lerp(1120, 750, k), w = 220 * s, h = 260 * s;
    houses += `<rect x="${f(xl - w)}" y="${f(y - h)}" width="${f(w)}" height="${f(h)}" fill="#2A1E4A" stroke="#120A26" stroke-width="2"/><path d="M${f(xl - w - 10 * s)},${f(y - h)} L${f(xl - w / 2)},${f(y - h - 70 * s)} L${f(xl + 10 * s)},${f(y - h)}Z" fill="#3A2A60"/>${[.25, .6].map(a => `<rect x="${f(xl - w * a - 14 * s)}" y="${f(y - h * .7)}" width="${f(26 * s)}" height="${f(36 * s)}" fill="#FFC86A"/>`).join('')}
      <rect x="${f(xr)}" y="${f(y - h)}" width="${f(w)}" height="${f(h)}" fill="#2A1E4A" stroke="#120A26" stroke-width="2"/><path d="M${f(xr - 10 * s)},${f(y - h)} L${f(xr + w / 2)},${f(y - h - 70 * s)} L${f(xr + w + 10 * s)},${f(y - h)}Z" fill="#3A2A60"/>${[.25, .6].map(a => `<rect x="${f(xr + w * a)}" y="${f(y - h * .7)}" width="${f(26 * s)}" height="${f(36 * s)}" fill="#FFC86A"/>`).join('')}
      ${lightString(xl, y - h - 30 * s, xr, y - h - 30 * s, 40 * s, 16, t, i)}`; }
  for (let i = 0; i < 40; i++) { const k = r(), y = lerp(2100, 1120, k), s = lerp(.62, .22, k), side = i % 2, x = side ? lerp(1000, 720, k) - r() * 60 * s : lerp(80, 360, k) + r() * 60 * s; crowd += devotee(x, y, s, t, i); }
  const pk = seg(t, 33.8, 38.0), py = lerp(1900, 1320, pk), ps = lerp(.36, .2, pk);
  const grp = `<g transform="translate(540,${f(py)}) scale(${ps})">${place(-240, 620, .62, bearer(t, { pose: 'carry', seed: 1 }))}${place(240, 620, .62, bearer(t, { pose: 'carryR', seed: 2 }))}${palkiFront(t, 'mahakal')}</g>`;
  const fw = [[34.1, 260, 360, '#FFD866'], [34.9, 820, 300, '#FF8AB0'], [35.8, 420, 220, '#9CC6F4'], [36.6, 700, 380, '#FFD866'], [37.3, 300, 300, '#B8FF8A']].map(([t0, x, y, c]) => firework(t, x, y, t0, c)).join('');
  const world = `${nightSky(7, [0, 0, 0], 2300)}${fw}<path d="M0,1100 L1080,1100 L1080,2300 L0,2300Z" fill="#1A1230"/>
    <path d="M330,1080 L750,1080 L1180,2300 L-100,2300Z" fill="#3A2E4E"/><path d="M500,1080 L580,1080 L640,2300 L440,2300Z" fill="#C8301A" opacity=".55"/>
    ${gopalMandir(540, 1090, .5, t)}${houses}${crowd}${grp}${petals(t, 15, 18, [0, 800, W, 2300])}`;
  return cam(`<g transform="translate(0,${f(-off)})">${world}</g>`, z, 540, 1040);
}
function shot7(t) { // inside Gopal Mandir → crane up to divine layer
  const place1 = mv(t, 38.4, 40.0), crane = mv(t, 40.4, 42.4), off = lerp(1480, 0, crane), ex = mv(t, 42.4, 43.7);
  // interior (world y 1560..3400)
  const muk = [330, 2700], mur = [760, 2850];
  const gBil = place1 < 1 ? g(`translate(${f(lerp(900, mur[0], place1))},${f(lerp(3000, mur[1] - 240 * 1.35, place1))}) scale(${f(lerp(.8, .62, place1))})`, garland(0, 90, 150, 'bilva')) : g(`translate(${mur[0]},${mur[1] - 260 * 1.35}) scale(.62)`, garland(0, 90, 150, 'bilva'));
  const gTul = place1 < 1 ? g(`translate(${f(lerp(160, muk[0], place1))},${f(lerp(3000, muk[1] - 120, place1))}) scale(${f(lerp(.8, .9, place1))})`, garland(0, 100, 160, 'tulsi')) : g(`translate(${muk[0]},${muk[1] - 120}) scale(.9)`, garland(0, 100, 160, 'tulsi'));
  const interior = `<rect x="0" y="1560" width="${W}" height="1840" fill="#3A2A4A"/>
    <path d="M0,1560 L1080,1560 L1080,1640 L0,1640Z" fill="#E8E2D6"/>${[0, 270, 540, 810].map(x => `<path d="M${x},1640 Q${x + 135},1760 ${x + 270},1640" fill="none" stroke="#E8E2D6" stroke-width="18"/>`).join('')}
    <rect x="0" y="1640" width="${W}" height="1760" fill="url(#marble)" opacity=".18"/>${glow(540, 2500, 900, 'gGold', .45)}
    <path d="M0,3000 L1080,3000 L1080,3400 L0,3400Z" fill="#E6DED0"/>${[...Array(6)].map((_, i) => `<line x1="0" y1="${3000 + i * 70}" x2="1080" y2="${3000 + i * 70}" stroke="#B8AE9C" stroke-width="2"/>`).join('')}
    <path d="M580,2900 L580,2360 Q760,2200 940,2360 L940,2900Z" fill="url(#silverH)" stroke="#6E7888" stroke-width="4"/><path d="M610,2900 L610,2380 Q760,2250 910,2380 L910,2900Z" fill="#4A1020"/>
    <rect x="560" y="2880" width="400" height="50" fill="url(#silver)" stroke="#6E7888" stroke-width="3"/>
    ${g(`translate(${mur[0]},${mur[1]}) scale(1.35)`, gopalMurti(1))}
    <rect x="150" y="2880" width="360" height="60" rx="10" fill="url(#silver)" stroke="#6E7888" stroke-width="3"/><rect x="190" y="2830" width="280" height="56" fill="#7A0E1E" stroke="#4a0a10" stroke-width="2"/>
    ${g(`translate(${muk[0]},${muk[1] - 20}) scale(1.0)`, mukhauta(1))}
    ${gBil}${gTul}${diyaRow(120, 960, 3060, 10, t, 1.3)}
    ${place(110, 3420, .6, priest(t, place1 < 1 ? 'offerR' : 'namaste', 6))}${place(970, 3420, .6, priest(t, place1 < 1 ? 'offerL' : 'namaste', 7))}`;
  // divine layer (world y 0..1560)
  const mS = .72, MX = 300, KX = 780, FY = 1300;
  const neckM = [MX, FY - 830 * mS], neckK = [KX, FY - 830 * mS];
  const handM = [MX + 290 * mS, FY - 780 * mS], handK = [KX - 290 * mS, FY - 780 * mS];
  const gB = ex < 1 ? g(`translate(${f(lerp(handM[0], neckK[0], ex))},${f(lerp(handM[1], neckK[1], ex) - Math.sin(ex * Math.PI) * 80)}) scale(${f(mS * lerp(.6, 1, ex))})`, garland(0, 92, 200, 'bilva')) : '';
  const gT = ex < 1 ? g(`translate(${f(lerp(handK[0], neckM[0], ex))},${f(lerp(handK[1], neckM[1], ex) - Math.sin(ex * Math.PI) * 80)}) scale(${f(mS * lerp(.6, 1, ex))})`, garland(0, 92, 200, 'tulsi')) : '';
  const sky = `${nightSky(8, [540, 260, 80], 1700)}${twinkle(t, 14, 14, [0, 0, W, 900])}${aura(MX, 950, 380, 'gSilver', .85)}${aura(KX, 950, 380, 'gGold', .8)}${cloudBank(1330, '#4A3A8A', .7, 9)}
    ${place(MX, FY, mS, mahadev(t, { pose: ex < 1 ? 'giveL' : 'down', look: 3, garland: ex >= 1 ? 'tulsi' : '' }))}${place(KX, FY, mS, krishna(t, { pose: ex < 1 ? 'giveR' : 'down', look: -3, garland: ex >= 1 ? 'bilva' : 'vaij' }))}${gB}${gT}${petals(t, 16, 14, [0, 0, W, 1500])}`;
  const outside = gopalMandir(540, 2160, 1.1, t);
  return `<g transform="translate(0,${f(-off)})">${sky}${outside}${interior}</g>`;
}
function priest(t, pose, seed) {
  const P = pose === 'offerR' ? 'giveL' : pose === 'offerL' ? 'giveR' : 'namaste';
  return humanFront(t, { skin: 'url(#fair)', dhoti: 'url(#white)', shawl: 'url(#redCloth)', earring: false, tilak: 'u', seed, pose: P, chest: mala(-830, 50, 14), hair: '#2a2420', smile: .5 });
}
function shot8(t) { // dawn: Gopal ji's palki returns to Mahakal
  const k = seg(t, 43.9, 48.6), x = lerp(1180, 700, k), z = 1 + .03 * mv(t, 46.6, 49.3);
  let birds = ''; for (let i = 0; i < 6; i++) { const bx = ((t * 40 + i * 170) % 1300) - 100, by = 420 + (i % 3) * 60 + Math.sin(t * 2 + i) * 10, w = Math.sin(t * 8 + i) * 8; birds += `<path d="M${f(bx - 16)},${f(by - w)} Q${f(bx - 8)},${f(by - 8)} ${f(bx)},${f(by)} Q${f(bx + 8)},${f(by - 8)} ${f(bx + 16)},${f(by - w)}" stroke="#2a1430" stroke-width="3" fill="none"/>`; }
  return cam(`<rect width="${W}" height="${H}" fill="url(#skyDawn)"/>${glow(540, 1300, 700, 'gFire', .55)}<circle cx="540" cy="1330" r="120" fill="#FFE6A8" opacity=".85"/>${birds}
    ${cityRow(1500, 31, '#2A1830', '#FFB45A', 1, 260)}${mahakalTemple(540, 1560, .68, 'dawn', t)}<rect x="0" y="1560" width="${W}" height="360" fill="#2A1A2E"/>
    <path d="M0,1600 L1080,1600" stroke="#5A3A4E" stroke-width="3"/>${diyaRow(0, 1080, 1590, 22, t, .9)}
    <g transform="translate(${f(x)},1690)">${palkiSide(t, .55, 'gopal')}</g>${particles(t, 17, 20, '#FFE6B0', [0, 600, W, 1600], 10, 2.5)}`, z, 540, 1480);
}
function shot9(t) { // bhasm aarti: tulsi leaf settles on the Shivling
  const fall = seg(t, 49.6, 53.0), z = 1 + .03 * mv(t, 53.0, 55.4);
  const ly = lerp(260, 1080, easeOut(fall)), lx = 540 + Math.sin(fall * 9) * 90 * (1 - fall), rot = Math.sin(fall * 9) * 40 * (1 - fall), gl = seg(t, 52.8, 54.0);
  const lamp = (x) => { let s = `<rect x="${x - 10}" y="900" width="20" height="660" fill="url(#goldH)"/><path d="M${x - 70},1560 L${x + 70},1560 L${x + 40},1500 L${x - 40},1500Z" fill="url(#gold)" stroke="#5a3606" stroke-width="2"/>`;
    [[0, 900], [-60, 1020], [60, 1020], [-90, 1160], [90, 1160]].forEach(([dx, y], i) => { const fl = Math.sin(t * 11 + i + x) * 3; s += `${glow(x + dx, y - 20, 70, 'gFire', .85)}<path d="M${x + dx - 22},${y} Q${x + dx},${y + 18} ${x + dx + 22},${y}Z" fill="url(#gold)" stroke="#5a3606" stroke-width="1.5"/><path d="M${x + dx},${y - 2} Q${x + dx - 7},${y - 18} ${x + dx + fl},${y - 36} Q${x + dx + 7},${y - 18} ${x + dx},${y - 2}Z" fill="#FFE07a"/>`; if (dx) s += `<line x1="${x}" y1="${y + 10}" x2="${x + dx}" y2="${y + 4}" stroke="url(#goldH)" stroke-width="6"/>`; });
    return s; };
  const walls = once('sanctum', () => { let s = `<rect width="${W}" height="${H}" fill="#1A1210"/>`; for (let y = 0; y < H; y += 70) for (let x = (y / 70) % 2 ? -60 : 0; x < W; x += 120) s += `<rect x="${x + 2}" y="${y + 2}" width="116" height="66" rx="4" fill="#2A1E18"/>`; return s + `<path d="M0,1560 L1080,1560 L1080,1920 L0,1920Z" fill="#120C08"/>`; });
  return cam(`${walls}${glow(540, 1200, 700, 'gFire', .35)}${lamp(150)}${lamp(930)}
    <line x1="540" y1="0" x2="540" y2="560" stroke="url(#goldH)" stroke-width="4"/><path d="M470,560 Q540,520 610,560 L590,680 Q540,700 490,680Z" fill="url(#goldH)" stroke="#5a3606" stroke-width="3"/><path d="M470,560 Q540,600 610,560" stroke="#5a3606" stroke-width="2" fill="none"/>
    ${g('translate(540,1460) scale(1.05)', shivling(1, gl * .9))}
    ${tulsiLeaf(lx, ly, 1.1, rot + (fall >= 1 ? 0 : 0), gl)}
    <g filter="url(#blur6)">${particles(t, 18, 40, '#E8E4DC', [0, 300, W, 1700], 8, 6)}</g>${glow(540, 900, 600, 'gMist', .35)}`, z, 540, 1180);
}
function shot10(t) { // on the lotus, pull-out
  const z = lerp(1.05, 1, mv(t, 55.6, 58.7));
  return cam(`${nightSky(9, [0, 0, 0])}${twinkle(t, 19, 20, [0, 0, W, H])}${glow(540, 1000, 820, 'gWhite', .45)}${aura(400, 1000, 380, 'gSilver', .8)}${aura(680, 1000, 380, 'gGold', .75)}
    <g transform="translate(540,1470)">${lotusSeat(t, 560)}</g>${place(400, 1440, .72, mahadev(t, { look: 3, garland: 'tulsi' }))}${place(680, 1440, .72, krishna(t, { look: -3, garland: 'bilva' }))}${petals(t, 20, 26)}`, z, 540, 1050);
}
function shot11(t) { // light merges into one white ring; devotees look up
  const up = mv(t, 58.9, 63.6), m = mv(t, 59.4, 61.6);
  const sx = lerp(420, 540, m), gx = lerp(660, 540, m), rr = lerp(170, 340, m), cy = 720;
  const ringS = `<circle cx="${f(sx)}" cy="${cy}" r="${f(rr)}" fill="none" stroke="#9CC6F4" stroke-width="${f(10 - m * 4)}" opacity="${f(1 - m)}"/>`, ringG = `<circle cx="${f(gx)}" cy="${cy}" r="${f(rr)}" fill="none" stroke="#FFD866" stroke-width="${f(10 - m * 4)}" opacity="${f(1 - m)}"/>`;
  const ringW = `${glow(540, cy, rr * 1.6, 'gWhite', m * .7)}<circle cx="540" cy="${cy}" r="${f(rr)}" fill="none" stroke="#FFFFFF" stroke-width="12" opacity="${f(m)}"/><circle cx="540" cy="${cy}" r="${f(rr + 24)}" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="${f(m * .6)}" stroke-dasharray="4 14"/>`;
  let fg = ''; [[90, 1780], [300, 1720], [520, 1800], [740, 1730], [960, 1790]].forEach(([x, y], i) => fg += devoteeBack(x, y, 1.15, t, i));
  let mid = ''; for (let i = 0; i < 12; i++) mid += devoteeBack(40 + i * 92, 1560 + (i % 2) * 30, .55, t, i + 10);
  return `<g transform="translate(0,${f(up * 30)})">${nightSky(10, [140, 260, 50])}${twinkle(t, 21, 16, [0, 0, W, 1200])}</g>
    <g transform="translate(0,${f(up * 70)})">${aura(420, 720, 300, 'gSilver', .8 * (1 - m * .5))}${aura(660, 720, 300, 'gGold', .8 * (1 - m * .5))}<g transform="translate(540,995)">${lotusSeat(t, 320)}</g>
    ${place(470, 980, .42, mahadev(t, { look: 3, garland: 'tulsi' }))}${place(610, 980, .42, krishna(t, { look: -3, garland: 'bilva' }))}${ringS}${ringG}${ringW}${petals(t, 22, 20, [0, 0, W, 1400])}</g>
    <g transform="translate(0,${f(up * 110)})">${cityRow(1620, 41, '#120A24', '#FFB45A', .9, 200)}${mid}</g><g transform="translate(0,${f(up * 160)})">${fg}</g>`;
}
function shot12(t) {
  return `${nightSky(11, [270, 420, 120])}${twinkle(t, 23, 14, [0, 0, W, 1100])}${cityRow(1600, 51, '#1A1236', '#FFC86A', .9, 280)}${mahakalTemple(560, 1640, .66, 'night', t)}
    <rect x="0" y="1640" width="${W}" height="80" fill="#1E1638"/>${diyaRow(20, 1060, 1660, 26, t, 1)}${river(1720, 1920, t, '')}${floatingDiyas(t, 1730, 1920, 8, 9)}`;
}
const SHOTS = [shot1, shot2, shot3, shot4, shot5, shot6, shot7, shot8, shot9, shot10, shot11, shot12];

// ---------- captions ----------
const TITLES = [[8.95, 13.3, 'हरिहर मिलन', 'कार्तिक मास की वैकुंठ चतुर्दशी', 10.0], [35.6, 37.95, 'गोपाल मंदिर'], [65.6, 66.85, 'सनातन धरोहर']];
const CAPS = [ // [a,b,html,y]
  [14.0, 17.85, '<b>हर</b> = शिव · <b>हरि</b> = विष्णु', 1440],
  [22.7, 28.85, '<b>सृष्टि</b> का भार श्री <b>हरि</b> को', 1480],
  [29.6, 33.55, 'चाँदी की पालकी में बाबा <b>महाकाल</b>', 330],
  [38.5, 43.6, '<b>बिल्व</b> पत्र <svg class="ar" viewBox="0 0 60 40"><path d="M6,13 L50,13 M40,4 L52,13 L40,22 M54,27 L10,27 M20,18 L8,27 L20,36" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg> <b>तुलसी</b> दल', 1470],
  [59.2, 63.5, '<b>एकता</b> और समरसता का संदेश', 1300],
];
function overlay(t) {
  let h = '';
  for (const [a, b, txt, second, a2] of TITLES) if (t >= a && t < b + 8 / FPS) {
    const rev = clamp((t - a) / (12 / FPS)), fade = 1 - clamp((t - b) / (8 / FPS));
    h += `<div class="tband" style="opacity:${fade}"></div><div class="title" style="opacity:${fade};clip-path:inset(0 ${f((1 - rev) * 100)}% 0 0)">${txt}</div>`;
    if (second && t >= a2) { const p = clamp((t - a2) / (6 / FPS)); h += `<div class="cap" style="top:412px;opacity:${f(p * fade * 100) / 100};transform:translate(-50%,-50%) scale(${f(lerp(.92, 1, easeOut(p)) * 1000) / 1000})">${second}</div>`; }
  }
  for (const [a, b, txt, y] of CAPS) if (t >= a && t < b + 8 / FPS) {
    const p = clamp((t - a) / (6 / FPS)), fade = 1 - clamp((t - b) / (8 / FPS));
    h += `<div class="cap" style="top:${y}px;opacity:${f(p * fade * 100) / 100};transform:translate(-50%,-50%) scale(${f(lerp(.92, 1, easeOut(p)) * 1000) / 1000})">${txt}</div>`;
  }
  if (t >= 63.95 && t < 65.6) { // date card
    const p = clamp((t - 63.95) / (8 / FPS)), fade = 1 - clamp((t - 65.27) / (8 / FPS));
    h += `<div class="card" style="opacity:${f(p * fade * 100) / 100};transform:translate(-50%,-50%) scale(${f(lerp(.92, 1, easeOut(p)) * 1000) / 1000})"><div class="c1">वैकुंठ चतुर्दशी</div><div class="c2">23</div><div class="c3">नवंबर 2026</div><div class="c4">सोमवार</div></div>`;
  }
  return h;
}
function frameSVG(t) {
  T = t; const XF = 7 / FPS; let out = '';
  for (let i = 0; i < SHOTS.length; i++) {
    const a = SH[i], b = SH[i + 1];
    if (t >= a - XF / 2 && t < b + XF / 2) { let op = 1; if (i > 0 && t < a + XF / 2) op = clamp((t - (a - XF / 2)) / XF); out += `<g opacity="${f(op * 1000) / 1000}">${SHOTS[i](t)}</g>`; }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs()}${out}<rect width="${W}" height="${H}" fill="url(#vign)"/></svg>`;
}
window.renderAt = t => { document.getElementById('stage').innerHTML = frameSVG(t); document.getElementById('ov').innerHTML = overlay(t); };
