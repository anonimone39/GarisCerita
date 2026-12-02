#!/usr/bin/env python3
import os, shutil, importlib.util
ROOT = '/home/user/GarisCerita'; A = f'{ROOT}/scripts/bakso'; K = f'{ROOT}/scripts/kopi'; Y = f'{ROOT}/scripts/ayam'; Z = f'{ROOT}/scripts/kapal'; SW = f'{ROOT}/scripts/jejak-sawit'; D = f'{ROOT}/bakso'
spec = importlib.util.spec_from_file_location('build', f'{SW}/build.py'); B = importlib.util.module_from_spec(spec); spec.loader.exec_module(B)
B.part_dir = lambda _: D
for src, name in ((f'{K}/env_kopi.js', 'env_kopi.js'), (f'{Y}/env_ayam.js', 'env_ayam.js'), (f'{Z}/env_kapal.js', 'env_kapal.js'), (f'{A}/env_bakso.js', 'env_bakso.js')): shutil.copy(src, f'{D}/web/{name}')
idx = open(D + '/web/index.html').read()
for prev, new in (('env_kopi.js', 'env_ayam.js'), ('env_ayam.js', 'env_kapal.js'), ('env_kapal.js', 'env_bakso.js')):
    if new not in idx: idx = idx.replace(f'<script src="{prev}"></script>', f'<script src="{prev}"></script><script src="{new}"></script>')
open(D + '/web/index.html', 'w').write(idx)
eng = open(f'{Y}/engine.js').read() + "\nObject.assign(ITEM, KAPAL_ITEMS);\nObject.assign(ITEM, BAKSO_ITEMS);\n"
open(D + '/web/shots.js', 'w').write(open(f'{SW}/head.js').read() + '\n' + eng)
B.scenes(1, f'{A}/spec.py')
