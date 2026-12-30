// node render.js stills 1,5,7   |   node render.js video keluaran.mp4
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const { spawn } = require('child_process');
const ROOT = path.resolve(__dirname, '../..'), D = path.join(ROOT, 'klip-3d-uji'), FPS = 30, DUR = 13.2;
const files = { '/': [__dirname + '/index.html', 'text/html'], '/scene.js': [__dirname + '/scene.js', 'text/javascript'], '/three/three.module.js': [ROOT + '/kit/node_modules/three/build/three.module.js', 'text/javascript'], '/logo.png': [ROOT + '/petani-pepaya/web/logo.png', 'image/png'], '/words.json': [D + '/audio/edge_words.json', 'application/json'] };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('console', (m) => { if (m.type() === 'error') console.log('[err]', m.text()); }); p.on('pageerror', (e) => console.log('[err]', e.message));
  await p.route('http://klip.local/**', (r) => { const f = files[new URL(r.request().url()).pathname]; f ? r.fulfill({ body: fs.readFileSync(f[0]), contentType: f[1] }) : r.fulfill({ status: 404, body: '' }); });
  await p.goto('http://klip.local/'); await p.waitForFunction(() => window.ready, null, { timeout: 60000 });
  const shot = async (t, q) => { await p.evaluate((t) => window.renderFrame(t), t); return p.screenshot({ type: 'jpeg', quality: q }); };
  if (process.argv[2] === 'stills') { for (const t of process.argv[3].split(',')) fs.writeFileSync(path.join(process.argv[4], `k_${(+t).toFixed(1).padStart(4, '0')}.jpg`), await shot(+t, 90)); }
  else {
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-i', D + '/audio/vo_edge.wav', '-af', 'apad', '-t', String(DUR), '-c:v', 'libx264', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-movflags', '+faststart', process.argv[3]], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = 0; i < Math.round(DUR * FPS); i++) { if (!ff.stdin.write(await shot(i / FPS, 92))) await new Promise((r) => ff.stdin.once('drain', r)); if (i % 60 === 0) console.log('frame', i); }
    ff.stdin.end(); await new Promise((r) => ff.on('close', r)); console.log('selesai');
  }
  await b.close();
})();
