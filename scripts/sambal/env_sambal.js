// ---------- props for the sambal terasi recipe video ----------
function chiliOne(ctx, x, y, rot, len, col) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(len * .35, -len * .18, len * .8, -len * .1, len, len * .12); ctx.bezierCurveTo(len * .75, len * .0, len * .35, len * .16, 0, 24); ctx.closePath(); fillStroke(ctx, col, 5);
  ctx.beginPath(); ctx.moveTo(0, 12); ctx.lineTo(-22, 4); ctx.lineWidth = 7; ctx.strokeStyle = '#2f8a3a'; ctx.stroke();
  ctx.restore();
}
function chiliPile(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 6, 190, 22); ctx.fillStyle = 'rgba(0,0,0,.16)'; ctx.fill();
  const big = [[-120, -20, -.2], [-60, -50, .05], [10, -30, -.1], [70, -60, .12], [120, -20, .3], [-20, -80, -.25]];
  for (const [cx, cy, r] of big) chiliOne(ctx, cx, cy, r, 150, '#e0281e');
  const small = [[-90, -90, -.5], [40, -110, .4], [-150, -60, -.7], [150, -70, .7]];
  if (o.rawit !== false) for (const [cx, cy, r] of small) chiliOne(ctx, cx, cy, r, 80, '#ff6a1f');
  ctx.restore();
}
function onionPile(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 6, 190, 22); ctx.fillStyle = 'rgba(0,0,0,.16)'; ctx.fill();
  for (const [cx, cy] of [[-110, -50], [-30, -60], [60, -52]]) {
    ctx.beginPath(); ctx.moveTo(cx, cy - 78); ctx.bezierCurveTo(cx + 66, cy - 20, cx + 56, cy + 40, cx, cy + 44); ctx.bezierCurveTo(cx - 56, cy + 40, cx - 66, cy - 20, cx, cy - 78); fillStroke(ctx, '#b0407a', 6);
    ctx.beginPath(); ctx.moveTo(cx, cy - 74); ctx.lineTo(cx - 8, cy + 40); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.stroke();
  }
  for (const [cx, cy] of [[130, -30], [175, -44]]) {
    ctx.beginPath(); ctx.moveTo(cx, cy - 66); ctx.bezierCurveTo(cx + 44, cy - 14, cx + 40, cy + 30, cx, cy + 34); ctx.bezierCurveTo(cx - 40, cy + 30, cx - 44, cy - 14, cx, cy - 66); fillStroke(ctx, '#f6efe0', 6);
  }
  ctx.restore();
}
function tomato(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 6, 110, 16); ctx.fillStyle = 'rgba(0,0,0,.16)'; ctx.fill();
  ellipse(ctx, 0, -70, 92, 76); fillStroke(ctx, '#e8392b', 7);
  ellipse(ctx, -34, -96, 18, 10, -.5); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fill();
  ctx.fillStyle = '#2f9a3a'; ctx.strokeStyle = INK; ctx.lineWidth = 5;
  for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(0, -140); ctx.rotate(-1.2 + i * .6); ctx.beginPath(); ctx.ellipse(0, -16, 9, 30, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
function terasiFire(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 6, 210, 24); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  for (let i = 0; i < 4; i++) { ctx.save(); ctx.translate(-90 + i * 60, -20); ctx.rotate(-.5 + i * .33); rrect(ctx, -60, -18, 120, 36, 12); fillStroke(ctx, '#7a4a28', 6); ctx.restore(); }
  for (let i = 0; i < 5; i++) {
    const fx = -110 + i * 55, h = 120 + Math.sin(t * 9 + i * 1.7) * 32;
    ctx.beginPath(); ctx.moveTo(fx - 32, -20); ctx.quadraticCurveTo(fx - 28, -h * .55, fx, -h); ctx.quadraticCurveTo(fx + 30, -h * .5, fx + 32, -20); ctx.closePath(); fillStroke(ctx, i % 2 ? '#ff9a1f' : '#ff5a1f', 5);
  }
  rrect(ctx, -70, -190, 140, 54, 12); fillStroke(ctx, o.done ? '#4a2a18' : '#8a5a3a', 7);
  for (let i = 0; i < 3; i++) { const sy = -230 - i * 52 - ((t * 60 + i * 40) % 90); ctx.save(); ctx.globalAlpha = .45; ctx.beginPath(); ctx.arc(Math.sin(t * 3 + i) * 22, sy, 18 + i * 5, 0, TAU); ctx.fillStyle = '#e9e9e9'; ctx.fill(); ctx.restore(); }
  ctx.restore();
}
function wajan(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 8, 250, 22); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  rrect(ctx, 220, -100, 150, 26, 12); fillStroke(ctx, '#3a2a20', 7);
  ctx.beginPath(); ctx.moveTo(-230, -110); ctx.quadraticCurveTo(-210, 0, 0, 0); ctx.quadraticCurveTo(210, 0, 230, -110); ctx.closePath(); fillStroke(ctx, '#3a3f4a', 8);
  ellipse(ctx, 0, -110, 230, 38); fillStroke(ctx, '#272b33', 7);
  const wilt = o.wilt || 0;
  const bits = [[-150, '#e0281e'], [-85, '#ff6a1f'], [-20, '#b0407a'], [45, '#e8392b'], [110, '#f6efe0'], [160, '#7a4a28']];
  for (let i = 0; i < bits.length; i++) { const bx = bits[i][0], by = -112 + Math.sin(t * 6 + i) * 3; ellipse(ctx, bx, by, 34 - wilt * 8, 18 - wilt * 5, i * .5); fillStroke(ctx, bits[i][1], 4); }
  for (let i = 0; i < 4; i++) { const sy = -170 - ((t * 70 + i * 50) % 160); ctx.save(); ctx.globalAlpha = .4; ctx.beginPath(); ctx.arc(-110 + i * 75 + Math.sin(t * 3 + i) * 12, sy, 18 + i * 3, 0, TAU); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore(); }
  ctx.restore();
}
function cobek(ctx, x, y, s, t, o = {}) {
  const fill = o.fill == null ? 1 : o.fill, hit = o.pound ? Math.abs(Math.sin(t * 6)) : 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 10, 240, 24); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-210, -110); ctx.lineTo(210, -110); ctx.quadraticCurveTo(190, 0, 0, 6); ctx.quadraticCurveTo(-190, 0, -210, -110); ctx.closePath(); fillStroke(ctx, '#7a7f89', 8);
  ellipse(ctx, 0, -110, 210, 46); fillStroke(ctx, '#5a5f69', 7);
  if (fill > 0) { ellipse(ctx, 0, -108, 170 * Math.min(1, fill), 32 * Math.min(1, fill)); fillStroke(ctx, o.fine ? '#c8281a' : '#d9382a', 4); for (let i = 0; i < 12; i++) { const a = i * 2.4 + 1; ellipse(ctx, Math.cos(a) * 110 * fill, -108 + Math.sin(a) * 18 * fill, 11, 6, a); ctx.fillStyle = i % 3 ? '#ff7a2f' : '#f6efe0'; ctx.fill(); } }
  if (o.ulek !== false) { ctx.save(); ctx.translate(40, -190 + hit * 60); ctx.rotate(.28); rrect(ctx, -16, -150, 32, 170, 14); fillStroke(ctx, '#8f949e', 7); ellipse(ctx, 0, 22, 28, 20); fillStroke(ctx, '#8f949e', 7); ctx.restore(); }
  ctx.restore();
}
function lime(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 6, 100, 14); ctx.fillStyle = 'rgba(0,0,0,.16)'; ctx.fill();
  ellipse(ctx, 0, -62, 80, 62); fillStroke(ctx, '#7acb3a', 7);
  ellipse(ctx, 0, -62, 56, 42); fillStroke(ctx, '#c9ef7a', 4);
  for (let i = 0; i < 6; i++) { ctx.save(); ctx.translate(0, -62); ctx.rotate(i * 1.047); line(ctx, 0, 0, 0, -40, 3, '#9ad04a'); ctx.restore(); }
  const k = Math.max(0, ((t * 1.6) % 1));
  for (let i = 0; i < 3; i++) { const dy = -20 + ((k + i * .33) % 1) * 150; ctx.save(); ctx.globalAlpha = 1 - ((k + i * .33) % 1) * .8; ctx.beginPath(); ctx.ellipse(-20 + i * 22, dy, 7, 11, 0, 0, TAU); ctx.fillStyle = '#d6f27a'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
function nasiPlate(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 10, 330, 34); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  ellipse(ctx, 0, -40, 320, 62); fillStroke(ctx, '#ffffff', 8);
  ellipse(ctx, 0, -44, 250, 40); fillStroke(ctx, '#f3f0ea', 4);
  ctx.beginPath(); ctx.moveTo(-150, -50); ctx.bezierCurveTo(-130, -190, 130, -190, 150, -50); ctx.quadraticCurveTo(0, -20, -150, -50); fillStroke(ctx, '#fffdf5', 7);
  for (let i = 0; i < 9; i++) { ellipse(ctx, -90 + (i % 5) * 45, -90 + Math.floor(i / 5) * 30, 10, 5, .5); ctx.fillStyle = '#e8e2cf'; ctx.fill(); }
  ctx.save(); ctx.translate(210, -62); ellipse(ctx, 0, 0, 100, 38); fillStroke(ctx, '#d9382a', 5); for (let i = 0; i < 7; i++) { ellipse(ctx, -60 + i * 20, Math.sin(i * 2) * 8, 8, 4, i); ctx.fillStyle = i % 2 ? '#ff7a2f' : '#f6efe0'; ctx.fill(); } ctx.restore();
  for (let i = 0; i < 3; i++) { ellipse(ctx, -240 + i * 34, -68 - i * 6, 26, 18, .4); fillStroke(ctx, '#bfe27a', 4); ellipse(ctx, -240 + i * 34, -68 - i * 6, 14, 9, .4); ctx.fillStyle = '#e9f7c0'; ctx.fill(); }
  for (let i = 0; i < 3; i++) { const sy = -180 - ((t * 60 + i * 40) % 110); ctx.save(); ctx.globalAlpha = .45; ctx.beginPath(); ctx.arc(-40 + i * 40 + Math.sin(t * 3 + i) * 10, sy, 16 + i * 4, 0, TAU); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore(); }
  ctx.restore();
}
const SAMBAL_ITEMS = {
  chilies: (c, i, t, x, y, k) => chiliPile(c, x, y, (i.s || 1) * k, t, { rawit: i.rawit }),
  onions: (c, i, t, x, y, k) => onionPile(c, x, y, (i.s || 1) * k, t),
  tomato: (c, i, t, x, y, k) => tomato(c, x, y, (i.s || 1) * k, t),
  terasifire: (c, i, t, x, y, k) => terasiFire(c, x, y, (i.s || 1) * k, t, { done: i.done }),
  wajan: (c, i, t, x, y, k) => wajan(c, x, y, (i.s || 1) * k, t, { wilt: i.wilt }),
  cobek: (c, i, t, x, y, k) => cobek(c, x, y, (i.s || 1) * k, t, { fill: i.fill, pound: i.pound, fine: i.fine, ulek: i.ulek }),
  lime: (c, i, t, x, y, k) => lime(c, x, y, (i.s || 1) * k, t),
  nasi: (c, i, t, x, y, k) => nasiPlate(c, x, y, (i.s || 1) * k, t),
};
