function curl(x, y, r, dir = 1, col = '#120C1E') { // one spiral lock
  const hl = `M${r1(x + dir * r * .55)},${r1(y)} A${r1(r * .55)},${r1(r * .55)} 0 1 ${dir > 0 ? 0 : 1} ${r1(x)},${r1(y - r * .55)} A${r1(r * .32)},${r1(r * .32)} 0 1 ${dir > 0 ? 0 : 1} ${r1(x - dir * r * .1)},${r1(y + r * .05)}`;
  return `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${col}" stroke="#05030A" stroke-width="1.6"/>${L(hl, '#3A3060', Math.max(1.2, r * .11), .75)}<circle cx="${r1(x - r * .35)}" cy="${r1(y - r * .4)}" r="${r1(r * .18)}" fill="#5A4E90" opacity=".45"/>`;
}
function curlChain(x0, y0, x1, y1, n, r0, r1_, dir) { let s = ''; for (let i = 0; i < n; i++) { const k = i / (n - 1), sw = Math.sin(k * Math.PI * 2) * 6 * dir; s += curl(x0 + (x1 - x0) * k + sw, y0 + (y1 - y0) * k, r0 + (r1_ - r0) * k, (i % 2 ? -1 : 1) * dir); } return s; }
function headK(t, o = {}) {
  const bl = o.blink || 0, look = o.look || 0, sm = o.smile == null ? 1 : o.smile, sway = Math.sin(t * 1.2) * 2;
  const eye = side => {
    const sy = Math.max(.07, 1 - bl), id = 'ec' + (side > 0 ? 'R' : 'L');
    const shape = 'M-14,2 C-8,-10 8,-12 17,-3 C8,6 -6,7 -14,2Z';
    return `<g transform="translate(${side * 21},-903) scale(${side},1)">
      <clipPath id="${id}"><path d="${shape}" transform="scale(1,${r1(sy * 100) / 100})"/></clipPath>
      <g transform="scale(1,${r1(sy * 100) / 100})">${P(shape, '#FCF8F0', 1.2, '#2a1a30')}</g>
      <g clip-path="url(#${id})"><circle cx="${r1(1.5 + look * side)}" cy="-1.5" r="7.8" fill="url(#kIris)"/><circle cx="${r1(1.5 + look * side)}" cy="-1.5" r="3.6" fill="#050203"/>
        <circle cx="${r1(4.4 + look * side)}" cy="-4.6" r="2.4" fill="#fff"/><circle cx="${r1(-1 + look * side)}" cy="2" r="1.1" fill="#fff" opacity=".85"/>${L('M-14,-6 C-6,-11 8,-12 17,-6', '#000', 3, .25)}</g>
      ${L(`M-15,2 C-8,${r1(-10 * sy)} 8,${r1(-12 * sy)} 17,${r1(-3 * sy)} Q22,${r1(-5 * sy)} 26,${r1(-10 * sy)}`, '#07030A', 3.4)}
      ${L(`M-12,${r1(-6 - 6 * sy)} C-4,${r1(-14 - 5 * sy)} 9,${r1(-16 - 4 * sy)} 16,${r1(-8 - 3 * sy)}`, '#18306E', 1.5, .7)}
      ${L('M-12,4 C-4,8 8,7 16,0', '#07030A', 1.4, .55)}
      ${P('M-13,-19 C-6,-28 9,-31 24,-22 C10,-26 -3,-24 -13,-14Z', '#07030A', 1, '#07030A')}</g>`;
  };
  let back = P('M-62,-940 C-92,-900 -104,-840 -100,-790 C-104,-750 -98,-712 -86,-690 L86,-690 C98,-712 104,-750 100,-790 C104,-840 92,-900 62,-940Z', '#120C1E', 2.5);
  back += curlChain(-86, -860, -104, -700, 6, 15, 19, -1) + curlChain(86, -860, 104, -700, 6, 15, 19, 1) + curlChain(-66, -800, -82, -690, 4, 14, 17, 1) + curlChain(66, -800, 82, -690, 4, 14, 17, -1);
  const face = `
    ${P('M-55,-914 C-56,-884 -50,-862 -36,-848 C-24,-838 -12,-834 0,-834 C12,-834 24,-838 36,-848 C50,-862 56,-884 55,-914 C54,-948 30,-964 0,-964 C-30,-964 -54,-948 -55,-914Z', 'url(#kFace)')}
    ${P('M30,-940 C50,-922 54,-890 46,-864 C40,-852 30,-844 18,-838 C34,-856 42,-880 40,-906 C38,-924 34,-934 30,-940Z', '#16306E', 0, 'none', 'opacity=".35"')}
    ${L('M-40,-920 C-44,-900 -44,-880 -38,-866', '#9CC0F8', 4, .35)}
    <ellipse cx="-32" cy="-874" rx="13" ry="8" fill="url(#kBlush)"/><ellipse cx="32" cy="-874" rx="13" ry="8" fill="url(#kBlush)"/>
    <ellipse cx="-57" cy="-896" rx="8" ry="15" fill="#2E58B8" stroke="${KOL}" stroke-width="2"/><ellipse cx="57" cy="-896" rx="8" ry="15" fill="#2E58B8" stroke="${KOL}" stroke-width="2"/>
    ${eye(-1)}${eye(1)}
    ${L('M-4,-914 C-5,-900 -6,-888 -8,-876', '#16306E', 2.2, .55)}${L('M3,-910 C4,-898 4,-888 3,-880', '#9CC0F8', 3, .5)}
    ${L('M-9,-874 Q-12,-866 -6,-864 Q0,-861 6,-864 Q12,-866 9,-874', '#16306E', 2.2, .9)}<ellipse cx="2" cy="-872" rx="4" ry="2.4" fill="#A8C8FF" opacity=".55"/>
    ${P(`M-16,${-857 - sm} Q-8,-861 -3,-859 Q0,-861 3,-859 Q8,-861 16,${-857 - sm} Q0,-854 -16,${-857 - sm}Z`, '#7A2A4E', 1.3, '#3A0618')}
    ${P('M-12,-855 Q0,-845 12,-855 Q0,-852.5 -12,-855Z', '#A4527C', 1.1, '#3A0618')}<ellipse cx="0" cy="-850" rx="5" ry="1.6" fill="#E8A0C0" opacity=".6"/>
    ${L(`M-19,${-860 - sm * 1.6} q-3,3 -1,6 M19,${-860 - sm * 1.6} q3,3 1,6`, '#16306E', 1.6, .6)}
    <ellipse cx="0" cy="-840" rx="8" ry="3" fill="#7AA2E8" opacity=".4"/>
    ${KOPT.tilak === false ? '' : `${P('M-7,-916 Q0,-948 7,-916 L4,-916 Q0,-940 -4,-916Z', '#FFF2C8', 1, '#C8A040')}<path d="M0,-918 L0,-942" stroke="#D41A2A" stroke-width="3"/>`}<circle cx="0" cy="-912" r="2.4" fill="#D41A2A"/>
    ${P('M-56,-928 C-46,-946 -24,-952 0,-948 C24,-952 46,-946 56,-928 L58,-946 Q0,-978 -58,-946Z', '#120C1E', 2)}
    ${[-50, -38, 38, 50].map((x, i) => curl(x, -934 + Math.abs(x) * .08, 7.5, x < 0 ? 1 : -1)).join('')}
    ${curlChain(-60, -918, -70, -800, 5, 9, 12, 1)}${curlChain(60, -918, 70, -800, 5, 9, 12, -1)}
    <g transform="translate(0,${r1(sway)})"><g><circle cx="-62" cy="-866" r="8" fill="url(#kGold)" stroke="#5a3606" stroke-width="1.6"/><path d="M-62,-858 c-12,6 -12,20 0,26 c12,-6 12,-20 0,-26Z" fill="url(#kGold)" stroke="#5a3606" stroke-width="1.6"/><circle cx="-62" cy="-845" r="4" fill="url(#kGem)"/><circle cx="-62" cy="-826" r="4" fill="#FFF8EC" stroke="#B8A888"/></g>
    <g><circle cx="62" cy="-866" r="8" fill="url(#kGold)" stroke="#5a3606" stroke-width="1.6"/><path d="M62,-858 c-12,6 -12,20 0,26 c12,-6 12,-20 0,-26Z" fill="url(#kGold)" stroke="#5a3606" stroke-width="1.6"/><circle cx="62" cy="-845" r="4" fill="url(#kGem)"/><circle cx="62" cy="-826" r="4" fill="#FFF8EC" stroke="#B8A888"/></g></g>`;
  const top = KOPT.crown === false ? (KOPT.topknot ? `${P('M-30,-958 C-34,-1000 -16,-1022 0,-1022 C16,-1022 34,-1000 30,-958Z', '#120C1E', 2)}${curl(-12, -1004, 9, 1)}${curl(12, -1002, 9, -1)}${curl(0, -1020, 8, 1)}<path d="M-26,-962 Q0,-972 26,-962" stroke="url(#kGoldH)" stroke-width="6" fill="none"/>` : `${P('M-56,-940 C-50,-972 -26,-986 0,-986 C26,-986 50,-972 56,-940Z', '#120C1E', 2)}${[-40, -20, 0, 20, 40].map((x, i) => curl(x, -962 - (2 - Math.abs(i - 2)) * 6, 10, i % 2 ? 1 : -1)).join('')}<path d="M-56,-940 Q0,-958 56,-940" stroke="url(#kGoldH)" stroke-width="5" fill="none"/>`) : `<g transform="translate(0,-12)">${crownK(t)}</g>`;
  return { back, front: face + top };
}
