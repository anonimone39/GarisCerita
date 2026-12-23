// ---------- props for the batik history video ----------
function motif(ctx, type, w, h, c1, c2) {
  ctx.save(); ctx.beginPath(); ctx.rect(-w / 2, -h / 2, w, h); ctx.clip();
  ctx.fillStyle = c1; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.strokeStyle = c2; ctx.fillStyle = c2;
  if (type === 'parang') {
    ctx.lineWidth = 16; ctx.lineCap = 'round';
    for (let k = -4; k < 9; k++) { ctx.beginPath(); for (let u = 0; u <= 1.001; u += .05) { const x = -w / 2 + k * 70 + u * h * .8 + Math.sin(u * 12.5) * 16, y = h / 2 - u * h; if (u === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); } ctx.stroke(); }
  } else if (type === 'kawung') {
    ctx.lineWidth = 6;
    for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) { const cx = -w / 2 + 50 + c * 90 + (r % 2) * 45, cy = -h / 2 + 40 + r * 80; for (let a = 0; a < 4; a++) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(a * Math.PI / 2); ctx.beginPath(); ctx.ellipse(0, -22, 13, 24, 0, 0, TAU); ctx.stroke(); ctx.restore(); } circle(ctx, cx, cy, 5); ctx.fill(); }
  } else {
    for (let r = 0; r < 8; r++) for (let c = 0; c < 10; c++) { circle(ctx, -w / 2 + 30 + c * 55 + (r % 2) * 27, -h / 2 + 30 + r * 50, 6); ctx.fill(); }
  }
  ctx.restore();
}
function kainBatik(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 8, 300, 20); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fill();
  const w = 520, h = o.h || 380; ctx.translate(0, -h / 2 - 14);
  ctx.rotate(Math.sin(t * 1.5) * .012);
  rrect(ctx, -w / 2, -h / 2, w, h, 10); fillStroke(ctx, o.base || '#7a4a28', 8);
  motif(ctx, o.type || 'parang', w, h, o.base || '#7a4a28', o.ink || '#f2d28a');
  rrect(ctx, -w / 2, -h / 2, w, h, 10); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
  if (o.dots) { const n = Math.floor(o.dots * 30); ctx.fillStyle = '#fff3c0'; for (let i = 0; i < n; i++) circle(ctx, -w / 2 + 40 + (i % 10) * 48, -h / 2 + 50 + Math.floor(i / 10) * 70, 8), ctx.fill(); }
  ctx.restore();
}
function cantingProp(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-.5);
  rrect(ctx, 20, -40, 280, 26, 12); fillStroke(ctx, '#b07a3a', 7);
  ellipse(ctx, 0, 0, 56, 44); fillStroke(ctx, '#c8803a', 7); ellipse(ctx, 0, -20, 42, 14); fillStroke(ctx, '#f6efe0', 4);
  ctx.beginPath(); ctx.moveTo(-40, 20); ctx.quadraticCurveTo(-110, 40, -120, 90); ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = '#c8803a'; ctx.stroke();
  const k = (t * 1.4) % 1; ctx.save(); ctx.globalAlpha = 1 - k * .5; ellipse(ctx, -120, 100 + k * 90, 9, 13); fillStroke(ctx, '#fff3c0', 4); ctx.restore();
  ctx.restore();
}
function capStamp(ctx, x, y, s, t, o = {}) {
  const press = Math.max(0, Math.sin(t * 2.2)) * 60;
  ctx.save(); ctx.translate(x, y + press); ctx.scale(s, s);
  rrect(ctx, -26, -330, 52, 200, 14); fillStroke(ctx, '#8a5a2e', 7);
  rrect(ctx, -140, -150, 280, 40, 8); fillStroke(ctx, '#c8803a', 7);
  rrect(ctx, -130, -112, 260, 36, 6); fillStroke(ctx, '#b0602a', 6);
  for (let i = 0; i < 7; i++) { line(ctx, -110 + i * 36, -108, -110 + i * 36, -80, 5, INK); }
  ctx.restore();
}
function dyeVat(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 8, 260, 24); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-220, -240); ctx.lineTo(220, -240); ctx.quadraticCurveTo(200, 0, 0, 0); ctx.quadraticCurveTo(-200, 0, -220, -240); ctx.closePath(); fillStroke(ctx, '#6a4a2a', 8);
  ellipse(ctx, 0, -240, 220, 46); fillStroke(ctx, o.dye || '#2f4a9a', 6);
  for (let i = 0; i < 3; i++) { const k = (t * .8 + i * .33) % 1; ctx.save(); ctx.globalAlpha = 1 - k; ellipse(ctx, -80 + i * 80, -240, 20 + k * 40, 6 + k * 10); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
function crownProp(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 2) * 6); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-130, 0); ctx.lineTo(-150, -150); ctx.lineTo(-70, -80); ctx.lineTo(0, -190); ctx.lineTo(70, -80); ctx.lineTo(150, -150); ctx.lineTo(130, 0); ctx.closePath(); fillStroke(ctx, '#f2c230', 8);
  for (const cx of [-80, 0, 80]) { circle(ctx, cx, -40, 14); fillStroke(ctx, '#e0392f', 4); }
  ctx.restore();
}
function noSign(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (1 + Math.sin(t * 5) * .03), s * (1 + Math.sin(t * 5) * .03));
  circle(ctx, 0, 0, 110); ctx.lineWidth = 26; ctx.strokeStyle = '#e0392f'; ctx.stroke(); line(ctx, -78, -78, 78, 78, 26, '#e0392f');
  ctx.restore();
}
function worldBadge(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  circle(ctx, 0, -170, 160); fillStroke(ctx, '#3a8ad8', 8);
  ctx.save(); circle(ctx, 0, -170, 154); ctx.clip(); ctx.fillStyle = '#4aa83a'; for (const [lx, ly, r] of [[-60, -220, 56], [50, -150, 70], [-50, -90, 40]]) { circle(ctx, lx + Math.sin(t) * 6, ly, r); ctx.fill(); } ctx.restore();
  rrect(ctx, -210, -60, 420, 70, 14); fillStroke(ctx, '#e0392f', 7); text(ctx, 'WARISAN DUNIA', 0, -24, 40, '#fff', 'transparent', 0, 'Poppins', 800);
  ctx.restore();
}
const BATIK_ITEMS = {
  kain: (c, i, t, x, y, k) => kainBatik(c, x, y, (i.s || 1) * k, t, { type: i.type, base: i.base, ink: i.ink, dots: i.dots, h: i.h }),
  canting: (c, i, t, x, y, k) => cantingProp(c, x, y, (i.s || 1) * k, t),
  cap: (c, i, t, x, y, k) => capStamp(c, x, y, (i.s || 1) * k, t),
  dye: (c, i, t, x, y, k) => dyeVat(c, x, y, (i.s || 1) * k, t, { dye: i.dye }),
  crown: (c, i, t, x, y, k) => crownProp(c, x, y, (i.s || 1) * k, t),
  nosign: (c, i, t, x, y, k) => noSign(c, x, y, (i.s || 1) * k, t),
  world: (c, i, t, x, y, k) => worldBadge(c, x, y, (i.s || 1) * k, t),
};
