// node cover_render.js  -> ../output/Jambavan_IG_Cover.png and Jambavan_YouTube_Thumbnail.png
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const out = path.join(__dirname, '..', 'output');
  const b = await chromium.launch();
  const jobs = [['ig', 1080, 1920, 'Jambavan_IG_Cover.png'], ['yt', 1280, 720, 'Jambavan_YouTube_Thumbnail.png']];
  for (const [kind, w, h, file] of jobs) {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    p.on('pageerror', e => console.log('ERR', e.message));
    await p.goto('file://' + __dirname + '/cover.html');
    await p.evaluate(() => document.fonts.ready);
    await p.evaluate(k => drawCover(k), kind);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(out, file), type: 'png' });
    await p.close();
    console.log('ok', file);
  }
  await b.close();
})();
