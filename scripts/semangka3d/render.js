// node render_cerita.js stills t1,t2 folder   |   node render_cerita.js part <frameAwal> <frameAkhir> keluaran.mp4
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const cp = require('child_process');
const ROOT = path.resolve(__dirname, '../..'), FPS = 30;
const AUDIO = '/root/reels/kerja_semangka/vo.wav'; // suara saja, untuk gerak mulut
const files = { '/': [__dirname + '/semangka.html', 'text/html'], '/semangka_scene.js': [__dirname + '/semangka_scene.js', 'text/javascript'], '/data.js': [__dirname + '/data.js', 'text/javascript'], '/three/three.module.js': [ROOT + '/kit/node_modules/three/build/three.module.js', 'text/javascript'], '/three/addons/RoundedBoxGeometry.js': [ROOT + '/kit/node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js', 'text/javascript'], '/logo.png': [ROOT + '/petani-pepaya/web/logo.png', 'image/png'] };
const pcm = cp.execFileSync('ffmpeg', ['-v', 'error', '-i', AUDIO, '-f', 'f32le', '-ac', '1', '-ar', '6000', '-'], { maxBuffer: 1 << 26 });
const ENV = []; for (let i = 0; i + 800 <= pcm.length; i += 800) { let s = 0; for (let j = 0; j < 200; j++) s += pcm.readFloatLE(i + j * 4) ** 2; ENV.push(+Math.min(1, Math.sqrt(s / 200) * 4).toFixed(3)); }
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('console', (m) => { if (m.type() === 'error') console.log('[err]', m.text()); }); p.on('pageerror', (e) => console.log('[err]', e.message));
  await p.route('http://klip.local/**', (r) => { const u = new URL(r.request().url()).pathname; if (u === '/env.json') return r.fulfill({ body: JSON.stringify(ENV), contentType: 'application/json' }); const f = files[u]; f ? r.fulfill({ body: fs.readFileSync(f[0]), contentType: f[1] }) : r.fulfill({ status: 404, body: '' }); });
  await p.goto('http://klip.local/'); await p.waitForFunction(() => window.ready, null, { timeout: 60000 });
  const shot = async (t, q) => { await p.evaluate((t) => window.renderFrame(t), t); return p.screenshot({ type: 'jpeg', quality: q }); };
  if (process.argv[2] === 'stills') { for (const t of process.argv[3].split(',')) fs.writeFileSync(path.join(process.argv[4], `c_${(+t).toFixed(1).padStart(5, '0')}.jpg`), await shot(+t, 85)); }
  else {
    const [from, to, out] = [+process.argv[3], +process.argv[4], process.argv[5]];
    const ff = cp.spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-maxrate', '14M', '-bufsize', '20M', '-pix_fmt', 'yuv420p', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = Math.max(0, from - 25); i < from; i++) await p.evaluate((t) => window.renderFrame(t), i / FPS); // pemanasan pegas
    for (let i = from; i < to; i++) { if (!ff.stdin.write(await shot(i / FPS, 92))) await new Promise((r) => ff.stdin.once('drain', r)); if ((i - from) % 150 === 0) console.log('frame', i); }
    ff.stdin.end(); await new Promise((r) => ff.on('close', r)); console.log('selesai', out);
  }
  await b.close();
})();
