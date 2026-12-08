// ---------- props for the first-train-in-Indonesia video ----------
function steamLoco(ctx, x, y, s, t, o = {}) {
  const f = o.f == null ? 1 : o.f, rot = (o.spin == null ? 1 : o.spin) * t * 8, bob = o.bounce ? Math.abs(Math.sin(t * 12)) * 3 : 0;
  ctx.save(); ctx.translate(x, y - bob); ctx.scale(s * f, s);
  ellipse(ctx, 0, 6 + bob, 280, 16); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  if (o.smoke !== false) for (let i = 0; i < 6; i++) { const ph = (t * .8 + i / 6) % 1; ctx.globalAlpha = (1 - ph) * .85; circle(ctx, 130 - ph * 220 + Math.sin(i + t * 2) * 12, -330 - ph * 220, 24 + ph * 54); ctx.fillStyle = '#e8e8ee'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(40,40,50,.6)'; ctx.stroke(); ctx.globalAlpha = 1; }
  rrect(ctx, -230, -120, 460, 60, 8); fillStroke(ctx, '#2a2f3a', 7);
  rrect(ctx, -60, -250, 270, 140, 40); fillStroke(ctx, '#3a3f4a', 7); circle(ctx, 60, -250, 6);
  rrect(ctx, 100, -340, 70, 100, 8); fillStroke(ctx, '#1f2229', 7); rrect(ctx, 86, -360, 98, 28, 8); fillStroke(ctx, '#e0a52a', 6);
  rrect(ctx, -230, -300, 150, 190, 10); fillStroke(ctx, '#d8452f', 7); rrect(ctx, -210, -280, 110, 80, 6); fillStroke(ctx, '#bfe4f4', 5);
  rrect(ctx, -250, -320, 190, 24, 8); fillStroke(ctx, '#2a2f3a', 6);
  circle(ctx, 230, -150, 22); fillStroke(ctx, '#ffe14d', 5);
  ctx.beginPath(); ctx.moveTo(220, -60); ctx.lineTo(300, -20); ctx.lineTo(220, -20); ctx.closePath(); fillStroke(ctx, '#2a2f3a', 6);
  for (const wx of [-150, -20, 110]) { const R = wx === -150 ? 62 : 46; circle(ctx, wx, -R, R); fillStroke(ctx, '#d8452f', 7); circle(ctx, wx, -R, 12); fillStroke(ctx, '#aab0ba', 4); for (let i = 0; i < 4; i++) { const a = rot + i * Math.PI / 2; line(ctx, wx, -R, wx + Math.cos(a) * R * .9, -R + Math.sin(a) * R * .9, 5, '#2a2f3a'); } }
  line(ctx, -150 + Math.cos(rot) * 28, -62 + Math.sin(rot) * 28, 110 + Math.cos(rot) * 28, -46 + Math.sin(rot) * 28, 8, INK); line(ctx, -150 + Math.cos(rot) * 28, -62 + Math.sin(rot) * 28, 110 + Math.cos(rot) * 28, -46 + Math.sin(rot) * 28, 4, '#c8ccd6');
  ctx.restore();
}
function railWagon(ctx, x, y, s, t, o = {}) {
  const f = o.f == null ? 1 : o.f, rot = t * 8;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * f, s);
  rrect(ctx, -180, -170, 360, 130, 10); fillStroke(ctx, o.col || '#a8682f', 7);
  ctx.save(); rrect(ctx, -180, -170, 360, 130, 10); ctx.clip(); ctx.strokeStyle = 'rgba(60,30,10,.3)'; ctx.lineWidth = 4; for (let i = -4; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(i * 40, -170); ctx.lineTo(i * 40, -40); ctx.stroke(); } ctx.restore();
  rrect(ctx, -200, -50, 400, 24, 6); fillStroke(ctx, '#2a2f3a', 6);
  if (o.load) for (let i = 0; i < 4; i++) { rrect(ctx, -140 + i * 76, -214, 60, 50, 10); fillStroke(ctx, '#d8b883', 5); }
  for (const wx of [-110, 110]) { circle(ctx, wx, -22, 28); fillStroke(ctx, '#2a2f3a', 6); circle(ctx, wx, -22, 8); fillStroke(ctx, '#aab0ba', 3); line(ctx, wx, -22, wx + Math.cos(rot) * 24, -22 + Math.sin(rot) * 24, 4, '#aab0ba'); }
  ctx.restore();
}
function railBG(ctx, t, cam, o = {}) {
  const spd = o.spd == null ? 500 : o.spd;
  applyCam(ctx, cam, .08); const sg = ctx.createLinearGradient(0, -300, 0, 1000); sg.addColorStop(0, o.top || '#6ab0e0'); sg.addColorStop(1, o.bot || '#fdeccb'); ctx.fillStyle = sg; ctx.fillRect(-1200, -1200, 3500, 2200);
  drawSun(ctx, 240, 320, 80, t, 1.0);
  applyCam(ctx, cam, .15); drawCloud(ctx, 640 + t * 5, 340, 120, 3); drawCloud(ctx, 130, 520, 80, 4);
  applyCam(ctx, cam, .3); ctx.beginPath(); ctx.moveTo(-200, 1100); for (let i = 0; i <= 8; i++) ctx.lineTo(-200 + i * 190, 850 + (i % 2 ? 70 : -50) + Math.sin(i * 1.3) * 50); ctx.lineTo(1500, 1100); ctx.closePath(); fillStroke(ctx, '#7fae7a', 6);
  applyCam(ctx, cam, .55); for (let i = 0; i < 6; i++) { const X = ((i * 260 - t * spd * .12) % 1700 + 1700) % 1700 - 200; drawPalm(ctx, X, 1180, .6, t + i); }
  applyCam(ctx, cam, 1); const g = ctx.createLinearGradient(0, 1130, 0, 2400); g.addColorStop(0, o.g0 || '#7cc45a'); g.addColorStop(1, o.g1 || '#4a9a3a'); ctx.fillStyle = g; ctx.fillRect(-1200, 1130, 3500, 1300);
  ctx.fillStyle = '#6a5a4a'; ctx.fillRect(-1200, 1560, 3500, 120);
  const off = (t * spd) % 90; for (let X = -1300 - off; X < 2400; X += 90) { rrect(ctx, X, 1590, 50, 80, 4); fillStroke(ctx, '#5a3a22', 3); }
  line(ctx, -1200, 1604, 2400, 1604, 10, INK); line(ctx, -1200, 1604, 2400, 1604, 5, '#c8ccd6'); line(ctx, -1200, 1656, 2400, 1656, 10, INK); line(ctx, -1200, 1656, 2400, 1656, 5, '#c8ccd6');
}
function oxCart(ctx, x, y, s, t, o = {}) {
  const f = o.f == null ? 1 : o.f, walk = Math.sin(t * 4) * 8;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * f, s);
  ellipse(ctx, 0, 6, 330, 16); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fill();
  rrect(ctx, -280, -190, 260, 100, 10); fillStroke(ctx, '#b8793c', 7); for (let i = 0; i < 4; i++) rrect(ctx, -250 + i * 56, -226, 48, 48, 8), fillStroke(ctx, '#d8b883', 5);
  circle(ctx, -150, -55, 56); fillStroke(ctx, '#7a4a2a', 8); circle(ctx, -150, -55, 10); fillStroke(ctx, '#3a2418', 4); for (let i = 0; i < 6; i++) { const a = t * 1.5 + i / 6 * TAU; line(ctx, -150, -55, -150 + Math.cos(a) * 52, -55 + Math.sin(a) * 52, 4, '#5a3a22'); }
  line(ctx, -20, -120, 150, -90, 10, '#5a3a22');
  for (const lx of [90, 140, 200, 250]) { rrect(ctx, lx - 8, -80 + (lx % 100 ? walk : -walk) * .3, 16, 82, 4); fillStroke(ctx, '#e8d8b8', 5); }
  ellipse(ctx, 170, -140, 100, 62); fillStroke(ctx, '#f0e4cc', 7); circle(ctx, 266, -170, 32); fillStroke(ctx, '#f0e4cc', 6); ellipse(ctx, 292, -158, 24, 18); fillStroke(ctx, '#e8b8a8', 5); circle(ctx, 268, -182, 5); ctx.fillStyle = INK; ctx.fill();
  ctx.beginPath(); ctx.moveTo(250, -196); ctx.quadraticCurveTo(236, -240, 262, -246); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = '#8a6a3a'; ctx.stroke();
  ctx.restore();
}
function stationProp(ctx, x, y, s, t, label = '') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -260, -230, 520, 230, 8); fillStroke(ctx, '#efe3c8', 7); ctx.beginPath(); ctx.moveTo(-290, -222); ctx.lineTo(0, -330); ctx.lineTo(290, -222); ctx.closePath(); fillStroke(ctx, '#b0452f', 7);
  circle(ctx, 0, -266, 28); fillStroke(ctx, '#fff', 5); line(ctx, 0, -266, 0, -286, 4, INK); line(ctx, 0, -266, 14, -262, 4, INK);
  for (const wx of [-180, 150]) { rrect(ctx, wx - 36, -180, 72, 90, [36, 36, 0, 0]); fillStroke(ctx, '#bfe4f4', 5); }
  rrect(ctx, -44, -150, 88, 150, [44, 44, 0, 0]); fillStroke(ctx, '#4a2e1a', 6);
  if (label) { rrect(ctx, -120, -214, 240, 44, 10); fillStroke(ctx, '#2f63c9', 5); text(ctx, label, 0, -192, 26, '#fff', 'transparent', 0, 'Poppins', 700); }
  ctx.restore();
}
function hoeProp(ctx, x, y, s, t, o = {}) {
  const sw = o.swing ? Math.sin(t * 5) * .5 : 0;
  ctx.save(); ctx.translate(x, y); ctx.rotate(-.6 + sw); ctx.scale(s, s);
  rrect(ctx, -8, -240, 16, 260, 6); fillStroke(ctx, '#8a5a2c', 5); rrect(ctx, -60, 10, 120, 34, 6); fillStroke(ctx, '#aab0ba', 6);
  ctx.restore();
}
const KRT_ITEMS = {
  loco: (c, i, t, x, y, k) => steamLoco(c, x, y, (i.s || 1) * k, t, { f: i.f, spin: i.spin, bounce: i.bounce, smoke: i.smoke }),
  wagon: (c, i, t, x, y, k) => railWagon(c, x, y, (i.s || 1) * k, t, { f: i.f, load: i.load, col: i.col }),
  oxcart: (c, i, t, x, y, k) => oxCart(c, x, y, (i.s || 1) * k, t, { f: i.f }),
  station: (c, i, t, x, y, k) => stationProp(c, x, y, (i.s || 1) * k, t, i.label || ''),
  hoe: (c, i, t, x, y, k) => hoeProp(c, x, y, (i.s || 1) * k, t, { swing: i.swing }),
};
