#!/usr/bin/env python3
"""CITY=<nama> python3 kota_build.py"""
import os, shutil, importlib.util
ROOT = '/home/user/GarisCerita'; CITY = os.environ['CITY']; A = f'{ROOT}/scripts/kota'; D = f'{ROOT}/kota-{CITY}'; SW = f'{ROOT}/scripts/jejak-sawit'; M = f'{ROOT}/scripts/maq'
spec = importlib.util.spec_from_file_location('build', f'{SW}/build.py'); B = importlib.util.module_from_spec(spec); spec.loader.exec_module(B)
B.part_dir = lambda _: D
base = [('kopi', 'env_kopi.js'), ('ayam', 'env_ayam.js'), ('maq', 'env_race.js'), ('kapal', 'env_kapal.js'), ('air', 'env_air.js'), ('tisu', 'env_tisu.js'), ('batik', 'env_batik.js'), ('kota', 'env_kota.js')]
for d, n in base: shutil.copy(f'{ROOT}/scripts/{d}/{n}', f'{D}/web/{n}')
idx = open(D + '/web/index.html').read()
prev = 'env_air.js'
for n in ('env_tisu.js', 'env_batik.js', 'env_kota.js'):
    if n not in idx: idx = idx.replace(f'<script src="{prev}"></script>', f'<script src="{prev}"></script><script src="{n}"></script>')
    prev = n
open(D + '/web/index.html', 'w').write(idx)
eng = open(f'{M}/engine.js').read() + ''.join(f"\nObject.assign(ITEM, {x}_ITEMS);" for x in ('KAPAL', 'AIR', 'TISU', 'BATIK', 'KOTA')) + '\n'
open(D + '/web/shots.js', 'w').write(open(f'{SW}/head.js').read() + '\n' + eng)
B.scenes(1, f'{A}/spec.py')
