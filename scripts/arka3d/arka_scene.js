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

// ---------- tokoh ----------
const UP = new THREE.Vector3(0, 1, 0), V = (x, y, z) => new THREE.Vector3(x, y, z);
const LW = .022;
const clamp = (v) => Math.max(0, Math.min(1, v)), ease = (k) => { k = clamp(k); return k * k * (3 - 2 * k); }, mix = (a, b, k) => a + (b - a) * k;
const rbox = (w, h, d, r = .04) => new RoundedBoxGeometry(w, h, d, 4, r);
const cap3 = (r, l) => new THREE.CapsuleGeometry(r, l, 8, 20);
const lathe = (pts, from = 0, len = Math.PI * 2) => new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(p[0], p[1])), 56, from, len);
const smooth = (pts) => new THREE.SplineCurve(pts.map((p) => new THREE.Vector2(p[0], p[1]))).getPoints(36).map((v) => [Math.max(0, v.x), v.y]);
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x, t }; }
function segment(parent, r, material) { const m = mesh(new THREE.CylinderGeometry(1, 1, 1, 20, 1, true), material, parent); m.scale.set(r, 1, r); m.add(new THREE.Mesh(m.geometry, ink(LW))); return m; }
function setSeg(m, a, b) { const d = b.clone().sub(a), L = d.length(); m.position.copy(a).addScaledVector(d, .5); m.scale.y = L; m.quaternion.setFromUnitVectors(UP, d.normalize()); }
function ik(S, T, a, b, pole) {
  const d = T.clone().sub(S), dir = d.clone().normalize(), L = Math.min(Math.max(d.length(), Math.abs(a - b) + .001), a + b - .001);
  const ca = (a * a + L * L - b * b) / (2 * a * L), perp = pole.clone().addScaledVector(dir, -pole.dot(dir)).normalize();
  return [S.clone().addScaledVector(dir, a * ca).addScaledVector(perp, a * Math.sqrt(Math.max(0, 1 - ca * ca))), S.clone().addScaledVector(dir, L)];
}

let seed2 = 3; const clouds = []; for (let i = 0; i < 4; i++) { const g = grp(scene, -16 + i * 10, 12, -30); for (let k = 0; k < 4; k++) { const c = mesh(sph(1 + (k % 2) * .4, 14), new THREE.MeshBasicMaterial({ color: '#ffffff' }), g, k * 1.3, (k % 3) * .2, 0); c.castShadow = false; } clouds.push(g); }
scene.add(sun.target);
// ---------- Lapak Kecil Arka, Episode 1 ----------
const { BARIS, ADEGAN, DURASI: DUR, TUMPAH } = window.DATA;
const S = (k) => BARIS[k].s, E = (k) => BARIS[k].e;
const kedip = (t, off) => { const k = (t + off) % 3.1; return k < .16 ? Math.sin(k / .16 * Math.PI) : 0; };
const env = (t) => window.ENV ? clamp((window.ENV[Math.round(t * 30)] || 0) * 1.5) : 0;
const bicara = (t) => Object.values(BARIS).find((b) => t >= b.s - .02 && t <= b.e && b.w.some(([, a, z]) => t >= a - .04 && t <= z + .04))?.who;
const toon = (o) => new THREE.MeshToonMaterial({ gradientMap: grad, ...o });
const hemi = scene.children.find((o) => o.isHemisphereLight);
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
const kaos = canvasTex(512, 512, (x, w, h) => { x.fillStyle = '#d6453b'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,.85)'; for (let y = 60; y < h; y += 110) x.fillRect(0, y, w, 26); }).t;
const T = {
  arka: orang({ baju: '#d6453b', motif: kaos, celana: '#3a5a8a', pendek: true, gaya: 'jambul', anak: true, skala: .74, sepatu: '#2f6fb0' }),
  bimo: orang({ baju: '#f2b632', celana: '#5a6a44', pendek: true, gaya: 'poni', anak: true, skala: .72, sepatu: '#7a4a28' }),
  rani: orang({ baju: '#2fa59a', rok: '#6a4a8a', celana: '#6a4a8a', gaya: 'panjang', lentik: true, skala: .96, sepatu: '#c0392b', lengan: true }),
  kumis: orang({ baju: '#8a7a54', celana: '#3a3a40', topi: 'peci', kumis: 1.35, tebal: true, lengan: true, sepatu: '#2a2016' }),
  didi: orang({ baju: '#2f8f4a', celana: '#2a2d3a', rompi: '#1f6a34', topi: 'helm', warnaTopi: '#2f8f4a', lengan: true }),
  mandor: orang({ baju: '#6a7a8a', celana: '#4a3a2a', rompi: '#ff8a1e', topi: 'helm', warnaTopi: '#f4f4f0', kumis: .85, skala: 1.04, lengan: true }),
  kuli1: orang({ baju: '#4a6a9a', celana: '#3a3a40', rompi: '#c8e82a', topi: 'helm', warnaTopi: '#ffd23a', skala: .98 }),
  kuli2: orang({ baju: '#9a5a4a', celana: '#3a3a40', rompi: '#c8e82a', topi: 'helm', warnaTopi: '#ffd23a', skala: .95 }),
  kuli3: orang({ baju: '#5a7a5a', celana: '#3a3a40', rompi: '#ff8a1e', topi: 'helm', warnaTopi: '#e0453b', skala: .97 }),
};
const nodaMat = new THREE.MeshBasicMaterial({ color: '#6a3f1e', transparent: true, opacity: .8 });
const noda = T.arka.legs.map((l) => [[0, .36, .105, .05], [.05, .27, .1, .034], [-.05, .43, .095, .028]].map(([x, y, z, r]) => { const m = mesh(sph(r, 10), nodaMat, l.boot, x, y, z); m.scale.z = .35; return m; })).flat();
const tintaTangan = [0, 1, 2].map((i) => mesh(sph(.024, 8), '#17171b', T.arka.arms[1].hand, -.03 + i * .035, -.03 - i * .02, .09));

// ---------- tulisan ----------
function papan(baris, w, h, latar, warna = '#17171b', px = 90) { const t = canvasTex(1024, Math.round(1024 * h / w), (x, cw, ch) => { x.fillStyle = latar; x.fillRect(0, 0, cw, ch); x.strokeStyle = '#17171b'; x.lineWidth = 18; x.strokeRect(0, 0, cw, ch); x.fillStyle = warna; x.textAlign = 'center'; x.textBaseline = 'middle'; baris.forEach((l, i) => { let s = px; do { x.font = 'bold ' + s + 'px sans-serif'; s -= 4; } while (x.measureText(l).width > cw - 70); x.fillText(l, cw / 2, ch * (i + .5) / baris.length + 4); }); }).t; return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t })); }
const pasangPapan = (p, induk, x, y, z) => { p.position.set(x, y, z); induk.add(p); return p; };

// ---------- set 1: kamar kontrakan (subuh) ----------
const KZ = 100, kamar = grp(scene, 0, 0, KZ);
const ubin = tekstur(512, 512, (x, w, h) => { x.fillStyle = '#b98a5e'; x.fillRect(0, 0, w, h); bercak(x, w, h, ['rgba(90,55,30,.25)', 'rgba(230,190,140,.25)'], 90, 8, 40); x.strokeStyle = 'rgba(60,35,18,.45)'; x.lineWidth = 6; for (let i = 0; i <= w; i += 128) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.moveTo(0, i); x.lineTo(w, i); x.stroke(); } }, 8, 8);
mesh(box(14, .2, 14), toon({ map: ubin }), kamar, 0, -.08, 0);
mesh(box(14, 8, .3), '#8fb0a8', kamar, 0, 4, -3.2); mesh(box(.3, 8, 14), '#82a098', kamar, -5.2, 4, 3); mesh(box(.3, 8, 14), '#82a098', kamar, 5.2, 4, 3);
mesh(box(2.2, 1.9, .12), '#6a4224', kamar, 1.9, 3.1, -3.0, .03); mesh(box(1.9, 1.6, .06), new THREE.MeshBasicMaterial({ color: '#4a5a9a' }), kamar, 1.9, 3.1, -2.93); mesh(box(1.9, .5, .02), new THREE.MeshBasicMaterial({ color: '#f2a35a' }), kamar, 1.9, 2.55, -2.89);
for (const d of [-.0]) { mesh(box(.08, 1.6, .05), '#6a4224', kamar, 1.9, 3.1, -2.86); mesh(box(1.9, .08, .05), '#6a4224', kamar, 1.9, 3.1, -2.86); }
pasangPapan(papan(['JADWAL', 'NABUNG'], 1.1, 1.0, '#f4ead0', '#4a3016', 220), kamar, -1.9, 2.9, -3.03);
mesh(rbox(2.6, .14, 1.9, .06), '#c95a4a', kamar, -3.0, .09, -1.6, .018); mesh(rbox(.9, .24, .6, .1), '#f4f4f0', kamar, -3.5, .25, -2.0, .018);
const kipas = grp(kamar, 3.6, 0, -1.6); mesh(cyl(.45, .55, .1, 24), '#d8d8e0', kipas, 0, .06, 0, .018); mesh(cyl(.06, .06, 1.7, 10), '#d8d8e0', kipas, 0, .9, 0, .014); const kepalaKipas = grp(kipas, 0, 1.85, 0); const baling = grp(kepalaKipas, 0, 0, .14); for (let i = 0; i < 3; i++) { const b = mesh(sph(.22, 16), '#8ec8e8', baling, Math.sin(i * 2.09) * .26, Math.cos(i * 2.09) * .26, 0, .01); b.scale.set(.8, 1.15, .12); b.rotation.z = -i * 2.09; } const rk = mesh(new THREE.TorusGeometry(.56, .025, 8, 48), '#c8ccd2', kepalaKipas, 0, 0, .18, .006); mesh(sph(.2, 16), '#d8d8e0', kepalaKipas, 0, 0, -.06, .012);
// meja pendek, celengan, koin, uang, buku
mesh(rbox(2.5, .1, 1.3, .04), '#a9733a', kamar, 0, .68, 1.0, .018); for (const [x, z] of [[-1.1, .45], [1.1, .45], [-1.1, 1.55], [1.1, 1.55]]) mesh(box(.1, .65, .1), '#7a4c22', kamar, x, .33, z, .012);
const celengan = grp(kamar, -.72, .73, .95); mesh(sph(.3, 28), '#e0453b', celengan, 0, .3, 0, .018).scale.set(1.1, 1, 1); mesh(sph(.17, 24), '#e0453b', celengan, .18, .62, .06, .014); const paruh = mesh(new THREE.ConeGeometry(.055, .14, 12), '#ffb02e', celengan, .33, .6, .14, .008); paruh.rotation.set(0, 0, -1.6); for (let i = 0; i < 3; i++) mesh(sph(.05, 10), '#ff6a5a', celengan, .1 + i * .06, .8 - Math.abs(i - 1) * .03, .06, .008); for (const d of [-1, 1]) mesh(sph(.024, 8), '#17171b', celengan, .22 + d * .06, .66, .21);
for (const [r, y] of [[.7, .34], [-.5, .27]]) { const lakban = mesh(box(.42, .1, .02), '#c9a866', celengan, -.02, y, .31, .008); lakban.rotation.z = r; }
for (let i = 0; i < 5; i++) { const l = mesh(box(.012, .09, .012), '#3a0d08', celengan, -.16 + i * .035, .45 - (i % 2) * .045, .31); l.rotation.z = i % 2 ? .7 : -.7; }
const koin = (induk, x, y, z) => { const k = mesh(cyl(.085, .085, .03, 20), '#d8b04a', induk, x, y, z, .008); return k; };
for (let i = 0; i < 5; i++) for (let j = 0; j <= (i * 3) % 4; j++) koin(kamar, -.12 + i * .19, .75 + j * .031, 1.32);
const koinJatuh = [0, 1, 2].map(() => koin(kamar, 0, -5, 0));
for (let i = 0; i < 7; i++) { const u = mesh(box(.52, .006, .25), ['#7ab6d8', '#d88a9a', '#8ac890', '#c8a0d8'][i % 4], kamar, .72 + (i % 3) * .03, .736 + i * .007, .9 + (i % 2) * .05, .006); u.rotation.y = (i - 3) * .12; }
const buku = grp(kamar, -.05, .745, .72); mesh(box(.86, .04, .6), '#3a5a9a', buku, 0, 0, 0, .01);
{ const p = papan(['ES TEH 3RB', 'gula 6000  cup 8000', 'teh 5000  es 7000', 'JANGAN LUPA ES BATU!'], .8, .55, '#fbf6e6', '#22306a', 100); p.rotation.x = -Math.PI / 2; pasangPapan(p, buku, 0, .025, 0); }
const termos = (induk) => { const g = grp(induk); mesh(cyl(.17, .17, .62, 24), '#3a7ac0', g, 0, 0, 0, .016); mesh(cyl(.12, .14, .12, 20), '#e8e8ee', g, 0, .37, 0, .012); mesh(new THREE.TorusGeometry(.15, .028, 8, 24, Math.PI), '#e8e8ee', g, .17, 0, 0, .008).rotation.z = -Math.PI / 2; return g; };
const termosBimo = termos(T.bimo.g);

// ---------- set 2 & 3: Gang Mawar dan mulut gang ----------
const semen = tekstur(512, 512, (x, w, h) => { x.fillStyle = '#b9b3a6'; x.fillRect(0, 0, w, h); bercak(x, w, h, ['rgba(90,85,75,.22)', 'rgba(230,226,214,.3)'], 160, 5, 34); x.strokeStyle = 'rgba(80,74,64,.35)'; x.lineWidth = 5; for (let i = 0; i <= w; i += 256) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); } }, 24, 4);
function rumahGang(x, z, cat, atap, lebar = 3.6, ry = 0) { const g = grp(scene, x, 0, z); g.rotation.y = ry; mesh(box(lebar, 3.1, 2), cat, g, 0, 1.55, -1, .04); const a = mesh(box(lebar + .25, .14, 2.7), atap, g, 0, 3.3, -.75, .03); a.rotation.x = .24; mesh(box(.85, 1.9, .08), '#6a4224', g, -lebar * .22, .95, .03, .03); mesh(box(1.1, .9, .08), '#8ec8e8', g, lebar * .22, 1.75, .03, .035); mesh(box(.06, .9, .02), '#6a4224', g, lebar * .22, 1.75, .09); mesh(box(1.1, .06, .02), '#6a4224', g, lebar * .22, 1.75, .09); return g; }
const gang = grp(scene);
mesh(box(46, .1, 3.8), toon({ map: semen }), gang, 0, -.02, .2);
mesh(box(46, .03, .42), '#3a4438', gang, 0, .03, 2.3); for (const z of [2.05, 2.55]) mesh(box(46, .16, .14), '#a8a294', gang, 0, .06, z, .02);
const WARNA = [['#e9d8b0', '#b0402c'], ['#bfe0d0', '#2f7a5a'], ['#f0c0a8', '#7a4a9a'], ['#c8d8f0', '#3a6aa0'], ['#f4e08a', '#9a5a1e']];
for (let i = 0; i < 13; i++) { const [c, a] = WARNA[i % 5]; rumahGang(-23 + i * 3.8, -1.9, c, a, 3.6); }
for (let i = 0; i < 9; i++) { const x = -20 + i * 4.6; mesh(cyl(.2, .14, .34, 14), '#b5532f', scene, x, .17, -1.55, .016); for (let k = 0; k < 5; k++) mesh(sph(.13, 10), '#4f9a38', scene, x + Math.sin(k * 2.1) * .13, .46 + (k % 3) * .08, -1.55 + Math.cos(k * 2.1) * .1, .012); }
for (const x of [-9, 3, 14]) { mesh(cyl(.09, .11, 5.4, 10), '#8a8f98', scene, x, 2.7, -1.75, .02); }
mesh(box(30, .012, .012), '#22222a', scene, 2, 5.2, -1.75); mesh(box(30, .012, .012), '#22222a', scene, 2, 4.9, -1.75);
// jemuran dan warung Mbak Rani
for (let i = 0; i < 6; i++) mesh(box(.42, .5, .03), ['#e0453b', '#f4f4f0', '#3a9ad9', '#ffd23a'][i % 4], scene, -9 + i * .55, 4.6, -1.7, .012);
const WX = 9.2, warung = grp(scene, WX, 0, -1.72);
mesh(box(3.4, 2.5, .12), '#8a5a2c', warung, 0, 1.25, 0, .03); mesh(box(1.1, 2.0, .06), '#2a1a10', warung, -.9, 1.0, .07); mesh(box(1.8, .9, .06), '#2a1a10', warung, .75, 1.6, .07);
for (let i = 0; i < 14; i++) mesh(box(.17, .3, .05), ['#ffd23a', '#e0453b', '#4ab0e0', '#8ac83a'][i % 4], warung, 0 + (i % 7) * .24, 1.85 - Math.floor(i / 7) * .42, .13, .008);
mesh(rbox(2.0, .12, .5, .03), '#c8964e', warung, .75, 1.08, .3, .015); for (let i = 0; i < 4; i++) mesh(cyl(.16, .16, .34, 14), '#e8c890', warung, .1 + i * .44, 1.32, .3, .012);
{ const a = mesh(box(3.7, .1, 1.0), '#e0453b', warung, 0, 3.18, .45, .02); a.rotation.x = .2; }
pasangPapan(papan(['WARUNG MBAK RANI'], 3.0, .5, '#ffd23a', '#7a1a10', 90), warung, 0, 3.62, .35);
const sapu = grp(scene); mesh(cyl(.03, .03, 1.5, 8), '#c89a4a', sapu, 0, 0, 0, .01); mesh(new THREE.ConeGeometry(.22, .42, 14), '#6a5a2a', sapu, 0, -.9, 0, .012);
// mulut gang: jalan raya dan proyek
const MZ = 60, mulut = grp(scene, 0, 0, MZ);
const aspal = tekstur(512, 512, (x, w, h) => { x.fillStyle = '#63666e'; x.fillRect(0, 0, w, h); bercak(x, w, h, ['rgba(40,42,48,.45)', 'rgba(140,144,152,.35)'], 800, 1, 4); }, 14, 4);
mesh(box(160, 1, 70), '#6fae45', mulut, 0, -.57, 0);
mesh(box(60, .1, 24), toon({ map: aspal }), mulut, 0, -.02, 8);
for (let x = -20; x <= 20; x += 2.6) mesh(box(1.2, .02, .14), '#f4f4ee', mulut, x, .04, -2.3);
mesh(box(50, .2, .5), '#c9c6bb', mulut, 0, .08, -4.2, .025);
for (const [x, c, a] of [[-10, '#e9d8b0', '#b0402c'], [-6.2, '#bfe0d0', '#2f7a5a'], [10.5, '#f0c0a8', '#7a4a9a'], [14.4, '#c8d8f0', '#3a6aa0']]) rumahGang(x, MZ - 4.6, c, a, 3.6);
for (let i = 0; i < 6; i++) { const x = -1.8 + i * 1.5; mesh(cyl(.06, .06, 5.2, 8), '#c8943a', mulut, x, 2.6, -6.2, .016); mesh(cyl(.06, .06, 5.2, 8), '#c8943a', mulut, x, 2.6, -5.4, .016); } for (const y of [1.8, 3.4, 5.0]) mesh(box(7.9, .12, 1.0), '#a9733a', mulut, 1.95, y, -5.8, .02);
mesh(box(7.6, 3.2, .3), '#b9b3a6', mulut, 1.95, 1.6, -7.0, .04);
mesh(new THREE.ConeGeometry(1.2, .9, 16), '#d8b878', mulut, -3.4, .45, -5.2, .025); for (let i = 0; i < 12; i++) mesh(box(.55, .22, .28), '#c0512f', mulut, 7.0 + (i % 3) * .58 + (Math.floor(i / 3) % 2) * .2, .15 + Math.floor(i / 3) * .23, -5.0, .015);
pasangPapan(papan(['AWAS PROYEK'], 2.2, .6, '#ffd23a'), mulut, -3.4, 1.9, -4.6);

// ---------- gerobak roda tiga ----------
const gerobak = grp(scene);
const rangka = grp(gerobak);
mesh(rbox(2.1, .12, 1.05, .04), '#a9733a', rangka, 0, .78, 0, .018); for (const d of [-1, 1]) mesh(rbox(2.1, .34, .09, .03), '#c8964e', rangka, 0, .99, d * .5, .015); for (const d of [-1, 1]) mesh(rbox(.09, .34, 1.0, .03), '#c8964e', rangka, d * 1.01, .99, 0, .015);
mesh(box(2.0, .08, .9), '#8a6330', rangka, 0, .46, 0, .012); for (const [x, z] of [[-.95, -.45], [.95, -.45], [-.95, .45], [.95, .45]]) mesh(box(.09, .45, .09), '#7a4c22', rangka, x, .57, z, .012);
mesh(cyl(.035, .035, 1.1, 8), '#6a6a72', rangka, 1.4, 1.0, 0, .01).rotation.x = Math.PI / 2; for (const z of [-.45, .45]) { const p = mesh(cyl(.03, .03, .5, 8), '#6a6a72', rangka, 1.2, .93, z, .01); p.rotation.z = 1.25; }
const roda = [[-.75, .5], [-.75, -.5], [.8, 0]].map(([x, z], i) => { const g = grp(gerobak, x, .3, z); const inti = grp(g); mesh(new THREE.TorusGeometry(.24, .065, 10, 28), '#26262c', inti, 0, 0, 0, .012); for (let k = 0; k < 4; k++) mesh(box(.42, .035, .035), '#9a9aa2', inti, 0, 0, 0).rotation.z = k * Math.PI / 4; mesh(sph(.07, 10), '#b5532f', inti, 0, 0, .03, .008); return { g, inti, i }; });
// ember, gelas, papan karton, kaleng
const ember = grp(rangka, -.55, 1.12, -.05);
{ const kaca = new THREE.Mesh(new THREE.CylinderGeometry(.42, .34, .62, 32, 1, true), new THREE.MeshBasicMaterial({ color: '#d8f0ff', transparent: true, opacity: .25, side: THREE.DoubleSide, depthWrite: false })); kaca.position.y = .06; ember.add(kaca); const bibir = mesh(new THREE.TorusGeometry(.425, .03, 8, 40), '#3a7ac0', ember, 0, .37, 0, .01); bibir.rotation.x = Math.PI / 2; mesh(cyl(.35, .34, .06, 32), '#3a7ac0', ember, 0, -.26, 0, .014); }
const isiEmber = grp(ember, 0, -.23, 0); const teh = mesh(cyl(.385, .34, 1, 32), '#b8721e', isiEmber, 0, .5, 0); const muka = grp(isiEmber); const riak = mesh(new THREE.CircleGeometry(.385, 32), new THREE.MeshBasicMaterial({ color: '#d8922e' }), muka); riak.rotation.x = -Math.PI / 2;
const gelombang = [.12, .22, .32].map((r) => { const m = mesh(new THREE.TorusGeometry(r, .009, 6, 40), new THREE.MeshBasicMaterial({ color: '#f4c070' }), muka, 0, .006, 0); m.rotation.x = Math.PI / 2; return m; });
const esBatu = [0, 1, 2, 3].map((i) => mesh(rbox(.14, .14, .14, .03), toon({ color: '#e8f8ff', transparent: true, opacity: .9 }), muka, Math.cos(i * 1.7) * .2, .03, Math.sin(i * 1.7) * .2, .008));
function gelasPlastik(induk, k = 1) { const g = grp(induk); g.scale.setScalar(k); mesh(cyl(.075, .058, .17, 16), '#c07a22', g, 0, 0, 0, .008); const kaca = new THREE.Mesh(cyl(.09, .065, .25, 16), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .3, depthWrite: false })); kaca.position.y = .035; g.add(kaca); mesh(cyl(.01, .01, .28, 6), '#e0453b', g, .025, .13, 0); return g; }
const tumpukan = grp(rangka, .25, 1.0, -.2); for (let i = 0; i < 7; i++) mesh(cyl(.1, .075, .06, 16), '#f4f8fc', tumpukan, 0, i * .055, 0, .007); for (let i = 0; i < 5; i++) mesh(cyl(.072, .055, .045, 14), '#e8f0f8', tumpukan, .24, -.02 + i * .04, 0, .006);
const gelasMeja = Array.from({ length: 6 }, (_, i) => { const g = gelasPlastik(rangka, .75); g.position.set(.15 + i * .14, 1.0, .27); return g; });
const kaleng = grp(rangka, .85, 1.05, -.2); mesh(cyl(.13, .13, .26, 20), '#c8ccd2', kaleng, 0, 0, 0, .012); mesh(cyl(.135, .135, .09, 20), '#e0453b', kaleng, 0, 0, 0);
const karton = grp(gerobak, .15, .62, .57); const kartonA = papan(['ES TEH MANIS SEGER', '3RB'], 1.65, .66, '#d9b57a', '#3a1a08', 110), kartonB = papan(['PAKET SEGAR KILAT', '2RB AJA!'], 1.65, .66, '#d9b57a', '#b01a10', 110); karton.add(kartonA, kartonB); mesh(box(1.7, .7, .04), '#a8844e', karton, 0, 0, -.03, .012);
const spidol = grp(scene); mesh(cyl(.035, .035, .26, 10), '#17171b', spidol, 0, 0, 0, .008); mesh(cyl(.02, .005, .07, 8), '#3a3a40', spidol, 0, -.16, 0);
// tumpahan, cipratan, koin terbang
const genangan = mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshBasicMaterial({ color: '#8a5a22', transparent: true, opacity: .78 }), scene); genangan.rotation.x = -Math.PI / 2;
const cipratan = Array.from({ length: 70 }, (_, i) => { const m = mesh(sph(.028 + (i % 4) * .012, 8), new THREE.MeshBasicMaterial({ color: i % 3 ? '#c8862a' : '#f0c070' }), scene); m.castShadow = false; return m; });
const koinLempar = [0, 1, 2, 3, 4].map(() => koin(scene, 0, -5, 0));
const gelasTangan = [T.mandor, T.kuli1, T.kuli2, T.kuli3].map((p) => gelasPlastik(scene, .95));
// sepeda lipat dan motor ojek
function rodaKendaraan(induk, x, r) { const g = grp(induk, x, r, 0); mesh(new THREE.TorusGeometry(r - .05, .05, 10, 32), '#26262c', g, 0, 0, 0, .012); for (let k = 0; k < 4; k++) mesh(box(2 * r - .12, .02, .02), '#c8ccd2', g, 0, 0, 0).rotation.z = k * Math.PI / 4; return g; }
const pipaP = (induk, a, b, r, warna) => { const d = b.clone().sub(a); const m = mesh(cyl(r, r, d.length(), 8), warna, induk, 0, 0, 0, .012); m.position.copy(a).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(UP, d.normalize()); return m; };
const sepeda = grp(scene); const rodaSepeda = [rodaKendaraan(sepeda, -.6, .38), rodaKendaraan(sepeda, .6, .38)];
for (const [a, b] of [[[-.6, .38], [-.1, .38]], [[-.1, .38], [-.25, .95]], [[-.6, .38], [-.25, .95]], [[-.25, .95], [.45, .95]], [[-.1, .38], [.45, .95]], [[.45, .95], [.6, .38]], [[.45, .95], [.38, 1.3]]]) pipaP(sepeda, V(a[0], a[1], 0), V(b[0], b[1], 0), .032, '#e0453b');
mesh(rbox(.3, .08, .16, .03), '#22222a', sepeda, -.27, 1.02, 0, .01); mesh(box(.06, .06, .5), '#22222a', sepeda, .38, 1.33, 0, .01);
const pesepeda = orang({ baju: '#8a4ab0', celana: '#2a2d3a', topi: 'helm', warnaTopi: '#3a9ad9', skala: .8 });
const motor = grp(scene); const rodaMotor = [rodaKendaraan(motor, -.7, .36), rodaKendaraan(motor, .7, .36)];
mesh(rbox(1.15, .36, .4, .15), '#2f8f4a', motor, -.1, .66, 0, .02); mesh(rbox(.75, .14, .34, .06), '#22222a', motor, -.35, .9, 0, .014); mesh(rbox(.34, .65, .42, .12), '#2f8f4a', motor, .58, .82, 0, .018); mesh(sph(.12, 14), '#ffe9a0', motor, .8, 1.02, 0, .012); pipaP(motor, V(.7, .36, 0), V(.52, 1.22, 0), .045, '#8a8f98'); mesh(box(.07, .07, .66), '#22222a', motor, .5, 1.24, 0, .01);

// ---------- pakaian pendukung: buku kas, buku kuitansi, pulpen ----------
const bukuKas = grp(scene); mesh(rbox(.44, .32, .05, .015), '#2f5a9a', bukuKas, 0, 0, 0, .012); pasangPapan(papan(['BUKU KAS'], .36, .14, '#fbf6e6', '#22306a', 220), bukuKas, 0, 0, .028);
const kuitansi = grp(scene); mesh(rbox(.46, .3, .05, .012), '#f4ead0', kuitansi, 0, 0, 0, .012); pasangPapan(papan(['KUITANSI'], .38, .14, '#ffd8d0', '#7a1a10', 200), kuitansi, 0, .02, .028);

// ---------- gerak ----------
const HANDS = () => [V(-.47, .99, .05), V(.47, .99, .05)];
const dasar = (t, off) => { const i = Math.sin(t * 2.2 + off); return { bob: i * .008, breath: i * .008, tilt: 0, twist: 0, lean: 0, sway: Math.sin(t * 1.2 + off) * .012, hx: 0, hy: 0, hz: 0, hands: HANDS(), feet: [{ x: -.17, y: 0, z: 0 }, { x: .17, y: 0, z: 0 }], face: { laugh: false, open: 0, blink: kedip(t, off), lx: 0, ly: 0, brow: .15 } }; };
function jalan(p, ph, kuat) { p.feet = [-1, 1].map((s) => { const q = ph + (s > 0 ? Math.PI : 0); return { x: s * .17, z: Math.sin(q) * .26 * kuat, y: Math.max(0, Math.cos(q)) * .11 * kuat, rx: -Math.max(0, Math.cos(q)) * .18 * kuat }; }); p.bob += Math.abs(Math.sin(ph)) * .035 * kuat; p.tilt += .04 * kuat; p.twist += Math.sin(ph) * .04 * kuat; }
const pegas = {}; let kunciLama = '', tLama = -9;
function halus(nama, target, dt, reset) { let p = pegas[nama]; const sk = typeof target === 'number'; if (!p || reset) p = pegas[nama] = { x: sk ? target : target.clone(), v: sk ? 0 : V(0, 0, 0) }; const om = 11, h = dt / 4; for (let i = 0; i < 4 && !reset; i++) { if (sk) { p.v += (om * om * (target - p.x) - 2 * om * p.v) * h; p.x += p.v * h; } else { p.v.addScaledVector(target.clone().sub(p.x), om * om * h).multiplyScalar(1 - 2 * om * h); p.x.addScaledVector(p.v, h); } } return sk ? p.x : p.x.clone(); }
const taruh = (o, x, z, ry = 0) => { o.g.visible = true; o.g.position.set(x, 0, z); o.g.rotation.y = ry; };
const dunia = (o, v) => o.g.localToWorld(v.clone());
const lokal = (o, v) => { o.g.updateMatrixWorld(true); return o.g.worldToLocal(v.clone()); };
const tangan = (o, i) => o.arms[i].hand.getWorldPosition(new THREE.Vector3());
function shot(a, b, k) { const pos = V(...a[0]).lerp(V(...b[0]), ease(k)), look = V(...a[1]).lerp(V(...b[1]), ease(k)); cam.position.copy(pos); cam.lookAt(look); }
// sorot dekat tokoh: jarak, sudut (derajat), tinggi kamera, tinggi titik pandang (dalam skala dewasa)
function dekat(o, k, jarak, sudut, tinggi, lihat) { const p = o.g.position, s = o.g.scale.x, a = (sudut + (k - .5) * 8) * Math.PI / 180, d = jarak * s * (1 - .09 * ease(k)); cam.position.set(p.x + Math.sin(a) * d, p.y + tinggi * s, p.z + Math.cos(a) * d); cam.lookAt(p.x, p.y + lihat * s, p.z); }
const rentang = (t, a, b) => clamp((t - a) / Math.max(.1, b - a));

const SUASANA = { subuh: ['#3a4670', '#4a5680', '#ffd6a8', 1.5, 1.5], pagi: ['#bfe0f8', '#d4ecf8', '#fff0d0', 1.9, 1.5], siang: ['#9fd6f5', '#bfe4f7', '#fffaf0', 2.3, 1.5], terik: ['#ffd9a0', '#ffe4bc', '#ffd08a', 2.3, 1.3] };
function langit(a) { const A = SUASANA[a]; scene.background = new THREE.Color(A[0]); scene.fog.color = new THREE.Color(A[1]); sun.color = new THREE.Color(A[2]); sun.intensity = A[3]; hemi.intensity = A[4]; }

export function frame(t) {
  const adegan = t >= ADEGAN[4] ? 5 : t >= ADEGAN[3] ? 4 : t >= ADEGAN[2] ? 3 : t >= ADEGAN[1] ? 2 : 1;
  const P = {}; let i = 0; for (const n of Object.keys(T)) { P[n] = dasar(t, i++ * 1.3); T[n].g.visible = false; } P.sepeda = dasar(t, 2.2); pesepeda.g.visible = false;
  for (const o of [sepeda, motor, genangan, spidol, sapu, bukuKas, kuitansi, ...cipratan, ...koinLempar, ...gelasTangan]) o.visible = false;
  kamar.visible = adegan === 1; termosBimo.visible = adegan === 1; gerobak.visible = adegan > 1;
  noda.forEach((o) => (o.visible = t > TUMPAH + .2)); tintaTangan.forEach((o) => (o.visible = t > S('flash')));
  karton.rotation.set(0, 0, 0); kartonA.visible = true; kartonB.visible = false; rangka.rotation.set(0, 0, 0); gerobak.rotation.set(0, 0, 0); ember.rotation.set(0, 0, 0);
  let isi = .5, goyang = 0, gelas = 6, kameraFn = null; const sh = (a, b, fn) => { if (t >= a && t < b) kameraFn = () => fn(rentang(t, a, b)); };
  const A = P.arka, B = P.bimo;
  kepalaKipas.rotation.y = Math.sin(t * .8) * .5; baling.rotation.z = t * 16;
  let matahari = [8, 14, 10];
  if (adegan === 1) {
    langit('subuh');
    taruh(T.arka, -.05, KZ - .1, .02); T.arka.g.position.y = -.12; A.tilt = .12; A.hx = .18; A.face.ly = .6;
    const hit = Math.sin(t * 4.2);
    A.hands = [V(-.4, 1.25, .62), V(.34 + .1 * Math.max(0, hit), 1.3 + .2 * Math.max(0, hit), .66)];
    if (t > S('modal') - .2) { A.hx = .02; A.face.ly = 0; A.hy = .35; A.face.brow = .7; A.hands = [V(-.55, 1.35, .45), V(.62, 1.75 + Math.sin(t * 5) * .06, .5)]; }
    koinJatuh.forEach((k, j) => { const q = (t * 1.5 + j * .33) % 1; k.visible = t < S('yakin'); k.position.set(.1 + j * .19, 1.25 - q * q * .45, 1.32); k.rotation.set(q * 5, 0, q * 3); });
    if (t > S('yakin') - 1.4) { const m = ease(rentang(t, S('yakin') - 1.4, S('yakin') - .2)); taruh(T.bimo, mix(3.0, 1.15, m), KZ - .25, mix(-1.4, -.45, m)); T.bimo.g.position.y = -.08; if (m < 1) jalan(B, m * 9, 1 - ease((m - .8) / .2)); B.face.kantuk = t < S('yakin') + 1.5;
      B.hands = [V(-.2, 1.28, .52), t < S('yakin') + 1.4 ? V(.14, 2.05, .55) : V(.22, 1.28, .52)]; if (t > S('rugi')) { B.face.kantuk = false; B.face.laugh = t > E('rugi') - 1.2; B.hy = -.3; } A.hy = t > S('modal') - .2 ? .35 : .2; }
    sh(0, 3.2, (k) => shot([[-1.1, 2.3, KZ + 5.0], [-.5, 1.5, KZ + .6]], [[-.9, 2.0, KZ + 4.0], [-.6, 1.3, KZ + .8]], k));
    sh(3.2, S('yakin') - 1.6, (k) => shot([[-.8, 1.8, KZ + 3.4], [-.65, 1.15, KZ + .9]], [[.5, 2.7, KZ + 6.6], [0, 1.35, KZ]], k));
    sh(S('yakin') - 1.6, S('modal') - .2, (k) => shot([[1.2, 2.5, KZ + 7.0], [.5, 1.35, KZ]], [[.9, 2.3, KZ + 6.0], [.6, 1.4, KZ - .1]], k));
    const mT = BARIS.modal, sasar = mT.w.find(([w]) => w.toLowerCase().startsWith('target'))?.[1] ?? mT.s + 8;
    sh(S('modal') - .2, S('modal') + 4.2, (k) => dekat(T.arka, k, 6.4, 6, 2.35, 1.95));
    sh(S('modal') + 4.2, sasar, (k) => shot([[-.05, 3.35, KZ + 2.45], [-.05, .74, KZ + .74]], [[-.05, 2.95, KZ + 2.15], [-.05, .74, KZ + .72]], k));
    sh(sasar, S('rugi') - .2, (k) => dekat(T.arka, k, 5.4, -10, 2.2, 1.95));
    sh(S('rugi') - .2, ADEGAN[1], (k) => shot([[1.6, 2.2, KZ + 5.4], [.7, 1.45, KZ - .2]], [[1.2, 2.1, KZ + 4.6], [.8, 1.55, KZ - .2]], k));
    matahari = [4, 6, KZ + 4];
  } else if (adegan === 2) {
    langit('pagi');
    const a = ADEGAN[1], berhenti = S('rani') - .6, m = clamp((t - a) / (berhenti - a)), gx = mix(-9, 5.4, m), bergerak = t < berhenti;
    const oleng = bergerak ? Math.sin(t * 2.6) : 0;
    gerobak.position.set(gx, 0, .55 + oleng * .09); gerobak.rotation.y = oleng * .05; rangka.rotation.z = bergerak ? Math.sin(t * 7) * .012 : 0;
    roda.forEach((r) => { r.inti.rotation.z = -gx / .3; r.g.rotation.y = r.i === 0 ? Math.sin(t * 9) * .32 : 0; r.g.rotation.x = r.i === 0 ? Math.sin(t * 7.3) * .13 : 0; });
    goyang = bergerak ? 1 : .1; isi = .5;
    const ph = gx * Math.PI / .42, kk = bergerak ? 1 : 0;
    taruh(T.arka, gx + 1.75, .35 + oleng * .05, Math.PI / 2 * .8); taruh(T.bimo, gx - 1.62, .9 + oleng * .09, Math.PI / 2 * .75);
    jalan(A, ph, kk); jalan(B, ph + 1.3, kk); A.tilt = bergerak ? .2 : 0; B.tilt = bergerak ? .22 : 0;
    if (bergerak) { gerobak.updateMatrixWorld(true); A.hands = [lokal(T.arka, gerobak.localToWorld(V(1.4, 1.0, .25))), lokal(T.arka, gerobak.localToWorld(V(1.4, 1.0, -.25)))]; B.hands = [lokal(T.bimo, gerobak.localToWorld(V(-1.0, 1.05, .45))), lokal(T.bimo, gerobak.localToWorld(V(-1.0, 1.05, .2)))]; A.face.keringat = true; B.face.keringat = t > S('roda'); A.face.open = .12; B.face.sedih = t > S('roda') && t < E('roda'); }
    else { T.arka.g.rotation.y = .9; T.bimo.g.rotation.y = .6; if (t > S('siap')) { A.hands[1] = V(.8, 2.15 + Math.sin(t * 8) * .09, .35); A.face.laugh = t > E('siap') - 1.6; } }
    const RX = WX - 1.0, keluar = ease(rentang(t, S('rani') - 2.2, S('rani') - .5));
    if (t > S('rani') - 2.3) { const r = P.rani; taruh(T.rani, RX, mix(-1.6, -.45, keluar), -.6); if (keluar < 1) jalan(r, keluar * 8, 1 - keluar);
      r.hands = [V(-.2, 1.35, .5), t > S('rani') && t < E('rani') && Math.sin(t * 2.4) > -.2 ? V(.85, 2.1 + Math.sin(t * 9) * .08, .4) : V(.3, 1.2, .5)]; r.face.marah = t > S('rani') && t < E('rani') - .8; r.face.brow = .4; r.face.laugh = t > E('siap') - .6;
      A.hy = -.3; B.hy = -.4; }
    const tr = (dz, dy, lx) => (k) => shot([[gx + lx + .8, dy, dz], [gx + .1, 1.15, .4]], [[gx + lx - .6, dy - .1, dz - .7], [gx + .1, 1.15, .4]], k);
    sh(a, S('roda'), tr(11.5, 2.0, 1.6));
    sh(S('roda'), S('kompromi') - .2, (k) => dekat(T.bimo, k, 7.4, 30, 2.0, 1.65));
    sh(S('kompromi') - .2, S('kompromi') + 2.8, (k) => dekat(T.arka, k, 7.4, 20, 2.0, 1.7));
    sh(S('kompromi') + 2.8, S('rani') - 9.1, (k) => shot([[gx - 2.4, .5, 5.0], [gx - .5, .5, .6]], [[gx - 1.8, .4, 4.2], [gx - .7, .5, .6]], k));
    sh(S('rani') - 9.1, S('rani') - 4.6, (k) => shot([[gx - 1.6, 1.85, 3.3], [gx - .55, 1.2, .5]], [[gx - 1.1, 1.7, 2.8], [gx - .55, 1.18, .5]], k));
    sh(S('rani') - 4.6, S('rani') - 2.3, tr(10.5, 1.9, -1.4));
    sh(S('rani') - 2.3, S('siap') - .2, (k) => dekat(T.rani, k, 8.4, -18, 2.3, 1.75));
    sh(S('siap') - .2, S('siap') + 2.6, (k) => dekat(T.arka, k, 6.4, 8, 2.25, 1.95));
    sh(S('siap') + 2.6, ADEGAN[2], (k) => shot([[6.6, 3.2, 13.6], [6.5, 1.5, 0]], [[6.0, 2.8, 12.0], [6.6, 1.6, 0]], k));
    matahari = [-6, 12, 9];
  } else {
    langit(adegan === 5 ? 'terik' : adegan === 4 ? 'siang' : 'pagi');
    const Z = MZ; gerobak.position.set(0, 0, Z); roda.forEach((r) => { r.inti.rotation.z = 0; r.g.rotation.set(0, 0, 0); });
    const tumpah = ease((t - TUMPAH) / .55), lambat = ease((t - TUMPAH) / 1.0);
    isi = t < TUMPAH ? .52 : mix(.52, .25, lambat); goyang = t > TUMPAH && t < TUMPAH + 2 ? 2 : .08;
    if (t >= TUMPAH) { ember.rotation.z = mix(0, .62, Math.sin(Math.PI * clamp((t - TUMPAH) / 1.9)) ); genangan.visible = true; genangan.position.set(-.9, .06, Z + 1.35); genangan.scale.set(mix(.1, 1.35, lambat), mix(.1, .8, lambat), 1); }
    if (t > TUMPAH - .05 && t < TUMPAH + 1.25) { const u = (t - TUMPAH + .05) * .75; const acak = (j, k) => { const v = Math.sin(j * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); }; cipratan.forEach((c, j) => { const arah = -.5 - acak(j, 1) * 1.7, maju = .15 + acak(j, 2) * 1.2, naik = .5 + acak(j, 3) * 2.1, q = Math.max(0, u - acak(j, 4) * .18); c.position.set(-.85 + arah * q + (acak(j, 5) - .5) * .3, 1.45 + naik * q - 4.2 * q * q, Z + .05 + maju * q + (acak(j, 6) - .5) * .2); c.scale.setScalar(.35 + acak(j, 7) * .7); c.visible = c.position.y > .06; }); }
    const lintas = rentang(t, TUMPAH - 1.55, TUMPAH + 1.15);
    if (t > TUMPAH - 1.55 && t < TUMPAH + 1.15) { sepeda.visible = true; const sx = mix(6.5, -7, lintas); sepeda.position.set(sx, 0, Z + 1.12); sepeda.rotation.y = Math.PI; rodaSepeda.forEach((r) => (r.rotation.z = t * 14));
      const q = P.sepeda; taruh(pesepeda, sx + .2, Z + 1.12, -Math.PI / 2); pesepeda.g.position.y = .25; q.tilt = .35; q.hands = [V(-.3, 1.55, .7), V(.3, 1.55, .7)]; q.feet = [-1, 1].map((s) => ({ x: s * .2, y: .25 + Math.sin(t * 10 + (s > 0 ? Math.PI : 0)) * .15, z: .15 + Math.cos(t * 10 + (s > 0 ? Math.PI : 0)) * .15 })); q.face.kaget = true; q.face.open = .5; }
    // Arka di belakang gerobak, Bimo di sisi kiri
    taruh(T.arka, .55, Z - .85, .05); taruh(T.bimo, -1.75, Z - .05, .5);
    if (adegan === 3) {
      A.hands = [V(-.3, 1.62 + Math.sin(t * 3.5) * .05, .66), V(.3, 1.62 + Math.cos(t * 3.5) * .05, .66)];
      if (t > S('gula') && t < S('dingin')) { B.hands[1] = V(.1, 1.9, .55); B.hy = .35; B.face.sedih = true; A.hy = -.2; }
      // bang Didi menunggu di motornya
      const datang = ease(rentang(t, ADEGAN[2], S('manis') - 2.5)), pergi = rentang(t, S('shift') + 2.4, S('shift') + 4.6), mx = mix(mix(9, 3.3, datang), -8, pergi * pergi);
      motor.visible = true; motor.position.set(mx, 0, Z + .35); motor.rotation.y = Math.PI; rodaMotor.forEach((r) => (r.rotation.z = -mx / .36));
      const D = P.didi; if (pergi <= 0 && datang >= 1) { const turun = ease(rentang(t, S('manis') - 2.4, S('manis') - .8)); taruh(T.didi, mix(3.3, 2.3, turun), Z + mix(.35, -.15, turun), -.75); if (turun < 1) jalan(D, turun * 8, turun * (1 - turun) * 4); D.hands[1] = V(.25, 1.6, .6); D.face.brow = .5; if (t > S('shift') - .3) { D.hy = Math.sin(t * 7) * .22; D.face.sedih = true; D.hands[1] = V(.47, .99, .05); } }
      else { taruh(T.didi, mx - .1, Z + .35, -Math.PI / 2); T.didi.g.position.y = .14; D.hands = [V(-.3, 1.5, .7), V(.3, 1.5, .7)]; D.tilt = .15; D.feet = [{ x: -.22, y: .3, z: .25 }, { x: .22, y: .3, z: .25 }]; }
      if (t > S('awas') + 1.8 && t < TUMPAH) { A.hy = .6; A.face.kaget = true; }
      if (t > TUMPAH - .1) { A.face.kaget = t < TUMPAH + 2.2; A.face.open = t < TUMPAH + 1 ? .75 : A.face.open; A.hands = [V(-.55, 2.1, .4), V(.55, 2.1, .4)]; B.face.kaget = true; B.face.open = t < TUMPAH + 2 ? .5 : .1; B.hands = [V(-.55, 1.55, .35), V(.55, 1.55, .35)]; B.bob = 0; B.breath = 0; B.sway = 0;
        if (t > S('tamat')) { B.face.sedih = true; B.hx = .2; B.face.kaget = false; B.hands = [V(-.47, .99, .05), V(.47, .99, .05)]; } if (t > TUMPAH + 2.2) { A.face.sedih = true; A.hands = [V(-.5, 1.2, .2), V(.18, 2.05, .55)]; A.hx = .15; } }
      const t2 = S('manis') - 2.6;
      sh(ADEGAN[2], S('gula') + .1, (k) => shot([[.15, 1.5, Z + 4.4], [.15, .75, Z + .5]], [[1.6, 3.6, Z + 13], [1.0, 1.4, Z - .5]], k));
      sh(S('gula') + .1, S('dingin') - .2, (k) => dekat(T.bimo, k, 7.2, 12, 2.3, 1.85));
      sh(S('dingin') - .2, t2, (k) => dekat(T.arka, k, 7.6, -8, 2.7, 1.9));
      sh(t2, S('awas') - .2, (k) => shot([[4.6, 3.0, Z + 9.6], [1.0, 1.45, Z - .1]], [[3.6, 2.7, Z + 8.4], [.9, 1.5, Z - .1]], k));
      sh(S('awas') - .2, TUMPAH - 1.35, (k) => dekat(T.arka, k, 7.0, 6, 2.55, 1.95));
      sh(TUMPAH - 1.35, TUMPAH - .12, () => { for (const o of [T.arka.g, T.didi.g, motor]) o.visible = false; cam.position.set(.5, 2.45, Z - 3.6); cam.lookAt(Math.max(-.6, Math.min(6, sepeda.position.x)), 1.2, Z + 1.15); });
      sh(TUMPAH - .12, TUMPAH + 1.15, (k) => shot([[-2.9, 1.7, Z + 5.4], [-.9, .95, Z + .5]], [[-2.4, 1.5, Z + 4.6], [-.95, .85, Z + .6]], k));
      sh(TUMPAH + 1.15, S('shift') - .2, (k) => shot([[-.4, 2.7, Z + 11.4], [-.3, 1.15, Z + .2]], [[-.9, 2.4, Z + 9.6], [-.6, 1.2, Z + .2]], k));
      sh(S('shift') - .2, S('shift') + 2.3, (k) => dekat(T.didi, k, 8.6, -30, 2.3, 1.75));
      sh(S('shift') + 2.3, ADEGAN[3], (k) => shot([[2.2, 3.4, Z + 12.5], [-.2, 1.1, Z]], [[2.6, 3.8, Z + 14], [-1.4, 1.1, Z]], k));
    } else if (adegan === 4) {
      const balik = ease(rentang(t, S('flash') - .2, S('flash') + .7)), tulis = t > S('flash') && t < S('flash') + 1.6;
      karton.rotation.y = balik * Math.PI * 2; if (balik > .5) { kartonA.visible = false; kartonB.visible = true; }
      const datang = ease(rentang(t, S('masih') - 2.6, S('masih') - .2));
      [['mandor', 2.35, .75, -.55], ['kuli1', 3.6, .2, -.75], ['kuli2', 3.2, -.95, -.6], ['kuli3', 4.6, -.5, -.85]].forEach(([n, x, z, ry], j) => { if (t < S('masih') - 2.6) return; const o = T[n], p = P[n]; taruh(o, x + (1 - datang) * 6, Z + z, mix(-Math.PI / 2, ry, datang)); if (datang < 1) jalan(p, datang * 14 + j, 1); });
      const M = P.mandor;
      if (t > S('masih') && t < E('masih') + .3) { M.hands[1] = V(.3 + Math.sin(t * 10) * .12, 2.15, .55); M.face.keringat = true; }
      if (t > S('borong') && t < E('borong')) { M.hands[0] = V(-.7, 2.0, .5); M.face.brow = .6; }
      const bayar = E('borong') + .2, saji = E('borong') + 1.8;
      koinLempar.forEach((k, j) => { const q = rentang(t, bayar + j * .35, bayar + j * .35 + .6); if (q <= 0 || q >= 1) return; k.visible = true; const dari = V(2.0, 1.75, Z + .7), ke = V(.85, 1.25, Z - .2); k.position.copy(dari.lerp(ke, q)); k.position.y += Math.sin(q * Math.PI) * .7; k.rotation.set(q * 9, q * 4, 0); });
      if (t > bayar) M.hands[0] = V(-.3, 1.5, .7);
      gelas = t < saji ? 6 : Math.max(0, 6 - Math.floor((t - saji) / .4) - 1); isi = mix(.25, .08, rentang(t, S('gelas') + 2, saji + 2));
      ['mandor', 'kuli1', 'kuli2', 'kuli3'].forEach((n, j) => { if (t > saji + j * .4) { const p = P[n]; const seruput = Math.sin((t - saji) * 2.2 + j * 1.7) > .1; p.hands[1] = seruput ? V(.14, 2.12, .6) : V(.35, 1.45, .55); p.hx = seruput ? -.14 : 0; p.face.laugh = !seruput && j % 2 === 0; p.face.open = !seruput ? .4 : 0; } });
      if (t > S('gelas') && t < S('flash') - .2) { const q = rentang(t, S('gelas'), S('gelas') + 1.2); B.tilt = .2 * ease(q); A.hands[1] = V(.8, 1.7 + Math.sin(t * 6) * .08, .5); A.face.brow = -.1; A.face.keringat = true; if (t > S('gelas') + 1.6) { B.hands = [V(-.2, 1.45, .66), V(.2, 1.45 + Math.sin(t * 5) * .08, .66)]; } T.bimo.g.position.set(-1.35, 0, Z - .5); T.bimo.g.rotation.y = .6; }
      if (t >= S('flash') - .2 && t < S('masih') - 2.6) { taruh(T.arka, .55, Z + 1.15, .1); A.tilt = tulis ? .42 : 0; A.hx = tulis ? .2 : 0; A.hands = tulis ? [V(-.35, 1.15, .6), V(.2 + Math.sin(t * 13) * .15, 1.2 + Math.sin(t * 17) * .05, .72)] : [V(-.5, 1.2, .2), V(.6, 1.9, .45)]; A.face.laugh = !tulis && t > S('flash') + 1.6; }
      if (t > S('kilat')) { A.face.brow = .7; A.hands = [V(-.62, 1.75, .45), V(.5 + Math.sin(t * 3) * .12, 1.7 + Math.sin(t * 5) * .08, .55)]; A.hy = .45; if (t > saji) A.hands = [V(-.3, 1.55, .66), V(.3, 1.55 + Math.sin(t * 7) * .07, .66)]; B.face.laugh = t > saji + 2; }
      sh(ADEGAN[3], S('diapain') - .2, (k) => shot([[-3.9, 2.6, Z + 2.9], [.2, 1.45, Z - .6]], [[-3.4, 2.4, Z + 2.5], [.4, 1.45, Z - .7]], k));
      sh(S('diapain') - .2, S('flash') - .2, (k) => dekat(T.bimo, k, 6.6, 16, 2.3, 1.85));
      sh(S('flash') - .2, S('masih') - 2.6, (k) => shot([[1.9, 2.1, Z + 6.6], [.4, .95, Z + .8]], [[1.0, 1.7, Z + 5.0], [.3, .85, Z + .8]], k));
      sh(S('masih') - 2.6, S('masih') + 1.4, (k) => shot([[-3.2, 3.0, Z + 7.6], [1.6, 1.5, Z - .3]], [[-2.0, 2.7, Z + 6.8], [2.6, 1.7, Z]], k));
      sh(S('masih') + 1.4, S('kilat') - .2, (k) => dekat(T.mandor, k, 7.4, -22, 2.5, 2.05));
      sh(S('kilat') - .2, S('kilat') + 4.4, (k) => dekat(T.arka, k, 6.8, 14, 2.6, 1.95));
      sh(S('kilat') + 4.4, S('borong') - .2, (k) => shot([[.7, 2.1, Z + 3.4], [.55, 1.05, Z + .2]], [[.6, 1.9, Z + 2.9], [.55, 1.05, Z + .2]], k));
      sh(S('borong') - .2, bayar, (k) => dekat(T.mandor, k, 7.0, -34, 2.3, 1.95));
      sh(bayar, saji, (k) => shot([[2.6, 3.0, Z + 6.4], [1.2, 1.4, Z]], [[2.0, 2.6, Z + 5.4], [1.1, 1.35, Z]], k));
      sh(saji, ADEGAN[4], (k) => shot([[-2.2, 2.6, Z + 8.4], [2.0, 1.6, Z - .2]], [[-.6, 2.9, Z + 9.8], [2.0, 1.55, Z - .2]], k));
    } else {
      isi = .07; gelas = 0; karton.rotation.y = 0; kartonA.visible = false; kartonB.visible = true; genangan.visible = true;
      const datang = ease(rentang(t, S('laris') - 1.7, S('laris') - .1)), diam = t > S('laris') - .2;
      taruh(T.arka, .2, Z + 1.2, .05); taruh(T.bimo, -1.65, Z + .95, .35);
      if (t < S('laris') - .2) { bukuKas.visible = true; const kipasan = t < S('kan') - .2; A.hands = [V(-.3, 1.35, .6), kipasan ? V(.35 + Math.sin(t * 11) * .1, 2.0, .7) : V(.3, 1.35, .6)]; A.face.keringat = true; if (!kipasan) { A.hx = .2; A.face.ly = .5; A.hands[1] = V(.2 + Math.sin(t * 12) * .08, 1.42, .66); spidol.visible = true; if (t > S('kan')) { A.hx = 0; A.face.ly = 0; A.face.laugh = t > E('kan') - 1.4; } }
        B.hands = [V(-.2, 1.45, .62), V(.2, 1.45 + Math.sin(t * 8) * .08, .62)]; B.hx = .15; if (t > S('untung')) { B.hx = -.05; B.face.laugh = t > S('untung') + 2.2; B.hands[1] = V(.8, 2.3 + Math.sin(t * 9) * .1, .35); B.bob += Math.abs(Math.sin(t * 8)) * .09; } koinLempar.slice(0, 3).forEach((k, j) => { const q = (t * 1.3 + j * .33) % 1; k.visible = true; const p = T.bimo.g.position; k.position.set(p.x + .25, 1.35 - q * q * .35, p.z + .45); k.rotation.set(q * 5, 0, q * 4); }); }
      if (t > S('laris') - 1.7) { const K = P.kumis; taruh(T.kumis, mix(6.5, 2.25, datang), Z + 1.25, mix(-Math.PI / 2, -.65, datang)); if (datang < 1) jalan(K, datang * 14, 1); K.hands = [V(-.15, 1.35, .55), V(.2, 1.4, .6)]; K.face.brow = -.1; kuitansi.visible = true;
        if (t > S('bukan') && t < E('bukan')) { K.hands[1] = V(.55, 1.8 + Math.sin(t * 7) * .09, .5); K.face.marah = true; } if (t > S('besok')) { K.hands[1] = V(.35 + Math.sin(t * 4) * .2, 2.1, .6); K.face.marah = true; } }
      if (diam) { A.hy = .5; B.hy = .45; A.face.kaget = t < S('permisi'); A.face.sedih = t > S('permisi') - .1; B.face.sedih = true; A.face.keringat = B.face.keringat = true;
        if (t > S('permisi') && t < E('permisi')) { A.hands[1] = V(.1, 1.75, .6); A.hands[0] = V(-.7, .9, .45); }
        if (t > S('untung22') && t < E('untung22') + .2) { B.hy = -.35; B.hands[1] = V(.0, 2.05, .62); } if (t > E('besok') - .2) { A.hy = 0; A.face.sedih = true; A.face.kaget = true; } }
      sh(ADEGAN[4], S('untung') - .2, (k) => dekat(T.arka, k, 7.6, 16, 2.45, 1.85));
      sh(S('untung') - .2, S('kan') - .2, (k) => shot([[-2.9, 2.4, Z + 7.4], [-.9, 1.4, Z + .9]], [[-2.4, 2.2, Z + 6.2], [-1.1, 1.45, Z + .9]], k));
      sh(S('kan') - .2, S('laris') - .9, (k) => dekat(T.arka, k, 6.4, -12, 2.4, 1.9));
      sh(S('laris') - .9, S('permisi') - .2, (k) => shot([[2.6, .7, Z + 7.0], [2.25, 1.1, Z + 1.25]], [[2.3, 1.6, Z + 7.6], [2.0, 2.15, Z + 1.25]], k));
      sh(S('permisi') - .2, S('bukan') - .2, (k) => dekat(T.arka, k, 6.0, 26, 2.3, 1.95));
      sh(S('bukan') - .2, S('untung22') - .2, (k) => shot([[-.6, 2.4, Z + 9.0], [.9, 1.55, Z + 1.0]], [[.4, 2.4, Z + 7.2], [1.7, 1.85, Z + 1.2]], k));
      sh(S('untung22') - .2, S('besok') - .2, (k) => dekat(T.bimo, k, 6.2, 8, 2.25, 1.9));
      sh(S('besok') - .2, S('besok') + 4.2, (k) => dekat(T.kumis, k, 6.6, -30, 2.35, 2.15));
      sh(S('besok') + 4.2, DUR + 1, (k) => dekat(T.arka, k, 4.6, 14, 2.45, 2.0));
    }
    matahari = [5, 13, Z + 9];
  }
  // isi ember, riak, dan gelas tersisa
  isiEmber.scale.y = 1; teh.scale.y = isi; teh.position.y = isi / 2; muka.position.y = isi + .004;
  muka.rotation.set(Math.sin(t * 8) * .09 * Math.min(goyang, 1.5), 0, Math.cos(t * 6.3) * .11 * Math.min(goyang, 1.5)); gelombang.forEach((g, j) => g.scale.setScalar(1 + ((t * (.6 + goyang) + j * .33) % 1) * .2)); esBatu.forEach((e, j) => (e.visible = isi > .1 || j < 2));
  gelasMeja.forEach((g, j) => (g.visible = j < gelas)); tumpukan.visible = true;
  // mulut mengikuti suara, lalu pose
  const who = bicara(t);
  if (who && P[who]) { P[who].face.open = clamp(.12 + env(t) * .85); P[who].face.laugh = false; P[who].hy += Math.sin(t * 2.1) * .04; }
  const kunci = String(adegan); const reset = kunci !== kunciLama || t < tLama || t - tLama > .1, dt = Math.min(1 / 30, Math.max(0, t - tLama)); kunciLama = kunci; tLama = t;
  const semua = { ...T, sepeda: pesepeda };
  for (const [n, o] of Object.entries(semua)) { const p = P[n]; if (!o.g.visible) continue; const kereta = adegan === 2 && (n === 'arka' || n === 'bimo') && t < S('rani') - .6;
    if (!kereta) p.hands = p.hands.map((h, j) => halus(n + j, h, dt, reset)); p.hy = halus(n + 'y', p.hy, dt, reset); p.hx = halus(n + 'x', p.hx, dt, reset); o.pose(p); }
  // benda yang dipegang
  if (adegan === 1 && T.bimo.g.visible) { const a = T.bimo.arms[0].hand.position, b = T.bimo.arms[1].hand.position; termosBimo.position.set((a.x + b.x) / 2, 1.22, .55); }
  if (T.rani.g.visible) { sapu.visible = true; sapu.position.copy(tangan(T.rani, 0)).add(V(0, -.2, 0)); sapu.rotation.set(0, 0, .18 + (t > S('rani') - 1 && t < S('rani') ? Math.sin(t * 14) * .2 : 0)); }
  if (bukuKas.visible) { bukuKas.position.copy(tangan(T.arka, t < S('kan') - .2 ? 1 : 0)).add(V(0, .08, .08)); bukuKas.rotation.set(-.2, .1, t < S('kan') - .2 ? Math.sin(t * 11) * .25 : 0); }
  if (spidol.visible) { spidol.position.copy(tangan(T.arka, 1)).add(V(0, .05, .1)); spidol.rotation.set(0, 0, -.5); }
  if (adegan === 4 && t > S('flash') && t < S('flash') + 1.6) { spidol.visible = true; spidol.position.copy(tangan(T.arka, 1)).add(V(-.02, -.05, .02)); spidol.rotation.set(.9, 0, -.3); }
  if (kuitansi.visible) { kuitansi.position.copy(tangan(T.kumis, 0).add(tangan(T.kumis, 1)).multiplyScalar(.5)).add(V(-.05, .06, .12)); kuitansi.rotation.set(-.15, -.5, 0); }
  if (adegan >= 4) ['mandor', 'kuli1', 'kuli2', 'kuli3'].forEach((n, j) => { if (adegan === 4 && t > E('borong') + 1.8 + j * .4 && T[n].g.visible) { gelasTangan[j].visible = true; gelasTangan[j].position.copy(tangan(T[n], 1)).add(V(0, .05, .09)); } });
  clouds.forEach((c, j) => (c.position.set(-16 + j * 10 + (t * .15) % 20, 12 + j % 2, adegan >= 3 ? MZ - 34 : -30)));
  sun.position.set(...matahari); sun.target.position.set(0, 0, matahari[2] > 40 ? matahari[2] - 9 : 0); sun.target.updateMatrixWorld();
  scene.fog.near = 30; scene.fog.far = 80;
  if (kameraFn) kameraFn();
  renderer.render(scene, cam);
}
window.CERITA = { S, E, DUR, ADEGAN, TUMPAH };
