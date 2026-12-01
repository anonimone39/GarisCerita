#!/usr/bin/env python3
"""kopi_build.py setup|scenes : bangun folder kopi-ep04 dengan engine Jejak Sawit + props kopi + watermark"""
import sys, os, shutil, importlib.util
ROOT = '/home/user/GarisCerita'; K = f'{ROOT}/scripts/kopi'; SW = f'{ROOT}/scripts/jejak-sawit'; D = f"{ROOT}/{os.environ.get('KD', 'kopi-ep04')}"
spec = importlib.util.spec_from_file_location('build', f'{SW}/build.py'); B = importlib.util.module_from_spec(spec); spec.loader.exec_module(B)
B.part_dir = lambda n: D
def setup():
    shutil.copy(f'{K}/env_kopi.js', D + '/web/env_kopi.js')
    idx = open(D + '/web/index.html').read()
    if 'env_kopi.js' not in idx: idx = idx.replace('<script src="env_sawit2.js"></script>', '<script src="env_sawit2.js"></script><script src="env_kopi.js"></script>')
    if 'scenes.js' not in idx: idx = idx.replace('<script src="shots.js"></script>', '<script src="scenes.js"></script><script src="shots.js"></script>')
    if 'id="wm"' not in idx: idx = idx.replace('<canvas id="c"></canvas>', '<canvas id="c"></canvas><img id="wm" src="logo.png" style="display:none">')
    open(D + '/web/index.html', 'w').write(idx)
    m = open(D + '/web/main.js').read()
    if 'drawWM' not in m:
        m = m.replace("  drawCaption(out, tNew);\n}", "  drawCaption(out, tNew);\n  drawWM(out);\n}")
        m += """
// watermark logo, top-left, fixed over every frame (above transitions, below nothing)
function drawWM(ctx) { const im = document.getElementById('wm'); if (!im || !im.complete || !im.naturalWidth) return; const w = 172, h = w * im.naturalHeight / im.naturalWidth; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = .96; ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; ctx.drawImage(im, 30, 34, w, h); ctx.restore(); }
"""
        open(D + '/web/main.js', 'w').write(m)
    open(D + '/web/shots.js', 'w').write(open(f'{SW}/head.js').read() + '\n' + open(f'{K}/engine.js').read())
    print('setup ok')
if sys.argv[1] == 'setup': setup()
else: setup(); B.scenes(1, f"{K}/{os.environ.get('SPEC', 'spec.py')}")
