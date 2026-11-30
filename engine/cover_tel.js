// Hanuman tel covers: IG 1080×1920 (text inside the 4:5 crop y 285–1635) and YouTube 1280×720.
function telSvg(w, h, inner) {
  T = 1.0; UID = 0;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${defs()}${kdefs()}${mdefs()}${skinDefs()}${jdefs()}${shdefs()}
    <defs><linearGradient id="topShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".65"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs>${inner}</svg>`;
}
function telCover(kind) {
  const t = 1.0;
  let svg, html, w, h;
  if (kind === 'yt') {
    w = 1280; h = 720;
    svg = telSvg(w, h, `<g transform="translate(0,-760) scale(1.186)">${divineGold(t)}</g>
      ${halo(860, 300, 150, t)}${place(860, 760, .52, HANUMAN(t, { pose: 'relaxed', bowl: true, look: 2 }))}${halo(1130, 330, 130, t, '#8AC0FF')}${place(1130, 770, .48, SHANI(t, { pose: 'namaste', sword: false }))}
      ${oilStream(960, 528, 1063, 410, t, 1)}${healGlow(t, 1130, 420, .4)}<rect width="${w}" height="${h}" fill="url(#vign)"/>`);
    html = `<div class="pill" style="top:40px;left:56px;transform:none;font-size:30px;padding:8px 26px">असली वजह</div>
      <div class="ttl" style="top:110px;left:48px;width:640px;text-align:left;font-size:96px;line-height:1.05">हनुमान जी को<br>तेल क्यों?</div>
      <div class="sub" style="top:360px;left:52px;width:600px;text-align:left;font-size:46px">रावण · <b>शनि देव</b> · सरसों का तेल</div>
      <div class="brand" style="top:520px;left:52px;width:420px;text-align:left;font-size:40px">सनातन धरोहर</div>`;
  } else {
    w = 1080; h = 1920;
    svg = telSvg(w, h, `${divineGold(t)}${halo(300, 1180, 240, t)}${place(300, 1900, .84, HANUMAN(t, { pose: 'relaxed', bowl: true, look: 2 }))}${halo(800, 1250, 210, t, '#8AC0FF')}${place(800, 1900, .78, SHANI(t, { pose: 'namaste', sword: false }))}
      ${oilStream(494, 1490, 675, 1310, t, 1)}${healGlow(t, 800, 1320, .5)}<rect width="${w}" height="${h}" fill="url(#vign)"/><rect width="${w}" height="1000" fill="url(#topShade)"/>`);
    html = `<div class="pill" style="top:320px;font-size:40px;padding:12px 40px">असली वजह 99% नहीं जानते</div>
      <div class="ttl" style="top:410px;width:1080px;font-size:122px">हनुमान जी को</div>
      <div class="ttl" style="top:548px;width:1080px;font-size:136px">तेल क्यों?</div>
      <div class="sub" style="top:730px;left:60px;width:960px;font-size:56px">रावण की कैद में <b>शनि देव</b></div>
      <div class="brand" style="top:830px;width:1080px;font-size:54px">सनातन धरोहर</div>`;
  }
  document.body.style.width = w + 'px'; document.body.style.height = h + 'px';
  for (const id of ['stage', 'ov']) { const el = document.getElementById(id); el.style.width = w + 'px'; el.style.height = h + 'px'; }
  document.getElementById('stage').innerHTML = svg;
  document.getElementById('ov').innerHTML = html;
}

