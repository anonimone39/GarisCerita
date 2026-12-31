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
