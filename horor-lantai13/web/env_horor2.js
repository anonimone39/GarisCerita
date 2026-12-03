// ---------- extra props: kantor malam, lift, panggilan video, tetes air ----------
function officeBG(ctx, t, cam, o = {}) {
  const fl = .6 + .4 * Math.max(0, Math.sin(t * 9) * Math.sin(t * 2.7 + 1));
  applyCam(ctx, cam, .25); const g = ctx.createLinearGradient(0, -200, 0, 1500); g.addColorStop(0, '#0e1a2a'); g.addColorStop(1, '#1e2e40'); ctx.fillStyle = g; ctx.fillRect(-1200, -1200, 3500, 3200);
  rrect(ctx, 620, 330, 400, 520, 8); fillStroke(ctx, '#243448', 8); ctx.save(); rrect(ctx, 630, 340, 380, 500, 4); ctx.clip(); ctx.fillStyle = '#0a1020'; ctx.fillRect(620, 330, 400, 520); const R = rng(21); for (let i = 0; i < 60; i++) { ctx.fillStyle = R() > .5 ? '#ffd95a' : '#8ad0ff'; ctx.fillRect(630 + R() * 370, 520 + R() * 320, 10, 14); } ctx.restore();
  rrect(ctx, 100, 150, 600, 36, 10); fillStroke(ctx, `rgba(220,240,230,${fl})`, 5);
  applyCam(ctx, cam, .6); for (let i = 0; i < 4; i++) { const dx = 140 + i * 300; rrect(ctx, dx - 110, 1180, 220, 20, 4); fillStroke(ctx, '#2a3446', 5); rrect(ctx, dx - 90, 1200, 12, 110, 3); fillStroke(ctx, '#2a3446', 3); rrect(ctx, dx - 50, 1060, 100, 110, 8); fillStroke(ctx, '#1a2030', 5); if (!o.dead) { rrect(ctx, dx - 42, 1068, 84, 80, 4); ctx.fillStyle = `rgba(110,220,170,${.35 + .2 * Math.sin(t * 3 + i)})`; ctx.fill(); } }
  applyCam(ctx, cam, 1); ctx.fillStyle = '#161c28'; ctx.fillRect(-1200, 1500, 3500, 1200); ctx.fillStyle = 'rgba(255,255,255,.05)'; for (let i = 0; i < 8; i++) ctx.fillRect(-1200, 1540 + i * 90, 3500, 5);
  const fg = ctx.createLinearGradient(0, 1250, 0, 1700); fg.addColorStop(0, 'rgba(200,220,240,0)'); fg.addColorStop(.6, 'rgba(200,220,240,.2)'); fg.addColorStop(1, 'rgba(200,220,240,0)'); ctx.fillStyle = fg; ctx.fillRect(-1200, 1250, 3500, 450);
}
function elevatorProp(ctx, x, y, s, t, o = {}) {
  const open = o.open == null ? 0 : o.open;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -260, -880, 520, 880, 14); fillStroke(ctx, '#4a5262', 9);
  rrect(ctx, -200, -990, 400, 90, 12); fillStroke(ctx, '#15171e', 7); text(ctx, o.floor || '12', 0, -944, 64, '#ff3a2a', 'transparent', 0, 'Poppins', 700);
  ctx.save(); rrect(ctx, -220, -840, 440, 820, 6); ctx.clip();
  if (o.inside === 'mirror') { ctx.fillStyle = '#9ab0c8'; ctx.fillRect(-230, -850, 460, 840); for (const [mx, ph] of [[-70, 0], [70, 1]]) { ctx.save(); ctx.translate(mx, -420); circle(ctx, 0, -120, 46); fillStroke(ctx, ph ? '#dfe4ee' : '#f2d0b0', 5); rrect(ctx, -52, -70, 104, 230, 26); fillStroke(ctx, ph ? '#eef0f6' : '#4a3a8a', 5); if (ph) { ctx.beginPath(); ctx.arc(-14, -126, 6, 0, TAU); ctx.arc(14, -126, 6, 0, TAU); ctx.fillStyle = INK; ctx.fill(); ctx.beginPath(); ctx.arc(0, -108, 20, .1, 3.0); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); } ctx.restore(); } }
  else if (o.inside === 'lobby') { const g = ctx.createLinearGradient(0, -840, 0, -20); g.addColorStop(0, '#b8c8d8'); g.addColorStop(1, '#8a9ab0'); ctx.fillStyle = g; ctx.fillRect(-230, -850, 460, 840); }
  else { const g = ctx.createLinearGradient(0, -840, 0, -20); g.addColorStop(0, '#05080e'); g.addColorStop(1, '#16202c'); ctx.fillStyle = g; ctx.fillRect(-230, -850, 460, 840); if (o.inside === 'lantai13') { const fl = Math.max(0, Math.sin(t * 13)); ctx.fillStyle = `rgba(200,230,210,${.15 + .25 * fl})`; ctx.fillRect(-230, -850, 460, 120); for (const dx of [-120, 110]) { rrect(ctx, dx - 70, -300, 140, 14, 3); ctx.fillStyle = '#2a3446'; ctx.fill(); } } }
  ctx.restore();
  const dw = 220 * (1 - open); for (const sx of [-1, 1]) { rrect(ctx, sx > 0 ? 220 - dw : -220, -840, dw, 820, 4); fillStroke(ctx, '#aab2c0', 6); ctx.save(); rrect(ctx, sx > 0 ? 220 - dw : -220, -840, dw, 820, 4); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(sx > 0 ? 220 - dw : -220, -840, dw * .35, 820); ctx.restore(); }
  ctx.restore();
}
function callPhone(ctx, x, y, s, t, o = {}) {
  let mode = 'ring'; for (const [t0, m] of (o.modes || [])) if (t >= t0) mode = m;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -190, -380, 380, 760, 44); fillStroke(ctx, '#15171e', 9);
  ctx.save(); rrect(ctx, -166, -340, 332, 680, 14); ctx.clip();
  if (mode === 'ring') { const g = ctx.createLinearGradient(0, -340, 0, 340); g.addColorStop(0, '#1a2a4a'); g.addColorStop(1, '#0a1020'); ctx.fillStyle = g; ctx.fillRect(-170, -340, 340, 680); circle(ctx, 0, -130, 70 + Math.sin(t * 5) * 6); ctx.fillStyle = 'rgba(120,160,255,.25)'; ctx.fill(); circle(ctx, 0, -130, 54); fillStroke(ctx, '#7a8aa8', 5); text(ctx, 'RAYA', 0, -10, 48, '#fff', INK, 6, 'Poppins', 700); text(ctx, 'Panggilan video', 0, 40, 22, '#aab6d0', 'transparent', 0, 'Poppins', 700); circle(ctx, -80, 240, 46); fillStroke(ctx, '#e0392f', 5); circle(ctx, 80, 240 + Math.sin(t * 8) * 6, 46); fillStroke(ctx, '#33c060', 5); }
  else if (mode === 'dark') { ctx.fillStyle = '#05060a'; ctx.fillRect(-170, -340, 340, 680); text(ctx, '00:03', 0, -300, 26, '#8a96b0', 'transparent', 0, 'Poppins', 700); }
  else { const g = ctx.createLinearGradient(0, -340, 0, 340); g.addColorStop(0, '#26364c'); g.addColorStop(1, '#16202c'); ctx.fillStyle = g; ctx.fillRect(-170, -340, 340, 680); ctx.fillStyle = '#3a2a1c'; ctx.fillRect(-170, 190, 340, 160);
    ctx.save(); ctx.translate(-30, 150); circle(ctx, 0, -120, 40); fillStroke(ctx, '#1a1210', 5); rrect(ctx, -46, -80, 92, 190, 26); fillStroke(ctx, '#e0a5b0', 5); ctx.restore();
    ghostProp(ctx, 80, 330, .9, t, { a: 1, wet: 1 }); }
  ctx.restore(); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gg = ctx.createRadialGradient(0, 0, 40, 0, 0, 480); gg.addColorStop(0, 'rgba(120,160,255,.16)'); gg.addColorStop(1, 'rgba(120,160,255,0)'); ctx.fillStyle = gg; ctx.fillRect(-500, -500, 1000, 1000); ctx.restore();
  ctx.restore();
}
function dripDrop(ctx, x, y, t, t0) { const k = (t - t0) / 1.3; if (k < 0) return; ctx.save(); if (k < 1) { const yy = y - 360 + k * k * 360; circle(ctx, x, yy, 14); ctx.fillStyle = '#9ad0f0'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); } else { const r = clamp((k - 1) / .8); ctx.globalAlpha = 1 - r; ctx.lineWidth = 6; ctx.strokeStyle = '#9ad0f0'; ellipse(ctx, x, y, 20 + r * 90, 8 + r * 26); ctx.stroke(); } ctx.restore(); }
const HOROR2_ITEMS = {
  lift: (c, i, t, x, y, k) => elevatorProp(c, x, y, (i.s || 1) * k, t, { open: i.ok ? clamp(kf(t, i.ok)) : (i.open || 0), floor: i.fl ? i.fl.filter(a => t >= a[0]).slice(-1)[0] ? i.fl.filter(a => t >= a[0]).slice(-1)[0][1] : i.fl[0][1] : '12', inside: i.inside }),
  callphone: (c, i, t, x, y, k) => callPhone(c, x, y, (i.s || 1) * k, t, { modes: i.modes }),
  drip: (c, i, t, x, y, k) => dripDrop(c, x, y, t, i.t0),
};
