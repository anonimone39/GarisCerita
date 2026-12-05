// ---------- props for the noodle-history video ----------
function clayBowl(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 6, 190, 22); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-170, -120); ctx.lineTo(170, -120); ctx.quadraticCurveTo(140, 14, 0, 18); ctx.quadraticCurveTo(-140, 14, -170, -120); ctx.closePath(); fillStroke(ctx, '#b8793c', 7);
  ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(70,30,10,.35)'; ctx.lineWidth = 5; for (let i = 0; i < 3; i++) { ctx.beginPath(); for (let X = -170; X <= 170; X += 12) { const Y = -80 + i * 34 + (Math.floor(X / 12) % 2 ? 7 : -7); X === -170 ? ctx.moveTo(X, Y) : ctx.lineTo(X, Y); } ctx.stroke(); } ctx.restore();
  ellipse(ctx, 0, -120, 170, 34); fillStroke(ctx, '#8a5a2c', 6);
  if (o.noodle !== false) noodles(ctx, 0, -124, 190, t);
  ctx.restore();
}
function cupNoodle(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 6, 130, 16); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-110, -250); ctx.lineTo(110, -250); ctx.lineTo(76, 0); ctx.lineTo(-76, 0); ctx.closePath(); fillStroke(ctx, '#e0392f', 7);
  ctx.save(); ctx.clip(); ctx.fillStyle = '#f2c230'; ctx.fillRect(-120, -170, 240, 70); ctx.restore();
  text(ctx, 'CUP', 0, -134, 44, '#3a2418', 'transparent', 0, 'Poppins', 700);
  ellipse(ctx, 0, -250, 112, 24); fillStroke(ctx, o.open ? '#f2d36a' : '#f6f1e8', 6);
  if (o.open) steam(ctx, 0, -270, t, 1.3);
  else { ctx.beginPath(); ctx.moveTo(60, -262); ctx.quadraticCurveTo(140, -290, 130, -230); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); }
  ctx.restore();
}
function instantPack(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-170, -230); ctx.quadraticCurveTo(-190, -120, -170, 0); ctx.lineTo(170, 0); ctx.quadraticCurveTo(190, -120, 170, -230); ctx.closePath(); fillStroke(ctx, '#e8a52a', 7);
  for (let i = -3; i <= 3; i++) line(ctx, i * 46, -230, i * 46 + 10, -214, 6, INK);
  rrect(ctx, -120, -170, 240, 100, 20); fillStroke(ctx, '#e0392f', 5); text(ctx, 'MIE', 0, -118, 54, '#fff', INK, 5, 'Poppins', 700);
  ctx.restore();
}
function wokProp(ctx, x, y, s, t, o = {}) {
  const fl = Math.abs(Math.sin(t * 5));
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-200, -90); ctx.quadraticCurveTo(-170, 20, 0, 24); ctx.quadraticCurveTo(170, 20, 200, -90); ctx.closePath(); fillStroke(ctx, '#3a3f4a', 7);
  rrect(ctx, 190, -100, 160, 22, 10); fillStroke(ctx, '#5a3a22', 6);
  ctx.save(); ctx.translate(0, -90 - fl * 50); for (let i = 0; i < 7; i++) { ctx.beginPath(); for (let X = -90; X <= 90; X += 10) { const Y = Math.sin(X * .09 + i + t * 4) * 10 + (i - 3) * 8; X === -90 ? ctx.moveTo(X, Y) : ctx.lineTo(X, Y); } ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = '#d98a2a'; ctx.stroke(); } ctx.restore();
  flame(ctx, -60, 60, .7, t, 1, 0); flame(ctx, 60, 60, .7, t + 1, 1, 0);
  ctx.restore();
}
function balancedPlate(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 6, 210, 22); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fill();
  ellipse(ctx, 0, -20, 200, 50); fillStroke(ctx, '#f6f1e8', 7);
  noodles(ctx, -40, -40, 170, t);
  for (let i = 0; i < 4; i++) { ellipse(ctx, 90 + (i % 2) * 18, -34 + i * 8, 30, 14, i * .4); fillStroke(ctx, '#3fa35b', 4); }
  ellipse(ctx, -110, -48, 36, 28); fillStroke(ctx, '#fbf3e0', 5); circle(ctx, -110, -48, 14); fillStroke(ctx, '#f2b52a', 4);
  ctx.restore();
}
const MIE_ITEMS = {
  claybowl: (c, i, t, x, y, k) => clayBowl(c, x, y, (i.s || 1) * k, t, { noodle: i.noodle }),
  cup: (c, i, t, x, y, k) => cupNoodle(c, x, y, (i.s || 1) * k, t, { open: i.open }),
  pack: (c, i, t, x, y, k) => instantPack(c, x, y, (i.s || 1) * k, t),
  wok: (c, i, t, x, y, k) => wokProp(c, x, y, (i.s || 1) * k, t, {}),
  plate: (c, i, t, x, y, k) => balancedPlate(c, x, y, (i.s || 1) * k, t),
};
