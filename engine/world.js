// ---------- skies ----------
function nightSky(seed = 1, moon = [820, 330, 110], h = H) {
  return once('sky' + seed + moon.join() + h, () => {
    const r = rng(seed); let st = '';
    for (let i = 0; i < 160; i++) st += `<circle cx="${f(r() * W)}" cy="${f(r() * h * .75)}" r="${f(.6 + r() * 2.1)}" fill="#EEF0FF" opacity="${f(.3 + r() * .7)}"/>`;
    const [mx, my, mr] = moon;
    return `<rect width="${W}" height="${h}" fill="url(#skyNight)"/>${st}
    ${mr ? `${glow(mx, my, mr * 4.2, 'gWhite', .55)}<circle cx="${mx}" cy="${my}" r="${mr}" fill="#F6F2E6"/><circle cx="${mx - mr * .3}" cy="${my - mr * .2}" r="${mr * .18}" fill="#E2DCCB"/><circle cx="${mx + mr * .25}" cy="${my + mr * .3}" r="${mr * .13}" fill="#E2DCCB"/><circle cx="${mx + mr * .35}" cy="${my - mr * .35}" r="${mr * .09}" fill="#E6E0D0"/>` : ''}
    ${[...Array(5)].map((_, i) => `<ellipse cx="${f(r() * W)}" cy="${f(200 + r() * h * .4)}" rx="${f(220 + r() * 200)}" ry="${f(26 + r() * 20)}" fill="#8A7AC8" opacity=".12"/>`).join('')}`;
  });
}
function twinkle(t, seed, n, area) { const r = rng(seed); let s = ''; for (let i = 0; i < n; i++) { const x = lerp(area[0], area[2], r()), y = lerp(area[1], area[3], r()), ph = r() * 6; s += sparkle(x, y, .28 + r() * .2, Math.max(0, Math.sin(t * 1.8 + ph)), '#F4F6FF'); } return s; }
function cloudBank(y, col = '#3A2A6A', op = .8, seed = 4) {
  return once('cb' + y + col + seed, () => { const r = rng(seed); let s = ''; for (let i = 0; i < 9; i++) s += `<ellipse cx="${f(i * 140 - 40 + r() * 40)}" cy="${f(y + r() * 40)}" rx="${f(150 + r() * 80)}" ry="${f(60 + r() * 30)}" fill="${col}"/>`; return `<g opacity="${op}">${s}</g>`; });
}

// ---------- Ujjain ----------
function cityRow(base, seed, col, win, sc = 1, hMax = 260) {
  return once('city' + base + seed + col + sc, () => {
    const r = rng(seed); let s = '', x = -30;
    while (x < W + 40) {
      const w = (70 + r() * 90) * sc, h = (90 + r() * hMax) * sc, top = base - h;
      s += `<rect x="${f(x)}" y="${f(top)}" width="${f(w)}" height="${f(h + 400)}" fill="${col}"/>`;
      if (r() > .55) s += `<path d="M${f(x - 6)},${f(top)} L${f(x + w / 2)},${f(top - 26 * sc)} L${f(x + w + 6)},${f(top)}Z" fill="${col}"/>`;
      if (r() > .8) s += `<path d="M${f(x + w * .3)},${f(top)} Q${f(x + w / 2)},${f(top - 60 * sc)} ${f(x + w * .7)},${f(top)}Z" fill="${col}"/>`;
      for (let yy = top + 16 * sc; yy < base - 14 * sc; yy += 30 * sc) for (let xx = x + 10 * sc; xx < x + w - 14 * sc; xx += 24 * sc) if (r() > .55) s += `<rect x="${f(xx)}" y="${f(yy)}" width="${f(10 * sc)}" height="${f(14 * sc)}" rx="2" fill="${win}" opacity="${f(.55 + r() * .45)}"/>`;
      x += w + r() * 10;
    }
    return s;
  });
}
function lightString(x1, y1, x2, y2, sag, n, t, seed = 0) {
  let s = `<path d="M${x1},${y1} Q${(x1 + x2) / 2},${(y1 + y2) / 2 + sag * 2} ${x2},${y2}" stroke="#2a1a10" stroke-width="2" fill="none"/>`;
  for (let i = 0; i <= n; i++) { const k = i / n, x = lerp(x1, x2, k), y = lerp(y1, y2, k) + Math.sin(k * Math.PI) * sag; const on = .6 + .4 * Math.sin(t * 4 + i * 1.7 + seed); s += `<circle cx="${f(x)}" cy="${f(y)}" r="5" fill="#FFD27A" opacity="${f(on)}"/>`; }
  return s;
}
function diyaRow(x1, x2, y, n, t, s = 1) {
  let o = ''; for (let i = 0; i <= n; i++) { const x = lerp(x1, x2, i / n), fl = Math.sin(t * 9 + i * 2.1) * 2;
    o += `${glow(x, y - 14 * s, 34 * s, 'gFire', .85)}<path d="M${f(x - 12 * s)},${f(y)} Q${f(x)},${f(y + 10 * s)} ${f(x + 12 * s)},${f(y)}Z" fill="#B5651D"/><path d="M${f(x)},${f(y - 2 * s)} Q${f(x - 5 * s)},${f(y - 12 * s)} ${f(x + fl * s * .3)},${f(y - 22 * s)} Q${f(x + 5 * s)},${f(y - 12 * s)} ${f(x)},${f(y - 2 * s)}Z" fill="#FFE07a"/>`; }
  return o;
}
// Mahakal temple: own design — tall curved shikhara with clustered minor spires, a domed mandapa and a lit arched door
function mahakalTemple(cx, by, s = 1, mode = 'night', t = 0) {
  const st = mode === 'dawn' ? '#2E1C36' : 'url(#stoneN)', edge = mode === 'dawn' ? '#E89A6A' : '#8A7AC8';
  const spire = (x, b, w, h, fill) => `<path d="M${x - w / 2},${b} C${x - w * .55},${b - h * .55} ${x - w * .22},${b - h * .9} ${x},${b - h} C${x + w * .22},${b - h * .9} ${x + w * .55},${b - h * .55} ${x + w / 2},${b}Z" fill="${fill}" stroke="#0a0614" stroke-width="3"/>
    ${[.18, .34, .5, .64, .78].map(k => `<path d="M${f(x - w * (.5 - k * .32))},${f(b - h * k)} Q${x},${f(b - h * k + 8)} ${f(x + w * (.5 - k * .32))},${f(b - h * k)}" stroke="${edge}" stroke-width="2.5" fill="none" opacity=".45"/>`).join('')}
    <path d="M${x + w * .06},${b - h * .95} C${x + w * .3},${b - h * .7} ${x + w * .42},${b - h * .4} ${x + w * .46},${b}" stroke="${edge}" stroke-width="4" fill="none" opacity=".55"/>
    <ellipse cx="${x}" cy="${b - h}" rx="${w * .13}" ry="${w * .05}" fill="${fill}" stroke="#0a0614" stroke-width="2"/><path d="M${x - w * .03},${b - h - 4} l${w * .03},${-w * .12} l${w * .03},${w * .12}Z" fill="url(#gold)"/>`;
  const flagW = Math.sin(t * 3) * 10;
  return g(`translate(${cx},${by}) scale(${s})`, `
  ${glow(0, -380, 700, mode === 'dawn' ? 'gFire' : 'gGold', mode === 'dawn' ? .25 : .18)}
  ${spire(-300, -330, 150, 330, st)}${spire(300, -330, 150, 330, st)}${spire(-170, -440, 190, 470, st)}${spire(170, -440, 190, 470, st)}
  ${spire(0, -470, 300, 760, st)}
  <line x1="0" y1="-1290" x2="0" y2="-1420" stroke="#2a1a10" stroke-width="5"/><path d="M0,-1420 Q60,${-1408 - flagW} 120,-1396 L0,-1366Z" fill="#FF7A1A"/>
  <path d="M-420,-330 L-420,-470 Q-300,-520 -210,-470 L-210,-330Z M420,-330 L420,-470 Q300,-520 210,-470 L210,-330Z" fill="${st}" stroke="#0a0614" stroke-width="3"/>
  <path d="M-460,0 L-460,-330 L460,-330 L460,0Z" fill="${st}" stroke="#0a0614" stroke-width="3"/>
  ${[-380, -290, -200, 200, 290, 380].map(x => `<rect x="${x - 18}" y="-310" width="36" height="300" fill="#140e26" opacity=".6"/><rect x="${x - 10}" y="-250" width="20" height="40" rx="10" fill="${mode === 'dawn' ? '#FFB05A' : '#FFC85A'}" opacity=".85"/>`).join('')}
  <path d="M-480,-330 L480,-330 L460,-366 L-460,-366Z" fill="#241a3e" stroke="#0a0614" stroke-width="2"/>
  <path d="M-110,0 L-110,-200 Q0,-300 110,-200 L110,0Z" fill="#1a0e08"/><path d="M-84,0 L-84,-196 Q0,-270 84,-196 L84,0Z" fill="#FFC85A"/>${glow(0, -120, 260, 'gGold', .85)}
  <path d="M-520,0 L520,0 L560,46 L-560,46Z" fill="#1a1230"/><path d="M-560,46 L560,46 L600,92 L-600,92Z" fill="#140e26"/>
  ${lightString(-460, -366, 0, -470, 40, 14, t)}${lightString(0, -470, 460, -366, 40, 14, t, 2)}${lightString(-150, -905, 150, -905, 20, 8, t, 4)}`);
}
function river(top, bottom, t, reflectFn) {
  let shim = ''; for (let i = 0; i < 26; i++) { const y = top + 20 + i * (bottom - top) / 26, w = 40 + (i % 5) * 30, x = 540 + Math.sin(t * 1.4 + i * 1.7) * 40 + ((i * 97) % 300) - 150; shim += `<rect x="${f(x - w)}" y="${f(y)}" width="${f(w * 2)}" height="3" rx="1.5" fill="#F4F0FF" opacity="${f(.25 + .3 * Math.abs(Math.sin(t * 2 + i)))}"/>`; }
  return `<rect x="0" y="${top}" width="${W}" height="${bottom - top}" fill="url(#water)"/>${reflectFn ? `<g opacity=".28" transform="translate(0,${2 * top}) scale(1,-1)">${reflectFn}</g>` : ''}${shim}`;
}
function floatingDiyas(t, top, bottom, n, seed) {
  const r = rng(seed); let s = '';
  for (let i = 0; i < n; i++) { const y = lerp(top + 40, bottom - 30, r()), sc = .6 + (y - top) / (bottom - top) * 1.2, x = ((r() * W + t * (8 + r() * 10)) % (W + 80)) - 40;
    s += `${glow(x, y - 14 * sc, 50 * sc, 'gFire', .9)}<path d="M${f(x - 14 * sc)},${f(y)} Q${f(x)},${f(y + 12 * sc)} ${f(x + 14 * sc)},${f(y)}Z" fill="#C06A1E"/><path d="M${f(x)},${f(y - 2)} Q${f(x - 5 * sc)},${f(y - 12 * sc)} ${f(x)},${f(y - 24 * sc)} Q${f(x + 5 * sc)},${f(y - 12 * sc)} ${f(x)},${f(y - 2)}Z" fill="#FFE07a"/><ellipse cx="${f(x)}" cy="${f(y + 18 * sc)}" rx="${f(18 * sc)}" ry="${f(4 * sc)}" fill="#FFB43A" opacity=".35"/>`; }
  return s;
}

// ---------- cosmic yantra (own design, not a sunburst) ----------
function yantra(t, cx, cy, R) {
  const a = t * 5; let petals = '', petals2 = '';
  for (let i = 0; i < 16; i++) petals += `<path d="M0,${-R * .62} C${R * .1},${-R * .75} ${R * .1},${-R * .9} 0,${-R * .98} C${-R * .1},${-R * .9} ${-R * .1},${-R * .75} 0,${-R * .62}Z" fill="#3A2470" stroke="#C9A2FF" stroke-width="2" transform="rotate(${i * 22.5})" opacity=".85"/>`;
  for (let i = 0; i < 8; i++) petals2 += `<path d="M0,${-R * .36} C${R * .12},${-R * .44} ${R * .12},${-R * .56} 0,${-R * .6} C${-R * .12},${-R * .56} ${-R * .12},${-R * .44} 0,${-R * .36}Z" fill="#5A3A9A" stroke="#FFE08A" stroke-width="2" transform="rotate(${i * 45 + 22.5})"/>`;
  const tri = (up, r, col) => `<path d="M0,${up ? -r : r} L${f(r * .866)},${up ? r / 2 : -r / 2} L${f(-r * .866)},${up ? r / 2 : -r / 2}Z" fill="none" stroke="${col}" stroke-width="3"/>`;
  return `<g transform="translate(${cx},${cy})">
  <g transform="rotate(${f(a)})"><circle r="${R}" fill="none" stroke="#7A5AC8" stroke-width="3" stroke-dasharray="2 10"/><circle r="${R * 1.06}" fill="none" stroke="#5A3A9A" stroke-width="2"/>${petals}</g>
  <g transform="rotate(${f(-a * 1.5)})">${petals2}${tri(true, R * .32, '#9CC6F4')}${tri(false, R * .32, '#FFD866')}</g>
  <circle r="${R * .14}" fill="none" stroke="#FFF6D8" stroke-width="3"/></g>`;
}
function chakraDisc(t, cx, cy, R, power = 1) {
  const a = t * 120; let teeth = 'M';
  for (let i = 0; i < 64; i++) { const an = i * Math.PI / 32, rr = i % 2 ? R : R * .86; teeth += `${f(Math.cos(an) * rr)},${f(Math.sin(an) * rr)} `; }
  return `${glow(cx, cy, R * 3, 'gGold', .9 * power)}<g transform="translate(${f(cx)},${f(cy)}) rotate(${f(a)})"><path d="${teeth}Z" fill="url(#gold)" stroke="#7a4806" stroke-width="2"/><circle r="${R * .78}" fill="#E8A82A" stroke="#7a4806" stroke-width="2"/><circle r="${R * .64}" fill="none" stroke="#FFF2B0" stroke-width="3" stroke-dasharray="6 8"/>
  ${[...Array(8)].map((_, i) => `<path d="M0,0 L${f(R * .62 * Math.cos(i * Math.PI / 4))},${f(R * .62 * Math.sin(i * Math.PI / 4))}" stroke="#8a5a0c" stroke-width="6"/>`).join('')}<circle r="${R * .24}" fill="url(#gold)" stroke="#7a4806" stroke-width="2"/><circle r="${R * .11}" fill="#FFF8D8"/></g>`;
}

// ---------- palki ----------
function palkiFront(t, kind = 'mahakal') { // base centre at 0,0 (pole height); kind: mahakal (silver, red canopy) / gopal (gold, saffron canopy)
  const metal = kind === 'mahakal' ? 'url(#silver)' : 'url(#gold)', metalH = kind === 'mahakal' ? 'url(#silverH)' : 'url(#goldH)', can = kind === 'mahakal' ? 'url(#redCloth)' : 'url(#saffron)';
  const sway = Math.sin(t * 3.2) * 6;
  let fr = ''; for (let i = 0; i < 9; i++) fr += `<path d="M${-230 + i * 57},-520 l14,40 l14,-40Z" fill="url(#gold)" stroke="#6a4208" stroke-width="1.5" transform="rotate(${f(sway * .3)},${-216 + i * 57},-520)"/>`;
  return `<rect x="-330" y="-20" width="660" height="40" rx="18" fill="${metalH}" stroke="#3a3a46" stroke-width="3"/>
  <circle cx="-330" cy="0" r="26" fill="${metal}" stroke="#3a3a46" stroke-width="3"/><circle cx="330" cy="0" r="26" fill="${metal}" stroke="#3a3a46" stroke-width="3"/>
  <path d="M-250,-20 L-230,-80 L230,-80 L250,-20Z" fill="${metal}" stroke="#3a3a46" stroke-width="3"/>
  ${[-180, -90, 0, 90, 180].map(x => `<circle cx="${x}" cy="-50" r="11" fill="#c0182a" stroke="url(#gold)" stroke-width="3"/>`).join('')}
  <rect x="-210" y="-470" width="420" height="390" fill="#3A0A14" opacity=".9"/>
  ${[-210, 210].map(x => `<rect x="${x - 16}" y="-480" width="32" height="400" rx="10" fill="${metalH}" stroke="#3a3a46" stroke-width="2.5"/>${[-440, -340, -240, -140].map(y => `<rect x="${x - 22}" y="${y}" width="44" height="14" rx="6" fill="${metal}" stroke="#3a3a46" stroke-width="1.5"/>`).join('')}`).join('')}
  <path d="M-200,-470 Q-100,-430 0,-470 Q100,-430 200,-470" stroke="url(#gold)" stroke-width="6" fill="none"/>
  ${kind === 'mahakal' ? g('translate(0,-230) scale(.95)', mukhauta(1)) : g('translate(0,-90) scale(.9)', gopalMurti(1))}
  ${garland(-430, 190, 70)}
  <path d="M-270,-470 Q-260,-620 0,-700 Q260,-620 270,-470Z" fill="${can}" stroke="#4a0a10" stroke-width="3"/>
  <path d="M-200,-560 Q0,-640 200,-560 M-140,-630 Q0,-680 140,-630" stroke="url(#gold)" stroke-width="5" fill="none"/>
  ${[-150, -50, 50, 150].map(x => `<path d="M${x},-520 l10,-24 l10,24 l-10,10Z" fill="url(#gold)"/>`).join('')}
  <path d="M-270,-470 L270,-470 L270,-500 L-270,-500Z" fill="url(#goldH)" stroke="#6a4208" stroke-width="2"/>${fr}
  <path d="M-20,-700 L20,-700 L10,-760 L-10,-760Z" fill="url(#gold)" stroke="#6a4208" stroke-width="2"/><circle cx="0" cy="-772" r="16" fill="url(#gold)" stroke="#6a4208" stroke-width="2"/>`;
}
function palkiSide(t, s, kind = 'gopal') { // small side-view procession group, moving left; ground at 0
  const metal = kind === 'mahakal' ? 'url(#silverH)' : 'url(#goldH)', can = kind === 'mahakal' ? 'url(#redCloth)' : 'url(#saffron)';
  const man = (x, ph) => { const st = Math.sin(t * 5 + ph) * 14; return `<line x1="${x}" y1="-80" x2="${x - st}" y2="0" stroke="#1a120c" stroke-width="14" stroke-linecap="round"/><line x1="${x}" y1="-80" x2="${x + st}" y2="0" stroke="#1a120c" stroke-width="14" stroke-linecap="round"/><path d="M${x - 22},-80 L${x - 18},-180 L${x + 18},-180 L${x + 22},-80Z" fill="url(#white)" stroke="#2a1a10" stroke-width="2"/><circle cx="${x}" cy="-200" r="18" fill="#B98058"/><path d="M${x - 20},-204 Q${x},-232 ${x + 20},-204Z" fill="url(#saffron)"/>`; };
  const bob = Math.abs(Math.sin(t * 5)) * 4;
  return g(`scale(${s})`, `${man(-160, 0)}${man(-60, 1.6)}${man(60, 3.1)}${man(160, 4.7)}
  <g transform="translate(0,${f(-bob)})"><rect x="-260" y="-198" width="520" height="16" rx="8" fill="${metal}" stroke="#2a2a30" stroke-width="2"/>
  <rect x="-90" y="-250" width="180" height="56" fill="${metal}" stroke="#2a2a30" stroke-width="2"/><rect x="-80" y="-370" width="160" height="120" fill="#3A0A14"/>${glow(0, -310, 70, 'gGold', .8)}
  <rect x="-90" y="-380" width="14" height="140" fill="${metal}"/><rect x="76" y="-380" width="14" height="140" fill="${metal}"/>
  <path d="M-110,-370 Q0,-460 110,-370Z" fill="${can}" stroke="#4a0a10" stroke-width="2"/><circle cx="0" cy="-450" r="9" fill="url(#gold)"/></g>`);
}

// ---------- Gopal Mandir (own design: white marble, pointed Maratha dome, silver door) ----------
function gopalMandir(cx, by, s, t, open = false) {
  return g(`translate(${cx},${by}) scale(${s})`, `${glow(0, -300, 600, 'gGold', .3)}
  <path d="M-420,0 L-420,-420 L420,-420 L420,0Z" fill="url(#marble)" stroke="#5A5468" stroke-width="3"/>
  ${[-330, -200, 200, 330].map(x => `<path d="M${x - 46},-60 L${x - 46},-260 Q${x},-320 ${x + 46},-260 L${x + 46},-60Z" fill="#E8E2D6" stroke="#8A8498" stroke-width="2.5"/><path d="M${x - 30},-60 L${x - 30},-250 Q${x},-292 ${x + 30},-250 L${x + 30},-60Z" fill="#FFC85A" opacity=".55"/>`).join('')}
  <path d="M-120,0 L-120,-300 Q0,-400 120,-300 L120,0Z" fill="#C8CED8" stroke="#5A5468" stroke-width="3"/>
  <path d="M-96,0 L-96,-292 Q0,-372 96,-292 L96,0Z" fill="${open ? '#FFD27A' : 'url(#silverH)'}" stroke="#7A8494" stroke-width="2"/>${open ? glow(0, -160, 260, 'gGold', .9) : `<line x1="0" y1="-360" x2="0" y2="0" stroke="#7A8494" stroke-width="3"/>${[-60, 60].map(x => `<circle cx="${x}" cy="-150" r="10" fill="url(#gold)"/>`).join('')}`}
  <path d="M-460,-420 L460,-420 L440,-470 L-440,-470Z" fill="#F2EEE6" stroke="#5A5468" stroke-width="3"/>
  ${[-360, -240, 240, 360].map(x => `<path d="M${x - 40},-470 Q${x},-560 ${x + 40},-470Z" fill="#F6F2EA" stroke="#5A5468" stroke-width="2"/><line x1="${x}" y1="-540" x2="${x}" y2="-580" stroke="url(#gold)" stroke-width="5"/>`).join('')}
  <path d="M-220,-470 L-220,-560 L220,-560 L220,-470Z" fill="url(#marble)" stroke="#5A5468" stroke-width="3"/>
  <path d="M-200,-560 C-220,-700 -100,-800 0,-900 C100,-800 220,-700 200,-560Z" fill="url(#marble)" stroke="#5A5468" stroke-width="3"/>
  <path d="M-120,-600 C-120,-700 -60,-780 0,-860 M120,-600 C120,-700 60,-780 0,-860 M0,-560 L0,-880" stroke="#9A94A8" stroke-width="2.5" fill="none"/>
  <path d="M-14,-900 L14,-900 L6,-980 L-6,-980Z" fill="url(#gold)"/><circle cx="0" cy="-990" r="12" fill="url(#gold)"/><path d="M0,-1000 L0,-1060" stroke="#2a1a10" stroke-width="4"/><path d="M0,-1060 Q40,${-1052 + Math.sin(t * 3) * 6} 80,-1044 L0,-1024Z" fill="#FF7A1A"/>
  ${lightString(-460, -470, 0, -560, 30, 12, t)}${lightString(0, -560, 460, -470, 30, 12, t, 3)}
  <path d="M-500,0 L500,0 L540,50 L-540,50Z" fill="#B8B2C2"/>`);
}
function firework(t, x, y, t0, col, R = 160) {
  const k = (t - t0); if (k < 0 || k > 1.6) return '';
  const p = easeOut(clamp(k / 1.0)), op = 1 - clamp((k - .6) / 1);
  let s = ''; for (let i = 0; i < 18; i++) { const a = i * Math.PI / 9, r1 = R * p, r0 = R * p * .7; s += `<line x1="${f(x + Math.cos(a) * r0)}" y1="${f(y + Math.sin(a) * r0 + k * 20)}" x2="${f(x + Math.cos(a) * r1)}" y2="${f(y + Math.sin(a) * r1 + k * 30)}" stroke="${col}" stroke-width="4" stroke-linecap="round" opacity="${f(op)}"/><circle cx="${f(x + Math.cos(a) * r1)}" cy="${f(y + Math.sin(a) * r1 + k * 30)}" r="4" fill="#fff" opacity="${f(op)}"/>`; }
  return glow(x, y, R * 1.2 * p, 'gGold', op * .5) + s;
}
function lotusSeat(t, w) {
  let s = ''; for (let i = 0; i < 11; i++) { const a = -75 + i * 15; s += `<ellipse cx="0" cy="-60" rx="${w * .1}" ry="${w * .26}" fill="${i % 2 ? '#FFB6CC' : '#FF8FB0'}" stroke="#C0406A" stroke-width="2.5" transform="rotate(${a})"/>`; }
  let s2 = ''; for (let i = 0; i < 7; i++) { const a = -54 + i * 18; s2 += `<ellipse cx="0" cy="-40" rx="${w * .08}" ry="${w * .2}" fill="#FFE0EA" stroke="#D0507A" stroke-width="2" transform="rotate(${a})"/>`; }
  return `${glow(0, -40, w * 1.1, 'gWhite', .8)}<ellipse cx="0" cy="20" rx="${w * .75}" ry="${w * .12}" fill="#3A9A5A" stroke="#1E5A32" stroke-width="3"/>${s}${s2}<ellipse cx="0" cy="-20" rx="${w * .3}" ry="${w * .06}" fill="#FFD64A"/>`;
}
