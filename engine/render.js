// node render.js <startFrame> <endFrame> <out.mp4>   (24 fps)
const { chromium } = require('playwright'); const { spawn } = require('child_process');
(async () => {
  const [a, b, out] = [parseInt(process.argv[2]), parseInt(process.argv[3]), process.argv[4]];
  const br = await chromium.launch({ args: ['--disable-dev-shm-usage', '--disable-extensions'] });
  const p = await br.newPage({ viewport: { width: 1080, height: 1920 } });
  p.setDefaultTimeout(90000);
  await p.goto('file://' + __dirname + '/index.html'); await p.evaluate(() => document.fonts.ready);
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', '24', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-crf', '20', '-preset', 'ultrafast', '-pix_fmt', 'yuv420p', '-r', '24', out + '.tmp.mp4'], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = a; i < b; i++) {
    await p.evaluate(t => { renderAt(t); }, i / 24);
    let buf, tries = 0;
    for (;;) {
      try { buf = await p.screenshot({ type: 'jpeg', quality: 72, timeout: 90000, animations: 'disabled' }); break; }
      catch (e) { if (++tries >= 2) throw e; console.log('retry shot', i, tries); }
    }
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 200 === 0) console.log(out, i);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await br.close();
  require('fs').renameSync(out + '.tmp.mp4', out); console.log('done', out);
})();
