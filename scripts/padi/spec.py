import json
LINES = json.load(open('/home/user/GarisCerita/padi/script.json'))
_W = json.load(open('/home/user/GarisCerita/padi/audio/words_new.json'))
S, E = {}, {}
for w in _W:
    l = w['line'] + 1; S.setdefault(l, w['s']); E[l] = w['e']
S[len(LINES) + 1] = 104.0
END_CARD = S[18] + 4.0
def TG(a, text, col, off, y, size=42): return [text, 540, y, col, round(S[a] + off, 2), size]
def HK(a, t1, t2, size=88): t0 = S[a]; return [[t1, 380, size, round(t0 + .1, 2), '#ffd23a', 1, round(t0 + 3.0, 2)], [t2, 505, size, round(t0 + .45, 2), '#ffffff', 1, round(t0 + 3.0, 2)]]
def sc(a, b, bg, items=(), chars=(), tags=(), kin=(), tr='whip', m='bright', **k): return dict(s=S[a], e=S[b + 1], tr=tr, m=m, bg=bg, items=list(items), chars=list(chars), tags=list(tags), kin=list(kin), **k)
def MP(cam, **k): return dict(cam=cam, **k)
PADI = lambda mode='field': dict(k='padi', mode=mode)
RICE = lambda x, y, s=1.2, at=None: dict(k='rice', x=x, y=y, s=s, **({'at': at} if at is not None else {}))
SACK = lambda x, y, s=1.0, at=None: dict(k='sack', x=x, y=y, s=s, **({'at': at} if at is not None else {}))
SCENES = [
 sc(1, 1, PADI('field'), [dict(k='rbowl', x=540, y=1400, s=1.6)], kin=HK(1, 'NASI KITA', '3.500 TAHUN!'), tags=[TG(1, 'DI TANAH INDONESIA', '#e07a1a', 3.8, 700, 40)]),
 sc(2, 3, dict(k='map'), [], kin=HK(2, 'PADI BUKAN', 'ASLI NUSANTARA') + [['9.000 TAHUN', 700, 110, round(S[3] + 1.4, 2), '#ffd23a', 1, round(S[4], 2)]], tags=[TG(3, 'LEMBAH YANGTZE', '#2f63c9', 3.2, 820), TG(3, 'TIONGKOK', '#e0392f', 4.4, 940)], map=MP([[S[2], 810, 190, 1.5], [S[4], 810, 190, 1.8]], pins=[[790, 190, '', '#e0392f', S[3] + 1.4, 1.0]])),
 sc(4, 4, dict(k='map'), [], tags=[TG(4, 'MENYEBAR KE SELATAN', '#2f63c9', .4, 330, 38), TG(4, 'PETANI & PELAUT', '#e07a1a', 2.4, 450)], map=MP([[S[4], 830, 250, 2.0], [S[5], 840, 260, 2.2]], routes=[[[[790, 190], [840, 215], [870, 255], [862, 310]], S[4] + .4, 3.2, '#ffd23a', True, None, None, 16]], pins=[[790, 190, '', '#e0392f', S[4] + .1, .9], [862, 310, '', '#3fa35b', S[4] + 3.6, .9]])),
 sc(5, 6, dict(k='farm', top='#ffd9a0', bot='#fff0c6', g0='#d8b87a', g1='#b08850'), [dict(k='hole', x=700, y=1650, s=1.4, planted=0), RICE(850, 1500, 1.4, S[6] + 1.6)], [dict(c='SCI', x=300, y=1810, s=440, fc='happy', a='work')], tags=[TG(5, 'MINANGA SIPAKKO', '#e0392f', 1.4, 700), TG(5, 'SULAWESI BARAT', '#2f63c9', 3.0, 820), TG(6, 'PADI DIBUDIDAYAKAN', '#3fa35b', .4, 940, 38)], kin=HK(5, 'TEMUAN TERTUA', 'SULAWESI BARAT') + [['3.500 TAHUN', 480, 110, round(S[6] + 3.6, 2), '#ffd23a', 1, round(S[7], 2)]], m='calm'),
 sc(7, 7, dict(k='farm', top='#ffd9a0', bot='#fff0c6', g0='#d8b87a', g1='#b08850'), [dict(k='sherd', x=540, y=1500, s=2.0)], tags=[TG(7, 'TEMBIKAR MIRIP', '#7a4bc4', 1.0, 330), TG(7, 'FILIPINA & TAIWAN', '#2f63c9', 3.4, 450), TG(7, 'DIDUGA AUSTRONESIA', '#e0392f', 6.0, 570)], m='calm'),
 sc(8, 9, PADI('terrace'), [], [dict(c='LOCAL', x=230, y=1810, s=420, fc='happy', a='work'), dict(c='IBU', x=820, y=1820, s=420, f=-1, fc='happy', a='cheer')], tags=[TG(9, 'MEMBUKA SAWAH', '#3fa35b', .2, 700), TG(9, 'TERASERING', '#e0a52a', 1.6, 820), TG(9, 'MENGATUR AIR BERSAMA', '#2f63c9', 3.4, 940, 38)], kin=HK(8, 'PADI JADI', 'PUSAT KEHIDUPAN')),
 sc(10, 10, PADI('terrace'), [dict(k='seal', x=800, y=1150, s=1.3, label='UNESCO', at=S[10] + 3.0)], [dict(c='LOCAL', x=230, y=1810, s=420, fc='smile', a='point')], tags=[TG(10, 'SUBAK BALI', '#e0392f', .4, 330), TG(10, 'DIAKUI UNESCO', '#2f63c9', 3.0, 450), TG(10, 'WARISAN DUNIA', '#e0a52a', 4.4, 570)], m='triumph'),
 sc(11, 11, PADI('dawn'), [RICE(150, 1700, 1.3), RICE(900, 1700, 1.3), RICE(300, 1760, 1.0), RICE(760, 1760, 1.0), dict(k='sparkle', x=540, y=900, s=70, at=S[11] + 1.5), dict(k='sparkle', x=300, y=1000, s=50, at=S[11] + 2.0), dict(k='sparkle', x=800, y=980, s=55, at=S[11] + 2.4)], [dict(c='ANCIENT2', x=540, y=1810, s=470, fc='smile', a='cheer')], tags=[TG(11, 'DEWI SRI', '#e0a52a', 1.2, 330), TG(11, 'DEWI PADI', '#3fa35b', 3.6, 450), TG(11, 'DIHORMATI DALAM RITUAL', '#7a4bc4', 5.2, 570, 36)], m='calm'),
 sc(12, 12, PADI('field'), [dict(k='cal', x=860, y=900, s=.7, year='1960-an', at=S[12] + 1.0)], [dict(c='FARM', x=230, y=1810, s=430, fc='smile', a='work'), dict(c='BOSS', x=620, y=1810, s=430, fc='smile', a='point')], tags=[TG(12, 'INTENSIFIKASI PADI', '#2f63c9', 3.4, 700, 40)], kin=HK(12, 'PROGRAM', 'BIMAS 1960-AN')),
 sc(13, 14, PADI('field'), [SACK(250, 1690, 1.0, S[13] + 1.4), SACK(420, 1710, .9, S[13] + 2.4), RICE(850, 1600, 1.6), dict(k='chart', x=540, y=1120, s=.9, t0=S[14] - .8)], tags=[TG(13, 'VARIETAS UNGGUL', '#3fa35b', .6, 330, 40), TG(13, 'PUPUK & PESTISIDA', '#e07a1a', 2.6, 450, 40), TG(14, 'PRODUKSI NAIK PESAT', '#e0392f', .1, 570, 38)]),
 sc(15, 16, PADI('field'), [dict(k='barn', x=540, y=1330, s=1.1, label='LUMBUNG PADI'), SACK(160, 1690, 1.0), SACK(300, 1720, .9), SACK(790, 1710, .9), SACK(930, 1690, 1.0), dict(k='cal', x=280, y=900, s=.7, year='1984', at=S[15] + 1.4), dict(k='trophy', x=840, y=1480, s=.9, at=S[15] + 2.8)], tags=[TG(15, 'SWASEMBADA BERAS', '#e0392f', 3.6, 700), TG(16, 'DULU PENGIMPOR BERAS', '#5a6a8a', .4, 820, 38), TG(16, 'KINI MENCUKUPI SENDIRI', '#3fa35b', 2.0, 940, 38)], kin=HK(15, 'SWASEMBADA', 'BERAS 1984'), m='triumph'),
 sc(17, 17, PADI('dawn'), [dict(k='rbowl', x=540, y=1450, s=1.5), RICE(130, 1700, 1.2), RICE(940, 1700, 1.2), dict(k='sparkle', x=540, y=850, s=60, at=S[17] + 3.0)], tags=[TG(17, 'DARI SEBUTIR BENIH', '#3fa35b', .5, 330, 40), TG(17, 'SEPIRING NASI', '#e0392f', 4.6, 450)], m='triumph'),
 sc(18, 18, PADI('field'), [dict(k='rbowl', x=280, y=1450, s=.95), dict(k='rbowl', x=800, y=1450, s=.95, col='#b8563a'), dict(k='sparkle', x=540, y=900, s=60, at=S[18] + 2.0)], kin=[['NASI PUTIH', 380, 92, round(S[18] + .5, 2), '#ffd23a'], ['ATAU NASI MERAH?', 505, 84, round(S[18] + 1.5, 2), '#ffffff']], pill=['Nasi putih atau nasi merah? Tulis di komentar!', round(END_CARD - .2, 1), 1620], tr='cut', m='calm'),
]
SCENES[-1]['e'] = S[18] + 9
