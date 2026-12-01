import json
LINES = json.load(open('/home/user/GarisCerita/sejarah-ayam-part2/script.json'))
END_CARD = 75.0
HK = lambda a, b, t0: [[a, 380, 92, t0 + .1, '#ffd23a', 1, t0 + 3.0], [b, 505, 92, t0 + .45, '#ffffff', 1, t0 + 3.0]]
def MP(cam, **k): return dict(cam=cam, **k)
H = lambda x, y, kind, s=1.2, at=None, **k: dict(k='hen', x=x, y=y, kind=kind, s=s, **({'at': at} if at is not None else {}), **k)
R = lambda pts, t0, d, w=14: [pts, t0, d, '#ffd23a', True, None, None, w]
SCENES = [
 dict(s=0, e=6.78, tr='whip', m='bright', bg=dict(k='map'), map=MP([[0, 600, 215, .72], [6.7, 600, 215, .8]],
  routes=[R([[760, 235], [650, 200], [570, 110], [510, 95]], 3.6, 1.6), R([[760, 235], [690, 270], [600, 270]], 4.1, 1.4), R([[760, 235], [830, 150], [880, 100]], 4.6, 1.2), R([[510, 95], [400, 150], [300, 200]], 5.9, 0.8)],
  pins=[[760, 235, '', '#e0392f', .3, 1.1]]),
  kin=HK('AYAM HUTAN', 'KELILING DUNIA!', 0), tags=[['HAMPIR DI SELURUH DUNIA', 540, 330, '#2f63c9', 5.24, 36]]),
 dict(s=6.78, e=14.88, tr='whip', m='calm', bg=dict(k='sea', hor=900),
  items=[dict(k='ship', kind='colon', x=250, y=1050, s=1.0, m=[820, 1050, 7.0, 14.5]), dict(k='hen', x=330, y=1000, kind='hen', s=.6, m=[900, 1000, 7.0, 14.5])],
  chars=[dict(c='ARAB', x=250, y=1800, s=430, fc='happy', a='wave'), dict(c='SAIL', x=820, y=1800, s=430, f=-1, fc='smile', a='point')],
  tags=[['IKUT PERJALANAN MANUSIA', 540, 330, '#2f63c9', 8.86, 36], ['PEDAGANG', 540, 450, '#e07a1a', 11.12, 42], ['PELAUT', 540, 570, '#3fa35b', 12.08, 42]]),
 dict(s=14.88, e=25.69, tr='whip', m='bright', bg=dict(k='map'), map=MP([[14.88, 700, 200, 1.4], [25.6, 700, 200, 1.5]],
  pins=[[790, 175, '', '#e0392f', 21.54, .8], [700, 232, '', '#e07a1a', 23.03, .8], [625, 170, '', '#7a4bc4', 24.55, .8]]),
  kin=[['MILENIUM KEDUA SM', 330, 70, 15.49, '#ffd23a', 1, 20.8]], tags=[['TIONGKOK TENGAH', 540, 330, '#e0392f', 21.93, 38], ['ASIA SELATAN', 540, 450, '#e07a1a', 23.36, 42], ['MESOPOTAMIA', 540, 570, '#7a4bc4', 24.55, 42]]),
 dict(s=25.69, e=29.59, tr='whip', m='bright', bg=dict(k='map'), map=MP([[25.69, 590, 210, 1.1], [29.5, 565, 205, 1.2]],
  routes=[R([[625, 170], [570, 120], [510, 95]], 27.4, 1.0), R([[625, 170], [600, 230], [560, 260]], 28.5, 0.9)],
  pins=[[625, 170, '', '#7a4bc4', 25.8, .8], [510, 95, '', '#2f63c9', 28.13, .8], [560, 260, '', '#e07a1a', 28.73, .8]]),
  tags=[['EROPA', 540, 330, '#2f63c9', 28.13, 44], ['AFRIKA', 540, 450, '#e07a1a', 28.73, 44]]),
 dict(s=29.59, e=37.41, tr='whip', m='calm', bg=dict(k='farm'),
  items=[H(200, 1740, 'jungle', 1.2, at=30.4, peck=1), H(540, 1760, 'hen', 1.2, at=32.9, peck=1, ph=1), H(880, 1740, 'white', 1.2, at=35.1, f=-1, peck=1, ph=2)],
  tags=[['TIDAK SEKALIGUS', 540, 330, '#e0392f', 31.80, 44], ['WAKTU BERBEDA', 540, 450, '#7a4bc4', 34.44, 40], ['SEJARAH BERBEDA', 540, 570, '#2f8f5b', 36.59, 40]]),
 dict(s=37.41, e=39.33, tr='whip', m='bright', bg=dict(k='nus'), glow=[37.6, 38.6],
  items=[dict(k='q', x=540, y=700, s=1.6, at=38.27)], tags=[['INDONESIA?', 540, 330, '#e0392f', 38.27, 50]]),
 dict(s=39.33, e=44.7, tr='whip', m='bright', bg=dict(k='nus'), glow=[39.4, 40.6],
  items=[dict(k='pin', x=700, y=1215, label='FLORES', col='#e0392f', at=43.1, sc=.8)], tags=[['KEPULAUAN ASIA TENGGARA', 540, 330, '#2f8f5b', 41.19, 36]]),
 dict(s=44.7, e=53.13, tr='whip', m='calm', bg=dict(k='farm', g0='#d8b87a', g1='#b08850'),
  items=[dict(k='hole', x=720, y=1560, s=1.5, planted=0), dict(k='sparkle', x=720, y=1380, s=60, at=48.5)],
  chars=[dict(c='SCI', x=330, y=1800, s=440, fc='happy', a='work')],
  kin=[['2.250 TAHUN LALU', 470, 84, 50.75, '#ffd23a']], tags=[['GUA LIANG BUA', 540, 330, '#7a4bc4', 45.98, 42], ['FLORES', 540, 450, '#e0392f', 46.98, 44]]),
 dict(s=53.13, e=57.73, tr='whip', m='calm', bg=dict(k='farm'),
  items=[dict(k='house', x=800, y=1330, s=.9), H(430, 1750, 'brown', 1.4, walk=1)],
  chars=[dict(c='LOCAL', x=180, y=1800, s=420, fc='smile', a='idle')], tags=[['SEMAKIN DEKAT', 540, 330, '#3fa35b', 54.64, 44], ['DENGAN MASYARAKAT', 540, 450, '#e07a1a', 56.05, 38]]),
 dict(s=57.73, e=61.48, tr='whip', m='calm', bg=dict(k='farm'),
  items=[dict(k='house', x=820, y=1330, s=.9), H(330, 1750, 'hen', 1.2, peck=1), H(560, 1760, 'white', 1.0, peck=1, ph=1.5)],
  chars=[dict(c='IBU', x=950, y=1800, s=400, f=-1, fc='happy', a='idle')], tags=[['HALAMAN RUMAH', 540, 330, '#3fa35b', 58.43, 44], ['TRADISI', 540, 450, '#7a4bc4', 60.44, 46]]),
 dict(s=61.48, e=63.3, tr='whip', m='bright', bg=dict(k='rays', a='#ffe0a0', b='#c4521a'),
  items=[dict(k='leg', x=380, y=1000, s=1.6, at=61.8, r=-.4), dict(k='soup', x=760, y=1150, s=1.1, at=62.0)], tags=[['SUMBER MAKANAN', 540, 330, '#e0392f', 62.48, 42]]),
 dict(s=63.3, e=68.15, tr='whip', m='triumph', bg=dict(k='farm'),
  items=[H(200, 1740, 'jungle', 1.2, peck=1), H(540, 1760, 'white', 1.3, peck=1, ph=1), H(880, 1740, 'brown', 1.2, f=-1, peck=1, ph=2), dict(k='sparkle', x=540, y=1150, s=70, at=66.1)],
  tags=[['HEWAN DOMESTIK', 540, 330, '#3fa35b', 66.11, 44], ['PALING DIKENAL', 540, 450, '#e0392f', 66.94, 44]]),
 dict(s=68.15, e=83, tr='cut', m='tense', bg=dict(k='farm', top='#5a6a9a', bot='#c8b8d8'),
  items=[H(540, 1740, 'jungle', 1.7, peck=1), dict(k='q', x=250, y=1050, s=1.2, at=69.5), dict(k='q', x=830, y=1000, s=1.4, at=70.0)],
  kin=[['TIDAK UNTUK DIMAKAN?', 450, 66, 72.92, '#ffd23a']], tags=[['TAHUKAH KAMU?', 540, 330, '#7a4bc4', 69.08, 44]], pill=['Bersambung ke Part 3', 75.0, 1620]),
]
