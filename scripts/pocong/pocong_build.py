#!/usr/bin/env python3
import os, shutil, importlib.util
ROOT = '/home/user/GarisCerita'; A = f'{ROOT}/scripts/horor'; P = f'{ROOT}/scripts/pocong'; K = f'{ROOT}/scripts/kopi'; Y = f'{ROOT}/scripts/ayam'; M = f'{ROOT}/scripts/maq'; SW = f'{ROOT}/scripts/jejak-sawit'; D = f'{ROOT}/horor-pocong'
spec = importlib.util.spec_from_file_location('build', f'{SW}/build.py'); B = importlib.util.module_from_spec(spec); spec.loader.exec_module(B)
B.part_dir = lambda _: D
files = ((f'{K}/env_kopi.js', 'env_kopi.js'), (f'{Y}/env_ayam.js', 'env_ayam.js'), (f'{M}/env_race.js', 'env_race.js'), (f'{A}/env_horor.js', 'env_horor.js'), (f'{A}/env_horor2.js', 'env_horor2.js'), (f'{P}/env_pocong.js', 'env_pocong.js'))
for src, name in files: shutil.copy(src, f'{D}/web/{name}')
idx = open(D + '/web/index.html').read()
for prev, new in (('env_kopi.js', 'env_ayam.js'), ('env_ayam.js', 'env_race.js'), ('env_race.js', 'env_horor.js'), ('env_horor.js', 'env_horor2.js'), ('env_horor2.js', 'env_pocong.js')):
    if new not in idx: idx = idx.replace(f'<script src="{prev}"></script>', f'<script src="{prev}"></script><script src="{new}"></script>')
open(D + '/web/index.html', 'w').write(idx)
eng = open(f'{M}/engine.js').read() + "\nObject.assign(ITEM, HOROR_ITEMS);\nObject.assign(ITEM, HOROR2_ITEMS);\nObject.assign(ITEM, POCONG_ITEMS);\n"
eng = eng.replace("  else if (k === 'dusk')", "  else if (k === 'kos') kosRoomBG(ctx, t, cam, b);\n  else if (k === 'lorong') corridorBG(ctx, t, cam, b);\n  else if (k === 'kantor') officeBG(ctx, t, cam, b);\n  else if (k === 'dusk')", 1)
open(D + '/web/shots.js', 'w').write(open(f'{SW}/head.js').read() + '\n' + eng)
B.scenes(1, f'{P}/spec.py')
