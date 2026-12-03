// ---------- props for the horror short "Ketukan dari Kamar Tujuh" ----------
const darkOverlay = (ctx, a = .45) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(540, 980, 280, 540, 960, 1250); g.addColorStop(0, 'rgba(0,0,10,0)'); g.addColorStop(1, `rgba(0,0,10,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); };
function kosRoomBG(ctx, t, cam, o = {}) {
  const lamp = o.lamp == null ? .6 : o.lamp * (.85 + .15 * Math.sin(t * 17) * Math.sin(t * 5.3));
  applyCam(ctx, cam, .25); const g = ctx.createLinearGradient(0, -200, 0, 1500); g.addColorStop(0, o.bright ? '#3a5470' : '#1a2434'); g.addColorStop(1, o.bright ? '#5a7a92' : '#2c3c4c'); ctx.fillStyle = g; ctx.fillRect(-1200, -1200, 3500, 3200);
  ctx.fillStyle = 'rgba(255,255,255,.04)'; for (let i = -6; i < 14; i++) ctx.fillRect(i * 110, -1200, 40, 3200);
  rrect(ctx, 690, 360, 290, 420, 10); fillStroke(ctx, '#3a4a5c', 8);
  const wg = ctx.createLinearGradient(0, 380, 0, 760); wg.addColorStop(0, '#1a2a5a'); wg.addColorStop(1, '#3a4a8a'); ctx.save(); rrect(ctx, 700, 370, 270, 400, 6); ctx.clip(); ctx.fillStyle = wg; ctx.fillRect(690, 360, 290, 420); circle(ctx, 880, 470, 46); ctx.fillStyle = '#fff3c4'; ctx.fill(); ctx.restore(); line(ctx, 835, 370, 835, 770, 8, '#3a4a5c'); line(ctx, 700, 570, 970, 570, 8, '#3a4a5c');
  rrect(ctx, 660, 350, 70, 450, 14); fillStroke(ctx, '#5a2a3a', 6); rrect(ctx, 940, 350, 70, 450, 14); fillStroke(ctx, '#5a2a3a', 6);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const mg = ctx.createLinearGradient(830, 600, 400, 1500); mg.addColorStop(0, 'rgba(150,170,255,.18)'); mg.addColorStop(1, 'rgba(150,170,255,0)'); ctx.fillStyle = mg; ctx.beginPath(); ctx.moveTo(700, 770); ctx.lineTo(970, 770); ctx.lineTo(700, 1560); ctx.lineTo(120, 1560); ctx.closePath(); ctx.fill(); ctx.restore();
  applyCam(ctx, cam, 1); ctx.fillStyle = '#2a2420'; ctx.fillRect(-1200, 1500, 3500, 1200); ctx.fillStyle = 'rgba(0,0,0,.35)'; for (let i = 0; i < 10; i++) ctx.fillRect(-1200, 1520 + i * 90, 3500, 6);
  rrect(ctx, -1200, 1478, 3500, 26, 0); fillStroke(ctx, '#1a1a22', 0);
  if (o.lamp !== 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const lg = ctx.createRadialGradient(540, 180, 10, 540, 180, 900); lg.addColorStop(0, `rgba(255,230,160,${.35 * lamp})`); lg.addColorStop(1, 'rgba(255,230,160,0)'); ctx.fillStyle = lg; ctx.fillRect(-200, -200, 1500, 1500); ctx.restore(); }
}
function corridorBG(ctx, t, cam, o = {}) {
  const fl = .55 + .45 * Math.max(0, Math.sin(t * 11) * Math.sin(t * 3.1 + 1));
  applyCam(ctx, cam, .25); const g = ctx.createLinearGradient(0, -200, 0, 1500); g.addColorStop(0, '#12202a'); g.addColorStop(1, '#22343e'); ctx.fillStyle = g; ctx.fillRect(-1200, -1200, 3500, 3200);
  rrect(ctx, 200, 150, 680, 40, 12); fillStroke(ctx, `rgba(220,240,230,${fl})`, 5);
  const doors = [[120, '6'], [540, '7'], [960, '8']];
  for (const [dx, n] of doors) { const big = n === '7'; rrect(ctx, dx - 150, 560, 300, 940, 8); fillStroke(ctx, big ? '#2a1a1a' : '#3a3a42', 8); rrect(ctx, dx - 110, 620, 220, 380, 6); fillStroke(ctx, big ? '#3a2222' : '#4a4a54', 5); rrect(ctx, dx - 40, 520, 80, 56, 8); fillStroke(ctx, '#d8c890', 5); text(ctx, n, dx, 548, 40, '#2a1a10', 'transparent', 0, 'Poppins', 700); circle(ctx, dx + 100, 1060, 14); fillStroke(ctx, '#c8b070', 4); if (big) { ctx.beginPath(); ctx.moveTo(dx - 150, 900); ctx.lineTo(dx + 150, 1000); ctx.lineWidth = 12; ctx.strokeStyle = '#6a6a72'; ctx.stroke(); rrect(ctx, dx - 24, 930, 48, 56, 8); fillStroke(ctx, '#b8a050', 5); } }
  applyCam(ctx, cam, 1); ctx.fillStyle = '#1a1c22'; ctx.fillRect(-1200, 1500, 3500, 1200); ctx.fillStyle = 'rgba(255,255,255,.05)'; for (let i = 0; i < 8; i++) ctx.fillRect(-1200, 1540 + i * 90, 3500, 5);
  const fg = ctx.createLinearGradient(0, 1250, 0, 1700); fg.addColorStop(0, 'rgba(210,230,240,0)'); fg.addColorStop(.6, 'rgba(210,230,240,.28)'); fg.addColorStop(1, 'rgba(210,230,240,0)'); ctx.fillStyle = fg; ctx.fillRect(-1200, 1250, 3500, 450);
}
function taxiBG(ctx, t, cam) {
  applyCam(ctx, cam, .3); ctx.fillStyle = '#0c1220'; ctx.fillRect(-1200, -1200, 3500, 3200);
  rrect(ctx, 80, 380, 920, 560, 20); fillStroke(ctx, '#1a2640', 8); ctx.save(); rrect(ctx, 90, 390, 900, 540, 14); ctx.clip(); ctx.fillStyle = '#10182c'; ctx.fillRect(80, 380, 920, 560);
  for (let i = 0; i < 9; i++) { const X = ((i * 190 - t * 380) % 1100 + 1100) % 1100 - 40; circle(ctx, X, 560 + (i % 3) * 60, 16); ctx.fillStyle = ['#ffd95a', '#ff6a4a', '#8ad0ff'][i % 3]; ctx.fill(); ctx.fillRect(X - 70, 556 + (i % 3) * 60, 70, 8); }
  ctx.restore(); applyCam(ctx, cam, 1); ctx.fillStyle = '#161a24'; ctx.fillRect(-1200, 1040, 3500, 1500); rrect(ctx, 60, 1060, 960, 320, 60); fillStroke(ctx, '#1e2230', 8);
}
function ghostProp(ctx, x, y, s, t, o = {}) {
  const a = o.a == null ? 1 : o.a, f = o.f == null ? 1 : o.f, bob = o.sit ? Math.sin(t * 1.6) * 4 : Math.sin(t * 1.3) * 12, sway = Math.sin(t * 1.1) * .03;
  ctx.save(); ctx.globalAlpha = clamp(a) * .92; ctx.translate(x, y + bob); ctx.rotate(sway); ctx.scale(s * f, s);
  if (!o.sit) { ellipse(ctx, 0, 20 - bob, 90, 14); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fill(); }
  const dressTop = o.sit ? -230 : -330;
  ctx.beginPath(); ctx.moveTo(-60, dressTop); ctx.lineTo(60, dressTop); ctx.quadraticCurveTo(110, dressTop + 160, 100 + Math.sin(t * 2) * 8, o.sit ? -20 : -70 + 60); ctx.lineTo(-100 + Math.sin(t * 2 + 1) * 8, o.sit ? -20 : -10); ctx.quadraticCurveTo(-110, dressTop + 160, -60, dressTop); ctx.closePath(); fillStroke(ctx, '#e8ecf4', 6);
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 58, dressTop + 24); ctx.quadraticCurveTo(sx * 96, dressTop + 90, sx * (o.comb ? 40 : 84), dressTop + (o.comb ? 20 : 150)); ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = '#dfe4ee'; ctx.stroke(); }
  if (o.comb) { rrect(ctx, 28, dressTop - 4, 40, 14, 4); fillStroke(ctx, '#7a4a2a', 3); }
  const hy = dressTop - 70; circle(ctx, 0, hy, 52); fillStroke(ctx, '#e8ecf4', 6);
  ctx.beginPath(); ctx.moveTo(-60, hy - 20); ctx.quadraticCurveTo(-70, hy - 70, 0, hy - 66); ctx.quadraticCurveTo(70, hy - 70, 60, hy - 20); ctx.quadraticCurveTo(70 + Math.sin(t * 1.5) * 6, hy + 160, 54, hy + 230); ctx.lineTo(24, hy + 220); ctx.quadraticCurveTo(30, hy + 40, 0, hy + 4); ctx.quadraticCurveTo(-30, hy + 40, -24, hy + 220); ctx.lineTo(-54, hy + 230); ctx.quadraticCurveTo(-70 - Math.sin(t * 1.5) * 6, hy + 160, -60, hy - 20); ctx.closePath(); fillStroke(ctx, '#0c0c12', 6);
  if (o.wet) for (let i = 0; i < 3; i++) { const ph = (t * .9 + i * .33) % 1; ctx.globalAlpha = (1 - ph) * .9 * clamp(a); circle(ctx, -40 + i * 40, hy + 236 + ph * 90, 7); ctx.fillStyle = '#9ad0f0'; ctx.fill(); ctx.globalAlpha = clamp(a) * .92; }
  if (o.eyes) { for (const ex of [-14, 14]) { circle(ctx, ex, hy - 4, 8); ctx.fillStyle = '#ff4a3a'; ctx.fill(); } }
  ctx.restore();
}
function bedProp(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -300, -150, 600, 150, 14); fillStroke(ctx, '#4a3424', 7); rrect(ctx, -280, -190, 560, 70, 18); fillStroke(ctx, '#d8d4e4', 6);
  rrect(ctx, -270, -230, 130, 60, 26); fillStroke(ctx, '#f0eef8', 5);
  if (o.sleep !== false) { circle(ctx, -210, -225, 36); fillStroke(ctx, '#f2d0b0', 5); ctx.beginPath(); ctx.arc(-210, -232, 38, Math.PI, 0); ctx.closePath(); ctx.fillStyle = '#1a1210'; ctx.fill(); line(ctx, -226, -222, -212, -222, 3, INK); line(ctx, -204, -222, -190, -222, 3, INK); }
  ctx.beginPath(); ctx.moveTo(-170, -190); ctx.quadraticCurveTo(0, -270, 280, -190); ctx.lineTo(280, -120); ctx.lineTo(-170, -120); ctx.closePath(); fillStroke(ctx, '#6a4a8a', 6);
  rrect(ctx, -300, -20, 36, 90, 6); fillStroke(ctx, '#4a3424', 5); rrect(ctx, 264, -20, 36, 90, 6); fillStroke(ctx, '#4a3424', 5);
  ctx.restore();
}
function wardrobe(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -170, -620, 340, 620, 10); fillStroke(ctx, '#4a3424', 8);
  rrect(ctx, -150, -600, 140, 580, 6); fillStroke(ctx, '#5a4030', 5);
  const open = o.open || 0; rrect(ctx, 10, -600, 140, 580, 6); fillStroke(ctx, '#0a0a10', 5);
  rrect(ctx, 10 + 140 * open * .5, -600, 140 * (1 - open * .5), 580, 6); fillStroke(ctx, '#5a4030', 5);
  circle(ctx, -30, -300, 9); fillStroke(ctx, '#c8b070', 3); circle(ctx, 40, -300, 9); fillStroke(ctx, '#c8b070', 3);
  if (o.eyes) for (const ex of [70, 110]) { circle(ctx, ex, -360, 8); ctx.fillStyle = `rgba(255,70,50,${.5 + .5 * Math.sin(t * 8)})`; ctx.fill(); }
  ctx.restore();
}
function phoneProp(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -190, -380, 380, 760, 44); fillStroke(ctx, '#15171e', 9); rrect(ctx, -166, -330, 332, 650, 14); fillStroke(ctx, '#0a0e1a', 3);
  ctx.save(); rrect(ctx, -166, -330, 332, 650, 14); ctx.clip(); const g = ctx.createLinearGradient(0, -330, 0, 320); g.addColorStop(0, '#1a2a4a'); g.addColorStop(1, '#2c3c5c'); ctx.fillStyle = g; ctx.fillRect(-170, -330, 340, 650);
  if (o.photo) { bedProp(ctx, -50, 150, .5, t, {}); if (o.photo >= 2) ghostProp(ctx, 90, 200, .8, t, { sit: 1, comb: 1, a: 1 }); ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fillRect(-170, -330, 340, 650); }
  ctx.restore(); text(ctx, o.label || '03:00', 0, -350, 30, '#fff', INK, 5, 'Poppins', 700);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gg = ctx.createRadialGradient(0, 0, 40, 0, 0, 480); gg.addColorStop(0, 'rgba(120,160,255,.18)'); gg.addColorStop(1, 'rgba(120,160,255,0)'); ctx.fillStyle = gg; ctx.fillRect(-500, -500, 1000, 1000); ctx.restore();
  ctx.restore();
}
function knockRipple(ctx, x, y, t, ts) { for (const t0 of ts) { const k = (t - t0) / .7; if (k < 0 || k > 1) continue; ctx.save(); ctx.globalAlpha = (1 - k) * .9; ctx.lineWidth = 8; ctx.strokeStyle = '#ffd9a0'; circle(ctx, x, y, 30 + k * 130); ctx.stroke(); circle(ctx, x, y, 14 + k * 60); ctx.stroke(); ctx.restore(); } }
const HOROR_ITEMS = {
  ghost: (c, i, t, x, y, k) => ghostProp(c, x, y, (i.s || 1) * k, t, { sit: i.sit, f: i.f, comb: i.comb, eyes: i.eyes, a: i.a, wet: i.wet }),
  bed: (c, i, t, x, y, k) => bedProp(c, x, y, (i.s || 1) * k, t, { sleep: i.sleep }),
  wardrobe: (c, i, t, x, y, k) => wardrobe(c, x, y, (i.s || 1) * k, t, { open: i.open, eyes: i.eyes }),
  phone: (c, i, t, x, y, k) => phoneProp(c, x, y, (i.s || 1) * k, t, { photo: i.photo, label: i.label }),
  knock: (c, i, t, x, y, k) => knockRipple(c, x, y, t, i.ts),
  dark: (c, i, t) => darkOverlay(c, i.a == null ? .5 : i.a),
};
