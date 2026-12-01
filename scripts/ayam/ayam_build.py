#!/usr/bin/env python3
"""ayam_build.py <n>: bangun sejarah-ayam-part<n> dari scripts/ayam/spec<n>.py (engine kopi + props ayam + watermark)"""
import sys, os, shutil, importlib.util
ROOT = '/home/user/GarisCerita'; A = f'{ROOT}/scripts/ayam'; K = f'{ROOT}/scripts/kopi'; SW = f'{ROOT}/scripts/jejak-sawit'
n = sys.argv[1]; D = f'{ROOT}/sejarah-ayam-part{n}'
spec = importlib.util.spec_from_file_location('build', f'{SW}/build.py'); B = importlib.util.module_from_spec(spec); spec.loader.exec_module(B)
B.part_dir = lambda _: D
if not os.path.exists(D + '/web'):
    os.makedirs(D + '/audio', exist_ok=True); shutil.copytree(f'{ROOT}/kopi-ep04/web', D + '/web')
    for f in ('words.js', 'warp.js', 'scenes.js'):
        p = f'{D}/web/{f}'
        if os.path.exists(p): os.remove(p)
    shutil.copy(f'{ROOT}/kopi-ep04/captions.json', D + '/captions.json')
shutil.copy(f'{K}/env_kopi.js', D + '/web/env_kopi.js'); shutil.copy(f'{A}/env_ayam.js', D + '/web/env_ayam.js')
idx = open(D + '/web/index.html').read()
if 'env_ayam.js' not in idx: idx = idx.replace('<script src="env_kopi.js"></script>', '<script src="env_kopi.js"></script><script src="env_ayam.js"></script>')
open(D + '/web/index.html', 'w').write(idx)
open(D + '/web/shots.js', 'w').write(open(f'{SW}/head.js').read() + '\n' + open(f'{A}/engine.js').read())
B.scenes(1, f'{A}/spec{n}.py')
