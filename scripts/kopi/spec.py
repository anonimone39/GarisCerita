import json
LINES = json.load(open('/home/user/GarisCerita/kopi-ep04/script.json'))
END_CARD = 70.0
HK = lambda a, b, t0: [[a, 380, 92, t0 + .1, '#ffd23a', 1, t0 + 3.0], [b, 505, 92, t0 + .45, '#ffffff', 1, t0 + 3.0]]
def MP(cam, **k): return dict(cam=cam, **k)
SCENES = [
 # 1 hook
 dict(s=0, e=3.65, tr='whip', m='calm', bg=dict(k='room'),
  items=[dict(k='tableb', x0=520, x1=1060, y=1620), dict(k='cup', x=800, y=1640, s=.8, at=1.1)],
  chars=[dict(c='SCI', x=330, y=1790, s=480, fc='tired', a='idle', until=1.9), dict(c='SCI', x=330, y=1790, s=480, fc='happy', a='think', at=1.9)],
  kin=HK('KOPI PAGIMU', 'BERASAL DARI?', 0), tags=[['JUTAAN ORANG', 540, 700, '#e07a1a', 1.3, 40]]),
 # 2 map africa
 dict(s=3.65, e=7.84, tr='whip', m='bright', bg=dict(k='map'), map=MP([[3.65, 560, 190, 1.5], [7.8, 590, 215, 2.4]], arab=True,
  pins=[[588, 235, 'ETHIOPIA', '#2f8f5b', 7.0, 1.3]]),
  tags=[['JAUH SEBELUM KEDAI MODERN', 540, 330, '#7a4bc4', 6.0, 36]]),
 # 3 ethiopia highland
 dict(s=7.84, e=14.29, tr='whip', m='calm', bg=dict(k='highland'),
  items=[dict(k='ctree', x=760, y=1500, s=1.3), dict(k='ctree', x=980, y=1480, s=.9), dict(k='ctree', x=560, y=1470, s=.8, at=9.0)],
  chars=[dict(c='SCI', x=280, y=1790, s=460, fc='think', a='think')],
  kin=HK('ASAL MULA KOPI?', 'MASIH MISTERI!', 7.84),
  tags=[['DATARAN TINGGI', 540, 700, '#3fa35b', 9.47, 40], ['ETHIOPIA', 540, 820, '#e07a1a', 10.18, 44]],
  items2=[]),
 # 4 kaldi
 dict(s=14.29, e=20.85, tr='whip', m='calm', bg=dict(k='highland'),
  items=[dict(k='ctree', x=950, y=1470, s=1.0), dict(k='goat', x=640, y=1690, s=1.1, at=15.6, jump=1, ph=0), dict(k='goat', x=820, y=1760, s=.9, at=15.9, jump=1, ph=1.5, f=-1), dict(k='goat', x=470, y=1740, s=.8, at=16.2, jump=1, ph=3), dict(k='q', x=300, y=980, s=1.1, at=19.3)],
  chars=[dict(c='KALDI', x=210, y=1790, s=440, fc='wow', a='point', at=14.5)],
  tags=[['LEGENDA KALDI', 540, 700, '#e07a1a', 16.36, 44], ['BUKAN FAKTA PASTI', 540, 820, '#e0392f', 19.69, 40]]),
 # 5a yemen port
 dict(s=20.85, e=26.41, tr='whip', m='bright', bg=dict(k='port'),
  items=[dict(k='mortar', x=640, y=1750, s=1.0), dict(k='sackb', x=900, y=1760, s=.9, at=22.0)],
  chars=[dict(c='ARAB', x=330, y=1790, s=460, fc='happy', a='work')],
  kin=HK('KAPAN KOPI', 'JADI MINUMAN?', 20.85),
  tags=[['PELABUHAN MOKHA', 540, 700, '#2f63c9', 22.3, 38], ['YAMAN', 540, 820, '#e07a1a', 24.35, 44], ['ABAD KE-15', 540, 940, '#e0392f', 25.1, 44]]),
 # 5b sufi night
 dict(s=26.41, e=31.55, tr='whip', m='calm', bg=dict(k='night'),
  items=[dict(k='biara', x=540, y=1330, s=1.25), dict(k='lantern', x=110, y=640, s=1.1), dict(k='cup', x=545, y=1760, s=.8, at=28.2)],
  chars=[dict(c='SUFI', x=260, y=1800, s=440, fc='tired', a='idle', until=28.2), dict(c='SUFI', x=260, y=1800, s=440, fc='happy', a='cheer', at=28.2), dict(c='SUFI', x=830, y=1800, s=440, f=-1, fc='happy', a='hold')],
  tags=[['BIARA SUFI', 540, 330, '#3f8f9f', 27.31, 44], ['TETAP TERJAGA', 540, 450, '#e07a1a', 29.18, 42], ['BERDOA MALAM HARI', 540, 570, '#7a4bc4', 30.43, 38]]),
 # 6 map yemen-mekah-konstantinopel
 dict(s=31.55, e=38.83, tr='whip', m='bright', bg=dict(k='map'), map=MP([[31.55, 612, 165, 1.7], [38.8, 600, 150, 1.8]], arab=True,
  routes=[[[[636, 218], [628, 185]], 33.0, 1.1, '#ffd23a', False], [[[628, 185], [598, 150], [568, 98]], 35.1, 1.3, '#ffd23a', True]],
  pins=[[636, 218, '', '#e07a1a', 31.8, .9], [628, 185, '', '#2f8f5b', 34.14, .9], [568, 98, '', '#e0392f', 36.4, .9]]),
  kin=HK('KOPI MULAI', 'BERKELANA!', 31.55), tags=[['YAMAN', 540, 700, '#e07a1a', 31.75, 44], ['MEKAH - ABAD KE-15', 540, 820, '#2f8f5b', 34.14, 38], ['KONSTANTINOPEL - ABAD KE-16', 540, 940, '#e0392f', 36.4, 34]]),
 # 7 coffeehouse
 dict(s=38.83, e=45.37, tr='whip', m='bright', bg=dict(k='cafe'),
  items=[dict(k='tableb', x0=40, x1=1040, y=1600), dict(k='cup', x=260, y=1620, s=.5, at=39.4), dict(k='cup', x=540, y=1620, s=.5, at=39.6), dict(k='cup', x=820, y=1620, s=.5, at=39.8), dict(k='bulb', x=860, y=1050, s=1.2, at=44.45)],
  chars=[dict(c='TURK', x=200, y=1800, s=420, fc='happy', a='wave'), dict(c='SUFI', x=540, y=1810, s=420, fc='smile', a='hold'), dict(c='ARAB', x=880, y=1800, s=420, f=-1, fc='grin', a='think')],
  tags=[['KEDAI KOPI', 540, 330, '#e07a1a', 40.49, 44], ['BERKUMPUL', 540, 450, '#2f63c9', 41.67, 42], ['BERBINCANG', 540, 570, '#3fa35b', 42.63, 42], ['BERTUKAR GAGASAN', 540, 690, '#7a4bc4', 44.45, 40]]),
 # 8 map europe
 dict(s=45.37, e=51.44, tr='whip', m='bright', bg=dict(k='map'), map=MP([[45.37, 535, 100, 3.2], [51.4, 520, 100, 3.5]], arab=True,
  routes=[[[[568, 98], [548, 106]], 47.6, .9, '#ffd23a', False], [[[548, 106], [516, 114]], 48.7, .9, '#ffd23a', False], [[[516, 114], [488, 88]], 49.9, .9, '#ffd23a', True]],
  pins=[[568, 98, '', '#e0392f', 45.6, .6], [548, 106, '', '#2f8f5b', 48.21, .6], [516, 114, '', '#2f63c9', 49.10, .6], [488, 88, '', '#7a4bc4', 50.37, .6]]),
  kin=HK('KOPI', 'MENDUNIA!', 45.37), tags=[['BALKAN', 540, 700, '#2f8f5b', 48.21, 44], ['ITALIA', 540, 820, '#2f63c9', 49.10, 44], ['EROPA LAINNYA', 540, 940, '#7a4bc4', 50.37, 40]]),
 # 9 western europe cafe
 dict(s=51.44, e=55.49, tr='whip', m='bright', bg=dict(k='cafe', top='#cfe0f5', bot='#8fb4de', arch='#4a6fa5', floor='#6a4a3a'),
  items=[dict(k='tableb', x0=40, x1=1040, y=1600), dict(k='cal', x=540, y=1000, s=1.0, year='1600-an', at=51.84), dict(k='cup', x=380, y=1620, s=.5, at=53.0), dict(k='cup', x=700, y=1620, s=.5, at=53.2)],
  chars=[dict(c='EURO', x=230, y=1800, s=420, fc='happy', a='hold'), dict(c='EURO', x=850, y=1800, s=420, f=-1, fc='smile', a='wave')],
  tags=[['ABAD KE-17', 540, 330, '#e0392f', 51.84, 44], ['KEDAI KOPI', 540, 450, '#e07a1a', 53.28, 44], ['EROPA BARAT', 540, 570, '#2f63c9', 54.6, 44]]),
 # 10 tropics plantations
 dict(s=55.49, e=60.34, tr='whip', m='bright', bg=dict(k='highland'),
  items=[dict(k='ctree', x=140 + i * 270, y=1560, s=.95) for i in range(4)] + [dict(k='cbasket', x=860, y=1780, s=1.0, at=57.2), dict(k='coins', n=12, at=59.06)],
  chars=[dict(c='FARM', x=470, y=1800, s=440, fc='happy', a='work')],
  tags=[['DITANAM DI TROPIS', 540, 330, '#3fa35b', 56.73, 40], ['PERMINTAAN DUNIA', 540, 450, '#e0392f', 59.06, 40]]),
 # 11 world map + barista
 dict(s=60.34, e=66.16, tr='whip', m='triumph', bg=dict(k='map'), map=MP([[60.34, 515, 235, .66], [66.1, 515, 235, .72]], arab=True, extra=True,
  routes=[[[[588, 235], [636, 218], [628, 185], [598, 150], [568, 98], [488, 88]], 61.0, 3.2, '#ffd23a', True, None, None, 18]],
  pins=[[588, 235, '', '#2f8f5b', 60.89, 1.2], [300, 320, '', '#e07a1a', 64.4, 1.2], [790, 300, '', '#e0392f', 64.9, 1.2]]),
  items=[dict(k='tableb', x0=560, x1=1040, y=1640), dict(k='cup', x=800, y=1650, s=1.0, at=62.0)],
  chars=[dict(c='BARISTA', x=330, y=1810, s=440, fc='happy', a='point')],
  kin=HK('DARI HUTAN', 'KE CANGKIRMU', 60.34), tags=[['ETHIOPIA', 540, 650, '#2f8f5b', 60.89, 44], ['MENGHUBUNGKAN DUNIA', 540, 480, '#7a4bc4', 63.71, 38]]),
 # 12 closing
 dict(s=66.16, e=76, tr='cut', m='calm', bg=dict(k='rays', a='#ffe0a0', b='#b5651d'),
  items=[dict(k='cup', x=540, y=1330, s=2.3, at=66.3), dict(k='sparkle', x=250, y=900, s=60, at=68.2), dict(k='sparkle', x=850, y=860, s=50, at=68.5), dict(k='sparkle', x=800, y=1250, s=45, at=68.8)],
  kin=[['SETIAP TEGUK', 380, 100, 67.05, '#ffd23a'], ['PUNYA CERITA', 515, 100, 68.08, '#ffffff']], pill=['Ikuti GarisCerita untuk episode berikutnya', 70.0, 1620]),
]
