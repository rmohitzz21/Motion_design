// Shivling IG cover 1080×1920. Text stays inside the IG 4:5 crop (y 285–1635).
function shivIgCover() {
  T = 2.2; UID = 0;
  const t = 2.2;
  const scene = `${shrineWarm(t)}<rect width="1080" height="1920" fill="#0A0418" opacity=".35"/>
    ${glow(540, 1250, 640, 'gGold', .6)}${glow(780, 1280, 380, 'gSilver', .55)}
    ${place(300, 1790, .66, MAHADEV(t, { look: 2 }))}
    ${place(750, 1600, .86, SHIVLING({ glow: .75, silver: .7, cosmos: .6, flowers: true }))}
    ${particles(t, 31, 26, '#FFE8A0', [0, 900, 1080, 1700], 10, 2.5)}${petals(t, 33, 14)}`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${defs()}${kdefs()}${mdefs()}${skinDefs()}${jdefs()}
    <defs><linearGradient id="igTopS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset=".75" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs>
    ${scene}<rect width="1080" height="1920" fill="url(#vign)"/><rect width="1080" height="1000" fill="url(#igTopS)"/></svg>`;
  const html = `<div class="pill" style="top:318px;font-size:38px;padding:12px 40px">शिव पुराण</div>
    <div class="ttl" style="top:404px;width:1080px;font-size:124px">शिवलिंग का</div>
    <div class="ttl" style="top:548px;width:1080px;font-size:124px">असली अर्थ</div>
    <div class="sub" style="top:724px;left:60px;width:960px;font-size:56px">मूर्ति और लिंग — <b>दोनों क्यों?</b></div>
    <div class="brand" style="top:830px;width:1080px;font-size:54px">सनातन धरोहर</div>`;
  document.getElementById('stage').innerHTML = svg;
  document.getElementById('ov').innerHTML = html;
}
// YouTube thumbnail 1280×720 — bottom-right corner kept clear for the timestamp.
function shivYtThumb() {
  T = 2.2; UID = 0;
  const t = 2.2;
  const steps = [...Array(6)].map((_, i) => { const y = 720 - i * 26, w = 760 - i * 40; return `<rect x="${330 - w / 2}" y="${y - 26}" width="${w}" height="26" fill="${i % 2 ? '#C8962A' : '#E8B23A'}" stroke="#5a3606" stroke-width="2" opacity=".85"/>`; }).join('');
  const diyas = [[40, 560], [640, 560]].map(([x, y], i) => `${glow(x, y - 20, 80, 'gFire', .9)}<path d="M${x - 16},${y} Q${x},${y + 14} ${x + 16},${y}Z" fill="url(#gold)"/><path d="M${x},${y - 3} Q${x - 7},${y - 18} ${x},${y - 34} Q${x + 7},${y - 18} ${x},${y - 3}Z" fill="#FFE07a"/>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">${defs()}${kdefs()}${mdefs()}${skinDefs()}${jdefs()}
    <defs><linearGradient id="ytS" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3A1608"/><stop offset=".5" stop-color="#1E0A12"/><stop offset="1" stop-color="#0A0618"/></linearGradient></defs>
    <rect width="1280" height="720" fill="url(#ytS)"/>${twinkle(t, 41, 40, [640, 0, 1280, 720])}
    ${glow(330, 380, 460, 'gGold', .6)}${glow(450, 420, 260, 'gSilver', .55)}${steps}${diyas}
    ${place(170, 712, .5, MAHADEV(t, { look: 2 }))}
    ${place(450, 640, .6, SHIVLING({ glow: .8, silver: .7, cosmos: .6, flowers: true }))}
    ${particles(t, 43, 18, '#FFE8A0', [0, 200, 700, 700], 10, 2)}</svg>`;
  const html = `<div class="pill" style="top:40px;left:980px;font-size:30px;padding:8px 28px">शिव पुराण</div>
    <div class="ttl" style="top:116px;left:700px;width:560px;font-size:100px;line-height:1.08">शिवलिंग का<br>असली अर्थ</div>
    <div class="sub" style="top:362px;left:700px;width:560px;font-size:44px">मूर्ति और लिंग —<br><b>दोनों क्यों?</b></div>
    <div class="brand" style="top:508px;left:700px;width:560px;font-size:38px">सनातन धरोहर</div>`;
  document.getElementById('stage').innerHTML = svg;
  document.getElementById('ov').innerHTML = html;
}
