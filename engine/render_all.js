// node render_all.js <endFrame> [parts=2]   -> p1.mp4 ... pN.mp4 rendered in parallel (24 fps; endFrame = total seconds * 24)
const { spawn } = require('child_process');
const end = parseInt(process.argv[2]), parts = parseInt(process.argv[3] || '2');
if (!end) { console.log('usage: node render_all.js <endFrame> [parts=2]'); process.exit(1); }
const size = Math.ceil(end / parts);
Promise.all(Array.from({ length: parts }, (_, i) => new Promise((res, rej) => {
  const a = i * size, b = Math.min(end, a + size);
  spawn(process.execPath, [__dirname + '/render.js', a, b, `p${i + 1}.mp4`], { cwd: __dirname, stdio: 'inherit' })
    .on('close', c => c === 0 ? res() : rej(new Error(`part ${i + 1} exited ${c}`)));
}))).then(() => console.log('all parts done'), e => { console.error(e.message); process.exit(1); });
