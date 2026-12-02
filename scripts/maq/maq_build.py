#!/usr/bin/env python3
import os, shutil, importlib.util
ROOT = '/home/user/GarisCerita'; A = f'{ROOT}/scripts/maq'; K = f'{ROOT}/scripts/kopi'; Y = f'{ROOT}/scripts/ayam'; SW = f'{ROOT}/scripts/jejak-sawit'; D = f'{ROOT}/maqmaquen'
spec = importlib.util.spec_from_file_location('build', f'{SW}/build.py'); B = importlib.util.module_from_spec(spec); spec.loader.exec_module(B)
B.part_dir = lambda _: D
for src, name in ((f'{K}/env_kopi.js', 'env_kopi.js'), (f'{Y}/env_ayam.js', 'env_ayam.js'), (f'{A}/env_race.js', 'env_race.js')): shutil.copy(src, f'{D}/web/{name}')
idx = open(D + '/web/index.html').read()
for prev, new in (('env_kopi.js', 'env_ayam.js'), ('env_ayam.js', 'env_race.js')):
    if new not in idx: idx = idx.replace(f'<script src="{prev}"></script>', f'<script src="{prev}"></script><script src="{new}"></script>')
open(D + '/web/index.html', 'w').write(idx)
open(D + '/web/shots.js', 'w').write(open(f'{SW}/head.js').read() + '\n' + open(f'{A}/engine.js').read())
B.scenes(1, f'{A}/spec.py')
