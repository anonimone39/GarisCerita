// ---------- props for the bottled-water history video ----------
function waterBottle(ctx, x, y, s, t, o = {}) {
  const type = o.type || 'glass', lvl = o.lvl == null ? .8 : o.lvl;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  ellipse(ctx, 0, 6, 80, 12); ctx.fillStyle = 'rgba(0,0,0,.16)'; ctx.fill();
  const body = () => { ctx.beginPath(); if (type === 'glass') { ctx.moveTo(-58, 0); ctx.lineTo(-58, -250); ctx.quadraticCurveTo(-58, -300, -26, -320); ctx.lineTo(-26, -380); ctx.lineTo(26, -380); ctx.lineTo(26, -320); ctx.quadraticCurveTo(58, -300, 58, -250); ctx.lineTo(58, 0); } else { ctx.moveTo(-50, 0); ctx.lineTo(-50, -230); ctx.quadraticCurveTo(-50, -290, -22, -310); ctx.lineTo(-22, -350); ctx.lineTo(22, -350); ctx.lineTo(22, -310); ctx.quadraticCurveTo(50, -290, 50, -230); ctx.lineTo(50, 0); } ctx.closePath(); };
  body(); fillStroke(ctx, type === 'glass' ? 'rgba(190,230,245,.55)' : 'rgba(200,235,250,.5)', 7);
  ctx.save(); body(); ctx.clip(); const top = -250 * lvl - 10; ctx.fillStyle = type === 'glass' ? 'rgba(80,170,230,.75)' : 'rgba(90,180,235,.75)'; ctx.beginPath(); ctx.moveTo(-70, 10); ctx.lineTo(-70, top + Math.sin(t * 3) * 3); for (let X = -70; X <= 70; X += 10) ctx.lineTo(X, top + Math.sin(t * 3 + X * .08) * 4); ctx.lineTo(70, 10); ctx.closePath(); ctx.fill();
  if (type === 'pet') { ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 5; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-52, -60 - i * 28); ctx.quadraticCurveTo(0, -48 - i * 28, 52, -60 - i * 28); ctx.stroke(); } }
  ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(-40, -240, 10, 200); ctx.restore();
  rrect(ctx, -34, -392, 68, 22, 6); fillStroke(ctx, type === 'glass' ? '#c8ccd6' : '#2f63c9', 5);
  rrect(ctx, -50, -190, 100, 80, 8); fillStroke(ctx, '#2f63c9', 4); text(ctx, o.label || 'AIR', 0, -150, 26, '#fff', 'transparent', 0, 'Poppins', 700);
  ctx.restore();
}
function waterJug(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 8, 130, 16); ctx.fillStyle = 'rgba(0,0,0,.16)'; ctx.fill();
  const body = () => { ctx.beginPath(); ctx.moveTo(-100, 0); ctx.lineTo(-100, -300); ctx.quadraticCurveTo(-100, -380, -50, -400); ctx.lineTo(-50, -430); ctx.lineTo(50, -430); ctx.lineTo(50, -400); ctx.quadraticCurveTo(100, -380, 100, -300); ctx.lineTo(100, 0); ctx.closePath(); };
  body(); fillStroke(ctx, 'rgba(160,215,245,.6)', 8); ctx.save(); body(); ctx.clip(); ctx.fillStyle = 'rgba(70,160,225,.78)'; ctx.beginPath(); ctx.moveTo(-110, 10); ctx.lineTo(-110, -250); for (let X = -110; X <= 110; X += 10) ctx.lineTo(X, -250 + Math.sin(t * 3 + X * .08) * 5); ctx.lineTo(110, 10); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-80, -300, 12, 260); ctx.restore();
  rrect(ctx, -60, -454, 120, 34, 10); fillStroke(ctx, '#2f63c9', 6);
  ctx.beginPath(); ctx.arc(60, -330, 40, -1.4, 1.4); ctx.lineWidth = 14; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(160,215,245,.9)'; ctx.stroke();
  ctx.restore();
}
function bottlingBelt(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -420, -40, 840, 50, 14); fillStroke(ctx, '#4a5262', 7); for (let i = 0; i < 14; i++) circle(ctx, -390 + i * 60, 10, 14), fillStroke(ctx, '#2a2f3a', 4);
  const off = (t * 120) % 140; for (let i = -1; i < 7; i++) { const bx = -400 + i * 140 + off; if (bx > -420 && bx < 420) waterBottle(ctx, bx, -40, .42, t, { type: 'glass', label: '' }); }
  ctx.restore();
}
function kettle(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -150, -30, 300, 40, 10); fillStroke(ctx, '#2a2f3a', 7); flame(ctx, -60, -20, .5, t, 1, 0); flame(ctx, 60, -20, .5, t + 1, 1, 0);
  ctx.beginPath(); ctx.moveTo(-100, -40); ctx.lineTo(100, -40); ctx.quadraticCurveTo(110, -200, 0, -220); ctx.quadraticCurveTo(-110, -200, -100, -40); ctx.closePath(); fillStroke(ctx, '#aab2c0', 7);
  rrect(ctx, 100, -150, 70, 18, 8); fillStroke(ctx, '#aab2c0', 5); ctx.beginPath(); ctx.arc(0, -220, 80, Math.PI, 0); ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.stroke();
  steam(ctx, -20, -250, t, 1.4);
  ctx.restore();
}
function frFlag(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line(ctx, -190, 120, -190, -180, 10, INK); line(ctx, -190, 120, -190, -180, 5, '#c8c8d0');
  const w = 330, h = 200; for (let i = 0; i < 3; i++) for (let k = 0; k < 11; k++) { const X = -184 + i * w / 3 + k * w / 33, wv = Math.sin(t * 5 + (i * 11 + k) * .22) * 6 * ((i * 11 + k) / 33); ctx.fillStyle = ['#2a3f8f', '#fff', '#d92b1c'][i]; ctx.fillRect(X, -176 + wv, w / 33 + 1.5, h); }
  ctx.restore();
}
function waterShelf(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -330, -500, 660, 500, 12); fillStroke(ctx, '#8a5a2c', 8);
  for (let r = 0; r < 3; r++) { rrect(ctx, -320, -330 + r * 170 + 120, 640, 16, 4); fillStroke(ctx, '#6a4524', 4); for (let i = 0; i < 6; i++) waterBottle(ctx, -270 + i * 108, -330 + r * 170 + 124, .3, t, { type: (r + i) % 3 ? 'pet' : 'glass', label: '' }); }
  ctx.restore();
}
const AIR_ITEMS = {
  bottle: (c, i, t, x, y, k) => waterBottle(c, x, y, (i.s || 1) * k, t, { type: i.type, lvl: i.lvl, label: i.label, rot: i.rot }),
  jug: (c, i, t, x, y, k) => waterJug(c, x, y, (i.s || 1) * k, t),
  belt: (c, i, t, x, y, k) => bottlingBelt(c, x, y, (i.s || 1) * k, t),
  kettle: (c, i, t, x, y, k) => kettle(c, x, y, (i.s || 1) * k, t),
  frflag: (c, i, t, x, y, k) => frFlag(c, x, y, (i.s || 1) * k, t),
  shelf: (c, i, t, x, y, k) => waterShelf(c, x, y, (i.s || 1) * k, t),
};
