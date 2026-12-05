#!/usr/bin/env python3
import os, shutil, importlib.util
ROOT = '/home/user/GarisCerita'; Mi = f'{ROOT}/scripts/mie'; K = f'{ROOT}/scripts/kopi'; Y = f'{ROOT}/scripts/ayam'; M = f'{ROOT}/scripts/maq'; Z = f'{ROOT}/scripts/kapal'; Ba = f'{ROOT}/scripts/bakso'; SW = f'{ROOT}/scripts/jejak-sawit'; D = f'{ROOT}/mie'
spec = importlib.util.spec_from_file_location('build', f'{SW}/build.py'); B = importlib.util.module_from_spec(spec); spec.loader.exec_module(B)
B.part_dir = lambda _: D
files = ((f'{K}/env_kopi.js', 'env_kopi.js'), (f'{Y}/env_ayam.js', 'env_ayam.js'), (f'{M}/env_race.js', 'env_race.js'), (f'{Z}/env_kapal.js', 'env_kapal.js'), (f'{Ba}/env_bakso.js', 'env_bakso.js'), (f'{Mi}/env_mie.js', 'env_mie.js'))
for src, name in files: shutil.copy(src, f'{D}/web/{name}')
idx = open(D + '/web/index.html').read()
order = ['env_kopi.js', 'env_ayam.js', 'env_race.js', 'env_kapal.js', 'env_bakso.js', 'env_mie.js']
for prev, new in zip(order, order[1:]):
    if new not in idx: idx = idx.replace(f'<script src="{prev}"></script>', f'<script src="{prev}"></script><script src="{new}"></script>')
open(D + '/web/index.html', 'w').write(idx)
eng = open(f'{M}/engine.js').read() + "\nObject.assign(ITEM, KAPAL_ITEMS);\nObject.assign(ITEM, BAKSO_ITEMS);\nObject.assign(ITEM, MIE_ITEMS);\nITEM.cup = MIE_ITEMS.cup;\nITEM.cupkopi = KOPI_ITEMS.cup;\n"
open(D + '/web/shots.js', 'w').write(open(f'{SW}/head.js').read() + '\n' + eng)
B.scenes(1, f'{Mi}/spec.py')
