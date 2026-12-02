// ---------- props for the bakso history video ----------
function meatball(ctx, x, y, r, col = '#b8916a', o = {}) {
  ctx.save(); ctx.translate(x, y);
  circle(ctx, 0, 0, r); fillStroke(ctx, col, 5);
  ctx.save(); circle(ctx, 0, 0, r); ctx.clip(); ctx.fillStyle = 'rgba(0,0,0,.14)'; circle(ctx, r * .3, r * .35, r); ctx.fill();
  if (o.urat) { ctx.strokeStyle = 'rgba(255,240,220,.75)'; ctx.lineWidth = r * .09; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-r, -r * .6 + i * r * .4); ctx.quadraticCurveTo(0, -r * .3 + i * r * .4, r, -r * .5 + i * r * .4); ctx.stroke(); } }
  if (o.dots) { ctx.fillStyle = 'rgba(80,40,10,.3)'; const R = rng(9); for (let i = 0; i < 9; i++) { circle(ctx, (R() - .5) * r * 1.5, (R() - .5) * r * 1.5, r * .07); ctx.fill(); } }
  ctx.restore();
  ellipse(ctx, -r * .35, -r * .38, r * .22, r * .12, -.6); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fill();
  ctx.restore();
}
function noodles(ctx, x, y, w, t) { ctx.save(); ctx.translate(x, y); ctx.lineCap = 'round'; for (let i = 0; i < 9; i++) { ctx.beginPath(); for (let X = -w / 2; X <= w / 2; X += 10) { const Y = Math.sin(X * .08 + i + t * 1.5) * 8 + (i - 4) * 5; X === -w / 2 ? ctx.moveTo(X, Y) : ctx.lineTo(X, Y); } ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = '#f2d36a'; ctx.stroke(); } ctx.restore(); }
function baksoBowl(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 8, 190, 24); ctx.fillStyle = 'rgba(0,0,0,.16)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-170, -110); ctx.lineTo(170, -110); ctx.quadraticCurveTo(150, 20, 0, 24); ctx.quadraticCurveTo(-150, 20, -170, -110); ctx.closePath(); fillStroke(ctx, o.bowl || '#f6f1e8', 7);
  rrect(ctx, -60, 18, 120, 18, 8); fillStroke(ctx, o.bowl || '#f6f1e8', 5);
  ellipse(ctx, 0, -110, 170, 36); fillStroke(ctx, o.broth || '#e8b95a', 6);
  if (o.noodle !== false) noodles(ctx, 0, -116, 200, t);
  const balls = o.balls == null ? 4 : o.balls; const pos = [[-80, -124], [10, -136], [92, -122], [-20, -108], [60, -100]];
  for (let i = 0; i < balls; i++) meatball(ctx, pos[i][0], pos[i][1], 36, '#b8916a', { dots: 1 });
  if (o.tofu) for (const [tx, ty] of [[-120, -104], [128, -104]]) { rrect(ctx, tx - 22, ty - 18, 44, 36, 6); fillStroke(ctx, '#e8c070', 4); }
  for (let i = 0; i < 6; i++) { circle(ctx, -90 + i * 36, -96 + (i % 2) * 6, 7); fillStroke(ctx, '#3fa35b', 3); }
  if (o.sambal) { ellipse(ctx, 130, -112, 26, 12); fillStroke(ctx, '#d92b1c', 4); }
  if (o.steam !== false) steam(ctx, 0, -170, t, 1.4);
  ctx.restore();
}
function cartProp(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 6, 250, 20); ctx.fillStyle = 'rgba(0,0,0,.16)'; ctx.fill();
  for (const wx of [-130, 130]) { circle(ctx, wx, -50, 50); fillStroke(ctx, '#3a3f4a', 7); circle(ctx, wx, -50, 14); fillStroke(ctx, '#9aa0aa', 4); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + t * 0; line(ctx, wx + Math.cos(a) * 14, -50 + Math.sin(a) * 14, wx + Math.cos(a) * 44, -50 + Math.sin(a) * 44, 3, '#9aa0aa'); } }
  rrect(ctx, -230, -230, 460, 150, 12); fillStroke(ctx, '#d8452f', 7);
  rrect(ctx, -200, -330, 200, 100, 8); fillStroke(ctx, '#bfe4f4', 6);
  rrect(ctx, 0, -330, 200, 100, 8); fillStroke(ctx, '#bfe4f4', 6);
  rrect(ctx, -230, -250, 460, 26, 8); fillStroke(ctx, '#f6f1e8', 5);
  rrect(ctx, -90, -216, 180, 56, 12); fillStroke(ctx, '#f2c230', 5); text(ctx, 'BAKSO', 0, -188, 36, '#3a2418', 'transparent', 0, 'Poppins', 700);
  for (let i = 0; i < 5; i++) meatball(ctx, -150 + i * 75, -300, 22, '#b8916a');
  rrect(ctx, 140, -400, 90, 70, 12); fillStroke(ctx, '#9aa0aa', 6); steam(ctx, 185, -410, t, 1.0, 2);
  ctx.beginPath(); ctx.moveTo(-250, -230); ctx.lineTo(-330, -330); ctx.lineTo(-300, -330); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}
function cowHead(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 70, -120); ctx.quadraticCurveTo(sx * 130, -150, sx * 110, -190); ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 8; ctx.strokeStyle = '#f2ead2'; ctx.stroke(); ellipse(ctx, sx * 105, -70, 40, 24, sx * .4); fillStroke(ctx, '#f6f1e8', 6); } ellipse(ctx, 0, 0, 105, 120); fillStroke(ctx, '#f6f1e8', 7); circle(ctx, -55, -60, 38); fillStroke(ctx, '#3a2418', 5); ellipse(ctx, 0, 62, 70, 46); fillStroke(ctx, '#f0b8b0', 6); for (const sx of [-1, 1]) { circle(ctx, sx * 26, 62, 9); ctx.fillStyle = INK; ctx.fill(); circle(ctx, sx * 46, -30, 11); ctx.fillStyle = INK; ctx.fill(); } ctx.restore(); }
function pigHead(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 50, -100); ctx.lineTo(sx * 118, -150); ctx.lineTo(sx * 118, -50); ctx.closePath(); fillStroke(ctx, '#f2a0a8', 6); } ellipse(ctx, 0, 0, 110, 100); fillStroke(ctx, '#f6b0b8', 7); ellipse(ctx, 0, 30, 55, 38); fillStroke(ctx, '#f08a98', 6); for (const sx of [-1, 1]) { circle(ctx, sx * 18, 30, 8); ctx.fillStyle = INK; ctx.fill(); circle(ctx, sx * 46, -24, 11); ctx.fillStyle = INK; ctx.fill(); } ctx.restore(); }
function fishProp(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y + Math.sin(t * 3) * 6); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(90, 0); ctx.lineTo(150, -50); ctx.lineTo(150, 50); ctx.closePath(); fillStroke(ctx, '#5aa0d8', 6); ellipse(ctx, 0, 0, 100, 56); fillStroke(ctx, '#7ac0f0', 6); circle(ctx, -50, -10, 9); ctx.fillStyle = INK; ctx.fill(); ellipse(ctx, -20, 12, 40, 12, .2); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fill(); ctx.restore(); }
function ballVariant(ctx, x, y, s, t, kind, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * backOut(clamp(a)), s * backOut(clamp(a)));
  if (kind === 'urat') meatball(ctx, 0, 0, 80, '#a8805a', { urat: 1 });
  else if (kind === 'telur') { meatball(ctx, 0, 0, 80, '#b8916a'); ctx.save(); circle(ctx, 0, 0, 74); ctx.clip(); ellipse(ctx, 0, 0, 40, 50); fillStroke(ctx, '#fbf3e0', 5); circle(ctx, 0, 0, 22); fillStroke(ctx, '#f2b52a', 4); ctx.restore(); }
  else if (kind === 'goreng') { meatball(ctx, 0, 0, 80, '#d49a3a', { dots: 1 }); ctx.save(); circle(ctx, 0, 0, 74); ctx.clip(); ctx.fillStyle = 'rgba(120,60,0,.25)'; for (let i = 0; i < 12; i++) { const R = rng(i + 4); circle(ctx, (R() - .5) * 120, (R() - .5) * 120, 8); ctx.fill(); } ctx.restore(); }
  else if (kind === 'aci') { for (const [bx, by] of [[-36, 12], [34, 18], [0, -30]]) meatball(ctx, bx, by, 34, '#f4f0e6'); ellipse(ctx, 0, 54, 70, 16); fillStroke(ctx, '#d92b1c', 4); }
  else if (kind === 'beranak') { meatball(ctx, 0, 0, 96, '#b8916a'); ctx.save(); circle(ctx, 0, 0, 90); ctx.clip(); ellipse(ctx, 0, 0, 62, 62); fillStroke(ctx, '#f0d9a8', 5); for (const [bx, by] of [[-24, -14], [22, -18], [0, 22]]) meatball(ctx, bx, by, 18, '#b8916a'); ctx.restore(); }
  ctx.restore();
}
function usFlag(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line(ctx, -150, 120, -150, -170, 10, INK); line(ctx, -150, 120, -150, -170, 5, '#c8c8d0'); const w = 280, h = 170; ctx.beginPath(); for (let i = 0; i <= 10; i++) { const X = -146 + i * w / 10; const wv = Math.sin(t * 5 + i * .7) * 6 * (i / 10); i ? ctx.lineTo(X, -166 + wv) : ctx.moveTo(X, -166); } for (let i = 10; i >= 0; i--) ctx.lineTo(-146 + i * w / 10, -166 + h + Math.sin(t * 5 + i * .7) * 6 * (i / 10)); ctx.closePath(); ctx.save(); ctx.clip(); ctx.fillStyle = '#fff'; ctx.fillRect(-150, -170, 300, 180); ctx.fillStyle = '#d92b1c'; for (let i = 0; i < 7; i++) ctx.fillRect(-150, -166 + i * 26, 300, 13); ctx.fillStyle = '#2a3f8f'; ctx.fillRect(-150, -170, 120, 92); ctx.fillStyle = '#fff'; for (let i = 0; i < 12; i++) { circle(ctx, -136 + (i % 4) * 28, -154 + Math.floor(i / 4) * 26, 4); ctx.fill(); } ctx.restore(); ctx.beginPath(); ctx.rect(-146, -166, w, h); ctx.lineWidth = 0; ctx.restore(); }
function scrollText(ctx, x, y, s, label) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -300, -170, 600, 340, 16); fillStroke(ctx, '#f3e3b8', 7); for (const sx of [-1, 1]) { rrect(ctx, sx * 300 - 14, -190, 28, 380, 14); fillStroke(ctx, '#b0703a', 6); } text(ctx, label, 0, 0, 96, '#7a3a14', 'transparent', 0, 'Poppins', 700); ctx.restore(); }
const BAKSO_ITEMS = {
  bowl: (c, i, t, x, y, k) => baksoBowl(c, x, y, (i.s || 1) * k, t, { broth: i.broth, bowl: i.bowl, tofu: i.tofu, sambal: i.sambal, noodle: i.noodle, balls: i.balls, steam: i.steam }),
  cart: (c, i, t, x, y, k) => cartProp(c, x, y, (i.s || 1) * k, t),
  cow: (c, i, t, x, y, k) => cowHead(c, x, y, (i.s || 1) * k, t),
  pig: (c, i, t, x, y, k) => pigHead(c, x, y, (i.s || 1) * k, t),
  fish: (c, i, t, x, y, k) => fishProp(c, x, y, (i.s || 1) * k, t),
  ballv: (c, i, t, x, y, k) => { ballVariant(c, x, y, (i.s || 1), t, i.kind, k); if (k > .8) { c.save(); c.translate(x, y + 120 * (i.s || 1)); text(c, i.label || '', 0, 0, 38, '#fff', INK, 8, 'Poppins', 700); c.restore(); } },
  usflag: (c, i, t, x, y, k) => usFlag(c, x, y, (i.s || 1) * k, t),
  scrolltxt: (c, i, t, x, y, k) => scrollText(c, x, y, (i.s || 1) * k, i.label || ''),
  ball: (c, i, t, x, y, k) => meatball(c, x, y, (i.r || 40) * k, '#b8916a', { dots: 1 }),
};
