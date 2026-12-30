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
let DAUN_TEMPAT = () => {};
function pepaya(x, z, ripe, s = 1) {
  const pucuk = mesh(cyl(.07 * s, .12 * s, .3 * s), '#8fb83c', scene, x, 2.9 * s, z);
  const g = grp(scene, x, 0, z); g.scale.setScalar(s); mesh(cyl(.12, .18, 2.8), '#b79a6a', g, 0, 1.4, 0, .03);
  // dua tingkat daun dengan tangkai panjang, seperti mahkota pepaya
  for (let i = 0; i < 13; i++) { const atas = i >= 8; const a = atas ? (i - 8) / 5 * Math.PI * 2 + .5 : i / 8 * Math.PI * 2, L = atas ? .55 : .98 + (i % 2) * .16, h = atas ? .62 + (i % 2) * .1 : .2 + (i % 3) * .1;
    const arm = grp(g, 0, 2.98, 0); arm.rotation.y = a; const tangkai = mesh(cyl(.022, .038, Math.hypot(L, h), 6), '#8fb83c', arm, L / 2, h / 2, 0); tangkai.rotation.z = -Math.atan2(L, h);
    const lf = daun(arm, L, h, 0, atas ? .7 : .92 + (i % 3) * .07, atas ? -.22 : -.52); DAUN_TEMPAT(lf, x); }
  for (let i = 0; i < 7; i++) { const a = i * 2.4; const f = mesh(sph(.19, 16), ripe ? '#f59a22' : '#7ab642', g, Math.cos(a) * .25, 2.55 - i * .15, Math.sin(a) * .25, .025); f.scale.y = 1.45; }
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
    const topi = grp(head, 0, .29, -.02); topi.rotation.x = -.13;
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
      const [E, H] = ik(S, p.hands[i].clone(), .43, .43, V(a.d * 1, -.35, -.55));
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
  return { g, pose, arms };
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

// ---------- animasi ----------
const kunci = (t, keys) => { if (t <= keys[0][0]) return keys[0][1].clone(); for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) return keys[i - 1][1].clone().lerp(keys[i][1], ease((t - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0]))); return keys[keys.length - 1][1].clone(); };
const kedip = (t, off) => { const k = (t + off) % 2.9; return k < .16 ? Math.sin(k / .16 * Math.PI) : 0; };
const env = (t) => window.ENV ? (window.ENV[Math.round(t * 30)] || 0) : 0;
export function frame(t) {
  clouds.forEach((c, i) => (c.position.x = -16 + i * 10 + t * .15));
  rings.forEach((r, i) => { const k = (t * .9 + i / 3) % 1; r.scale.setScalar(.6 + k * 1.3); r.material.opacity = 1 - k; });
  // Raka: berjalan masuk, menyiram, cek HP, tersenyum, menunjuk kebun
  const WALK = 2.0, wk = clamp(t / WALK), jalan = 1 - ease((t - WALK + .35) / .45);
  raka.g.position.set(mix(-3.3, -.95, 1 - Math.pow(1 - wk, 1.35)), 0, 1.3);
  raka.g.rotation.y = mix(1.25, .12, ease((t - 1.75) / .6));
  const ph = t * 7.6, step = (s) => ({ x: s * .17, z: Math.sin(ph + (s > 0 ? Math.PI : 0)) * .26 * jalan, y: Math.max(0, Math.cos(ph + (s > 0 ? Math.PI : 0))) * .16 * jalan, rx: -Math.max(0, Math.cos(ph + (s > 0 ? Math.PI : 0))) * .25 * jalan });
  const tuang = ease((t - 2.35) / .45) * (1 - ease((t - 3.95) / .45)) ;
  const sw = Math.sin(ph) * .2 * jalan, idle = Math.sin(t * 2.3);
  const hCan = kunci(t, [[0, V(-.52, 1.22, .12)], [2.2, V(-.52, 1.2, .14)], [2.8, V(-.68, 1.42, .42)], [3.9, V(-.68, 1.4, .42)], [4.5, V(-.55, 1.12, .12)], [10.3, V(-.55, 1.12, .12)], [10.9, V(-.95, 1.95, .3)], [13.2, V(-.95, 1.98, .3)]]);
  hCan.z += sw;
  const hPhone = kunci(t, [[0, V(.5, 1.25, .2)], [2.4, V(.5, 1.3, .25)], [3.0, V(.36, 1.72, .56)], [8.1, V(.36, 1.72, .56)], [8.7, V(.3, 1.82, .6)], [9.5, V(.3, 1.82, .6)], [10.3, V(.5, 1.55, .42)], [13.2, V(.5, 1.55, .42)]]);
  hPhone.z -= sw; if (t > 8.8 && t < 9.5) hPhone.y += Math.sin((t - 8.8) * 18) * .025;
  const talkR = t > 10.25 && t < 12.55;
  raka.pose({
    bob: Math.abs(Math.sin(ph)) * .07 * jalan + idle * .008, breath: idle * .008,
    tilt: .09 * jalan + .14 * tuang, twist: Math.sin(ph) * .09 * jalan - .15 * tuang, sway: Math.sin(t * 1.3) * .015,
    hx: .2 * tuang + (t > 3 && t < 4 ? .08 : 0) - (talkR ? .03 : 0), hy: -.35 * tuang + (t > 4.2 && t < 8.1 ? .55 * ease((t - 4.2) / .5) * (1 - ease((t - 7.9) / .5)) : 0), hz: t > 8.3 && t < 10 ? .09 * Math.sin((t - 8.3) * 2) : 0,
    hands: [hCan, hPhone], feet: [step(-1), step(1)],
    face: { laugh: false, open: talkR ? clamp(env(t) * 1.5) : (t > 8.5 && t < 10.1 ? .25 : 0), blink: kedip(t, .4), lx: t > 4.3 && t < 8 ? .9 : -.6 * tuang, ly: .9 * tuang, brow: t > 8.4 ? .5 : .1, frown: false },
  });
  const hc = raka.arms[0].hand.position; can.position.set(hc.x - .03, hc.y - .2, hc.z); can.rotation.set(0, 0, .72 * tuang + Math.sin(t * 9) * .02 * tuang);
  const hp = raka.arms[1].hand.position; phone.position.set(hp.x, hp.y + .14, hp.z + .09); phone.rotation.set(-.12, -.18, -.08);
  // air mengalir dari mulut gembor ke tanaman
  raka.g.updateMatrixWorld(true);
  const src = can.localToWorld(V(-.52, .2, 0)), tgt = V(-2.05, .2, 1.5);
  const flow = t > 2.75 && t < 4.15;
  air.forEach((d, i) => { const k = (t * 2.1 + i / air.length) % 1; d.visible = flow; const spread = k * .09; d.position.set(mix(src.x, tgt.x, k) + Math.sin(i * 12.9) * spread, mix(src.y, tgt.y, k * k) + Math.sin(k * Math.PI) * .1, mix(src.z, tgt.z, k) + Math.cos(i * 7.3) * spread); d.scale.setScalar(.7 + (i % 3) * .2); });
  riak.visible = flow; const rk = (t * 2.2) % 1; riak.position.set(tgt.x, .15, tgt.z); riak.scale.setScalar(.6 + rk * 1.6); riak.material.opacity = 1 - rk;
  // Pak Hendra: melirik, ambil ancang-ancang, tertawa terpingkal, lalu bersedekap
  const ant = ease((t - 4.0) / .35) * (1 - ease((t - 4.5) / .3));
  const lg = ease((t - 4.45) / .4) * (1 - ease((t - 8.0) / .5));
  const j = Math.abs(Math.sin(t * 8.5)) * lg, cross = ease((t - 9.9) / .7);
  hendra.g.position.set(1.15, 0, 1.55); hendra.g.rotation.y = -.34 - .12 * (1 - ease(t / 3));
  const h0 = kunci(t, [[0, V(-.5, 1.12, .08)], [4.0, V(-.5, 1.12, .08)], [4.4, V(-.45, 1.3, .15)], [5.0, V(-1.02, 1.85, .48)], [7.9, V(-1.02, 1.85, .48)], [8.6, V(-.5, 1.12, .08)], [9.9, V(-.5, 1.12, .08)], [10.6, V(.2, 1.52, .5)]]);
  const h1 = kunci(t, [[0, V(.5, 1.12, .08)], [4.0, V(.5, 1.12, .08)], [4.5, V(.3, 1.4, .36)], [5.0, V(.16, 1.33, .45)], [7.9, V(.16, 1.33, .45)], [8.6, V(.5, 1.12, .08)], [9.9, V(.5, 1.12, .08)], [10.6, V(-.2, 1.6, .46)]]);
  h0.y += j * .09; h1.y += j * .05;
  const talkH = t > 6.15 && t < 7.95;
  hendra.pose({
    bob: j * .09 - .05 * ant + Math.sin(t * 2 + 1) * .007 * (1 - lg), breath: Math.sin(t * 2 + 1) * .008,
    tilt: .12 * ant - .2 * lg + j * .07, lean: Math.sin(t * 4.25) * .06 * lg, twist: Math.sin(t * 2.1) * .06 * lg, sway: Math.sin(t * 4.25) * .045 * lg + .02 * Math.sin(t * 1.1),
    hx: -.14 * lg + j * .1, hy: -.45 * ease((t - 2.2) / .6) * (1 - .5 * lg), hz: Math.sin(t * 4.25) * .12 * lg - .07 * cross,
    hands: [h0, h1],
    feet: [{ x: -.19, y: 0, z: 0 }, { x: .19, y: Math.max(0, Math.sin(t * 8.5)) * .09 * lg * (t > 6.1 ? 1 : 0), z: .04 }],
    face: { laugh: lg > .5, open: lg > .5 ? (talkH ? clamp(.45 + env(t)) : .75 + Math.abs(Math.sin(t * 8.5)) * .25) : (t > 4 && t < 4.5 ? .25 : 0), blink: kedip(t, 1.7), lx: t > 2.2 ? -.9 : 0, ly: 0, brow: lg > .5 ? 1 : (cross > .5 ? -.2 : .3), frown: cross > .5 },
  });
  // kamera
  const look = V(0, 0, 0), pos = V(0, 0, 0);
  if (t < 4.1) { const k = ease(t / 4.1); pos.set(mix(1.6, .5, k), mix(4.3, 3.4, k), mix(15.6, 12.2, k)); look.set(mix(-.5, -.35, k), 1.55, 1.0); }
  else if (t < 6.1) { const k = ease((t - 4.1) / 2); pos.set(-.3, 3.0, mix(11.2, 10.2, k)); look.set(.3, 1.8, 1.4); }
  else if (t < 8.2) { const k = ease((t - 6.1) / 2.1); pos.set(mix(.1, .5, k), 2.6, mix(8.6, 7.9, k)); look.set(.95, 2.05, 1.55); }
  else if (t < 10.2) { const k = ease((t - 8.2) / 2); pos.set(mix(.2, -.2, k), 2.7, mix(8.8, 8.0, k)); look.set(-.8, 1.95, 1.3); }
  else { const k = ease((t - 10.2) / 3); pos.set(.2, mix(3.2, 3.9, k), mix(11.8, 13.6, k)); look.set(.1, 1.7, 1.0); }
  cam.position.copy(pos); cam.lookAt(look);
  renderer.render(scene, cam);
}
