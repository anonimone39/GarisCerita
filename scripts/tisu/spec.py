import json
LINES = json.load(open('/home/user/GarisCerita/tisu/script.json'))
_W = json.load(open('/home/user/GarisCerita/tisu/audio/words_new.json'))
S, E = {}, {}
for w in _W:
    l = w['line'] + 1; S.setdefault(l, w['s']); E[l] = w['e']
S[len(LINES) + 1] = 90.0
END_CARD = S[18] + 4.5
def TG(a, text, col, off, y, size=42): return [text, 540, y, col, round(S[a] + off, 2), size]
def HK(a, t1, t2, size=88): t0 = S[a]; return [[t1, 380, size, round(t0 + .1, 2), '#ffd23a', 1, round(t0 + 3.0, 2)], [t2, 505, size, round(t0 + .45, 2), '#ffffff', 1, round(t0 + 3.0, 2)]]
def sc(a, b, bg, items=(), chars=(), tags=(), kin=(), tr='whip', m='bright', **k): return dict(s=S[a], e=S[b + 1], tr=tr, m=m, bg=bg, items=list(items), chars=list(chars), tags=list(tags), kin=list(kin), **k)
def MP(cam, **k): return dict(cam=cam, **k)
SEPIA = dict(k='plain', a='#d8c8a8', b='#8a7650')
BLUE = dict(k='rays', a='#e8f4ff', b='#5a96c8')
WAR = dict(k='plain', a='#a89a78', b='#5a5038')
CAL = lambda x, y, yr, at, s=.7: dict(k='cal', x=x, y=y, s=s, year=yr, at=at)
SCENES = [
 sc(1, 2, BLUE, [dict(k='tbox', x=290, y=1500, s=1.1), dict(k='mask', x=800, y=1250, s=.85, at=S[2] + .6), dict(k='q', x=540, y=1000, s=1.6, at=S[2] + 1.0)], kin=HK(1, 'TISU & PERANG?', 'APA HUBUNGANNYA?', 80), tags=[TG(2, 'MASKER GAS?', '#e0392f', 1.6, 700)]),
 sc(3, 5, SEPIA, [dict(k='hanky', x=270, y=1350, s=1.4), dict(k='laundry', x=540, y=820, s=1.0, at=S[4] + .1), dict(k='tsheet', x=810, y=1400, s=1.1, at=S[5] + 1.4), dict(k='sparkle', x=810, y=1180, s=60, at=S[5] + 1.6)], [dict(c='SCI', x=540, y=1830, s=420, fc='think', a='think')], tags=[TG(3, 'SAPU TANGAN KAIN', '#7a4bc4', .8, 700), TG(4, 'DIPAKAI BERULANG', '#e07a1a', .3, 820), TG(4, 'LALU DICUCI', '#2f63c9', 1.7, 940), TG(5, 'BELUM ADA TISU', '#e0392f', .4, 330), TG(5, 'KERTAS SEKALI PAKAI', '#3fa35b', 1.6, 450, 38)], kin=HK(3, 'SEBELUM TISU', 'ADA SAPU TANGAN'), m='calm'),
 sc(6, 8, WAR, [dict(k='proll', x=270, y=1620, s=.9, at=S[7] + .2), dict(k='bandage', x=800, y=1650, s=1.0, at=S[8] + 1.0), dict(k='mask', x=540, y=1150, s=1.0, at=S[8] + 3.0)], tags=[TG(7, 'KIMBERLY-CLARK', '#2f63c9', .5, 330), TG(7, 'CELLUCOTTON', '#e07a1a', 2.4, 450), TG(8, 'MENURUT BEBERAPA SUMBER', '#5a6a8a', .3, 810, 30), TG(8, 'PEMBALUT LUKA', '#e0392f', 1.4, 570), TG(8, 'FILTER MASKER GAS', '#7a4bc4', 3.4, 690)], kin=HK(6, 'PERANG DUNIA I', 'BAHAN PENYERAP'), m='tense'),
 sc(9, 10, SEPIA, [dict(k='proll', x=540, y=1500, s=1.2), dict(k='q', x=250, y=1000, s=1.3, at=S[9] + 1.0), dict(k='bulb', x=830, y=1000, s=1.4, at=S[10] + 1.8)], tags=[TG(9, 'PERANG USAI', '#5a6a8a', .7, 700), TG(10, 'KEGUNAAN BARU', '#3fa35b', 1.2, 820)], kin=HK(9, 'BAHAN PERANG', 'DIKEMAS ULANG'), m='calm'),
 sc(11, 12, BLUE, [dict(k='tbox', x=540, y=1480, s=1.4), CAL(850, 920, '1924', S[11] + 1.0), dict(k='jar', x=230, y=1650, s=.9, at=S[12] + .6), dict(k='sparkle', x=300, y=1000, s=60, at=S[11] + 2.0)], [dict(c='IBU', x=880, y=1830, s=400, f=-1, fc='happy', a='wave', at=S[12])], tags=[TG(12, 'PEMBERSIH KRIM WAJAH', '#e0392f', 1.2, 700, 38)], kin=HK(11, 'KLEENEX', 'LAHIR 1924'), m='triumph'),
 sc(13, 14, BLUE, [dict(k='tsheet', x=540, y=1280, s=1.6), dict(k='tbox', x=830, y=1600, s=.8)], [dict(c='SCI', x=230, y=1830, s=440, fc='wow', a='think')], tags=[TG(13, 'DIPAKAI UNTUK HIDUNG', '#e07a1a', .5, 330, 40), TG(14, 'KABARNYA', '#5a6a8a', .2, 450, 38), TG(14, 'PEMASARAN BERUBAH', '#2f63c9', 1.4, 570), TG(14, 'SAPU TANGAN SEKALI PAKAI', '#e0392f', 3.2, 690, 36)]),
 sc(15, 16, dict(k='map'), [], kin=HK(15, 'TISU MENYEBAR', 'KE SELURUH DUNIA') + [], tags=[TG(16, 'KLEENEX', '#e0392f', .8, 700), TG(16, 'JADI SEBUTAN UMUM', '#3fa35b', 2.6, 820, 38)], map=MP([[S[15], 515, 235, .66], [S[17], 515, 235, .72]], extra=True, pins=[[230, 150, '', '#e0392f', S[15] + .6, 1.2], [510, 95, '', '#2f63c9', S[15] + 1.2, 1.2], [790, 180, '', '#e07a1a', S[15] + 1.8, 1.2], [820, 310, '', '#3fa35b', S[15] + 2.4, 1.2], [560, 260, '', '#7a4bc4', S[15] + 3.0, 1.2]]), m='triumph'),
 sc(17, 17, BLUE, [dict(k='tbox', x=540, y=1400, s=1.5), dict(k='sparkle', x=250, y=900, s=60, at=S[17] + 1.0), dict(k='sparkle', x=850, y=860, s=55, at=S[17] + 1.4)], tags=[TG(17, 'SEJARAH YANG PANJANG', '#2f63c9', .8, 330)], m='calm'),
 sc(18, 18, dict(k='rays', a='#ffe8a0', b='#e0392f'), [dict(k='subbtn', x=540, y=1150, s=1.6, t0=S[18] + 3.0), dict(k='tbox', x=250, y=1650, s=.7), dict(k='sparkle', x=850, y=860, s=55, at=S[18] + 3.4)], kin=[['SUBSCRIBE', 380, 100, round(S[18] + .5, 2), '#ffd23a'], ['GARISCERITA', 505, 92, round(S[18] + 1.1, 2), '#ffffff']], tags=[TG(18, 'NYALAKAN LONCENG', '#e0392f', 5.0, 700)], pill=['Subscribe GarisCerita untuk sejarah berikutnya!', round(END_CARD - .2, 1), 1620], tr='cut', m='triumph'),
]
SCENES[-1]['e'] = S[18] + 9
