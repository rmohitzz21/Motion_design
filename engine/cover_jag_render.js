// node cover_tel_render.js  -> ../output/HanumanTel_IG_Cover.png and HanumanTel_YouTube_Thumbnail.png
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  for (const [kind, w, h, file] of [['p1', 1080, 1920, 'Nabakalevar_Part1_IG_Cover.png'], ['p2', 1080, 1920, 'Nabakalevar_Part2_IG_Cover.png'], ['yt', 1280, 720, 'Nabakalevar_YouTube_Thumbnail.png']]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    p.on('pageerror', e => console.log('ERR', e.message));
    await p.goto('file://' + __dirname + '/cover_jag.html');
    await p.evaluate(() => document.fonts.ready);
    await p.evaluate(k => jagCover(k), kind);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(__dirname, '..', 'output', file), type: 'png' });
    await p.close();
    console.log('ok', file);
  }
  await b.close();
})();
