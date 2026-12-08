import json
LINES = json.load(open('/home/user/GarisCerita/kereta-pertama/script.json'))
_W = json.load(open('/home/user/GarisCerita/kereta-pertama/audio/words_new.json'))
S, E = {}, {}
for w in _W:
    l = w['line'] + 1; S.setdefault(l, w['s']); E[l] = w['e']
S[len(LINES) + 1] = 96.0
END_CARD = S[14] + 4.5
def TG(a, text, col, off, y, size=42): return [text, 540, y, col, round(S[a] + off, 2), size]
def HK(a, t1, t2, size=88): t0 = S[a]; return [[t1, 380, size, round(t0 + .1, 2), '#ffd23a', 1, round(t0 + 3.0, 2)], [t2, 505, size, round(t0 + .45, 2), '#ffffff', 1, round(t0 + 3.0, 2)]]
def sc(a, b, bg, items=(), chars=(), tags=(), kin=(), tr='whip', m='bright', **k): return dict(s=S[a], e=S[b + 1], tr=tr, m=m, bg=bg, items=list(items), chars=list(chars), tags=list(tags), kin=list(kin), **k)
REL = lambda **k: dict(k='rel', **k)
LOCO = lambda x, y, s=1.0, **k: dict(k='loco', x=x, y=y, s=s, **k)
WAG = lambda x, y, s=1.0, **k: dict(k='wagon', x=x, y=y, s=s, **k)
CAL = lambda x, y, yr, at, s=.65: dict(k='cal', x=x, y=y, s=s, year=yr, at=at)
SCENES = [
 sc(1, 1, REL(spd=600), [LOCO(60, 1620, 1.0, m=[820, 1620, S[1], S[1] + 7.5]), CAL(260, 930, '1864', S[1] + 4.4), CAL(820, 930, '1867', S[1] + 6.2)], kin=HK(1, 'REL PERTAMA', 'DIBANGUN 1864'), tags=[TG(1, 'DENGAN CANGKUL', '#e07a1a', 3.6, 700), TG(1, 'TIGA TAHUN KEMUDIAN', '#2f63c9', 5.6, 820, 38)]),
 sc(2, 2, dict(k='farm', g0='#c9a064', g1='#a8803c'), [dict(k='oxcart', x=100, y=1650, s=1.0, m=[760, 1650, S[2], S[3]])], tags=[TG(2, 'ABAD KE-19', '#e0a52a', .2, 330), TG(2, 'HASIL BUMI PEDALAMAN JAWA', '#3fa35b', 1.8, 450, 34), TG(2, 'GEROBAK TARIKAN HEWAN', '#e07a1a', 4.2, 570, 36)], m='calm'),
 sc(3, 3, dict(k='track', rain=1, stands=False, spd=200), [dict(k='oxcart', x=200, y=1650, s=1.0, m=[600, 1650, S[3], S[4]])], tags=[TG(3, 'LAMBAT', '#5a6a8a', .4, 330, 46), TG(3, 'MAHAL', '#e0a52a', 1.7, 450, 46), TG(3, 'SULIT SAAT HUJAN', '#e0392f', 2.7, 570)], m='sad'),
 sc(4, 4, dict(k='nus'), [dict(k='pin', x=470, y=1115, label='SEMARANG', col='#e0392f', at=S[4] + 2.2, sc=.85)], tags=[TG(4, 'PEMERINTAH KOLONIAL', '#5a6a8a', .5, 330, 38), TG(4, 'JALUR KERETA API', '#2f63c9', 2.4, 450)], glow=[S[4], S[4] + 2]),
 sc(5, 5, dict(k='plain', a='#ffe8c0', b='#c48a3a'), [CAL(300, 1050, '1863', S[5] + 5.4, .9), dict(k='loco', x=760, y=1600, s=.7)], [dict(c='BOSS', x=200, y=1810, s=430, fc='smile', a='cross')], tags=[TG(5, 'PERUSAHAAN SWASTA BELANDA', '#2f63c9', 2.0, 700, 34), TG(5, 'KONSESI 1863', '#e0392f', 5.4, 820)], kin=HK(5, 'KONSESI', 'TAHUN 1863') + [['N.I.S.', 940, 120, round(S[5] + 3.2, 2), '#ffd23a', 1, round(S[6], 2)]]),
 sc(6, 6, dict(k='farm', top='#ffb27a', bot='#fff0c6', g0='#c9a064', g1='#a8803c'), [dict(k='hole', x=700, y=1700, s=1.3, planted=0), dict(k='hoe', x=520, y=1560, s=1.4, swing=1)], [dict(c='COLON', x=330, y=1810, s=460, fc='smile', a='point'), dict(c='LOCAL', x=900, y=1810, s=420, f=-1, fc='smile', a='cheer'), dict(c='IBU', x=150, y=1820, s=400, fc='happy', a='cheer')], tags=[TG(6, 'GUBERNUR JENDERAL', '#2f63c9', 3.4, 700), TG(6, 'SLOET VAN DE BEELE', '#e07a1a', 5.2, 820, 38), TG(6, '17 JUNI 1864', '#e0392f', 7.6, 940)], kin=HK(6, 'CANGKUL PERTAMA', 'KEMIJEN, SEMARANG', 78), m='triumph'),
 sc(7, 7, REL(spd=500), [dict(k='station', x=820, y=1560, s=.8, label='TANGGUNG'), LOCO(100, 1620, 1.0, m=[560, 1620, S[7] + 1.0, S[7] + 5.0]), WAG(-300, 1620, .9, m=[160, 1620, S[7] + 1.0, S[7] + 5.0], load=1)], tags=[TG(7, 'SEMARANG - TANGGUNG', '#2f63c9', 3.2, 700, 38), TG(7, 'DIBUKA UNTUK UMUM', '#3fa35b', 5.2, 820, 38)], kin=HK(7, '10 AGUSTUS', '1867'), m='triumph', sfx=[[round(S[7] + 1.0, 2), 'horn', .4, 200]]),
 sc(8, 9, REL(spd=700), [LOCO(120, 1620, 1.0, m=[520, 1620, S[8], S[10]], bounce=1), WAG(-280, 1620, .9, m=[100, 1620, S[8], S[10]], load=1, bounce=1)], tags=[TG(9, 'JALUR PERTAMA', '#e0392f', .3, 330), TG(9, 'HINDIA BELANDA', '#2f63c9', 1.6, 450), TG(9, 'KINI INDONESIA', '#3fa35b', 3.0, 570)], kin=[['± 25 KM', 700, 120, round(S[8] + .3, 2), '#ffd23a', 1, round(S[9], 2)]]),
 sc(10, 10, dict(k='nus'), [dict(k='pin', x=470, y=1115, label='', col='#e0392f', at=S[10] + .5, sc=.8), dict(k='pin', x=520, y=1150, label='', col='#2f63c9', at=S[10] + 2.0, sc=.8), dict(k='pin', x=490, y=1190, label='', col='#3fa35b', at=S[10] + 3.2, sc=.8)], tags=[TG(10, 'KE SURAKARTA', '#2f63c9', 2.0, 700), TG(10, 'DAN YOGYAKARTA', '#3fa35b', 3.2, 820), TG(10, 'LALU KOTA-KOTA LAIN', '#e07a1a', 4.4, 940, 38)], kin=HK(10, 'DIPERPANJANG', 'KE KOTA LAIN'), glow=[S[10], S[10] + 2]),
 sc(11, 11, REL(spd=500), [LOCO(520, 1620, 1.0), WAG(120, 1620, .9, load=1)], [dict(c='LOCAL', x=900, y=1810, s=400, f=-1, fc='happy', a='wave'), dict(c='IBU', x=1040, y=1810, s=380, f=-1, fc='happy', a='wave')], tags=[TG(11, 'HASIL BUMI', '#3fa35b', .8, 330), TG(11, 'SEKALIGUS MANUSIA', '#2f63c9', 2.6, 450, 40)]),
 sc(12, 12, REL(spd=0), [dict(k='station', x=540, y=1560, s=1.2, label='TANGGUNG'), CAL(850, 960, '1910', S[12] + 4.4, .7)], [dict(c='LOCAL', x=200, y=1810, s=400, fc='smile', a='idle'), dict(c='IBU', x=860, y=1820, s=380, f=-1, fc='smile', a='idle')], tags=[TG(12, 'STASIUN TANGGUNG', '#e0392f', 3.4, 700), TG(12, 'MASIH BEROPERASI', '#3fa35b', 5.0, 820), TG(12, 'RENOVASI 1910', '#e07a1a', 7.0, 940)], kin=HK(12, 'STASIUN', 'MASIH AKTIF'), m='calm'),
 sc(13, 13, REL(spd=800, top='#ffb27a', bot='#fff0c6'), [LOCO(60, 1620, 1.0, m=[880, 1620, S[13], S[14]], bounce=1), WAG(-300, 1620, .9, m=[-20, 1620, S[13], S[14]], bounce=1, load=1), dict(k='sparkle', x=300, y=980, s=60, at=S[13] + 3.6)], tags=[TG(13, 'DARI SATU CANGKULAN', '#e07a1a', .5, 330, 38), TG(13, 'JAWA & SUMATERA', '#2f63c9', 3.2, 450, 40)], m='triumph'),
 sc(14, 14, REL(spd=500, top='#ffb27a', bot='#fff0c6'), [LOCO(540, 1620, 1.2), WAG(-100, 1620, 1.0, load=1), dict(k='sparkle', x=250, y=900, s=60, at=S[14] + 2.0), dict(k='sparkle', x=850, y=860, s=55, at=S[14] + 2.4)], kin=[['150 TAHUN', 400, 96, round(S[14] + 2.6, 2), '#ffd23a'], ['LEBIH YANG LALU', 530, 80, round(S[14] + 3.4, 2), '#ffffff']], pill=['Kapan terakhir kamu naik kereta? Komentar!', round(END_CARD - .2, 1), 1620], tr='cut', m='calm'),
]
SCENES[-1]['e'] = S[14] + 9
