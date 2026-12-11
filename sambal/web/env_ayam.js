// ---------- props for the chicken-history series ----------
const CHK = {
  jungle: { body: '#b8581f', neck: '#f0a52c', wing: '#7a3a14', tail: ['#1f5a46', '#2a7a5a', '#143c30'], comb: '#e0261c' },
  hen:    { body: '#a9703a', neck: '#b98348', wing: '#8a5528', tail: ['#6a4220', '#7a5028', '#5a3418'], comb: '#e0392f' },
  white:  { body: '#f6f1e8', neck: '#ffffff', wing: '#e6dfd0', tail: ['#efe8d8', '#f6f1e8', '#e6dfd0'], comb: '#e0392f' },
  brown:  { body: '#c4803a', neck: '#d4944a', wing: '#a4642a', tail: ['#8a5226', '#9a622e', '#7a4620'], comb: '#e0392f' },
};
function chicken(ctx, x, y, s, t, o = {}) {
  const P = CHK[o.kind || 'hen'], f = o.f == null ? 1 : o.f, ph = o.ph || 0;
  const peck = o.peck ? Math.max(0, Math.sin(t * 6 + ph)) : 0, bob = o.walk ? Math.abs(Math.sin(t * 7 + ph)) * 8 : 0, fly = o.fly ? Math.abs(Math.sin(t * 9 + ph)) : 0;
  ctx.save(); ctx.translate(x, y - bob); ctx.scale(s * f, s);
  ellipse(ctx, 0, bob + 4, 64, 11); ctx.fillStyle = 'rgba(0,0,0,.16)'; ctx.fill();
  for (const lx of [-8, 14]) { line(ctx, lx, -42, lx + (o.walk ? Math.sin(t * 7 + lx) * 8 : 0), -2, 9, INK); line(ctx, lx, -42, lx + (o.walk ? Math.sin(t * 7 + lx) * 8 : 0), -2, 5, '#e8a52a'); line(ctx, lx - 6, -2, lx + 14, -2, 8, INK); line(ctx, lx - 5, -2, lx + 13, -2, 4, '#e8a52a'); }
  P.tail.forEach((c, i) => { ctx.save(); ctx.translate(-44, -78); ctx.rotate(-1.1 - i * .3 + Math.sin(t * 2 + i) * .04); ellipse(ctx, -34, 0, 52, 15); fillStroke(ctx, c, 5); ctx.restore(); });
  ctx.save(); ctx.rotate(-.12); ellipse(ctx, 0, -72, 62, 42); fillStroke(ctx, P.body, 6); ctx.restore();
  ctx.save(); ctx.translate(-4, -72 - fly * 14); ctx.rotate(-.35 - fly * .5); ellipse(ctx, 0, 0, 36, 22); fillStroke(ctx, P.wing, 5); ctx.restore();
  ctx.save(); ctx.translate(40, -96 + peck * 34); ctx.rotate(peck * .7);
  ellipse(ctx, 6, 16, 18, 30, -.15); fillStroke(ctx, P.neck, 5);
  circle(ctx, 14, -22, 24); fillStroke(ctx, P.neck, 5);
  for (let i = 0; i < 3; i++) { circle(ctx, 4 + i * 11, -50 + (i === 1 ? -6 : 0), 9); fillStroke(ctx, P.comb, 4); }
  ellipse(ctx, 18, 4, 8, 13); fillStroke(ctx, P.comb, 4);
  ctx.beginPath(); ctx.moveTo(34, -26); ctx.lineTo(60, -18); ctx.lineTo(34, -12); ctx.closePath(); fillStroke(ctx, '#f2b52a', 4);
  circle(ctx, 22, -28, 4.5); ctx.fillStyle = INK; ctx.fill();
  ctx.restore(); ctx.restore();
}
function egg(ctx, x, y, s = 1, col = '#fbf3e0') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ellipse(ctx, 0, 0, 22, 29); fillStroke(ctx, col, 5); ellipse(ctx, -7, -9, 5, 9, .4); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill(); ctx.restore(); }
function drumstick(ctx, x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rrect(ctx, 30, -9, 54, 18, 8); fillStroke(ctx, '#f6f1e8', 5); circle(ctx, 86, -10, 10); fillStroke(ctx, '#f6f1e8', 4); circle(ctx, 86, 10, 10); fillStroke(ctx, '#f6f1e8', 4); ellipse(ctx, 0, 0, 52, 38); fillStroke(ctx, '#c8791f', 6); ellipse(ctx, -14, -12, 20, 8, -.3); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fill(); ctx.restore(); }
function soupBowl(ctx, x, y, s, t, col = '#f6f1e8', broth = '#e8b440') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-110, -70); ctx.lineTo(110, -70); ctx.quadraticCurveTo(100, 10, 0, 14); ctx.quadraticCurveTo(-100, 10, -110, -70); ctx.closePath(); fillStroke(ctx, col, 6); ellipse(ctx, 0, -70, 110, 22); fillStroke(ctx, broth, 5); for (let i = 0; i < 3; i++) { ellipse(ctx, -50 + i * 50, -72, 22, 10, i); fillStroke(ctx, '#f0d9a8', 4); } steam(ctx, 0, -100, t, 1.1); ctx.restore(); }
function sateStick(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line(ctx, -90, 0, 100, 0, 8, INK); line(ctx, -90, 0, 100, 0, 4, '#d8b070'); for (let i = 0; i < 3; i++) { rrect(ctx, -52 + i * 44, -26, 40, 52, 10); fillStroke(ctx, '#a8571f', 5); ellipse(ctx, -40 + i * 44, -12, 8, 5); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fill(); } ctx.restore(); }
function coop(ctx, x, y, s, t, label = '') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -170, -230, 340, 230, 8); fillStroke(ctx, '#b8793c', 7); ctx.save(); rrect(ctx, -170, -230, 340, 230, 8); ctx.clip(); ctx.strokeStyle = 'rgba(60,30,10,.25)'; ctx.lineWidth = 4; for (let i = -4; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(i * 40, -230); ctx.lineTo(i * 40, 0); ctx.stroke(); } ctx.restore(); ctx.beginPath(); ctx.moveTo(-210, -222); ctx.lineTo(0, -340); ctx.lineTo(210, -222); ctx.closePath(); fillStroke(ctx, '#d8452f', 7); rrect(ctx, -52, -130, 104, 130, [52, 52, 0, 0]); fillStroke(ctx, '#3a2418', 6); if (label) { rrect(ctx, -110, -214, 220, 50, 12); fillStroke(ctx, '#f6f1e8', 5); text(ctx, label, 0, -190, 30, '#3a2418', 'transparent', 0, 'Poppins', 700); } ctx.restore(); }
function barn(ctx, x, y, s, t, label = '') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -300, -200, 600, 200, 6); fillStroke(ctx, '#e8e4dc', 7); ctx.beginPath(); ctx.moveTo(-320, -196); ctx.lineTo(-250, -260); ctx.lineTo(250, -260); ctx.lineTo(320, -196); ctx.closePath(); fillStroke(ctx, '#8d98a8', 7); for (let i = 0; i < 5; i++) { rrect(ctx, -250 + i * 110, -150, 70, 56, 6); fillStroke(ctx, '#8fcbe8', 5); } rrect(ctx, 210, -110, 70, 110, 6); fillStroke(ctx, '#5a6678', 5); rrect(ctx, 330, -330, 56, 330, 14); fillStroke(ctx, '#c4ccd8', 7); ellipse(ctx, 358, -330, 28, 22); fillStroke(ctx, '#c4ccd8', 6); if (label) { rrect(ctx, -140, -250, 280, 50, 12); fillStroke(ctx, '#2f63c9', 5); text(ctx, label, 0, -225, 28, '#fff', 'transparent', 0, 'Poppins', 700); } ctx.restore(); }
function riceStalk(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let i = -1; i <= 1; i++) { const sw = Math.sin(t * 2 + i) * 5; ctx.beginPath(); ctx.moveTo(i * 16, 0); ctx.quadraticCurveTo(i * 16 + sw, -70, i * 22 + 20 + sw, -140); ctx.lineWidth = 6; ctx.strokeStyle = '#9acd32'; ctx.stroke(); for (let k = 0; k < 4; k++) { ellipse(ctx, i * 22 + 20 + sw + (k % 2 ? 7 : -7), -128 + k * 14, 6, 11, k % 2 ? .4 : -.4); fillStroke(ctx, '#f2c230', 3); } } ctx.restore(); }
function forestBG(ctx, t, cam) {
  applyCam(ctx, cam, .08); drawSky(ctx, '#6fc9a0', '#e8f6d0', -300, 1000);
  applyCam(ctx, cam, .2); for (let i = 0; i < 7; i++) { rrect(ctx, -60 + i * 190, 260, 50, 900, 10); fillStroke(ctx, '#3a5a34', 6); circle(ctx, -35 + i * 190, 250, 130); fillStroke(ctx, '#2f7d46', 6); }
  applyCam(ctx, cam, .5); for (let i = 0; i < 5; i++) { rrect(ctx, 20 + i * 250, 520, 70, 760, 12); fillStroke(ctx, '#5a3a22', 6); circle(ctx, 55 + i * 250, 520, 170); fillStroke(ctx, '#3f9a58', 6); circle(ctx, 20 + i * 250, 600, 110); fillStroke(ctx, '#58b46c', 6); }
  applyCam(ctx, cam, 1); const g = ctx.createLinearGradient(0, 1300, 0, 2400); g.addColorStop(0, '#4a8a3a'); g.addColorStop(1, '#2a5a2a'); ctx.fillStyle = g; ctx.fillRect(-1200, 1300, 3500, 1200); ctx.beginPath(); ctx.moveTo(-1200, 1300); ctx.lineTo(2300, 1300); ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.stroke();
  for (let i = 0; i < 8; i++) { ellipse(ctx, 60 + i * 150, 1420 + (i % 3) * 120, 36, 12); ctx.fillStyle = 'rgba(30,70,30,.5)'; ctx.fill(); }
}
function farmBG(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, .08); drawSky(ctx, o.top || '#6ac0ee', o.bot || '#fdeccb', -300, 1000);
  applyCam(ctx, cam, .1); drawSun(ctx, 230, 330, 80, t, 1.0);
  applyCam(ctx, cam, .15); drawCloud(ctx, 640 + t * 5, 340, 120, 3); drawCloud(ctx, 130, 520, 80, 4);
  applyCam(ctx, cam, .45); ctx.beginPath(); ctx.moveTo(-300, 1090); ctx.quadraticCurveTo(300, 960, 700, 1040); ctx.quadraticCurveTo(1000, 1100, 1500, 1000); ctx.lineTo(1500, 1300); ctx.lineTo(-300, 1300); ctx.closePath(); fillStroke(ctx, '#7ab85a', 6);
  applyCam(ctx, cam, 1); const g = ctx.createLinearGradient(0, 1200, 0, 2400); g.addColorStop(0, o.g0 || '#7cc45a'); g.addColorStop(1, o.g1 || '#4a9a3a'); ctx.fillStyle = g; ctx.fillRect(-1200, 1200, 3500, 1300); ctx.beginPath(); ctx.moveTo(-1200, 1200); ctx.lineTo(2300, 1200); ctx.lineWidth = 12; ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.stroke();
  for (let i = 0; i < 14; i++) { rrect(ctx, -100 + i * 120, 1150, 16, 80, 4); fillStroke(ctx, '#c98d56', 4); } line(ctx, -100, 1175, 1700, 1175, 8, INK); line(ctx, -100, 1175, 1700, 1175, 4, '#d9a066'); line(ctx, -100, 1205, 1700, 1205, 8, INK); line(ctx, -100, 1205, 1700, 1205, 4, '#d9a066');
}
const AYAM_ITEMS = {
  hen: (c, i, t, x, y, k) => chicken(c, x, y, (i.s || 1) * k * 1.3, t, { kind: i.kind, f: i.f, peck: i.peck, walk: i.walk, fly: i.fly, ph: i.ph }),
  egg: (c, i, t, x, y, k) => egg(c, x, y, (i.s || 1) * k, i.col),
  leg: (c, i, t, x, y, k) => drumstick(c, x, y, (i.s || 1) * k, i.r || 0),
  soup: (c, i, t, x, y, k) => soupBowl(c, x, y, (i.s || 1) * k, t, i.col, i.broth),
  sate: (c, i, t, x, y, k) => sateStick(c, x, y, (i.s || 1) * k),
  coop: (c, i, t, x, y, k) => coop(c, x, y, (i.s || 1) * k, t, i.label || ''),
  barn: (c, i, t, x, y, k) => barn(c, x, y, (i.s || 1) * k, t, i.label || ''),
  rice: (c, i, t, x, y, k) => riceStalk(c, x, y, (i.s || 1) * k, t),
};
