#!/usr/bin/env python3
import os, shutil, importlib.util
ROOT = '/home/user/GarisCerita'; A = f'{ROOT}/scripts/nasiuduk'; K = f'{ROOT}/scripts/kopi'; Y = f'{ROOT}/scripts/ayam'; M = f'{ROOT}/scripts/maq'; Z = f'{ROOT}/scripts/kapal'; AI = f'{ROOT}/scripts/air'; T = f'{ROOT}/scripts/tisu'; SW = f'{ROOT}/scripts/jejak-sawit'; D = f'{ROOT}/nasi-uduk'
spec = importlib.util.spec_from_file_location('build', f'{SW}/build.py'); B = importlib.util.module_from_spec(spec); spec.loader.exec_module(B)
B.part_dir = lambda _: D
files = ((f'{K}/env_kopi.js', 'env_kopi.js'), (f'{Y}/env_ayam.js', 'env_ayam.js'), (f'{M}/env_race.js', 'env_race.js'), (f'{Z}/env_kapal.js', 'env_kapal.js'), (f'{AI}/env_air.js', 'env_air.js'), (f'{T}/env_tisu.js', 'env_tisu.js'), (f'{A}/env_uduk.js', 'env_uduk.js'))
for src, name in files: shutil.copy(src, f'{D}/web/{name}')
idx = open(D + '/web/index.html').read()
prev = 'env_air.js'
for n in ('env_tisu.js', 'env_uduk.js'):
    if n not in idx: idx = idx.replace(f'<script src="{prev}"></script>', f'<script src="{prev}"></script><script src="{n}"></script>')
    prev = n
open(D + '/web/index.html', 'w').write(idx)
eng = open(f'{M}/engine.js').read() + "\nObject.assign(ITEM, KAPAL_ITEMS);\nObject.assign(ITEM, AIR_ITEMS);\nObject.assign(ITEM, TISU_ITEMS);\nObject.assign(ITEM, UDUK_ITEMS);\n"
eng = eng.replace("  else if (k === 'dusk')", "  else if (k === 'jalan') jalanBG(ctx, t, cam, b);\n  else if (k === 'dusk')", 1)
open(D + '/web/shots.js', 'w').write(open(f'{SW}/head.js').read() + '\n' + eng)
B.scenes(1, f'{A}/spec.py')
