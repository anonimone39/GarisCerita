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

// rumpun rumput: helai melengkung yang bergoyang
const angin = { value: 0 }, kuat = { value: 1 };
function rumpunGeo() { const pos = [], col = []; const bawah = new THREE.Color('#47802a'), atas = new THREE.Color('#b4e064');
  for (let h = 0; h < 7; h++) { const a = h * 2.4, r = .02 + (h % 3) * .035, tinggi = .2 + (h % 4) * .06, rebah = .08 + (h % 3) * .05, cx = Math.cos(a), cz = Math.sin(a), lebar = .024;
    const titik = (k) => [cx * (r + rebah * k * k), tinggi * (k - .15 * k * k), cz * (r + rebah * k * k)]; const sisi = (p, w, d) => [p[0] - cz * w * d, p[1], p[2] + cx * w * d];
    const seg = [0, .55, 1]; for (let j = 0; j < 2; j++) { const k0 = seg[j], k1 = seg[j + 1], p0 = titik(k0), p1 = titik(k1), w0 = lebar * (1 - k0 * .9), w1 = lebar * (1 - k1 * .9);
      for (const [p, k] of [[sisi(p0, w0, -1), k0], [sisi(p0, w0, 1), k0], [sisi(p1, w1, 1), k1], [sisi(p0, w0, -1), k0], [sisi(p1, w1, 1), k1], [sisi(p1, w1, -1), k1]]) { pos.push(...p); const c = bawah.clone().lerp(atas, k); col.push(c.r, c.g, c.b); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); const nr = g.attributes.normal; for (let i = 0; i < nr.count; i++) nr.setXYZ(i, 0, 1, 0); return g; }
function bergoyang(m) { m.onBeforeCompile = (sh) => { sh.uniforms.uAngin = angin; sh.uniforms.uKuat = kuat; sh.vertexShader = 'uniform float uAngin; uniform float uKuat;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvec3 ip = instanceMatrix[3].xyz; float gy = sin(uAngin*2.1 + ip.x*.9 + ip.z*.7) + .5*sin(uAngin*4.3 + ip.z*1.9); float t2 = position.y*position.y; transformed.x += gy*t2*.9*uKuat; transformed.z += gy*t2*.35*uKuat;'); }; return m; }
const bebas = (x, z) => !((x > -16.6 && x < -.8 && z > -6.8 && z < .6) || (x > 2.6 && x < 18.4 && z > -6.8 && z < .6) || (Math.abs(x + .3) < .75 && z > .9 && z < 11) || (Math.abs(x) < 4.5 && z > 12 && z < 17) || (Math.abs(x) < 3.6 && z > 28 && z < 33) || (z < -15.6 && z > -22.4));
const titikBebas = (x0, x1, z0, z1) => { for (let i = 0; i < 40; i++) { const x = x0 + rn() * (x1 - x0), z = z0 + rn() * (z1 - z0); if (bebas(x, z)) return [x, z]; } return [30, 30]; };
sebar(rumpunGeo(), bergoyang(new THREE.MeshToonMaterial({ vertexColors: true, side: THREE.DoubleSide, gradientMap: grad })), 900, (i, o) => { const [x, z] = i < 500 ? titikBebas(-7, 7, -7.3, 10) : titikBebas(-32, 36, -15, 15); o.position.set(x, 0, z); o.rotation.y = rn() * 6.3; const s = .45 + rn() * .4; o.scale.set(s, s * (.8 + rn() * .6), s); return ['#ffffff', '#e4f5c8', '#fff4c0', '#d2ecd0'][i % 4]; });
// bunga, kerikil, batu pijakan
const bungaGeo = new THREE.CircleGeometry(.055, 6); bungaGeo.rotateX(-Math.PI / 2);
const posBunga = Array.from({ length: 80 }, () => titikBebas(-8, 8, -7, 11));
sebar(new THREE.CylinderGeometry(.008, .008, .2, 4), mat('#4f8a2c'), 80, (i, o) => { o.position.set(posBunga[i][0], .1, posBunga[i][1]); });
sebar(bungaGeo, new THREE.MeshBasicMaterial({ color: '#ffffff', side: THREE.DoubleSide }), 80, (i, o) => { o.position.set(posBunga[i][0], .2 + (i % 3) * .012, posBunga[i][1]); o.rotation.x = .3; return ['#ffffff', '#ffe25a', '#ff9ec4', '#ffffff', '#ffb04a'][i % 5]; });
sebar(sph(.022, 8), mat('#d98a10'), 80, (i, o) => { o.position.set(posBunga[i][0], .212 + (i % 3) * .012, posBunga[i][1]); });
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

function rumah(x, z, s = 1) {
  const g = grp(scene, x, 0, z); g.scale.setScalar(s); mesh(box(4, 2.4, 3), '#f2e8d0', g, 0, 1.2, 0, .05);
  const r = mesh(new THREE.ConeGeometry(3.3, 1.7, 4), '#c8432f', g, 0, 3.2, 0, .07); r.rotation.y = Math.PI / 4; r.scale.z = .8;
  mesh(box(.8, 1.5, .1), '#6a4224', g, 0, .75, 1.52, .04); for (const wx of [-1.3, 1.3]) mesh(box(.8, .7, .1), '#8ec8e8', g, wx, 1.4, 1.52, .05);
}
rumah(-20, -11.5); rumah(22, -11);
for (let i = 0; i < 48; i++) { const x = i * 1.5 - 34 + rnd(), z = -66 - rnd() * 6; mesh(cyl(.25, .3, 2.5, 8), '#7a5230', scene, x, 1.25, z); mesh(sph(1.3 + rnd() * .8, 14), i % 2 ? '#3f8a3a' : '#57a040', scene, x, 3.3 + rnd(), z, .06); }
const clouds = []; for (let i = 0; i < 4; i++) { const g = grp(scene, -16 + i * 10, 11 + rnd() * 3, -30); for (let k = 0; k < 4; k++) { const c = mesh(sph(1 + rnd() * .6, 14), new THREE.MeshBasicMaterial({ color: '#ffffff' }), g, k * 1.3, rnd() * .4, 0); c.castShadow = false; } clouds.push(g); }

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
  const A = kind === 'anak', R = kind === 'raka' || A; let topiH = null; const g = grp(scene), pelvis = grp(g), torso = grp(pelvis), skin = mat('#fdfaf2');
  const shirtM = A ? mat('#f2b632') : R ? new THREE.MeshToonMaterial({ map: plaid.t, gradientMap: grad }) : mat('#efe4c4');
  const sleeveM = A ? mat('#f2b632') : R ? mat('#c93f36') : shirtM, legM = R ? mat('#1d1d22') : mat('#d9c9a2'), bootM = R ? mat('#f7f5ee') : mat('#cdb488');
  // badan
  mesh(lathe(smooth([[.001, -.06], [.27, -.04], [.335, .08], [.305, .34], [.335, .62], [.34, .74], [.25, .86], [.10, .9], [.001, .91]])), shirtM, torso, 0, 0, 0, LW);
  if (A) {} else if (R) {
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
    const topi = grp(head, 0, .05, -.03); topi.rotation.x = -.24; topi.visible = !A;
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
    const topi = grp(head, 0, .29, -.02); topiH = topi; topi.rotation.x = -.13;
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
    if (key !== faceKey) { faceKey = key; wajah(face.x, A ? 'raka' : kind, fc); face.t.needsUpdate = true; }
  };
  return { g, pose, arms, head };
}
const raka = tokoh('raka'), hendra = tokoh('hendra'), anak = tokoh('anak'); anak.g.scale.setScalar(.74);
for (const c of [raka, hendra, anak]) c.g.traverse((o) => { if (o.isMesh) o.receiveShadow = false; });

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


const SUASANA = { siang: ['#9fd6f5', '#bfe4f7', '#fff0d0', 2.0, 1.5], sore: ['#f6b26b', '#f8cf9a', '#ffb060', 2.2, 1.15], malam: ['#1f2c55', '#2a3760', '#9ab8ff', .9, .75] };
const hemi = scene.children.find((o) => o.isHemisphereLight);
function langit(a, b = a, k = 0) { const A = SUASANA[a], B = SUASANA[b]; const c = (i) => new THREE.Color(A[i]).lerp(new THREE.Color(B[i]), k); scene.background = c(0); scene.fog.color = c(1); sun.color = c(2); sun.intensity = mix(A[3], B[3], k); hemi.intensity = mix(A[4], B[4], k); }


const DEG = Math.PI / 180;
function sorotTokoh(c, jenis, k) {
  const p = c.g.position, ry = c.g.rotation.y;
  const J = { wajah: [[5.2, 14, 2.55], [4.2, -8, 2.6], 2.35], dekat: [[7.6, -28, 2.7], [6.4, 8, 2.6], 2.05], badan: [[9.8, 26, 3.2], [8.2, -10, 2.8], 1.75], rendah: [[7.0, -20, .9], [6.0, 16, 1.2], 2.0], tinggi: [[10.5, 30, 6.2], [8.6, -12, 4.6], 1.5] }[jenis];
  const e = ease(k), dist = mix(J[0][0], J[1][0], e), ang = ry * .55 + mix(J[0][1], J[1][1], e) * DEG, y = mix(J[0][2], J[1][2], e);
  cam.position.set(p.x + Math.sin(ang) * dist, y, p.z + Math.cos(ang) * dist); cam.lookAt(p.x, J[2], p.z);
}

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

function pembeli(baju) { const g = grp(scene); mesh(lathe(smooth([[.001, .55], [.3, .6], [.32, 1.0], [.25, 1.4], [.001, 1.46]])), baju, g, 0, 0, 0, .02); for (const d of [-1, 1]) { mesh(cyl(.07, .07, .6, 12), '#1d1d22', g, d * .13, .3, 0, .014); const a = mesh(cap3(.065, .55), baju, g, d * .36, 1.05, 0, .016); a.rotation.z = d * .35; }
  mesh(sph(.42, 40), '#fdfaf2', g, 0, 1.85, 0, .02); const f = canvasTex(1024, 1024, () => {}); wajah(f.x, 'raka', { laugh: false, open: .35, blink: 0, lx: 0, ly: 0, brow: .5, frown: false }); f.t.needsUpdate = true;
  const p = new THREE.Mesh(new THREE.SphereGeometry(.423, 48, 48, Math.PI / 2 - 1, 2, Math.PI / 2 - 1, 2), new THREE.MeshBasicMaterial({ map: f.t, transparent: true, depthWrite: false, toneMapped: false })); p.position.y = 1.85; g.add(p);
  mesh(new THREE.ConeGeometry(.72, .34, 40), '#e2c277', g, 0, 2.35, 0, .02); return g; }

// ---------- kebun tebu ----------
const texTebu = tekstur(128, 512, (x, w, h) => { const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#8a9a34'); g.addColorStop(.45, '#c9cf5a'); g.addColorStop(1, '#7d8a2e'); x.fillStyle = g; x.fillRect(0, 0, w, h);
  for (let y = 20; y < h; y += 64) { x.fillStyle = '#4d5a1c'; x.fillRect(0, y, w, 9); x.fillStyle = '#e8e2a0'; x.fillRect(0, y + 9, w, 5); x.fillStyle = 'rgba(120,70,110,.35)'; x.fillRect(0, y - 14, w, 14); } });
const batangMat = new THREE.MeshToonMaterial({ map: texTebu, gradientMap: grad });
function bilahGeo(panjang, lebar, lengkung) { const pos = [], col = []; const N = 9, a = new THREE.Color('#3f8a2a'), b = new THREE.Color('#a9d84a');
  const titik = (k) => [panjang * k, panjang * (.55 * k - lengkung * k * k), 0], w = (k) => lebar * Math.sin(Math.PI * Math.min(.96, k * .85 + .08));
  for (let i = 0; i < N; i++) { const k0 = i / N, k1 = (i + 1) / N, p0 = titik(k0), p1 = titik(k1), w0 = w(k0), w1 = i === N - 1 ? 0 : w(k1);
    for (const [p, dz, k] of [[p0, -w0, k0], [p0, w0, k0], [p1, w1, k1], [p0, -w0, k0], [p1, w1, k1], [p1, -w1, k1]]) { pos.push(p[0], p[1], dz); const c = a.clone().lerp(b, k); col.push(c.r, c.g, c.b); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); const n = g.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, 0, 1, 0); return g; }
const daunMat = new THREE.MeshToonMaterial({ vertexColors: true, side: THREE.DoubleSide, gradientMap: grad });
const keringMat = new THREE.MeshToonMaterial({ color: '#c9a35a', side: THREE.DoubleSide, gradientMap: grad });
const banyak = (geo, m, n) => { const o = new THREE.InstancedMesh(geo, m, n); o.frustumCulled = false; o.castShadow = true; o.receiveShadow = true; scene.add(o); return o; };
const BATANG = [];
for (const raka_ of [true, false]) for (let r = 0; r < 4; r++) {
  const bx = raka_ ? -1.6 - r * 1.75 : 3.4 + r * 1.75;
  mesh(new THREE.BoxGeometry(1.25, .22, 6), tanahMat, scene, bx, .05, -2.5, .03);
  mesh(box(.3, .05, 6), airMat, scene, bx + .85, .03, -2.5);
  for (let i = 0; i < 11; i++) for (let j = 0; j < 2; j++) BATANG.push({ raka: raka_, x: bx + (j - .5) * .42 + (rn() - .5) * .2, z: -5.2 + i * .5 + (rn() - .5) * .25, h: (raka_ ? 2.3 : 3.7) + rn() * .5, miring: (rn() - .5) * .09, putar: rn() * 6.3 });
}
const N = BATANG.length, gBatang = new THREE.CylinderGeometry(.075, .09, 1, 9);
const sBatang = banyak(gBatang, batangMat, N), sGaris = banyak(gBatang, ink(.022), N); sGaris.castShadow = false;
const sDaun = banyak(bilahGeo(1.35, .085, .75), daunMat, N * 9), sKering = banyak(bilahGeo(.8, .06, 1.5), keringMat, N * 4);
const o3 = new THREE.Object3D();
const pasang = (m, i, x, y, z, rx, ry, rz, sx = 1, sy = sx, sz = sx) => { o3.position.set(x, y, z); o3.rotation.set(rx, ry, rz); o3.scale.set(sx, sy, sz); o3.updateMatrix(); m.setMatrixAt(i, o3.matrix); };
BATANG.forEach((b, n) => {
  pasang(sBatang, n, b.x, b.h / 2, b.z, 0, b.putar, b.miring, 1, b.h, 1); pasang(sGaris, n, b.x, b.h / 2, b.z, 0, b.putar, b.miring, 1, b.h, 1);
  const px = b.x - Math.sin(b.miring) * b.h / 2;
  for (let i = 0; i < 9; i++) pasang(sDaun, n * 9 + i, px, b.h - .05 - (i % 4) * .14, b.z, 0, b.putar + i * 2.4, (i < 3 ? .65 : i < 6 ? .25 : -.15), .72 + (i % 3) * .14);
});
// daun kering: kebun Raka dibersihkan saat klentek, kebun Pak Hendra dibiarkan
let bersihLama = '';
function daunKering(bersih, batas = 99) { const kunci = bersih + ':' + batas.toFixed(2); if (kunci === bersihLama) return; bersihLama = kunci;
  BATANG.forEach((b, n) => { const lepas = b.raka && (bersih || (b.z > -1.6 && b.x > -3.5 && b.z + b.x * 3 > batas)); for (let i = 0; i < 4; i++) pasang(sKering, n * 4 + i, b.x, b.h * (.22 + i * .13), b.z, 0, b.putar + i * 1.9, -.5 - (i % 2) * .35, lepas ? 0 : .9); }); sKering.instanceMatrix.needsUpdate = true; }

// ---------- rumah masing-masing, kebun ada di halaman belakangnya ----------
function rumahKebun(x, cat, atap) {
  const g = grp(scene, x, 0, -8.7);
  mesh(box(6.4, 3.3, 2.8), cat, g, 0, 1.65, 0, .05);
  const r = mesh(new THREE.ConeGeometry(4.9, 2.3, 4), atap, g, 0, 4.45, 0, .07); r.rotation.y = Math.PI / 4; r.scale.z = .55;
  const jendela = (wx, wz) => { mesh(box(1.15, .95, .08), '#8ec8e8', g, wx, 1.9, wz, .04); mesh(box(.07, .95, .03), '#6a4224', g, wx, 1.9, wz + Math.sign(wz) * .06); mesh(box(1.15, .07, .03), '#6a4224', g, wx, 1.9, wz + Math.sign(wz) * .06); };
  for (const sisi of [1, -1]) { mesh(box(1.0, 1.95, .1), '#6a4224', g, -.3 * sisi, .98, 1.43 * sisi, .04); mesh(sph(.06, 10), '#ffd23a', g, -.02 * sisi, 1.0, 1.52 * sisi); for (const wx of [-2.1, 2.0]) jendela(wx, 1.43 * sisi); }
  // teras belakang, tong air, dan jemuran
  mesh(box(2.4, .16, .8), '#b88a55', g, -.3, .08, 1.85, .025); const atapTeras = mesh(box(2.2, .09, .95), atap, g, -.3, 2.3, 1.85, .025); atapTeras.rotation.x = .25;
  mesh(cyl(.42, .42, .95, 18), '#3a7ac0', g, 3.6, .48, 1.2, .025);
  for (const dx of [-2.9, -1.3]) mesh(cyl(.04, .04, 1.7, 8), '#8a8f98', g, dx, .85, 2.05, .012); mesh(box(1.6, .025, .025), '#3a3a40', g, -2.1, 1.65, 2.05);
  for (let i = 0; i < 3; i++) mesh(box(.34, .55, .04), ['#e0453b', '#f4f4f0', '#ffd23a'][i], g, -2.6 + i * .5, 1.36, 2.05, .012);
  // jalan setapak dan pagar depan
  for (let i = 0; i < 5; i++) mesh(cyl(.45, .5, .07, 9), '#cfcdc3', g, -.3, .035, -2.3 - i * 1.0, .03);
  for (let px = -3.8; px <= 3.8; px += .55) { if (Math.abs(px + .3) < .7) continue; mesh(box(.1, .8, .07), '#f4f4f0', g, px, .4, -7.2, .018); }
}
// jalan desa di depan rumah
{ const aspalT = tekstur(512, 512, (x, w, h) => { x.fillStyle = '#5b5e66'; x.fillRect(0, 0, w, h); bercak(x, w, h, ['rgba(40,42,48,.5)', 'rgba(140,144,152,.4)'], 700, 1, 4); }, 26, 1);
  mesh(box(90, .08, 4.6), new THREE.MeshToonMaterial({ map: aspalT, gradientMap: grad }), scene, 0, .03, -19);
  for (let x = -43; x <= 43; x += 2.6) mesh(box(1.3, .02, .16), '#f4f4ee', scene, x, .08, -19);
  for (const z of [-16.45, -21.55]) mesh(box(90, .14, .55), '#c9c6bb', scene, 0, .07, z, .025);
  for (const x of [-13, 13.5]) { mesh(cyl(.11, .15, 5.6, 10), '#8a8f98', scene, x, 2.8, -22.4, .025); mesh(box(.1, .1, 1.2), '#8a8f98', scene, x, 5.5, -21.9, .015); mesh(sph(.2, 14), '#ffe9a0', scene, x, 5.38, -21.35, .018); }
}
rumahKebun(-4.4, '#e9e2c8', '#2f7a5a'); rumahKebun(6.0, '#f0ddb8', '#b0402c');
// pagar samping halaman belakang
for (const x of [-8.4, 10.4]) { for (let z = -7.4; z <= 1.2; z += .72) mesh(cyl(.07, .085, 1.0, 8), '#8a5a2c', scene, x, .5, z, .018); for (const y of [.4, .78]) mesh(box(.07, .1, 8.6), '#d9a55a', scene, x, y, -3.1, .016); }

// ---------- properti ----------
const tulisan = (teks, warna, w, h, px = 90) => { const t = canvasTex(1024, Math.round(1024 * h / w), (c, cw, ch) => { c.fillStyle = warna; c.fillRect(0, 0, cw, ch); c.strokeStyle = '#17171b'; c.lineWidth = 20; c.strokeRect(0, 0, cw, ch); c.fillStyle = '#fff'; c.font = 'bold ' + px + 'px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(teks, cw / 2, ch / 2); }).t; return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t })); };
function karungPupuk(teks, warna, x, z) { const g = grp(scene, x, 0, z); mesh(lathe([[.001, 0], [.33, .02], [.39, .3], [.31, .66], [.22, .72]]), warna, g, 0, 0, 0, .018); const l = tulisan(teks, '#3a3a40', .55, .2, 110); l.position.set(0, .36, .41); g.add(l); return g; }
const urea = karungPupuk('UREA', '#e8e8ec', 4.3, 1.5), urea2 = karungPupuk('UREA', '#e8e8ec', 4.95, 1.1), kalium = karungPupuk('KALIUM', '#e07a5a', -2.3, 1.1), npk = karungPupuk('UREA', '#e8e8ec', -2.95, .8);
const butir = Array.from({ length: 30 }, () => mesh(sph(.03, 8), '#f6f2e0', scene));
const gembor = grp(scene); mesh(lathe(smooth([[.001, -.17], [.19, -.16], [.21, 0], [.19, .16], [.17, .175], [.001, .175]])), '#2f8fd0', gembor, 0, 0, 0, .016); { const c = new THREE.QuadraticBezierCurve3(V(.17, -.08, 0), V(.34, 0, 0), V(.46, .16, 0)); mesh(new THREE.TubeGeometry(c, 20, .035, 12), '#2f8fd0', gembor, 0, 0, 0, .012); }
const guyur = Array.from({ length: 70 }, () => { const m = mesh(sph(.035, 8), new THREE.MeshBasicMaterial({ color: '#8fd8ff' }), scene); m.castShadow = false; return m; });
const pintuAir = grp(scene, -.75, 0, .2); for (const d of [-1, 1]) mesh(box(.09, .75, .09), '#7a4c22', pintuAir, d * .27, .37, 0, .014); const papanAir = mesh(box(.48, .34, .06), '#b5813f', pintuAir, 0, .45, 0, .016);
const jatuhDaun = Array.from({ length: 14 }, () => mesh(bilahGeo(.6, .05, 1.2), keringMat, scene));
const alat = grp(scene); alat.scale.setScalar(.8); { const t = mesh(cyl(.06, .08, .46, 14), '#2a2d36', alat, 0, 0, 0, .012); t.rotation.z = Math.PI / 2; mesh(cyl(.085, .085, .09, 14), '#15161c', alat, -.25, 0, 0, .01).rotation.z = Math.PI / 2; mesh(box(.16, .05, .13), '#9ad8ff', alat, .27, .02, 0, .008); }
function gelas(induk, warna) { const g = grp(induk); const air = mesh(cyl(.085, .068, .2, 18), warna, g, 0, 0, 0, .01); const kaca = new THREE.Mesh(cyl(.1, .075, .28, 18), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .28, depthWrite: false })); kaca.position.y = .03; g.add(kaca); mesh(cyl(.012, .012, .3, 6), '#e0453b', g, .03, .13, 0); return g; }
const gelasAnak = [gelas(scene, '#dfe8c8'), gelas(scene, '#c99a1e')];
const potongTebu = grp(scene); for (let i = 0; i < 14; i++) { const s = mesh(cyl(.075, .085, 2.2, 10), batangMat, potongTebu, (i % 5) * .02, .1 + Math.floor(i / 5) * .16, (i % 5) * .17, .016); s.rotation.z = Math.PI / 2 + (i % 3 - 1) * .03; }
// panggung lomba di halaman
const PZ = 30, lomba = grp(scene, 0, 0, PZ);
for (const x of [-3.3, 3.3]) mesh(cyl(.09, .11, 4.6, 10), '#7a5230', lomba, x, 2.3, -1.6, .025);
{ const s = tulisan('LOMBA TEBU TERMANIS', '#2f8f4a', 6.4, .9, 74); s.position.set(0, 4.25, -1.55); lomba.add(s); }
for (let i = 0; i < 17; i++) { const b = mesh(new THREE.ConeGeometry(.17, .36, 3), ['#e0453b', '#ffd23a', '#3a9ad9'][i % 3], lomba, -3.2 + i * .4, 3.55 - Math.sin(i / 16 * Math.PI) * .18, -1.55); b.rotation.x = Math.PI; }
for (const [x, nama, warna] of [[-1.7, 'RAKA', '#2f7a3a'], [1.7, 'PAK HENDRA', '#9a5a1e']]) { mesh(rbox(1.7, .09, .8, .03), '#c8964e', lomba, x, 1.0, 0, .018); for (const dx of [-.7, .7]) mesh(box(.1, 1, .1), '#8a5a2c', lomba, x + dx, .5, 0, .012); const l = tulisan(nama, warna, 1.3, .34, 140); l.position.set(x, .72, .42); lomba.add(l);
  const m = grp(lomba, x + .45, 1.05, 0); mesh(rbox(.5, .42, .36, .04), '#c8382e', m, 0, .22, 0, .016); for (const y of [.18, .34]) { const r = mesh(cyl(.07, .07, .42, 14), '#b9bec8', m, 0, y, .2, .01); r.rotation.z = Math.PI / 2; } const bt = mesh(cyl(.04, .045, .8, 10), batangMat, m, -.33, .27, .2, .01); bt.rotation.z = Math.PI / 2; }
const gelasMeja = [gelas(lomba, '#c99a1e'), gelas(lomba, '#dfe8c8')]; gelasMeja[0].position.set(-1.9, 1.2, .1); gelasMeja[1].position.set(1.5, 1.2, .1);
const piala = grp(lomba, 0, 0, -.4); mesh(rbox(.6, 1.1, .6, .05), '#e9e2c8', piala, 0, .55, 0, .018); mesh(lathe(smooth([[.001, 0], [.18, .02], [.06, .1], [.06, .24], [.24, .42], [.27, .66], [.001, .62]])), '#ffc62a', piala, 0, 1.12, 0, .016);
const warga = [pembeli('#3a7a9a'), pembeli('#9a5a8a'), pembeli('#5a8a4a')]; warga.forEach((g, i) => { g.position.set([-3.6, 3.5, -2.9][i], 0, PZ + [.2, -.3, -1.1][i]); g.rotation.y = [.5, -.5, .35][i]; });

// ---------- kamera ----------
const RENCANA = {
  22: ['terbang'], 1: ['jangkung', 'wajah:h'], 2: ['jangkung', 'badan:h'], 3: ['dua', 'wajah:h', 'dekat:r'], 4: ['badan:h', 'udaraH', 'dekat:h'], 5: ['badan:r', 'pintu'], 6: ['wajah:h'], 7: ['wajah:r', 'dua'],
  8: ['potong1', 'potong2'], 9: ['badan:r', 'pupuk'], 10: ['badan:r', 'udaraR', 'dekat:r'], 11: ['wajah:r', 'dekat:r'], 12: ['panggung', 'dekat:a'], 13: ['wajah:a'], 14: ['wajah:h', 'dekat:h'], 15: ['dekat:a', 'panggung'], 16: ['wajah:h'], 17: ['wajah:r'], 18: ['dua', 'wajah:h'], 19: ['tumpukan', 'dekat:r'], 20: ['badan:h', 'wajah:h'], 21: ['dua', 'udaraSemua'],
};
function sorot(t, n, a, d) {
  const daftar = RENCANA[n], L = daftar.length; let tepi = daftar.map((_, i) => a + d * i / L);
  if (n === 1) tepi = [a, kata(1, 'tapi')];
  if (n === 7) tepi = [a, a + d * .6];
  if (n === 8) tepi = [a, kata(8, 'dikurangi')];
  if (n === 12) tepi = [a, kata(12, 'seorang')];
  if (n === 18) tepi = [a, a + d * .45];
  let i = 0; while (i + 1 < L && t >= tepi[i + 1]) i++;
  const mulai = tepi[i], akhir = i + 1 < L ? tepi[i + 1] : a + d, k = clamp((t - mulai) / Math.max(.1, akhir - mulai)), [jenis, who] = daftar[i].split(':');
  if (who) { const c = { r: raka, h: hendra, a: anak }[who]; sorotTokoh(c, jenis, k); if (who === 'a') { const p = c.g.position; cam.position.set(p.x + (cam.position.x - p.x) * .76, cam.position.y * .72, p.z + (cam.position.z - p.z) * .76); cam.lookAt(p.x, 1.75, p.z); } }
  else if (jenis === 'dua') shot([[3.6, 3.6, 12.4], [.1, 1.8, 1.3]], [[-1.2, 2.9, 10.2], [.1, 1.95, 1.4]], k);
  else if (jenis === 'jangkung') shot([[1.6, 1.1, 8.8], [3.6, 2.2, .2]], [[2.2, 1.6, 10.2], [3.8, 3.0, -.4]], k);
  else if (jenis === 'udaraH') shot([[-1, 7, 14], [3.6, 1.3, .2]], [[8, 9, 14], [5.5, 1.1, -1.5]], k);
  else if (jenis === 'udaraR') shot([[3, 8, 12], [-4, 1, -2]], [[-11, 10, 13], [-7, .8, -3]], k);
  else if (jenis === 'udaraSemua') shot([[10, 12, 19], [0, 1, -2]], [[18, 22, 30], [1, 0, -4]], k);
  // dari depan rumah, naik melewati atap, lalu turun ke kebun di belakangnya
  else if (jenis === 'terbang') { const q = ease((k - .2) / .72), a0 = V(3, 10, -50), a1 = V(4, 34, -20), a2 = V(3, 13, 19);
    cam.position.copy(a0.clone().multiplyScalar((1 - q) * (1 - q)).add(a1.clone().multiplyScalar(2 * q * (1 - q))).add(a2.clone().multiplyScalar(q * q))); cam.lookAt(V(.8, 1.6, -9).lerp(V(.8, .6, -3), q)); }
  else if (jenis === 'pintu') shot([[2.4, 3.2, 9.6], [-1.1, 1.35, .4]], [[1.2, 2.8, 8.2], [-1.15, 1.4, .5]], k);
  else if (jenis === 'pupuk') shot([[1.4, 3.0, 8.4], [-2.0, 1.1, .9]], [[.4, 2.6, 7.0], [-2.1, 1.2, 1.0]], k);
  else if (jenis === 'tumpukan') shot([[2.0, 4.2, 15], [0, 1.4, 1.8]], [[.6, 3.4, 12.6], [0, 1.4, 2]], k);
  else if (jenis === 'panggung') shot([[1.4, 3.8, PZ + 13.5], [0, 2.1, PZ]], [[-.6, 3.0, PZ + 11], [0, 1.9, PZ]], k);
  else if (jenis === 'potong1') shot([[1.2, 3.0, 31], [0, 1.1, 14]], [[.3, 2.6, 28.5], [0, 1.1, 14]], k);
  else if (jenis === 'potong2') shot([[-.8, 2.6, 27.5], [0, 1.1, 14]], [[.4, 2.9, 29], [0, 1.15, 14]], k);
}
// potongan batang: air terus vs air dikurangi
const banding = grp(scene, 0, 0, 14);
function batangBesar(x, teks, warna) { const g = grp(banding, x, 0, 0); mesh(box(2.0, .9, .5), '#7a4c27', g, 0, .45, 0, .025);
  const kaca = new THREE.Mesh(cyl(.45, .45, 2.6, 28), new THREE.MeshBasicMaterial({ color: '#e8f0c0', transparent: true, opacity: .45, depthWrite: false })); kaca.position.y = 2.2; kaca.add(new THREE.Mesh(kaca.geometry, ink(.04))); g.add(kaca);
  for (const y of [1.55, 2.2, 2.85]) { const c = mesh(new THREE.TorusGeometry(.46, .035, 8, 40), '#5a6a22', g, 0, y, 0); c.rotation.x = Math.PI / 2; }
  for (let i = 0; i < 7; i++) { const d = mesh(bilahGeo(1.2, .09, .7), daunMat, g, 0, 3.5, 0); d.rotation.set(0, i * .9, .4); }
  const isi = mesh(cyl(.38, .38, 1, 24), '#f0b81e', g, 0, 1, .01); const l = tulisan(teks, warna, 1.85, .46, 100); l.position.set(0, .45, .28); g.add(l);
  const titik = Array.from({ length: 12 }, () => mesh(sph(.06, 10), '#6fc8f5', g)); return { isi, titik }; }
const kiri = batangBesar(-1.15, 'AIR TERUS', '#2a6fb0'), kanan = batangBesar(1.15, 'DIKURANGI', '#b06a1a');

export function frame(t) {
  const n = idPada(t), a = S[n], d = sesudah[n] - a, k = clamp((t - a) / d), u = t - a;
  clouds.forEach((c, i) => (c.position.x = -16 + i * 10 + (t * .15) % 20));
  for (const o of [urea, urea2, kalium, npk, gembor, pintuAir, alat, potongTebu, banding, lomba, ...warga, ...gelasAnak, ...butir, ...guyur, ...jatuhDaun]) o.visible = false;
  raka.g.visible = hendra.g.visible = anak.g.visible = false;
  langit(n >= 18 && n <= 19 ? 'sore' : 'siang'); daunKering(n >= 11);
  const R = dasar(t, .4), H = dasar(t, 1.9), A = dasar(t, 3.1);
  const siramH = (x, z) => { gembor.visible = true; hendra.g.updateMatrixWorld(true); const p = hendra.g.localToWorld(H.hands[1].clone()); gembor.position.copy(p).add(V(.12, -.12, 0)); gembor.rotation.set(0, 0, -.45);
    guyur.forEach((o, i) => { const q = (t * 1.3 + i * .143) % 1; o.visible = true; o.position.set(gembor.position.x + .48 + q * (.5 + (i % 5) * .07), gembor.position.y + .05 - q * q * 1.3, gembor.position.z + ((i % 7) - 3) * .05); }); };
  if (n === 22) { taruh(raka, -2.6, 1.3, .2); taruh(hendra, 4.2, 1.3, -.2); R.hands[1] = V(.85, 2.15 + Math.sin(t * 8) * .1, .35); H.hands[0] = V(-.85, 2.15 + Math.cos(t * 8) * .1, .35); R.face.open = .2; H.face.open = .2; }
  else if (n === 1) { const b = kata(1, 'tapi'); taruh(hendra, 3.2, 1.4, -.15);
    if (t < b) { H.hands = [V(-.5, 1.2, .2), V(.8, 2.4 + Math.sin(t * 7) * .06, .3)]; H.face.open = .4; H.face.brow = .7; }
    else { H.face.brow = 1; H.face.open = .5; H.face.keringat = true; H.hands[1] = V(.3, 1.7, .6); gelasAnak[0].visible = true; } }
  else if (n === 2) { taruh(hendra, 3.1, 1.4, -.1); H.hands = [V(-.55, 1.2, .2), V(.8, 2.35 + Math.sin(t * 7) * .07, .35)]; H.face.open = .25; H.face.brow = .5; H.hy = Math.sin(t) * .15; }
  else if (n === 3) { taruh(raka, -.95, 1.35, .55); taruh(hendra, 2.95, 1.5, -.55); R.hy = .35; R.face.brow = -.1; const lg = ease((t - kata(3, 'juaranya')) / .4); tertawa(H, t, lg); H.hands = [V(-1.0, 2.0, .45), V(.5, 1.25, .3)]; }
  else if (n === 4) { taruh(hendra, 3.0, 1.2, .1); urea.visible = urea2.visible = true; H.hands = [V(-.45, 1.15, .25), V(.55, 1.7, .45)]; H.face.open = .25; H.tilt = .1; siramH(); }
  else if (n === 5) { taruh(raka, -1.45, .65, .75); pintuAir.visible = true; const q = ease((t - kata(5, 'mengurangi')) / .9); papanAir.position.y = mix(.72, .22, q); R.tilt = .34; R.hx = .12; R.hands = [V(-.4, 1.0, .45), V(.3, mix(1.35, .9, q), .7)]; R.face.brow = .4; }
  else if (n === 6) { taruh(hendra, 2.9, 1.5, -.5); H.face.sedih = true; H.face.brow = 1; H.hands = [V(-.8, 1.6, .5), V(.8, 1.6, .5)]; H.hz = .06; }
  else if (n === 7) { taruh(raka, -.95, 1.35, .5); taruh(hendra, 2.9, 1.5, -.55); R.hands = [V(-.5, 1.2, .2), V(.7, 1.8, .5)]; R.face.brow = .5; H.hy = -.3; H.face.frown = true; }
  else if (n === 8) { banding.visible = true; const q = ease((t - kata(8, 'dikurangi') + .4) / 2.4);
    for (const [s, isi, airN] of [[kiri, mix(.45, .55, ease(u / 2)), 12], [kanan, mix(.45, 2.45, q), Math.round(mix(12, 3, q))]]) { s.isi.scale.y = isi; s.isi.position.y = .9 + isi / 2; s.isi.material.color.set(s === kiri ? '#e6e0a0' : '#f0a81e'); s.titik.forEach((o, i) => { o.visible = i < airN; o.position.set(((i % 4) - 1.5) * .42, 1.9 - ((t * .9 + i * .23) % 1) * 1.1, .55); }); } }
  else if (n === 9) { taruh(raka, -1.6, 1.3, -.55); kalium.visible = npk.visible = true; R.hands = [V(-.55, 1.45 + Math.sin(t * 6) * .18, .45), V(.45, 1.35, .35)]; R.tilt = .1; R.hx = .12;
    butir.forEach((o, i) => { const q = (t * 1.2 + i * .137) % 1; o.visible = true; raka.g.updateMatrixWorld(true); const p = raka.g.localToWorld(R.hands[0].clone()); o.position.set(p.x - q * .5 + ((i % 5) - 2) * .06, p.y - q * q * 1.2, p.z + ((i % 3) - 1) * .08); }); }
  else if (n === 10) { taruh(raka, -2.55, .2, -.75); const mulai = kata(10, 'klentek'); const tarik = Math.abs(Math.sin(u * 4.2)); R.hands = [V(-.5 - tarik * .2, 2.0 - tarik * .7, .45), V(.4, 1.5, .55)]; R.hx = -.1; R.face.brow = .4; daunKering(false, mix(-7.5, -11, clamp((t - mulai) / Math.max(1, a + d - mulai))));
    jatuhDaun.forEach((o, i) => { const q = (u * .75 + i * .19) % 1; o.visible = t > mulai; o.position.set(-2.6 - (i % 4) * .28, 1.9 - q * 1.85, .2 - (i % 5) * .25); o.rotation.set(q * 3 + i, i, -1 + q * 2); }); }
  else if (n === 11) { taruh(raka, -.9, 1.35, .15); alat.visible = true; const q = ease((u - .5) / .8); R.hands = [V(-.5, 1.2, .2), V(.22, mix(1.3, 2.52, q), mix(.45, .66, q))]; R.hands[0] = V(-.5, 1.2, .2).lerp(V(-.08, 2.2, .62), q); R.face.sipit = q > .8; }
  else if (n >= 12 && n <= 17) { lomba.visible = true; warga.forEach((g, i) => { g.visible = true; g.position.y = n === 15 ? Math.abs(Math.sin(t * 7 + i)) * .14 : 0; });
    taruh(raka, -2.0, PZ - .85, .25); taruh(hendra, 1.9, PZ - .85, -.25); const manis = n >= 15;
    const ax = n === 15 ? mix(.55, -.75, ease(u / 1.1)) : n > 15 ? -.75 : .7; taruh(anak, ax, PZ + 1.15, n >= 15 ? -.3 : .2);
    if (n === 15 && u < 1.1) jalanKaki(A, u * 12, 1);
    const minum = (n === 12 && t > kata(12, 'mencicipi') - .3) || (n === 15 && u > 1.2 && u < 3.0);
    A.hands = [V(-.47, .99, .05), minum ? V(.14, 2.13, .62) : V(.3, 1.45, .55)]; if (minum) A.hx = -.12;
    if (n === 13) { A.face.frown = true; A.face.brow = .9; A.hz = .14; A.face.sipit = true; }
    if (n === 15 && u > 3.0) { A.face.laugh = true; A.face.open = .8; A.bob += Math.abs(Math.sin(t * 9)) * .16; A.hands = [V(-.8, 2.3, .3), V(.5, 1.7, .55)]; }
    if (n === 12) { H.hands[1] = V(.7, 1.9, .5); H.face.open = .3; H.face.brow = .6; R.face.open = .1; }
    if (n === 13) { H.face.brow = .9; H.hy = -.3; }
    if (n === 14) { H.face.sedih = true; H.face.keringat = true; H.hx = .12; H.face.open = .15; H.hands = [V(-.47, .99, .05), V(.18, 2.0, .55)]; R.hy = .3; }
    if (n === 15) { H.face.sedih = true; R.face.laugh = u > 3.2; R.face.open = .5; }
    if (n === 16) { H.face.sedih = true; H.hx = .14; H.tilt = .08; H.face.keringat = true; }
    if (n === 17) { R.hy = .4; R.face.brow = .4; R.hands[1] = V(.6, 1.75, .5); H.face.sedih = true; } }
  else if (n === 18) { taruh(raka, -.95, 1.35, .6); taruh(hendra, 2.7, 1.5, -.6); H.face.brow = .8; H.hands[0] = V(-.75, 1.7, .5); R.hy = .2; }
  else if (n === 19) { potongTebu.visible = true; potongTebu.position.set(0, 0, 2.2); taruh(raka, -1.9, 1.5, .6); taruh(hendra, 2.1, 1.5, -.6); R.hands = [V(-.5, 1.2, .2), V(.65, 1.7, .55)]; R.face.brow = .6; H.face.sedih = true; H.face.brow = .7; }
  else if (n === 20) { taruh(hendra, 3.0, 1.35, -.2); alat.visible = true; const q = ease((u - .4) / .8); H.hands = [V(-.5, 1.2, .2).lerp(V(-.08, 2.2, .62), q), V(.5, 1.2, .2).lerp(V(.22, 2.52, .66), q)]; H.face.sipit = q > .8 && u < d * .7; H.face.laugh = u > d * .7; if (u > d * .7) H.face.open = .6; }
  else { taruh(raka, -.95, 1.4, .15); taruh(hendra, 2.6, 1.45, -.25); R.hands = [V(-.5, 1.2, .15), V(.82, 2.1 + Math.sin(t * 8) * .09, .35)]; H.hands = [V(-.82, 2.1 + Math.cos(t * 8) * .09, .35), V(.5, 1.2, .2)]; R.face.open = .35; H.face.open = .35; H.face.brow = .5; }
  // gerak wajar, mulut mengikuti suara, ayunan halus
  if (![4, 11, 12, 13, 15, 20].includes(n)) for (const p of [R, H]) p.hands = p.hands.map(rapikan);
  const siapa = bicaraSiapa(t);
  for (const [who, p] of [['r', R], ['h', H], ['a', A]]) if (siapa === who) { p.face.open = clamp(.12 + env(t) * .85); p.face.laugh = false; if (who !== 'a' && p.hands[1].y < 1.2) p.hands[1] = V(.4, 1.3, .42); p.hands[1].y += Math.sin(t * 3.4) * .035; p.hy += Math.sin(t * 1.9) * .025; }
  const reset = String(n) !== pegasKunci || t < pegasT || t - pegasT > .1, dt = Math.min(1 / 30, Math.max(0, t - pegasT)); pegasKunci = String(n); pegasT = t;
  for (const [nm, p] of [['r', R], ['h', H], ['a', A]]) { p.hands = p.hands.map((h, i) => halus(nm + 'h' + i, h, dt, reset)); p.hx = halus(nm + 'x', p.hx, dt, reset); p.hy = halus(nm + 'y', p.hy, dt, reset); }
  if (raka.g.visible) raka.pose(R); if (hendra.g.visible) hendra.pose(H); if (anak.g.visible) anak.pose(A);
  // benda yang dipegang
  if (n === 4) siramH();
  if (n === 1 && t >= kata(1, 'tapi')) { hendra.g.updateMatrixWorld(true); gelasAnak[0].position.copy(hendra.g.localToWorld(H.hands[1].clone().add(V(0, .12, .1)))); }
  if (n === 11 || n === 20) { const c = n === 11 ? raka : hendra, P = n === 11 ? R : H; c.g.updateMatrixWorld(true); alat.position.copy(c.g.localToWorld(P.hands[1].clone().add(V(-.14, .02, .14)))); alat.rotation.set(0, c.g.rotation.y, .08); }
  if (anak.g.visible) { const g = gelasAnak[n >= 15 ? 1 : 0]; g.visible = n !== 16 && n !== 17; anak.g.updateMatrixWorld(true); g.position.copy(anak.g.localToWorld(A.hands[1].clone().add(V(0, .06, .1)))); }
  hidup(t, false);
  scene.fog.near = 30; scene.fog.far = 75;
  sorot(t, n, a, d);
  if (cam.position.y > 7.5 || n === 22) { scene.fog.near = 60; scene.fog.far = 170; }
  renderer.render(scene, cam);
}
window.CERITA = { S, W: kata, DUR, idPada };
