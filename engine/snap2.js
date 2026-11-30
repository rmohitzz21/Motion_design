// node snap.js 3 12.5 40   -> snaps/<t>.jpg test frames
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); await p.goto('file://' + __dirname + '/index2.html'); await p.evaluate(() => document.fonts.ready);
  require('fs').mkdirSync(__dirname + '/snaps2', { recursive: true });
  for (const a of process.argv.slice(2)) { await p.evaluate(t => { renderAt(t); return document.fonts.ready; }, parseFloat(a)); await p.screenshot({ path: `${__dirname}/snaps2/${a}.jpg`, type: 'jpeg', quality: 80 }); }
  if (errs.length) console.log('ERR', errs.slice(0, 5)); await b.close(); })();
