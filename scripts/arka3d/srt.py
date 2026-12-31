#!/usr/bin/env python3
"""buat SRT dari data.js (waktu mengikuti suara)"""
import json, re, pathlib
H = pathlib.Path(__file__).parent; d = (H / 'data.js').read_text()
B = json.loads(re.search(r'const BARIS=(.*?);\nconst ADEGAN', d, re.S).group(1))
f = lambda t: f'{int(t//3600):02}:{int(t%3600//60):02}:{int(t%60):02},{int(t*1000)%1000:03}'
(H / 'lapak-arka-ep1.srt').write_text('\n'.join(f"{i}\n{f(b['s'])} --> {f(b['e'])}\n{b['teks']}\n" for i, b in enumerate(B.values(), 1)), encoding='utf-8')
