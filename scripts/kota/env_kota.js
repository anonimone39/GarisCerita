// ---------- props for the city-name history series ----------
function plang(ctx, x, y, s, t, o = {}) {
  const name = o.label || 'KOTA';
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 1.6) * .015);
  ctx.font = "800 72px Poppins"; const w = Math.max(320, ctx.measureText(name).width + 90);
  line(ctx, -w * .32, 0, -w * .32, -110, 16, INK); line(ctx, w * .32, 0, w * .32, -110, 16, INK);
  rrect(ctx, -w / 2, -240, w, 140, 22); fillStroke(ctx, o.col || '#2f7a4a', 9);
  text(ctx, name, 0, -168, 72, '#fff', 'transparent', 0, 'Poppins', 800);
  ctx.restore();
}
function benteng(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -250, -220, 500, 220, 6); fillStroke(ctx, '#c8b08a', 8);
  for (let i = 0; i < 7; i++) { rrect(ctx, -250 + i * 74, -262, 48, 50, 4); fillStroke(ctx, '#c8b08a', 6); }
  rrect(ctx, -60, -130, 120, 130, [60, 60, 0, 0]); fillStroke(ctx, '#5a3a22', 7);
  line(ctx, 0, -262, 0, -380, 8, INK); ctx.beginPath(); ctx.moveTo(4, -376); ctx.quadraticCurveTo(60, -366 + Math.sin(t * 6) * 8, 110, -350); ctx.lineTo(4, -320); ctx.closePath(); fillStroke(ctx, '#e0392f', 5);
  ctx.restore();
}
function hiuProp(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 3) * 10); ctx.scale(s * (o.f || 1), s);
  ctx.beginPath(); ctx.moveTo(200, 0); ctx.quadraticCurveTo(80, -110, -120, -30); ctx.lineTo(-230, -100); ctx.lineTo(-190, 0); ctx.lineTo(-230, 90); ctx.lineTo(-120, 30); ctx.quadraticCurveTo(80, 90, 200, 0); ctx.closePath(); fillStroke(ctx, '#6f8aa8', 8);
  ctx.beginPath(); ctx.moveTo(-10, -68); ctx.lineTo(20, -170); ctx.lineTo(70, -68); ctx.closePath(); fillStroke(ctx, '#6f8aa8', 7);
  circle(ctx, 110, -24, 13); fillStroke(ctx, '#fff', 4); circle(ctx, 114, -24, 5); ctx.fillStyle = INK; ctx.fill();
  ctx.beginPath(); ctx.moveTo(100, 24); for (let i = 1; i <= 8; i++) ctx.lineTo(100 + i * 11, i % 2 ? 42 : 22); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}
function buayaProp(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 3 + 2) * 8); ctx.scale(s * (o.f || 1), s);
  ctx.beginPath(); ctx.moveTo(-250, 0); ctx.quadraticCurveTo(-130, -70, 40, -50); ctx.lineTo(250, -30); ctx.lineTo(240, 8); ctx.lineTo(60, 20); ctx.quadraticCurveTo(-100, 60, -250, 0); ctx.closePath(); fillStroke(ctx, '#4f8a3a', 8);
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-160 + i * 34, -46); ctx.lineTo(-143 + i * 34, -84); ctx.lineTo(-126 + i * 34, -50); ctx.closePath(); fillStroke(ctx, '#3a6a2a', 5); }
  circle(ctx, 70, -62, 20); fillStroke(ctx, '#f2e15a', 5); circle(ctx, 73, -62, 7); ctx.fillStyle = INK; ctx.fill();
  ctx.beginPath(); ctx.moveTo(80, -8); for (let i = 1; i <= 12; i++) ctx.lineTo(80 + i * 14, i % 2 ? 10 : -12); ctx.lineWidth = 5; ctx.strokeStyle = '#fff'; ctx.stroke();
  for (const lx of [-120, 30]) { rrect(ctx, lx, 20, 40, 46, 12); fillStroke(ctx, '#4f8a3a', 6); }
  ctx.restore();
}
function gunungProp(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-380, 0); ctx.lineTo(-90, -380); ctx.lineTo(90, -380); ctx.lineTo(380, 0); ctx.closePath(); fillStroke(ctx, '#6a5a4a', 9);
  ellipse(ctx, 0, -380, 90, 24); fillStroke(ctx, o.lava ? '#ff6a1f' : '#3a2a22', 6);
  if (o.lava) { ctx.beginPath(); ctx.moveTo(-60, -374); ctx.quadraticCurveTo(-40, -250, -130, -150); ctx.lineWidth = 24; ctx.strokeStyle = '#ff6a1f'; ctx.stroke();
    for (let i = 0; i < 6; i++) { const k = (t * .5 + i / 6) % 1; ctx.save(); ctx.globalAlpha = 1 - k; circle(ctx, Math.sin(i * 3 + t) * 40, -400 - k * 260, 30 + k * 60); ctx.fillStyle = '#8a8a8a'; ctx.fill(); ctx.restore(); } }
  ctx.restore();
}
function danauProp(ctx, x, y, s, t, o = {}) {
  const lv = o.lvl == null ? 1 : o.lvl;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 0, 460, 110); fillStroke(ctx, '#8a7a4a', 8);
  ellipse(ctx, 0, 0, 430 * lv, 92 * lv); fillStroke(ctx, '#3a9ad8', 6);
  ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 6; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.arc(i * 130 * lv + Math.sin(t * 2 + i) * 14, i % 2 * 26, 30 * lv, .2, 2.9); ctx.stroke(); }
  ctx.restore();
}
function perahuBandung(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 2.2) * 8); ctx.scale(s, s);
  for (const dy of [0, -90]) { ctx.beginPath(); ctx.moveTo(-290, -60 + dy); ctx.lineTo(290, -60 + dy); ctx.quadraticCurveTo(220, 30 + dy, 0, 30 + dy); ctx.quadraticCurveTo(-220, 30 + dy, -290, -60 + dy); ctx.closePath(); fillStroke(ctx, dy ? '#a86a35' : '#8a5228', 8); }
  for (const lx of [-130, 130]) line(ctx, lx, -150, lx, -20, 20, INK), line(ctx, lx, -150, lx, -20, 10, '#e8c070');
  ctx.restore();
}
function pohonAsem(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -30, -230, 60, 230, 14); fillStroke(ctx, '#7a4a28', 8);
  for (const [cx, cy, r] of [[-110, -270, 100], [100, -280, 105], [0, -360, 125], [0, -250, 100]]) { circle(ctx, cx + Math.sin(t * 1.5 + cx) * 4, cy, r); fillStroke(ctx, '#3f8a3a', 7); }
  for (const [px, py] of [[-100, -230], [60, -260], [-20, -330], [130, -300]]) { ctx.beginPath(); ctx.arc(px, py, 34, .4, 2.3); ctx.lineWidth = 16; ctx.strokeStyle = '#b07a3a'; ctx.stroke(); }
  ctx.restore();
}
function rumahProp(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const px of [-170, -60, 60, 170]) { rrect(ctx, px - 12, -170, 24, 170, 5); fillStroke(ctx, '#7a4a28', 6); }
  ctx.beginPath(); ctx.moveTo(-260, -160); ctx.lineTo(-90, -260); ctx.lineTo(-40, -340); ctx.lineTo(40, -340); ctx.lineTo(90, -260); ctx.lineTo(260, -160); ctx.closePath(); fillStroke(ctx, '#a8402a', 8);
  rrect(ctx, -210, -14, 420, 30, 6); fillStroke(ctx, '#c8b08a', 6);
  ctx.restore();
}
function lunpiaProp(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 0, 280, 56); fillStroke(ctx, '#ffffff', 8);
  for (let i = 0; i < 3; i++) { ctx.save(); ctx.translate(-110 + i * 110, -40 - (i % 2) * 26); ctx.rotate(-.35 + i * .25); rrect(ctx, -110, -36, 220, 72, 34); fillStroke(ctx, '#e8a83a', 7); line(ctx, -60, -20, 40, 22, 5, '#b0702a'); ctx.restore(); }
  for (let i = 0; i < 3; i++) { const sy = -170 - ((t * 55 + i * 40) % 110); ctx.save(); ctx.globalAlpha = .45; circle(ctx, -60 + i * 60, sy, 18 + i * 3); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore(); }
  ctx.restore();
}
function sungaiProp(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-620, -120); for (let X = -620; X <= 620; X += 40) ctx.lineTo(X, -120 + Math.sin(X * .02 + t * 3) * 14); ctx.lineTo(620, 130); ctx.lineTo(-620, 130); ctx.closePath(); fillStroke(ctx, o.clean ? '#4ab8e8' : '#7a6a4a', 8);
  ctx.strokeStyle = 'rgba(255,255,255,.65)'; ctx.lineWidth = 6; for (let i = 0; i < 6; i++) { const wx = ((i * 220 + t * 90) % 1200) - 600; ctx.beginPath(); ctx.moveTo(wx, -40 + (i % 3) * 50); ctx.lineTo(wx + 90, -40 + (i % 3) * 50); ctx.stroke(); }
  if (o.clean) for (let i = 0; i < 9; i++) { const k = (t * .4 + i / 9) % 1, fx = -480 + i * 120, fy = -130 - k * 260; ctx.save(); ctx.globalAlpha = 1 - k; for (let a = 0; a < 5; a++) { circle(ctx, fx + Math.cos(a * 1.26) * 16, fy + Math.sin(a * 1.26) * 16, 11); ctx.fillStyle = '#fff'; ctx.fill(); } circle(ctx, fx, fy, 8); ctx.fillStyle = '#f2c230'; ctx.fill(); ctx.restore(); }
  ctx.restore();
}
function masjidProp(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -200, -190, 400, 190, 8); fillStroke(ctx, '#f2ead8', 8);
  ctx.beginPath(); ctx.moveTo(-130, -190); ctx.bezierCurveTo(-130, -360, 130, -360, 130, -190); ctx.closePath(); fillStroke(ctx, '#2f8f6a', 8);
  line(ctx, 0, -318, 0, -386, 8, INK); circle(ctx, 0, -396, 12); fillStroke(ctx, '#f2c230', 4);
  rrect(ctx, 225, -330, 50, 330, 8); fillStroke(ctx, '#f2ead8', 7); ctx.beginPath(); ctx.moveTo(215, -330); ctx.lineTo(250, -400); ctx.lineTo(285, -330); ctx.closePath(); fillStroke(ctx, '#2f8f6a', 6);
  rrect(ctx, -46, -120, 92, 120, [46, 46, 0, 0]); fillStroke(ctx, '#5a3a22', 6);
  ctx.restore();
}
function prasastiProp(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 6, 210, 22); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-170, 0); ctx.quadraticCurveTo(-200, -260, -40, -330); ctx.quadraticCurveTo(140, -360, 180, -200); ctx.quadraticCurveTo(200, -70, 160, 0); ctx.closePath(); fillStroke(ctx, '#8a8f99', 9);
  for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) { const px = -110 + c * 36 + (r % 2) * 10, py = -240 + r * 44; line(ctx, px, py, px + 18, py + (c % 3 - 1) * 10, 6, '#4a4f59'); }
  ctx.restore();
}
function dulangProp(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x + Math.sin(t * 4) * 14, y); ctx.rotate(Math.sin(t * 4) * .06); ctx.scale(s, s);
  ellipse(ctx, 0, -40, 230, 70); fillStroke(ctx, '#8a5a2e', 9); ellipse(ctx, 0, -50, 190, 48); fillStroke(ctx, '#5aa8d8', 6);
  for (let i = 0; i < 9; i++) { const gx = -120 + (i % 5) * 60, gy = -52 + Math.floor(i / 5) * 22; circle(ctx, gx, gy, 11 + (i % 3) * 3); fillStroke(ctx, '#f2c230', 4); }
  ctx.restore();
}
function daunProp(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -26, -260, 52, 260, 14); fillStroke(ctx, '#6a4a2a', 8);
  for (let i = 0; i < 7; i++) { ctx.save(); ctx.translate(0, -255); ctx.rotate(-1.9 + i * .63 + Math.sin(t * 1.5 + i) * .04); ellipse(ctx, 0, -130, 38, 140); fillStroke(ctx, i % 2 ? '#3f8a3a' : '#5aa84a', 6); ctx.restore(); }
  ctx.restore();
}
function pempekProp(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 0, 290, 60); fillStroke(ctx, '#ffffff', 8);
  for (let i = 0; i < 2; i++) { rrect(ctx, -230 + i * 30, -78 - i * 46, 220, 58, 29); fillStroke(ctx, '#f0d08a', 7); }
  ellipse(ctx, 20, -48, 66, 50); fillStroke(ctx, '#e8c070', 7); circle(ctx, 20, -52, 18); ctx.fillStyle = '#f2b52a'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(110, -86); ctx.lineTo(250, -86); ctx.quadraticCurveTo(240, -6, 180, -6); ctx.quadraticCurveTo(120, -6, 110, -86); ctx.closePath(); fillStroke(ctx, '#d8e4f0', 7);
  ellipse(ctx, 180, -86, 70, 18); fillStroke(ctx, '#3a1a10', 6);
  ctx.restore();
}
const KOTA_ITEMS = {
  pempek: (c, i, t, x, y, k) => pempekProp(c, x, y, (i.s || 1) * k, t),
  masjid: (c, i, t, x, y, k) => masjidProp(c, x, y, (i.s || 1) * k, t),
  prasasti: (c, i, t, x, y, k) => prasastiProp(c, x, y, (i.s || 1) * k, t),
  dulang: (c, i, t, x, y, k) => dulangProp(c, x, y, (i.s || 1) * k, t),
  aren: (c, i, t, x, y, k) => daunProp(c, x, y, (i.s || 1) * k, t),
  plang: (c, i, t, x, y, k) => plang(c, x, y, (i.s || 1) * k, t, { label: i.label, col: i.col }),
  benteng: (c, i, t, x, y, k) => benteng(c, x, y, (i.s || 1) * k, t),
  hiu: (c, i, t, x, y, k) => hiuProp(c, x, y, (i.s || 1) * k, t, { f: i.f }),
  buaya: (c, i, t, x, y, k) => buayaProp(c, x, y, (i.s || 1) * k, t, { f: i.f }),
  gunung: (c, i, t, x, y, k) => gunungProp(c, x, y, (i.s || 1) * k, t, { lava: i.lava }),
  danau: (c, i, t, x, y, k) => danauProp(c, x, y, (i.s || 1) * k, t, { lvl: Array.isArray(i.lvl) ? lerp(i.lvl[0], i.lvl[1], ease(clamp((t - i.lvl[2]) / (i.lvl[3] - i.lvl[2])))) : i.lvl }),
  perahu2: (c, i, t, x, y, k) => perahuBandung(c, x, y, (i.s || 1) * k, t),
  asem: (c, i, t, x, y, k) => pohonAsem(c, x, y, (i.s || 1) * k, t),
  rumah: (c, i, t, x, y, k) => rumahProp(c, x, y, (i.s || 1) * k, t),
  lunpia: (c, i, t, x, y, k) => lunpiaProp(c, x, y, (i.s || 1) * k, t),
  sungai: (c, i, t, x, y, k) => sungaiProp(c, x, y, (i.s || 1) * k, t, { clean: i.clean }),
};
