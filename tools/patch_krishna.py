# Applies all approved Krishna refinements (proportions, drapery, curly head, crown leaves,
# derived-character options KOPT, namaste pose) to engine/krishna.js. Run once:
#   python3 tools/patch_krishna.py engine/krishna.js engine/headK.js
import sys
p = sys.argv[1]; s = open(p).read()
if 'let KOPT' in s:
    print('already patched'); sys.exit(0)
miss = []
def rep(a, b, cnt=1):
    global s
    if a not in s: miss.append(a[:60]); return
    s = s.replace(a, b, cnt)
rep("const SR = [-142, -770], SL = [142, -770];", "const SR = [-122, -772], SL = [122, -772];")
s = s.replace("seg2(SR, e, 40, 30, -1) + seg2(e, w, 30, 22, -1)", "seg2(SR, e, 25, 19, -1) + seg2(e, w, 18, 13, -1)")
s = s.replace("seg2(SL, e2, 40, 30, 1) + seg2(e2, w2, 30, 22, 1)", "seg2(SL, e2, 25, 19, 1) + seg2(e2, w2, 18, 13, 1)")
s = s.replace("angOf(SR, e) + 90, 40)", "angOf(SR, e) + 90, 25)").replace("angOf(SL, e2) + 90, 40)", "angOf(SL, e2) + 90, 25)")
rep("const e = [-222, -628], w = [-212, -800];", "const e = [-196, -626], w = [-190, -778];")
rep("handAbhaya(w[0], w[1] - 18, 1.05, 4)", "handAbhaya(w[0], w[1] - 14, .82, 4)")
rep("`<rect x=\"${w[0] - 22}\" y=\"${w[1] + 4}\" width=\"44\" height=\"14\" rx=\"6\" fill=\"url(#kGoldH)\" stroke=\"#5a3606\" stroke-width=\"2\"/>` + ", "")
rep("const e2 = [196, -600], w2 = [214, -466];", "const e2 = [168, -604], w2 = [184, -470];")
rep("props = flute(150, -360, 330, -560) + handFlute(w2[0], w2[1] + 28, 1.05, -38);",
    "props = KOPT.spear ? spearK(t, w2[0] + 4) + handFlute(w2[0] + 4, w2[1] + 22, .82, -90) : KOPT.flute === false ? handRelax(w2[0], w2[1] + 16, .82, -4) : flute(136, -370, 300, -560) + handFlute(w2[0] + 2, w2[1] + 22, .82, -40);\n    if (KOPT.chakra) props += chakraK(t, w[0] - 4, w[1] - 108);")
rep("const e = [-176, -610], w = [-170, -456]; const e2 = [184, -606], w2 = [190, -460];", "const e = [-160, -612], w = [-156, -462]; const e2 = [164, -610], w2 = [172, -466];")
rep("handRelax(w[0], w[1] + 20, 1.05, 4)", "handRelax(w[0], w[1] + 16, .82, 4)")
rep("props = flute(160, -360, 250, -600) + handFlute(w2[0] + 2, w2[1] + 26, 1.05, -72);", "props = flute(150, -360, 230, -600) + handFlute(w2[0] + 2, w2[1] + 20, .82, -72);")
rep("const e = [-150, -600], w = [-36, -760]; const e2 = [200, -640], w2 = [110, -800];", "const e = [-150, -610], w = [-40, -770]; const e2 = [180, -650], w2 = [100, -800];")
rep("handFlute(w[0] + 4, w[1] - 62, 1, 100) + handFlute(w2[0] + 10, w2[1] - 22, 1, 80)", "handFlute(w[0] + 2, w[1] - 52, .82, 100) + handFlute(w2[0] + 8, w2[1] - 20, .82, 80)")
rep("P('M-100,-560 C-106,-620 -140,-680 -152,-760 Q-150,-800 -70,-808 L70,-808 Q150,-800 152,-760 C140,-680 106,-620 100,-560 Q0,-540 -100,-560Z', 'url(#kSkin)')",
    "P('M-90,-560 C-96,-620 -124,-676 -136,-752 Q-134,-798 -64,-806 L64,-806 Q134,-798 136,-752 C124,-676 96,-620 90,-560 Q0,-542 -90,-560Z', 'url(#kSkin)')")
rep("${cap(-26, -836, 26, -836, 28, 28, 'url(#kSkin)')}${P('M-30,-840 L30,-840 L36,-790 L-36,-790Z', 'url(#kSkin)', 0)}", "${P('M-24,-846 L24,-846 L34,-796 L-34,-796Z', 'url(#kSkin)', 2.5)}${L('M-18,-830 Q0,-818 18,-830','#16306E',4,.4)}")
rep("L('M-140,-760 C-130,-700 -110,-640 -102,-580', '#16306E', 12, .3)", "L('M-126,-752 C-118,-696 -100,-636 -92,-580', '#16306E', 11, .3)")
s = s.replace("P('M-110,-560 Q0,-536 110,-560 L114,-508 Q0,-482 -114,-508Z', 'url(#kRed)')", "P('M-98,-560 Q0,-538 98,-560 L106,-508 Q0,-484 -106,-508Z', 'url(#kRed)')")
s = s.replace("L('M-112,-552 Q0,-528 112,-552 M-113,-514 Q0,-490 113,-514', 'url(#kGoldH)', 4)", "L('M-100,-552 Q0,-530 100,-552 M-105,-514 Q0,-492 105,-514', 'url(#kGoldH)', 4)")
s = s.replace('<rect x="-118" y="-568" width="236" height="14"', '<rect x="-104" y="-568" width="208" height="14"').replace("[-80, -40, 0, 40, 80].map(x => `<circle cx=\"${x}\" cy=\"-561\"", "[-70, -35, 0, 35, 70].map(x => `<circle cx=\"${x}\" cy=\"-561\"")
s = s.replace("L('M-74,-800 Q0,-690 74,-800', 'url(#kGold)', 6)}${L('M-82,-796 Q0,-650 82,-796', 'url(#kGold)', 4)", "L('M-66,-800 Q0,-694 66,-800', 'url(#kGold)', 6)}${L('M-74,-796 Q0,-656 74,-796', 'url(#kGold)', 4)")
rep("${[-56, 56].map(x => `<path d=\"M${x},-918 l0,30\" stroke=\"#FFF6D8\" stroke-width=\"3\" stroke-dasharray=\"4 4\"/>`).join('')}", "")
rep("const body = `${shawlBack(t)}${h.back}", "const hs = `translate(0,-842) scale(${KOPT.headScale || 1.14}) translate(0,842)`;\n  const body = `${KOPT.shawl === false ? '' : shawlBack(t)}<g transform=\"${hs}\">${h.back}</g>")
rep("${garlandK(t)}${h.front}", "${KOPT.garland === false ? '' : garlandK(t)}${KOPT.extraChest || ''}<g transform=\"${hs}\">${h.front}</g>")
rep("${shawlFront(t, [drapeR[0], drapeR[1]], [drapeL[0], drapeL[1]])}", "${KOPT.shawl === false ? '' : shawlFront(t, [drapeR[0], drapeR[1]], [drapeL[0], drapeL[1]])}")
rep("const x = side * (68 - 50 * u) + Math.sin(u * 3.1) * side * 6, y = -800 + u * 360;", "const x = side * (62 - 48 * u) + Math.sin(u * 3.1) * side * 6, y = -806 + u * 366;")
s = s.replace("const pts = []; const N = 46;", "const pts = []; const N = 60;")
rep("const feet = `${P('M-100,-34 C-112,-20 -116,-6 -104,2 L-36,2 C-30,-10 -32,-24 -40,-34Z', 'url(#kSkin)', 2.5)}${P('M100,-34 C112,-20 116,-6 104,2 L36,2 C30,-10 32,-24 40,-34Z', 'url(#kSkin)', 2.5)}",
    "const foot = sx => `<g transform=\"scale(${sx},1)\">${P('M-44,-36 C-50,-20 -66,-10 -92,-6 C-106,-4 -110,6 -98,10 L-52,10 C-40,10 -34,0 -34,-12 L-36,-36Z', 'url(#kSkin)', 2.5)}${[-96, -86, -76, -66].map((x, i) => `<ellipse cx=\"${x}\" cy=\"${5 - i}\" rx=\"6\" ry=\"5\" fill=\"#3E6ACA\" stroke=\"${KOL}\" stroke-width=\"1.4\"/>`).join('')}${L('M-46,-24 Q-60,-14 -78,-12', '#16306E', 2.5, .5)}</g>`;\n  const feet = `${foot(1)}${foot(-1)}")
s = s.replace("${L('M-98,-6 L-44,-6 M98,-6 L44,-6', '#F2C24A', 5)}${[-92, -80, -68, -56, 56, 68, 80, 92].map(x => `<circle cx=\"${x}\" cy=\"-1\" r=\"3\" fill=\"#E8303A\"/>`).join('')}`;", "${L('M-34,-30 Q-40,-22 -52,-22 M34,-30 Q40,-22 52,-22', '#F2C24A', 6)}`;")
a = s.index("const legL = P("); b = s.index("return legL + legR + pleats + hems + front;")
s = s[:a] + '''const legL = P(`M-96,-520 C-120,-420 -138,-300 -134,-190 C-130,-120 -106,-70 -84,-44 L-28,-44 C-24,-120 -22,-260 -4,-420 Z`, 'url(#kPit)');
  const legR = P(`M96,-520 C120,-420 138,-300 134,-190 C130,-120 106,-70 84,-44 L28,-44 C24,-120 22,-260 4,-420 Z`, 'url(#kPit)');
  const pleats = L('M-84,-480 C-102,-380 -112,-260 -108,-120 M-60,-460 C-72,-360 -76,-240 -72,-80 M-38,-440 C-42,-340 -44,-200 -48,-64 M84,-480 C102,-380 112,-260 108,-120 M60,-460 C72,-360 76,-240 72,-80 M38,-440 C42,-340 44,-200 48,-64', '#B8720C', 3, .6)
    + L('M-110,-300 C-98,-220 -92,-140 -94,-74 M110,-300 C98,-220 92,-140 94,-74', '#FFF0A0', 5, .5) + L('M-128,-200 C-110,-196 -96,-170 -90,-130 M128,-200 C110,-196 96,-170 90,-130', '#B8720C', 3, .5);
  const hems = `${P('M-88,-50 L-26,-50 L-30,-30 L-86,-30Z', 'url(#kRed)', 2.5)}${P('M88,-50 L26,-50 L30,-30 L86,-30Z', 'url(#kRed)', 2.5)}${L('M-86,-40 L-28,-40 M86,-40 L28,-40', 'url(#kGoldH)', 4)}`;
  const front = P(`M-30,-500 C-40,-420 -52,-330 ${-56 + sw},-262 L${-36 + sw},-272 L${-18 + sw},-256 L${0 + sw},-270 L${18 + sw},-256 L${36 + sw},-272 L${56 + sw},-262 C52,-330 40,-420 30,-500Z`, 'url(#kPit)', 2.5)
    + L(`M-18,-490 Q-28,-380 ${-36 + sw},-272 M0,-490 Q0,-380 ${0 + sw},-270 M18,-490 Q28,-380 ${36 + sw},-272`, '#B8720C', 2.5, .65)
    + L(`M${-56 + sw},-262 L${-36 + sw},-272 L${-18 + sw},-256 L${0 + sw},-270 L${18 + sw},-256 L${36 + sw},-272 L${56 + sw},-262`, '#D41A2A', 5);
  ''' + s[b:]
a = s.index("function shawlBack"); b = s.index("// ---------- head ----------")
s = s[:a] + '''function shawlBack(t) {
  const w = Math.sin(t * 1.0) * 6;
  return P(`M-128,-800 Q0,-830 128,-800 C150,-760 158,-720 ${150 + w},-680 L${-150 + w},-680 C-158,-720 -150,-760 -128,-800Z`, 'url(#kShawl)') + L('M-120,-790 Q0,-818 120,-790', '#C8640A', 3, .5);
}
function ribbon(x0, y0, pts, w0, w1, fill) {
  const all = [[x0, y0], ...pts], n = all.length, Lp = [], Rp = [];
  for (let i = 0; i < n; i++) { const a = all[Math.max(0, i - 1)], b = all[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], ln = Math.hypot(dx, dy) || 1, nx = -dy / ln, ny = dx / ln, w = w0 + (w1 - w0) * i / (n - 1);
    Lp.push([all[i][0] + nx * w, all[i][1] + ny * w]); Rp.push([all[i][0] - nx * w, all[i][1] - ny * w]); }
  const path = 'M' + Lp.map(p => `${r1(p[0])},${r1(p[1])}`).join(' L') + ' L' + Rp.reverse().map(p => `${r1(p[0])},${r1(p[1])}`).join(' L') + 'Z';
  const end = Rp[0];
  return P(path, fill, 2.5) + L(`M${r1(Lp[n - 1][0])},${r1(Lp[n - 1][1])} L${r1(end[0])},${r1(end[1])}`, 'url(#kGoldH)', 7);
}
function shawlFront(t, la, ra) {
  const w = Math.sin(t * 1.0 + 1) * 10;
  const curve = (o, side) => { const pts = []; for (let i = 1; i <= 14; i++) { const k = i / 14; pts.push([o[0] + side * (k * 36 + Math.sin(k * Math.PI * 1.6) * 18) + side * w * k, o[1] + k * 330]); } return pts; };
  const left = ribbon(la[0] + 6, la[1] - 8, curve([la[0] + 6, la[1] - 8], -1), 14, 28, 'url(#kShawl)');
  const right = ribbon(ra[0] - 6, ra[1] - 8, curve([ra[0] - 6, ra[1] - 8], 1), 14, 28, 'url(#kShawl)');
  const fold = (o, side) => { const c = curve(o, side); return L('M' + c.slice(2, 12).map(p => `${r1(p[0] - side * 6)},${r1(p[1])}`).join(' L'), '#C8640A', 2.5, .55); };
  return left + right + fold([la[0] + 6, la[1] - 8], -1) + fold([ra[0] - 6, ra[1] - 8], 1);
}
''' + s[b:]
a = s.index("${P('M-64,-930 Q-96,-950"); b = s.index("`;", a)
leaf = lambda sx: f"<g transform=\"scale({sx},1)\">${{P('M-60,-930 C-76,-934 -86,-950 -84,-966 C-74,-956 -66,-950 -58,-950Z', 'url(#kGold)', 2, '#5a3606')}}${{P('M-62,-940 C-82,-952 -86,-976 -76,-992 C-70,-976 -64,-966 -58,-962Z', 'url(#kGold)', 2, '#5a3606')}}${{P('M-60,-952 C-70,-972 -66,-996 -54,-1006 C-54,-988 -52,-976 -50,-968Z', 'url(#kGold)', 2, '#5a3606')}}<circle cx=\"-66\" cy=\"-944\" r=\"4\" fill=\"url(#kGem)\"/></g>"
s = s[:a] + leaf(1) + leaf(-1) + s[b:]
a = s.index("function headK"); b = s.index("// ---------- torso ----------")
s = s[:a] + open(sys.argv[2]).read() + s[b:]
s = s.replace('<linearGradient id="kFlute"', '<radialGradient id="kIris" cx=".45" cy=".35" r=".7"><stop offset="0" stop-color="#9A5A24"/><stop offset=".6" stop-color="#4A2410"/><stop offset="1" stop-color="#1A0A04"/></radialGradient><radialGradient id="kBlush"><stop offset="0" stop-color="#D86AAA" stop-opacity=".35"/><stop offset="1" stop-color="#D86AAA" stop-opacity="0"/></radialGradient>\n  <linearGradient id="kFlute"', 1)
s = "let KOPT = {};\n" + s
rep("return `${feather}", "return `${KOPT.feather === false ? '' : feather}")
s = s.replace("  } else { // relaxed, flute in left hand", """  } else if (pose === 'namaste') {
    const e = [-150, -640], w = [-22, -700]; const e2 = [150, -640], w2 = [22, -700];
    rArm = seg2(SR, e, 25, 19, -1) + seg2(e, w, 18, 13, -1) + armlet([lerpK(SR[0], e[0], .42), lerpK(SR[1], e[1], .42)], angOf(SR, e) + 90, 25);
    lArm = seg2(SL, e2, 25, 19, 1) + seg2(e2, w2, 18, 13, 1) + armlet([lerpK(SL[0], e2[0], .42), lerpK(SL[1], e2[1], .42)], angOf(SL, e2) + 90, 25);
    props = P('M-20,-680 Q-24,-736 -2,-786 L2,-786 Q24,-736 20,-680 Q0,-668 -20,-680Z', 'url(#kSkin)', 2.4) + L('M0,-782 L0,-676', KOL, 1.8);
    drapeR = e; drapeL = e2;
  } else { // relaxed, flute in left hand""", 1)
s = s.replace("function lerpK(a, b, k)", """function chakraK(t, x, y) { const a = t * 150; let teeth = 'M'; for (let i = 0; i < 48; i++) { const an = i * Math.PI / 24, rr = i % 2 ? 36 : 30; teeth += `${r1(Math.cos(an) * rr)},${r1(Math.sin(an) * rr)} `; }
  return `<circle cx="${x}" cy="${y}" r="110" fill="url(#kAura)"/><g transform="translate(${x},${y}) rotate(${r1(a)})"><path d="${teeth}Z" fill="url(#kGold)" stroke="#7a4806" stroke-width="2"/><circle r="26" fill="#E8A82A" stroke="#7a4806" stroke-width="2"/>${[...Array(8)].map((_, i) => `<line x1="0" y1="0" x2="${r1(24 * Math.cos(i * .785))}" y2="${r1(24 * Math.sin(i * .785))}" stroke="#8a5a0c" stroke-width="3"/>`).join('')}<circle r="8" fill="#FFF8D8"/></g>`; }
function spearK(t, x) { return `<rect x="${x - 6}" y="-1100" width="12" height="1100" rx="5" fill="url(#kFlute)" stroke="#4a2408" stroke-width="2"/>${[-1000, -700, -300].map(y => `<rect x="${x - 8}" y="${y}" width="16" height="10" rx="3" fill="url(#kGoldH)"/>`).join('')}<path d="M${x},-1240 C${x + 26},-1180 ${x + 22},-1130 ${x + 10},-1100 L${x - 10},-1100 C${x - 22},-1130 ${x - 26},-1180 ${x},-1240Z" fill="url(#kGold)" stroke="#5a3606" stroke-width="2.5"/>${L(`M${x},-1230 L${x},-1106`, '#FFF4C0', 2)}<path d="M${x - 18},-1100 L${x + 18},-1100 L${x + 10},-1086 L${x - 10},-1086Z" fill="url(#kGoldH)" stroke="#5a3606" stroke-width="2"/>`; }
function lerpK(a, b, k)""")
open(p, 'w').write(s); print('patched; missed:', miss)
