// ---------- props for the tissue-history video ----------
function tissueSheet(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot || 0) + Math.sin(t * 1.6 + (o.ph || 0)) * .08); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-90, -70); for (let i = 0; i <= 6; i++) ctx.lineTo(-90 + i * 30, -70 + Math.sin(t * 3 + i + (o.ph || 0)) * 12); for (let j = 0; j <= 4; j++) ctx.lineTo(90 + Math.sin(t * 2 + j) * 8, -70 + j * 35); for (let i = 6; i >= 0; i--) ctx.lineTo(-90 + i * 30, 70 + Math.sin(t * 3 + i + 2) * 12); for (let j = 4; j >= 0; j--) ctx.lineTo(-90 + Math.sin(t * 2 + j + 1) * 8, -70 + j * 35); ctx.closePath(); fillStroke(ctx, '#fdfdff', 6);
  ctx.strokeStyle = 'rgba(150,170,200,.45)'; ctx.lineWidth = 3; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(-70, i * 24); ctx.quadraticCurveTo(0, i * 24 + 10, 70, i * 24); ctx.stroke(); }
  ctx.restore();
}
function tissueBox(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 8, 190, 20); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fill();
  rrect(ctx, -170, -160, 340, 160, 18); fillStroke(ctx, o.col || '#3a8fd8', 7);
  ctx.save(); rrect(ctx, -170, -160, 340, 160, 18); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.22)'; for (let i = 0; i < 6; i++) { circle(ctx, -130 + i * 56, -60 + (i % 2) * 36, 20); ctx.fill(); } ctx.restore();
  ellipse(ctx, 0, -160, 130, 28); fillStroke(ctx, '#1f4a7a', 6);
  const up = 120 + Math.sin(t * 2) * 14; ctx.beginPath(); ctx.moveTo(-50, -160); ctx.quadraticCurveTo(-60 + Math.sin(t * 3) * 14, -160 - up * .6, -20, -160 - up); ctx.quadraticCurveTo(20, -160 - up - 14, 60 + Math.sin(t * 3 + 1) * 10, -160 - up * .7); ctx.quadraticCurveTo(66, -160 - up * .3, 50, -160); ctx.closePath(); fillStroke(ctx, '#fdfdff', 6);
  ctx.restore();
}
function handkerchief(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.4 + (o.ph || 0)) * .1); ctx.scale(s, s);
  rrect(ctx, -90, -90, 180, 180, 12); fillStroke(ctx, o.col || '#f6f1e8', 6);
  ctx.save(); rrect(ctx, -90, -90, 180, 180, 12); ctx.clip(); ctx.strokeStyle = o.line || 'rgba(60,90,180,.5)'; ctx.lineWidth = 8; for (let i = -3; i <= 3; i++) { line(ctx, i * 30, -100, i * 30, 100, 8, o.line || 'rgba(60,90,180,.45)'); line(ctx, -100, i * 30, 100, i * 30, 8, o.line || 'rgba(60,90,180,.45)'); } ctx.restore();
  ctx.restore();
}
function laundryLine(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-520, 0); ctx.quadraticCurveTo(0, 60, 520, 0); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
  for (const [hx, c] of [[-320, '#f6f1e8'], [-100, '#cfe4f4'], [120, '#f6e8c8'], [340, '#f6f1e8']]) { ctx.save(); ctx.translate(hx, 70 + Math.sin(hx) * 4); handkerchief(ctx, 0, 70, .7, t, { col: c, ph: hx }); ctx.restore(); }
  ctx.restore();
}
function gasMask(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 0, 170, 220); fillStroke(ctx, '#6a7a4a', 8);
  for (const sx of [-1, 1]) { circle(ctx, sx * 70, -40, 52); fillStroke(ctx, '#bfe4f4', 7); circle(ctx, sx * 70, -40, 20); fillStroke(ctx, '#1a2a3a', 4); ellipse(ctx, sx * 56, -60, 12, 7, -.5); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fill(); }
  rrect(ctx, -70, 50, 140, 200, 40); fillStroke(ctx, '#4a5a34', 7); for (let i = 0; i < 5; i++) line(ctx, -50, 90 + i * 30, 50, 90 + i * 30, 5, INK);
  line(ctx, -170, -20, -230, -60, 14, INK); line(ctx, 170, -20, 230, -60, 14, INK);
  ctx.restore();
}
function paperRoll(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 8, 190, 20); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fill();
  rrect(ctx, -160, -300, 320, 300, 20); fillStroke(ctx, '#efe3c8', 7); ellipse(ctx, 0, -300, 160, 36); fillStroke(ctx, '#f6edd8', 6); ellipse(ctx, 0, -300, 50, 12); fillStroke(ctx, '#8a6a3a', 5);
  ctx.strokeStyle = 'rgba(120,90,50,.35)'; ctx.lineWidth = 4; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-150, -260 + i * 54); ctx.lineTo(150, -260 + i * 54); ctx.stroke(); }
  ctx.restore();
}
function bandageRoll(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -120, -120, 240, 120, 18); fillStroke(ctx, '#f6f1e8', 7); ellipse(ctx, -120, -60, 26, 60); fillStroke(ctx, '#ddd6c4', 6); for (let i = 0; i < 4; i++) line(ctx, -80 + i * 44, -118, -80 + i * 44, -4, 4, 'rgba(120,100,70,.35)'); rrect(ctx, -30, -95, 60, 70, 8); fillStroke(ctx, '#e0392f', 4); line(ctx, 0, -86, 0, -34, 10, '#fff'); line(ctx, -26, -60, 26, -60, 10, '#fff'); ctx.restore(); }
function creamJar(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -90, -120, 180, 120, 20); fillStroke(ctx, '#f6c8d8', 7); rrect(ctx, -100, -160, 200, 50, 14); fillStroke(ctx, '#f6f1e8', 6); text(ctx, 'KRIM', 0, -62, 36, '#8a2a5a', 'transparent', 0, 'Poppins', 700); ctx.restore(); }
function subButton(ctx, x, y, s, t, t0) {
  const k = backOut(clamp((t - t0) / .5)); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
  rrect(ctx, -250, -70, 340, 140, 36); fillStroke(ctx, '#e0261c', 8); text(ctx, 'SUBSCRIBE', -80, 0, 46, '#fff', 'transparent', 0, 'Poppins', 700);
  ctx.save(); ctx.translate(170, 0); ctx.rotate(Math.sin(t * 9) * (t > t0 + 1.2 ? .5 : .1)); circle(ctx, 0, -10, 46); fillStroke(ctx, '#ffd23a', 6); rrect(ctx, -52, 22, 104, 16, 8); fillStroke(ctx, '#ffd23a', 5); circle(ctx, 0, 52, 12); fillStroke(ctx, '#ffd23a', 4); ctx.restore();
  ctx.restore();
}
const TISU_ITEMS = {
  tsheet: (c, i, t, x, y, k) => tissueSheet(c, x, y, (i.s || 1) * k, t, { rot: i.rot, ph: i.ph }),
  tbox: (c, i, t, x, y, k) => tissueBox(c, x, y, (i.s || 1) * k, t, { col: i.col }),
  hanky: (c, i, t, x, y, k) => handkerchief(c, x, y, (i.s || 1) * k, t, { col: i.col, ph: i.ph }),
  laundry: (c, i, t, x, y, k) => laundryLine(c, x, y, (i.s || 1) * k, t),
  mask: (c, i, t, x, y, k) => gasMask(c, x, y, (i.s || 1) * k, t),
  proll: (c, i, t, x, y, k) => paperRoll(c, x, y, (i.s || 1) * k, t),
  bandage: (c, i, t, x, y, k) => bandageRoll(c, x, y, (i.s || 1) * k, t),
  jar: (c, i, t, x, y, k) => creamJar(c, x, y, (i.s || 1) * k, t),
  subbtn: (c, i, t, x, y, k) => subButton(c, x, y, (i.s || 1) * k, t, i.t0),
};
