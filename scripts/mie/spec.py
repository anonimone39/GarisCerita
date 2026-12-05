import json
LINES = json.load(open('/home/user/GarisCerita/mie/script.json'))
_W = json.load(open('/home/user/GarisCerita/mie/audio/words_new.json'))
S, E = {}, {}
for w in _W:
    l = w['line'] + 1; S.setdefault(l, w['s']); E[l] = w['e']
S[len(LINES) + 1] = 112.0
END_CARD = S[19] + 5.0
def TG(a, text, col, off, y, size=42): return [text, 540, y, col, round(S[a] + off, 2), size]
def HK(a, t1, t2, size=88): t0 = S[a]; return [[t1, 380, size, round(t0 + .1, 2), '#ffd23a', 1, round(t0 + 3.0, 2)], [t2, 505, size, round(t0 + .45, 2), '#ffffff', 1, round(t0 + 3.0, 2)]]
def sc(a, b, bg, items=(), chars=(), tags=(), kin=(), tr='whip', m='bright', **k): return dict(s=S[a], e=S[b + 1], tr=tr, m=m, bg=bg, items=list(items), chars=list(chars), tags=list(tags), kin=list(kin), **k)
def MP(cam, **k): return dict(cam=cam, **k)
RAYS = lambda a='#ffe0a0', b='#c4521a': dict(k='rays', a=a, b=b)
R = lambda pts, t0, d, w=14: [pts, t0, d, '#ffd23a', True, None, None, w]
BW = lambda x, y, s=1.0, at=None, **k: dict(k='bowl', x=x, y=y, s=s, **({'at': at} if at is not None else {}), **k)
SCENES = [
 sc(1, 2, RAYS(), [BW(540, 1330, 1.7, balls=0)], kin=HK(1, 'MIE KUNO', '4.000 TAHUN!'), tags=[TG(1, 'TEPUNG SEDERHANA', '#e07a1a', 3.3, 700), TG(2, 'MAKANAN FAVORIT DUNIA', '#e0392f', 1.0, 820, 36)]),
 sc(3, 3, dict(k='map'), [], tags=[TG(3, 'SITUS LAJIA', '#e0392f', 2.4, 330), TG(3, 'BARAT LAUT TIONGKOK', '#2f63c9', 4.4, 450, 38)], kin=[['TAHUN 2005', 700, 100, round(S[3] + .5, 2), '#ffd23a', 1, round(S[4], 2)]], map=MP([[S[3], 790, 185, 1.8], [S[4], 790, 185, 2.1]], pins=[[770, 175, '', '#e0392f', S[3] + 2.4, .9]])),
 sc(4, 6, RAYS('#ffe8c0', '#a8682f'), [dict(k='claybowl', x=540, y=1350, s=1.6), dict(k='q', x=250, y=1050, s=1.2, at=S[6] + 1.0), dict(k='q', x=830, y=1000, s=1.4, at=S[6] + 1.5)], tags=[TG(4, 'TERKUBUR 4.000 TAHUN', '#7a4bc4', 1.0, 700, 38), TG(5, 'BAHAN: JAWAWUT', '#3fa35b', 1.6, 820), TG(6, 'AHLI MASIH MEMPERDEBATKAN', '#e0392f', .3, 940, 34), TG(6, 'ASAL-USUL BELUM PASTI', '#5a6a8a', 3.4, 1060, 36)], kin=HK(4, 'MANGKUK TANAH', 'LIAT KUNO', 80)),
 sc(7, 7, dict(k='map'), [], kin=HK(7, 'MIE KELILING', 'DUNIA!') + [], tags=[TG(7, 'PEDAGANG & PERANTAU', '#e07a1a', 3.2, 700, 38)], map=MP([[S[7], 600, 215, .75], [S[8], 600, 215, .8]], extra=True, routes=[R([[770, 175], [690, 232], [630, 190], [570, 110], [510, 95]], S[7] + 1.2, 3.2), R([[770, 175], [830, 150], [880, 100]], S[7] + 2.0, 1.4), R([[770, 175], [800, 280], [835, 305]], S[7] + 2.6, 1.6)], pins=[[770, 175, '', '#e0392f', S[7] + .2, 1.2]])),
 sc(8, 8, RAYS(), [BW(270, 1350, .95, at=S[8] + 1.2, balls=0), dict(k='wok', x=800, y=1480, s=.8, at=S[8] + 2.4)], tags=[TG(8, 'SETIAP DAERAH BERBEDA', '#2f63c9', .3, 330, 38), TG(8, 'DIREBUS', '#e07a1a', 1.8, 450), TG(8, 'DIGORENG', '#e0392f', 3.2, 570), TG(8, 'BERKUAH', '#e0a52a', 4.8, 690)]),
 sc(9, 9, dict(k='nus'), [dict(k='pin', x=464, y=1130, label='JAWA', col='#e0392f', at=S[9] + 3.4, sc=.9)], tags=[TG(9, 'PERANTAU TIONGHOA', '#e0392f', .6, 330, 40), TG(9, 'BERPADU SELERA LOKAL', '#3fa35b', 3.2, 450, 38)], glow=[S[9], S[9] + 2]),
 sc(10, 10, RAYS(), [BW(270, 1250, .8, at=S[10] + .6, balls=0), dict(k='wok', x=800, y=1330, s=.65, at=S[10] + 1.6), BW(540, 1700, .8, at=S[10] + 2.6, broth='#d8704a', sambal=1, balls=2)], tags=[TG(10, 'MIE AYAM', '#e07a1a', .6, 330), TG(10, 'MIE GORENG', '#e0392f', 1.7, 450), TG(10, 'MIE KUAH', '#e0a52a', 2.8, 570)]),
 sc(11, 11, RAYS('#ffe0f0', '#a82f5a'), [dict(k='pack', x=700, y=1400, s=1.3, at=S[11] + 1.0), dict(k='cal', x=290, y=1000, s=.9, year='1958', at=S[11] + 2.6)], [dict(c='SCI', x=190, y=1810, s=420, fc='happy', a='think')], tags=[TG(11, 'MOMOFUKU ANDO', '#e0392f', 1.8, 700), TG(11, 'PENGUSAHA JEPANG', '#2f63c9', 3.6, 820)], kin=HK(11, 'MIE INSTAN', 'LAHIR 1958')),
 sc(12, 13, RAYS(), [dict(k='pack', x=300, y=1400, s=1.0, at=S[12] + .6), BW(780, 1450, .9, at=S[13] + 1.5, balls=0)], tags=[TG(12, 'CEPAT', '#e07a1a', .6, 330, 46), TG(12, 'MURAH', '#3fa35b', 1.6, 450, 46), TG(12, 'MENGENYANGKAN', '#e0392f', 2.6, 570, 40), TG(13, 'CUKUP DISEDUH AIR PANAS', '#2f63c9', .6, 690, 38)]),
 sc(14, 14, RAYS('#e0f0ff', '#2f63c9'), [dict(k='cal', x=290, y=1000, s=.9, year='1971', at=S[14] + .6), dict(k='cup', x=700, y=1400, s=1.4, at=S[14] + 1.2, open=1)], tags=[TG(14, 'MIE DALAM CUP', '#e0392f', 1.6, 330), TG(14, 'DIMAKAN DI WADAHNYA', '#2f63c9', 4.0, 450, 38)]),
 sc(15, 15, dict(k='nus'), [dict(k='pack', x=540, y=1650, s=.8, at=S[15] + 1.0), dict(k='pin', x=464, y=1130, label='', col='#e0392f', at=S[15] + 1.0, sc=.9)], tags=[TG(15, 'DI INDONESIA', '#e0392f', .6, 330), TG(15, 'AWAL 1970-AN', '#e07a1a', 2.2, 450), TG(15, 'INDOMIE MULAI BEREDAR', '#2f63c9', 3.8, 570, 38)], glow=[S[15], S[15] + 2]),
 sc(16, 16, RAYS('#e8f0ff', '#5a6a8a'), [dict(k='cup', x=540, y=1450, s=1.7, open=1)], tags=[TG(16, 'PRAKTIS', '#3fa35b', 3.2, 700, 46), TG(16, 'BUKAN SATU-SATUNYA', '#e0392f', 4.0, 820, 38)], kin=HK(16, 'TIDAK CUKUP', 'MIE SAJA!')),
 sc(17, 17, RAYS('#e8ffe8', '#3a8a4a'), [dict(k='plate', x=540, y=1380, s=1.5), dict(k='sparkle', x=250, y=1000, s=60, at=S[17] + 3.0), dict(k='sparkle', x=830, y=960, s=55, at=S[17] + 3.4)], tags=[TG(17, 'TAMBAH SAYURAN', '#3fa35b', .6, 330), TG(17, 'TELUR', '#e0a52a', 2.0, 450), TG(17, 'SUMBER PROTEIN', '#e0392f', 3.0, 570), TG(17, 'MAKANAN LEBIH SEIMBANG', '#2f63c9', 4.0, 690, 38)], m='triumph'),
 sc(18, 18, RAYS(), [BW(250, 1250, .7, balls=0), dict(k='wok', x=830, y=1280, s=.55), dict(k='plate', x=540, y=1620, s=.8), dict(k='cup', x=180, y=1700, s=.7, open=1), dict(k='pack', x=900, y=1700, s=.7), dict(k='sparkle', x=540, y=900, s=70, at=S[18] + 3.0)], tags=[TG(18, 'DARI TEPUNG SEDERHANA', '#e07a1a', .5, 330, 38)], kin=[['MILIARAN ORANG', 480, 88, round(S[18] + 3.0, 2), '#ffd23a', 1, round(S[19], 2)]], m='triumph'),
 sc(19, 19, RAYS(), [BW(270, 1400, 1.0, balls=2), dict(k='wok', x=810, y=1500, s=.9)], kin=[['KUAH ATAU', 380, 90, round(S[19] + .5, 2), '#ffd23a'], ['GORENG?', 505, 100, round(S[19] + 1.0, 2), '#ffffff']], pill=['Mie kuah atau mie goreng? Tulis di komentar!', round(END_CARD - .2, 1), 1620], tr='cut', m='calm'),
]
SCENES[-1]['e'] = S[19] + 9
