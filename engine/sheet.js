// node sheet.js <name> [--png]   -> ../assets/characters/<File>_Character_Sheet.png (+ transparent pose PNGs with --png)
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const name = process.argv[2], png = process.argv.includes('--png'), out = path.join(__dirname, '..', 'assets', 'characters');
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 2560, height: 1600 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + __dirname + '/sheet.html'); await p.evaluate(() => document.fonts.ready);
  const file = await p.evaluate(n => SHEETS[n].file, name);
  await p.evaluate(n => { drawSheet(n); return document.fonts.ready; }, name);
  await p.screenshot({ path: path.join(out, `${file}_Character_Sheet.png`) });
  if (png) {
    await p.setViewportSize({ width: 1080, height: 1920 });
    const n = await p.evaluate(nm => SHEETS[nm].poses.length, name);
    for (let i = 0; i < n; i++) { await p.evaluate(([nm, k]) => drawPose(nm, k), [name, i]); await p.screenshot({ path: path.join(out, `${file}_Pose${i + 1}_Transparent.png`), omitBackground: true }); }
  }
  if (errs.length) console.log('ERR', errs.slice(0, 5)); else console.log('ok', file);
  await b.close();
})();
