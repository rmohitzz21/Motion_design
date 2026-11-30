// ---------- utilities ----------
const W = 1080, H = 1920, FPS = 24;
let T = 0; // global time for small animations
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const ease = k => k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
const easeOut = k => 1 - Math.pow(1 - k, 3);
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const f = n => (Math.round(n * 10) / 10);
const g = (tr, c, extra = '') => `<g transform="${tr}" ${extra}>${c}</g>`;
const place = (x, y, s, c, op = 1) => `<g transform="translate(${f(x)},${f(y)}) scale(${s})" opacity="${f(op * 1000) / 1000}">${c}</g>`;
const OL = '#22140a';
const cache = {}; const once = (k, fn) => cache[k] || (cache[k] = fn());

function limb(x1, y1, x2, y2, w1, w2, fill, stroke = OL, sw = 2.5) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  return `<path d="M${f(x1 + nx * w1)},${f(y1 + ny * w1)} L${f(x2 + nx * w2)},${f(y2 + ny * w2)} A${w2},${w2} 0 0 0 ${f(x2 - nx * w2)},${f(y2 - ny * w2)} L${f(x1 - nx * w1)},${f(y1 - ny * w1)} A${w1},${w1} 0 0 0 ${f(x1 + nx * w1)},${f(y1 + ny * w1)} Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
}
function band(x1, y1, x2, y2, k, w, col = 'url(#gold)') {
  const x = lerp(x1, x2, k), y = lerp(y1, y2, k), dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  if (col === 'rud') { let s = ''; for (let i = -3; i <= 3; i++) s += `<circle cx="${f(x + nx * w * i / 3.4)}" cy="${f(y + ny * w * i / 3.4)}" r="6" fill="#6a2c14" stroke="#2a1006" stroke-width="1.2"/>`; return s; }
  return `<line x1="${f(x - nx * w)}" y1="${f(y - ny * w)}" x2="${f(x + nx * w)}" y2="${f(y + ny * w)}" stroke="${col}" stroke-width="13" stroke-linecap="round"/><line x1="${f(x - nx * w)}" y1="${f(y - ny * w)}" x2="${f(x + nx * w)}" y2="${f(y + ny * w)}" stroke="#7a4a08" stroke-width="2" stroke-dasharray="3 6"/>`;
}
const glow = (x, y, r, id = 'gGold', op = 1) => r <= 0 || op <= 0 ? '' : `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="url(#${id})" opacity="${f(clamp(op) * 100) / 100}"/>`;
function particles(t, seed, n, col, area, speed = 20, size = 3) {
  const r = rng(seed); let s = ''; const [x0, y0, x1, y1] = area;
  for (let i = 0; i < n; i++) {
    const bx = lerp(x0, x1, r()), by = lerp(y0, y1, r()), ph = r() * 6.28, sz = size * (0.4 + r());
    let y = by - ((t * speed * (0.5 + r())) % (y1 - y0)); if (y < y0) y += (y1 - y0); if (y > y1) y -= (y1 - y0);
    const x = bx + Math.sin(t * 0.7 + ph) * 18, op = 0.3 + 0.7 * Math.abs(Math.sin(t * 1.3 + ph));
    s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(sz)}" fill="${col}" opacity="${f(op * 100) / 100}"/>`;
  }
  return s;
}
const sparkle = (x, y, s, op = 1, col = '#fff') => op <= 0 ? '' : `<g transform="translate(${f(x)},${f(y)}) scale(${f(s * 100) / 100})" opacity="${f(op * 100) / 100}"><path d="M0,-20 L4,-4 L20,0 L4,4 L0,20 L-4,4 L-20,0 L-4,-4Z" fill="${col}"/><circle r="5" fill="#fff"/></g>`;
function petals(t, seed, n, area = [0, 0, W, H]) {
  const r = rng(seed); let s = '';
  for (let i = 0; i < n; i++) {
    const x0 = lerp(area[0], area[2], r()), sp = 60 + r() * 80, ph = r() * 6, h = area[3] - area[1];
    const y = area[1] + ((r() * h + t * sp) % h), x = x0 + Math.sin(t + ph) * 40, rot = t * 90 + ph * 60;
    s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="10" ry="6" fill="${i % 3 ? '#FF9A1E' : '#FFC83A'}" stroke="#B85A0A" stroke-width="1" transform="rotate(${f(rot)},${f(x)},${f(y)})" opacity=".92"/>`;
  }
  return s;
}

// ---------- shared defs ----------
function defs() {
  const r = rng(7); let spots = '';
  for (let i = 0; i < 14; i++) spots += `<ellipse cx="${f(r() * 60)}" cy="${f(r() * 60)}" rx="${f(4 + r() * 3)}" ry="${f(3 + r() * 2)}" fill="none" stroke="#3a2008" stroke-width="2.5"/><circle cx="${f(r() * 60)}" cy="${f(r() * 60)}" r="2" fill="#3a2008"/>`;
  const r2 = rng(77); let stars = '';
  for (let i = 0; i < 30; i++) stars += `<circle cx="${f(r2() * 160)}" cy="${f(r2() * 160)}" r="${f(.5 + r2() * 1.6)}" fill="#E8ECFF" opacity="${f(.35 + r2() * .65)}"/>`;
  return `<defs>
  <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF0A8"/><stop offset=".35" stop-color="#F2C24A"/><stop offset=".7" stop-color="#C98C1C"/><stop offset="1" stop-color="#8E5A0C"/></linearGradient>
  <linearGradient id="goldH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9E6A12"/><stop offset=".45" stop-color="#FFE48A"/><stop offset="1" stop-color="#B5791A"/></linearGradient>
  <linearGradient id="silver" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".35" stop-color="#D8DEE8"/><stop offset=".7" stop-color="#A3ADBC"/><stop offset="1" stop-color="#6E7888"/></linearGradient>
  <linearGradient id="silverH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7A8494"/><stop offset=".45" stop-color="#F4F7FC"/><stop offset="1" stop-color="#8A94A4"/></linearGradient>
  <radialGradient id="silverFace" cx=".45" cy=".35" r=".7"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#D4DAE4"/><stop offset="1" stop-color="#8A94A6"/></radialGradient>
  <radialGradient id="gem" cx=".35" cy=".35"><stop offset="0" stop-color="#bfe6ff"/><stop offset=".5" stop-color="#2e7fe0"/><stop offset="1" stop-color="#0d2f78"/></radialGradient>
  <linearGradient id="shiv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7F95AE"/><stop offset=".45" stop-color="#A9BCD0"/><stop offset=".72" stop-color="#C8D6E4"/><stop offset="1" stop-color="#8DA2BA"/></linearGradient>
  <radialGradient id="shivFace" cx=".5" cy=".4" r=".62"><stop offset="0" stop-color="#D6E1EC"/><stop offset=".7" stop-color="#A9BCD0"/><stop offset="1" stop-color="#8399B2"/></radialGradient>
  <linearGradient id="krish" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1B3A82"/><stop offset=".45" stop-color="#3561B5"/><stop offset=".72" stop-color="#5482CF"/><stop offset="1" stop-color="#244A96"/></linearGradient>
  <radialGradient id="krishFace" cx=".5" cy=".4" r=".62"><stop offset="0" stop-color="#5E8AD6"/><stop offset=".7" stop-color="#3561B5"/><stop offset="1" stop-color="#22468F"/></radialGradient>
  <linearGradient id="fair" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#B98058"/><stop offset=".5" stop-color="#E2B48A"/><stop offset="1" stop-color="#C48C62"/></linearGradient>
  <radialGradient id="fairFace" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#F0C9A2"/><stop offset="1" stop-color="#C48C62"/></radialGradient>
  <pattern id="leopard" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="#D9A050"/>${spots}</pattern>
  <linearGradient id="pitambar" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE15A"/><stop offset=".5" stop-color="#F6B222"/><stop offset="1" stop-color="#C8781A"/></linearGradient>
  <linearGradient id="shawlK" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFB13A"/><stop offset="1" stop-color="#D86A12"/></linearGradient>
  <linearGradient id="white" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".6" stop-color="#E9E5DC"/><stop offset="1" stop-color="#BDB6A6"/></linearGradient>
  <linearGradient id="saffron" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF9A2A"/><stop offset="1" stop-color="#D2560E"/></linearGradient>
  <linearGradient id="redCloth" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D42A3A"/><stop offset="1" stop-color="#7A0E1E"/></linearGradient>
  <linearGradient id="skyNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B0828"/><stop offset=".45" stop-color="#241A5A"/><stop offset=".8" stop-color="#46307A"/><stop offset="1" stop-color="#6A4486"/></linearGradient>
  <linearGradient id="skyDawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A1E5E"/><stop offset=".35" stop-color="#6A3C86"/><stop offset=".6" stop-color="#D86A6A"/><stop offset=".78" stop-color="#FFB25A"/><stop offset="1" stop-color="#FFD98A"/></linearGradient>
  <linearGradient id="stoneN" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1A1430"/><stop offset=".5" stop-color="#3A2E58"/><stop offset="1" stop-color="#1E1838"/></linearGradient>
  <linearGradient id="stoneD" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2A1A2E"/><stop offset=".5" stop-color="#5A3A4E"/><stop offset="1" stop-color="#2E1E32"/></linearGradient>
  <linearGradient id="marble" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#BDB8C8"/><stop offset=".5" stop-color="#F6F2EA"/><stop offset="1" stop-color="#C4BECC"/></linearGradient>
  <linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A2060"/><stop offset="1" stop-color="#0A0822"/></linearGradient>
  <radialGradient id="rock" cx=".38" cy=".28" r=".85"><stop offset="0" stop-color="#5a5650"/><stop offset=".55" stop-color="#26221E"/><stop offset="1" stop-color="#0E0C0A"/></radialGradient>
  <pattern id="starsP" width="160" height="160" patternUnits="userSpaceOnUse">${stars}</pattern>
  <radialGradient id="gGold"><stop offset="0" stop-color="#FFF8D8" stop-opacity="1"/><stop offset=".3" stop-color="#FFD866" stop-opacity=".55"/><stop offset="1" stop-color="#FFB020" stop-opacity="0"/></radialGradient>
  <radialGradient id="gWhite"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset=".4" stop-color="#F4F2FF" stop-opacity=".42"/><stop offset="1" stop-color="#E8E4FF" stop-opacity="0"/></radialGradient>
  <radialGradient id="gSilver"><stop offset="0" stop-color="#F4FAFF" stop-opacity=".95"/><stop offset=".35" stop-color="#9CC6F4" stop-opacity=".45"/><stop offset="1" stop-color="#4A7AC8" stop-opacity="0"/></radialGradient>
  <radialGradient id="gFire"><stop offset="0" stop-color="#FFF4C8" stop-opacity="1"/><stop offset=".3" stop-color="#FFA53A" stop-opacity=".55"/><stop offset="1" stop-color="#FF6A00" stop-opacity="0"/></radialGradient>
  <radialGradient id="gGreen"><stop offset="0" stop-color="#F0FFD8" stop-opacity="1"/><stop offset=".35" stop-color="#9CE85A" stop-opacity=".5"/><stop offset="1" stop-color="#3A9A20" stop-opacity="0"/></radialGradient>
  <radialGradient id="gMist"><stop offset="0" stop-color="#E8E4F0" stop-opacity=".45"/><stop offset="1" stop-color="#E8E4F0" stop-opacity="0"/></radialGradient>
  <linearGradient id="vign" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".42"/><stop offset=".16" stop-color="#000" stop-opacity="0"/><stop offset=".78" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient>
  <filter id="blur6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
  <filter id="blur20" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="20"/></filter>
  </defs>`;
}

// ---------- faces & bodies ----------
function blinkK(t, seed = 0) { const p = 3.6 + (seed % 3) * .45; const ph = (t + seed * 1.37) % p; return ph < .16 ? Math.sin(ph / .16 * Math.PI) : 0; }
function eyes(dx, y, k, iris = '#2b170c', size = 1, look = 0, lid = 0) {
  const one = () => {
    const sy = Math.max(0.06, 1 - Math.max(k, lid));
    return g(`translate(${-dx},${y}) scale(${size})`, g(`scale(1,${f(sy * 100) / 100})`, `<path d="M-19,1 Q-4,-12 18,-2 Q2,8 -19,1Z" fill="#FBF6EC" stroke="${OL}" stroke-width="1.5"/>
      <circle cx="${1 + look}" cy="-1.5" r="7" fill="${iris}"/><circle cx="${1 + look}" cy="-1.5" r="3.2" fill="#0b0604"/><circle cx="${3.4 + look}" cy="-4.2" r="2" fill="#fff"/>`) +
      `<path d="M-21,${f(2 - 13 * sy * .85)} Q-4,${f(-14 * sy)} 20,${f(-3 * sy)}" fill="none" stroke="#120a04" stroke-width="3.4" stroke-linecap="round"/><path d="M14,${f(-4 * sy)} l8,-5" stroke="#120a04" stroke-width="2.4" stroke-linecap="round"/>`);
  };
  return one() + `<g transform="scale(-1,1)">${one()}</g>`;
}
function crownTall(h = 1, gem = 'url(#gem)') {
  return `<path d="M-60,-48 L-54,-112 Q-34,${-112 - 60 * h} 0,${-115 - 105 * h} Q34,${-112 - 60 * h} 54,-112 L60,-48Z" fill="url(#gold)" stroke="#6a4208" stroke-width="2.5"/>
  <path d="M-54,-112 Q0,-128 54,-112" fill="none" stroke="#8a5a0c" stroke-width="3"/><path d="M-46,-150 Q0,-166 46,-150" fill="none" stroke="#8a5a0c" stroke-width="2.5" opacity=".8"/>
  <rect x="-64" y="-62" width="128" height="20" rx="8" fill="url(#goldH)" stroke="#6a4208" stroke-width="2"/>
  ${[-44, -22, 0, 22, 44].map(x => `<circle cx="${x}" cy="-52" r="4.5" fill="${x === 0 ? '#c0182a' : '#ffefa0'}"/>`).join('')}
  <path d="M0,-130 l14,22 -14,22 -14,-22Z" fill="${gem}" stroke="#6a4208" stroke-width="2"/><circle cx="0" cy="${-122 - 105 * h}" r="9" fill="url(#gold)" stroke="#6a4208" stroke-width="2"/>
  <path d="M-60,-60 Q-92,-80 -80,-112 Q-70,-84 -54,-84Z M60,-60 Q92,-80 80,-112 Q70,-84 54,-84Z" fill="url(#gold)" stroke="#6a4208" stroke-width="2"/>`;
}
function peacock() {
  const w = Math.sin(T * 1.3) * 3;
  return `<g transform="translate(30,-142) rotate(${f(18 + w)})"><path d="M0,40 Q-4,-60 0,-150" stroke="#6a8a2a" stroke-width="4" fill="none"/>
  ${[...Array(10)].map((_, i) => `<path d="M0,${-16 - i * 13} q${i % 2 ? 26 : -26},-6 ${i % 2 ? 38 : -38},-20" stroke="#2f9a6a" stroke-width="3" fill="none"/>`).join('')}
  <ellipse cx="0" cy="-152" rx="34" ry="48" fill="#1f8a5a"/><ellipse cx="0" cy="-148" rx="24" ry="34" fill="#E8B62A"/><ellipse cx="0" cy="-144" rx="16" ry="22" fill="#1a6ad0"/><ellipse cx="0" cy="-142" rx="8" ry="11" fill="#0b2a6a"/></g>`;
}
const hairBack = (c = '#120a06') => `<path d="M-60,-40 C-88,20 -92,90 -104,160 Q0,190 104,160 C92,90 88,20 60,-40Z" fill="${c}"/>`;
function faceHuman(o) {
  const k = o.blink || 0, sm = o.smile == null ? .5 : o.smile, hair = o.hair || '#120a06';
  const tilak = o.tilak === 'u' ? `<path d="M-9,-52 Q0,-20 9,-52" fill="none" stroke="#fff3d6" stroke-width="4"/><line x1="0" y1="-50" x2="0" y2="-28" stroke="#d01818" stroke-width="4"/>` : o.tilak === 'dot' ? `<circle cy="-34" r="4.5" fill="#d01818"/>` : '';
  return `<ellipse cx="-58" cy="6" rx="10" ry="18" fill="${o.skinS}" stroke="${OL}" stroke-width="2"/><ellipse cx="58" cy="6" rx="10" ry="18" fill="${o.skinS}" stroke="${OL}" stroke-width="2"/>
  <path d="M-56,-30 C-60,30 -40,72 0,80 C40,72 60,30 56,-30 C50,-70 -50,-70 -56,-30Z" fill="${o.skin}" stroke="${OL}" stroke-width="2.5"/>
  <path d="M-50,10 C-46,48 -24,70 0,74" fill="none" stroke="#000" stroke-width="6" opacity=".08"/>
  <path d="M-56,-36 Q-30,-62 0,-56 Q30,-62 56,-36 L58,-48 Q0,-80 -58,-48Z" fill="${hair}"/>
  ${eyes(22, -4, k, o.iris || '#2b170c', 1, o.look || 0, o.lid || 0)}
  <path d="M-38,-24 Q-24,-31 -8,-24 M8,-24 Q24,-31 38,-24" fill="none" stroke="#140a04" stroke-width="4" stroke-linecap="round"/>
  <path d="M-2,-6 Q-3,18 -9,24 Q0,30 9,24" fill="none" stroke="${o.line || '#2a3e4a'}" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>
  <path d="M-15,${41 - sm * 3} Q0,${46 + sm * 5} 15,${41 - sm * 3}" fill="none" stroke="#7a2a24" stroke-width="3" stroke-linecap="round"/>
  <path d="M-12,40 Q0,36 12,40" fill="none" stroke="#9a3a30" stroke-width="2" opacity=".6"/>${tilak}
  ${o.earring === false ? '' : `<circle cx="-60" cy="30" r="7" fill="url(#gold)" stroke="#6a4208" stroke-width="1.5"/><path d="M-60,36 l6,16 -6,10 -6,-10Z" fill="url(#gold)"/><circle cx="60" cy="30" r="7" fill="url(#gold)" stroke="#6a4208" stroke-width="1.5"/><path d="M60,36 l6,16 -6,10 -6,-10Z" fill="url(#gold)"/>`}
  ${o.crown === 'krishna' ? crownTall(.5) + peacock() : o.crown === 'tall' ? crownTall(1) : ''}`;
}
function hand(x, y, ang, fill, s = 1, open = false) {
  const fingers = open ? [-14, -5, 4, 13].map((fx, i) => limb(fx, -18, fx * 1.25, -46 + Math.abs(i - 1.5) * 4, 4.6, 4, fill, OL, 1.8)).join('')
    : [-13, -4, 5, 14].map((fx, i) => limb(fx, -14, fx, -30 + Math.abs(i - 1.5) * 3, 5, 4.6, fill, OL, 1.8)).join('');
  return g(`translate(${f(x)},${f(y)}) rotate(${f(ang)}) scale(${s})`, `${fingers}<ellipse cx="0" cy="0" rx="20" ry="22" fill="${fill}" stroke="${OL}" stroke-width="2.2"/>${limb(-17, 2, -30, -18, 6, 5, fill, OL, 1.8)}`);
}
function necklace(y, w, n = 3) {
  let s = ''; for (let i = 0; i < n; i++) s += `<path d="M${-w + i * 6},${y} Q0,${y + 46 + i * 22} ${w - i * 6},${y}" fill="none" stroke="url(#gold)" stroke-width="${6 - i}"/>`;
  return s + `<circle cx="0" cy="${y + 50 + (n - 1) * 22}" r="9" fill="#c0182a" stroke="url(#gold)" stroke-width="3"/>`;
}
function garland(y, w, len, kind = 'vaij') {
  let s = ''; const N = 24;
  for (let i = 0; i <= N; i++) {
    const k = i / N, x = lerp(-w, w, k), yy = y + Math.sin(k * Math.PI) * len;
    if (kind === 'bilva') s += `<g transform="translate(${f(x)},${f(yy)}) rotate(${f(i * 40)})">${[0, 120, 240].map(a => `<ellipse cx="0" cy="-8" rx="5" ry="9" fill="#3E8A2A" stroke="#1E4A12" stroke-width="1" transform="rotate(${a})"/>`).join('')}</g>`;
    else if (kind === 'tulsi') s += `<g transform="translate(${f(x)},${f(yy)})"><ellipse rx="6" ry="4" fill="#4FA83A" stroke="#1E5A12" stroke-width="1" transform="rotate(${i * 50})"/>${i % 4 === 0 ? '<circle r="3.5" fill="#8A4AA8"/>' : ''}</g>`;
    else s += `<circle cx="${f(x)}" cy="${f(yy)}" r="7" fill="${i % 3 === 0 ? '#E8402A' : i % 3 === 1 ? '#FFF4E0' : '#F7B21E'}" stroke="#7a2a10" stroke-width="1"/>`;
  }
  return s;
}
const mala = (y, w, n = 22) => { let s = ''; for (let i = 0; i <= n; i++) { const a = Math.PI * i / n; s += `<circle cx="${f(-w * Math.cos(a))}" cy="${f(y + w * 1.7 * Math.sin(a))}" r="6.5" fill="#6a2c14" stroke="#2a1006" stroke-width="1"/>`; } return s; };
