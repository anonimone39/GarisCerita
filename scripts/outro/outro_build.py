#!/usr/bin/env python3
"""outro_build.py: bangun kartu penutup subscribe GarisCerita (folder outro/)"""
import os, shutil, importlib.util
ROOT = '/home/user/GarisCerita'; A = f'{ROOT}/scripts/outro'; T = f'{ROOT}/scripts/tisu'; K = f'{ROOT}/scripts/kopi'; Y = f'{ROOT}/scripts/ayam'; M = f'{ROOT}/scripts/maq'; Z = f'{ROOT}/scripts/kapal'; SW = f'{ROOT}/scripts/jejak-sawit'; D = f'{ROOT}/outro'
spec = importlib.util.spec_from_file_location('build', f'{SW}/build.py'); B = importlib.util.module_from_spec(spec); spec.loader.exec_module(B)
B.part_dir = lambda _: D
files = ((f'{K}/env_kopi.js', 'env_kopi.js'), (f'{Y}/env_ayam.js', 'env_ayam.js'), (f'{M}/env_race.js', 'env_race.js'), (f'{Z}/env_kapal.js', 'env_kapal.js'), (f'{T}/env_tisu.js', 'env_tisu.js'), (f'{A}/env_outro.js', 'env_outro.js'))
for src, name in files: shutil.copy(src, f'{D}/web/{name}')
idx = open(D + '/web/index.html').read()
order = ['env_kopi.js', 'env_ayam.js', 'env_race.js', 'env_kapal.js', 'env_tisu.js', 'env_outro.js']
for prev, new in zip(order, order[1:]):
    if new not in idx: idx = idx.replace(f'<script src="{prev}"></script>', f'<script src="{prev}"></script><script src="{new}"></script>')
open(D + '/web/index.html', 'w').write(idx)
eng = open(f'{M}/engine.js').read() + "\nObject.assign(ITEM, KAPAL_ITEMS);\nObject.assign(ITEM, TISU_ITEMS);\nObject.assign(ITEM, OUTRO_ITEMS);\n"
open(D + '/web/shots.js', 'w').write(open(f'{SW}/head.js').read() + '\n' + eng)
B.scenes(1, f'{A}/spec.py')
