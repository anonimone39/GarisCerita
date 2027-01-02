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
const bebas = (x, z) => !((Math.abs(x) < 7.8 && z > -11.2 && z < 1) || (Math.abs(x) < 3 && z >= 1 && z < 4) || (x > -15.5 && x < -9.5 && z > -3 && z < 3) || (x > 7 && x < 16 && z > -7 && z < 5));
const titikBebas = (x0, x1, z0, z1) => { for (let i = 0; i < 40; i++) { const x = x0 + rn() * (x1 - x0), z = z0 + rn() * (z1 - z0); if (bebas(x, z)) return [x, z]; } return [30, 30]; };
sebar(rumpunGeo(), bergoyang(new THREE.MeshToonMaterial({ vertexColors: true, side: THREE.DoubleSide, gradientMap: grad })), 1400, (i, o) => { const [x, z] = i < 900 ? titikBebas(-7, 7, -7.3, 10) : titikBebas(-32, 36, -15, 15); o.position.set(x, 0, z); o.rotation.y = rn() * 6.3; const s = .45 + rn() * .45; o.scale.set(s, s * (.8 + rn() * .6), s); return ['#ffffff', '#e4f5c8', '#fff4c0', '#d2ecd0'][i % 4]; });
// bunga, kerikil, batu pijakan
const bungaGeo = new THREE.CircleGeometry(.055, 6); bungaGeo.rotateX(-Math.PI / 2);
const posBunga = Array.from({ length: 220 }, () => titikBebas(-8, 8, -7, 11));
sebar(new THREE.CylinderGeometry(.008, .008, .2, 4), mat('#4f8a2c'), 220, (i, o) => { o.position.set(posBunga[i][0], .1, posBunga[i][1]); });
sebar(bungaGeo, new THREE.MeshBasicMaterial({ color: '#ffffff', side: THREE.DoubleSide }), 220, (i, o) => { o.position.set(posBunga[i][0], .2 + (i % 3) * .012, posBunga[i][1]); o.rotation.x = .3; return ['#ffffff', '#ffe25a', '#ff9ec4', '#ffffff', '#ffb04a'][i % 5]; });
sebar(sph(.022, 8), mat('#d98a10'), 220, (i, o) => { o.position.set(posBunga[i][0], .212 + (i % 3) * .012, posBunga[i][1]); });
sebar(new THREE.IcosahedronGeometry(1, 0), mat('#ffffff'), 260, (i, o) => { const [x, z] = titikBebas(-8, 8, -7, 11); o.position.set(x, .02, z); o.rotation.set(rn() * 3, rn() * 3, 0); const s = .025 + rn() * .06; o.scale.set(s, s * .55, s); return ['#cfcabd', '#a8a293', '#dedacc'][i % 3]; });
for (let i = 0; i < 0; i++) mesh(cyl(.45, .5, .07, 9), '#cfcdc3', scene, -.3 + Math.sin(i * 1.3) * .35, .035, 1.2 + i * 1.05, .03);
// kupu-kupu
const kupu = ['#ffb02e', '#ffffff', '#ff7ab0', '#8fd3ff'].map((w, i) => { const g = new THREE.Group(); scene.add(g); const sayap = [-1, 1].map((d) => { const p = new THREE.Group(); g.add(p); const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.bezierCurveTo(d * .06, .13, d * .2, .12, d * .16, 0); sh.bezierCurveTo(d * .19, -.1, d * .06, -.1, 0, 0); const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshBasicMaterial({ color: w, side: THREE.DoubleSide })); m.rotation.x = -Math.PI / 2; p.add(m); return p; }); return { g, sayap, i }; });
function hidup(t, hujan = false) {
  angin.value = t; kuat.value = hujan ? 2.4 : 1;
  texAir.offset.y = -(t * (hujan ? .5 : .16)) % 1;
  tanahMat.color.set(hujan ? '#b9aa9c' : '#ffffff');
  for (const k of kupu) { k.g.visible = !hujan; const a = t * (.5 + k.i * .11) + k.i * 2.1; k.g.position.set([-2.2, 1.9, -1.7, 2.6][k.i] + Math.sin(a) * 1.1, .7 + Math.sin(a * 2.3) * .25 + k.i * .08, [2.6, 3.4, .9, .9][k.i] + Math.cos(a * .8) * .8); k.g.rotation.y = a + 1.6; k.sayap.forEach((s, j) => (s.rotation.z = (j ? -1 : 1) * (.2 + Math.abs(Math.sin(t * 17 + k.i)) * 1.1))); }
}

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
  return { g, pose, arms };
}
const raka = tokoh('raka'), hendra = tokoh('hendra');
for (const c of [raka, hendra]) c.g.traverse((o) => { if (o.isMesh) o.receiveShadow = false; });

let seed2 = 3; const clouds = []; for (let i = 0; i < 5; i++) { const g = grp(scene, -30 + i * 14, 17, -45); for (let k = 0; k < 4; k++) { const c = mesh(sph(1.2 + (k % 2) * .5, 14), new THREE.MeshBasicMaterial({ color: '#ffffff', fog: false }), g, k * 1.5, (k % 3) * .3, 0); c.castShadow = false; } clouds.push(g); }
scene.add(sun.target);
// ---------- Semangka Hitung Mundur: Raka & Pak Hendra ----------
const { BARIS, DURASI: DUR } = window.DATA;
const S = (k) => BARIS[k].s, E = (k) => BARIS[k].e;
const kedip = (t, off) => { const k = (t + off) % 3.1; return k < .16 ? Math.sin(k / .16 * Math.PI) : 0; };
const env = (t) => window.ENV ? clamp((window.ENV[Math.round(t * 30)] || 0) * 1.5) : 0;
const bicara = (t) => Object.values(BARIS).find((b) => t >= b.s - .02 && t <= b.e && b.w.some(([, a, z]) => t >= a - .04 && t <= z + .05))?.who;
const toon = (o) => new THREE.MeshToonMaterial({ gradientMap: grad, ...o });
const hemi = scene.children.find((o) => o.isHemisphereLight);
const rentang = (t, a, b) => clamp((t - a) / Math.max(.1, b - a));
const banyak = (geo, m, n, induk = scene) => { const o = new THREE.InstancedMesh(geo, m, n); o.frustumCulled = false; o.castShadow = true; o.receiveShadow = true; induk.add(o); return o; };
const o3 = new THREE.Object3D();
const pasang = (m, i, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) => { o3.position.set(x, y, z); o3.rotation.set(rx, ry, rz); o3.scale.set(sx, sy, sz); o3.updateMatrix(); m.setMatrixAt(i, o3.matrix); m.instanceMatrix.needsUpdate = true; };
function tulisan(baris, latar, warna, w, h, px = 110) { const t = canvasTex(1024, Math.round(1024 * h / w), (x, cw, ch) => { x.fillStyle = latar; x.fillRect(0, 0, cw, ch); x.strokeStyle = '#17171b'; x.lineWidth = 18; x.strokeRect(0, 0, cw, ch); x.fillStyle = warna; x.textAlign = 'center'; x.textBaseline = 'middle'; baris.forEach((l, i) => { let s = px; do { x.font = '800 ' + s + 'px sans-serif'; s -= 4; } while (x.measureText(l).width > cw - 70); x.fillText(l, cw / 2, ch * (i + .5) / baris.length + 4); }); }).t; return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t })); }
const tempel = (o, induk, x, y, z) => { o.position.set(x, y, z); induk.add(o); return o; };

// ---------- semangka ----------
const texSemangka = tekstur(1024, 512, (x, w, h) => { x.fillStyle = '#6fbf3a'; x.fillRect(0, 0, w, h); bercak(x, w, h, ['rgba(150,215,90,.45)', 'rgba(80,150,40,.35)'], 220, 6, 22);
  for (let i = 0; i < 11; i++) { const cx = (i + .5) * w / 11; x.fillStyle = '#1f6b26'; x.beginPath(); for (let py = 0; py <= h; py += 16) { const dx = 20 + Math.sin(py * .11 + i * 2) * 9 + (py % 48 ? 0 : 8); py ? x.lineTo(cx + dx, py) : x.moveTo(cx + dx, py); } for (let py = h; py >= 0; py -= 16) x.lineTo(cx - 20 - Math.sin(py * .13 + i) * 9 - (py % 64 ? 0 : 9), py); x.fill(); } });
const kulitMat = toon({ map: texSemangka });
const gBuah = new THREE.SphereGeometry(1, 40, 28);
function semangka(induk, r = .33, pucat = false) { const g = grp(induk), b = mesh(gBuah, kulitMat, g); b.scale.set(r * 1.08, r, r); mesh(gBuah, ink(.02 / r), g).scale.set(r * 1.08, r, r); const tangkai = mesh(cyl(.02, .03, .12, 8), '#5a7a2a', g, r * 1.08, .03, 0, .006); tangkai.rotation.z = -1.1;
  if (pucat) { const p = mesh(new THREE.SphereGeometry(r * 1.004, 32, 16, 0, Math.PI * 2, Math.PI * .68, Math.PI * .32), toon({ color: '#f3eab0' }), g); p.scale.x = 1.08; } return g; }
const texBelah = canvasTex(512, 512, (x) => { x.beginPath(); x.arc(256, 256, 254, 0, 7); x.fillStyle = '#1f6b26'; x.fill(); x.beginPath(); x.arc(256, 256, 232, 0, 7); x.fillStyle = '#eef6c8'; x.fill(); const g = x.createRadialGradient(256, 256, 20, 256, 256, 212); g.addColorStop(0, '#ff5a52'); g.addColorStop(1, '#d81f2a'); x.fillStyle = g; x.beginPath(); x.arc(256, 256, 212, 0, 7); x.fill();
  x.fillStyle = '#2a1208'; for (let i = 0; i < 22; i++) { const a = i * 2.4, r = 70 + (i * 37) % 120; x.save(); x.translate(256 + Math.cos(a) * r, 256 + Math.sin(a) * r); x.rotate(a + 1.57); x.beginPath(); x.ellipse(0, 0, 9, 15, 0, 0, 7); x.fill(); x.restore(); } }).t;
const belahMat = new THREE.MeshBasicMaterial({ map: texBelah });
function belahan(induk, r = .34) { const g = grp(induk); mesh(new THREE.SphereGeometry(r, 36, 20, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), kulitMat, g, 0, 0, 0, .016); const m = new THREE.Mesh(new THREE.CircleGeometry(r, 40), belahMat); m.rotation.x = -Math.PI / 2; g.add(m); return g; }
function iris(induk) { const g = grp(induk); const daging = mesh(new THREE.CylinderGeometry(.27, .27, .09, 24, 1, false, -Math.PI / 2, Math.PI), '#e8303a', g, 0, 0, 0, .012); daging.rotation.x = Math.PI / 2; mesh(new THREE.TorusGeometry(.27, .045, 8, 28, Math.PI), '#2f7a2c', g, 0, 0, 0, .008).rotation.z = Math.PI; for (const [x, y] of [[-.1, -.1], [.05, -.16], [.13, -.07], [-.01, -.05]]) for (const z of [-.05, .05]) mesh(sph(.02, 6), '#2a1208', g, x, y, z); return g; }

// ---------- desa: rumah, kelapa, gunung, pondok ----------
function rumahDesa(x, z, cat, ry = 0, s = 1) { const g = grp(scene, x, 0, z); g.rotation.y = ry; g.scale.setScalar(s); mesh(box(5, 2.5, 3), cat, g, 0, 1.25, 0, .05); const atap = mesh(new THREE.ConeGeometry(4.1, 1.7, 4), '#a8442a', g, 0, 3.35, 0, .06); atap.rotation.y = Math.PI / 4; atap.scale.z = .68; mesh(box(5.4, .12, 1.2), '#8a3822', g, 0, 2.45, 2.0, .03).rotation.x = .18; for (const px of [-2.4, -.8, .8, 2.4]) mesh(cyl(.07, .07, 2.4, 8), '#7a4c22', g, px, 1.2, 2.4, .015); mesh(box(.9, 1.7, .08), '#6a4224', g, 0, .85, 1.52, .03); for (const wx of [-1.6, 1.6]) { mesh(box(1.0, .85, .08), '#f4e8b0', g, wx, 1.45, 1.52, .035); mesh(box(.06, .85, .02), '#6a4224', g, wx, 1.45, 1.59); mesh(box(1.0, .06, .02), '#6a4224', g, wx, 1.45, 1.59); } }
const pelepah = bilahDaun(2.6, .36, .95);
function bilahDaun(p, l, lengkung) { const pos = [], col = []; const N = 12, a = new THREE.Color('#2f7a28'), b = new THREE.Color('#86c33a'); const titik = (k) => [p * k, p * (.35 * k - lengkung * .6 * k * k)], w = (k) => l * Math.sin(Math.PI * Math.min(.97, k * .88 + .06)) * (1 - .25 * (Math.floor(k * 24) % 2));
  for (let i = 0; i < N; i++) { const k0 = i / N, k1 = (i + 1) / N, p0 = titik(k0), p1 = titik(k1), w0 = w(k0), w1 = i === N - 1 ? 0 : w(k1); for (const [q, dz, k] of [[p0, -w0, k0], [p0, w0, k0], [p1, w1, k1], [p0, -w0, k0], [p1, w1, k1], [p1, -w1, k1]]) { pos.push(q[0], q[1], dz); const c = a.clone().lerp(b, k); col.push(c.r, c.g, c.b); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g; }
const daunMat = new THREE.MeshToonMaterial({ vertexColors: true, side: THREE.DoubleSide, gradientMap: grad });
function kelapa(x, z, h = 5, miring = .1) { const g = grp(scene, x, 0, z); g.rotation.z = miring; const n = 9; for (let i = 0; i < n; i++) mesh(cyl(.13 - i * .005, .17 - i * .005, h / n + .04, 10), i % 2 ? '#9a7a4a' : '#8a6a3c', g, Math.sin(i / n * 1.6) * .25, (i + .5) * h / n, 0, .012); const puncak = grp(g, Math.sin(1.6) * .25, h, 0); for (let i = 0; i < 8; i++) { const d = new THREE.Mesh(pelepah, daunMat); d.rotation.set(0, i * .8 + x, .12 * (i % 3)); d.castShadow = true; puncak.add(d); } for (let i = 0; i < 3; i++) mesh(sph(.18, 12), '#7a9a2a', puncak, Math.cos(i * 2.1) * .2, -.2, Math.sin(i * 2.1) * .2, .012); }
for (const [x, z, c, ry] of [[-17, -20, '#efe2c0', .25], [-8, -23, '#cfe3d4', .05], [2, -22, '#f0d2b4', -.05], [12, -23, '#d8dff0', -.1], [21, -20, '#efe2c0', -.3]]) rumahDesa(x, z, c, ry);
for (let i = 0; i < 34; i++) { const x = -44 + i * 2.7 + (rn() - .5) * 2, z = -28 - rn() * 10; if (i % 3) kelapa(x, z, 5 + rn() * 3, (rn() - .5) * .25); else { mesh(cyl(.2, .3, 2, 10), '#7a5230', scene, x, 1, z, .02); for (const [dx, dy, r] of [[0, 2.8, 1.5], [-1, 2.3, 1.0], [1, 2.4, 1.1]]) mesh(sph(r, 16), ['#3f8f34', '#4fa03a', '#2f7a2c'][Math.abs(Math.round(dx + i)) % 3], scene, x + dx, dy, z, .03); } }
for (const [x, z] of [[-9.5, -9], [10.5, -10], [-13, -14], [14, -15]]) kelapa(x, z, 5.5, (x > 0 ? -.1 : .1));
for (const [x, r, h, c] of [[-40, 22, 15, '#7fa6b0'], [-8, 28, 20, '#8fb2c0'], [26, 24, 17, '#7fa6b0'], [52, 18, 12, '#93b8b4']]) { const m = mesh(new THREE.ConeGeometry(r, h, 9), new THREE.MeshBasicMaterial({ color: c, fog: false }), scene, x, h / 2 - 2, -80); m.castShadow = false; }
for (let x = -16; x <= 16; x += 1.5) if (Math.abs(x) > 2) { mesh(cyl(.06, .08, .9, 8), '#8a5a2c', scene, x, .45, -15.5, .014); mesh(box(1.5, .08, .06), '#b9854a', scene, x + .75, .65, -15.5, .01); }
// pondok dengan kalender raksasa
const PX = -12.5, pondok = grp(scene, PX, 0, -.5);
mesh(box(5, .3, 3.4), '#a9733a', pondok, 0, .15, -.4, .025); for (const x of [-2.4, 2.4]) for (const z of [-2, 1.2]) mesh(cyl(.09, .11, 3.6, 10), '#7a4c22', pondok, x, 1.8, z, .018);
{ const a = mesh(new THREE.ConeGeometry(4.2, 1.4, 4), '#b08a3a', pondok, 0, 4.25, -.4, .05); a.rotation.y = Math.PI / 4; a.scale.z = .72; }
mesh(box(5, 2.5, .1), '#c89a5a', pondok, 0, 1.6, -2.05, .025);
const kal = canvasTex(1024, 1024, () => {});
let kalAngka = null;
function kalender(n) { if (n === kalAngka) return; kalAngka = n; const x = kal.x; x.fillStyle = '#fbf6e6'; x.fillRect(0, 0, 1024, 1024); x.fillStyle = '#c8281e'; x.fillRect(0, 0, 1024, 190); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '800 92px sans-serif'; x.fillText('HITUNG MUNDUR', 512, 100);
  x.strokeStyle = '#b9b2a0'; x.lineWidth = 5; for (let i = 0; i <= 7; i++) { x.beginPath(); x.moveTo(40 + i * 134.9, 220); x.lineTo(40 + i * 134.9, 990); x.stroke(); } for (let i = 0; i <= 6; i++) { x.beginPath(); x.moveTo(40, 220 + i * 128.3); x.lineTo(984, 220 + i * 128.3); x.stroke(); }
  x.fillStyle = '#c8281e'; x.font = '800 270px sans-serif'; x.fillText(n > 0 ? 'H-' + n : 'H-0', 512, 520); x.lineWidth = 30; x.strokeStyle = '#c8281e'; x.beginPath(); x.ellipse(512, 520, 360, 200, -.04, 0, 7); x.stroke(); x.font = '800 86px sans-serif'; x.fillStyle = '#17553a'; x.fillText(n > 0 ? 'menuju RAMADAN' : 'RAMADAN!', 512, 860); kal.t.needsUpdate = true; }
{ const p = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshBasicMaterial({ map: kal.t })); tempel(p, pondok, -.6, 1.75, -1.96); }
kalender(70);

// ---------- kebun: bedengan, mulsa, tanaman, buah ----------
const BED = [-6.6, -4.4, -2.2, 2.2, 4.4, 6.6];
const tanah = [], mulsa = grp(scene);
for (const x of BED) { const g = mesh(box(1.5, .24, 11), tanahMat, scene, x, .08, -5, .025); tanah.push(g);
  const m = mesh(box(1.52, .04, 11.02), toon({ color: '#c9d0da' }), mulsa, x, .215, -5, .012); for (const d of [-1, 1]) mesh(box(.16, .045, 11.04), '#2a2a32', mulsa, x + d * .72, .216, -5); for (let i = 0; i < 12; i++) { const l = mesh(new THREE.CircleGeometry(.14, 14), '#3a2414', mulsa, x, .242, .1 - i * .9); l.rotation.x = -Math.PI / 2; } }
const gDaunS = (() => { const sh = new THREE.Shape(); const pts = 14; for (let i = 0; i <= pts; i++) { const a = i / pts * Math.PI * 2, r = (i % 2 ? .6 : 1) * (1 + .15 * Math.sin(a * 3)); const x = Math.cos(a) * r, y = Math.sin(a) * r; i ? sh.lineTo(x, y) : sh.moveTo(x, y); } const g = new THREE.ShapeGeometry(sh); g.rotateX(-Math.PI / 2); return g; })();
const TAN = []; for (const x of BED) for (let i = 0; i < 12; i++) TAN.push({ x: x + (rn() - .5) * .2, z: .1 - i * .9, r: rn() * 7 });
const daunA = banyak(gDaunS, toon({ color: '#3f9a32', side: THREE.DoubleSide }), TAN.length * 10), daunB = banyak(gDaunS, toon({ color: '#66ba3e', side: THREE.DoubleSide }), TAN.length * 8);
const BUAH = TAN.filter((_, i) => i % 2 === 0).map((p, i) => ({ x: p.x + (i % 2 ? .42 : -.42), z: p.z + .2, r: p.r }));
const buah = banyak(gBuah, kulitMat, BUAH.length), buahT = banyak(gBuah, ink(.07), BUAH.length); buahT.castShadow = false;
const jerami = banyak(cyl(.015, .015, 1, 5), toon({ color: '#e0b84a' }), BUAH.length * 14);
let kunciTanam = '';
function tanam(v, f, alas) { const k = v.toFixed(2) + f.toFixed(2) + alas; if (k === kunciTanam) return; kunciTanam = k;
  TAN.forEach((p, n) => { for (let i = 0; i < 18; i++) { const m = i < 10 ? daunA : daunB, j = i < 10 ? n * 10 + i : n * 8 + i - 10, a = p.r + i * 2.4, jauh = i < 2 ? .06 : (.12 + ((i * 7) % 10) * .072) * v; const s = v <= 0 ? 0 : i < 2 ? .09 + v * .05 : v < .12 ? 0 : (.1 + (i % 4) * .022) * Math.min(1, v * 1.4); pasang(m, j, p.x + Math.cos(a) * jauh, .27 + (i % 5) * .035 * v + (i < 2 ? .05 : 0), p.z + Math.sin(a) * jauh * .8, Math.sin(a) * .25, a, Math.cos(a) * .25, s); } });
  BUAH.forEach((b, n) => { const r = f * (.3 + (n % 4) * .018); for (const m of [buah, buahT]) pasang(m, n, b.x, .23 + r * .92 + (alas ? .04 : 0), b.z, 0, b.r, 0, r * 1.1, r, r); for (let i = 0; i < 14; i++) { const a = i * 1.9 + n; pasang(jerami, n * 14 + i, b.x + Math.cos(a) * .12, .27 + (i % 3) * .012, b.z + Math.sin(a) * .12, Math.PI / 2, 0, a * 1.7, 1, alas ? .5 : 0, 1); } }); }
// parit dan air genangan
const parit = [-3.3, 3.3, -5.5, 5.5].map((x) => mesh(box(.5, .04, 11), airMat, scene, x, .035, -5));
// ---------- tokoh pendukung ----------
// ---------- tokoh ----------
function wajahO(x, c, f) {
  x.clearRect(0, 0, 1024, 1024); x.save(); x.scale(2, 2); x.lineCap = x.lineJoin = 'round'; const ink2 = '#17171b', ex = c.anak ? 86 : 80, ey = 238;
  x.fillStyle = 'rgba(240,130,120,.30)'; for (const d of [-1, 1]) { x.beginPath(); x.ellipse(256 + d * 132, 306, 32, 19, 0, 0, 7); x.fill(); }
  for (const d of [-1, 1]) { const cx = 256 + d * ex; x.strokeStyle = ink2; x.lineWidth = 13;
    if (f.laugh) { x.beginPath(); x.arc(cx, ey + 14, 30, Math.PI * 1.12, Math.PI * 1.88); x.stroke(); }
    else { x.fillStyle = ink2; x.beginPath(); x.ellipse(cx + f.lx * 8, ey + f.ly * 6, c.anak ? 25 : 21, Math.max(3, (c.anak ? 34 : 29) * (1 - f.blink) * (f.kantuk ? .4 : 1) * (f.kaget ? 1.2 : 1)), 0, 0, 7); x.fill();
      if (f.blink < .5 && !f.kantuk) { x.fillStyle = '#fff'; x.beginPath(); x.arc(cx + f.lx * 8 + 8, ey - 11 + f.ly * 6, c.anak ? 9 : 7.5, 0, 7); x.fill(); } }
    x.strokeStyle = c.alis || ink2; x.lineWidth = c.tebal ? 19 : 11; const by = ey - 58 - f.brow * 14 - (f.kaget ? 14 : 0), dlm = f.marah ? 22 : f.sedih ? -20 : 0; x.beginPath(); x.moveTo(cx + 30 * d, by + 8 - dlm * .4); x.quadraticCurveTo(cx, by - (f.marah ? 0 : 12), cx - 30 * d, by + 8 + dlm); x.stroke(); }
  if (c.lentik) { x.strokeStyle = ink2; x.lineWidth = 7; for (const d of [-1, 1]) { x.beginPath(); x.moveTo(256 + d * (ex + 20), ey - 14); x.lineTo(256 + d * (ex + 40), ey - 26); x.stroke(); } }
  const my = c.kumis ? 348 : 322, o = f.open; x.strokeStyle = ink2; x.lineWidth = 11;
  if (o < .08) { const tr = f.sedih || f.marah; x.beginPath(); x.moveTo(256 - 46, my + (tr ? 20 : 0)); x.quadraticCurveTo(256, my + (tr ? -12 : 34), 256 + 46, my + (tr ? 20 : 0)); x.stroke(); }
  else { const hw = f.laugh ? 72 : 50, depth = 18 + o * (f.laugh ? 96 : 62); const path = () => { x.beginPath(); x.moveTo(256 - hw, my); x.quadraticCurveTo(256, my + 10, 256 + hw, my); x.bezierCurveTo(256 + hw * .8, my + depth, 256 - hw * .8, my + depth, 256 - hw, my); x.closePath(); };
    path(); x.fillStyle = '#4a1515'; x.fill(); x.save(); x.clip(); x.fillStyle = '#fff'; x.fillRect(256 - hw, my - 6, hw * 2, 18); x.fillStyle = '#e8737a'; x.beginPath(); x.ellipse(256, my + depth * .82, hw * .55, depth * .3, 0, 0, 7); x.fill(); x.restore(); path(); x.stroke(); }
  if (c.kumis) { const w = c.kumis; x.fillStyle = c.warnaKumis || '#22222a'; x.strokeStyle = ink2; x.lineWidth = 7; x.beginPath(); x.moveTo(256, 312); x.bezierCurveTo(256 + 40 * w, 286, 256 + 90 * w, 300, 256 + 118 * w, 340); x.bezierCurveTo(256 + 74 * w, 354, 290, 350, 256, 336); x.bezierCurveTo(222, 350, 256 - 74 * w, 354, 256 - 118 * w, 340); x.bezierCurveTo(256 - 90 * w, 300, 256 - 40 * w, 286, 256, 312); x.fill(); x.stroke(); }
  if (f.keringat) { x.fillStyle = '#8fd3ff'; x.strokeStyle = ink2; x.lineWidth = 6; x.beginPath(); x.moveTo(390, 150); x.quadraticCurveTo(426, 205, 392, 222); x.quadraticCurveTo(358, 205, 390, 150); x.fill(); x.stroke(); }
  x.restore();
}
function orang(c) {
  const g = grp(scene), pelvis = grp(g), torso = grp(pelvis), skin = mat(c.kulit || '#fdf3e3'), baju = c.motif ? toon({ map: c.motif }) : mat(c.baju), celana = mat(c.celana || '#2a2d3a');
  mesh(lathe(smooth([[.001, -.06], [.27, -.04], [.335, .08], [.305, .34], [.335, .62], [.34, .74], [.25, .86], [.10, .9], [.001, .91]])), baju, torso, 0, 0, 0, LW);
  if (c.rompi) mesh(lathe(smooth([[.362, .07], [.338, .34], [.368, .62], [.368, .73], [.285, .85], [.17, .885]]), .55, Math.PI * 2 - 1.1), toon({ color: c.rompi, side: THREE.DoubleSide }), torso);
  if (c.garis) for (const y of [.3, .5]) mesh(lathe([[.322, y], [.335, y + .075]]), mat(c.garis), torso);
  if (c.rok) mesh(lathe(smooth([[.45, -.55], [.38, -.25], [.31, .02], [.001, .03]])), mat(c.rok), torso, 0, 0, 0, LW);
  mesh(cyl(.1, .12, .2, 20), skin, torso, 0, .95, 0, LW);
  const head = grp(torso, 0, 1.47, 0); mesh(new THREE.SphereGeometry(.52, 64, 48), skin, head, 0, 0, 0, LW * 1.15);
  for (const d of [-1, 1]) mesh(sph(.115, 24), skin, head, d * .515, -.05, -.02, LW).scale.set(.75, 1, .65);
  const face = canvasTex(1024, 1024, () => {}); head.add(new THREE.Mesh(new THREE.SphereGeometry(.523, 64, 64, Math.PI / 2 - 1, 2, Math.PI / 2 - 1, 2), new THREE.MeshBasicMaterial({ map: face.t, transparent: true, depthWrite: false, toneMapped: false })));
  const rambut = mat(c.rambut || '#25252c');
  mesh(new THREE.SphereGeometry(.538, 48, 24, Math.PI * 1.5 - 1.8, 3.6, 0, Math.PI * (c.gaya === 'panjang' ? .72 : .6)), rambut, head, 0, 0, -.012, LW * .6);
  mesh(new THREE.SphereGeometry(.537, 48, 16, 0, Math.PI * 2, 0, Math.PI * .24), rambut, head, 0, .004, -.004);
  if (c.gaya === 'jambul') for (let i = 0; i < 5; i++) { const j = mesh(new THREE.ConeGeometry(.1, .3, 16), rambut, head, -.2 + i * .1, .45 - Math.abs(i - 2) * .02, .28, .012); j.rotation.set(1.1, 0, -.35 - (i - 2) * .12); }
  if (c.gaya === 'poni') for (let i = 0; i < 7; i++) { const j = mesh(new THREE.ConeGeometry(.09, .2, 12), rambut, head, -.3 + i * .1, .39 - Math.abs(i - 3) * .025, .36 - Math.abs(i - 3) * .02, .008); j.rotation.x = 2.3; }
  if (c.gaya === 'panjang') { mesh(sph(.24, 24), rambut, head, 0, .12, -.55, LW); mesh(cap3(.15, .5), rambut, head, 0, -.3, -.55, LW).rotation.x = .25; mesh(sph(.06, 12), '#ff7ab0', head, .26, .4, .36, .01); }
  if (c.topi === 'peci') mesh(cyl(.33, .39, .3, 32), '#17171b', head, 0, .47, -.02, .014);
  if (c.topi === 'helm') { mesh(new THREE.SphereGeometry(.6, 40, 20, 0, Math.PI * 2, 0, Math.PI * .42), c.warnaTopi, head, 0, .06, 0, LW); const r = mesh(new THREE.TorusGeometry(.57, .045, 10, 48), c.warnaTopi, head, 0, .21, 0, .01); r.rotation.x = Math.PI / 2; }
  const arms = [-1, 1].map((d) => { const a = { d, up: segment(g, .082, baju), lo: segment(g, .06, c.lengan ? baju : skin), sj: mesh(sph(.082, 20), baju, g, 0, 0, 0, LW), ej: mesh(sph(.075, 20), c.lengan ? baju : skin, g, 0, 0, 0, LW), hand: grp(g) };
    mesh(sph(.115, 28), skin, a.hand, 0, 0, 0, LW).scale.set(.92, 1.05, .8); mesh(sph(.05, 16), skin, a.hand, -d * .085, .05, .045, LW * .7); return a; });
  const legs = [-1, 1].map((d) => { const l = { d, up: segment(g, .1, celana), lo: segment(g, .082, c.pendek ? skin : celana), kj: mesh(sph(.092, 20), c.pendek ? skin : celana, g, 0, 0, 0, LW), boot: grp(g) };
    mesh(cyl(.1, .11, .34, 16), c.pendek ? skin : celana, l.boot, 0, .28, 0, LW);
    const toe = mesh(cap3(.13, .13), c.sepatu || '#6a4224', l.boot, 0, .13, .08, LW); toe.rotation.x = Math.PI / 2; toe.scale.set(1.05, 1, .75); mesh(rbox(.3, .06, .45, .03), '#efe8d8', l.boot, 0, .04, .07, .012); return l; });
  g.scale.setScalar(c.skala || 1); g.traverse((o) => { if (o.isMesh) o.receiveShadow = false; });
  let kunci = '';
  const pose = (p) => {
    const hipY = 1.1 + (p.bob || 0), sway = p.sway || 0; pelvis.position.set(sway, hipY, 0); torso.rotation.set(p.tilt || 0, p.twist || 0, p.lean || 0); torso.scale.y = 1 + (p.breath || 0); head.rotation.set(p.hx || 0, p.hy || 0, p.hz || 0); g.updateMatrixWorld(true);
    arms.forEach((a, i) => { const Sb = torso.localToWorld(V(a.d * .34, .7, 0)); g.worldToLocal(Sb); const [El, Hd] = ik(Sb, p.hands[i].clone(), .43, .43, V(a.d * .4, -.2, -1)); setSeg(a.up, Sb, El); setSeg(a.lo, El, Hd); a.sj.position.copy(Sb); a.ej.position.copy(El); a.hand.position.copy(Hd); a.hand.quaternion.setFromUnitVectors(V(0, -1, 0), Hd.clone().sub(El).normalize()); });
    legs.forEach((l, i) => { const f = p.feet[i], Sb = V(l.d * .15 + sway, hipY - .02, 0), T = V(f.x, f.y + .42, f.z); const [Kn, F] = ik(Sb, T, .37, .37, V(l.d * .15, 0, 1)); setSeg(l.up, Sb, Kn); setSeg(l.lo, Kn, F); l.kj.position.copy(Kn); l.boot.position.set(F.x, F.y - .42, F.z); l.boot.rotation.set(f.rx || 0, l.d * .12, 0); });
    const fc = p.face, key = [fc.laugh, fc.open.toFixed(2), fc.blink.toFixed(2), fc.lx.toFixed(1), fc.ly.toFixed(1), fc.brow.toFixed(1), fc.marah, fc.sedih, fc.keringat, fc.kantuk, fc.kaget].join();
    if (key !== kunci) { kunci = key; wajahO(face.x, c, fc); face.t.needsUpdate = true; }
    g.updateMatrixWorld(true);
  };
  return { g, pose, arms, legs, torso, c };
}

const WG = [
  orang({ baju: '#4a6a9a', celana: '#3a3a40', topi: 'peci', kulit: '#fdf3e3' }), orang({ baju: '#9a5a8a', rok: '#6a3a5a', gaya: 'panjang', lentik: true, skala: .95 }),
  orang({ baju: '#3a8a5a', celana: '#4a3a2a', topi: 'helm', warnaTopi: '#d8a84a', pendek: true }), orang({ baju: '#d8782a', celana: '#2a2d3a', kumis: .8 }),
  orang({ baju: '#b83a3a', celana: '#3a4a6a', gaya: 'poni', skala: .93 }), orang({ baju: '#6a7a3a', celana: '#3a3a40', topi: 'helm', warnaTopi: '#c8964a', skala: .98 }),
];
// ---------- label nama tokoh utama ----------
const phone = grp(raka.g); mesh(rbox(.24, .42, .05, .025), '#30343e', phone, 0, 0, 0, .012); const layar = tulisan(['H-70', 'PANEN'], '#0f2a1a', '#7dff9a', .2, .34, 260); layar.position.z = .03; phone.add(layar);
// alat
const spidol = grp(scene); mesh(cyl(.06, .06, .42, 12), '#c8281e', spidol, 0, 0, 0, .012); mesh(cyl(.045, .01, .1, 8), '#17171b', spidol, 0, -.26, 0);
const cangkulH = grp(scene); { mesh(cyl(.035, .035, 1.7, 8), '#a9733a', cangkulH, 0, 0, 0, .012); mesh(box(.42, .3, .06), '#6a6f78', cangkulH, 0, .82, .14, .012).rotation.x = 1.0; }
const cangkulW = [0, 1, 2].map(() => { const g = cangkulH.clone(); scene.add(g); return g; });
const pegang = semangka(scene, .34), pegangPucat = semangka(scene, .33, true);
const kopi = grp(scene); mesh(cyl(.1, .085, .2, 18), '#f4f4f0', kopi, 0, 0, 0, .012); mesh(new THREE.TorusGeometry(.065, .018, 8, 20), '#f4f4f0', kopi, .11, 0, 0, .006); mesh(cyl(.085, .085, .02, 18), '#4a2412', kopi, 0, .095, 0);
const papanJalan = grp(scene); mesh(rbox(.44, .56, .04, .02), '#a9733a', papanJalan, 0, 0, 0, .012); tempel(tulisan(['KONTRAK', 'PENGEPUL', 'H-3'], '#fbf6e6', '#22306a', .36, .46, 190), papanJalan, 0, -.02, .025);
const brix = grp(scene); mesh(cyl(.07, .09, .5, 14), '#2a2d36', brix, 0, 0, 0, .012).rotation.z = Math.PI / 2; mesh(cyl(.1, .1, .1, 14), '#15161c', brix, -.28, 0, 0, .01).rotation.z = Math.PI / 2;
const irisan = [iris(scene), iris(scene)];
const alasJerami = grp(scene, -1.05, 0, 1.5); for (let i = 0; i < 60; i++) { const j = mesh(cyl(.016, .016, .7, 5), '#e8bc50', alasJerami, Math.cos(i * 2.4) * (i % 6) * .05, .02 + (i % 4) * .012, Math.sin(i * 2.4) * (i % 6) * .05, .004); j.rotation.set(Math.PI / 2, 0, i * .7); }
// mulsa yang sedang dibentang
const bentang = mesh(box(3.4, .03, .9), toon({ color: '#c9d0da', side: THREE.DoubleSide }), scene, 0, -5, 0, .012);
// bibit dalam polybag
const baki = grp(scene); for (let i = 0; i < 12; i++) { const g = grp(baki, (i % 4) * .34 - .5, 0, Math.floor(i / 4) * .34 - .34); mesh(cyl(.13, .11, .22, 10), '#22222a', g, 0, .11, 0, .01); for (const d of [-1, 1]) { const l = mesh(sph(.08, 8), '#6fc23f', g, d * .07, .34, 0, .008); l.scale.set(1, .25, .6); l.rotation.z = d * .35; } mesh(cyl(.012, .012, .12, 5), '#5a9a2a', g, 0, .27, 0); }
// drone
const drone = grp(scene); mesh(rbox(.42, .16, .42, .06), '#e8eaf0', drone, 0, 0, 0, .014); mesh(sph(.08, 10), '#17171b', drone, 0, -.12, .16, .008); const baling = []; for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { mesh(box(.45, .05, .05), '#3a3f4a', drone, x * .3, 0, z * .3).rotation.y = -x * z * Math.PI / 4; const b = mesh(box(.46, .012, .05), '#6a7080', drone, x * .46, .09, z * .46); baling.push(b); }
// sensor tanah
const sensor = grp(scene, -1.05, 0, .9); mesh(cyl(.035, .035, .7, 8), '#c8ccd2', sensor, 0, .35, 0, .012); mesh(rbox(.34, .42, .2, .05), '#f4f4f0', sensor, 0, .85, 0, .014); const lampu = mesh(sph(.05, 10), new THREE.MeshBasicMaterial({ color: '#3aff6a' }), sensor, 0, .95, .11);
// ---------- truk pikap ----------
function truk(cat) { const g = grp(scene); const roda = []; mesh(rbox(1.25, 1.1, 1.45, .2), cat, g, 1.55, 1.15, 0, .028); mesh(box(.06, .42, 1.15), '#bfe6f8', g, 2.19, 1.4, 0, .016); for (const d of [-1, 1]) { mesh(box(.62, .42, .05), '#bfe6f8', g, 1.6, 1.42, d * .74, .016); mesh(sph(.1, 10), '#ffe9a0', g, 2.2, .85, d * .45, .01); }
  mesh(box(2.5, .16, 1.5), '#3a3a42', g, -.4, .66, 0, .02); for (const d of [-1, 1]) mesh(box(2.4, .5, .09), cat, g, -.42, .98, d * .72, .022); mesh(box(.09, .5, 1.5), cat, g, -1.62, .98, 0, .022);
  for (const x of [-1.05, 1.5]) for (const d of [-1, 1]) { const r = grp(g, x, .4, d * .76); mesh(new THREE.TorusGeometry(.29, .12, 10, 24), '#26262c', r, 0, 0, 0, .014); mesh(cyl(.17, .17, .12, 16), '#c8ccd2', r).rotation.x = Math.PI / 2; mesh(box(.3, .06, .14), '#6a6f78', r); roda.push(r); }
  const muatan = grp(g); for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { const s = semangka(muatan, .22); s.position.set(-1.38 + i * .38, .95, -.43 + j * .43); } for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) { const s = semangka(muatan, .22); s.position.set(-1.2 + i * .38, 1.28, -.22 + j * .43); }
  return { g, roda, muatan }; }
const trukA = truk('#2a7ad0'), trukB = truk('#d83a2a'), trukC = truk('#f0b020');
// ---------- jalan lintas dan pasar induk ----------
const JZ = 70; mesh(box(180, 1, 60), toon({ map: texRumput }), scene, 0, -.52, JZ); mesh(box(180, .06, 4.6), toon({ color: '#5b5e66' }), scene, 0, .02, JZ); for (let x = -80; x < 80; x += 3) mesh(box(1.5, .02, .18), '#f4f4ee', scene, x, .07, JZ);
for (let i = 0; i < 46; i++) kelapa(-66 + i * 3 + rn(), JZ - 5 - rn() * 7, 4 + rn() * 3, (rn() - .5) * .25);
tempel(tulisan(['TRANS-KALIMANTAN', 'PALANGKA RAYA →'], '#17603a', '#fff', 2.8, 1.1, 120), scene, 2.6, 3.0, JZ - 3.6); for (const x of [1.7, 3.5]) mesh(cyl(.07, .07, 2.4, 8), '#8a8f98', scene, x, 1.2, JZ - 3.65, .014);
const MX = -45, pasar = grp(scene, MX, 0, 0); mesh(box(18, .06, 14), toon({ color: '#b9b3a6' }), pasar, 0, .03, 0);
for (const [x, c] of [[-4.6, '#e0453b'], [0, '#2f8f4a'], [4.6, '#3a7ac0']]) { for (const dx of [-1.7, 1.7]) mesh(cyl(.08, .08, 3.2, 8), '#8a8f98', pasar, x + dx, 1.6, -3.4, .016); const a = mesh(box(4, .14, 2.2), c, pasar, x, 3.25, -3.1, .03); a.rotation.x = .22; mesh(box(3.6, .9, 1.1), '#a9733a', pasar, x, .45, -2.6, .03); for (let i = 0; i < 8; i++) { const s = semangka(pasar, .3); s.position.set(x - 1.4 + i * .4, 1.18 + (i % 2) * .02, -2.5); s.rotation.y = i; } for (let i = 0; i < 3; i++) { const h = belahan(pasar, .28); h.position.set(x - .8 + i * .8, 1.25, -2.15); h.rotation.x = .9; } }
tempel(tulisan(['PASAR INDUK'], '#ffd23a', '#7a1a10', 4.4, .9, 130), pasar, 0, 4.7, -3.6); mesh(box(16, 3.6, .2), '#d9c9a2', pasar, 0, 1.8, -4.6, .04);
// ---------- buka puasa: tikar, lampion, bulan sabit ----------
const BUKA_X = 40, buka = grp(scene, BUKA_X, 0, 0); mesh(box(7, .08, 4), '#b83a3a', buka, 0, .04, 0, .02); for (let i = -3; i <= 3; i += 1) mesh(box(.14, .02, 4), '#f0d060', buka, i, .09, 0);
mesh(rbox(2.2, .12, 1.0, .05), '#a9733a', buka, 0, .62, .9, .018); for (const x of [-.9, .9]) mesh(box(.1, .55, .7), '#7a4c22', buka, x, .3, .9, .012); mesh(cyl(.55, .45, .06, 30), '#f4f4f0', buka, 0, .72, .9, .012); for (let i = 0; i < 5; i++) { const s = iris(buka); s.position.set(-.5 + i * .25, .98, .9 + (i % 2) * .12); s.rotation.z = .12 * (i - 2); } { const s = belahan(buka, .3); s.position.set(-.86, 1.0, .9); }
for (const x of [-3, 3]) { mesh(cyl(.06, .08, 3.2, 8), '#7a4c22', buka, x, 1.6, -1.6, .014); mesh(sph(.26, 16), new THREE.MeshBasicMaterial({ color: '#ffcf5a' }), buka, x * .9, 3.0, -1.5, .014); }
{ const sh = new THREE.Shape(); sh.absarc(0, 0, 1.2, -Math.PI / 2, Math.PI / 2, false); sh.absellipse(0, 0, .65, 1.2, Math.PI / 2, -Math.PI / 2, true); const b = new THREE.Mesh(new THREE.ShapeGeometry(sh, 40), new THREE.MeshBasicMaterial({ color: '#fff2a8', fog: false })); tempel(b, buka, 2.6, 8.5, -16); b.rotation.z = -.35; }
rumahDesa(BUKA_X - 7, -9, '#efe2c0', .2); rumahDesa(BUKA_X + 7, -10, '#cfe3d4', -.2); kelapa(BUKA_X - 4.5, -5, 5.5, .12); kelapa(BUKA_X + 5, -6, 6, -.12);
// ---------- hujan ----------
const NH = 1200, hujan = banyak(new THREE.BoxGeometry(.012, .42, .012), new THREE.MeshBasicMaterial({ color: '#dff2ff', transparent: true, opacity: .7 }), NH); hujan.castShadow = false;
const titikH = Array.from({ length: NH }, () => [(rn() - .5) * 18, rn() * 9, -10 + rn() * 18]);

// ---------- gerak ----------
const HANDS = () => [V(-.47, .99, .05), V(.47, .99, .05)];
const dasar = (t, off) => { const i = Math.sin(t * 2.2 + off); return { bob: i * .008, breath: i * .008, tilt: 0, twist: 0, lean: 0, sway: Math.sin(t * 1.2 + off) * .012, hx: 0, hy: 0, hz: 0, hands: HANDS(), feet: [{ x: -.17, y: 0, z: 0 }, { x: .17, y: 0, z: 0 }], face: { laugh: false, open: 0, blink: kedip(t, off), lx: 0, ly: 0, brow: .15, frown: false } }; };
function jalan(p, ph, kuat) { p.feet = [-1, 1].map((s) => { const q = ph + (s > 0 ? Math.PI : 0); return { x: s * .17, z: Math.sin(q) * .25 * kuat, y: Math.max(0, Math.cos(q)) * .1 * kuat, rx: -Math.max(0, Math.cos(q)) * .18 * kuat }; }); p.bob += Math.abs(Math.sin(ph)) * .03 * kuat; p.twist += Math.sin(ph) * .04 * kuat; }
const pegas = {}; let kunciLama = '', tLama = -9;
function halus(nama, target, dt, reset) { let p = pegas[nama]; const sk = typeof target === 'number'; if (!p || reset) p = pegas[nama] = { x: sk ? target : target.clone(), v: sk ? 0 : V(0, 0, 0) }; const om = 11, h = dt / 4; for (let i = 0; i < 4 && !reset; i++) { if (sk) { p.v += (om * om * (target - p.x) - 2 * om * p.v) * h; p.x += p.v * h; } else { p.v.addScaledVector(target.clone().sub(p.x), om * om * h).multiplyScalar(1 - 2 * om * h); p.x.addScaledVector(p.v, h); } } return sk ? p.x : p.x.clone(); }
const taruh = (o, x, z, ry = 0) => { o.g.visible = true; o.g.position.set(x, 0, z); o.g.rotation.y = ry; };
const tangan = (o, i, P) => { o.g.updateMatrixWorld(true); return o.g.localToWorld(P.hands[i].clone()); };
function shot(a, b, k) { const pos = V(...a[0]).lerp(V(...b[0]), ease(k)), look = V(...a[1]).lerp(V(...b[1]), ease(k)); cam.position.copy(pos); cam.lookAt(look); }
function dekat(o, k, jarak, sudut, tinggi, lihat) { const p = o.g.position, s = o.g.scale.x, a = (sudut + (k - .5) * 9) * Math.PI / 180, d = jarak * s * (1 - .09 * ease(k)); cam.position.set(p.x + Math.sin(a) * d, p.y + tinggi * s, p.z + Math.cos(a) * d); cam.lookAt(p.x, p.y + lihat * s, p.z); }
const SUASANA = { pagi: ['#bfe0f8', '#d4ecf8', '#ffeccb', 2.0, 1.5], siang: ['#8fd0f8', '#c4e6f8', '#fffaf0', 2.3, 1.5], hujan: ['#5a6680', '#6a7690', '#a8b8d8', .9, 1.2], sore: ['#ffcf8a', '#ffddb0', '#ffc070', 2.1, 1.35], malam: ['#3a3a6a', '#4a4470', '#ffb878', 1.3, 1.25] };
function langit(a) { const A = SUASANA[a]; scene.background = new THREE.Color(A[0]); scene.fog.color = new THREE.Color(A[1]); sun.color = new THREE.Color(A[2]); sun.intensity = A[3]; hemi.intensity = A[4]; }
const HR = { r: raka, h: hendra };

// batas tiap babak (dipakai juga oleh halaman)
const B = { v1: S('v1') - .2, v2: S('v2') - .6, v3: S('v3') - .7, v4: S('v4') - 1.0, h4: S('h4') - .2, r5: S('r5') - .3, v5: S('v5') - .5, r6: S('r6') - 1.1, h5: S('h5') - .3, v6: S('v6') - .3, o1: S('o1') - 1.2 };
export function frame(t) {
  const R = dasar(t, .4), H = dasar(t, 1.9), Ws = WG.map((_, i) => dasar(t, i * 1.3));
  raka.g.visible = hendra.g.visible = false; WG.forEach((o) => (o.g.visible = false));
  for (const o of [spidol, cangkulH, ...cangkulW, pegang, pegangPucat, kopi, papanJalan, brix, ...irisan, drone, sensor, baki, trukA.g, trukB.g, trukC.g, hujan, phone]) o.visible = false;
  bentang.position.y = -5; kalender(70); alasJerami.visible = false;
  let tahapV = 1, tahapF = 1, alas = true, pakaiMulsa = true, air = false, suasana = 'siang', matahari = [7, 13, 10], kabut = [34, 100];
  let cut = null; const sh = (a, b, fn) => { if (t >= a && t < b) cut = { a, fn: () => fn(rentang(t, a, b)) }; };
  const K = PX; // pondok
  const diPondok = () => { taruh(raka, K - .35, -.9, .15); raka.g.position.y = .3; taruh(hendra, K + 1.9, .45, -.5); };
  if (t < B.v2) { // ---------- hook di pondok ----------
    suasana = 'pagi'; tahapV = 0; tahapF = 0; pakaiMulsa = false; alas = false;
    if (t < S('r1') - .2) { diPondok(); const coret = t < B.v1 || (t > B.v1 + 3 && t < B.v1 + 6); raka.g.rotation.y = t < S('h1') + 2.2 ? Math.PI + .35 : .15;
      if (t < S('h1') + 2.2) { R.hands = [V(-.5, 1.1, .2), V(.25 + Math.sin(t * 9) * .18, 1.9 + Math.cos(t * 9) * .1, .6)]; spidol.visible = true; }
      else { R.hands = [V(-.18, 1.5, .5), V(.6, 1.6, .35)]; R.face.brow = -.1; R.face.keringat = true; R.hy = Math.sin(t * 2) * .25; if (Math.sin(t * 1.5) > 0) R.hx = .25; spidol.visible = true; }
      cangkulH.visible = true; H.hands = [V(-.5, 1.2, .2), V(.42, 1.6, .35)]; if (t < E('h1')) { H.hands[0] = V(-.85, 2.1 + Math.sin(t * 9) * .1, .35); H.face.brow = .8; H.bob += Math.abs(Math.sin(t * 8)) * .04; }
      sh(0, S('h1') + 2.2, (k) => shot([[K + 1.6, 2.5, 8.4], [K + .2, 1.9, -1]], [[K + .6, 2.3, 7.2], [K - .2, 1.9, -1.2]], k));
      sh(S('h1') + 2.2, B.v1, (k) => dekat(hendra, k, 6.4, -14, 2.4, 2.0));
      sh(B.v1, B.v1 + 3.2, (k) => shot([[2, 11, 16], [-3, .5, -5]], [[-3, 8, 13], [-7, 1, -4]], k));
      sh(B.v1 + 3.2, B.v1 + 6.2, (k) => shot([[K - .6, 2.1, 5.2], [K - .6, 1.85, -2]], [[K - .6, 2.0, 4.0], [K - .6, 1.85, -2]], k));
      sh(B.v1 + 6.2, S('r1') - .2, (k) => dekat(raka, k, 7.4, 22, 2.5, 1.9));
    } else { taruh(raka, K + .2, 1.5, .05); taruh(hendra, K + 3.0, .2, -.6); pegang.visible = true; R.hands = [V(-.3, 1.42, .66), V(.3, 1.42, .66)]; R.face.brow = t > S('r1') + 2.6 ? 1 : .4; R.face.sedih = t > S('r1') + 2.6; H.hands[1] = V(.3, 2.0, .55);
      sh(S('r1') - .2, S('r1') + 2.6, (k) => dekat(raka, k, 6.2, -6, 2.3, 1.85));
      sh(S('r1') + 2.6, B.v2, (k) => dekat(raka, k, 5.0, 10, 2.5, 2.0)); }
  } else if (t < B.v3) { // ---------- misteri 70 hari ----------
    suasana = 'siang'; tahapV = 1; tahapF = 1;
    taruh(raka, -.4, 2.0, .15); taruh(hendra, 3.4, 1.6, -.5);
    const nH = Math.round(70 * (1 - ease(rentang(t, S('v2') + .4, S('v2') + 5.2)))); kalender(t < S('r2') - .3 ? nH : 70);
    pegang.visible = true; R.hands = [V(-.3, 1.42, .66), V(.3, 1.42, .66)];
    if (t > S('r2') && t < S('r2') + 1.2) R.hands[1] = V(.26, 1.75 - Math.abs(Math.sin((t - S('r2')) * 7.8)) * .22, .82);
    if (t > S('r2') + 3.5 && t < S('h2') - .4) { R.hands[1] = V(.75, 2.1, .45); R.hands[0] = V(-.12, 1.42, .68); R.face.brow = .6; }
    const masuk = ease(rentang(t, S('h2') - 1.4, S('h2'))); if (t < S('h2') - 1.4) hendra.g.visible = false; else { hendra.g.position.x = mix(5.2, 1.9, masuk); hendra.g.position.z = 1.7; if (masuk < 1) jalan(H, masuk * 11, 1 - ease((masuk - .8) / .2)); }
    kopi.visible = hendra.g.visible; const seruput = t < S('h2') + .2 || (t > E('h2') - .6); H.hands[0] = seruput ? V(-.12, 2.1, .62) : V(-.35, 1.5, .55);
    if (t > S('h2') && t < E('h2')) { H.hands[1] = V(.72, 2.05 + Math.sin(t * 5) * .12, .4); H.face.brow = .7; H.face.laugh = t > S('h2') + 9; }
    sh(B.v2, S('v2') + .4, (k) => shot([[1.5, 3.2, 12], [0, 1.4, 0]], [[.8, 2.8, 10], [0, 1.5, 1]], k));
    sh(S('v2') + .4, S('v2') + 5.4, (k) => shot([[K - .6, 2.1, 5.6], [K - .6, 1.75, -2]], [[K - .6, 2.0, 3.8], [K - .6, 1.75, -2]], k));
    sh(S('v2') + 5.4, S('r2') - .2, (k) => shot([[-6, 3.5, 7], [-3, .4, -2]], [[2, 2.6, 6], [1, .4, -2]], k));
    sh(S('r2') - .2, S('r2') + 3.5, (k) => dekat(raka, k, 5.6, -20, 2.2, 1.65));
    sh(S('r2') + 3.5, S('h2') - 1.4, (k) => dekat(raka, k, 7.6, 12, 2.5, 1.9));
    sh(S('h2') - 1.4, S('h2') + 4.5, (k) => shot([[1.3, 2.9, 12.4], [1.0, 1.7, 1.6]], [[1.0, 2.6, 10.6], [1.1, 1.8, 1.6]], k));
    sh(S('h2') + 4.5, S('h2') + 9.5, (k) => dekat(hendra, k, 6.2, -12, 2.4, 2.0));
    sh(S('h2') + 9.5, B.v3, (k) => shot([[-1.8, 2.8, 11], [1.0, 1.7, 1.7]], [[-.9, 2.6, 10], [1.0, 1.8, 1.7]], k));
  } else if (t < B.v4) { // ---------- persiapan lahan ----------
    suasana = 'pagi'; tahapF = 0; alas = false;
    if (t < S('r3') - .3) { tahapV = 0; pakaiMulsa = false; [0, 2, 3].forEach((i, j) => { const o = WG[i], P = Ws[i]; taruh(o, [-2.2, 2.2, -4.4][j], [-.6, -2.2, -3.4][j], [.5, -.6, .3][j]); const a = Math.max(0, Math.sin(t * 4.5 + j * 2)); P.tilt = .22 + (1 - a) * .22; P.hands = [V(-.12, 1.0 + a * .75, .62), V(.14, 1.18 + a * .75, .55)]; cangkulW[j].visible = true; });
      taruh(hendra, .9, 1.2, -.3); H.hands[1] = V(.75, 2.0, .4);
      sh(B.v3, S('v3') + 2.0, (k) => shot([[0, 13, 13], [0, 0, -5]], [[0, 8, 11], [0, .4, -3]], k));
      sh(S('v3') + 2.0, S('r3') - .3, (k) => shot([[4.5, 2.4, 6.5], [-.5, 1.1, -1.5]], [[1.5, 2.0, 5.8], [-1.4, 1.1, -1.6]], k));
    } else if (t < S('h3') - .3) { tahapV = 0; pakaiMulsa = false;
      taruh(raka, -.35, 1.15, -.35); sensor.visible = true; drone.visible = true; phone.visible = t > S('r3') - .1;
      const jongkok = t < S('r3') + 2.6; R.tilt = jongkok ? .35 : 0; R.hx = jongkok ? .15 : 0; R.bob = jongkok ? -.22 : R.bob; R.hands = jongkok ? [V(-.5, .9, .4), V(-.1, 1.15, .6)] : [V(-.5, 1.1, .2), V(.18, 1.75, .6)]; if (t > S('r3') + 7) { R.hands[0] = V(-.8, 2.2, .3); R.hy = .2; R.face.brow = .6; }
      drone.position.set(mix(-3, 2.4, rentang(t, S('r3'), S('h3'))), 3.7 + Math.sin(t * 2) * .18, -1.5); drone.rotation.z = Math.sin(t * 1.7) * .06;
      sh(S('r3') - .3, S('r3') + 2.6, (k) => shot([[1.6, 2.0, 6.2], [-.6, 1.25, 1]], [[.8, 1.8, 5.2], [-.65, 1.15, 1]], k));
      sh(S('r3') + 2.6, S('r3') + 6.4, (k) => dekat(raka, k, 6.2, 24, 2.5, 1.85));
      sh(S('r3') + 6.4, S('h3') - .3, (k) => shot([[2, 3.2, 10], [0, 2.3, -1]], [[-.5, 2.8, 9], [.5, 2.4, -1]], k));
    } else if (t < S('r4') - .25) { tahapV = t > S('h3') + 4 ? .03 : 0; pakaiMulsa = t > S('h3') + 4; const m = rentang(t, S('h3'), S('h3') + 4);
      if (!pakaiMulsa) { bentang.position.set(0, .95, mix(-1.6, .9, ease(m))); taruh(hendra, -1.75, bentang.position.z, .9); taruh(WG[3], 1.75, bentang.position.z, -.9); H.hands[1] = V(.15, 1.05, .6); H.hands[0] = V(-.15, 1.05, .6); Ws[3].hands = [V(-.15, 1.05, .6), V(.15, 1.05, .6)]; H.tilt = Ws[3].tilt = .15; jalan(H, t * 6, .6); jalan(Ws[3], t * 6 + 1, .6); }
      else { taruh(hendra, .2, 1.3, -.15); baki.visible = true; baki.position.set(1.35, 0, 1.1); H.hands = [V(-.5, 1.2, .25), V(.8, 1.9, .45)]; [0, 1, 4].forEach((i, j) => { taruh(WG[i], [-2.2, 2.2, -4.4][j], [-1, -2.4, -.6][j], [.4, -.5, .6][j]); const P = Ws[i], a = Math.abs(Math.sin(t * 2.4 + j)); P.tilt = .3 + a * .15; P.bob -= .2; P.hands = [V(-.2, .95 - a * .15, .65), V(.2, .95 - a * .15, .65)]; }); }
      sh(S('h3') - .3, S('h3') + 4, (k) => shot([[2.4, 4.4, 8.4], [0, .8, -.4]], [[1.4, 3.6, 7.4], [0, .8, .2]], k));
      sh(S('h3') + 4, S('r4') - .25, (k) => shot([[-1.5, 5.4, 10], [.2, .6, -.8]], [[1.8, 3.6, 7.6], [.2, .8, 0]], k));
    } else { tahapV = .04; taruh(raka, .1, 1.6, .05); taruh(hendra, -1.9, .4, .4); phone.visible = true; const bunyi = t > E('r4') - 1.4; [0, 1, 2, 4].forEach((i, j) => { taruh(WG[i], [-3.4, 2.0, 3.5, -.8][j], [-.8, -.4, -1.4, -2.2][j], [.35, -.3, -.5, .1][j]); const P = Ws[i]; P.hands[1] = bunyi ? V(.3, 2.3 + Math.sin(t * 14 + j) * .08, .4) : V(.2, 1.6, .55); P.face.laugh = bunyi; P.face.open = bunyi ? .6 : 0; P.bob += bunyi ? Math.abs(Math.sin(t * 9 + j)) * .1 : 0; });
      R.hands = [V(-.5, 1.1, .2), V(.16, 1.72, .66)]; if (bunyi) { R.hands = [V(-.8, 2.2, .3), V(.5, 2.3 + Math.sin(t * 13) * .07, .45)]; R.face.laugh = true; H.hands[1] = V(.6, 2.2, .4); }
      sh(S('r4') - .25, S('r4') + 2.6, (k) => dekat(raka, k, 6.4, 14, 2.5, 1.9));
      sh(S('r4') + 2.6, B.v4, (k) => shot([[2.5, 3.4, 11], [0, 1.4, 0]], [[-1, 4.4, 13], [0, 1.2, -.5]], k)); }
  } else if (t < B.r6) { // ---------- detik-detik kritis ----------
    const g = rentang(t, B.v4, S('v4') + 5); tahapV = t < B.h4 ? mix(.25, .9, g) : 1; tahapF = t < B.h4 ? mix(.34, .58, g) : .88; alas = t > S('h4') + 2.2;
    if (t < B.h4) { taruh(raka, -.2, 2.0, .2); taruh(hendra, 2.6, 1.4, -.5); R.tilt = .28; R.hx = .2; R.hands[1] = V(.3, 1.3, .7); R.face.brow = .6;
      sh(B.v4, S('v4') + 3.6, (k) => shot([[-1.2, 2.2, 3.4], [-2.55, .3, .25]], [[-1.7, 1.4, 2.4], [-2.6, .35, .3]], k));
      sh(S('v4') + 3.6, B.h4, (k) => shot([[3, 6, 10], [0, .3, -4]], [[-2, 5, 9], [0, .3, -4]], k)); }
    else if (t < B.r5) { taruh(hendra, -.35, 1.0, -.55); taruh(raka, 1.7, 1.4, -.5); const a = t < S('h4') + 4.5; H.tilt = a ? .42 : 0; H.bob -= a ? .18 : 0; H.hx = a ? .15 : 0; H.hands = a ? [V(-.35, .92, .72), V(.2, .95 + Math.sin(t * 5) * .06, .75)] : [V(-.5, 1.2, .2), V(.3, 2.15, .55)]; if (!a) H.face.brow = .6;
      pegang.visible = true; pegang.position.set(-1.05, .34, 1.5); pegang.rotation.set(0, .4, 0); alasJerami.visible = true; for (const j of [0]) irisan[j].visible = false;
      sh(B.h4, S('h4') + 4.5, (k) => shot([[-2.9, 2.8, 7.6], [-.7, 1.15, 1.2]], [[-2.4, 2.4, 6.4], [-.75, 1.0, 1.3]], k));
      sh(S('h4') + 4.5, B.r5, (k) => dekat(hendra, k, 6.4, 8, 2.35, 1.9)); }
    else if (t < B.v5) { taruh(raka, -.1, 1.6, .08); taruh(hendra, 2.7, .8, -.55); const putar = ease(rentang(t, S('r5') + .4, S('r5') + 2.4)); pegangPucat.visible = true; R.hands = [V(-.34, 1.45 + Math.sin(putar * Math.PI) * .18, .66), V(.34, 1.45 - Math.sin(putar * Math.PI) * .18, .66)]; R.face.brow = t < S('r5') + 3.5 ? -.1 : .4; R.face.sedih = t > S('r5') + 2 && t < S('r5') + 4; if (t > S('r5') + 4.4) { R.face.laugh = t > E('r5') - 1; R.hands = [V(-.34, 1.45, .66), V(.72, 2.0 + Math.sin(t * 5) * .08, .4)]; } H.hands[1] = V(.2, 1.9, .55); H.hx = Math.sin(t * 3) * .07;
      sh(B.r5, S('r5') + 4.4, (k) => dekat(raka, k, 4.8, -8, 2.0, 1.55));
      sh(S('r5') + 4.4, B.v5, (k) => dekat(raka, k, 6.8, 20, 2.5, 1.9)); }
    else { suasana = 'hujan'; air = true; kabut = [16, 60]; hujan.visible = true; const gali = t > S('v5') + 3.8;
      taruh(raka, .55, .9, -.9); cangkulH.visible = true; const a = gali ? Math.max(0, Math.sin(t * 5)) : .2; R.tilt = .22 + (1 - a) * .22; R.hands = [V(-.12, 1.0 + a * .75, .62), V(.14, 1.18 + a * .75, .55)]; R.face.brow = .9; R.face.keringat = true;
      taruh(hendra, -1.6, 2.4, .45); H.face.sedih = true; H.hands = [V(-.6, 2.2, .35), V(.6, 2.2, .35)];
      sh(B.v5, S('v5') + 3.8, (k) => shot([[4, 6.5, 11], [0, 1, -3]], [[1.5, 4.5, 9], [0, 1, -1]], k));
      sh(S('v5') + 3.8, B.r6, (k) => shot([[-2.4, 2.4, 6.4], [.3, 1.1, .8]], [[-1.4, 2.0, 5.2], [.6, 1.0, .8]], k)); }
  } else if (t < B.h5) { // ---------- tes manis ----------
    suasana = 'siang'; taruh(raka, -.1, 1.8, .05); taruh(hendra, 2.5, 1.0, -.5);
    const meja = [pegang]; pegang.visible = true; brix.visible = true; const intip = t > S('r6') - .4 && t < S('r6') + 1.9; R.hands = intip ? [V(-.4, 1.4, .6), V(.18, 2.18, .68)] : [V(-.34, 1.45, .66), V(.8, 2.2 + Math.sin(t * 8) * .1, .35)]; R.face.laugh = !intip; R.face.open = .5; H.hands = [V(-.5, 1.2, .2), V(.7, 2.0, .45)]; H.face.laugh = t > S('r6') + 2;
    sh(B.r6, S('r6') - .1, (k) => shot([[.9, 1.9, 5.6], [-.3, .8, 2.4]], [[.3, 1.7, 4.4], [-.4, .7, 2.5]], k));
    sh(S('r6') - .1, B.h5, (k) => dekat(raka, k, 5.6, 12, 2.4, 1.85));
  } else if (t < B.v6) { // ---------- truk datang ----------
    suasana = 'pagi'; const m = ease(rentang(t, B.h5, B.h5 + 2.6));
    [[trukA, 10.5, 2.0], [trukB, 11.6, -1.4], [trukC, 12.8, -4.8]].forEach(([tr, x, z], i) => { tr.g.visible = true; tr.muatan.visible = t > B.h5 + 1.2; tr.g.position.set(x + (1 - m) * 10, 0, z); tr.g.rotation.y = Math.PI; tr.roda.forEach((r) => (r.rotation.z = (1 - m) * 25)); });
    taruh(hendra, 6.6, 3.6, -.25); papanJalan.visible = true; H.hands = [V(-.22, 1.55, .6), V(.7, 2.0 + Math.sin(t * 6) * .08, .4)]; H.face.laugh = t > S('h5') + 2.2;
    [2, 3].forEach((i, j) => { taruh(WG[i], 8.3 + j * 1.1, 3.4 - j * .8, -.9); const P = Ws[i]; P.hands = [V(-.3, 1.4, .65), V(.3, 1.4, .65)]; jalan(P, t * 5 + j, .8); }); irisan[0].visible = false;
    sh(B.h5, S('h5') + 1.8, (k) => { hendra.g.visible = papanJalan.visible = false; WG[2].g.visible = WG[3].g.visible = false; shot([[1.5, 7.5, 13], [12, .9, -1.6]], [[3.5, 5.5, 10], [11.2, 1.0, -1.4]], k); });
    sh(S('h5') + 1.8, B.v6, (k) => dekat(hendra, k, 6.8, -16, 2.5, 2.0));
  } else if (t < B.o1) { // ---------- ke pasar ----------
    const keP = S('v6') + 3.4;
    if (t < keP) { suasana = 'siang'; const m = rentang(t, B.v6, keP); [[trukA, 0], [trukB, -5.2], [trukC, -10.4]].forEach(([tr, dx]) => { tr.g.visible = true; tr.muatan.visible = true; tr.g.position.set(-7 + dx + m * 20, Math.abs(Math.sin(t * 11 + dx)) * .025, JZ); tr.g.rotation.y = 0; tr.roda.forEach((r) => (r.rotation.z = -t * 12)); });
      sh(B.v6, keP, (k) => shot([[2, 3.2, JZ + 12], [-2, 1.2, JZ]], [[10, 4.5, JZ + 11], [6, 1.2, JZ]], k)); matahari = [7, 13, JZ + 10]; }
    else { suasana = 'sore'; trukA.g.visible = true; trukA.g.position.set(MX - 6.2, 0, 1.6); trukA.g.rotation.y = -.5; trukA.muatan.visible = true;
      [0, 1, 2, 3, 4, 5].forEach((i) => { const o = WG[i], P = Ws[i]; taruh(o, MX - 3.6 + i * 1.45, [.1, -.6, .4, -.3, .6, -.4][i], Math.PI + Math.sin(i * 3) * .5); if (i % 2) o.g.rotation.y = Math.sin(i) * .4; P.hands[1] = V(.4, 1.7 + Math.max(0, Math.sin(t * 5 + i * 2)) * .6, .5); P.face.laugh = i % 2 === 1; P.face.open = .4; P.bob += Math.abs(Math.sin(t * 5 + i)) * .03; });
      sh(keP, B.o1, (k) => shot([[MX + 6, 6.4, 17], [MX - .6, 2.0, -1.5]], [[MX - .5, 4.6, 14], [MX - .2, 2.1, -2]], k)); matahari = [MX + 5, 12, 9]; }
  } else { // ---------- buka puasa & ajakan ----------
    suasana = 'malam'; kabut = [30, 90]; matahari = [BUKA_X + 5, 11, 10];
    taruh(raka, BUKA_X - .95, 0, .18); taruh(hendra, BUKA_X + 1.05, 0, -.2); raka.g.position.y = hendra.g.position.y = -.42;
    for (const [o, P, i] of [[raka, R, 0], [hendra, H, 1]]) { P.feet = [{ x: -.24, y: .44, z: .45 }, { x: .24, y: .44, z: .45 }]; irisan[i].visible = true; const gigit = (Math.sin(t * 1.9 + i * 2.5) > .45); P.hands = [V(-.4, 1.35, .6), gigit ? V(.12, 2.05, .62) : V(.35, 1.5, .62)]; }
    if (t > S('o1') && t < E('o1')) { H.hands[0] = V(-.75, 2.0, .45); H.face.brow = .6; }
    if (t > E('o2') - 1.6 && t < S('o3')) { R.hands[0] = V(-.75, 2.15, .45); R.face.laugh = true; H.face.laugh = true; }
    if (t > S('o3')) { R.hands[0] = V(-.72, 1.9 + Math.sin(t * 5) * .1, .5); R.face.brow = .6; }
    if (t > E('o3') - .4) { R.hands = [V(-.7, 2.15, .5), V(.7, 2.15, .5)]; H.hands = [V(-.7, 2.15, .5), V(.7, 2.15, .5)]; R.face.laugh = H.face.laugh = true; irisan.forEach((s) => (s.visible = false)); }
    sh(B.o1, S('o1'), (k) => shot([[BUKA_X + 3, 5.5, 13], [BUKA_X, 2.6, -3]], [[BUKA_X + 1, 3.2, 9.5], [BUKA_X, 1.6, 0]], k));
    sh(S('o1'), S('o2') - .2, (k) => dekat(hendra, k, 6.4, -14, 2.5, 1.9));
    sh(S('o2') - .2, S('o3') - .3, (k) => dekat(raka, k, 6.4, 14, 2.5, 1.9));
    sh(S('o3') - .3, DUR + 1, (k) => shot([[BUKA_X, 2.8, 10.4], [BUKA_X, 1.65, 0]], [[BUKA_X - .6, 3.0, 11.4], [BUKA_X, 1.7, 0]], k));
  }
  langit(suasana); tanam(tahapV, tahapF, alas); mulsa.visible = pakaiMulsa; parit.forEach((p) => (p.visible = air)); buah.visible = buahT.visible = tahapF > 0; jerami.visible = alas;
  texAir.offset.y = -(t * .3) % 1; tanahMat.color.set(air ? '#a89888' : '#ffffff');
  if (hujan.visible) titikH.forEach(([x, y, z], i) => pasang(hujan, i, x, (y - t * 11 % 9 + 18) % 9, z, 0, 0, .12));
  // mulut mengikuti suara, lalu pose
  const who = bicara(t);
  for (const [nm, P] of [['raka', R], ['hendra', H]]) if (who === nm) { P.face.open = clamp(.12 + env(t) * .85); P.face.laugh = false; P.hy += Math.sin(t * 2.1) * .04; }
  const kunci = cut ? String(cut.a) : ''; const reset = kunci !== kunciLama || t < tLama || t - tLama > .1, dt = Math.min(1 / 30, Math.max(0, t - tLama)); kunciLama = kunci; tLama = t;
  for (const [nm, o, P] of [['r', raka, R], ['h', hendra, H], ...WG.map((o, i) => ['w' + i, o, Ws[i]])]) { if (!o.g.visible) continue; P.hands = P.hands.map((h, j) => halus(nm + j, h, dt, reset)); P.hy = halus(nm + 'y', P.hy, dt, reset); P.hx = halus(nm + 'x', P.hx, dt, reset); o.pose(P); }
  // benda yang dipegang
  const tengah = (o, P) => tangan(o, 0, P).add(tangan(o, 1, P)).multiplyScalar(.5);
  if (spidol.visible) { spidol.position.copy(tangan(raka, 1, R)).add(V(0, .06, t < S('h1') + 2.2 ? -.12 : .12)); spidol.rotation.set(-.3, 0, -.4); }
  if (cangkulH.visible) { const o = t < B.v2 ? hendra : raka, P = t < B.v2 ? H : R; if (t < B.v2) { cangkulH.position.copy(tangan(o, 1, P)).add(V(-.1, .18, -.1)); cangkulH.rotation.set(-.5, 0, .35); } else { cangkulH.position.copy(tengah(o, P)).add(V(-.25, -.2, .1)); cangkulH.rotation.set(0, o.g.rotation.y, 0); cangkulH.rotateX(2.3 - Math.max(0, Math.sin(t * 5)) * 1.1); } }
  cangkulW.forEach((c, j) => { if (!c.visible) return; const i = [0, 2, 3][j], o = WG[i]; c.position.copy(tengah(o, Ws[i])); c.rotation.set(0, o.g.rotation.y, 0); c.rotateX(2.4 - Math.max(0, Math.sin(t * 4.5 + j * 2)) * 1.1); c.position.y -= .15; });
  if (phone.visible) { phone.position.copy(R.hands[1]).add(V(0, .16, .1)); }
  if (pegang.visible && !(t >= B.h4 && t < B.r5) && !(t >= B.r6 && t < S('r6') - .1)) { pegang.position.copy(tengah(raka, R)).add(V(0, .06, .04)); pegang.rotation.set(0, .3, 0); }
  if (t >= B.r6 && t < B.h5) { // belahan merah untuk uji manis
    const dkt = t < S('r6') - .1; pegang.visible = false; if (!brix.userData.b) { brix.userData.b = [belahan(scene, .36), belahan(scene, .36)]; } }
  (brix.userData.b || []).forEach((h, i) => { h.visible = t >= B.r6 && t < B.h5; if (!h.visible) return; if (t < S('r6') - .1) { h.position.set(-.75 + i * .75, .62, 2.6); h.rotation.set(.75, i, 0); } else { h.position.set(i ? .55 : -.5, i ? -5 : 1.06, 2.42); h.rotation.set(.9, 0, 0); } });
  if (brix.visible) { brix.position.copy(tangan(raka, 1, R)).add(V(-.16, .03, .12)); brix.rotation.set(0, 0, -.15); if (t < S('r6') - .1) brix.position.set(.5, .5, 3.0); }
  if (pegangPucat.visible) { pegangPucat.position.copy(tengah(raka, R)).add(V(0, .06, .04)); const p = ease(rentang(t, S('r5') + .4, S('r5') + 2.4)); pegangPucat.rotation.set(mix(-Math.PI, -.2, p), .2, 0); if (t > S('r5') + 4.4) pegangPucat.rotation.set(0, .3, 0); }
  if (kopi.visible) { kopi.position.copy(tangan(hendra, 0, H)).add(V(0, .08, .1)); }
  if (papanJalan.visible) { papanJalan.position.copy(tangan(hendra, 0, H)).add(V(.04, .08, .14)); papanJalan.rotation.set(-.1, hendra.g.rotation.y, 0); }
  irisan.forEach((s, i) => { if (!s.visible) return; const o = i ? hendra : raka; s.position.copy(tangan(o, 1, i ? H : R)).add(V(0, .16, .14)); s.rotation.set(0, o.g.rotation.y, 0); });
  baling.forEach((b, i) => (b.rotation.y = t * 40 + i)); lampu.visible = Math.sin(t * 9) > -.3;
  clouds.forEach((c, j) => c.position.set(cam.position.x - 24 + j * 14 + (t * .2) % 14, 17 + (j % 2) * 2, (t >= B.v6 && t < S('v6') + 3.4 ? JZ : 0) - 45));
  sun.position.set(...matahari); sun.target.position.set(matahari[0] - 7, 0, matahari[2] - 10); sun.target.updateMatrixWorld();
  scene.fog.near = kabut[0]; scene.fog.far = kabut[1];
  if (cut) cut.fn();
  if (cam.position.y > 7) { scene.fog.near = 60; scene.fog.far = 180; }
  renderer.render(scene, cam);
}
window.CERITA = { S, E, DUR, B };
