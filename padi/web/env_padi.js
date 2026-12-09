// ---------- props for the rice-history video ----------
function paddyBG(ctx, t, cam, o = {}) {
  const mode = o.mode || 'field';
  applyCam(ctx, cam, .08); const sg = ctx.createLinearGradient(0, -300, 0, 1000); sg.addColorStop(0, mode === 'dawn' ? '#ff9d6b' : '#6ab0e0'); sg.addColorStop(1, mode === 'dawn' ? '#ffe9c4' : '#fdeccb'); ctx.fillStyle = sg; ctx.fillRect(-1200, -1200, 3500, 2200);
  drawSun(ctx, mode === 'dawn' ? 820 : 240, mode === 'dawn' ? 520 : 320, 80, t, 1.0);
  applyCam(ctx, cam, .15); drawCloud(ctx, 640 + t * 5, 340, 120, 3); drawCloud(ctx, 130, 520, 80, 4);
  applyCam(ctx, cam, .3); ctx.beginPath(); ctx.moveTo(-200, 1100); for (let i = 0; i <= 8; i++) ctx.lineTo(-200 + i * 190, 800 + (i % 2 ? 90 : -60) + Math.sin(i * 1.3) * 50); ctx.lineTo(1500, 1100); ctx.closePath(); fillStroke(ctx, '#6aa07a', 6);
  if (mode === 'terrace') {
    applyCam(ctx, cam, .6); const cols = ['#8ccf5a', '#6fb94a', '#9ad86a', '#5aa83a', '#7cc84e', '#4a9a32'];
    for (let i = 0; i < 6; i++) { const y0 = 940 + i * 120; ctx.beginPath(); ctx.moveTo(-300, y0); ctx.quadraticCurveTo(300, y0 - 90 + i * 8, 700, y0 - 20); ctx.quadraticCurveTo(1000, y0 + 30, 1500, y0 - 70); ctx.lineTo(1500, y0 + 160); ctx.lineTo(-300, y0 + 160); ctx.closePath(); fillStroke(ctx, cols[i], 6); ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(255,255,255,.28)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-300, y0 + 22); ctx.quadraticCurveTo(300, y0 - 60, 700, y0 + 8); ctx.quadraticCurveTo(1000, y0 + 56, 1500, y0 - 44); ctx.stroke(); ctx.restore(); }
    applyCam(ctx, cam, 1); ctx.fillStyle = '#4a9a32'; ctx.fillRect(-1200, 1500, 3500, 1200);
  } else {
    applyCam(ctx, cam, .55); ctx.fillStyle = '#5aa83a'; ctx.fillRect(-300, 1060, 2000, 400);
    applyCam(ctx, cam, 1); const g = ctx.createLinearGradient(0, 1100, 0, 2400); g.addColorStop(0, '#8ccf5a'); g.addColorStop(1, '#3f8a2a'); ctx.fillStyle = g; ctx.fillRect(-1200, 1100, 3500, 1300);
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 5; for (let r = 0; r < 7; r++) { const y = 1180 + r * r * 14 + r * 40; ctx.beginPath(); for (let X = -200; X <= 1300; X += 30) { const Y = y + Math.sin(X * .02 + t * 2 + r) * (3 + r); X === -200 ? ctx.moveTo(X, Y) : ctx.lineTo(X, Y); } ctx.stroke(); }
  }
}
function riceBowl(ctx, x, y, s, t, col = '#fffdf6') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 8, 190, 22); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-170, -110); ctx.lineTo(170, -110); ctx.quadraticCurveTo(140, 14, 0, 18); ctx.quadraticCurveTo(-140, 14, -170, -110); ctx.closePath(); fillStroke(ctx, '#2f63c9', 7);
  ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-160, -60); ctx.quadraticCurveTo(0, -20, 160, -60); ctx.stroke(); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-160, -110); ctx.quadraticCurveTo(0, -300, 160, -110); ctx.closePath(); fillStroke(ctx, col, 6);
  const R = rng(4); ctx.fillStyle = 'rgba(160,150,120,.35)'; for (let i = 0; i < 26; i++) { const a = R() * 140 - 70; ellipse(ctx, a * 2, -130 - R() * 90 + Math.abs(a) * .7, 7, 3.5, R() * 3); ctx.fill(); }
  steam(ctx, 0, -300, t, 1.4);
  ctx.restore();
}
function growthChart(ctx, x, y, s, t, t0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -270, -420, 540, 440, 20); fillStroke(ctx, '#fff8e6', 7);
  line(ctx, -220, -50, 230, -50, 8, INK); line(ctx, -220, -50, -220, -380, 8, INK);
  const hs = [90, 150, 230, 320]; for (let i = 0; i < 4; i++) { const k = backOut(clamp((t - t0 - i * .6) / .6)); rrect(ctx, -190 + i * 105, -50 - hs[i] * k, 70, Math.max(1, hs[i] * k), 6); fillStroke(ctx, ['#e8a52a', '#8ccf5a', '#4aa83a', '#2f8f4a'][i], 5); }
  ctx.beginPath(); ctx.moveTo(-200, -120); ctx.lineTo(220, -360); ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = '#e0392f'; ctx.stroke();
  ctx.restore();
}
function potsherd(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-120, -20); ctx.lineTo(-40, -110); ctx.lineTo(70, -90); ctx.lineTo(130, -10); ctx.lineTo(60, 60); ctx.lineTo(-70, 70); ctx.closePath(); fillStroke(ctx, '#b8793c', 8); ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(70,30,10,.4)'; ctx.lineWidth = 5; for (let i = 0; i < 4; i++) { ctx.beginPath(); for (let X = -130; X <= 140; X += 14) { const Y = -50 + i * 28 + (Math.floor(X / 14) % 2 ? 6 : -6); X === -130 ? ctx.moveTo(X, Y) : ctx.lineTo(X, Y); } ctx.stroke(); } ctx.restore(); ctx.restore(); }
const PADI_ITEMS = {
  rbowl: (c, i, t, x, y, k) => riceBowl(c, x, y, (i.s || 1) * k, t, i.col || '#fffdf6'),
  chart: (c, i, t, x, y, k) => growthChart(c, x, y, (i.s || 1) * k, t, i.t0),
  sherd: (c, i, t, x, y, k) => potsherd(c, x, y, (i.s || 1) * k, t),
};
