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
