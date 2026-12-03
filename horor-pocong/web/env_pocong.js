// ---------- props for the horror-comedy "Pocong Magang" ----------
function pocongProp(ctx, x, y, s, t, o = {}) {
  const hop = o.hop ? Math.abs(Math.sin(t * 6 + (o.ph || 0))) * 70 : 0, fall = o.fall || 0, trem = o.tremble ? Math.sin(t * 38) * 5 : 0, f = o.f == null ? 1 : o.f;
  ctx.save(); ctx.translate(x + trem, y - hop); ctx.scale(s * f, s); ctx.rotate(-fall * Math.PI / 2 + (o.tilt || 0) + (o.hop ? Math.sin(t * 6 + (o.ph || 0)) * .06 : 0));
  ellipse(ctx, 0, 6 + hop / s, 80 - hop * .4, 12); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-58, 0); ctx.quadraticCurveTo(-92, -130, -76, -230); ctx.quadraticCurveTo(-74, -330, 0, -352); ctx.quadraticCurveTo(74, -330, 76, -230); ctx.quadraticCurveTo(92, -130, 58, 0); ctx.closePath(); fillStroke(ctx, '#f6f3ea', 7);
  ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(80,70,50,.14)'; ctx.fillRect(18, -360, 100, 380); ctx.strokeStyle = 'rgba(80,70,50,.35)'; ctx.lineWidth = 5; for (const by of [-60, -140]) { ctx.beginPath(); ctx.moveTo(-100, by + 6); ctx.quadraticCurveTo(0, by - 14, 100, by + 6); ctx.stroke(); } ctx.restore();
  for (const [kx, ky, kr] of [[0, -348, 20], [0, -12, 18]]) { ellipse(ctx, kx - 18, ky, 20, 11, -.5); fillStroke(ctx, '#e8e3d2', 4); ellipse(ctx, kx + 18, ky, 20, 11, .5); fillStroke(ctx, '#e8e3d2', 4); circle(ctx, kx, ky, 8); fillStroke(ctx, '#e8e3d2', 4); }
  const ey = -258, face = o.face || 'smile', big = face === 'shock' || face === 'scared' ? 26 : 22;
  for (const ex of [-28, 28]) { circle(ctx, ex, ey, big); fillStroke(ctx, '#fff', 4); circle(ctx, ex + (o.look || 0) * 6, ey + 2, big * .45); ctx.fillStyle = INK; ctx.fill(); }
  if (face === 'scared' || face === 'shy') for (const ex of [-28, 28]) line(ctx, ex - 16, ey - big - 6 + (ex < 0 ? 6 : 0), ex + 16, ey - big - 6 + (ex < 0 ? 0 : 6), 5, INK);
  if (o.blush || face === 'shy') for (const bx of [-50, 50]) { ellipse(ctx, bx, ey + 30, 16, 9); ctx.fillStyle = 'rgba(255,120,140,.6)'; ctx.fill(); }
  ctx.beginPath(); if (face === 'scared' || face === 'shock') ctx.arc(0, ey + 56, face === 'shock' ? 20 : 12, 0, TAU); else if (face === 'happy') { ctx.moveTo(-26, ey + 44); ctx.quadraticCurveTo(0, ey + 86, 26, ey + 44); ctx.closePath(); } else if (face === 'sad') ctx.arc(0, ey + 72, 22, 3.4, 6.0); else ctx.arc(0, ey + 46, 22, .2, 2.9); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); if (face === 'happy') { ctx.fillStyle = '#e0392f'; ctx.fill(); }
  if (o.glasses) for (const ex of [-28, 28]) { circle(ctx, ex, ey, big + 8); ctx.lineWidth = 5; ctx.strokeStyle = '#3a2418'; ctx.stroke(); line(ctx, -8, ey, 8, ey, 5, '#3a2418'); }
  ctx.restore();
}
function deskProp(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -280, -20, 560, 30, 8); fillStroke(ctx, '#9a6a3a', 6); rrect(ctx, -250, 10, 22, 190, 4); fillStroke(ctx, '#7a5028', 5); rrect(ctx, 228, 10, 22, 190, 4); fillStroke(ctx, '#7a5028', 5);
  rrect(ctx, -110, -190, 240, 160, 10); fillStroke(ctx, '#2a2f3a', 6); ctx.save(); rrect(ctx, -98, -178, 216, 136, 4); ctx.clip(); ctx.fillStyle = '#e8f0f8'; ctx.fillRect(-100, -180, 220, 140); ctx.fillStyle = '#9aa8b8'; for (let i = 0; i < 7; i++) ctx.fillRect(-88, -166 + i * 18, 120 + ((i * 53) % 80), 8); ctx.restore();
  rrect(ctx, -140, -34, 300, 18, 6); fillStroke(ctx, '#3a3f4a', 5);
  rrect(ctx, 170, -90, 44, 64, 8); fillStroke(ctx, '#f6f1e8', 5); steam(ctx, 192, -100, t, .7, 2);
  for (const [px, py] of [[-230, -50], [-190, -40]]) { circle(ctx, px, py, 22); fillStroke(ctx, '#f4f0e0', 4); }
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gg = ctx.createRadialGradient(10, -110, 20, 10, -110, 340); gg.addColorStop(0, 'rgba(180,220,255,.22)'); gg.addColorStop(1, 'rgba(180,220,255,0)'); ctx.fillStyle = gg; ctx.fillRect(-400, -400, 800, 600); ctx.restore();
  ctx.restore();
}
function notifPhone(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -190, -380, 380, 760, 44); fillStroke(ctx, '#15171e', 9); rrect(ctx, -166, -340, 332, 680, 14); fillStroke(ctx, '#e8eef8', 3);
  text(ctx, '02:00', 0, -290, 40, '#2a2f3a', 'transparent', 0, 'Poppins', 700);
  rrect(ctx, -146, -230, 292, 180, 18); fillStroke(ctx, '#fff', 5); text(ctx, 'ULASAN BARU', 0, -196, 24, '#7a4bc4', 'transparent', 0, 'Poppins', 700);
  text(ctx, 'Pocong magang minta nilai.', 0, -150, 17, '#2a2f3a', 'transparent', 0, 'Poppins', 700); text(ctx, 'Tolong kasih bintang lima, ya', 0, -112, 16, '#2a2f3a', 'transparent', 0, 'Poppins', 700);
  const ts = o.starsAt || []; for (let i = 0; i < 5; i++) { const k = backOut(clamp((t - (ts[i] == null ? 1e9 : ts[i])) / .35)); star5(ctx, -112 + i * 56, 40, 24 * (k > 0 ? k : .0001) + .001, 0, k > 0 ? '#ffd23a' : '#d8d8e0'); if (k <= 0) { star5(ctx, -112 + i * 56, 40, 24, 0, '#d8d8e0'); } }
  ctx.restore();
}
const POCONG_ITEMS = {
  pocong: (c, i, t, x, y, k) => pocongProp(c, x, y, (i.s || 1) * k * 1.4, t, { hop: i.hop, fall: i.fall != null ? (Array.isArray(i.fall) ? clamp(kf(t, i.fall)) : i.fall) : 0, tremble: i.tremble, f: i.f, face: i.face, blush: i.blush, glasses: i.glasses, look: i.look, tilt: i.tilt, ph: i.ph }),
  desk: (c, i, t, x, y, k) => deskProp(c, x, y, (i.s || 1) * k, t, {}),
  notif: (c, i, t, x, y, k) => notifPhone(c, x, y, (i.s || 1) * k, t, { starsAt: i.starsAt }),
};
