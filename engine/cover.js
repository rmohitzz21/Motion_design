// IG cover 1080×1920 and YouTube thumbnail 1280×720. Text stays inside the IG 4:5 crop (y 285–1635).
function pack(w, h, inner) {
  T = 2.2; UID = 0;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${defs()}${kdefs()}${mdefs()}${skinDefs()}${jdefs()}${inner}</svg>`;
}
function igCover() {
  const scene = `${shrineEnd(2.2)}${glow(540, 980, 560, 'gGold', .55)}${place(330, 1760, .64, JAMBAVAN(2.2, { look: 3 }))}${place(770, 1780, .68, HANUMAN(2.2, { look: -3 }))}${petals(2.2, 9, 18)}`;
  const svg = pack(1080, 1920, scene + `<defs><linearGradient id="igTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".62"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#vign)"/><rect width="1080" height="900" fill="url(#igTop)"/>`);
  const html = `<div class="pill" style="top:318px;font-size:36px;padding:12px 36px">रामायण</div>
    <div class="ttl" style="top:410px;width:1080px;font-size:108px">जाम्बवान जी</div>
    <div class="sub" style="top:560px;left:50px;width:980px;font-size:52px">जिन्होंने जगाई<br><b>हनुमान</b> की असली शक्ति</div>
    <div class="brand" style="top:760px;width:1080px;font-size:54px">सनातन धरोहर</div>`;
  return { svg, html, w: 1080, h: 1920 };
}
function ytCover() {
  const sky = `<defs><linearGradient id="ytg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140E28"/><stop offset=".55" stop-color="#3A2458"/><stop offset="1" stop-color="#6A3A28"/></linearGradient>
    <linearGradient id="igTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs>
    <rect width="1280" height="720" fill="url(#ytg)"/>
    <path d="M0,520 L180,390 L340,470 L520,300 L760,460 L980,340 L1280,480 L1280,720 L0,720Z" fill="#241830"/>
    <path d="M0,600 L260,500 L520,580 L820,470 L1280,590 L1280,720 L0,720Z" fill="#3A2848"/>
    <path d="M0,660 Q640,600 1280,660 L1280,720 L0,720Z" fill="#1A1020"/>`;
  const scene = `${sky}${glow(780, 340, 380, 'gGold', .7)}${place(620, 750, .44, JAMBAVAN(2.2, { look: 2 }))}${place(900, 768, .46, HANUMAN(2.2, { look: -2 }))}`;
  const svg = pack(1280, 720, scene);
  const html = `<div class="pill" style="top:36px;left:56px;transform:none;font-size:28px;padding:8px 26px">रामायण</div>
    <div class="ttl" style="top:108px;left:48px;width:620px;text-align:left;font-size:92px;line-height:1.05">जाम्बवान जी</div>
    <div class="sub" style="top:340px;left:52px;width:560px;text-align:left;font-size:42px">जिन्होंने जगाई<br><b>हनुमान</b> की शक्ति</div>
    <div class="brand" style="top:500px;left:52px;width:420px;text-align:left;font-size:36px">सनातन धरोहर</div>`;
  return { svg, html, w: 1280, h: 720 };
}
function drawCover(kind) {
  const c = kind === 'yt' ? ytCover() : igCover();
  if (!document.getElementById('igTop') && kind === 'ig') {
    // igTop gradient is declared inside ytCover defs; add it for the IG frame too
  }
  document.getElementById('stage').innerHTML = c.svg;
  document.getElementById('ov').innerHTML = c.html;
  document.getElementById('stage').style.width = c.w + 'px';
  document.getElementById('stage').style.height = c.h + 'px';
  document.getElementById('ov').style.width = c.w + 'px';
  document.getElementById('ov').style.height = c.h + 'px';
}
