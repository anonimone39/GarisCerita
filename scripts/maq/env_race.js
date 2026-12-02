// ---------- props for the Maqmaquen racing story ----------
function raceCar(ctx, x, y, s, t, o = {}) {
  const f = o.f == null ? 1 : o.f, col = o.col || '#e0392f', face = o.face || 'smile', bounce = o.bounce ? Math.abs(Math.sin(t * 14 + (o.ph || 0))) * 4 : 0;
  ctx.save(); ctx.translate(x, y - bounce); ctx.rotate((o.tilt || 0)); ctx.scale(s * f, s);
  ellipse(ctx, 0, 6 + bounce, 215, 16); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  if (o.speed) for (let i = 0; i < 5; i++) { const ph = (t * 3 + i * .21) % 1; line(ctx, -200 - ph * 150, -150 + i * 26, -280 - ph * 220, -150 + i * 26, 8, 'rgba(255,255,255,.75)'); }
  const rot = (o.spin == null ? 1 : o.spin) * t * 16;
  const wheel = (wx, flat) => { ctx.save(); ctx.translate(wx, -40); if (flat) { ellipse(ctx, 0, 14, 46, 28); fillStroke(ctx, '#1f2229', 7); } else { circle(ctx, 0, 0, 42); fillStroke(ctx, '#1f2229', 7); circle(ctx, 0, 0, 20); fillStroke(ctx, '#aab0ba', 5); for (let i = 0; i < 5; i++) { const a = rot + i / 5 * TAU; line(ctx, 0, 0, Math.cos(a) * 20, Math.sin(a) * 20, 3, '#6a707a'); } } ctx.restore(); };
  wheel(-110, false); wheel(110, o.flat);
  rrect(ctx, -250, -168, 30, 18, 4); fillStroke(ctx, col, 5); rrect(ctx, -240, -150, 12, 52, 3); fillStroke(ctx, '#2a2f3a', 4);
  rrect(ctx, -200, -122, 400, 82, 34); fillStroke(ctx, col, 7);
  ctx.beginPath(); ctx.moveTo(-70, -118); ctx.lineTo(-34, -186); ctx.lineTo(70, -186); ctx.lineTo(120, -118); ctx.closePath(); fillStroke(ctx, col, 7);
  ctx.beginPath(); ctx.moveTo(-52, -122); ctx.lineTo(-24, -174); ctx.lineTo(64, -174); ctx.lineTo(104, -122); ctx.closePath(); fillStroke(ctx, '#bfe4f4', 5);
  // face on the windshield
  const ey = -150, brow = face === 'angry' ? -.5 : face === 'sad' ? .5 : 0, big = face === 'wow' ? 17 : 13;
  for (const ex of [2, 48]) { circle(ctx, ex, ey, big); fillStroke(ctx, '#fff', 3); circle(ctx, ex + 3, ey + 1, big * .45); ctx.fillStyle = INK; ctx.fill(); if (brow) line(ctx, ex - 14, ey - big - 6 + (ex < 20 ? -brow * 12 : brow * 12), ex + 14, ey - big - 6 + (ex < 20 ? brow * 12 : -brow * 12), 5, INK); }
  ctx.beginPath(); if (face === 'sad' || face === 'angry') { ctx.arc(130, -84, 18, 3.5, 5.9); } else if (face === 'wow') { ctx.arc(138, -84, 12, 0, TAU); } else { ctx.arc(128, -92, 22, .2, 2.9); } ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  circle(ctx, 188, -92, 14); fillStroke(ctx, '#ffe14d', 5);
  circle(ctx, -20, -86, 28); fillStroke(ctx, '#fff', 4); text(ctx, String(o.num == null ? 7 : o.num), -20, -84, 34, INK, 'transparent', 0, 'Poppins', 700);
  ellipse(ctx, -60, -104, 70, 7); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fill();
  if (o.smoke) for (let i = 0; i < 4; i++) { const ph = (t * .9 + i * .25) % 1; ctx.globalAlpha = (1 - ph) * .85; circle(ctx, 70 + i * 20 + Math.sin(i + t * 3) * 14, -170 - ph * 140, 28 + ph * 34); ctx.fillStyle = '#8a8a92'; ctx.fill(); ctx.globalAlpha = 1; }
  ctx.restore();
}
function trackBG(ctx, t, cam, o = {}) {
  const spd = o.spd == null ? 600 : o.spd, rain = o.rain || 0;
  applyCam(ctx, cam, .08);
  const sg = ctx.createLinearGradient(0, -300, 0, 1000); sg.addColorStop(0, o.night ? '#0e1638' : (rain ? '#5a6478' : '#6ac0ee')); sg.addColorStop(1, o.night ? '#3a3a7a' : (rain ? '#aab0bc' : '#fdeccb')); ctx.fillStyle = sg; ctx.fillRect(-1200, -1200, 3500, 2400);
  if (!o.night && !rain) drawSun(ctx, 240, 320, 80, t, 1.0);
  if (o.night) { circle(ctx, 840, 330, 80); ctx.fillStyle = '#fff3c4'; ctx.fill(); const R = rng(7); for (let i = 0; i < 40; i++) { circle(ctx, R() * 1080, 120 + R() * 700, 2 + R() * 3); ctx.globalAlpha = .4 + .6 * (.5 + .5 * Math.sin(t * 3 + i)); ctx.fillStyle = '#fff'; ctx.fill(); ctx.globalAlpha = 1; } }
  applyCam(ctx, cam, .15); if (!o.night) { drawCloud(ctx, 640 + t * 5, 340, 120, 3, rain ? .6 : 1); drawCloud(ctx, 130, 520, 80, 4, rain ? .6 : 1); }
  applyCam(ctx, cam, .3); ctx.beginPath(); ctx.moveTo(-200, 1100); for (let i = 0; i <= 8; i++) ctx.lineTo(-200 + i * 190, 830 + (i % 2 ? 70 : -50) + Math.sin(i * 1.3) * 50); ctx.lineTo(1500, 1100); ctx.closePath(); fillStroke(ctx, o.night ? '#2a2a5a' : (rain ? '#6a8a74' : '#7fae7a'), 6);
  if (o.stands !== false) { applyCam(ctx, cam, .5); rrect(ctx, -100, 760, 1300, 360, 10); fillStroke(ctx, o.night ? '#3a3a5a' : '#c8ccd4', 7); const R = rng(11); const cols = ['#e0392f', '#2f63c9', '#f2b52a', '#3fa35b', '#fff', '#7a4bc4']; for (let r = 0; r < 5; r++) for (let c = 0; c < 26; c++) { const bob = o.cheer ? Math.abs(Math.sin(t * 6 + c + r)) * 8 : 0; circle(ctx, -60 + c * 48 + (r % 2) * 20, 810 + r * 56 - bob, 15); fillStroke(ctx, cols[Math.floor(R() * 6)], 3); } }
  applyCam(ctx, cam, 1);
  ctx.fillStyle = o.night ? '#2a5a3a' : (rain ? '#4a7a4a' : '#6fb455'); ctx.fillRect(-1200, 1120, 3500, 1300);
  ctx.fillStyle = rain ? '#3a3f4a' : '#4a4f5a'; ctx.fillRect(-1200, 1220, 3500, 560);
  const off = (t * spd) % 160; for (let X = -1200 - off; X < 2400; X += 160) { ctx.fillStyle = (Math.round((X + off) / 160) % 2) ? '#e0392f' : '#f6f1e8'; ctx.fillRect(X, 1190, 160, 36); ctx.fillRect(X, 1774, 160, 36); }
  ctx.fillStyle = 'rgba(255,255,255,.85)'; for (let X = -1200 - (t * spd) % 260; X < 2400; X += 260) ctx.fillRect(X, 1494, 150, 14);
  if (o.fog) { const fg = ctx.createLinearGradient(0, 700, 0, 1700); fg.addColorStop(0, 'rgba(240,244,250,.0)'); fg.addColorStop(.5, 'rgba(240,244,250,.55)'); fg.addColorStop(1, 'rgba(240,244,250,.1)'); ctx.fillStyle = fg; ctx.fillRect(-1200, 700, 3500, 1000); }
  if (rain) { ctx.fillStyle = 'rgba(60,70,90,.28)'; ctx.fillRect(-1200, -1200, 3500, 4000); ctx.strokeStyle = 'rgba(210,225,245,.7)'; ctx.lineWidth = 4; for (let i = 0; i < 90; i++) { const R = rng(i + 5); const X = R() * 1300 - 100, ph = (t * 1.6 + R()) % 1, Y = ph * 2100 - 100; ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X - 30, Y + 70); ctx.stroke(); } const fg = ctx.createLinearGradient(0, 900, 0, 1500); fg.addColorStop(0, 'rgba(235,240,248,.0)'); fg.addColorStop(.5, 'rgba(235,240,248,.35)'); fg.addColorStop(1, 'rgba(235,240,248,0)'); ctx.fillStyle = fg; ctx.fillRect(-1200, 900, 3500, 600); }
}
function garageBG(ctx, t, cam) {
  applyCam(ctx, cam, .25); const g = ctx.createLinearGradient(0, -200, 0, 1400); g.addColorStop(0, '#e8a860'); g.addColorStop(1, '#c47a3a'); ctx.fillStyle = g; ctx.fillRect(-1200, -1200, 3500, 3200);
  ctx.strokeStyle = 'rgba(100,50,10,.22)'; ctx.lineWidth = 5; for (let j = 0; j < 14; j++) { ctx.beginPath(); ctx.moveTo(-1200, j * 80); ctx.lineTo(2300, j * 80); ctx.stroke(); }
  rrect(ctx, 80, 420, 440, 460, 12); fillStroke(ctx, '#b8793c', 8); for (let i = 0; i < 4; i++) { line(ctx, 100, 500 + i * 100, 500, 500 + i * 100, 6, 'rgba(60,30,10,.35)'); }
  for (const [tx, ty] of [[170, 470], [290, 470], [410, 470]]) { rrect(ctx, tx, ty, 30, 110, 8); fillStroke(ctx, '#9aa0aa', 5); circle(ctx, tx + 15, ty - 10, 22); fillStroke(ctx, '#e0392f', 5); }
  rrect(ctx, 640, 380, 360, 250, 18); fillStroke(ctx, '#2a2f3a', 8); rrect(ctx, 660, 400, 320, 210, 8); fillStroke(ctx, '#7ac0f0', 4);
  applyCam(ctx, cam, 1); ctx.fillStyle = '#7a6a5a'; ctx.fillRect(-1200, 1500, 3500, 1200); ctx.fillStyle = 'rgba(40,30,20,.2)'; for (let i = 0; i < 10; i++) ctx.fillRect(-1200, 1520 + i * 90, 3500, 6);
}
function startLights(ctx, x, y, s, t, ts) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -26, 0, 52, 320, 10); fillStroke(ctx, '#3a3f4a', 6); rrect(ctx, -230, -40, 460, 120, 22); fillStroke(ctx, '#1f2229', 8);
  for (let i = 0; i < 3; i++) { const on = t >= ts[i] && t < ts[3]; circle(ctx, -130 + i * 130, 20, 38); fillStroke(ctx, on ? '#ff3a2a' : '#4a2a2a', 6); if (on) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gg = ctx.createRadialGradient(-130 + i * 130, 20, 4, -130 + i * 130, 20, 90); gg.addColorStop(0, 'rgba(255,80,60,.6)'); gg.addColorStop(1, 'rgba(255,80,60,0)'); ctx.fillStyle = gg; ctx.fillRect(-250, -80, 500, 200); ctx.restore(); } }
  if (t >= ts[3]) { for (let i = 0; i < 3; i++) { circle(ctx, -130 + i * 130, 20, 38); fillStroke(ctx, '#33e060', 6); } }
  ctx.restore();
}
function tvSet(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -170, -120, 340, 240, 18); fillStroke(ctx, '#2a2f3a', 8); rrect(ctx, -150, -100, 300, 200, 8); fillStroke(ctx, '#5a8ac0', 4); ctx.save(); rrect(ctx, -150, -100, 300, 200, 8); ctx.clip(); ctx.fillStyle = '#4a4f5a'; ctx.fillRect(-150, 20, 300, 80); for (let i = 0; i < 2; i++) { const px = ((t * 120 + i * 150) % 400) - 200; rrect(ctx, px - 40, 30 + i * 30, 80, 24, 10); fillStroke(ctx, i ? '#1f2229' : '#e0392f', 3); } ctx.restore(); rrect(ctx, -60, 120, 120, 16, 6); fillStroke(ctx, '#2a2f3a', 4); ctx.restore(); }
function finishFlag(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line(ctx, 0, 0, 0, -330, 10, INK); line(ctx, 0, 0, 0, -330, 5, '#c8c8d0'); const w = 220, h = 140; for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { const X = 6 + c * w / 6, wv = Math.sin(t * 6 + c * .8) * 8 * (c / 6); rrect(ctx, X, -326 + r * h / 4 + wv, w / 6 + 1, h / 4 + 1, 1); ctx.fillStyle = (r + c) % 2 ? '#fff' : '#1f2229'; ctx.fill(); } ctx.restore(); }
function trophyProp(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const sx of [-1, 1]) { ctx.beginPath(); ctx.arc(sx * 78, -150, 40, sx > 0 ? -1.4 : 1.7, sx > 0 ? 1.4 : -1.7 + Math.PI * 2 - Math.PI * 2, sx < 0); ctx.lineWidth = 14; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 7; ctx.strokeStyle = '#f2c230'; ctx.stroke(); } ctx.beginPath(); ctx.moveTo(-80, -230); ctx.lineTo(80, -230); ctx.quadraticCurveTo(70, -80, 0, -70); ctx.quadraticCurveTo(-70, -80, -80, -230); ctx.closePath(); fillStroke(ctx, '#f2c230', 7); rrect(ctx, -14, -70, 28, 50, 4); fillStroke(ctx, '#f2c230', 5); rrect(ctx, -60, -20, 120, 30, 8); fillStroke(ctx, '#8a5a2c', 6); star5(ctx, 0, -150, 30, 0, '#fff'); ctx.restore(); }
const RACE_ITEMS = {
  car: (c, i, t, x, y, k) => raceCar(c, x, y, (i.s || 1) * k, t, { col: i.col, num: i.num, face: i.face, f: i.f, bounce: i.bounce, spin: i.spin, flat: i.flat, smoke: i.smoke, speed: i.speed, tilt: i.tilt, ph: i.ph }),
  tv: (c, i, t, x, y, k) => tvSet(c, x, y, (i.s || 1) * k, t),
  lights: (c, i, t, x, y, k) => startLights(c, x, y, (i.s || 1) * k, t, i.ts),
  finish: (c, i, t, x, y, k) => finishFlag(c, x, y, (i.s || 1) * k, t),
  trophy: (c, i, t, x, y, k) => trophyProp(c, x, y, (i.s || 1) * k, t),
};

function flash(ctx, a) { if (a <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(a); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
