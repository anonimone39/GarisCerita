// ---------- props for Krakatau / Anak Krakatau ----------
function krakatauBG(ctx, t, cam, o = {}) {
  const mode = o.mode || 'day', hor = o.hor || 1080;
  applyCam(ctx, cam, .08);
  const sg = ctx.createLinearGradient(0, -300, 0, hor + 20);
  if (mode === 'night') { sg.addColorStop(0, '#080e24'); sg.addColorStop(1, '#2a2a5a'); }
  else if (mode === 'ash') { sg.addColorStop(0, '#2a2226'); sg.addColorStop(1, '#8a4a2a'); }
  else if (mode === 'calm') { sg.addColorStop(0, '#78c0ee'); sg.addColorStop(1, '#fdeccb'); }
  else { sg.addColorStop(0, '#6ab0e0'); sg.addColorStop(1, '#f6e2c0'); }
  ctx.fillStyle = sg; ctx.fillRect(-1200, -1200, 3500, hor + 1220);
  if (mode === 'night') { circle(ctx, 840, 330, 80); ctx.fillStyle = '#fff3c4'; ctx.fill(); const R = rng(5); for (let i = 0; i < 40; i++) { circle(ctx, R() * 1080, 100 + R() * 700, 2 + R() * 3); ctx.globalAlpha = .4 + .6 * (.5 + .5 * Math.sin(t * 3 + i)); ctx.fillStyle = '#fff'; ctx.fill(); ctx.globalAlpha = 1; } }
  else if (mode === 'day' || mode === 'calm') drawSun(ctx, 240, 320, 80, t, 1.0);
  applyCam(ctx, cam, .15); if (mode === 'day' || mode === 'calm') { drawCloud(ctx, 640 + t * 5, 340, 120, 3); drawCloud(ctx, 130, 520, 80, 4); }
  applyCam(ctx, cam, .55); drawSea(ctx, hor, t, 2600, mode === 'night' ? ['#2a3a6a', '#1a2a5a', '#0c1640'] : (mode === 'ash' ? ['#5a4a4a', '#3a3040', '#241c2c'] : ['#9fd8e8', '#2a9cc0', '#13739f']));
  applyCam(ctx, cam, 1);
}
function ashColumn(ctx, x, y, s, t, k = 1, dark = '#3a3a44') {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const n = 14; for (let i = 0; i < n; i++) {
    const ph = ((t * .35 + i / n) % 1), r = 36 + ph * 120 * k, yy = -ph * 620 * k, xx = Math.sin(i * 1.7 + t * .8) * (20 + ph * 90);
    ctx.globalAlpha = (1 - ph * .6) * .95; circle(ctx, xx, yy, r); fillStroke(ctx, ph < .25 ? '#6a3a2a' : dark, 5);
  }
  ctx.globalAlpha = 1; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gg = ctx.createRadialGradient(0, -30, 10, 0, -30, 260); gg.addColorStop(0, `rgba(255,140,50,${.45 * k})`); gg.addColorStop(1, 'rgba(255,140,50,0)'); ctx.fillStyle = gg; ctx.fillRect(-300, -300, 600, 500); ctx.restore();
  ctx.restore();
}
function volcanoIsland(ctx, x, y, s, t, o = {}) {
  const H = (o.h == null ? 1 : o.h) * 420, col = Math.max(0, Math.min(1, o.collapse || 0)), h = H * (1 - col * .88), erupt = o.erupt || 0, grow = o.grow == null ? 1 : o.grow;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * grow, s * grow);
  ellipse(ctx, 0, 10, 360, 34); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-340, 0); ctx.quadraticCurveTo(-300, -h * .35, -90, -h + 30); ctx.lineTo(-40, -h); ctx.lineTo(40, -h + 6); ctx.lineTo(90, -h + 36); ctx.quadraticCurveTo(300, -h * .35, 340, 0); ctx.closePath(); fillStroke(ctx, '#6a5648', 8);
  ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(40,20,10,.28)'; ctx.fillRect(30, -h - 20, 340, h + 40); const gr = ctx.createLinearGradient(0, -h * .45, 0, 0); gr.addColorStop(0, 'rgba(70,140,70,0)'); gr.addColorStop(1, 'rgba(70,140,70,.95)'); ctx.fillStyle = gr; ctx.fillRect(-360, -h * .45, 720, h * .5); ctx.restore();
  if (col > .1) { ctx.fillStyle = 'rgba(60,90,120,.0)'; }
  if (erupt > 0) { for (const [lx, ex] of [[-14, -120], [10, 90], [0, 10]]) { ctx.beginPath(); ctx.moveTo(lx, -h + 8); ctx.quadraticCurveTo(lx + ex * .4, -h * .6, lx + ex, -h * .15); ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = `rgba(255,${120 + Math.floor(60 * Math.sin(t * 6))},40,${erupt})`; ctx.stroke(); } }
  ctx.restore();
  if (erupt > 0) ashColumn(ctx, x, y - h * s * grow + 10 * s, s * grow * .9, t, erupt, o.night ? '#2a2a3a' : '#3a3a44');
}
function tsunamiWave(ctx, t, o = {}) {
  const p = clamp((t - o.t0) / (o.t1 - o.t0)); if (p <= 0) return; const sea = o.y == null ? 1200 : o.y, hgt = o.h || 700, fx = lerp(-300, 1500, ease(p));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.beginPath(); ctx.moveTo(-100, 2000); ctx.lineTo(-100, sea - hgt * .15); for (let X = -100; X <= fx; X += 30) { const u = clamp((fx - X) / 520); const Y = sea - hgt * (1 - u) * (1 - u) * .95 - hgt * .05 + Math.sin(X * .04 + t * 6) * 8; ctx.lineTo(X, Y); } ctx.quadraticCurveTo(fx + 90, sea - hgt * 1.05, fx + 40, sea - hgt * .6); ctx.quadraticCurveTo(fx + 120, sea - hgt * .3, fx + 20, sea); ctx.lineTo(fx, 2000); ctx.closePath();
  const g = ctx.createLinearGradient(0, sea - hgt, 0, 1900); g.addColorStop(0, o.dark ? '#2a5a8a' : '#4aa8d8'); g.addColorStop(1, o.dark ? '#0e2a4a' : '#13639a'); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); for (let X = fx - 460; X <= fx + 30; X += 30) { const u = clamp((fx - X) / 520); const Y = sea - hgt * (1 - u) * (1 - u) * .95 - hgt * .05 + Math.sin(X * .04 + t * 6) * 8 + 10; X === fx - 460 ? ctx.moveTo(X, Y) : ctx.lineTo(X, Y); } ctx.stroke();
  ctx.restore();
}
function soundRings(ctx, x, y, t, t0) { for (let i = 0; i < 4; i++) { const k = (t - t0 - i * .5) / 2.2; if (k < 0 || k > 1) continue; ctx.save(); ctx.globalAlpha = (1 - k) * .85; ctx.lineWidth = 14 - k * 8; ctx.strokeStyle = '#fff3c4'; circle(ctx, x, y, 60 + k * 700); ctx.stroke(); ctx.restore(); } }
const KRK_ITEMS = {
  volcano: (c, i, t, x, y, k) => volcanoIsland(c, x, y, (i.s || 1) * k, t, { h: i.h, collapse: i.collapse != null ? (Array.isArray(i.collapse) ? clamp(kf(t, i.collapse)) : i.collapse) : 0, erupt: i.erupt != null ? (Array.isArray(i.erupt) ? clamp(kf(t, i.erupt)) : i.erupt) : 0, grow: i.grow != null ? (Array.isArray(i.grow) ? kf(t, i.grow) : i.grow) : 1, night: i.night }),
  tsunami: (c, i, t) => tsunamiWave(c, t, { t0: i.t0, t1: i.t1, y: i.y, h: i.h, dark: i.dark }),
  rings: (c, i, t, x, y) => soundRings(c, x, y, t, i.t0),
  ash: (c, i, t, x, y, k) => ashColumn(c, x, y, (i.s || 1) * k, t, i.k == null ? 1 : i.k),
};
