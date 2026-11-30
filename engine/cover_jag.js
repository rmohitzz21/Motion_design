// Nabakalevar covers: Part 1 + Part 2 IG (1080×1920, text inside 4:5 crop) and YouTube thumbnail (1280×720).
function jagCover(kind) {
  const t = 1.0; T = t; UID = 0;
  const defsAll = `${defs()}${kdefs()}${mdefs()}${skinDefs()}${jdefs()}${shdefs()}${jgdefs()}<defs><linearGradient id="topShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs>`;
  let w = 1080, h = 1920, scene, html;
  const pill = (txt, top, fs = 40) => `<div class="pill" style="top:${top}px;font-size:${fs}px;padding:12px 40px">${txt}</div>`;
  if (kind === 'p1') {
    scene = `${sanctum(t)}${glow(540, 1250, 800, 'gGold', .5)}${place(540, 1780, 1.0, TRINITY(t))}<rect width="${w}" height="${h}" fill="url(#vign)"/><rect width="${w}" height="1050" fill="url(#topShade)"/>`;
    html = `${pill('नवकलेवर का रहस्य · भाग 1', 318)}<div class="ttl" style="top:410px;width:1080px;font-size:118px">जहाँ भगवान</div><div class="ttl" style="top:548px;width:1080px;font-size:118px">देह त्यागते हैं</div>
      <div class="sub" style="top:720px;left:60px;width:960px;font-size:54px">पुरी के <b>श्री जगन्नाथ</b> का रहस्य</div><div class="brand" style="top:820px;width:1080px;font-size:54px">सनातन धरोहर</div>`;
  } else if (kind === 'p2') {
    scene = `${sanctum(t, .8)}${glow(540, 1350, 340, 'jgPadartha', .95)}<circle cx="540" cy="1350" r="34" fill="#fff"/>${place(300, 1900, .74, DAITAPATI(t, { blind: true, pose: 'namaste' }))}${place(790, 1900, .74, DAITAPATI(t + 1, { blind: true, pose: 'namaste', seed: 4 }))}<rect width="${w}" height="${h}" fill="url(#vign)"/><rect width="${w}" height="1050" fill="url(#topShade)"/>`;
    html = `${pill('नवकलेवर का रहस्य · भाग 2', 318)}<div class="ttl" style="top:410px;width:1080px;font-size:112px">उस रात पुरी में</div><div class="ttl" style="top:548px;width:1080px;font-size:124px">अंधेरा क्यों?</div>
      <div class="sub" style="top:720px;left:60px;width:960px;font-size:54px"><b>ब्रह्म पदार्थ</b> — जिसे किसी ने नहीं देखा</div><div class="brand" style="top:820px;width:1080px;font-size:54px">सनातन धरोहर</div>`;
  } else {
    w = 1280; h = 720;
    scene = `<g transform="translate(0,-900) scale(1.186)">${sanctum(t)}</g>${glow(930, 420, 420, 'gGold', .55)}${place(930, 690, .5, TRINITY(t, { diyas: false }))}<rect width="${w}" height="${h}" fill="url(#vign)"/>`;
    html = `<div class="pill" style="top:40px;left:56px;transform:none;font-size:30px;padding:8px 26px">पुरी · नवकलेवर</div>
      <div class="ttl" style="top:110px;left:48px;width:620px;text-align:left;font-size:88px;line-height:1.08">जहाँ भगवान<br>देह त्यागते हैं</div>
      <div class="sub" style="top:360px;left:52px;width:600px;text-align:left;font-size:42px">दारु ब्रह्म · <b>ब्रह्म पदार्थ</b> · नवयौवन</div>
      <div class="brand" style="top:520px;left:52px;width:420px;text-align:left;font-size:40px">सनातन धरोहर</div>`;
  }
  document.body.style.width = w + 'px'; document.body.style.height = h + 'px';
  for (const id of ['stage', 'ov']) { const el = document.getElementById(id); el.style.width = w + 'px'; el.style.height = h + 'px'; }
  document.getElementById('stage').innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${defsAll}${scene}</svg>`;
  document.getElementById('ov').innerHTML = html;
}
