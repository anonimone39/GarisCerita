import * as THREE from 'three';
import { RoundedBoxGeometry } from '/three/addons/RoundedBoxGeometry.js';
const W = 1080, H = 1920;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1.5); renderer.setSize(W, H); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.prepend(renderer.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color('#9fd6f5'); scene.fog = new THREE.Fog('#bfe4f7', 30, 75);
const cam = new THREE.PerspectiveCamera(38, W / H, .1, 200);
scene.add(new THREE.HemisphereLight('#fdf6e8', '#5a7a3a', 1.5));
const sun = new THREE.DirectionalLight('#fff0d0', 2.0); sun.position.set(8, 14, 10); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15 }); scene.add(sun);
const grad = new THREE.DataTexture(new Uint8Array([110, 190, 255]), 3, 1, THREE.RedFormat); grad.needsUpdate = true;
const mat = (c) => new THREE.MeshToonMaterial({ color: c, gradientMap: grad });
const inkCache = {};
const ink = (w) => inkCache[w] || (inkCache[w] = new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { w: { value: w } },
  vertexShader: 'uniform float w; void main(){ vec4 p = vec4(position,1.0); vec3 nn = normal;\n#ifdef USE_INSTANCING\n p = instanceMatrix*p; nn = mat3(instanceMatrix)*nn;\n#endif\n vec3 n = normalize(normalMatrix*nn); vec4 mv = modelViewMatrix*p; mv.xyz += n*w; gl_Position = projectionMatrix*mv; }',
  fragmentShader: 'void main(){ gl_FragColor = vec4(0.09,0.09,0.11,1.0); }' }));
function mesh(g, c, parent = scene, x = 0, y = 0, z = 0, line = 0) {
  const m = new THREE.Mesh(g, typeof c === 'string' ? mat(c) : c); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m);
  if (line) m.add(new THREE.Mesh(g, ink(line)));
  return m;
}
const box = (a, b, c) => new THREE.BoxGeometry(a, b, c), sph = (r, s = 32) => new THREE.SphereGeometry(r, s, s), cyl = (a, b, h, n = 16) => new THREE.CylinderGeometry(a, b, h, n);
const grp = (parent = scene, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

// ---------- lingkungan ----------
let acak2 = 911; const rn = () => (acak2 = (acak2 * 48271) % 2147483647) / 2147483647;
function tekstur(w, h, gambar, ulangX = 1, ulangY = 1) { const c = document.createElement('canvas'); c.width = w; c.height = h; gambar(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(ulangX, ulangY); t.anisotropy = 8; return t; }
const bercak = (x, w, h, warna, n, r0, r1) => { for (let i = 0; i < n; i++) { const px = rn() * w, py = rn() * h, r = r0 + rn() * (r1 - r0); x.fillStyle = warna[Math.floor(rn() * warna.length)]; for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) { x.beginPath(); x.ellipse(px + dx, py + dy, r, r * (.5 + .13 * (i % 3)), i % 6, 0, 7); x.fill(); } } };
const texRumput = tekstur(1024, 1024, (x, w, h) => { x.fillStyle = '#6aa83f'; x.fillRect(0, 0, w, h); bercak(x, w, h, ['rgba(130,190,70,.55)', 'rgba(70,135,40,.45)', 'rgba(150,200,80,.35)'], 260, 18, 80); bercak(x, w, h, ['rgba(150,120,60,.30)', 'rgba(120,95,45,.22)'], 40, 14, 50);
  for (let i = 0; i < 5200; i++) { const px = rn() * w, py = rn() * h; x.strokeStyle = ['#4f8a2c', '#86c24a', '#9fd25c', '#5c9a34'][i % 4]; x.lineWidth = 2.4; x.beginPath(); x.moveTo(px, py); x.lineTo(px + (rn() - .5) * 8, py - 5 - rn() * 10); x.stroke(); } }, 24, 15);
const texTanah = tekstur(512, 1024, (x, w, h) => { x.fillStyle = '#8a5a30'; x.fillRect(0, 0, w, h); bercak(x, w, h, ['rgba(60,35,15,.45)', 'rgba(165,112,62,.45)', 'rgba(105,68,36,.5)'], 420, 5, 34); bercak(x, w, h, ['#5a371b', '#b88452', '#6e4524', '#c79a66'], 900, 2, 7);
  x.strokeStyle = 'rgba(55,32,14,.30)'; x.lineWidth = 16; for (let px = 60; px < w; px += 100) { x.beginPath(); for (let py = 0; py <= h; py += 40) { const q = px + Math.sin(py * .025 + px) * 9; py ? x.lineTo(q, py) : x.moveTo(q, py); } x.stroke(); } }, 1, 2);
const tanahMat = new THREE.MeshToonMaterial({ map: texTanah, gradientMap: grad });
mesh(box(160, 1, 100), new THREE.MeshToonMaterial({ map: texRumput, gradientMap: grad }), scene, 0, -.5, 0);
const texAir = tekstur(256, 1024, (x, w, h) => { x.fillStyle = '#4ab0e0'; x.fillRect(0, 0, w, h); for (let i = 0; i < 150; i++) { x.strokeStyle = i % 3 ? 'rgba(255,255,255,.55)' : 'rgba(20,110,170,.45)'; x.lineWidth = 3 + rn() * 4; const px = rn() * w, py = rn() * h, L = 20 + rn() * 50; for (const dy of [-h, 0, h]) { x.beginPath(); x.moveTo(px, py + dy); x.quadraticCurveTo(px + 14, py + dy + L / 2, px, py + dy + L); x.stroke(); } } });
const airMat = new THREE.MeshBasicMaterial({ map: texAir });
const benda = new THREE.Object3D();
function sebar(geo, material, n, isi) { const m = new THREE.InstancedMesh(geo, material, n); for (let i = 0; i < n; i++) { benda.position.set(0, -99, 0); benda.rotation.set(0, 0, 0); benda.scale.set(1, 1, 1); const warna = isi(i, benda); benda.updateMatrix(); m.setMatrixAt(i, benda.matrix); if (warna) m.setColorAt(i, new THREE.Color(warna)); } m.receiveShadow = true; m.frustumCulled = false; scene.add(m); return m; }
for (const bx of [-3.4, 0, 3.4]) {
  mesh(new THREE.BoxGeometry(2.2, .34, 7), tanahMat, scene, bx, .1, -3, .04);
  for (const d of [-1, 1]) { const bibir = mesh(new THREE.CylinderGeometry(.11, .11, 7, 10), '#7a4c27', scene, bx + d * 1.08, .25, -3, .02); bibir.rotation.x = Math.PI / 2; }
  mesh(box(.5, .06, 7), airMat, scene, bx + 1.55, .03, -3);
  sebar(new THREE.IcosahedronGeometry(1, 0), mat('#ffffff'), 420, (i, o) => { o.position.set(bx + (rn() - .5) * 2.05, .27 + rn() * .02, -3 + (rn() - .5) * 6.9); o.rotation.set(rn() * 3, rn() * 3, rn() * 3); const s = .02 + rn() * rn() * .075; o.scale.set(s, s * .7, s); return ['#6b4222', '#9a683a', '#7d4f29', '#b07c4a'][i % 4]; });
  sebar(new THREE.BoxGeometry(.018, .012, .22), mat('#ffffff'), 130, (i, o) => { o.position.set(bx + (rn() - .5) * 1.9, .29, -3 + (rn() - .5) * 6.6); o.rotation.set(0, rn() * 3, (rn() - .5) * .4); return ['#e2c173', '#c9a356', '#efd596'][i % 3]; });
}
// rumpun rumput: helai melengkung yang bergoyang
const angin = { value: 0 }, kuat = { value: 1 };
function rumpunGeo() { const pos = [], col = []; const bawah = new THREE.Color('#47802a'), atas = new THREE.Color('#b4e064');
  for (let h = 0; h < 7; h++) { const a = h * 2.4, r = .02 + (h % 3) * .035, tinggi = .2 + (h % 4) * .06, rebah = .08 + (h % 3) * .05, cx = Math.cos(a), cz = Math.sin(a), lebar = .024;
    const titik = (k) => [cx * (r + rebah * k * k), tinggi * (k - .15 * k * k), cz * (r + rebah * k * k)]; const sisi = (p, w, d) => [p[0] - cz * w * d, p[1], p[2] + cx * w * d];
    const seg = [0, .55, 1]; for (let j = 0; j < 2; j++) { const k0 = seg[j], k1 = seg[j + 1], p0 = titik(k0), p1 = titik(k1), w0 = lebar * (1 - k0 * .9), w1 = lebar * (1 - k1 * .9);
      for (const [p, k] of [[sisi(p0, w0, -1), k0], [sisi(p0, w0, 1), k0], [sisi(p1, w1, 1), k1], [sisi(p0, w0, -1), k0], [sisi(p1, w1, 1), k1], [sisi(p1, w1, -1), k1]]) { pos.push(...p); const c = bawah.clone().lerp(atas, k); col.push(c.r, c.g, c.b); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); const nr = g.attributes.normal; for (let i = 0; i < nr.count; i++) nr.setXYZ(i, 0, 1, 0); return g; }
function bergoyang(m) { m.onBeforeCompile = (sh) => { sh.uniforms.uAngin = angin; sh.uniforms.uKuat = kuat; sh.vertexShader = 'uniform float uAngin; uniform float uKuat;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvec3 ip = instanceMatrix[3].xyz; float gy = sin(uAngin*2.1 + ip.x*.9 + ip.z*.7) + .5*sin(uAngin*4.3 + ip.z*1.9); float t2 = position.y*position.y; transformed.x += gy*t2*.9*uKuat; transformed.z += gy*t2*.35*uKuat;'); }; return m; }
const bebas = (x, z) => !([-30.6, -27.2, -23.8, -20.4, -17, -13.6, -10.2, -6.8, -3.4, 0, 3.4, 6.8, 10.2, 13.6, 17, 20.4, 23.8, 27.2, 30.6, 34].some((bx) => x > bx - 1.25 && x < bx + 1.95 && z > -6.7 && z < .7) || (Math.abs(x + .3) < .75 && z > .9 && z < 11) || (Math.abs(x) < 2.6 && z > 13.3 && z < 17) || Math.hypot(x + 2.05, z - 1.5) < .55);
const titikBebas = (x0, x1, z0, z1) => { for (let i = 0; i < 40; i++) { const x = x0 + rn() * (x1 - x0), z = z0 + rn() * (z1 - z0); if (bebas(x, z)) return [x, z]; } return [30, 30]; };
sebar(rumpunGeo(), bergoyang(new THREE.MeshToonMaterial({ vertexColors: true, side: THREE.DoubleSide, gradientMap: grad })), 3600, (i, o) => { const [x, z] = i < 2400 ? titikBebas(-7, 7, -7.3, 10) : titikBebas(-32, 36, -15, 15); o.position.set(x, 0, z); o.rotation.y = rn() * 6.3; const s = .65 + rn() * .75; o.scale.set(s, s * (.8 + rn() * .6), s); return ['#ffffff', '#e4f5c8', '#fff4c0', '#d2ecd0'][i % 4]; });
// bunga, kerikil, batu pijakan
const bungaGeo = new THREE.CircleGeometry(.055, 6); bungaGeo.rotateX(-Math.PI / 2);
const posBunga = Array.from({ length: 220 }, () => titikBebas(-8, 8, -7, 11));
sebar(new THREE.CylinderGeometry(.008, .008, .2, 4), mat('#4f8a2c'), 220, (i, o) => { o.position.set(posBunga[i][0], .1, posBunga[i][1]); });
sebar(bungaGeo, new THREE.MeshBasicMaterial({ color: '#ffffff', side: THREE.DoubleSide }), 220, (i, o) => { o.position.set(posBunga[i][0], .2 + (i % 3) * .012, posBunga[i][1]); o.rotation.x = .3; return ['#ffffff', '#ffe25a', '#ff9ec4', '#ffffff', '#ffb04a'][i % 5]; });
sebar(sph(.022, 8), mat('#d98a10'), 220, (i, o) => { o.position.set(posBunga[i][0], .212 + (i % 3) * .012, posBunga[i][1]); });
sebar(new THREE.IcosahedronGeometry(1, 0), mat('#ffffff'), 260, (i, o) => { const [x, z] = titikBebas(-8, 8, -7, 11); o.position.set(x, .02, z); o.rotation.set(rn() * 3, rn() * 3, 0); const s = .025 + rn() * .06; o.scale.set(s, s * .55, s); return ['#cfcabd', '#a8a293', '#dedacc'][i % 3]; });
for (let i = 0; i < 9; i++) mesh(cyl(.45, .5, .07, 9), '#cfcdc3', scene, -.3 + Math.sin(i * 1.3) * .35, .035, 1.2 + i * 1.05, .03);
// pagar pembatas kebun Raka dan kebun Pak Hendra, dengan pintu kecil dan papan nama
const BX = 2.08;
const tiang = (z, t = 1.05) => { mesh(cyl(.07, .085, t, 8), '#8a5a2c', scene, BX, t / 2, z, .018); mesh(new THREE.ConeGeometry(.1, .14, 8), '#6e431d', scene, BX, t + .06, z, .012); };
for (const [z0, z1] of [[-7.4, -1.65], [-.35, .95]]) { const n = Math.ceil((z1 - z0) / .72); for (let i = 0; i <= n; i++) tiang(z0 + (z1 - z0) * i / n);
  for (const y of [.42, .8]) mesh(box(.07, .1, z1 - z0), '#d9a55a', scene, BX, y, (z0 + z1) / 2, .016); }
tiang(-1.65, 1.25); tiang(-.35, 1.25);
{ const pintu = grp(scene, BX, 0, -1.65); pintu.rotation.y = -1.15; for (const y of [.42, .8]) mesh(box(.06, .09, 1.15), '#d9a55a', pintu, 0, y, .6, .014); for (const z of [.15, .62, 1.1]) mesh(box(.07, .8, .1), '#c58f48', pintu, 0, .55, z, .014); }
const papanNama = (teks, warna, x, y, z, putar) => { const t = tekstur(640, 200, (c) => { c.fillStyle = warna; c.fillRect(0, 0, 640, 200); c.strokeStyle = '#3a240e'; c.lineWidth = 22; c.strokeRect(0, 0, 640, 200); c.fillStyle = '#fff8e6'; c.textAlign = 'center'; c.font = 'bold 66px sans-serif'; const b = teks.split('|'); b.forEach((l, i) => c.fillText(l, 320, b.length > 1 ? 88 + i * 74 : 124)); });
  const g = grp(scene, x, y, z); g.rotation.y = putar; mesh(box(1.12, .37, .07), '#7a4c22', g, 0, 0, 0, .018); const m = new THREE.Mesh(new THREE.PlaneGeometry(1.08, .34), new THREE.MeshBasicMaterial({ map: t })); m.position.z = .04; g.add(m); };
tiang(1.0, 1.75);
papanNama('KEBUN RAKA', '#2f7a3a', BX - .6, 1.62, 1.05, .12);
papanNama('KEBUN|PAK HENDRA', '#9a5a1e', BX + .6, 1.16, 1.05, -.12);
// kupu-kupu
const kupu = ['#ffb02e', '#ffffff', '#ff7ab0', '#8fd3ff'].map((w, i) => { const g = new THREE.Group(); scene.add(g); const sayap = [-1, 1].map((d) => { const p = new THREE.Group(); g.add(p); const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.bezierCurveTo(d * .06, .13, d * .2, .12, d * .16, 0); sh.bezierCurveTo(d * .19, -.1, d * .06, -.1, 0, 0); const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshBasicMaterial({ color: w, side: THREE.DoubleSide })); m.rotation.x = -Math.PI / 2; p.add(m); return p; }); return { g, sayap, i }; });
function hidup(t, hujan = false) {
  angin.value = t; kuat.value = hujan ? 2.4 : 1;
  texAir.offset.y = -(t * (hujan ? .5 : .16)) % 1;
  tanahMat.color.set(hujan ? '#b9aa9c' : '#ffffff');
  for (const k of kupu) { k.g.visible = !hujan; const a = t * (.5 + k.i * .11) + k.i * 2.1; k.g.position.set([-2.2, 1.9, -1.7, 2.6][k.i] + Math.sin(a) * 1.1, .7 + Math.sin(a * 2.3) * .25 + k.i * .08, [2.6, 3.4, .9, .9][k.i] + Math.cos(a * .8) * .8); k.g.rotation.y = a + 1.6; k.sayap.forEach((s, j) => (s.rotation.z = (j ? -1 : 1) * (.2 + Math.abs(Math.sin(t * 17 + k.i)) * 1.1))); }
}
// daun pepaya menjari (mengikuti gambar acuan pemilik channel)
const texDaun = tekstur(512, 512, (x) => {
  const cx = 256, cy = 326, titik = (deg, r) => [cx + Math.sin(deg * Math.PI / 180) * r, cy - Math.cos(deg * Math.PI / 180) * r];
  const cuping = [[-138, 150], [-94, 232], [-48, 262], [0, 312], [48, 262], [94, 232], [138, 150]];
  const p = [titik(-168, 46)];
  cuping.forEach(([a, L]) => { p.push(titik(a - 21, L * .36), titik(a - 10, L * .60), titik(a - 17, L * .77), titik(a - 6, L * .70), titik(a, L), titik(a + 6, L * .70), titik(a + 17, L * .77), titik(a + 10, L * .60), titik(a + 21, L * .36)); });
  p.push(titik(168, 46), titik(180, 24));
  x.beginPath(); p.forEach(([px, py], i) => (i ? x.lineTo(px, py) : x.moveTo(px, py))); x.closePath();
  const g = x.createRadialGradient(cx, cy, 10, cx, cy, 300); g.addColorStop(0, '#b6dd3c'); g.addColorStop(.35, '#62b232'); g.addColorStop(.75, '#2f8a2c'); g.addColorStop(1, '#1d6a27');
  x.fillStyle = g; x.fill(); x.lineJoin = 'round'; x.lineWidth = 11; x.strokeStyle = '#10381a'; x.stroke();
  x.lineCap = 'round';
  cuping.forEach(([a, L]) => { x.strokeStyle = '#b9d94e'; x.lineWidth = 7; x.beginPath(); x.moveTo(cx, cy); x.lineTo(...titik(a, L * .88)); x.stroke(); x.lineWidth = 4;
    for (const [k, d] of [[.42, -1], [.42, 1], [.62, -1], [.62, 1]]) { x.beginPath(); x.moveTo(...titik(a, L * k)); x.lineTo(...titik(a + d * 11, L * (k + .14))); x.stroke(); } });
  x.fillStyle = '#e4f27a'; x.beginPath(); x.arc(cx, cy, 14, 0, 7); x.fill();
});
function geoDaun(ukuran) { const g = new THREE.PlaneGeometry(ukuran, ukuran, 10, 10); g.rotateX(-Math.PI / 2); g.rotateY(-Math.PI / 2); g.translate(ukuran * .137, 0, 0);
  const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const r = Math.hypot(p.getX(i), p.getZ(i)) / ukuran; p.setY(i, p.getY(i) - ukuran * .2 * r * r + ukuran * .05 * Math.abs(p.getZ(i)) / ukuran); } g.computeVertexNormals(); return g; }
const gDaun = geoDaun(1.55);
const matDaun = () => new THREE.MeshToonMaterial({ map: texDaun, emissive: '#5a5a5a', emissiveMap: texDaun, gradientMap: grad, side: THREE.DoubleSide, alphaTest: .5 });
function daun(parent, x, y, z, skala = 1, miring = -.5) { const m = new THREE.Mesh(gDaun, matDaun()); m.position.set(x, y, z); m.scale.setScalar(skala); m.rotation.z = miring; m.userData.miring = miring; m.castShadow = true; m.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: texDaun, alphaTest: .5 }); parent.add(m); return m; }
const DAUN_TEMPAT = (lf, x) => DAUN.push({ lf, x });
const BUAH = [], DAUN = [];
function pepaya(x, z, ripe, s = 1) {
  const pucuk = mesh(cyl(.07 * s, .12 * s, .3 * s), '#8fb83c', scene, x, 2.9 * s, z);
  const g = grp(scene, x, 0, z); g.scale.setScalar(s); mesh(cyl(.12, .18, 2.8), '#b79a6a', g, 0, 1.4, 0, .03);
  // dua tingkat daun dengan tangkai panjang, seperti mahkota pepaya
  for (let i = 0; i < 13; i++) { const atas = i >= 8; const a = atas ? (i - 8) / 5 * Math.PI * 2 + .5 : i / 8 * Math.PI * 2, L = atas ? .55 : .98 + (i % 2) * .16, h = atas ? .62 + (i % 2) * .1 : .2 + (i % 3) * .1;
    const arm = grp(g, 0, 2.98, 0); arm.rotation.y = a; const tangkai = mesh(cyl(.022, .038, Math.hypot(L, h), 6), '#8fb83c', arm, L / 2, h / 2, 0); tangkai.rotation.z = -Math.atan2(L, h);
    const lf = daun(arm, L, h, 0, atas ? .7 : .92 + (i % 3) * .07, atas ? -.22 : -.52); DAUN_TEMPAT(lf, x); }
  for (let i = 0; i < 7; i++) { const a = i * 2.4; const f = mesh(sph(.19, 16), mat(ripe ? '#f59a22' : '#7ab642'), g, Math.cos(a) * .25, 2.55 - i * .15, Math.sin(a) * .25, .025); f.scale.y = 1.45; BUAH.push({ f, i, x, z }); }
}
for (const x of [-3.4, 0, 3.4]) for (const z of [-5.4, -3, -.8]) if (!(x === 0 && z > -1)) pepaya(x, z, z < -4, .95 + rnd() * .2);
function rumah(x, z, s = 1) {
  const g = grp(scene, x, 0, z); g.scale.setScalar(s); mesh(box(4, 2.4, 3), '#f2e8d0', g, 0, 1.2, 0, .05);
  const r = mesh(new THREE.ConeGeometry(3.3, 1.7, 4), '#c8432f', g, 0, 3.2, 0, .07); r.rotation.y = Math.PI / 4; r.scale.z = .8;
  mesh(box(.8, 1.5, .1), '#6a4224', g, 0, .75, 1.52, .04); for (const wx of [-1.3, 1.3]) mesh(box(.8, .7, .1), '#8ec8e8', g, wx, 1.4, 1.52, .05);
}
// ---------- kebun diperluas: 10 baris Raka (kiri pagar) dan 10 baris Pak Hendra (kanan pagar) ----------
const BARIS_RAKA = Array.from({ length: 8 }, (_, i) => -6.8 - i * 3.4), BARIS_HENDRA = Array.from({ length: 9 }, (_, i) => 6.8 + i * 3.4);
const LUAR = [...BARIS_RAKA.map((x) => ({ x, raka: true })), ...BARIS_HENDRA.map((x) => ({ x, raka: false }))];
for (const { x } of LUAR) {
  mesh(new THREE.BoxGeometry(2.2, .34, 7), tanahMat, scene, x, .1, -3, .04);
  mesh(box(.5, .06, 7), airMat, scene, x + 1.55, .03, -3);
  sebar(new THREE.IcosahedronGeometry(1, 0), mat('#ffffff'), 90, (i, o) => { o.position.set(x + (rn() - .5) * 2.05, .28, -3 + (rn() - .5) * 6.9); o.rotation.set(rn() * 3, rn() * 3, rn() * 3); const s = .03 + rn() * .06; o.scale.set(s, s * .7, s); return ['#6b4222', '#9a683a', '#7d4f29', '#b07c4a'][i % 4]; });
}
const pohonLuar = LUAR.flatMap(({ x, raka }) => [-5.4, -3, -.8].map((z) => ({ x, z, raka, s: .95 + rn() * .2, putar: rn() * 6.3 })));
const N_DAUN = 11, N_BUAH = 7;
function banyak(geo, material, n) { const m = new THREE.InstancedMesh(geo, material, n); m.frustumCulled = false; scene.add(m); return m; }
const batangLuar = banyak(new THREE.CylinderGeometry(.12, .18, 2.95, 10), mat('#b79a6a'), pohonLuar.length);
const garisLuar = banyak(new THREE.CylinderGeometry(.12, .18, 2.95, 10), ink(.03), pohonLuar.length);
const daunLuar = banyak(gDaun, matDaun(), pohonLuar.length * N_DAUN);
const buahLuar = banyak(new THREE.SphereGeometry(.19, 12, 12), mat('#ffffff'), pohonLuar.length * N_BUAH);
const kulitBuah = banyak(new THREE.SphereGeometry(.19, 12, 12), ink(.025), pohonLuar.length * N_BUAH);
const ob = new THREE.Object3D(), induk = new THREE.Object3D(), anak = new THREE.Object3D(); induk.add(anak);
pohonLuar.forEach((p, n) => {
  ob.position.set(p.x, 1.47 * p.s, p.z); ob.rotation.set(0, 0, 0); ob.scale.setScalar(p.s); ob.updateMatrix(); batangLuar.setMatrixAt(n, ob.matrix); garisLuar.setMatrixAt(n, ob.matrix);
  for (let i = 0; i < N_DAUN; i++) { const atas = i >= 7, a = p.putar + (atas ? (i - 7) / 4 * Math.PI * 2 + .5 : i / 7 * Math.PI * 2), L = atas ? .55 : 1.04, h = atas ? .66 : .24;
    induk.position.set(p.x, 2.98 * p.s, p.z); induk.rotation.set(0, a, 0); induk.scale.setScalar(p.s); anak.position.set(L, h, 0); anak.rotation.set(0, 0, atas ? -.22 : -.52); anak.scale.setScalar(atas ? .72 : .98); induk.updateMatrixWorld(true); daunLuar.setMatrixAt(n * N_DAUN + i, anak.matrixWorld); daunLuar.setColorAt(n * N_DAUN + i, new THREE.Color('#ffffff')); }
});
let tahapLuar = '';
// buah baris luar mengikuti tahap kebun Raka; kebun Pak Hendra tetap seperti semula
function buahBarisLuar(tahap) {
  if (tahap === tahapLuar) return; tahapLuar = tahap; const c = new THREE.Color();
  pohonLuar.forEach((p, n) => { for (let i = 0; i < N_BUAH; i++) { const matang = p.raka ? tahap === 'matang' : p.z < -4; const ada = !(p.raka && tahap !== 'rapat' && i >= 5); const sk = p.raka ? (tahap === 'matang' ? 1.45 : tahap === 'jarang' ? 1.15 : .95) : 1;
    const a = i * 2.4 + p.putar; ob.position.set(p.x + Math.cos(a) * .25 * p.s, (2.55 - i * .15) * p.s, p.z + Math.sin(a) * .25 * p.s); ob.rotation.set(0, 0, 0); ob.scale.set(sk * p.s, sk * 1.45 * p.s, sk * p.s).multiplyScalar(ada ? 1 : 0); ob.updateMatrix(); buahLuar.setMatrixAt(n * N_BUAH + i, ob.matrix); kulitBuah.setMatrixAt(n * N_BUAH + i, ob.matrix); buahLuar.setColorAt(n * N_BUAH + i, c.set(matang ? '#f59a22' : '#7ab642')); } });
  buahLuar.instanceMatrix.needsUpdate = kulitBuah.instanceMatrix.needsUpdate = true; buahLuar.instanceColor.needsUpdate = true;
}
let layuLuar = -1;
function daunBarisLuar(k) {
  if (Math.abs(k - layuLuar) < .01) return; layuLuar = k; const c = new THREE.Color('#ffffff').lerp(new THREE.Color('#ffc23a'), k), putih = new THREE.Color('#ffffff');
  pohonLuar.forEach((p, n) => { for (let i = 0; i < N_DAUN; i++) daunLuar.setColorAt(n * N_DAUN + i, p.raka ? putih : c); }); daunLuar.instanceColor.needsUpdate = true;
}
buahBarisLuar('jarang');
rumah(-5, -11); rumah(4.5, -12, 1.1); rumah(-22, -11.5); rumah(20, -11);
for (let x = -32; x <= 36; x += .9) { mesh(cyl(.06, .06, 1.1, 6), '#c8a45a', scene, x, .55, -7.6); } for (const y of [.45, .9]) mesh(box(69, .07, .07), '#b08c44', scene, 2, y, -7.6);
for (let i = 0; i < 48; i++) { const x = i * 1.5 - 34 + rnd(), z = -16 - rnd() * 6; mesh(cyl(.25, .3, 2.5, 8), '#7a5230', scene, x, 1.25, z); mesh(sph(1.3 + rnd() * .8, 14), i % 2 ? '#3f8a3a' : '#57a040', scene, x, 3.3 + rnd(), z, .06); }
const clouds = []; for (let i = 0; i < 4; i++) { const g = grp(scene, -16 + i * 10, 11 + rnd() * 3, -30); for (let k = 0; k < 4; k++) { const c = mesh(sph(1 + rnd() * .6, 14), new THREE.MeshBasicMaterial({ color: '#ffffff' }), g, k * 1.3, rnd() * .4, 0); c.castShadow = false; } clouds.push(g); }
// sensor IoT
const sensor = grp(scene, -1.75, .25, .3); mesh(cyl(.04, .04, .7), '#c8ccd2', sensor, 0, .35, 0, .02); mesh(box(.34, .44, .2), '#f4f4f0', sensor, 0, .9, 0, .03); mesh(box(.22, .12, .02), '#7ad070', sensor, 0, .98, .11);
const rings = [0, 1, 2].map(() => { const r = mesh(new THREE.TorusGeometry(.25, .018, 8, 40, Math.PI * .6), new THREE.MeshBasicMaterial({ color: '#17171b', transparent: true }), sensor, 0, 1.15, 0); r.rotation.z = Math.PI * .2; return r; });

// ---------- tokoh ----------
const UP = new THREE.Vector3(0, 1, 0), V = (x, y, z) => new THREE.Vector3(x, y, z);
const LW = .022;
const clamp = (v) => Math.max(0, Math.min(1, v)), ease = (k) => { k = clamp(k); return k * k * (3 - 2 * k); }, mix = (a, b, k) => a + (b - a) * k;
const rbox = (w, h, d, r = .04) => new RoundedBoxGeometry(w, h, d, 4, r);
const cap3 = (r, l) => new THREE.CapsuleGeometry(r, l, 8, 20);
const lathe = (pts, from = 0, len = Math.PI * 2) => new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(p[0], p[1])), 56, from, len);
const smooth = (pts) => new THREE.SplineCurve(pts.map((p) => new THREE.Vector2(p[0], p[1]))).getPoints(36).map((v) => [Math.max(0, v.x), v.y]);
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x, t }; }
const plaid = canvasTex(1024, 512, (x, w, h) => {
  x.fillStyle = '#d0453b'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < w; i += 96) { x.fillStyle = 'rgba(110,18,18,.42)'; x.fillRect(i, 0, 34, h); x.fillStyle = 'rgba(255,220,200,.35)'; x.fillRect(i + 58, 0, 6, h); }
  for (let j = 0; j < h; j += 96) { x.fillStyle = 'rgba(110,18,18,.42)'; x.fillRect(0, j, w, 34); x.fillStyle = 'rgba(255,220,200,.35)'; x.fillRect(0, j + 58, w, 6); }
});
function segment(parent, r, material) { const m = mesh(new THREE.CylinderGeometry(1, 1, 1, 20, 1, true), material, parent); m.scale.set(r, 1, r); m.add(new THREE.Mesh(m.geometry, ink(LW))); return m; }
function setSeg(m, a, b) { const d = b.clone().sub(a), L = d.length(); m.position.copy(a).addScaledVector(d, .5); m.scale.y = L; m.quaternion.setFromUnitVectors(UP, d.normalize()); }
function ik(S, T, a, b, pole) {
  const d = T.clone().sub(S), dir = d.clone().normalize(), L = Math.min(Math.max(d.length(), Math.abs(a - b) + .001), a + b - .001);
  const ca = (a * a + L * L - b * b) / (2 * a * L), perp = pole.clone().addScaledVector(dir, -pole.dot(dir)).normalize();
  return [S.clone().addScaledVector(dir, a * ca).addScaledVector(perp, a * Math.sqrt(Math.max(0, 1 - ca * ca))), S.clone().addScaledVector(dir, L)];
}
function wajah(x, kind, f) {
  const R = kind === 'raka'; x.clearRect(0, 0, 1024, 1024); x.save(); x.scale(2, 2); x.lineCap = x.lineJoin = 'round';
  const ink2 = '#17171b', ex = 80, ey = 238;
  if (f.marah) { x.fillStyle = 'rgba(235,80,70,.34)'; x.beginPath(); x.ellipse(256, 292, 215, 150, 0, 0, 7); x.fill(); }
  x.fillStyle = 'rgba(240,130,120,.30)'; for (const d of [-1, 1]) { x.beginPath(); x.ellipse(256 + d * 132, 306, 32, 19, 0, 0, 7); x.fill(); }
  for (const d of [-1, 1]) {
    const cx = 256 + d * ex;
    x.strokeStyle = ink2; x.lineWidth = 13;
    if (f.laugh) { x.beginPath(); x.arc(cx, ey + 14, 30, Math.PI * 1.12, Math.PI * 1.88); x.stroke(); }
    else { x.fillStyle = ink2; x.beginPath(); x.ellipse(cx + f.lx * 8, ey + f.ly * 6, 21, Math.max(3, 30 * (1 - f.blink)), 0, 0, 7); x.fill();
      if (f.sipit) { x.fillStyle = '#fdfaf2'; x.fillRect(cx - 34, ey - 40, 68, 36); x.strokeStyle = ink2; x.lineWidth = 9; x.beginPath(); x.moveTo(cx - 30, ey - 4); x.lineTo(cx + 30, ey - 4); x.stroke(); }
      else if (f.blink < .5) { x.fillStyle = '#fff'; x.beginPath(); x.arc(cx + f.lx * 8 + 7, ey - 10 + f.ly * 6, 7.5, 0, 7); x.fill(); } }
    x.strokeStyle = R ? ink2 : '#8d8d8d'; x.lineWidth = R ? 12 : 17; x.beginPath(); const by = ey - 56 - f.brow * 14; const dlm = f.marah ? 22 : f.sedih ? -20 : 0; x.moveTo(cx + 30 * d, by + 8 - dlm * .4); x.quadraticCurveTo(cx, by - (f.marah ? 0 : 12), cx - 30 * d, by + 8 + dlm); x.stroke();
  }
  const my = R ? 318 : 346, o = f.open;
  x.strokeStyle = ink2; x.lineWidth = 11;
  if (o < .08) { const tr = f.sedih || f.marah; x.beginPath(); x.moveTo(256 - 46, my + (tr ? 20 : 0)); x.quadraticCurveTo(256, my + (tr ? -12 : 36), 256 + 46, my + (tr ? 20 : 0)); x.stroke(); }
  else {
    const hw = f.laugh ? 74 : 52, depth = 18 + o * (f.laugh ? 98 : 62);
    const path = () => { x.beginPath(); x.moveTo(256 - hw, my); x.quadraticCurveTo(256, my + 10, 256 + hw, my); x.bezierCurveTo(256 + hw * .8, my + depth, 256 - hw * .8, my + depth, 256 - hw, my); x.closePath(); };
    path(); x.fillStyle = '#4a1515'; x.fill(); x.save(); x.clip(); x.fillStyle = '#fff'; x.fillRect(256 - hw, my - 6, hw * 2, 18); x.fillStyle = '#e8737a'; x.beginPath(); x.ellipse(256, my + depth * .82, hw * .55, depth * .3, 0, 0, 7); x.fill(); x.restore(); path(); x.stroke();
  }
  if (!R) { x.fillStyle = '#dcdcdc'; x.strokeStyle = ink2; x.lineWidth = 7; x.beginPath(); x.moveTo(256, 312); x.bezierCurveTo(296, 290, 340, 306, 364, 338); x.bezierCurveTo(330, 352, 290, 348, 256, 334); x.bezierCurveTo(222, 348, 182, 352, 148, 338); x.bezierCurveTo(172, 306, 216, 290, 256, 312); x.fill(); x.stroke(); }
  if (f.keringat) { x.fillStyle = '#8fd3ff'; x.strokeStyle = ink2; x.lineWidth = 6; x.beginPath(); x.moveTo(388, 150); x.quadraticCurveTo(424, 205, 390, 222); x.quadraticCurveTo(356, 205, 388, 150); x.fill(); x.stroke(); }
  x.restore();
}
function tokoh(kind) {
  let topiH = null;
  const R = kind === 'raka', g = grp(scene), pelvis = grp(g), torso = grp(pelvis), skin = mat('#fdfaf2');
  const shirtM = R ? new THREE.MeshToonMaterial({ map: plaid.t, gradientMap: grad }) : mat('#efe4c4');
  const sleeveM = R ? mat('#c93f36') : shirtM, legM = R ? mat('#1d1d22') : mat('#d9c9a2'), bootM = R ? mat('#f7f5ee') : mat('#cdb488');
  // badan
  mesh(lathe(smooth([[.001, -.06], [.27, -.04], [.335, .08], [.305, .34], [.335, .62], [.34, .74], [.25, .86], [.10, .9], [.001, .91]])), shirtM, torso, 0, 0, 0, LW);
  if (R) {
    const vestM = new THREE.MeshToonMaterial({ color: '#7d9b52', gradientMap: grad, side: THREE.DoubleSide });
    mesh(lathe(smooth([[.362, .07], [.338, .34], [.368, .62], [.368, .73], [.285, .85], [.17, .885]]), .5, Math.PI * 2 - 1.0), vestM, torso);
    for (const d of [-1, 1]) {
      const edge = new THREE.CatmullRomCurve3([[.362, .07], [.338, .34], [.368, .62], [.37, .73], [.29, .85], [.17, .885]].map(([r, y]) => V(Math.sin(.5 * d) * r, y, Math.cos(.5) * r)));
      mesh(new THREE.TubeGeometry(edge, 30, .013, 8), '#2c3a1e', torso);
      for (const [yy, hh] of [[.56, .13], [.27, .17]]) { const a = d * .86, r = .366, p = grp(torso, Math.sin(a) * r, yy, Math.cos(a) * r); p.rotation.y = a; mesh(rbox(.15, hh, .045, .02), '#8fae62', p, 0, 0, 0, .009); mesh(rbox(.165, .05, .058, .02), '#6f8c47', p, 0, hh / 2 - .012, 0, .008); }
    }
    for (const y of [.2, .4, .6]) mesh(sph(.022, 10), '#f3efe4', torso, 0, y, .32 + (y > .5 ? .012 : 0));
  } else {
    for (const y of [.3, .45, .6, .74]) mesh(sph(.021, 10), '#6b5a3a', torso, 0, y, [.322, .34, .357, .352][[.3, .45, .6, .74].indexOf(y)] - .006);
    mesh(lathe([[.33, 0], [.343, .02], [.343, .1], [.33, .12]]), '#4a3824', torso, 0, .02, 0, LW * .6); mesh(rbox(.14, .11, .05, .02), '#cfd4da', torso, 0, .08, .345, .008);
    const pk = grp(torso, .17, .6, .3); pk.rotation.y = .5; mesh(rbox(.16, .15, .03, .02), '#e4d7b2', pk, 0, 0, .012, .007);
  }
  for (const d of [-1, 1]) { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(d * .2, -.02); sh.lineTo(d * .11, -.17); sh.closePath(); const col = mesh(new THREE.ExtrudeGeometry(sh, { depth: .03, bevelEnabled: true, bevelSize: .012, bevelThickness: .012 }), sleeveM, torso, d * .015, .9, .2, .008); col.rotation.x = -.42; }
  mesh(cyl(.1, .12, .2, 20), skin, torso, 0, .95, 0, LW);
  // kepala
  const head = grp(torso, 0, 1.47, 0);
  mesh(new THREE.SphereGeometry(.52, 64, 48), skin, head, 0, 0, 0, LW * 1.15);
  for (const d of [-1, 1]) { const ear = mesh(sph(.115, 24), skin, head, d * .515, -.05, -.02, LW); ear.scale.set(.75, 1, .65); }
  const face = canvasTex(1024, 1024, () => {});
  const patch = new THREE.Mesh(new THREE.SphereGeometry(.523, 64, 64, Math.PI / 2 - 1, 2, Math.PI / 2 - 1, 2), new THREE.MeshBasicMaterial({ map: face.t, transparent: true, depthWrite: false, toneMapped: false })); head.add(patch);
  if (R) {
    const hairM = mat('#25252c');
    mesh(new THREE.SphereGeometry(.535, 48, 24, Math.PI * 1.5 - 1.75, 3.5, 0, Math.PI * .62), hairM, head, 0, 0, -.012, LW * .6);
    for (let i = 0; i < 5; i++) { const t = mesh(new THREE.ConeGeometry(.085, .25, 20), hairM, head, -.2 + i * .095, .375 - Math.abs(i - 2.4) * .018, .385 - Math.abs(i - 2) * .018, .01); t.rotation.set(1.95, 0, -.5 - (i - 2) * .06); }
    const topi = grp(head, 0, .05, -.03); topi.rotation.x = -.24;
    const capM = mat('#dfe4ee');
    mesh(new THREE.SphereGeometry(.565, 48, 24, 0, Math.PI * 2, 0, Math.PI * .37), capM, topi, 0, .02, 0, LW);
    const rim = mesh(new THREE.TorusGeometry(.518, .03, 12, 64), '#b9c0cf', topi, 0, .246, 0, .009); rim.rotation.x = Math.PI / 2;
    mesh(sph(.05, 16), '#b9c0cf', topi, 0, .6, 0, .012);
    for (const [r, c, w] of [[.135, '#b9c0cf', .032]]) { const st = mesh(new THREE.TorusGeometry(r, w, 12, 40, Math.PI), c, topi, 0, .25, .535, .009); st.rotation.x = -.35; }
    for (let i = 0; i < 3; i++) { const t = mesh(new THREE.ConeGeometry(.04, .13, 14), '#25252c', topi, -.06 + i * .06, .29, .545, .006); t.rotation.set(-.35, 0, -.5 + i * .25); }
    const lid = new THREE.Shape(); lid.absarc(0, 0, .31, 0, Math.PI, false); const brim = mesh(new THREE.ExtrudeGeometry(lid, { depth: .035, bevelEnabled: true, bevelSize: .016, bevelThickness: .012, curveSegments: 36 }), capM, topi, 0, .25, -.46, .014); brim.rotation.x = -Math.PI / 2 + .2;
  } else {
    for (const d of [-1, 1]) { const u = mesh(cap3(.075, .2), '#a9a9ad', head, d * .455, .06, -.08, .012); u.rotation.z = d * .15; u.scale.z = 1.5; }
    mesh(new THREE.SphereGeometry(.532, 48, 24, Math.PI * 1.5 - 1.9, 3.8, Math.PI * .25, Math.PI * .4), '#a9a9ad', head, 0, 0, -.01);
    topiH = grp(head, 0, .29, -.02); const topi = topiH; topi.rotation.x = -.13;
    mesh(lathe(smooth([[.001, .475], [.16, .43], [.3, .5], [.405, .43], [.44, .22], [.465, .05], [.62, .025], [.8, .055], [.835, .075], [.82, .02], [.62, -.025], [.42, -.02], [.001, -.02]]).reverse()), '#c4985f', topi, 0, 0, 0, LW);
    mesh(lathe([[.475, .055], [.47, .09], [.458, .17], [.447, .175]]), '#6f4b26', topi);
  }
  // tangan dan kaki
  const arms = [-1, 1].map((d) => {
    const a = { d, up: segment(g, .082, sleeveM), lo: segment(g, .055, mat('#1d1d22')), sj: mesh(sph(.082, 20), sleeveM, g, 0, 0, 0, LW), ej: mesh(sph(.083, 20), sleeveM, g, 0, 0, 0, LW), hand: grp(g) };
    const palm = mesh(sph(.115, 28), skin, a.hand, 0, 0, 0, LW); palm.scale.set(.92, 1.05, .8); mesh(sph(.05, 16), skin, a.hand, -d * .085, .05, .045, LW * .7);
    if (!R && d < 0) { const w = mesh(new THREE.TorusGeometry(.085, .028, 12, 32), '#3a3a40', g, 0, 0, 0, .006); a.watch = w; }
    return a;
  });
  const legs = [-1, 1].map((d) => {
    const r = R ? .062 : .1, l = { d, up: segment(g, r, legM), lo: segment(g, r * .92, legM), kj: mesh(sph(r, 20), legM, g, 0, 0, 0, LW), boot: grp(g) };
    mesh(lathe(smooth([[.001, .06], [.135, .08], [.13, .2], [.15, .42], [.158, .45], [.11, .47], [.001, .47]])), bootM, l.boot, 0, 0, 0, LW);
    const toe = mesh(cap3(.13, .13), bootM, l.boot, 0, .14, .09, LW); toe.rotation.x = Math.PI / 2; toe.scale.set(1.05, 1, .8);
    mesh(rbox(.3, .07, .45, .033), R ? '#cfccc0' : '#8a6d45', l.boot, 0, .045, .07, .012);
    l.boot.scale.set(.86, .9, .86);
    return l;
  });
  let faceKey = '';
  const pose = (p) => {
    const hipY = 1.1 + (p.bob || 0), sway = p.sway || 0;
    pelvis.position.set(sway, hipY, 0); torso.rotation.set(p.tilt || 0, p.twist || 0, p.lean || 0); torso.scale.y = 1 + (p.breath || 0);
    head.rotation.set(p.hx || 0, p.hy || 0, p.hz || 0);
    g.updateMatrixWorld(true);
    arms.forEach((a, i) => {
      const S = torso.localToWorld(V(a.d * .34, .7, 0)); g.worldToLocal(S);
      const [E, H] = ik(S, p.hands[i].clone(), .43, .43, V(a.d * .4, -.2, -1));
      setSeg(a.up, S, E); setSeg(a.lo, E, H); a.sj.position.copy(S); a.ej.position.copy(E); a.hand.position.copy(H);
      a.hand.quaternion.setFromUnitVectors(V(0, -1, 0), H.clone().sub(E).normalize());
      if (a.watch) { a.watch.position.copy(E.clone().lerp(H, .78)); a.watch.quaternion.setFromUnitVectors(V(0, 0, 1), H.clone().sub(E).normalize()); }
    });
    legs.forEach((l, i) => {
      const f = p.feet[i], S = V(l.d * .15 + sway, hipY - .02, 0), T = V(f.x, f.y + .42, f.z);
      const [K, F] = ik(S, T, .37, .37, V(l.d * .15, 0, 1));
      setSeg(l.up, S, K); setSeg(l.lo, K, F); l.kj.position.copy(K); l.boot.position.set(F.x, F.y - .42, F.z); l.boot.rotation.set(f.rx || 0, l.d * .12, 0);
    });
    const fc = p.face, key = [fc.laugh, fc.open.toFixed(2), fc.blink.toFixed(2), fc.lx.toFixed(1), fc.ly.toFixed(1), fc.brow.toFixed(1), fc.frown, fc.marah, fc.sedih, fc.sipit, fc.keringat].join();
    if (key !== faceKey) { faceKey = key; wajah(face.x, kind, fc); face.t.needsUpdate = true; }
  };
  return { g, pose, arms, head, topi: topiH || new THREE.Group() };
}
const raka = tokoh('raka'), hendra = tokoh('hendra');
for (const c of [raka, hendra]) c.g.traverse((o) => { if (o.isMesh) o.receiveShadow = false; });
// properti
const phone = grp(raka.g); mesh(rbox(.23, .4, .05, .025), '#4a505c', phone, 0, 0, 0, .012);
mesh(new THREE.PlaneGeometry(.19, .33), new THREE.MeshBasicMaterial({ map: canvasTex(256, 448, (x) => { x.fillStyle = '#f4fff0'; x.fillRect(0, 0, 256, 448); x.fillStyle = '#4f9a38'; for (const d of [-1, 1]) { x.beginPath(); x.ellipse(128 + d * 42, 120, 52, 26, -d * .6, 0, 7); x.fill(); } x.fillRect(123, 120, 10, 80); x.fillStyle = '#cdeec0'; x.fillRect(30, 240, 196, 60); x.fillStyle = '#c4e6fa'; x.fillRect(30, 320, 196, 60); x.fillStyle = '#222'; x.font = 'bold 36px sans-serif'; x.fillText('pH 6,5', 62, 282); x.fillText('LEMBAP', 58, 362); }).t }), phone, 0, 0, .03);
const can = grp(raka.g);
mesh(lathe(smooth([[.001, -.17], [.19, -.16], [.21, 0], [.19, .16], [.17, .175], [.001, .175]])), '#2f8fd0', can, 0, 0, 0, .016);
const spoutC = new THREE.QuadraticBezierCurve3(V(-.17, -.08, 0), V(-.34, 0, 0), V(-.46, .16, 0)); mesh(new THREE.TubeGeometry(spoutC, 20, .035, 12), '#2f8fd0', can, 0, 0, 0, .012);
const rose = mesh(cyl(.075, .045, .07, 20), '#216a9e', can, -.48, .19, 0, .01); rose.rotation.z = .7;
mesh(new THREE.TorusGeometry(.14, .028, 12, 32, Math.PI), '#216a9e', can, .0, .17, 0, .01);
// tanaman muda yang disiram
const muda = grp(scene, -2.05, 0, 1.5); mesh(cyl(.32, .36, .12, 24), '#7a4a28', muda, 0, .06, 0, .015); mesh(cyl(.04, .05, .5, 12), '#8aa04a', muda, 0, .36, 0, .012);
for (let i = 0; i < 6; i++) { const arm = grp(muda, 0, .6, 0); arm.rotation.y = i * 1.05; daun(arm, .12, .03, 0, .3, .12); }
const air = Array.from({ length: 90 }, () => { const m = mesh(sph(.022, 8), new THREE.MeshBasicMaterial({ color: '#9fdcff' }), scene); m.castShadow = false; return m; });
const riak = mesh(new THREE.TorusGeometry(.18, .012, 8, 40), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true }), scene); riak.rotation.x = -Math.PI / 2;

// ---------- cerita penuh: petani pepaya ----------
const kedip = (t, off) => { const k = (t + off) % 3.1; return k < .16 ? Math.sin(k / .16 * Math.PI) : 0; };
const WORDS = window.WORDS, S = [], E = [];
for (const w of WORDS) { if (S[w.line + 1] === undefined) S[w.line + 1] = w.s; E[w.line + 1] = w.e; }
const DUR = window.DUR, URUT = window.URUT;
const sesudah = {}; URUT.forEach((id, i) => (sesudah[id] = i + 1 < URUT.length ? S[URUT[i + 1]] : DUR));
const idPada = (t) => { let c = URUT[0]; for (const id of URUT) if (t >= S[id]) c = id; return c; };
const kata = (line, prefix, ke = 0) => { const w = WORDS.filter((q) => q.line === line - 1 && q.w.toLowerCase().startsWith(prefix)); return w.length ? w[Math.min(ke, w.length - 1)].s : S[line]; };
const env = (t) => window.ENV ? clamp((window.ENV[Math.round(t * 30)] || 0) * 1.5) : 0;
const talking = (t, a, b) => t >= a && t <= b && WORDS.some((w) => t >= w.s - .03 && t <= w.e + .03);
const bicaraSiapa = (t) => { const w = WORDS.find((q) => t >= q.s - .04 && t <= q.e + .04 && q.who !== 'n'); return w ? w.who : ''; };
// pegas: tangan dan kepala mengayun halus menuju pose baru (direset tiap ganti adegan)
const pegas = {}; let pegasKunci = '', pegasT = -9;
function halus(nama, target, dt, reset) {
  const skalar = typeof target === 'number'; let p = pegas[nama];
  if (!p || reset) p = pegas[nama] = { x: skalar ? target : target.clone(), v: skalar ? 0 : V(0, 0, 0) };
  const om = 10.5, z = 1.0, n = 4, h = dt / n;
  for (let i = 0; i < n && !reset; i++) {
    if (skalar) { p.v += (om * om * (target - p.x) - 2 * z * om * p.v) * h; p.x += p.v * h; }
    else { p.v.addScaledVector(target.clone().sub(p.x), om * om * h).multiplyScalar(1 - 2 * z * om * h); p.x.addScaledVector(p.v, h); }
  }
  return skalar ? p.x : p.x.clone();
}

// ---------- properti cerita ----------
const pipa = grp(scene, -1.25, 0, -2.6); { const p = mesh(cyl(.05, .05, 6, 12), '#2d2d33', pipa, 0, .95, 0, .01); p.rotation.x = Math.PI / 2; for (const z of [-2.8, 0, 2.8]) mesh(cyl(.04, .04, .95, 8), '#6a6a72', pipa, 0, .47, z, .008); }
const tetes = Array.from({ length: 48 }, () => mesh(sph(.035, 8), new THREE.MeshBasicMaterial({ color: '#7ad0ff' }), pipa));
const karung = grp(scene, -1.9, 0, .5); mesh(lathe([[.001, 0], [.36, .02], [.42, .3], [.34, .66], [.26, .72]]), '#d8c49a', karung, 0, 0, 0, .018); mesh(sph(.27, 20), '#5a3a22', karung, 0, .7, 0, .012).scale.y = .4;
mesh(new THREE.PlaneGeometry(.55, .2), new THREE.MeshBasicMaterial({ map: canvasTex(512, 180, (x) => { x.fillStyle = '#f4ead0'; x.fillRect(0, 0, 512, 180); x.fillStyle = '#4a3016'; x.font = 'bold 96px sans-serif'; x.textAlign = 'center'; x.fillText('KOMPOS', 256, 124); }).t }), karung, 0, .34, .43);
const drone = grp(scene); const baling = []; mesh(sph(.22, 24), '#f4f4f2', drone, 0, 0, 0, .018).scale.set(1.3, .6, 1);
for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const a = mesh(cyl(.025, .025, .5, 8), '#3a3a40', drone, dx * .25, 0, dz * .2); a.rotation.z = Math.PI / 2; a.rotation.y = -Math.atan2(dz * .2, dx * .25); const b = grp(drone, dx * .46, .09, dz * .36); mesh(rbox(.42, .015, .05, .007), '#c8ccd4', b); baling.push(b); }
mesh(rbox(.14, .12, .12, .03), '#8a8f98', drone, 0, -.17, .1, .01); mesh(sph(.04, 10), '#17171b', drone, 0, -.17, .17);
const pepayaBuah = (parent, ripe = true) => mesh(lathe(smooth([[.001, -.34], [.16, -.3], [.24, -.08], [.17, .16], [.09, .3], [.001, .34]])), ripe ? '#f59a22' : '#7ab642', parent, 0, 0, 0, .018);
const timbang = grp(scene, 0, 0, 2.6); mesh(rbox(1.7, .42, 1.1, .09), '#e8e8ee', timbang, 0, .85, 0, .018); mesh(rbox(1.9, .1, 1.25, .04), '#b8bcc6', timbang, 0, 1.13, 0, .015); for (const d of [-1, 1]) mesh(rbox(.12, .65, .8, .03), '#8a8f98', timbang, d * .7, .33, 0, .012);
const layarBerat = canvasTex(512, 160, () => {}); mesh(new THREE.PlaneGeometry(1.0, .3), new THREE.MeshBasicMaterial({ map: layarBerat.t }), timbang, 0, .85, .565);
const buahTimbang = pepayaBuah(timbang); buahTimbang.scale.setScalar(1.9); buahTimbang.rotation.z = Math.PI / 2; buahTimbang.position.set(0, 1.64, 0);
const irisan = grp(scene); { const sh = new THREE.Shape(); sh.moveTo(-.5, .06); sh.quadraticCurveTo(0, -.5, .5, .06); sh.quadraticCurveTo(0, -.14, -.5, .06); mesh(new THREE.ExtrudeGeometry(sh, { depth: .12, bevelEnabled: true, bevelSize: .03, bevelThickness: .025, curveSegments: 30 }), '#f5891e', irisan, 0, 0, 0, .012); for (let i = 0; i < 7; i++) mesh(sph(.03, 8), '#2a1a10', irisan, -.24 + i * .08, -.17 - Math.sin(i / 6 * Math.PI) * .03, .15); }
function peti(x, z) { const g = grp(scene, x, 0, z); mesh(rbox(1.1, .55, .8, .05), '#c8964e', g, 0, .3, 0, .018); for (const y of [.2, .4]) mesh(box(1.12, .03, .82), '#8a6330', g, 0, y, 0); for (let i = 0; i < 6; i++) { const f = pepayaBuah(g); f.scale.setScalar(.72); f.position.set(-.34 + (i % 3) * .34, .72 + (i > 2 ? .05 : 0), i > 2 ? .18 : -.18); f.rotation.z = Math.PI / 2 + (i % 3 - 1) * .2; } return g; }
const petiAll = [peti(-1.3, 2.5), peti(0, 2.9), peti(1.35, 2.5)];
function pembeli(baju) { const g = grp(scene); mesh(lathe(smooth([[.001, .55], [.3, .6], [.32, 1.0], [.25, 1.4], [.001, 1.46]])), baju, g, 0, 0, 0, .02); for (const d of [-1, 1]) { mesh(cyl(.07, .07, .6, 12), '#1d1d22', g, d * .13, .3, 0, .014); const a = mesh(cap3(.065, .55), baju, g, d * .36, 1.05, 0, .016); a.rotation.z = d * .35; }
  mesh(sph(.42, 40), '#fdfaf2', g, 0, 1.85, 0, .02); const f = canvasTex(1024, 1024, () => {}); wajah(f.x, 'raka', { laugh: false, open: .35, blink: 0, lx: 0, ly: 0, brow: .5, frown: false }); f.t.needsUpdate = true;
  const p = new THREE.Mesh(new THREE.SphereGeometry(.423, 48, 48, Math.PI / 2 - 1, 2, Math.PI / 2 - 1, 2), new THREE.MeshBasicMaterial({ map: f.t, transparent: true, depthWrite: false, toneMapped: false })); p.position.y = 1.85; g.add(p);
  mesh(new THREE.ConeGeometry(.72, .34, 40), '#e2c277', g, 0, 2.35, 0, .02); return g; }
const beli = [pembeli('#3a7a9a'), pembeli('#9a5a8a')];

// ---------- kebun: tahap buah ----------
function kebun(tahap) {
  buahBarisLuar(tahap);
  for (const b of BUAH) {
    b.p0 = b.p0 || b.f.position.clone(); b.f.position.copy(b.p0); b.f.rotation.z = 0;
    if (b.x > 1) continue; // kebun Pak Hendra tetap
    const jarang = tahap !== 'rapat', matang = tahap === 'matang';
    b.f.visible = !(jarang && b.i >= 5); b.f.material.color.set(matang ? '#f59a22' : '#7ab642');
    const s = matang ? 1.45 : tahap === 'jarang' ? 1.15 : .95; b.f.scale.set(s, s * 1.45, s);
  }
}
const SUASANA = { siang: ['#9fd6f5', '#bfe4f7', '#fff0d0', 2.0, 1.5], sore: ['#f6b26b', '#f8cf9a', '#ffb060', 2.2, 1.15], malam: ['#1f2c55', '#2a3760', '#9ab8ff', .9, .75] };
const hemi = scene.children.find((o) => o.isHemisphereLight);
function langit(a, b = a, k = 0) { const A = SUASANA[a], B = SUASANA[b]; const c = (i) => new THREE.Color(A[i]).lerp(new THREE.Color(B[i]), k); scene.background = c(0); scene.fog.color = c(1); sun.color = c(2); sun.intensity = mix(A[3], B[3], k); hemi.intensity = mix(A[4], B[4], k); }

// ---------- hujan, genangan, potongan tanah, cangkul, kamera ----------
SUASANA.mendung = ['#8d99a6', '#9aa6b0', '#cfd8e0', 1.1, 1.25];
const hujan = new THREE.InstancedMesh(new THREE.BoxGeometry(.022, .55, .022), new THREE.MeshBasicMaterial({ color: '#e4f1ff', transparent: true, opacity: .75 }), 900); hujan.frustumCulled = false; scene.add(hujan);
const tetesH = new THREE.Object3D();
function jatuhHujan(t) { for (let i = 0; i < 900; i++) { tetesH.position.set(((i * 7.31) % 18) - 9, 9 - ((t * 13 + i * .29) % 9), ((i * 3.77) % 18) - 6); tetesH.rotation.z = -.12; tetesH.updateMatrix(); hujan.setMatrixAt(i, tetesH.matrix); } hujan.instanceMatrix.needsUpdate = true; }
const genang = [[3.4, -.4, 1.6], [3.0, 1.2, 1.1], [4.3, -2.4, 1.5], [2.3, -1.8, .9], [3.6, -4.4, 1.3]].map(([x, z, r]) => { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 40), new THREE.MeshBasicMaterial({ color: '#8d8a78', transparent: true, opacity: .88 })); m.rotation.x = -Math.PI / 2; m.position.set(x, .29, z); m.scale.set(1, .75, 1); scene.add(m); return m; });
function daunHendra(k) { daunBarisLuar(k); const c = new THREE.Color('#ffffff').lerp(new THREE.Color('#ffc23a'), k); for (const d of DAUN) if (d.x > 1) { d.lf.material.color.copy(c); d.lf.material.emissive.set('#5a5a5a').lerp(new THREE.Color('#8a6410'), k); d.lf.rotation.z = d.lf.userData.miring - .45 * k; } }
const cangkul = [raka, hendra].map((c) => { const g = grp(c.g, 0, 0, 0); const p = mesh(cyl(.035, .035, 1.5, 10), '#9a6a35', g, 0, 0, 0, .012); p.rotation.x = .9; mesh(rbox(.34, .06, .22, .02), '#6c7078', g, 0, -.47, .62, .012); g.position.set(c === raka ? .2 : -.2, 1.45, .55); return g; });
const potongan = grp(scene, 0, 0, 14);
function akar(x) { const g = grp(potongan, x, 0, 0); mesh(cyl(.11, .15, 1.7), '#b79a6a', g, 0, 2.45, 0, .025); for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; const arm = grp(g, 0, 3.2, 0); arm.rotation.y = a; daun(arm, .42, Math.sin(i) * .08, 0, .55, -.5); }
  const m = mat('#f6ecd0'); for (let i = 0; i < 9; i++) { const sx = (i - 4) * .2; const kurva = new THREE.QuadraticBezierCurve3(V(0, 1.62, .12), V(sx * .6, 1.15, .14), V(sx * 1.25, .35 + (i % 3) * .16, .16)); mesh(new THREE.TubeGeometry(kurva, 14, .03 - Math.abs(i - 4) * .002, 8), m, g); } return { g, m }; }
for (const x of [-1.15, 1.15]) { mesh(box(2.05, 1.65, .12), '#8a5a30', potongan, x, .83, -.05, .02); mesh(box(2.05, .12, .5), '#5e8a38', potongan, x, 1.7, -.05, .015); }
const akarBusuk = akar(-1.15); akar(1.15);
const airRendam = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1, .1), new THREE.MeshBasicMaterial({ color: '#4aa8e0', transparent: true, opacity: .45, depthWrite: false })); airRendam.position.set(-1.15, .5, .25); potongan.add(airRendam);
const udara = Array.from({ length: 26 }, (_, i) => mesh(sph(.05, 12), new THREE.MeshBasicMaterial({ color: '#d8f6ff' }), potongan, .3 + (i * .197) % 1.7, .2 + (i * .31) % 1.3, .22));
const label = (teks, warna, x) => { const t = canvasTex(512, 128, (c) => { c.fillStyle = warna; c.fillRect(0, 0, 512, 128); c.strokeStyle = '#17171b'; c.lineWidth = 14; c.strokeRect(0, 0, 512, 128); c.fillStyle = '#fff'; c.font = 'bold 62px sans-serif'; c.textAlign = 'center'; c.fillText(teks, 256, 86); }).t; const m = new THREE.Mesh(new THREE.PlaneGeometry(1.8, .45), new THREE.MeshBasicMaterial({ map: t })); m.position.set(x, .2, .42); potongan.add(m); };
label('TERENDAM', '#c0392b', -1.15); label('BEDENGAN', '#2f8f4a', 1.15);
function aturPotongan(u, d) { const k = ease(u / (d * .65)); airRendam.scale.y = mix(.2, 1.6, k); airRendam.position.y = airRendam.scale.y / 2; akarBusuk.m.color.set('#f6ecd0').lerp(new THREE.Color('#5a3418'), ease((u - d * .45) / (d * .4))); udara.forEach((o, i) => (o.position.y = .2 + (i * .31 + u * .25) % 1.3)); }

const DEG = Math.PI / 180;
function sorotTokoh(c, jenis, k) {
  const p = c.g.position, ry = c.g.rotation.y;
  const J = { wajah: [[5.2, 14, 2.55], [4.2, -8, 2.6], 2.35], dekat: [[7.6, -28, 2.7], [6.4, 8, 2.6], 2.05], badan: [[9.8, 26, 3.2], [8.2, -10, 2.8], 1.75], rendah: [[7.0, -20, .9], [6.0, 16, 1.2], 2.0], tinggi: [[10.5, 30, 6.2], [8.6, -12, 4.6], 1.5] }[jenis];
  const e = ease(k), dist = mix(J[0][0], J[1][0], e), ang = ry * .55 + mix(J[0][1], J[1][1], e) * DEG, y = mix(J[0][2], J[1][2], e);
  cam.position.set(p.x + Math.sin(ang) * dist, y, p.z + Math.cos(ang) * dist); cam.lookAt(p.x, J[2], p.z);
}
const UDARA = [[[9, 11, 13], [0, 1, -2]], [[-7, 8, 12], [-.5, 1.2, -1.5]]];
const RENCANA = {
  1: ['dua', 'udara'], 2: ['barisHendra', 'wajah:h'], 3: ['barisRaka', 'badan:r', 'wajah:r'], 4: ['asli', 'dekat:r'], 5: ['badan:r', 'tinggi:r'], 6: ['asli', 'udara'], 7: ['asli'], 8: ['dua', 'wajah:h', 'dekat:h', 'wajah:r'], 9: ['dekat:r', 'wajah:h'],
  21: ['terasR', 'terasH'], 29: ['dua', 'udara'], 22: ['barisHendra', 'genang', 'wajah:h'], 23: ['tinggi:r', 'wajah:r'], 24: ['potong1', 'potong2', 'potong3'], 25: ['badan:h', 'wajah:h', 'dua'], 10: ['barisRaka', 'asli'], 11: ['wajah:r', 'asli'], 26: ['wajah:h', 'dekat:r'], 12: ['dekat:h', 'wajah:h'], 13: ['udaraPasar', 'asli'], 14: ['asli', 'wajah:h'], 15: ['asli', 'dekat:r'], 27: ['wajah:h', 'wajah:r', 'dua'], 28: ['rendah:h', 'barisSemua'], 16: ['dua', 'barisSemua'],
};
function sorot(t, n, a, d) {
  const daftar = RENCANA[n]; if (!daftar) return;
  let tepi = daftar.map((_, i) => a + d * i / daftar.length);
  if (n === 8) tepi = [a, kata(8, 'menanam'), kata(8, 'buahmu'), a + d - 1.3];
  if (n === 25) tepi = [a, kata(25, 'raka'), kata(25, 'tentu')];
  if (n === 11) tepi = [a, kata(11, 'satu')];
  if (n === 21) tepi = [a, a + d * .52];
  if (n === 26) tepi = [a, kata(26, 'dirawat')];
  if (n === 27) tepi = [a, kata(27, 'saya', 2), a + d - 2.2];
  if (n === 1) tepi = [a, kata(1, 'tiga')];
  let i = 0; while (i + 1 < daftar.length && t >= tepi[i + 1]) i++;
  const mulai = tepi[i], akhir = i + 1 < daftar.length ? tepi[i + 1] : a + d, k = clamp((t - mulai) / Math.max(.1, akhir - mulai)), [jenis, who] = daftar[i].split(':');
  if (who) sorotTokoh(who === 'r' ? raka : hendra, jenis, k);
  else if (jenis === 'dua') shot([[3.2, 3.6, 12.2], [0, 1.8, 1.3]], [[-1.6, 2.8, 10], [0, 1.9, 1.4]], k);
  else if (jenis === 'udara') shot(UDARA[n % 2], [[n % 2 ? -3 : 3.5, 6, 12.5], [0, 1.4, 0]], k);
  // udara tinggi menyapu deretan baris
  else if (jenis === 'barisRaka') shot([[9, 13, 17], [-7, .5, -3]], [[-13, 15, 19], [-18, .5, -3.5]], k);
  else if (jenis === 'barisHendra') shot([[-4, 13, 17], [10, .5, -3]], [[18, 15, 19], [21, .5, -3.5]], k);
  else if (jenis === 'barisSemua') shot([[14, 14, 22], [-1, .5, -3]], [[28, 24, 30], [-1, 0, -4]], k);
  else if (jenis === 'terasR') shot([[-17, 3.2, 55], [-20, 2.6, 36]], [[-19.2, 3.0, 50.5], [-20.1, 2.6, 36]], k);
  else if (jenis === 'terasH') shot([[23, 3.2, 55], [20, 2.6, 36]], [[20.8, 3.0, 50.5], [19.9, 2.6, 36]], k);
  else if (jenis === 'udaraHujan') shot([[8, 9, 14], [0, 1.5, -1]], [[3, 4.6, 12], [0, 1.8, 1]], k);
  else if (jenis === 'udaraPasar') shot([[-7, 8, 13], [0, 1, 2]], [[-1.5, 4, 12], [0, 1.4, 2]], k);
  else if (jenis === 'genang') shot([[7.5, 5.5, 8.5], [3.3, .6, -1]], [[5.6, 2.6, 6.8], [3.3, 1.2, -.6]], k);
  else if (jenis === 'potong1') shot([[-.2, 2.6, 24.5], [0, 1.5, 14]], [[-.4, 2.1, 22.5], [-.2, 1.4, 14]], k);
  else if (jenis === 'potong2') shot([[-1.6, 1.4, 19.6], [-1.15, 1.1, 14]], [[-1.0, 1.2, 18.6], [-1.15, 1.0, 14]], k);
  else if (jenis === 'potong3') shot([[1.1, 1.5, 19.6], [1.15, 1.2, 14]], [[.2, 2.6, 24], [0, 1.5, 14]], k);
}

// ---------- cangkul, percikan tanah, dan teras rumah saat hujan ----------
function buatCangkul(induk) { const g = grp(induk); mesh(cyl(.034, .034, 1.5, 10), '#a9733a', g, 0, -.22, 0, .012); mesh(rbox(.3, .06, .26, .015), '#7a7f89', g, 0, -.97, .12, .012); mesh(cyl(.055, .055, .1, 10), '#565a63', g, 0, -.95, 0, .008); g.visible = false; return g; }
const cangkulRaka = buatCangkul(raka.g), cangkulBeri = buatCangkul(scene), cangkulHendra = buatCangkul(hendra.g);
const gumpal = Array.from({ length: 16 }, (_, i) => mesh(new THREE.IcosahedronGeometry(.045 + (i % 3) * .015, 0), '#7a4c27', raka.g, 0, -9, 0, .008));
function teras(x, atap, cat) {
  const g = grp(scene, x, 0, 36);
  mesh(box(7, 4.0, .3), cat, g, 0, 2.0, -1.5, .04); mesh(box(1.0, 1.9, .08), '#6a4224', g, -2.0, 1.2, -1.32, .03); mesh(box(1.3, 1.0, .08), '#ffd98a', g, 1.8, 1.9, -1.32, .035); mesh(box(.07, 1.0, .03), '#6a4224', g, 1.8, 1.9, -1.26); mesh(box(1.3, .07, .03), '#6a4224', g, 1.8, 1.9, -1.26);
  mesh(box(6.6, .25, 2.9), '#b88a55', g, 0, .125, .05, .03); for (let i = -3; i <= 3; i++) mesh(box(.02, .006, 2.85), '#8a6238', g, i * .9, .254, .05);
  const at = mesh(box(7.4, .22, 3.3), atap, g, 0, 4.05, .2, .04); at.rotation.x = .09;
  const limas = mesh(new THREE.ConeGeometry(5.1, 1.9, 4), atap, g, 0, 5.05, -.4, .05); limas.rotation.y = Math.PI / 4; limas.scale.z = .45;
  for (const px of [-3.0, 3.0]) mesh(cyl(.11, .11, 3.7, 12), '#7a5230', g, px, 2.1, 1.35, .025);
  mesh(box(.75, .08, .7), '#8a5a2c', g, 2.2, .75, -.5, .018); mesh(box(.75, .8, .08), '#8a5a2c', g, 2.2, 1.15, -.85, .018); for (const [dx, dz] of [[-.3, -.25], [.3, -.25], [-.3, .25], [.3, .25]]) mesh(box(.08, .5, .08), '#6e431d', g, 2.2 + dx, .5, -.5 + dz, .012);
  mesh(cyl(.26, .2, .44, 16), '#b5532f', g, -2.6, .47, .8, .018); for (let i = 0; i < 7; i++) { const d = mesh(sph(.17, 12), '#4f9a38', g, -2.6 + Math.sin(i * 2) * .18, .85 + (i % 3) * .12, .8 + Math.cos(i * 2) * .15, .014); d.scale.set(1, .55, 1); }
  const genangAir = new THREE.Mesh(new THREE.CircleGeometry(2.6, 36), new THREE.MeshBasicMaterial({ color: '#8fa8b8', transparent: true, opacity: .55 })); genangAir.rotation.x = -Math.PI / 2; genangAir.position.set(.4, .02, 4.2); genangAir.scale.y = .7; g.add(genangAir);
  return g;
}
const terasRaka = teras(-20, '#2f7a5a', '#e9e2c8'), terasHendra = teras(20, '#b0402c', '#f0ddb8');

// ---------- gerak dasar ----------
const HANDS = () => [V(-.47, .99, .05), V(.47, .99, .05)];
// gerak wajar: tangan santai turun di samping badan, angkatan dan rentangan tangan tidak berlebihan
function rapikan(h) {
  if (h.y < 1.35 && Math.abs(h.x) > .42 && h.z < .35) return V(Math.sign(h.x) * .47, .99, h.z * .6);
  const x = Math.abs(h.x) > .55 ? Math.sign(h.x) * (.55 + (Math.abs(h.x) - .55) * .25) : h.x;
  return V(x, h.y > 1.7 ? 1.7 + (h.y - 1.7) * .35 : h.y, h.z);
}
const FEET = () => [{ x: -.17, y: 0, z: 0 }, { x: .17, y: 0, z: 0 }];
const wajahDasar = (t, off) => ({ laugh: false, open: 0, blink: kedip(t, off), lx: 0, ly: 0, brow: .15, frown: false });
function dasar(t, off) { const i = Math.sin(t * 2.2 + off); return { bob: i * .008, breath: i * .008, tilt: 0, twist: 0, lean: 0, sway: Math.sin(t * 1.2 + off) * .012, hx: 0, hy: 0, hz: 0, hands: HANDS(), feet: FEET(), face: wajahDasar(t, off) }; }
function jalanKaki(p, ph, kuat) { p.feet = [-1, 1].map((s) => { const q = ph + (s > 0 ? Math.PI : 0); return { x: s * .17, z: Math.sin(q) * .25 * kuat, y: Math.max(0, Math.cos(q)) * .1 * kuat, rx: -Math.max(0, Math.cos(q)) * .18 * kuat }; }); p.bob += Math.abs(Math.sin(ph)) * .032 * kuat; p.tilt += .035 * kuat; p.twist = Math.sin(ph) * .045 * kuat; p.hands[0].z += Math.sin(ph) * .2 * kuat; p.hands[1].z -= Math.sin(ph) * .2 * kuat; }
function tertawa(p, t, k) { const j = Math.abs(Math.sin(t * 7)) * k; p.bob += j * .035; p.tilt += -.09 * k + j * .035; p.lean = Math.sin(t * 3.5) * .02 * k; p.sway += Math.sin(t * 3.5) * .015 * k; p.hx = -.07 * k + j * .05; p.hz = Math.sin(t * 3.5) * .045 * k; p.face.laugh = k > .5; p.face.open = k > .5 ? .7 + Math.abs(Math.sin(t * 8.5)) * .3 : p.face.open; p.face.brow = k; }
const taruh = (c, x, z, ry) => { c.g.visible = true; c.g.position.set(x, 0, z); c.g.rotation.y = ry; };
function shot(a, b, k) { const pos = V(...a[0]).lerp(V(...b[0]), ease(k)), look = V(...a[1]).lerp(V(...b[1]), ease(k)); cam.position.copy(pos); cam.lookAt(look); }
const K = {
  lebar: [[.3, 4.2, 14.5], [0, 1.6, .6]], lebar2: [[.1, 3.4, 12], [.05, 1.75, 1.3]], dua: [[.1, 3.1, 11], [.1, 1.8, 1.4]], dua2: [[0, 2.9, 10], [.1, 1.9, 1.4]],
  raka: [[-.2, 2.75, 8.6], [-.9, 1.95, 1.3]], raka2: [[-.5, 2.65, 7.4], [-.9, 2.1, 1.3]], hendra: [[.5, 2.75, 8.6], [1.05, 2.0, 1.5]], hendra2: [[.8, 2.65, 7.4], [1.1, 2.2, 1.5]],
  tanah: [[.6, 3.4, 11.2], [-1.15, 1.75, .6]], tanah2: [[0, 3.0, 9.6], [-1.15, 1.75, .6]], bedeng: [[3.8, 6.4, 10.4], [-.3, .9, -.8]], bedeng2: [[2.4, 5.4, 9.2], [-.3, 1.0, -.6]],
  tetes: [[2.3, 2.7, 4.6], [-1.3, .9, -1.4]], tetes2: [[1.2, 2.2, 3.6], [-1.4, .8, -1.2]], buah: [[-.6, 2.9, 7.2], [-2.7, 2.1, -.5]], buah2: [[-1.3, 2.7, 5.6], [-2.8, 2.15, -.6]],
  petik: [[-2.3, 2.9, 7.0], [-2.9, 2.0, -.7]], petik2: [[-2.7, 2.6, 5.6], [-2.95, 2.1, -.7]],
  kebun: [[2.2, 5.6, 11.5], [-1.4, 1.7, -2]], kebun2: [[-.4, 3.8, 8.6], [-1.8, 2.0, -2]], timbang: [[.3, 3.2, 9.0], [0, .7, 2.6]], timbang2: [[0, 2.7, 7.4], [0, .75, 2.6]], pasar: [[.4, 3.9, 13.2], [0, 1.4, 2.0]], pasar2: [[-.2, 3.2, 11.2], [0, 1.45, 2.2]],
};
const semuaProp = [karung, drone, pipa, timbang, irisan, ...petiAll, ...beli];

export function frame(t) {
  const n = idPada(t);
  const a = S[n], d = sesudah[n] - a, k = clamp((t - a) / d), u = t - a;
  clouds.forEach((c, i) => (c.position.x = -16 + i * 10 + (t * .15) % 20));
  rings.forEach((r, i) => { const q = (t * .9 + i / 3) % 1; r.scale.setScalar(.6 + q * 1.3); r.material.opacity = 1 - q; });
  semuaProp.forEach((o) => (o.visible = false));
  air.forEach((o) => (o.visible = false)); riak.visible = false; can.visible = false; phone.visible = false; muda.visible = false; sensor.visible = true;
  raka.g.visible = hendra.g.visible = false;
  hendra.head.add(hendra.topi); hendra.topi.position.set(0, .29, -.02); hendra.topi.rotation.set(-.13, 0, 0); hendra.topi.scale.setScalar(1);
  langit('siang'); kebun('jarang');
  const R = dasar(t, .4), H = dasar(t, 1.9);
  let pegangHP = false, pegangGembor = false;

  hujan.visible = false; genang.forEach((g) => (g.visible = false)); potongan.visible = false; cangkul.forEach((c) => (c.visible = false)); daunHendra(0); hujan.position.set(0, 0, 0); hujan.scale.set(1, 1, 1); terasRaka.visible = terasHendra.visible = false;
  cangkulRaka.visible = cangkulBeri.visible = cangkulHendra.visible = false; gumpal.forEach((o) => (o.visible = false));
  if (n === 21) {
    langit('mendung'); hujan.visible = true; terasRaka.visible = terasHendra.visible = true;
    const diHendra = u >= d * .52, cx = diHendra ? 20 : -20; hujan.position.set(cx, 0, 40.8); hujan.scale.set(1, 1, .55);
    const siapa = diHendra ? hendra : raka, P = diHendra ? H : R;
    taruh(siapa, cx - .2, 36.5, diHendra ? -.12 : .12); siapa.g.position.y = .25;
    P.hands = [V(-.46, .99, .08), V(.16, 1.95, .5)]; P.hx = -.14; P.hy = Math.sin(t * .8) * .22; P.face.brow = .5; P.face.ly = -.5; P.face.sedih = diHendra;
  } else if (n === 29) {
    langit('mendung', 'siang', ease(u / d) * .5); genang.forEach((g) => (g.visible = true)); daunHendra(1);
    const q = clamp(u / (d * .85)), kuat = 1 - ease((u - d * .85 + .4) / .5);
    taruh(raka, -.95, mix(5.4, 1.4, q), Math.PI - .12); taruh(hendra, 3.2, mix(5.6, 1.6, q), Math.PI + .12);
    jalanKaki(R, (5.4 - raka.g.position.z) * Math.PI / .5, kuat); jalanKaki(H, (5.6 - hendra.g.position.z) * Math.PI / .5 + 1, kuat);
  } else if (n === 22) {
    langit('mendung', 'siang', .5); genang.forEach((g) => (g.visible = true)); daunHendra(1);
    taruh(hendra, 3.0, 1.3, -.25); H.hands = [V(-.47, .99, .05), V(.16, 2.0, .55)]; H.face.sedih = true; H.face.keringat = true; H.hx = .12; H.tilt = .1; H.face.open = .25; H.hz = Math.sin(t * 1.4) * .035;
  } else if (n === 23) {
    langit('mendung', 'siang', ease(u / d)); genang.forEach((g) => (g.visible = true)); daunHendra(1); taruh(raka, -1.0, 1.25, .2);
    R.hands = [V(-.8, 1.2, .45), V(.5, 1.55, .5)]; R.face.open = .35; R.face.brow = .6; R.tilt = .08; pegangHP = true;
  } else if (n === 24) {
    langit('mendung'); potongan.visible = true; aturPotongan(u, d);
  } else if (n === 25) {
    const datang = ease(u / 2.2), siap = kata(25, 'tentu'); daunHendra(1); genang.forEach((g) => (g.visible = true));
    taruh(raka, -.9, 1.35, .75); taruh(hendra, mix(3.6, .9, datang), 1.5, mix(-1.45, -.7, datang));
    if (datang < 1) jalanKaki(H, (3.6 - hendra.g.position.x) * Math.PI / .5, 1 - ease((u - 1.7) / .5));
    const ayo = kata(25, 'ayo'), ulur = ease((t - ayo) / .7), terima = ease((t - ayo - .85) / .6);
    H.face.sedih = t < siap; H.hx = t < siap ? .16 : 0; H.face.keringat = t < siap; R.face.brow = .5;
    const temu = V(-.02, 1.45, 1.86); raka.g.updateMatrixWorld(true);
    R.hands = [V(-.47, .99, .05), V(.55, 1.25, .25)];
    if (t >= ayo) R.hands[1] = R.hands[1].clone().lerp(raka.g.worldToLocal(temu.clone()), ulur * (1 - .7 * ease((t - ayo - 1.6) / .5)));
    if (t >= ayo + .2) { hendra.g.updateMatrixWorld(true); const tujuan = hendra.g.worldToLocal(temu.clone().add(V(.04, -.16, 0))); H.hands[0] = H.hands[0].clone().lerp(tujuan, ease((t - ayo - .2) / .6) * (1 - .6 * ease((t - ayo - 1.7) / .5))); H.face.brow = .6; }
  } else if (n === 26) {
    kebun('matang'); taruh(hendra, .6, 1.5, -.55); taruh(raka, -1.0, 1.35, .5); const jawab = kata(26, 'dirawat');
    if (t < jawab) { H.face.open = .7; H.face.brow = 1; H.hands = [V(-.95, 2.15, .4), V(.6, 2.0, .35)]; R.face.open = .2; }
    else { R.hands = [V(-.5, 1.2, .2), V(.85, 2.15, .4)]; H.face.brow = .7; H.hands = [V(-.4, 1.4, .45), V(.15, 2.1, .6)]; }
  } else if (n === 27) {
    kebun('matang'); langit('sore'); taruh(raka, -.95, 1.4, .6); taruh(hendra, .9, 1.5, -.6); petiAll[0].visible = petiAll[2].visible = true; petiAll[0].position.set(-2.6, 0, 2.2); petiAll[2].position.set(2.6, 0, 2.2);
    H.hands = [V(-.5, 1.2, .2), V(.15, 1.6, .55)]; H.face.brow = .5; R.hands = [V(-.55, 1.2, .2), V(.35, 1.65, .55)]; R.face.brow = .4; H.hx = t < kata(27, 'saya', 2) ? .1 : 0;
  } else if (n === 28) {
    kebun('matang'); langit('sore'); taruh(raka, -.8, 1.3, .2); taruh(hendra, .85, 1.3, -.2);
    R.hands = [V(-.5, 1.2, .15), V(.55, 1.65, .5)]; H.hands = [V(-.55, 1.65, .5), V(.5, 1.2, .15)];
  } else if (n === 1) {
    const b = kata(1, 'tiga');
    if (t < b) { taruh(raka, -.95, 1.3, .12); taruh(hendra, 1.15, 1.55, -.4); pegangHP = true; R.hands[1] = V(.36, 1.72, .56); R.face.open = .2;
      tertawa(H, t, ease(u / .35)); H.hands = [V(-1.02, 1.85, .48), V(.16, 1.33, .45)]; H.hy = -.4; shot(K.dua, K.dua2, u / (b - a)); }
    else { kebun('matang'); taruh(hendra, 1.15, 1.55, -.3); H.hands = [V(-.9, 2.3, .35), V(.9, 2.3, .35)]; H.face.open = .7; H.face.brow = 1; H.hz = Math.sin(t * 30) * .02; taruh(raka, -.95, 1.3, .2); R.hands[0] = V(-1.0, 1.95, .3); R.face.open = .3; shot(K.lebar, K.lebar2, (t - b) / (a + d - b)); }
  } else if (n === 2) {
    taruh(hendra, .1, 1.5, -.05); petiAll[2].visible = true; petiAll[2].position.set(1.55, 0, 1.9);
    H.hands = [V(-.62, 1.2, .2), u > 1.2 && u < 3.6 ? V(.85, 2.2 + Math.sin(t * 8) * .08, .35) : V(.55, 1.3, .25)]; H.face.open = .3; H.face.brow = .5; H.hy = Math.sin(t * .9) * .12;
    shot([[1.6, 3.2, 11], [.3, 1.8, 1.2]], [[.2, 2.8, 8.6], [.2, 2.05, 1.5]], k);
  } else if (n === 3) {
    const WALK = kata(3, 'dan') - a + .2, wk = clamp(u / WALK), jl = 1 - ease((u - WALK + .4) / .5);
    taruh(raka, mix(-4.2, -.6, 1 - Math.pow(1 - wk, 1.3)), 1.4, mix(1.25, .1, ease((u - WALK + .2) / .6)));
    pegangHP = true; pegangGembor = true; R.hands = [V(-.55, 1.15, .12), V(.5, 1.3, .25)]; jalanKaki(R, (raka.g.position.x + 4.2) * Math.PI / .5, jl); R.face.open = .2;
    if (u > WALK + .6) { R.hands[1] = V(.85, 2.2 + Math.sin(t * 8) * .1, .35); R.hy = -.5 * ease((u - WALK - 1.6) / .6); }
    drone.visible = true; drone.position.set(mix(-5, -1.9, ease(u / 3)), 3.7 + Math.sin(t * 3) * .12, .4);
    shot(K.lebar, [[-.2, 3.0, 10.5], [-.7, 1.9, 1.3]], k);
  } else if (n === 4) {
    taruh(raka, -.75, .85, -.45); pegangHP = true; const cek = ease((t - kata(4, 'lalu')) / .4);
    R.hands = [V(-.8, mix(1.2, 1.05, 1 - cek), .5), V(.36, mix(1.35, 1.75, cek), .56)]; R.tilt = .2 * (1 - cek) + .05; R.hx = .12; R.hy = -.3 * (1 - cek); R.face.ly = .5; R.face.lx = -.6 * (1 - cek);
    drone.visible = true; drone.position.set(-2.6 + Math.sin(t * .8) * .5, 3.5 + Math.sin(t * 3) * .1, -.5);
    shot(K.tanah, K.tanah2, k);
  } else if (n === 5) {
    taruh(raka, .42, -.05, -1.3); raka.g.position.y = .27;
    const fase = (u / 1.25) % 1, naik = fase < .55 ? ease(fase / .55) : 1 - ease((fase - .55) / .13);
    R.hands = [V(-.08, 1.05, .6).lerp(V(-.06, 1.72, .46), naik), V(.22, 1.45, .36).lerp(V(.2, 1.9, .14), naik)];
    R.tilt = mix(.3, .02, naik); R.hx = .12; R.face.brow = .5; R.face.open = fase > .62 && fase < .9 ? .25 : 0;
    R.feet = [{ x: -.2, y: 0, z: .14 }, { x: .2, y: 0, z: -.14 }];
    shot(K.bedeng, K.bedeng2, k);
  } else if (n === 6) {
    taruh(raka, -2.35, .75, .95); karung.visible = u > kata(6, 'dan') - a - .1; pipa.visible = true;
    R.tilt = .12; R.hands = [V(-.6, 1.3, .35), V(.5 + Math.sin(t * 3) * .1, 1.55, .5)]; R.face.open = .2;
    tetes.forEach((o, i) => { const q = (t * 1.4 + i * .137) % 1; o.visible = true; o.position.set(0, .9 - q * q * .6, -2.8 + (i % 12) * .5); });
    shot(K.tetes, K.tetes2, k);
  } else if (n === 7) {
    kebun('rapat'); taruh(raka, -2.5, -.62, -1.12); const mulai = kata(7, 'ia');
    raka.g.updateMatrixWorld(true);
    const petik = BUAH.filter((q) => q.x < -3 && q.z > -1 && q.i >= 5); const keranjang = V(.55, 1.2, .25);
    let tgt = keranjang;
    petik.forEach((q, i) => {
      const lepas = mulai + i * .55, fall = t - lepas;
      const wp = q.f.parent.localToWorld(q.p0.clone()), loc = raka.g.worldToLocal(wp);
      if (fall > -.55 && fall <= .05) tgt = keranjang.clone().lerp(loc, ease((fall + .55) / .45));
      else if (fall > .05 && fall < .4) tgt = loc.clone().lerp(keranjang, ease((fall - .05) / .35));
      if (fall > 0) { q.f.position.y = Math.max(.2, q.p0.y - 4.5 * fall * fall); q.f.position.x = q.p0.x + Math.min(fall, .7) * .35; q.f.rotation.z = Math.min(fall, .7) * 3; }
    });
    R.hands = [V(-.55, 1.3, .2), tgt.clone()]; R.tilt = .06; R.hx = -.08; R.face.open = .1; R.face.brow = .4;
    shot(K.petik, K.petik2, k);
  } else if (n === 8) {
    taruh(raka, -.95, 1.3, .55); taruh(hendra, 1.15, 1.55, -.4); pegangHP = true; R.hands[1] = V(.36, 1.6, .5); R.face.brow = -.1; R.face.lx = .9; R.hy = .4;
    const lg = ease(u / .4) * (1 - ease((u - d + .5) / .5)); tertawa(H, t, lg); H.hy = -.42;
    const tunjuk = t > kata(8, 'buahmu'), b = kata(8, 'menanam'); H.face.sipit = tunjuk; R.face.keringat = true;
    H.hands = tunjuk ? [V(-1.05, 2.1 + Math.sin(t * 9) * .1, .45), V(.5, 1.3, .3)] : [V(-1.02, 1.85, .48), V(.16, 1.33, .45)];
    if (talking(t, b, a + d - .2)) H.face.open = clamp(.35 + env(t) * .7);
    if (t < b) shot(K.dua, K.dua2, u / (b - a)); else if (!tunjuk) shot(K.hendra, K.hendra2, (t - b) / 2.5); else shot(K.dua2, K.dua, k);
  } else if (n === 9) {
    langit('siang', 'sore', ease(u / 1.2)); taruh(raka, -.9, 1.3, .15); taruh(hendra, 1.25, 1.55, -.55);
    pegangHP = true; R.hands = [V(-.55, 1.3, .15), V(.42, 1.55, .5)]; R.face.open = talking(t, kata(9, 'kita'), a + d) ? clamp(env(t)) : 0; R.hz = .06; R.face.brow = .5;
    H.hands = [V(.2, 1.52, .5), V(-.2, 1.6, .46)]; H.face.sipit = true; H.face.frown = true; H.face.brow = -.2; H.hy = -.4;
    shot(K.raka, K.raka2, k);
  } else if (n === 10) {
    const q = clamp(u / d); if (q < .3) langit('sore', 'malam', ease(q / .3)); else if (q < .55) langit('malam', 'sore', ease((q - .3) / .25)); else langit('sore', 'siang', ease((q - .55) / .25));
    kebun(q < .5 ? 'jarang' : 'matang'); clouds.forEach((c, i) => (c.position.x = -16 + i * 10 + (u * 6) % 20));
    drone.visible = true; drone.position.set(mix(-5, 2, q), 4.6 + Math.sin(t * 3) * .15, -2);
    shot(K.kebun, K.kebun2, k);
  } else if (n === 11) {
    kebun('matang'); const b = kata(11, 'satu');
    if (t < b) { taruh(raka, -2.1, .9, .5); R.hands[0] = V(-1.0, 1.95, .3); R.hands[1] = V(.8, 1.9, .4); R.face.open = .5; R.face.brow = .7; shot(K.buah, [[-1.2, 2.8, 6.4], [-2.6, 2.1, -.2]], u / (b - a)); }
    else { timbang.visible = true; buahTimbang.position.y = mix(3.4, 1.64, ease((t - b) / .5)); const kg = (1.95 * ease((t - b - .35) / .9)).toFixed(2).replace('.', ',');
      layarBerat.x.fillStyle = '#132413'; layarBerat.x.fillRect(0, 0, 512, 160); layarBerat.x.fillStyle = '#8cf07a'; layarBerat.x.font = 'bold 110px monospace'; layarBerat.x.textAlign = 'center'; layarBerat.x.fillText(kg + ' kg', 256, 118); layarBerat.t.needsUpdate = true;
      taruh(raka, -1.75, 2.2, .55); R.hands[1] = V(.8, 1.75, .45); R.face.open = .45; shot(K.timbang, K.timbang2, (t - b) / (a + d - b)); }
  } else if (n === 12) {
    kebun('matang'); taruh(hendra, .55, 1.55, -.15); const diam = kata(12, 'ia'), manis = kata(12, 'manis');
    irisan.visible = true; const gigit = t < diam ? Math.abs(Math.sin(t * 5)) * .06 : 0;
    const tangan = t < diam ? V(-.22, 2.2 + gigit, .66) : V(-.62, 1.65, .55);
    H.hands = [tangan, t > manis ? V(.9, 2.1, .4) : V(.55, 1.15, .2)]; H.face.open = t < diam ? .15 + gigit * 6 : t < manis ? .1 : clamp(.4 + env(t)); H.face.brow = t > diam ? 1 : .2; H.face.laugh = t > manis + .6;
    if (t > diam && t < manis) { H.face.blink = 0; H.hx = -.05; } else H.hz = .06 * Math.sin(t * 2);
    hendra.g.updateMatrixWorld(true); irisan.position.copy(hendra.g.localToWorld(tangan.clone().add(V(.08, .12, .12)))); irisan.rotation.set(-.2, -.15, .1);
    if (t < diam) shot(K.hendra, K.hendra2, u / (diam - a)); else shot(K.hendra2, [[.5, 2.6, 6.2], [.6, 2.3, 1.55]], (t - diam) / (a + d - diam));
  } else if (n === 13) {
    kebun('matang'); petiAll.forEach((p, i) => { p.visible = true; p.position.set([-1.3, 0, 1.35][i], 0, i === 1 ? 2.9 : 2.5); });
    beli.forEach((g, i) => { const q = ease((u - i * .5) / 2.2), s = i ? 1 : -1; g.visible = true; g.position.set(mix(s * 5.5, s * 2.5, q), Math.abs(Math.sin(t * 7 + i)) * .08 * (1 - q), 1.9); g.rotation.y = -s * mix(1.3, .35, q); });
    taruh(raka, -.6, 1.2, .15); taruh(hendra, .9, 1.0, -.3); R.hands = [V(-.55, 1.15, .1), V(.8, 2.2 + Math.sin(t * 8) * .1, .35)]; R.face.open = .5; H.face.open = .3;
    shot(K.pasar, K.pasar2, k);
  } else if (n === 14) {
    kebun('matang'); langit('sore'); taruh(raka, -.95, 1.3, .65); taruh(hendra, .85, 1.55, -.6);
    const naik = ease(u / .9), lepas = ease((u - 1.0) / .8);
    H.hands = [V(-.5, 1.12, .08).lerp(V(-.3, 1.3, .4), lepas), u < 1.0 ? V(.5, 1.12, .08).lerp(V(.5, 3.0, .3), naik) : V(.5, 3.0, .3).lerp(V(.3, 1.4, .55), lepas)];
    H.tilt = .12 * lepas; H.hx = .1 * lepas; H.face.brow = .7;
    if (u > .9) { hendra.g.add(hendra.topi); hendra.topi.scale.setScalar(mix(1, .68, lepas)); hendra.topi.position.copy(H.hands[1]).add(V(-.08, .02, .1)); hendra.topi.rotation.set(mix(0, 1.15, lepas), 0, 0); }
    if (talking(t, kata(14, 'raka'), a + d)) H.face.open = clamp(.15 + env(t) * .8);
    R.face.brow = .6; R.face.lx = .8; R.face.open = .15;
    shot(K.dua, K.hendra, k * .4);
  } else if (n === 15) {
    kebun('matang'); langit('sore'); taruh(raka, -.72, 1.45, 1.05); taruh(hendra, .78, 1.45, -1.05);
    const temu = V(.03, 1.62 + Math.sin(t * 9) * .09 * (u > 1.6 ? 1 : 0), 1.75);
    raka.g.updateMatrixWorld(true); hendra.g.updateMatrixWorld(true);
    const jab = ease((u - 1.0) / .6); R.hands[0] = R.hands[0].lerp(raka.g.worldToLocal(temu.clone()), jab); H.hands[1] = H.hands[1].lerp(hendra.g.worldToLocal(temu.clone()), jab);
    R.hy = -.3; H.hy = .3; R.face.open = .4; H.face.open = .4; R.face.laugh = u < 1.9; H.face.laugh = u > d - 2;
    if (u < 1.9) { R.bob += Math.abs(Math.sin(t * 9)) * .05; R.face.open = .8; }
    if (talking(t, kata(15, 'boleh'), a + d)) R.face.open = clamp(.15 + env(t) * .8);
    shot([[.5, 2.9, 11], [0, 1.75, 1.5]], [[-.3, 2.7, 9], [0, 1.95, 1.5]], k);
  } else {
    kebun('matang'); taruh(raka, -.95, 1.4, .12); taruh(hendra, 1.05, 1.45, -.2); petiAll[0].visible = petiAll[2].visible = true; petiAll[0].position.set(-2.7, 0, 1.8); petiAll[2].position.set(2.7, 0, 1.8);
    R.hands = [V(-.55, 1.2, .15), V(.85, 2.25 + Math.sin(t * 8) * .12, .35)]; H.hands = [V(-.85, 2.25 + Math.cos(t * 8) * .12, .35), V(.55, 1.2, .2)]; R.face.open = .4; H.face.open = .4; H.face.brow = .5;
    R.bob += Math.abs(Math.sin(t * 4)) * .03; H.bob += Math.abs(Math.cos(t * 4)) * .03;
    shot(K.lebar2, K.lebar, k);
  }
  if (![5, 7, 12, 14, 15, 21, 25].includes(n)) for (const p of [R, H]) p.hands = p.hands.map(rapikan);
  const siapa = bicaraSiapa(t);
  for (const [who, p] of [['r', R], ['h', H]]) {
    if (siapa === who) { p.face.open = clamp(.12 + env(t) * .85); p.face.laugh = p.face.laugh && n === 8 && t < kata(8, 'menanam'); if (n === 22) p.face.open = clamp(.1 + env(t) * .6); if (p.hands[1].y < 1.2) p.hands[1] = V(.4, 1.3, .42); p.hands[1].y += Math.sin(t * 3.4) * .035; p.hy += Math.sin(t * 1.9) * .025; }
  }
  const kunciAdegan = n + (n === 1 && t >= kata(1, 'tiga') ? 'b' : '') + (n === 11 && t >= kata(11, 'satu') ? 'b' : '');
  const reset = kunciAdegan !== pegasKunci || t < pegasT || t - pegasT > .1, dt = Math.min(1 / 30, Math.max(0, t - pegasT)); pegasKunci = kunciAdegan; pegasT = t;
  for (const [nm, p] of [['r', R], ['h', H]]) { p.hands = p.hands.map((h, i) => halus(nm + 'h' + i, h, dt, reset)); p.hx = halus(nm + 'x', p.hx, dt, reset); p.hy = halus(nm + 'y', p.hy, dt, reset); }
  if (raka.g.visible) raka.pose(R);
  if (hendra.g.visible) hendra.pose(H);
  if (n === 5) {
    const atas = raka.arms[1].hand.position, bawah = raka.arms[0].hand.position; cangkulRaka.visible = true; cangkulRaka.position.copy(bawah); cangkulRaka.quaternion.setFromUnitVectors(UP, atas.clone().sub(bawah).normalize());
    const fase = (u / 1.25) % 1, q = fase - .68; if (q > 0 && q < .3) { const mata = V(0, -.97, .12).applyQuaternion(cangkulRaka.quaternion).add(cangkulRaka.position); gumpal.forEach((o, i) => { o.visible = true; const a2 = i * 2.4; o.position.set(mata.x + Math.cos(a2) * q * (1.1 + (i % 3) * .5), mata.y + q * (2.2 + (i % 4) * .5) - 7 * q * q, mata.z + Math.sin(a2) * q * (1.1 + (i % 2) * .6)); }); }
  }
  if (n === 25) {
    raka.g.updateMatrixWorld(true); hendra.g.updateMatrixWorld(true); const ayo = kata(25, 'ayo'), pindah = ease((t - ayo - .9) / .45);
    const dr = raka.arms[1].hand.getWorldPosition(V(0, 0, 0)), dh = hendra.arms[0].hand.getWorldPosition(V(0, 0, 0));
    cangkulBeri.visible = true; cangkulBeri.position.copy(dr).lerp(dh, pindah); cangkulBeri.rotation.set(0, .9, 0);
    if (t > ayo + 2.0) { cangkulRaka.visible = true; cangkulRaka.position.copy(raka.arms[0].hand.position); cangkulRaka.rotation.set(0, 0, 0); }
  }
  if (n === 12 && hendra.g.visible) { hendra.g.updateMatrixWorld(true); irisan.position.copy(hendra.g.localToWorld(H.hands[0].clone().add(V(.08, .12, .12)))); }
  if (n === 14 && u > .9) { const lp = ease((u - 1.0) / .8); hendra.topi.position.copy(H.hands[1]).add(V(-.08, .02, .1)); hendra.topi.rotation.set(mix(0, 1.15, lp), 0, 0); }
  if (raka.g.visible && pegangHP) { phone.visible = true; const p = raka.arms[1].hand.position; phone.position.set(p.x, p.y + .14, p.z + .09); phone.rotation.set(-.12, -.18, -.08); }
  if (raka.g.visible && pegangGembor) { can.visible = true; const p = raka.arms[0].hand.position; can.position.set(p.x - .03, p.y - .2, p.z); can.rotation.set(0, 0, 0); }
  baling.forEach((b, i) => (b.rotation.y = t * 40 + i));
  if (hujan.visible) jatuhHujan(t);
  hidup(t, hujan.visible || n === 22 || n === 24);
  scene.fog.near = 30; scene.fog.far = 75;
  sorot(t, n, a, d);
  if (cam.position.y > 12) { scene.fog.near = 70; scene.fog.far = 190; }
  renderer.render(scene, cam);
}
window.CERITA = { S, W: kata, DUR, idPada };
