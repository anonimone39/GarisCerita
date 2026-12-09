// logo besar untuk kartu penutup subscribe
function logoBig(ctx, x, y, s, t, a = 1) { const im = document.getElementById('wm'); if (!im || !im.complete || !im.naturalWidth) return; const w = 520 * s, h = w * im.naturalHeight / im.naturalWidth, bob = Math.sin(t * 3) * 8; ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(x, y + bob); ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8; ctx.drawImage(im, -w / 2, -h / 2, w, h); ctx.restore(); }
const OUTRO_ITEMS = { logoimg: (c, i, t, x, y, k) => logoBig(c, x, y, (i.s || 1) * k, t) };
