// ---------- cerita penuh: petani pepaya ----------
const kedip = (t, off) => { const k = (t + off) % 3.1; return k < .16 ? Math.sin(k / .16 * Math.PI) : 0; };
const WORDS = window.WORDS, S = [], E = [];
for (const w of WORDS) { if (S[w.line + 1] === undefined) S[w.line + 1] = w.s; E[w.line + 1] = w.e; }
const DUR = window.DUR; S[17] = DUR;
const kata = (line, prefix) => { const w = WORDS.find((q) => q.line === line - 1 && q.w.toLowerCase().startsWith(prefix)); return w ? w.s : S[line]; };
const env = (t) => window.ENV ? clamp((window.ENV[Math.round(t * 30)] || 0) * 1.5) : 0;
const talking = (t, a, b) => t >= a && t <= b && WORDS.some((w) => t >= w.s - .03 && t <= w.e + .03);
const bicaraSiapa = (t) => { const w = WORDS.find((q) => t >= q.s - .04 && t <= q.e + .04 && q.who !== 'n'); return w ? w.who : ''; };
// pegas: tangan dan kepala mengayun halus menuju pose baru (direset tiap ganti adegan)
const pegas = {}; let pegasKunci = '', pegasT = -9;
function halus(nama, target, dt, reset) {
  const skalar = typeof target === 'number'; let p = pegas[nama];
  if (!p || reset) p = pegas[nama] = { x: skalar ? target : target.clone(), v: skalar ? 0 : V(0, 0, 0) };
  const om = 17, z = .82, n = 4, h = dt / n;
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

// ---------- gerak dasar ----------
const HANDS = () => [V(-.5, 1.12, .08), V(.5, 1.12, .08)];
const FEET = () => [{ x: -.17, y: 0, z: 0 }, { x: .17, y: 0, z: 0 }];
const wajahDasar = (t, off) => ({ laugh: false, open: 0, blink: kedip(t, off), lx: 0, ly: 0, brow: .15, frown: false });
function dasar(t, off) { const i = Math.sin(t * 2.2 + off); return { bob: i * .008, breath: i * .008, tilt: 0, twist: 0, lean: 0, sway: Math.sin(t * 1.2 + off) * .012, hx: 0, hy: 0, hz: 0, hands: HANDS(), feet: FEET(), face: wajahDasar(t, off) }; }
function jalanKaki(p, ph, kuat) { p.feet = [-1, 1].map((s) => { const q = ph + (s > 0 ? Math.PI : 0); return { x: s * .17, z: Math.sin(q) * .26 * kuat, y: Math.max(0, Math.cos(q)) * .16 * kuat, rx: -Math.max(0, Math.cos(q)) * .25 * kuat }; }); p.bob += Math.abs(Math.sin(ph)) * .07 * kuat; p.tilt += .07 * kuat; p.twist = Math.sin(ph) * .09 * kuat; p.hands[0].z += Math.sin(ph) * .22 * kuat; p.hands[1].z -= Math.sin(ph) * .22 * kuat; }
function tertawa(p, t, k) { const j = Math.abs(Math.sin(t * 8.5)) * k; p.bob += j * .09; p.tilt += -.2 * k + j * .07; p.lean = Math.sin(t * 4.25) * .06 * k; p.sway += Math.sin(t * 4.25) * .045 * k; p.hx = -.14 * k + j * .1; p.hz = Math.sin(t * 4.25) * .12 * k; p.face.laugh = k > .5; p.face.open = k > .5 ? .7 + Math.abs(Math.sin(t * 8.5)) * .3 : p.face.open; p.face.brow = k; }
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
  let n = 1; while (n < 16 && t >= S[n + 1]) n++;
  const a = S[n], d = S[n + 1] - a, k = clamp((t - a) / d), u = t - a;
  clouds.forEach((c, i) => (c.position.x = -16 + i * 10 + (t * .15) % 20));
  rings.forEach((r, i) => { const q = (t * .9 + i / 3) % 1; r.scale.setScalar(.6 + q * 1.3); r.material.opacity = 1 - q; });
  semuaProp.forEach((o) => (o.visible = false));
  air.forEach((o) => (o.visible = false)); riak.visible = false; can.visible = false; phone.visible = false; muda.visible = false; sensor.visible = true;
  raka.g.visible = hendra.g.visible = false;
  hendra.head.add(hendra.topi); hendra.topi.position.set(0, .29, -.02); hendra.topi.rotation.set(-.13, 0, 0); hendra.topi.scale.setScalar(1);
  langit('siang'); kebun('jarang');
  const R = dasar(t, .4), H = dasar(t, 1.9);
  let pegangHP = false, pegangGembor = false;

  if (n === 1) {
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
    taruh(raka, .1, 1.35, -.75); R.tilt = .28 + Math.sin(t * 4) * .1; R.hands = [V(-.45, 1.0 + Math.sin(t * 4) * .2, .65), V(.45, 1.0 + Math.cos(t * 4) * .2, .65)];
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
    const tunjuk = t > kata(8, 'buahmu'), b = kata(8, 'menanam');
    H.hands = tunjuk ? [V(-1.05, 2.1 + Math.sin(t * 9) * .1, .45), V(.5, 1.3, .3)] : [V(-1.02, 1.85, .48), V(.16, 1.33, .45)];
    if (talking(t, b, a + d - .2)) H.face.open = clamp(.35 + env(t) * .7);
    if (t < b) shot(K.dua, K.dua2, u / (b - a)); else if (!tunjuk) shot(K.hendra, K.hendra2, (t - b) / 2.5); else shot(K.dua2, K.dua, k);
  } else if (n === 9) {
    langit('siang', 'sore', ease(u / 1.2)); taruh(raka, -.9, 1.3, .15); taruh(hendra, 1.25, 1.55, -.55);
    pegangHP = true; R.hands = [V(-.55, 1.3, .15), V(.42, 1.55, .5)]; R.face.open = talking(t, kata(9, 'kita'), a + d) ? clamp(env(t)) : 0; R.hz = .06; R.face.brow = .5;
    H.hands = [V(.2, 1.52, .5), V(-.2, 1.6, .46)]; H.face.frown = true; H.face.brow = -.2; H.hy = -.4;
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
  const siapa = bicaraSiapa(t);
  for (const [who, p] of [['r', R], ['h', H]]) {
    if (siapa === who) { p.face.open = clamp(.12 + env(t) * .85); p.face.laugh = p.face.laugh && n === 8 && t < kata(8, 'menanam'); p.hands[1].y += Math.sin(t * 5.2) * .07; p.hands[1].x += Math.sin(t * 3.1) * .05; p.hy += Math.sin(t * 2.6) * .05; p.bob += Math.abs(Math.sin(t * 5.2)) * .012; }
  }
  const kunciAdegan = n + (n === 1 && t >= kata(1, 'tiga') ? 'b' : '') + (n === 11 && t >= kata(11, 'satu') ? 'b' : '');
  const reset = kunciAdegan !== pegasKunci || t < pegasT || t - pegasT > .1, dt = Math.min(1 / 30, Math.max(0, t - pegasT)); pegasKunci = kunciAdegan; pegasT = t;
  for (const [nm, p] of [['r', R], ['h', H]]) { p.hands = p.hands.map((h, i) => halus(nm + 'h' + i, h, dt, reset)); p.hx = halus(nm + 'x', p.hx, dt, reset); p.hy = halus(nm + 'y', p.hy, dt, reset); }
  if (raka.g.visible) raka.pose(R);
  if (hendra.g.visible) hendra.pose(H);
  if (n === 12 && hendra.g.visible) { hendra.g.updateMatrixWorld(true); irisan.position.copy(hendra.g.localToWorld(H.hands[0].clone().add(V(.08, .12, .12)))); }
  if (n === 14 && u > .9) { const lp = ease((u - 1.0) / .8); hendra.topi.position.copy(H.hands[1]).add(V(-.08, .02, .1)); hendra.topi.rotation.set(mix(0, 1.15, lp), 0, 0); }
  if (raka.g.visible && pegangHP) { phone.visible = true; const p = raka.arms[1].hand.position; phone.position.set(p.x, p.y + .14, p.z + .09); phone.rotation.set(-.12, -.18, -.08); }
  if (raka.g.visible && pegangGembor) { can.visible = true; const p = raka.arms[0].hand.position; can.position.set(p.x - .03, p.y - .2, p.z); can.rotation.set(0, 0, 0); }
  baling.forEach((b, i) => (b.rotation.y = t * 40 + i));
  renderer.render(scene, cam);
}
window.CERITA = { S, W: kata, DUR };
