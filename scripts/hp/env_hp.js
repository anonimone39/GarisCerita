// ---------- props for the mobile-phone history video ----------
function phoneDraw(ctx, x, y, s, t, o = {}) {
  const type = o.type || 'brick';
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  ellipse(ctx, 0, 8, 140, 16); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fill();
  if (type === 'brick') {
    rrect(ctx, -60, -560, 120, 540, 22); fillStroke(ctx, '#d9d4c4', 8);
    rrect(ctx, -22, -640, 44, 90, 10); fillStroke(ctx, '#3a3a40', 7);
    rrect(ctx, -44, -520, 88, 44, 8); fillStroke(ctx, '#7acb7a', 5); text(ctx, '3-4-1973', 0, -498, 16, '#1a3a1a', 'transparent', 0, 'Poppins', 700);
    for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) { circle(ctx, -32 + c * 32, -430 + r * 62, 13); fillStroke(ctx, '#f2efe4', 4); }
    rrect(ctx, -50, -120, 100, 60, 10); fillStroke(ctx, '#3a3a40', 5);
  } else if (type === 'candy') {
    rrect(ctx, -70, -440, 140, 430, 34); fillStroke(ctx, '#2f63c9', 8);
    rrect(ctx, -52, -400, 104, 100, 10); fillStroke(ctx, '#b6e6a0', 5);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { rrect(ctx, -50 + c * 36, -270 + r * 56, 30, 40, 10); fillStroke(ctx, '#e8edf8', 4); }
  } else if (type === 'simon') {
    rrect(ctx, -110, -380, 220, 360, 20); fillStroke(ctx, '#3a3d46', 8);
    rrect(ctx, -88, -350, 176, 220, 8); fillStroke(ctx, '#bfe6c4', 5);
    for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) { rrect(ctx, -76 + c * 54, -332 + r * 66, 46, 52, 8); fillStroke(ctx, ['#e0392f', '#f2b52a', '#2f63c9', '#2f9a3a', '#b0407a', '#ff7a2f'][r * 3 + c], 3); }
    rrect(ctx, -88, -110, 176, 70, 8); fillStroke(ctx, '#5a5f69', 5);
  } else {
    const w = type === 'iphone' ? 120 : 130, h = type === 'iphone' ? 480 : 520;
    rrect(ctx, -w, -h, w * 2, h, 36); fillStroke(ctx, '#1b1d24', 9);
    rrect(ctx, -w + 14, -h + 40, w * 2 - 28, h - 80, 12); fillStroke(ctx, type === 'iphone' ? '#5aa8ee' : '#7a8cff', 4);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { rrect(ctx, -w + 34 + c * 62, -h + 70 + r * 72, 48, 48, 12); fillStroke(ctx, ['#e0392f', '#f2b52a', '#2f9a3a', '#ffffff', '#b0407a', '#ff7a2f'][(r * 3 + c) % 6], 3); }
    circle(ctx, 0, -22, 11); fillStroke(ctx, '#3a3d46', 4);
  }
  if (o.waves) for (let i = 0; i < 3; i++) { const k = ((t * 1.2 + i * .33) % 1); ctx.save(); ctx.globalAlpha = 1 - k; ctx.beginPath(); ctx.arc(0, -640, 40 + k * 140, -2.4, -.74); ctx.lineWidth = 8; ctx.strokeStyle = '#ffd23a'; ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
function smsBubble(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -280, -130, 560, 130, 36); fillStroke(ctx, '#e8f6ff', 8);
  ctx.beginPath(); ctx.moveTo(-210, 0); ctx.lineTo(-250, 56); ctx.lineTo(-150, 0); ctx.closePath(); fillStroke(ctx, '#e8f6ff', 6);
  text(ctx, 'Merry Christmas', 0, -64, 56, '#1a3a6a', 'transparent', 0, 'Poppins', 700);
  ctx.restore();
}
const HP_ITEMS = {
  phone: (c, i, t, x, y, k) => phoneDraw(c, x, y, (i.s || 1) * k, t, { type: i.type, waves: i.waves, rot: i.rot }),
  sms: (c, i, t, x, y, k) => smsBubble(c, x, y, (i.s || 1) * k, t),
};
