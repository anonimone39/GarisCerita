#!/usr/bin/env python3
"""kapal_build.py: bangun folder kapal-kayu dari scripts/kapal/spec.py"""
import os, shutil, importlib.util
ROOT = '/home/user/GarisCerita'; A = f'{ROOT}/scripts/kapal'; K = f'{ROOT}/scripts/kopi'; Y = f'{ROOT}/scripts/ayam'; SW = f'{ROOT}/scripts/jejak-sawit'; D = f'{ROOT}/kapal-kayu'
spec = importlib.util.spec_from_file_location('build', f'{SW}/build.py'); B = importlib.util.module_from_spec(spec); spec.loader.exec_module(B)
B.part_dir = lambda _: D
shutil.copy(f'{K}/env_kopi.js', D + '/web/env_kopi.js'); shutil.copy(f'{Y}/env_ayam.js', D + '/web/env_ayam.js'); shutil.copy(f'{A}/env_kapal.js', D + '/web/env_kapal.js')
idx = open(D + '/web/index.html').read()
if 'env_ayam.js' not in idx: idx = idx.replace('<script src="env_kopi.js"></script>', '<script src="env_kopi.js"></script><script src="env_ayam.js"></script>')
if 'env_kapal.js' not in idx: idx = idx.replace('<script src="env_ayam.js"></script>', '<script src="env_ayam.js"></script><script src="env_kapal.js"></script>')
open(D + '/web/index.html', 'w').write(idx)
eng = open(f'{Y}/engine.js').read() + "\nObject.assign(ITEM, KAPAL_ITEMS);\n"
open(D + '/web/shots.js', 'w').write(open(f'{SW}/head.js').read() + '\n' + eng)
B.scenes(1, f'{A}/spec.py')
