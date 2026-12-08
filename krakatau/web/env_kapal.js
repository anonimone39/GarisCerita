// ---------- props for the wooden-ship history video ----------
const WOOD = ['#b8793c', '#a8682f', '#c98a4a', '#9a5c28', '#b07034'];
function planksPanel(ctx, x, y, s, t, o = {}) {
  const gap = o.gap == null ? 0 : o.gap, fiber = o.fiber || 0, pitch = o.pitch || 0, n = 5, ph = 62, W = 520, total = n * ph + (n - 1) * gap;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-W / 2, -total / 2);
  rrect(ctx, -26, -26, W + 52, total + 52, 20); fillStroke(ctx, '#3a9bd8', 8);
  ctx.save(); rrect(ctx, -26, -26, W + 52, total + 52, 20); ctx.clip(); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 5; for (let i = 0; i < 6; i++) { ctx.beginPath(); for (let X = -30; X <= W + 30; X += 20) { const Y = i * 60 + Math.sin(t * 3 + X * .05 + i) * 6; X === -30 ? ctx.moveTo(X, Y) : ctx.lineTo(X, Y); } ctx.stroke(); } ctx.restore();
  for (let i = 0; i < n; i++) {
    const py = i * (ph + gap);
    rrect(ctx, 0, py, W, ph, 10); fillStroke(ctx, WOOD[i % 5], 6);
    ctx.save(); rrect(ctx, 0, py, W, ph, 10); ctx.clip(); ctx.strokeStyle = 'rgba(60,30,10,.28)'; ctx.lineWidth = 3; for (let g = 0; g < 4; g++) { ctx.beginPath(); ctx.moveTo(0, py + 12 + g * 14); ctx.bezierCurveTo(W * .3, py + 4 + g * 14, W * .6, py + 22 + g * 14, W, py + 10 + g * 14); ctx.stroke(); } ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.fillRect(0, py, W, 8); ctx.restore();
    if (o.lash) for (const lx of [90, 430]) { circle(ctx, lx, py + ph / 2, 9); fillStroke(ctx, '#3a2418', 3); }
    if (i < n - 1 && gap > 1) {
      const gy = py + ph;
      if (fiber > 0) { ctx.save(); ctx.beginPath(); ctx.rect(0, gy, W * clamp(fiber), gap); ctx.clip(); for (let X = 0; X < W; X += 14) { line(ctx, X, gy + gap, X + 10, gy, 6, INK); line(ctx, X, gy + gap, X + 10, gy, 3, '#d9b878'); } ctx.restore(); }
      if (pitch > 0) { ctx.save(); ctx.beginPath(); ctx.rect(0, gy - 3, W * clamp(pitch), gap + 6); ctx.clip(); rrect(ctx, 0, gy - 2, W, gap + 4, 4); fillStroke(ctx, '#1e1a16', 3); ctx.restore(); }
      if (fiber < .3 && !o.noleak) for (let d = 0; d < 4; d++) { const ph2 = (t * .8 + d * .27 + i * .13) % 1; ctx.globalAlpha = Math.sin(ph2 * Math.PI); circle(ctx, 60 + d * 130 + i * 20, gy + gap + ph2 * 60, 9); ctx.fillStyle = '#6fc4f0'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(); ctx.globalAlpha = 1; }
    }
  }
  if (o.pasak) for (let i = 0; i < n; i++) for (const lx of [120, 260, 400]) { circle(ctx, lx, i * (ph + gap) + ph / 2, 8); fillStroke(ctx, '#e8d0a0', 3); }
  ctx.restore();
}
function mallet(ctx, x, y, s, t) { const sw = Math.abs(Math.sin(t * 6)); ctx.save(); ctx.translate(x, y); ctx.rotate(-.9 + sw * .7); ctx.scale(s, s); rrect(ctx, -9, -10, 18, 150, 8); fillStroke(ctx, '#7a4a2a', 5); rrect(ctx, -48, -50, 96, 52, 12); fillStroke(ctx, '#a8682f', 6); ctx.restore(); }
function ropeCoil(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let r = 80; r >= 20; r -= 20) { ellipse(ctx, 0, 0, r, r * .5); ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = '#d9b070'; ctx.stroke(); } for (let i = 0; i < 6; i++) { line(ctx, 90 + i * 12, 14 + i * 8, 140 + i * 18, 60 + Math.sin(t * 3 + i) * 8 + i * 6, 6, INK); line(ctx, 90 + i * 12, 14 + i * 8, 140 + i * 18, 60 + Math.sin(t * 3 + i) * 8 + i * 6, 3, '#c8a060'); } ctx.restore(); }
function cadikBoat(ctx, x, y, s, t, f = 1) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 2) * 6); ctx.scale(s * f, s);
  ellipse(ctx, 0, 14, 230, 18); ctx.fillStyle = 'rgba(0,0,0,.14)'; ctx.fill();
  line(ctx, -80, -14, -160, 70, 10, INK); line(ctx, -80, -14, -160, 70, 5, '#7a4a2a'); line(ctx, 80, -14, 160, 70, 10, INK); line(ctx, 80, -14, 160, 70, 5, '#7a4a2a');
  ellipse(ctx, -160, 78, 120, 16); fillStroke(ctx, '#c98a4a', 6);
  ctx.beginPath(); ctx.moveTo(-200, -36); ctx.quadraticCurveTo(-140, 30, 0, 30); ctx.quadraticCurveTo(140, 30, 200, -36); ctx.lineTo(160, -26); ctx.quadraticCurveTo(100, -4, 0, -4); ctx.quadraticCurveTo(-100, -4, -160, -26); ctx.closePath(); fillStroke(ctx, '#a8682f', 7);
  line(ctx, 0, -4, 0, -280, 10, INK); line(ctx, 0, -4, 0, -280, 5, '#7a4a2a');
  ctx.beginPath(); ctx.moveTo(8, -270); ctx.quadraticCurveTo(110 + Math.sin(t * 2) * 8, -170, 150, -50); ctx.lineTo(8, -50); ctx.closePath(); fillStroke(ctx, '#f2ead2', 6);
  ctx.restore();
}
function khufuBoat(ctx, x, y, s, t, f = 1) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 1.6) * 5); ctx.scale(s * f, s);
  ellipse(ctx, 0, 24, 300, 20); ctx.fillStyle = 'rgba(0,0,0,.14)'; ctx.fill();
  for (let i = 0; i < 5; i++) { line(ctx, -140 + i * 70, -10, -170 + i * 70, 90 + Math.sin(t * 2 + i) * 6, 9, INK); line(ctx, -140 + i * 70, -10, -170 + i * 70, 90 + Math.sin(t * 2 + i) * 6, 4, '#a8682f'); }
  ctx.beginPath(); ctx.moveTo(-300, -110); ctx.quadraticCurveTo(-270, -20, -180, 10); ctx.quadraticCurveTo(0, 50, 180, 10); ctx.quadraticCurveTo(270, -20, 300, -110); ctx.quadraticCurveTo(250, -50, 160, -34); ctx.quadraticCurveTo(0, -10, -160, -34); ctx.quadraticCurveTo(-250, -50, -300, -110); ctx.closePath(); fillStroke(ctx, '#c98a4a', 7);
  for (const ax of [-300, 300]) { ctx.beginPath(); ctx.arc(ax, -118, 16, 0, TAU); fillStroke(ctx, '#e8d0a0', 5); }
  rrect(ctx, -110, -110, 220, 76, 10); fillStroke(ctx, '#e8d0a0', 6); rrect(ctx, -90, -92, 60, 58, 6); fillStroke(ctx, '#7a4a2a', 4); rrect(ctx, -10, -92, 60, 58, 6); fillStroke(ctx, '#7a4a2a', 4);
  for (let i = 0; i < 6; i++) { line(ctx, -140 + i * 56, -34, -140 + i * 56 + 6, -34, 6, '#e0392f'); }
  ctx.restore();
}
function pyramidProp(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-300, 0); ctx.lineTo(0, -300); ctx.lineTo(300, 0); ctx.closePath(); fillStroke(ctx, '#e8c880', 8); ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(120,70,20,.22)'; ctx.fillRect(0, -310, 320, 320); ctx.strokeStyle = 'rgba(120,70,20,.3)'; ctx.lineWidth = 4; for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-300, -i * 50); ctx.lineTo(300, -i * 50); ctx.stroke(); } ctx.restore(); ctx.restore(); }
function reliefSlab(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -330, -230, 660, 460, 22); fillStroke(ctx, '#9a948a', 9);
  ctx.save(); rrect(ctx, -330, -230, 660, 460, 22); ctx.clip(); ctx.fillStyle = 'rgba(0,0,0,.12)'; for (let i = 0; i < 40; i++) { const R = rng(i + 3); circle(ctx, -320 + R() * 640, -220 + R() * 440, 3 + R() * 6); ctx.fill(); } ctx.restore();
  ctx.strokeStyle = '#5a554d'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-230, 40); ctx.quadraticCurveTo(-170, 110, 0, 110); ctx.quadraticCurveTo(170, 110, 230, 40); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-230, 40); ctx.lineTo(230, 40); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 40); ctx.lineTo(0, -170); ctx.stroke(); ctx.beginPath(); ctx.moveTo(8, -160); ctx.quadraticCurveTo(110, -80, 140, 30); ctx.lineTo(8, 30); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-90, 56); ctx.lineTo(-170, 150); ctx.moveTo(90, 56); ctx.lineTo(170, 150); ctx.moveTo(-190, 150); ctx.lineTo(-110, 150); ctx.moveTo(110, 150); ctx.lineTo(190, 150); ctx.stroke();
  ctx.beginPath(); for (let X = -300; X <= 300; X += 24) { const Y = 190 + Math.sin(X * .06) * 10; X === -300 ? ctx.moveTo(X, Y) : ctx.lineTo(X, Y); } ctx.stroke();
  ctx.restore();
}
const KAPAL_ITEMS = {
  planks: (c, i, t, x, y, k) => { const g = i.gk ? kf(t, i.gk) : i.g ? lerp(i.g[0], i.g[1], ease(clamp((t - i.g[2]) / (i.g[3] - i.g[2])))) : (i.gap || 0); const fb = i.fiber ? clamp((t - i.fiber[0]) / (i.fiber[1] - i.fiber[0])) : 0, pt = i.pitch ? clamp((t - i.pitch[0]) / (i.pitch[1] - i.pitch[0])) : 0; planksPanel(c, x, y, (i.s || 1) * k, t, { gap: g, fiber: fb, pitch: pt, lash: i.lash, pasak: i.pasak, noleak: i.noleak }); },
  mallet: (c, i, t, x, y, k) => mallet(c, x, y, (i.s || 1) * k, t),
  rope: (c, i, t, x, y, k) => ropeCoil(c, x, y, (i.s || 1) * k, t),
  cadik: (c, i, t, x, y, k) => cadikBoat(c, x, y, (i.s || 1) * k, t, i.f == null ? 1 : i.f),
  khufu: (c, i, t, x, y, k) => khufuBoat(c, x, y, (i.s || 1) * k, t, i.f == null ? 1 : i.f),
  pyr: (c, i, t, x, y, k) => pyramidProp(c, x, y, (i.s || 1) * k),
  relief: (c, i, t, x, y, k) => reliefSlab(c, x, y, (i.s || 1) * k, t),
};

// kartu kalender dengan teks tahun yang selalu muat di dalam kotak
function calendarFit(ctx, x, y, s, year, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.font = '700 140px Poppins'; const w = ctx.measureText(year).width; ctx.restore();
  const fs = Math.min(140, 140 * 340 / Math.max(w, 1));
  ctx.save(); ctx.translate(x, y); ctx.globalAlpha = clamp(a); ctx.scale(s * backOut(clamp(a)), s * backOut(clamp(a)));
  rrect(ctx, -200, -180, 400, 360, 24); fillStroke(ctx, '#fff8e6', 8); rrect(ctx, -200, -180, 400, 90, [24, 24, 0, 0]); fillStroke(ctx, '#e0392f', 8); for (const cx of [-110, 110]) { rrect(ctx, cx - 10, -210, 20, 60, 8); fillStroke(ctx, '#6a5a4a', 5); }
  text(ctx, year, 0, 40, fs, INK, 'transparent', 0, 'Poppins', 700); ctx.restore();
}
KAPAL_ITEMS.cal = (c, i, t, x, y, k) => calendarFit(c, x, y, (i.s || 1), i.year || '', k);
