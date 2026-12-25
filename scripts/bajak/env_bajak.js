// ---------- props for the pirate story ----------
function deckBG(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, .08);
  const dawn = o.mode === 'dawn';
  const sg = ctx.createLinearGradient(0, -300, 0, 850); sg.addColorStop(0, dawn ? '#5a7ac8' : '#070b22'); sg.addColorStop(1, dawn ? '#ffd9a0' : '#26386a');
  ctx.fillStyle = sg; ctx.fillRect(-300, -400, 1680, 1600);
  if (!dawn) { ctx.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 30; i++) { circle(ctx, (i * 197) % 1080, 40 + (i * 131) % 700, 2 + (i % 3) * .8 + Math.sin(t * 2 + i) * .4); ctx.fill(); } }
  circle(ctx, 880, 260, 66); ctx.fillStyle = dawn ? '#fff0a0' : '#fff3c2'; ctx.fill();
  ctx.fillStyle = dawn ? '#2f8fc0' : '#123056'; ctx.fillRect(-300, 820, 1680, 270);
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 5; for (let i = 0; i < 24; i++) { const wx = ((i * 137 + t * 40) % 1400) - 150, wy = 850 + (i % 4) * 50; ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx + 60, wy); ctx.stroke(); }
  rrect(ctx, 80, 160, 36, 940, 10); fillStroke(ctx, '#6a4224', 8);
  ctx.beginPath(); ctx.moveTo(116, 300); ctx.quadraticCurveTo(430 + Math.sin(t) * 16, 500, 116, 760); ctx.closePath(); fillStroke(ctx, '#e8dcc0', 8);
  for (let x = -100; x < 1200; x += 150) { rrect(ctx, x, 950, 28, 140, 6); fillStroke(ctx, '#8a5a30', 6); }
  rrect(ctx, -200, 930, 1480, 36, 10); fillStroke(ctx, '#a86a35', 7);
  ctx.fillStyle = '#9a6a3a'; ctx.fillRect(-300, 1080, 1680, 1000);
  ctx.strokeStyle = 'rgba(60,35,15,.55)'; ctx.lineWidth = 6; for (let y = 1130; y < 2000; y += 90) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(1400, y); ctx.stroke(); }
}
function swordAt(ctx, hx, hy, ang, len, col) {
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(ang);
  ctx.beginPath(); ctx.moveTo(10, -10); ctx.lineTo(len, -6); ctx.lineTo(len + 24, 0); ctx.lineTo(len, 8); ctx.lineTo(10, 10); ctx.closePath(); fillStroke(ctx, col, 5);
  rrect(ctx, 2, -28, 14, 56, 6); fillStroke(ctx, '#f2c230', 5); rrect(ctx, -30, -9, 34, 18, 6); fillStroke(ctx, '#5a3a22', 5);
  ctx.restore();
}
function fighter(ctx, x, y, s, t, o = {}) {
  const who = o.who || 'pirate', pose = o.pose || 'idle', face = o.face || 'calm', f = o.f || 1;
  const C = { raka: ['#2a5ab8', '#24304a'], gondo: ['#a8261f', '#2a2020'], pirate: ['#e8e2d0', '#3a3a4a'], sailor: ['#f6f4ee', '#2f6a8a'] }[who];
  const w = Math.sin(t * 9 + (o.ph || 0));
  let dy = Math.sin(t * 3 + (o.ph || 0)) * 3, rot = 0, sq = 1, armR = [95, -175], armL = [-90, -160], legL = -45, legR = 45, ang = -1.0;
  if (pose === 'sit') { dy = 70; sq = .9; legL = -90; legR = 100; armR = [70, -150]; armL = [-70, -150]; }
  if (pose === 'slash') { const k = Math.sin(t * 7 + (o.ph || 0)); armR = [110, -210 + k * 90]; ang = -.3 + k * 1.3; legR = 80; legL = -60; rot = .08 * k; }
  if (pose === 'duck') { dy = 80 + Math.abs(w) * 8; sq = .76; armR = [120, -110]; ang = .15; legL = -100; legR = 100; }
  if (pose === 'spin') { rot = t * 11; dy = -90; armR = [140, -200]; armL = [-140, -200]; ang = 0; }
  if (pose === 'swing') { rot = .5 * Math.sin(t * 3); armR = [20, -420]; armL = [-90, -180]; legL = 30; legR = 110; ang = .9; }
  if (pose === 'run') { legL = -60 * w; legR = 60 * w; armR = [90, -150 + w * 40]; armL = [-90, -150 - w * 40]; rot = .12; dy = -Math.abs(w) * 20; ang = -.6; }
  if (pose === 'scared') { armR = [100, -340]; armL = [-100, -340]; dy = Math.sin(t * 22) * 4; }
  if (pose === 'hold') { armR = [40, -105]; armL = [-40, -105]; dy = Math.sin(t * 14) * 5; legL = -30; legR = 30; }
  if (pose === 'fall') { rot = -1.35; dy = -30; armR = [110, -260]; armL = [-110, -260]; }
  if (pose === 'point') { armR = [140, -250]; ang = -.15; }
  ctx.save(); ctx.translate(x, y); ctx.scale(s * f, s);
  ellipse(ctx, 0, 6, 110, 16); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fill();
  ctx.translate(0, dy - 180); ctx.rotate(rot); ctx.translate(0, 180); ctx.scale(1, sq);
  const limb = (x0, y0, x1, y1) => { ctx.lineCap = 'round'; line(ctx, x0, y0, x1, y1, 30, INK); line(ctx, x0, y0, x1, y1, 16, C[1]); };
  if (o.cloak) { ctx.beginPath(); ctx.moveTo(-50, -250); ctx.lineTo(-120, -20); ctx.lineTo(120, -20); ctx.lineTo(50, -250); ctx.closePath(); fillStroke(ctx, '#7a5230', 8); }
  limb(-22, -100, legL, 0); limb(22, -100, legR, 0);
  if (o.boxer) { rrect(ctx, -50, -115, 100, 66, 12); fillStroke(ctx, '#ffffff', 6); for (const hx of [-24, 20]) { circle(ctx, hx - 5, -86, 8); ctx.fillStyle = '#e0392f'; ctx.fill(); circle(ctx, hx + 7, -86, 8); ctx.fill(); ctx.beginPath(); ctx.moveTo(hx - 13, -83); ctx.lineTo(hx + 1, -66); ctx.lineTo(hx + 15, -83); ctx.fill(); } rrect(ctx, -62, -26, 124, 34, 10); fillStroke(ctx, C[1], 6); }
  limb(-34, -230, armL[0], armL[1]);
  rrect(ctx, -56, -260, 112, 168, 34); fillStroke(ctx, C[0], 8);
  if (who === 'pirate') { ctx.fillStyle = '#2a2a3a'; for (let i = 0; i < 3; i++) ctx.fillRect(-52, -226 + i * 44, 104, 16); }
  if (!o.boxer) { rrect(ctx, -58, -130, 116, 22, 8); fillStroke(ctx, '#3a2414', 5); }
  if (who === 'raka' && !o.cloak && !o.nosword) { line(ctx, -30, -120, -120, -40, 18, INK); line(ctx, -30, -120, -120, -40, 9, '#5a3a22'); }
  circle(ctx, 0, -340, 78); fillStroke(ctx, '#f8f6f0', 9);
  const eye = (ex) => { if (face === 'laugh') { ctx.beginPath(); ctx.arc(ex, -346, 13, Math.PI, TAU); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); } else if (face === 'sleep') line(ctx, ex - 12, -346, ex + 12, -346, 7, INK); else { circle(ctx, ex, -348, face === 'scared' ? 15 : 10); ctx.fillStyle = face === 'scared' ? '#fff' : INK; ctx.fill(); if (face === 'scared') { ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); circle(ctx, ex, -348, 5); ctx.fillStyle = INK; ctx.fill(); } } };
  eye(-26); eye(30);
  if (face === 'angry') { line(ctx, -44, -376, -12, -362, 8, INK); line(ctx, 48, -376, 16, -362, 8, INK); }
  if (who === 'gondo') { ctx.beginPath(); ctx.moveTo(-70, -325); ctx.quadraticCurveTo(-60, -225, 0, -215); ctx.quadraticCurveTo(70, -225, 74, -325); ctx.quadraticCurveTo(0, -290, -70, -325); fillStroke(ctx, '#3a2a1a', 7); }
  ctx.beginPath(); if (face === 'laugh') ctx.arc(4, -314, 24, 0, Math.PI); else if (face === 'scared') ctx.arc(4, -304, 17, 0, TAU); else if (face === 'angry') ctx.arc(4, -295, 20, Math.PI * 1.15, Math.PI * 1.85); else ctx.arc(4, -320, 22, .25, Math.PI - .25);
  if (face === 'laugh' || face === 'scared') fillStroke(ctx, '#8a2a2a', 6); else { ctx.lineWidth = 7; ctx.strokeStyle = who === 'gondo' ? '#f8f6f0' : INK; ctx.stroke(); }
  if (who === 'gondo') { ctx.beginPath(); ctx.moveTo(-108, -388); ctx.quadraticCurveTo(0, -520, 108, -388); ctx.quadraticCurveTo(0, -420, -108, -388); fillStroke(ctx, '#1c1c24', 8); circle(ctx, 0, -440, 17); ctx.fillStyle = '#fff'; ctx.fill(); }
  if (who === 'pirate') { ctx.beginPath(); ctx.arc(0, -350, 80, Math.PI * 1.08, Math.PI * 1.92); ctx.closePath(); fillStroke(ctx, '#d8312b', 7); }
  if (who === 'raka') { ctx.beginPath(); ctx.arc(0, -350, 80, Math.PI * 1.12, Math.PI * 1.88); ctx.closePath(); fillStroke(ctx, o.cloak ? '#7a5230' : '#24304a', 7); }
  if (who === 'sailor') { rrect(ctx, -54, -432, 108, 34, 14); fillStroke(ctx, '#2f6a8a', 7); }
  const hold = o.sword !== false && (who === 'gondo' || who === 'pirate' || (who === 'raka' && o.sword));
  limb(34, -230, armR[0], armR[1]);
  if (hold && pose !== 'hold' && pose !== 'scared') swordAt(ctx, armR[0], armR[1], ang, who === 'raka' ? 190 : 150, who === 'raka' ? '#e8f0fa' : '#b8bec8');
  circle(ctx, armR[0], armR[1], 17); fillStroke(ctx, '#f8f6f0', 6); circle(ctx, armL[0], armL[1], 17); fillStroke(ctx, '#f8f6f0', 6);
  ctx.restore();
}
function blackShip(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 1.8) * 8); ctx.scale(s, s);
  line(ctx, 0, -60, 0, -520, 18, INK);
  ctx.beginPath(); ctx.moveTo(-200, -470); ctx.quadraticCurveTo(0, -420, 200, -470); ctx.quadraticCurveTo(150, -300, 210, -160); ctx.quadraticCurveTo(0, -200, -210, -160); ctx.quadraticCurveTo(-150, -300, -200, -470); fillStroke(ctx, '#1c1c24', 8);
  circle(ctx, 0, -330, 46); ctx.fillStyle = '#f4f0e4'; ctx.fill(); rrect(ctx, -24, -300, 48, 30, 8); ctx.fill(); for (const ex of [-18, 18]) { circle(ctx, ex, -336, 12); ctx.fillStyle = '#1c1c24'; ctx.fill(); }
  ctx.beginPath(); ctx.moveTo(-290, -100); ctx.lineTo(290, -100); ctx.quadraticCurveTo(250, 30, 160, 40); ctx.lineTo(-190, 40); ctx.quadraticCurveTo(-270, -10, -290, -100); ctx.closePath(); fillStroke(ctx, '#3a2a24', 9);
  ctx.restore();
}
function smallBoat(ctx, x, y, s, t, o = {}) {
  const k = o.spin ? Math.cos(t * 4) : 1;
  ctx.save(); ctx.translate(x, y + Math.sin(t * 5) * 12); ctx.scale(s * (Math.abs(k) < .25 ? .25 * (k < 0 ? -1 : 1) : k), s);
  fighter(ctx, -100, -20, .55, t, { who: 'pirate', pose: 'scared', face: 'scared' });
  fighter(ctx, 110, -20, .6, t, { who: 'gondo', pose: 'scared', face: 'scared', ph: 2 });
  ctx.beginPath(); ctx.moveTo(-260, -110); ctx.lineTo(260, -110); ctx.quadraticCurveTo(200, 30, 0, 30); ctx.quadraticCurveTo(-200, 30, -260, -110); ctx.closePath(); fillStroke(ctx, '#a86a35', 9);
  for (const d of [-1, 1]) { ctx.save(); ctx.translate(d * 150, -70); ctx.rotate(d * (.8 + Math.sin(t * 14 + d) * .5)); line(ctx, 0, 0, d * 190, 40, 16, INK); ellipse(ctx, d * 210, 44, 38, 20); fillStroke(ctx, '#c8904a', 6); ctx.restore(); }
  ctx.restore();
}
function crates(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const [cx, cy] of [[-90, 0], [90, 0], [0, -150]]) { rrect(ctx, cx - 80, cy - 140, 160, 140, 10); fillStroke(ctx, '#b07a3a', 8); line(ctx, cx - 80, cy - 140, cx + 80, cy, 8, INK); line(ctx, cx + 80, cy - 140, cx - 80, cy, 8, INK); }
  ctx.restore();
}
function ropeProp(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.rotate(.5 * Math.sin(t * 3)); line(ctx, 0, 0, 0, 640 * s, 14, INK); line(ctx, 0, 0, 0, 640 * s, 7, '#d8b070'); ctx.restore(); }
function flySword(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); swordAt(ctx, 0, 0, t * 13, 140, '#b8bec8'); ctx.restore(); }
const BAJAK_ITEMS = {
  fig: (c, i, t, x, y, k) => fighter(c, x, y, (i.s || 1) * k, t, i),
  bship: (c, i, t, x, y, k) => blackShip(c, x, y, (i.s || 1) * k, t),
  boat: (c, i, t, x, y, k) => smallBoat(c, x, y, (i.s || 1) * k, t, { spin: i.spin }),
  crates: (c, i, t, x, y, k) => crates(c, x, y, (i.s || 1) * k, t),
  rope: (c, i, t, x, y, k) => ropeProp(c, x, y, (i.s || 1) * k, t),
  fsword: (c, i, t, x, y, k) => flySword(c, x, y, (i.s || 1) * k, t),
};
