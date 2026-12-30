import * as THREE from '/three/three.module.js';
const W = 1080, H = 1920;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.prepend(renderer.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color('#9fd6f5'); scene.fog = new THREE.Fog('#bfe4f7', 30, 75);
const cam = new THREE.PerspectiveCamera(38, W / H, .1, 200);
scene.add(new THREE.HemisphereLight('#fdf6e8', '#5a7a3a', 1.5));
const sun = new THREE.DirectionalLight('#fff0d0', 2.0); sun.position.set(8, 14, 10); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15 }); scene.add(sun);
const grad = new THREE.DataTexture(new Uint8Array([110, 190, 255]), 3, 1, THREE.RedFormat); grad.needsUpdate = true;
const mat = (c) => new THREE.MeshToonMaterial({ color: c, gradientMap: grad });
const inkM = new THREE.MeshBasicMaterial({ color: '#17171b', side: THREE.BackSide });
function mesh(g, c, parent = scene, x = 0, y = 0, z = 0, line = 0) {
  const m = new THREE.Mesh(g, typeof c === 'string' ? mat(c) : c); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m);
  if (line) { g.computeBoundingBox(); const s = new THREE.Vector3(); g.boundingBox.getSize(s); const o = new THREE.Mesh(g, inkM); o.scale.set(1 + 2 * line / s.x, 1 + 2 * line / s.y, 1 + 2 * line / s.z); m.add(o); }
  return m;
}
const box = (a, b, c) => new THREE.BoxGeometry(a, b, c), sph = (r, s = 32) => new THREE.SphereGeometry(r, s, s), cyl = (a, b, h, n = 16) => new THREE.CylinderGeometry(a, b, h, n);
const grp = (parent = scene, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

// ---------- lingkungan ----------
mesh(box(80, 1, 80), '#6fae46', scene, 0, -.5, 0);
for (const bx of [-3.4, 0, 3.4]) { mesh(box(2.2, .34, 7), '#8a5a30', scene, bx, .1, -3, .04); mesh(box(.5, .06, 7), '#4ab0e0', scene, bx + 1.55, .03, -3); }
for (let i = 0; i < 260; i++) { const x = rnd() * 24 - 12, z = rnd() * 16 - 4; const b = mesh(new THREE.ConeGeometry(.05, .22 + rnd() * .15, 5), '#579a34', scene, x, .1, z); b.rotation.z = rnd() - .5; }
for (let i = 0; i < 9; i++) mesh(cyl(.45, .45, .06, 8), '#c9c9c2', scene, -.3 + Math.sin(i * 1.3) * .35, .03, 1.2 + i * 1.05, .03);
function pepaya(x, z, ripe, s = 1) {
  const g = grp(scene, x, 0, z); g.scale.setScalar(s); mesh(cyl(.12, .18, 2.8), '#b79a6a', g, 0, 1.4, 0, .03);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, arm = grp(g, 0, 2.8, 0); arm.rotation.y = a; const st = mesh(cyl(.03, .03, 1.1, 6), '#4a7a2a', arm, .5, .18, 0); st.rotation.z = -1.25; const lf = mesh(sph(.42, 12), '#4f9a38', arm, 1.05, .34, 0, .03); lf.scale.set(1.3, .22, .85); }
  for (let i = 0; i < 7; i++) { const a = i * 2.4; const f = mesh(sph(.19, 16), ripe ? '#f59a22' : '#7ab642', g, Math.cos(a) * .25, 2.55 - i * .15, Math.sin(a) * .25, .025); f.scale.y = 1.45; }
}
for (const x of [-3.4, 0, 3.4]) for (const z of [-5.4, -3, -.8]) if (!(x === 0 && z > -1)) pepaya(x, z, z < -4, .95 + rnd() * .2);
function rumah(x, z, s = 1) {
  const g = grp(scene, x, 0, z); g.scale.setScalar(s); mesh(box(4, 2.4, 3), '#f2e8d0', g, 0, 1.2, 0, .05);
  const r = mesh(new THREE.ConeGeometry(3.3, 1.7, 4), '#c8432f', g, 0, 3.2, 0, .07); r.rotation.y = Math.PI / 4; r.scale.z = .8;
  mesh(box(.8, 1.5, .1), '#6a4224', g, 0, .75, 1.52, .04); for (const wx of [-1.3, 1.3]) mesh(box(.8, .7, .1), '#8ec8e8', g, wx, 1.4, 1.52, .05);
}
rumah(-5, -11); rumah(4.5, -12, 1.1);
for (let x = -9; x <= 9; x += .55) { mesh(cyl(.06, .06, 1.1, 6), '#c8a45a', scene, x, .55, -7.6); } for (const y of [.45, .9]) mesh(box(18.5, .07, .07), '#b08c44', scene, 0, y, -7.6);
for (let i = 0; i < 26; i++) { const x = i * 1.5 - 19 + rnd(), z = -16 - rnd() * 6; mesh(cyl(.25, .3, 2.5, 8), '#7a5230', scene, x, 1.25, z); mesh(sph(1.3 + rnd() * .8, 14), i % 2 ? '#3f8a3a' : '#57a040', scene, x, 3.3 + rnd(), z, .06); }
const clouds = []; for (let i = 0; i < 4; i++) { const g = grp(scene, -16 + i * 10, 11 + rnd() * 3, -30); for (let k = 0; k < 4; k++) { const c = mesh(sph(1 + rnd() * .6, 14), new THREE.MeshBasicMaterial({ color: '#ffffff' }), g, k * 1.3, rnd() * .4, 0); c.castShadow = false; } clouds.push(g); }
// sensor IoT
const sensor = grp(scene, -1.75, .25, .3); mesh(cyl(.04, .04, .7), '#c8ccd2', sensor, 0, .35, 0, .02); mesh(box(.34, .44, .2), '#f4f4f0', sensor, 0, .9, 0, .03); mesh(box(.22, .12, .02), '#7ad070', sensor, 0, .98, .11);
const rings = [0, 1, 2].map(() => { const r = mesh(new THREE.TorusGeometry(.25, .018, 8, 40, Math.PI * .6), new THREE.MeshBasicMaterial({ color: '#17171b', transparent: true }), sensor, 0, 1.15, 0); r.rotation.z = Math.PI * .2; return r; });

// ---------- tokoh ----------
const UP = new THREE.Vector3(0, 1, 0);
function tube(parent, r, c) { const m = mesh(cyl(1, 1, 1, 10), c, parent); m.scale.set(r, 1, r); return m; }
function setTube(m, a, b) { const d = b.clone().sub(a), L = d.length(); m.position.copy(a).addScaledVector(d, .5); m.scale.y = L; m.quaternion.setFromUnitVectors(UP, d.normalize()); }
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function tokoh(kind) {
  const R = kind === 'raka', g = grp(scene), body = grp(g);
  const legs = [-1, 1].map(() => tube(g, R ? .075 : .14, R ? '#17171b' : '#e3d6b4'));
  for (const d of [-1, 1]) { const boot = grp(g, d * .2, 0, 0); mesh(cyl(.15, .15, .36), R ? '#fbfaf6' : '#d8c49a', boot, 0, .24, 0, .03); const toe = mesh(sph(.17), R ? '#fbfaf6' : '#d8c49a', boot, 0, .1, .1, .03); toe.scale.set(1, .65, 1.35); }
  const shirt = R ? '#d0463c' : '#efe6cb';
  mesh(cyl(.3, .36, .85, 24), shirt, body, 0, 1.45, 0, .035);
  if (R) { for (const y of [1.2, 1.42, 1.64]) mesh(cyl(.37, .37, .03, 24), '#8a241c', body, 0, y, 0).scale.set(.95 - (y - 1.2) * .1, 1, .95 - (y - 1.2) * .1);
    for (const d of [-1, 1]) { const v = mesh(box(.23, .72, .1), '#7f9a54', body, d * .2, 1.45, .29, .025); v.rotation.y = d * .3; mesh(box(.17, .15, .04), '#8ca860', body, d * .21, 1.3, .36, .012); mesh(box(.17, .13, .04), '#8ca860', body, d * .21, 1.62, .35, .012); }
    mesh(box(.5, .7, .1), '#7f9a54', body, 0, 1.45, -.3, .025);
  } else { mesh(cyl(.37, .37, .1, 24), '#4a3a2a', body, 0, 1.08, 0, .02); mesh(box(.13, .1, .05), '#c8ccd2', body, 0, 1.08, .37, .01); for (const y of [1.3, 1.46, 1.62]) mesh(sph(.028, 8), '#17171b', body, 0, y, .335 - (y - 1.3) * .09); mesh(box(.17, .16, .03), '#e2d7b6', body, .17, 1.6, .29, .012); }
  for (const d of [-1, 1]) { const col = mesh(new THREE.ConeGeometry(.1, .2, 3), shirt, body, d * .13, 1.9, .22, .015); col.rotation.z = d * 2.4; }
  const head = grp(body, 0, 2.42, 0);
  mesh(sph(.52), '#fdfcf8', head, 0, 0, 0, .04);
  for (const d of [-1, 1]) mesh(sph(.11, 16), '#fdfcf8', head, d * .52, -.04, 0, .025);
  const eyes = [], arcs = [];
  for (const d of [-1, 1]) {
    const e = mesh(sph(.062, 16), new THREE.MeshBasicMaterial({ color: '#17171b' }), head, d * .18, .03, .49); e.scale.y = 1.4; eyes.push(e);
    const a = mesh(new THREE.TorusGeometry(.085, .022, 8, 24, Math.PI), new THREE.MeshBasicMaterial({ color: '#17171b' }), head, d * .18, .0, .5); arcs.push(a);
    const brow = mesh(new THREE.TorusGeometry(.11, .018, 8, 20, Math.PI * .6), new THREE.MeshBasicMaterial({ color: '#17171b' }), head, d * .18, .09, .49); brow.rotation.z = Math.PI * .2;
  }
  const mouth = mesh(new THREE.CircleGeometry(.14, 28, Math.PI, Math.PI), new THREE.MeshBasicMaterial({ color: '#4a1a1a' }), head, 0, -.17, .515);
  if (R) {
    const cap = mesh(new THREE.SphereGeometry(.545, 32, 16, 0, Math.PI * 2, 0, Math.PI * .36), '#f4f2ec', head, 0, .03, -.02, .03); cap.rotation.x = -.18;
    const brim = mesh(cyl(.28, .28, .06, 24), '#e6e3da', head, 0, .28, -.55, .025); brim.scale.z = 1.1;
    for (let i = 0; i < 6; i++) { const h = mesh(new THREE.ConeGeometry(.08, .26, 6), '#2a2a30', head, -.25 + i * .1, .36 + Math.sin(i) * .03, .4, .015); h.rotation.set(.9, 0, (i - 2.5) * -.35); }
  } else {
    mesh(cyl(.78, .78, .06, 36), '#c29a64', head, 0, .3, 0, .03); mesh(cyl(.38, .46, .38, 28), '#c29a64', head, 0, .5, 0, .03); mesh(cyl(.455, .47, .1, 28), '#7a5630', head, 0, .37, 0);
    for (const d of [-1, 1]) { const m = mesh(sph(.12, 16), '#d8d8d8', head, d * .11, -.12, .52, .018); m.scale.set(1.35, .5, .5); m.rotation.z = d * -.3; mesh(sph(.14, 12), '#9a9a9a', head, d * .46, .08, -.05).scale.set(.5, 1.1, 1); }
    mouth.position.y = -.22;
  }
  const arms = [-1, 1].map((d) => ({ d, up: tube(g, .075, shirt), lo: tube(g, .062, '#17171b'), hand: mesh(sph(.12, 16), '#fdfcf8', g, 0, 0, 0, .025) }));
  const pose = (p) => {
    const bob = p.bob || 0; body.position.y = bob; body.rotation.z = p.lean || 0; body.rotation.x = p.tilt || 0;
    head.rotation.set(p.hx || 0, p.hy || 0, p.hz || 0);
    legs.forEach((l, i) => { const d = i ? 1 : -1; setTube(l, V(d * .17, 1.08 + bob, 0), V(d * .2, .35, 0)); });
    arms.forEach((a, i) => { const sh = V(a.d * .34, 1.78 + bob, 0), hand = p.hands[i].clone(); hand.y += bob; const el = sh.clone().lerp(hand, .5).add(V(a.d * .2, -.1, -.05)); setTube(a.up, sh, el); setTube(a.lo, el, hand); a.hand.position.copy(hand); });
    const laugh = p.face === 'laugh';
    eyes.forEach((e) => (e.visible = !laugh)); arcs.forEach((a) => (a.visible = laugh));
    mouth.scale.set(laugh ? 1.35 : 1, laugh ? 1.25 + Math.abs(Math.sin(p.t * 14)) * .5 : p.talk ? .35 + Math.abs(Math.sin(p.t * 13)) * .8 : .8, 1);
  };
  return { g, pose, arms };
}
const raka = tokoh('raka'), hendra = tokoh('hendra');
for (const c of [raka, hendra]) c.g.traverse((o) => { if (o.isMesh) o.receiveShadow = false; });
raka.g.position.set(-.75, 0, 1.2); raka.g.rotation.y = .35;
hendra.g.position.set(1.35, 0, 1.6); hendra.g.rotation.y = -.45;
// HP di tangan kiri Raka, gembor di tangan kanan
const phone = grp(raka.g); mesh(box(.2, .34, .04), '#8a8f98', phone, 0, 0, 0, .02); mesh(box(.15, .26, .01), new THREE.MeshBasicMaterial({ color: '#eaffdf' }), phone, 0, 0, .027); mesh(sph(.045, 8), '#4f9a38', phone, 0, .02, .035).scale.set(1.3, .7, .2);
const can = grp(raka.g); mesh(cyl(.2, .22, .34), '#2f8fd0', can, 0, 0, 0, .025); const spout = mesh(cyl(.03, .05, .5), '#2f8fd0', can, -.3, .08, .1, .015); spout.rotation.z = 1.1; mesh(new THREE.TorusGeometry(.14, .025, 8, 24, Math.PI), '#17171b', can, 0, .18, 0);
const drops = Array.from({ length: 36 }, () => mesh(sph(.028, 8), new THREE.MeshBasicMaterial({ color: '#7ad0ff' }), raka.g));
const splash = mesh(new THREE.TorusGeometry(.2, .012, 8, 32), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true }), raka.g); splash.rotation.x = -Math.PI / 2;

const ease = (k) => k * k * (3 - 2 * k), clamp = (v) => Math.max(0, Math.min(1, v));
export function frame(t) {
  clouds.forEach((c, i) => (c.position.x = -16 + i * 10 + t * .15));
  rings.forEach((r, i) => { const k = (t * .9 + i / 3) % 1; r.scale.setScalar(.6 + k * 1.3); r.material.opacity = 1 - k; });
  // Raka menyiram (0-4 dtk dan 8 dtk ke atas tersenyum)
  const water = t < 8.1;
  const sw = Math.sin(t * 3.2);
  raka.pose({ t, bob: Math.sin(t * 3.2) * .025, tilt: water ? .08 : 0, hy: t > 4 && t < 8.1 ? .5 : sw * .06, hx: water && t < 4 ? .12 : 0, face: 'smile', talk: t > 10.3 && t < 12.3,
    hands: [V(-.78, water ? 1.25 + sw * .08 : 1.2, .55 + (water ? sw * .1 : 0)), t > 8.3 && t < 10.2 ? V(.75, 2.2 + Math.sin(t * 9) * .08, .35) : V(.55, 1.68, .55)] });
  const hl = raka.arms[0].hand.position;
  can.visible = water; can.position.set(hl.x, hl.y - .14, hl.z); can.rotation.z = .35 + Math.max(0, sw) * .25;
  const hr = raka.arms[1].hand.position; phone.position.set(hr.x, hr.y + .14, hr.z + .06);
  const sx = hl.x - .55, sy = hl.y + .02, sz = hl.z + .1;
  drops.forEach((d, i) => { const k = (t * 1.5 + i / 36) % 1; d.visible = water; d.position.set(sx - k * .28 + Math.sin(i * 7) * .06 * k, sy - k * k * (sy - .1), sz + Math.cos(i * 5) * .08 * k); });
  splash.visible = water; const sk = (t * 2) % 1; splash.position.set(sx - .28, .06, sz); splash.scale.setScalar(.5 + sk * 1.4); splash.material.opacity = 1 - sk;
  // Pak Hendra: melihat, lalu tertawa
  const laugh = t >= 4.0 && t < 8.1, j = laugh ? Math.abs(Math.sin(t * 11)) : 0;
  hendra.pose({ t, bob: laugh ? j * .12 : Math.sin(t * 2.4 + 1) * .02, lean: laugh ? Math.sin(t * 11) * .05 : 0, tilt: laugh ? -.12 : 0, hy: laugh ? -.1 : -.35, hz: laugh ? Math.sin(t * 5.5) * .08 : 0, face: laugh ? 'laugh' : 'smile', talk: t > 6.1 && t < 7.9,
    hands: laugh ? [V(-.95, 2.0 + j * .1, .55), V(.22, 1.3 + j * .05, .42)] : [V(-.55, 1.05, .15), V(.55, 1.05, .15)] });
  // kamera: lebar, dekat Raka, dekat Hendra, berdua
  const look = V(0, 0, 0), pos = V(0, 0, 0);
  if (t < 4) { const k = ease(clamp(t / 4)); pos.set(3.6 - 2.4 * k, 5.2 - 1.4 * k, 17 - 3.2 * k); look.set(.3, 1.55, .6); }
  else if (t < 6.1) { const k = ease(clamp((t - 4) / 2.1)); pos.set(-.2, 3.0, 11 - .8 * k); look.set(.75, 1.9, 1.4); }
  else if (t < 8.2) { const k = ease(clamp((t - 6.1) / 2.1)); pos.set(.4 + .3 * k, 2.6, 8.4 - .6 * k); look.set(1.2, 2.15, 1.6); }
  else if (t < 10.2) { const k = ease(clamp((t - 8.2) / 2)); pos.set(.1, 2.8, 9.0 - .7 * k); look.set(-.6, 1.95, 1.2); }
  else { const k = ease(clamp((t - 10.2) / 2.8)); pos.set(.3, 3.4 + .8 * k, 13 + 2 * k); look.set(.3, 1.65, 1.0); }
  cam.position.copy(pos); cam.lookAt(look);
  renderer.render(scene, cam);
}
