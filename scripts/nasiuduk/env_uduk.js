// ---------- props for the nasi uduk street-vendor story ----------
function jalanBG(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, .08);
  const sg = ctx.createLinearGradient(0, -300, 0, 1300); sg.addColorStop(0, '#070b22'); sg.addColorStop(1, '#2a3166');
  ctx.fillStyle = sg; ctx.fillRect(-300, -400, 1680, 1800);
  ctx.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 26; i++) { const sx = (i * 197) % 1080, sy = 40 + (i * 131) % 520; circle(ctx, sx, sy, 2 + (i % 3) * .8 + Math.sin(t * 2 + i) * .4); ctx.fill(); }
  circle(ctx, 880, 250, 62); ctx.fillStyle = '#fff3c2'; ctx.fill(); circle(ctx, 858, 236, 54); ctx.fillStyle = '#070b22'; ctx.globalAlpha = .0; ctx.fill(); ctx.globalAlpha = 1;
  const bl = [[-40, 220, 520], [200, 160, 650], [370, 200, 480], [590, 180, 720], [780, 190, 560], [960, 200, 620]];
  for (const [bx, bw, bh] of bl) { ctx.fillStyle = '#141a3c'; ctx.fillRect(bx, 1250 - bh, bw, bh); for (let wy = 1250 - bh + 40; wy < 1180; wy += 70) for (let wx = bx + 20; wx < bx + bw - 30; wx += 56) { const on = ((wx * 7 + wy * 3) % 5) < 2; ctx.fillStyle = on ? '#ffd86a' : '#232a52'; ctx.fillRect(wx, wy, 26, 36); } }
  const gg = ctx.createLinearGradient(0, 1240, 0, 2000); gg.addColorStop(0, '#3b3f55'); gg.addColorStop(1, '#1d2033');
  ctx.fillStyle = gg; ctx.fillRect(-300, 1250, 1680, 800);
  ctx.fillStyle = '#6a6f86'; ctx.fillRect(-300, 1250, 1680, 26);
  ctx.fillStyle = 'rgba(255,255,255,.22)'; for (let i = -1; i < 8; i++) ctx.fillRect(i * 200 + 20, 1950, 110, 14);
  for (const lx of [120, 980]) {
    ctx.fillStyle = '#2a2d3e'; ctx.fillRect(lx - 7, 620, 14, 640); ctx.fillRect(lx - 40, 616, 80, 14);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(lx, 640, 10, lx, 640, 420); g.addColorStop(0, 'rgba(255,214,120,.5)'); g.addColorStop(1, 'rgba(255,214,120,0)'); ctx.fillStyle = g; ctx.fillRect(lx - 420, 220, 840, 840); ctx.restore();
    circle(ctx, lx, 640, 16); ctx.fillStyle = '#fff2b0'; ctx.fill();
  }
}
function gerobak(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 6, 330, 24); ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.fill();
  for (const wx of [-190, 190]) { circle(ctx, wx, -50, 50); fillStroke(ctx, '#2a2d38', 8); circle(ctx, wx, -50, 16); fillStroke(ctx, '#9aa0b0', 4); }
  rrect(ctx, -300, -300, 600, 220, 14); fillStroke(ctx, '#8a5a2e', 8);
  rrect(ctx, -270, -420, 540, 140, 10); fillStroke(ctx, 'rgba(190,230,245,.35)', 7);
  const dish = [[-200, '#fffdf5'], [-110, '#f2b52a'], [-20, '#7a4a28'], [70, '#f6efe0'], [160, '#d9382a']];
  for (const [dx, col] of dish) { ellipse(ctx, dx, -310, 38, 20); fillStroke(ctx, '#ffffff', 4); ellipse(ctx, dx, -322, 30, 14); fillStroke(ctx, col, 3); }
  rrect(ctx, -250, -520, 500, 82, 14); fillStroke(ctx, '#e0392f', 8); text(ctx, 'NASI UDUK', 0, -479, 52, '#fff', 'transparent', 0, 'Poppins', 800);
  line(ctx, -250, -440, -250, -560, 8, INK); line(ctx, 250, -440, 250, -560, 8, INK);
  rrect(ctx, 270, -330, 150, 60, 12); fillStroke(ctx, '#8a5a2e', 7); line(ctx, 330, -330, 330, -250, 6, INK);
  ctx.save(); ctx.translate(-340, -440); ellipse(ctx, 0, 0, 70, 54); fillStroke(ctx, '#aab0be', 7); ellipse(ctx, 0, -40, 66, 18); fillStroke(ctx, '#e8e2cf', 5); ctx.restore();
  for (let i = 0; i < 3; i++) { const sy = -520 - ((t * 60 + i * 50) % 130); ctx.save(); ctx.globalAlpha = .45; ctx.beginPath(); ctx.arc(-340 + Math.sin(t * 3 + i) * 14, sy, 18 + i * 4, 0, TAU); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore(); }
  line(ctx, 0, -560, 0, -640, 6, INK); circle(ctx, 0, -655, 22); fillStroke(ctx, '#fff2b0', 5);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, -655, 10, 0, -655, 480); g.addColorStop(0, 'rgba(255,214,120,.5)'); g.addColorStop(1, 'rgba(255,214,120,0)'); ctx.fillStyle = g; ctx.fillRect(-480, -1135, 960, 960); ctx.restore();
  ctx.restore();
}
function udukPlate(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 10, 300, 30); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fill();
  ellipse(ctx, 0, -40, 290, 60); fillStroke(ctx, '#ffffff', 8);
  ctx.beginPath(); ctx.moveTo(-170, -50); ctx.bezierCurveTo(-150, -190, 150, -190, 170, -50); ctx.quadraticCurveTo(0, -20, -170, -50); fillStroke(ctx, '#fff6dc', 7);
  for (let i = 0; i < 9; i++) { ellipse(ctx, -100 + (i % 5) * 50, -90 + Math.floor(i / 5) * 28, 10, 5, .5); ctx.fillStyle = '#e8d9a8'; ctx.fill(); }
  ellipse(ctx, 130, -66, 78, 34); fillStroke(ctx, '#f6c93a', 5); ellipse(ctx, 130, -66, 30, 14); ctx.fillStyle = '#fff3a0'; ctx.fill();
  for (let i = 0; i < 3; i++) { rrect(ctx, -250 + i * 40, -84 - i * 4, 50, 22, 8); fillStroke(ctx, '#7a4a28', 4); }
  ellipse(ctx, 0, -40, 50, 14); fillStroke(ctx, '#c8903a', 4);
  for (let i = 0; i < 3; i++) { const sy = -190 - ((t * 60 + i * 40) % 110); ctx.save(); ctx.globalAlpha = .45; ctx.beginPath(); ctx.arc(-40 + i * 40 + Math.sin(t * 3 + i) * 10, sy, 16 + i * 4, 0, TAU); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore(); }
  ctx.restore();
}
function bangku(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 6, 260, 18); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fill();
  rrect(ctx, -250, -150, 500, 34, 10); fillStroke(ctx, '#9a6a3a', 7);
  for (const bx of [-200, 200]) { rrect(ctx, bx - 14, -118, 28, 118, 6); fillStroke(ctx, '#7a4a28', 6); }
  ctx.restore();
}
function kalengUang(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 6, 120, 16); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fill();
  rrect(ctx, -90, -150, 180, 150, 14); fillStroke(ctx, '#c8d0dc', 7); rrect(ctx, -90, -110, 180, 50, 6); fillStroke(ctx, '#2f63c9', 5);
  for (let i = 0; i < 6; i++) { circle(ctx, -60 + i * 24, -160 - (i % 2) * 8, 16); fillStroke(ctx, '#f2c230', 4); }
  ctx.restore();
}
const UDUK_ITEMS = {
  gerobak: (c, i, t, x, y, k) => gerobak(c, x, y, (i.s || 1) * k, t),
  uduk: (c, i, t, x, y, k) => udukPlate(c, x, y, (i.s || 1) * k, t),
  bangku: (c, i, t, x, y, k) => bangku(c, x, y, (i.s || 1) * k, t),
  kaleng: (c, i, t, x, y, k) => kalengUang(c, x, y, (i.s || 1) * k, t),
};
