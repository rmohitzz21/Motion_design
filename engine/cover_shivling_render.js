// node cover_shivling_render.js [ig|yt]  -> ../output/Shivling_IG_Cover.png / Shivling_YouTube_Thumbnail.png
const { chromium } = require('playwright');
const path = require('path');
const jobs = { ig: [1080, 1920, 'shivIgCover', 'Shivling_IG_Cover.png'], yt: [1280, 720, 'shivYtThumb', 'Shivling_YouTube_Thumbnail.png'] };
(async () => {
  const b = await chromium.launch();
  for (const k of process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(jobs)) {
    const [w, h, fn, file] = jobs[k];
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    p.on('pageerror', e => console.log('ERR', e.message));
    await p.goto('file://' + __dirname + '/cover_shivling.html');
    await p.evaluate(() => document.fonts.ready);
    await p.evaluate(n => window[n](), fn);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(__dirname, '..', 'output', file), type: 'png', clip: { x: 0, y: 0, width: w, height: h } });
    await p.close();
    console.log('ok', file);
  }
  await b.close();
})();
