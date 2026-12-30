// ---------- karakter Raka (petani milenial) & Pak Hendra, serta props kebun pepaya ----------
function ladangBG(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, .08);
  const sore = o.mode === 'sore';
  const sg = ctx.createLinearGradient(0, -300, 0, 950); sg.addColorStop(0, sore ? '#f0a860' : '#8fd0f4'); sg.addColorStop(1, sore ? '#ffe6b8' : '#eef9ff');
  ctx.fillStyle = sg; ctx.fillRect(-300, -400, 1680, 1400);
  circle(ctx, 890, 250, 80); ctx.fillStyle = sore ? '#ffd060' : '#fff0a0'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-300, 960); ctx.quadraticCurveTo(150, 700, 520, 920); ctx.quadraticCurveTo(880, 740, 1400, 930); ctx.lineTo(1400, 1100); ctx.lineTo(-300, 1100); ctx.closePath(); fillStroke(ctx, '#86bf5c', 7);
  ctx.fillStyle = '#c49a62'; ctx.fillRect(-300, 1020, 1680, 1100); line(ctx, -300, 1020, 1400, 1020, 8, INK);
  ctx.strokeStyle = 'rgba(100,60,25,.4)'; ctx.lineWidth = 16; for (let i = -3; i < 10; i++) { ctx.beginPath(); ctx.moveTo(540 + (i - 3) * 70, 1020); ctx.lineTo(540 + (i - 3) * 260, 2050); ctx.stroke(); }
}
function petaniFig(ctx, x, y, s, t, o = {}) {
  const who = o.who || 'raka', pose = o.pose || 'idle', face = o.face || 'smile', f = o.f || 1, R = who === 'raka';
  const w = Math.sin(t * 9);
  let dy = Math.sin(t * 3 + (R ? 0 : 2)) * 3, rot = 0, aR = [112, -215], aL = [-112, -215], lL = -52, lR = 52;
  if (pose === 'phone') { aR = [150, -375]; }
  if (pose === 'hip') { aL = [-72, -205]; aR = [150, -300]; }
  if (pose === 'wave') { aR = [155, -440 + w * 28]; }
  if (pose === 'walk') { lL = -52 - w * 34; lR = 52 + w * 34; dy = -Math.abs(w) * 14; aR = [110, -230 + w * 30]; aL = [-110, -230 - w * 30]; }
  if (pose === 'work') { aR = [150, -200 + w * 35]; aL = [-70, -205]; rot = .1; }
  if (pose === 'laugh') { dy = Math.abs(Math.sin(t * 11)) * -22; rot = -.08 + Math.sin(t * 11) * .03; aR = [175, -350]; aL = [-52, -215]; }
  if (pose === 'shock') { aR = [150, -440]; aL = [-150, -440]; dy = Math.sin(t * 24) * 3; }
  if (pose === 'eat') { aR = [52, -385 + Math.abs(w) * 14]; }
  if (pose === 'hatoff') { aR = [125, -210]; }
  if (pose === 'shake') { aR = [150, -280 + w * 16]; }
  ctx.save(); ctx.translate(x, y); ctx.scale(s * f, s);
  ellipse(ctx, 0, 6, 120, 17); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  ctx.translate(0, dy - 200); ctx.rotate(rot); ctx.translate(0, 200);
  const limb = (x0, y0, x1, y1, lw = 22) => { ctx.lineCap = 'round'; line(ctx, x0, y0, x1, y1, lw, INK); };
  if (R) { limb(-28, -180, lL, -60); limb(28, -180, lR, -60); }
  else for (const [hx, fx] of [[-30, lL], [30, lR]]) { limb(hx, -185, fx, -55, 52); limb(hx, -185, fx, -55, 0.1); ctx.lineCap = 'round'; line(ctx, hx, -185, fx, -55, 38, '#e9dfc4'); }
  for (const fx of [lL, lR]) { const d = fx < 0 ? -1 : 1; ctx.beginPath(); ctx.moveTo(fx - 24, -72); ctx.lineTo(fx + 24, -72); ctx.lineTo(fx + 25, -26); ctx.quadraticCurveTo(fx + 25 + d * 40, -26, fx + d * 46, -2); ctx.lineTo(fx - d * 26, 2); ctx.closePath(); fillStroke(ctx, R ? '#fbfaf6' : '#e3d3ae', 7); }
  limb(-60, -318, aL[0], aL[1]); limb(60, -318, aR[0], aR[1]);
  const shirt = R ? '#d0463c' : '#efe6cb';
  const body = () => { ctx.beginPath(); ctx.moveTo(-68, -345); ctx.quadraticCurveTo(0, -362, 68, -345); ctx.lineTo(72, -165); ctx.quadraticCurveTo(0, -150, -72, -165); ctx.closePath(); };
  body(); fillStroke(ctx, shirt, 8);
  for (const d of [-1, 1]) { ctx.save(); ctx.translate(d * 66, -325); ctx.rotate(Math.atan2(aR[1] * (d > 0) + aL[1] * (d < 0) + 318, (d > 0 ? aR[0] : aL[0]) - d * 60) - Math.PI / 2); rrect(ctx, -22, -12, 44, 64, 14); fillStroke(ctx, shirt, 7); ctx.restore(); }
  if (R) {
    ctx.save(); body(); ctx.clip(); ctx.strokeStyle = 'rgba(70,10,10,.45)'; ctx.lineWidth = 6; for (let gx = -70; gx <= 70; gx += 28) { ctx.beginPath(); ctx.moveTo(gx, -365); ctx.lineTo(gx, -150); ctx.stroke(); } for (let gy = -340; gy <= -160; gy += 32) { ctx.beginPath(); ctx.moveTo(-75, gy); ctx.lineTo(75, gy); ctx.stroke(); } ctx.restore();
    for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(d * 70, -346); ctx.lineTo(d * 26, -352); ctx.lineTo(d * 16, -190); ctx.lineTo(d * 72, -184); ctx.closePath(); fillStroke(ctx, '#7f9a54', 7); for (const py of [-296, -232]) { rrect(ctx, d * 44 - 20, py, 40, 36, 6); fillStroke(ctx, '#8ca860', 5); line(ctx, d * 44 - 20, py + 10, d * 44 + 20, py + 10, 4, INK); } }
  } else {
    line(ctx, 0, -340, 0, -172, 4, INK); for (const by of [-310, -275, -240, -205]) { circle(ctx, 9, by, 5); ctx.fillStyle = INK; ctx.fill(); }
    rrect(ctx, 20, -305, 40, 40, 6); fillStroke(ctx, '#efe6cb', 4); rrect(ctx, -73, -184, 146, 24, 6); fillStroke(ctx, '#4a3a2a', 6); rrect(ctx, -16, -187, 32, 30, 5); fillStroke(ctx, '#c8ccd2', 5);
  }
  for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, -340); ctx.lineTo(d * 40, -362); ctx.lineTo(d * 30, -318); ctx.closePath(); fillStroke(ctx, shirt, 6); }
  const hy = -450;
  for (const d of [-1, 1]) { circle(ctx, d * 88, hy + 8, 18); fillStroke(ctx, '#fdfcf8', 7); }
  circle(ctx, 0, hy, 90); fillStroke(ctx, '#fdfcf8', 9);
  const laugh = face === 'laugh', shock = face === 'shock';
  for (const ex of [-32, 32]) {
    if (laugh) { ctx.beginPath(); ctx.arc(ex, hy + 2, 15, Math.PI, TAU); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); }
    else if (shock) { circle(ctx, ex, hy - 4, 17); fillStroke(ctx, '#fff', 6); circle(ctx, ex, hy - 4, 6); ctx.fillStyle = INK; ctx.fill(); }
    else { ellipse(ctx, ex, hy - 4, 9, 14); ctx.fillStyle = INK; ctx.fill(); }
    ctx.beginPath(); ctx.arc(ex, hy - 24, 20, Math.PI * 1.25, Math.PI * 1.75); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
  }
  ctx.beginPath();
  if (laugh || face === 'smile') { const open = laugh ? 40 + Math.abs(w) * 8 : 28; ctx.moveTo(-38, hy + 28); ctx.quadraticCurveTo(0, hy + 36, 38, hy + 28); ctx.quadraticCurveTo(0, hy + 28 + open * 1.8, -38, hy + 28); fillStroke(ctx, '#3a1a1a', 7); }
  else if (shock) { ellipse(ctx, 0, hy + 46, 18, 22); fillStroke(ctx, '#3a1a1a', 7); }
  else { ctx.arc(0, hy + 22, 28, .3, Math.PI - .3); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); }
  if (R) {
    ctx.beginPath(); ctx.moveTo(-88, hy - 20); ctx.lineTo(-70, hy - 60); ctx.lineTo(-20, hy - 66); ctx.lineTo(10, hy - 96); ctx.lineTo(22, hy - 68); ctx.lineTo(78, hy - 92); ctx.lineTo(68, hy - 58); ctx.lineTo(108, hy - 46); ctx.lineTo(76, hy - 36); ctx.quadraticCurveTo(0, hy - 58, -88, hy - 20); fillStroke(ctx, '#2a2a30', 6);
    ctx.beginPath(); ctx.arc(-4, hy - 58, 80, Math.PI * 1.02, Math.PI * 1.98); ctx.closePath(); fillStroke(ctx, '#f4f2ec', 8);
    ctx.beginPath(); ctx.moveTo(-78, hy - 60); ctx.quadraticCurveTo(-140, hy - 52, -138, hy - 24); ctx.quadraticCurveTo(-106, hy - 40, -66, hy - 46); ctx.closePath(); fillStroke(ctx, '#e6e3da', 7);
    rrect(ctx, -30, hy - 78, 66, 14, 6); fillStroke(ctx, '#fff', 4);
  } else {
    for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(d * 88, hy - 20); ctx.quadraticCurveTo(d * 66, hy - 12, d * 70, hy + 12); ctx.lineWidth = 18; ctx.strokeStyle = '#9a9a9a'; ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(0, hy + 16); ctx.quadraticCurveTo(30, hy + 4, 54, hy + 28); ctx.quadraticCurveTo(28, hy + 34, 0, hy + 24); ctx.quadraticCurveTo(-28, hy + 34, -54, hy + 28); ctx.quadraticCurveTo(-30, hy + 4, 0, hy + 16); fillStroke(ctx, '#d8d8d8', 5);
    const hat = (hx, yy) => { ellipse(ctx, hx, yy, 146, 26); fillStroke(ctx, '#c29a64', 8); ctx.beginPath(); ctx.moveTo(hx - 84, yy - 6); ctx.quadraticCurveTo(hx - 80, yy - 108, hx - 30, yy - 98); ctx.quadraticCurveTo(hx, yy - 84, hx + 30, yy - 98); ctx.quadraticCurveTo(hx + 80, yy - 108, hx + 84, yy - 6); ctx.closePath(); fillStroke(ctx, '#c29a64', 8); ctx.fillStyle = '#7a5630'; ctx.fillRect(hx - 80, yy - 36, 160, 22); };
    if (pose === 'hatoff') hat(aR[0] + 30, aR[1] + 16); else hat(0, hy - 56);
  }
  circle(ctx, aL[0], aL[1], 19); fillStroke(ctx, '#fdfcf8', 7);
  if (!R) { circle(ctx, lerp(-60, aL[0], .82), lerp(-318, aL[1], .82), 17); fillStroke(ctx, '#f4f2ec', 6); }
  if (R && (pose === 'phone' || pose === 'hip')) { ctx.save(); ctx.translate(aR[0] + 10, aR[1] - 40); ctx.rotate(.18); rrect(ctx, -34, -62, 68, 124, 12); fillStroke(ctx, '#8a8f98', 7); rrect(ctx, -26, -48, 52, 92, 6); fillStroke(ctx, '#fdfdfa', 3); ellipse(ctx, -9, -18, 15, 8, .6); ctx.fillStyle = '#5a9a3a'; ctx.fill(); ellipse(ctx, 10, -22, 15, 8, -.6); ctx.fill(); line(ctx, 0, -18, 0, 8, 4, '#5a9a3a'); line(ctx, -16, 24, 16, 24, 4, '#777'); ctx.restore(); }
  circle(ctx, aR[0], aR[1], 19); fillStroke(ctx, '#fdfcf8', 7);
  ctx.restore();
}
function pepayaFruit(ctx, x, y, s, ripe) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, -52); ctx.bezierCurveTo(30, -46, 46, 0, 36, 28); ctx.bezierCurveTo(24, 58, -24, 58, -36, 28); ctx.bezierCurveTo(-46, 0, -30, -46, 0, -52); fillStroke(ctx, ripe ? '#f59a22' : '#6aa63a', 6); ellipse(ctx, -14, -8, 7, 20, .25); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fill(); ctx.restore(); }
function pepayaTree(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -24, -430, 48, 430, 16); fillStroke(ctx, '#b79a6a', 8); for (let i = 0; i < 6; i++) line(ctx, -18, -60 - i * 62, 14, -70 - i * 62, 5, '#7a6038');
  for (let i = 0; i < 7; i++) { const a = -Math.PI + i * Math.PI / 6, sw = Math.sin(t * 1.6 + i) * .05; ctx.save(); ctx.translate(0, -430); ctx.rotate(a + Math.PI / 2 + sw); line(ctx, 0, 0, 0, -130, 9, '#4a7a2a'); for (const [dx, dy, r] of [[0, -165, 46], [-36, -140, 32], [36, -140, 32]]) { ellipse(ctx, dx, dy, r * .7, r); fillStroke(ctx, '#4f9a38', 6); } ctx.restore(); }
  const n = o.n == null ? 6 : o.n; for (let i = 0; i < n; i++) pepayaFruit(ctx, (i % 2 ? 40 : -40) + (i % 3 - 1) * 8, -390 + Math.floor(i / 2) * 62, o.big ? .95 : .66, o.ripe);
  ctx.restore();
}
function sensorIoT(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -10, -110, 20, 130, 6); fillStroke(ctx, '#c8ccd2', 6); rrect(ctx, -52, -230, 104, 130, 18); fillStroke(ctx, '#f4f4f0', 8); rrect(ctx, -30, -206, 60, 36, 6); fillStroke(ctx, '#8fd08a', 5);
  for (let i = 0; i < 3; i++) { ctx.save(); ctx.globalAlpha = .35 + .65 * Math.max(0, Math.sin(t * 5 - i)); ctx.beginPath(); ctx.arc(0, -240, 32 + i * 30, Math.PI * 1.22, Math.PI * 1.78); ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
function droneProp(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x + Math.sin(t * 1.4) * 40, y + Math.sin(t * 3) * 16); ctx.scale(s, s);
  for (const d of [-1, 1]) { line(ctx, 0, 0, d * 120, -26, 16, INK); line(ctx, d * 120, -26, d * 120, -54, 10, INK); ellipse(ctx, d * 120, -58, 70 * Math.abs(Math.cos(t * 30 + d)) + 12, 9); fillStroke(ctx, '#d8dce4', 5); }
  ellipse(ctx, 0, 0, 68, 38); fillStroke(ctx, '#f4f4f2', 8); rrect(ctx, -22, 34, 44, 34, 8); fillStroke(ctx, '#8a8f98', 6); circle(ctx, 0, 51, 10); ctx.fillStyle = INK; ctx.fill();
  ctx.restore();
}
function bedeng(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-360, 0); ctx.lineTo(-290, -100); ctx.lineTo(290, -100); ctx.lineTo(360, 0); ctx.closePath(); fillStroke(ctx, '#8a5a30', 8);
  rrect(ctx, -480, -6, 960, 54, 20); fillStroke(ctx, '#4ab0e0', 7); for (let i = 0; i < 6; i++) { const wx = -430 + ((i * 170 + t * 90) % 860); line(ctx, wx, 20, wx + 50, 20, 6, '#fff'); }
  if (o.drip) { line(ctx, -330, -190, 330, -190, 18, INK); for (let i = 0; i < 6; i++) { const k = (t * 1.3 + i * .37) % 1, dx = -250 + i * 100; ellipse(ctx, dx, -176 + k * 70, 8, 13); fillStroke(ctx, '#5ac0f0', 4); } }
  ctx.restore();
}
function phoneData(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -190, -330, 380, 660, 46); fillStroke(ctx, '#2a2d36', 9); rrect(ctx, -166, -290, 332, 580, 18); fillStroke(ctx, '#fbfbf6', 4);
  text(ctx, 'KEBUN RAKA', 0, -232, 36, '#2f7a3a', 'transparent', 0, 'Poppins', 800);
  const card = (yy, a, b, c) => { rrect(ctx, -140, yy, 280, 130, 18); fillStroke(ctx, c, 6); text(ctx, a, 0, yy + 36, 28, INK, 'transparent', 0, 'Poppins', 700); text(ctx, b, 0, yy + 92, 54, INK, 'transparent', 0, 'Poppins', 800); };
  card(-180, 'pH TANAH', '6,5', '#d4f0b8'); card(-20, 'KELEMBAPAN', 'PAS', '#c4e6fa'); card(140, 'STATUS', 'AMAN', '#ffe6a0');
  ctx.restore();
}
function sackKompos(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-90, 0); ctx.lineTo(-76, -180); ctx.lineTo(76, -180); ctx.lineTo(90, 0); ctx.closePath(); fillStroke(ctx, '#d8c49a', 8); text(ctx, 'KOMPOS', 0, -80, 34, '#5a3a1a', 'transparent', 0, 'Poppins', 800); ellipse(ctx, 0, -182, 74, 22); fillStroke(ctx, '#5a3a22', 6); ctx.restore(); }
function timbang(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -210, -130, 420, 130, 22); fillStroke(ctx, '#e8e8ee', 9); rrect(ctx, -110, -100, 220, 70, 12); fillStroke(ctx, '#1c2a1c', 6); text(ctx, '1,95 kg', 0, -62, 48, '#8cf07a', 'transparent', 0, 'Poppins', 800);
  rrect(ctx, -240, -170, 480, 34, 12); fillStroke(ctx, '#b8bcc6', 8); ctx.save(); ctx.translate(0, -250); ctx.rotate(Math.PI / 2); pepayaFruit(ctx, 0, 0, 2.6, true); ctx.restore();
  ctx.restore();
}
function irisan(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y + Math.sin(t * 3) * 8); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-190, -40); ctx.quadraticCurveTo(0, 130, 190, -40); ctx.quadraticCurveTo(0, 30, -190, -40); fillStroke(ctx, '#f58a1e', 9); for (let i = 0; i < 9; i++) { circle(ctx, -100 + i * 25, 2 + Math.sin(i / 8 * Math.PI) * 14, 9); ctx.fillStyle = '#2a1a10'; ctx.fill(); } ctx.restore(); }
function petiPepaya(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let i = 0; i < 5; i++) pepayaFruit(ctx, -100 + i * 50, -150 - (i % 2) * 24, 1.1, true); rrect(ctx, -150, -140, 300, 140, 10); fillStroke(ctx, '#c8964e', 8); line(ctx, -150, -92, 150, -92, 7, INK); line(ctx, -150, -46, 150, -46, 7, INK); ctx.restore(); }
function pesanan(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 2) * .03); rrect(ctx, -170, -440, 340, 440, 24); fillStroke(ctx, '#7a7f88', 9); rrect(ctx, -144, -404, 288, 378, 12); fillStroke(ctx, '#fdfdf8', 5); rrect(ctx, -60, -462, 120, 46, 12); fillStroke(ctx, '#c8ccd2', 6); text(ctx, 'PESANAN', 0, -340, 46, INK, 'transparent', 0, 'Poppins', 800); text(ctx, 'PANEN', 0, -282, 46, INK, 'transparent', 0, 'Poppins', 800); for (let i = 0; i < 3; i++) { line(ctx, -100, -200 + i * 60, 40, -200 + i * 60, 10, '#aaa'); line(ctx, 70, -204 + i * 60, 86, -188 + i * 60, 12, '#3a9a3a'); line(ctx, 86, -188 + i * 60, 116, -222 + i * 60, 12, '#3a9a3a'); } ctx.restore(); }
const PETANI_ITEMS = {
  petani: (c, i, t, x, y, k) => petaniFig(c, x, y, (i.s || 1) * k, t, i),
  pohon: (c, i, t, x, y, k) => pepayaTree(c, x, y, (i.s || 1) * k, t, i),
  sensor: (c, i, t, x, y, k) => sensorIoT(c, x, y, (i.s || 1) * k, t),
  drone: (c, i, t, x, y, k) => droneProp(c, x, y, (i.s || 1) * k, t),
  bedeng: (c, i, t, x, y, k) => bedeng(c, x, y, (i.s || 1) * k, t, i),
  hpdata: (c, i, t, x, y, k) => phoneData(c, x, y, (i.s || 1) * k, t),
  kompos: (c, i, t, x, y, k) => sackKompos(c, x, y, (i.s || 1) * k, t),
  timbang: (c, i, t, x, y, k) => timbang(c, x, y, (i.s || 1) * k, t),
  iris: (c, i, t, x, y, k) => irisan(c, x, y, (i.s || 1) * k, t),
  peti: (c, i, t, x, y, k) => petiPepaya(c, x, y, (i.s || 1) * k, t),
  pesanan: (c, i, t, x, y, k) => pesanan(c, x, y, (i.s || 1) * k, t),
};
