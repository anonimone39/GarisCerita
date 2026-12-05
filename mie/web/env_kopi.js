// ---------- props and backdrops for "Kopi: dari dataran tinggi Ethiopia ke cangkir dunia" ----------
const COFFEE_RED = '#c8281e', COFFEE_LEAF = '#2f7d46', COFFEE_LEAF2 = '#3f9a58', COFFEE_BROWN = '#6b3a1e';

function coffeeBean(ctx, x, y, s = 1, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ellipse(ctx, 0, 0, 26, 36); fillStroke(ctx, COFFEE_BROWN, 5);
  ctx.beginPath(); ctx.moveTo(0, -34); ctx.bezierCurveTo(-14, -12, 14, 12, 0, 34); ctx.lineWidth = 5; ctx.strokeStyle = '#2a140a'; ctx.stroke();
  ellipse(ctx, -9, -14, 5, 9, .3); ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.fill();
  ctx.restore();
}
function cherry(ctx, x, y, s = 1) { circle(ctx, x, y, 15 * s); fillStroke(ctx, COFFEE_RED, 4); ellipse(ctx, x - 5 * s, y - 5 * s, 4 * s, 2.4 * s, -.6); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fill(); }

function coffeeTree(ctx, x, y, s, t, o = {}) {
  const ripe = o.ripe == null ? 1 : o.ripe, rust = o.rust || 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 1.4 + x * .01) * .012);
  ellipse(ctx, 0, 6, 80, 16); ctx.fillStyle = 'rgba(0,0,0,.16)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-12, 0); ctx.quadraticCurveTo(-8, -120, -2, -230); ctx.lineTo(8, -230); ctx.quadraticCurveTo(8, -120, 14, 0); ctx.closePath(); fillStroke(ctx, '#7a4a2a', 6);
  const L = [[-1, -70, 70], [1, -100, 80], [-1, -140, 78], [1, -170, 72], [-1, -200, 64], [1, -226, 56], [0, -246, 40]];
  L.forEach(([sd, ly, w], i) => { ctx.save(); ctx.translate(sd * 4, ly); ctx.rotate(sd * (1.0 - i * .07) + Math.sin(t * 1.8 + i) * .03); ellipse(ctx, sd * w * .55, 0, w * .62, w * .22); fillStroke(ctx, mix(i % 2 ? COFFEE_LEAF : COFFEE_LEAF2, '#b08a2a', rust * .85), 5); if (rust > 0) for (let q = 0; q < 3; q++) { circle(ctx, sd * (w * .35 + q * 16), (q - 1) * 5, 6 * rust + 1); ctx.fillStyle = '#e8721c'; ctx.fill(); } ctx.restore(); });
  if (ripe > 0 && rust < .5) for (const [cx, cy] of [[-52, -82], [50, -112], [-58, -150], [56, -178], [-40, -206], [14, -128], [-14, -176]]) { ctx.save(); ctx.globalAlpha = clamp(ripe); cherry(ctx, cx, cy, 1 + (o.big ? .3 : 0)); cherry(ctx, cx + 20, cy + 10, .9); ctx.restore(); }
  ctx.restore();
}

function steam(ctx, x, y, t, s = 1, n = 3) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const ph = (t * .7 + i * .33) % 1; ctx.globalAlpha = Math.sin(ph * Math.PI) * .85; ctx.lineWidth = 9; ctx.strokeStyle = '#fff';
    ctx.beginPath(); const bx = -34 + i * 34; ctx.moveTo(bx, -ph * 70); ctx.bezierCurveTo(bx + 18, -ph * 70 - 26, bx - 18, -ph * 70 - 52, bx, -ph * 70 - 80); ctx.stroke();
  }
  ctx.restore();
}
function cup(ctx, x, y, s = 1, t = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 4, 120, 22); fillStroke(ctx, o.saucer || '#f6f1e8', 6);
  ctx.beginPath(); ctx.arc(76, -46, 34, -1.3, 1.3); ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 7; ctx.strokeStyle = o.col || '#f6f1e8'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-72, -86); ctx.lineTo(72, -86); ctx.quadraticCurveTo(66, 0, 0, 2); ctx.quadraticCurveTo(-66, 0, -72, -86); ctx.closePath(); fillStroke(ctx, o.col || '#f6f1e8', 6);
  ellipse(ctx, 0, -86, 72, 16); fillStroke(ctx, '#5a2e14', 5);
  ellipse(ctx, -16, -90, 22, 4, -.1); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fill();
  if (o.steam !== false) steam(ctx, 0, -104, t, 1.1);
  ctx.restore();
}
function goat(ctx, x, y, s, t, o = {}) {
  const jump = o.jump ? Math.abs(Math.sin(t * 7 + (o.ph || 0))) * 46 : 0;
  ctx.save(); ctx.translate(x, y - jump); ctx.scale(s * (o.f || 1), s);
  ellipse(ctx, 0, jump + 4, 70, 12); ctx.fillStyle = 'rgba(0,0,0,.16)'; ctx.save(); ctx.translate(0, 0); ctx.fill(); ctx.restore();
  for (const lx of [-42, -18, 22, 46]) { rrect(ctx, lx - 6, -56, 12, 56, 4); fillStroke(ctx, '#ead9bd', 5); }
  ellipse(ctx, 0, -86, 78, 44); fillStroke(ctx, '#f3e6cf', 6);
  ctx.beginPath(); ctx.moveTo(-72, -96); ctx.lineTo(-92, -112); ctx.lineTo(-70, -84); ctx.closePath(); fillStroke(ctx, '#f3e6cf', 5);
  ellipse(ctx, 76, -128, 32, 28, -.3); fillStroke(ctx, '#f3e6cf', 6);
  ellipse(ctx, 100, -118, 18, 14, -.3); fillStroke(ctx, '#e8d6b6', 5);
  circle(ctx, 80, -134, 5); ctx.fillStyle = INK; ctx.fill();
  ctx.beginPath(); ctx.moveTo(68, -154); ctx.quadraticCurveTo(52, -196, 78, -206); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = '#8a6a3a'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(86, -108); ctx.lineTo(90, -80); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}
function mortar(ctx, x, y, s, t, o = {}) {
  const hit = o.on === false ? 0 : Math.abs(Math.sin(t * 5));
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-70, -90); ctx.lineTo(70, -90); ctx.quadraticCurveTo(64, 0, 0, 4); ctx.quadraticCurveTo(-64, 0, -70, -90); ctx.closePath(); fillStroke(ctx, '#8a8f99', 6);
  ellipse(ctx, 0, -90, 70, 16); fillStroke(ctx, '#3a2418', 5);
  for (let i = 0; i < 4; i++) coffeeBean(ctx, -30 + i * 20, -94 + (i % 2) * 4, .34, i);
  ctx.save(); ctx.translate(24, -150 + hit * 56); ctx.rotate(.18); rrect(ctx, -12, -120, 24, 130, 10); fillStroke(ctx, '#a8adb6', 6); ellipse(ctx, 0, 10, 20, 15); fillStroke(ctx, '#a8adb6', 6); ctx.restore();
  ctx.restore();
}
function sufiHouse(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const wall = o.wall || '#efe3c8';
  rrect(ctx, -230, -300, 460, 300, 8); fillStroke(ctx, wall, 7);
  ctx.save(); rrect(ctx, -230, -300, 460, 300, 8); ctx.clip(); ctx.fillStyle = 'rgba(60,40,20,.14)'; ctx.fillRect(40, -300, 200, 300); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-120, -300); ctx.bezierCurveTo(-120, -460, 120, -460, 120, -300); ctx.closePath(); fillStroke(ctx, o.dome || '#3f8f9f', 7);
  line(ctx, 0, -420, 0, -500, 7, INK); circle(ctx, 0, -508, 12); fillStroke(ctx, '#f2c230', 4);
  for (const wx of [-170, 170]) { rrect(ctx, wx - 24, -240, 48, 90, [24, 24, 0, 0]); fillStroke(ctx, o.lit === false ? '#2a2f4a' : '#ffd95a', 5); }
  rrect(ctx, -52, -190, 104, 190, [52, 52, 0, 0]); fillStroke(ctx, '#4a2e1a', 6);
  if (o.lit !== false) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, -100, 10, 0, -100, 380); g.addColorStop(0, 'rgba(255,210,120,.35)'); g.addColorStop(1, 'rgba(255,210,120,0)'); ctx.fillStyle = g; ctx.fillRect(-400, -500, 800, 700); ctx.restore(); }
  ctx.restore();
}
function bulb(ctx, x, y, s, a = 1, t = 0) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(x, y + Math.sin(t * 5) * 6); ctx.scale(s * backOut(clamp(a)), s * backOut(clamp(a)));
  for (let i = 0; i < 8; i++) { const an = i / 8 * TAU; line(ctx, Math.cos(an) * 74, Math.sin(an) * 74, Math.cos(an) * 104, Math.sin(an) * 104, 8, '#ffb000'); }
  circle(ctx, 0, 0, 52); fillStroke(ctx, '#ffe14d', 7); rrect(ctx, -22, 46, 44, 34, 8); fillStroke(ctx, '#9aa0aa', 6);
  ellipse(ctx, -16, -16, 10, 16, .5); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill(); ctx.restore();
}
function lantern(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line(ctx, 0, -120, 0, -50, 5, INK);
  rrect(ctx, -26, -50, 52, 76, 14); fillStroke(ctx, '#ffd95a', 6); rrect(ctx, -32, -62, 64, 16, 6); fillStroke(ctx, '#7a4a2a', 5); rrect(ctx, -32, 22, 64, 14, 6); fillStroke(ctx, '#7a4a2a', 5);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, -12, 4, 0, -12, 180); g.addColorStop(0, 'rgba(255,220,130,.5)'); g.addColorStop(1, 'rgba(255,200,100,0)'); ctx.fillStyle = g; ctx.fillRect(-200, -200, 400, 400); ctx.restore();
  ctx.restore();
}
function sackBeans(ctx, x, y, s, t) { sack(ctx, x, y, s, '#d8b883'); for (let i = 0; i < 3; i++) coffeeBean(ctx, x - 30 * s + i * 30 * s, y - 150 * s, .5 * s, i * 1.1 - .8); }
function basketCherry(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < 12; i++) cherry(ctx, -70 + (i % 6) * 28, -36 - (i % 2) * 12 - Math.floor(i / 6) * 18, 1);
  ctx.beginPath(); ctx.moveTo(-100, -30); ctx.quadraticCurveTo(-98, 80, 0, 90); ctx.quadraticCurveTo(98, 80, 100, -30); ctx.closePath(); fillStroke(ctx, '#c98d56', 6);
  ellipse(ctx, 0, -30, 100, 20); fillStroke(ctx, '#d9a066', 6); ctx.restore();
}
function moonStars(ctx, t) {
  ctx.save(); circle(ctx, 840, 330, 80); ctx.fillStyle = '#fff3c4'; ctx.fill(); circle(ctx, 870, 310, 70); ctx.fillStyle = '#16204a'; ctx.fill();
  const R = rng(7); for (let i = 0; i < 40; i++) { const x = R() * 1080, y = 120 + R() * 760, tw = .5 + .5 * Math.sin(t * 3 + i); ctx.globalAlpha = .4 + .6 * tw; circle(ctx, x, y, 2 + R() * 3); ctx.fillStyle = '#fff'; ctx.fill(); } ctx.restore();
}
function dhow(ctx, x, y, s, t, f = 1) { drawShip(ctx, x, y, s, t, { flag: '#2f63c9', hull: '#8a5a2c', sail: '#f2ead2', stripe: '#e0a52a', ph: 1, flip: f }); }

// ---------- backdrops ----------
function roomBG(ctx, t, cam) {
  applyCam(ctx, cam, .3); const g = ctx.createLinearGradient(0, -200, 0, 1400); g.addColorStop(0, '#ffe3b0'); g.addColorStop(1, '#f2b873'); ctx.fillStyle = g; ctx.fillRect(-1200, -1200, 3500, 3200);
  rrect(ctx, 560, 380, 380, 440, 14); fillStroke(ctx, '#ffd9a0', 8);
  const wg = ctx.createLinearGradient(0, 400, 0, 800); wg.addColorStop(0, '#ff9d6b'); wg.addColorStop(1, '#ffe9c4'); ctx.save(); rrect(ctx, 570, 390, 360, 420, 10); ctx.clip(); ctx.fillStyle = wg; ctx.fillRect(560, 380, 380, 440); drawSun(ctx, 760, 700, 70, t, 1.0); ctx.restore();
  line(ctx, 750, 390, 750, 810, 8, '#7a4a2a'); line(ctx, 570, 600, 930, 600, 8, '#7a4a2a');
  applyCam(ctx, cam, 1); ctx.fillStyle = '#c98d56'; ctx.fillRect(-1200, 1500, 3500, 1200); ctx.fillStyle = 'rgba(90,40,10,.15)'; for (let i = 0; i < 10; i++) ctx.fillRect(-1200, 1520 + i * 90, 3500, 6);
}
function highlandBG(ctx, t, cam) {
  applyCam(ctx, cam, .08); drawSky(ctx, '#6ac0ee', '#fdeccb', -300, 1000);
  applyCam(ctx, cam, .1); drawSun(ctx, 230, 320, 80, t, 1.0);
  applyCam(ctx, cam, .15); drawCloud(ctx, 640 + t * 5, 340, 120, 3); drawCloud(ctx, 130, 520, 80, 4);
  applyCam(ctx, cam, .3); ctx.beginPath(); ctx.moveTo(-200, 1040); for (let i = 0; i <= 8; i++) ctx.lineTo(-200 + i * 190, 760 + (i % 2 ? 80 : -60) + Math.sin(i * 1.3) * 60); ctx.lineTo(1500, 1040); ctx.closePath(); fillStroke(ctx, '#7fae7a', 6);
  applyCam(ctx, cam, .55); ctx.beginPath(); ctx.moveTo(-300, 1120); ctx.quadraticCurveTo(200, 900, 600, 1010); ctx.quadraticCurveTo(900, 1090, 1500, 940); ctx.lineTo(1500, 1300); ctx.lineTo(-300, 1300); ctx.closePath(); fillStroke(ctx, '#58a14a', 6);
  applyCam(ctx, cam, 1); const g = ctx.createLinearGradient(0, 1130, 0, 2400); g.addColorStop(0, '#6fb455'); g.addColorStop(1, '#3f8a3a'); ctx.fillStyle = g; ctx.fillRect(-1200, 1130, 3500, 1300);
  ctx.beginPath(); ctx.moveTo(-1200, 1130); ctx.lineTo(2300, 1130); ctx.lineWidth = 12; ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.stroke();
}
function portBG(ctx, t, cam) {
  applyCam(ctx, cam, .08); drawSky(ctx, '#ffb27a', '#ffeccb', -300, 960);
  applyCam(ctx, cam, .1); drawSun(ctx, 840, 480, 90, t, 1.1);
  applyCam(ctx, cam, .15); drawCloud(ctx, 200 + t * 4, 380, 110, 9);
  applyCam(ctx, cam, .55); drawSea(ctx, 930, t, 2600, ['#9fd8e8', '#2a9cc0', '#13739f']); dhow(ctx, 760, 960, .55, t, -1);
  applyCam(ctx, cam, 1); ctx.fillStyle = '#e8cd8e'; ctx.fillRect(-1200, 1180, 3500, 1300); ctx.fillStyle = 'rgba(120,80,20,.16)'; for (let i = 0; i < 12; i++) ctx.fillRect(-1200, 1210 + i * 80, 3500, 5);
  ctx.beginPath(); ctx.moveTo(-1200, 1180); ctx.lineTo(2300, 1180); ctx.lineWidth = 14; ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.stroke();
  drawPalm(ctx, 90, 1230, .9, t); drawPalm(ctx, 1000, 1240, 1.0, t + 1);
}
function nightBG(ctx, t, cam) {
  applyCam(ctx, cam, .08); const g = ctx.createLinearGradient(0, -300, 0, 1100); g.addColorStop(0, '#0e1638'); g.addColorStop(1, '#3a3a7a'); ctx.fillStyle = g; ctx.fillRect(-1200, -1200, 3500, 3200);
  applyCam(ctx, cam, .12); moonStars(ctx, t);
  applyCam(ctx, cam, .4); ctx.beginPath(); ctx.moveTo(-300, 1100); ctx.quadraticCurveTo(300, 900, 700, 1020); ctx.quadraticCurveTo(1000, 1080, 1500, 960); ctx.lineTo(1500, 1400); ctx.lineTo(-300, 1400); ctx.closePath(); fillStroke(ctx, '#2a2a5a', 6);
  applyCam(ctx, cam, 1); ctx.fillStyle = '#3a3358'; ctx.fillRect(-1200, 1240, 3500, 1300); ctx.beginPath(); ctx.moveTo(-1200, 1240); ctx.lineTo(2300, 1240); ctx.lineWidth = 12; ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.stroke();
}
function cafeBG(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, .25);
  const g = ctx.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, o.top || '#f3d9a8'); g.addColorStop(1, o.bot || '#d99a52'); ctx.fillStyle = g; ctx.fillRect(-1200, -1200, 3500, 3200);
  for (let i = 0; i < 4; i++) { const ax = 60 + i * 280; ctx.beginPath(); ctx.moveTo(ax, 900); ctx.lineTo(ax, 560); ctx.arc(ax + 110, 560, 110, Math.PI, 0); ctx.lineTo(ax + 220, 900); ctx.closePath(); fillStroke(ctx, o.arch || '#b87a3c', 7); ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(40,20,0,.25)'; ctx.fillRect(ax, 440, 220, 480); ctx.restore(); }
  lantern(ctx, 270, 330, 1, t); lantern(ctx, 830, 330, 1, t + 1);
  applyCam(ctx, cam, 1); ctx.fillStyle = o.floor || '#a8683a'; ctx.fillRect(-1200, 1500, 3500, 1200); ctx.fillStyle = 'rgba(60,20,0,.18)'; for (let i = 0; i < 10; i++) ctx.fillRect(-1200, 1520 + i * 90, 3500, 6);
}

const KOPI_ITEMS = {
  cup: (c, i, t, x, y, k) => cup(c, x, y, (i.s || 1) * k, t, { steam: i.steam }),
  bean: (c, i, t, x, y, k) => coffeeBean(c, x, y, (i.s || 1) * k, i.r || 0),
  cherry: (c, i, t, x, y, k) => cherry(c, x, y, (i.s || 1) * k),
  ctree: (c, i, t, x, y, k) => coffeeTree(c, x, y, (i.s || 1) * k, t, { ripe: i.ripe, big: i.big, rust: i.rust }),
  goat: (c, i, t, x, y, k) => goat(c, x, y, (i.s || 1) * k, t, { jump: i.jump, f: i.f, ph: i.ph }),
  mortar: (c, i, t, x, y, k) => mortar(c, x, y, (i.s || 1) * k, t, { on: i.on }),
  biara: (c, i, t, x, y, k) => sufiHouse(c, x, y, (i.s || 1) * k, t, { lit: i.lit }),
  bulb: (c, i, t, x, y, k) => bulb(c, x, y, (i.s || 1), k, t),
  lantern: (c, i, t, x, y, k) => lantern(c, x, y, (i.s || 1) * k, t),
  sackb: (c, i, t, x, y, k) => sackBeans(c, x, y, (i.s || 1) * k, t),
  cbasket: (c, i, t, x, y, k) => basketCherry(c, x, y, (i.s || 1) * k, t),
  dhow: (c, i, t, x, y, k) => dhow(c, x, y, (i.s || 1) * k, t, i.f == null ? 1 : i.f),
  steam: (c, i, t, x, y, k) => steam(c, x, y, t, (i.s || 1) * k),
};

function arabiaLand(ctx) {
  ctx.save(); ctx.translate(MAP_X0, MAP_Y0); ctx.scale(MAP_K, MAP_K);
  path(ctx, [[618, 150], [645, 158], [668, 188], [652, 222], [628, 232], [616, 205], [614, 176]]); ctx.fillStyle = '#e8c46a'; ctx.fill(); ctx.lineWidth = 2.6; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.restore();
}
KOPI_ITEMS.tableb = (c, i) => drawTable(c, i.x0, i.x1, i.y, i.y + 320);

KOPI_ITEMS.flood = (c, i, t) => { const k = clamp((t - i.t0) / (i.t1 - i.t0)); if (k <= 0) return; const y = i.y - k * (i.h || 300); c.save(); c.globalAlpha = .78; c.fillStyle = '#3a9bd8'; c.beginPath(); c.moveTo(-100, y); for (let x = -100; x <= 1180; x += 40) c.lineTo(x, y + Math.sin(t * 4 + x * .03) * 10); c.lineTo(1180, 2000); c.lineTo(-100, 2000); c.closePath(); c.fill(); c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); c.restore(); };
