// node cover_tel_render.js  -> ../output/HanumanTel_IG_Cover.png and HanumanTel_YouTube_Thumbnail.png
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  for (const [kind, w, h, file] of [['ig', 1080, 1920, 'HanumanTel_IG_Cover.png'], ['yt', 1280, 720, 'HanumanTel_YouTube_Thumbnail.png']]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    p.on('pageerror', e => console.log('ERR', e.message));
    await p.goto('file://' + __dirname + '/cover_tel.html');
    await p.evaluate(() => document.fonts.ready);
    await p.evaluate(k => telCover(k), kind);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(__dirname, '..', 'output', file), type: 'png' });
    await p.close();
    console.log('ok', file);
  }
  await b.close();
})();
