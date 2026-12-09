import json
LINES = json.load(open('/home/user/GarisCerita/air/script.json'))
_W = json.load(open('/home/user/GarisCerita/air/audio/words_new.json'))
S, E = {}, {}
for w in _W:
    l = w['line'] + 1; S.setdefault(l, w['s']); E[l] = w['e']
S[len(LINES) + 1] = 100.0
END_CARD = S[15] + 6.5
def TG(a, text, col, off, y, size=42): return [text, 540, y, col, round(S[a] + off, 2), size]
def HK(a, t1, t2, size=88): t0 = S[a]; return [[t1, 380, size, round(t0 + .1, 2), '#ffd23a', 1, round(t0 + 3.0, 2)], [t2, 505, size, round(t0 + .45, 2), '#ffffff', 1, round(t0 + 3.0, 2)]]
def sc(a, b, bg, items=(), chars=(), tags=(), kin=(), tr='whip', m='bright', **k): return dict(s=S[a], e=S[b + 1], tr=tr, m=m, bg=bg, items=list(items), chars=list(chars), tags=list(tags), kin=list(kin), **k)
RAYS = lambda a='#e8f4ff', b='#5a96c8': dict(k='rays', a=a, b=b)
CAFE = dict(k='cafe')
CAL = lambda x, y, yr, at, s=.7: dict(k='cal', x=x, y=y, s=s, year=yr, at=at)
BT = lambda x, y, s=1.0, at=None, **k: dict(k='bottle', x=x, y=y, s=s, **({'at': at} if at is not None else {}), **k)
SCENES = [
 sc(1, 2, RAYS(), [BT(540, 1550, 1.5, type='pet'), dict(k='q', x=250, y=1000, s=1.3, at=S[1] + 1.4), dict(k='q', x=840, y=960, s=1.5, at=S[1] + 1.8)], kin=HK(1, 'BELI AIR PUTIH?', 'DULU DIANGGAP ANEH', 80), tags=[TG(2, 'SEKARANG DIBELI TIAP HARI', '#2f63c9', .6, 700, 36)]),
 sc(3, 4, dict(k='rays', a='#ffe0a0', b='#c4521a'), [dict(k='kettle', x=540, y=1550, s=1.2), BT(250, 1500, 1.0, at=S[4] + 1.8, type='pet'), dict(k='q', x=250, y=1000, s=1.2, at=S[4] + 2.2)], kin=HK(3, 'DULU AIR', 'DIREBUS SENDIRI'), tags=[TG(3, 'DI RUMAH', '#e07a1a', 3.0, 700), TG(4, 'BOTOL BELUM DIKENAL', '#e0392f', 1.4, 820, 38), TG(4, 'TAK ADA DI WARUNG', '#5a6a8a', 3.0, 940, 38)], m='calm'),
 sc(5, 7, CAFE, [dict(k='kettle', x=540, y=1700, s=.6), dict(k='bulb', x=540, y=1000, s=1.4, at=S[6] + 1.0), dict(k='q', x=860, y=950, s=1.3, at=S[7] + 1.6)], [dict(c='BUDI', x=200, y=1810, s=430, fc='think', a='think'), dict(c='EURO', x=860, y=1810, s=420, f=-1, fc='worry', a='cross')], tags=[TG(5, 'TIRTO UTOMO', '#e07a1a', 3.0, 330), TG(5, 'MANTAN KARYAWAN PERTAMINA', '#2f63c9', 4.4, 450, 32), TG(5, 'TAK TERBIASA AIR REBUSAN', '#e0392f', 7.4, 570, 34), TG(6, 'MENURUT SEJUMLAH SUMBER', '#5a6a8a', .2, 690, 30), TG(6, 'IDE AIR DALAM KEMASAN', '#3fa35b', 2.0, 810, 36), TG(7, 'SIAPA MAU BELI?', '#e0392f', 1.0, 930)], kin=HK(5, 'IDE ANEH', 'TIRTO UTOMO'), m='calm'),
 sc(8, 8, RAYS('#e8f4ff', '#7a8aa8'), [dict(k='belt', x=540, y=1500, s=1.1), CAL(860, 900, '1973', S[8] + 2.4)], tags=[TG(8, 'PT GOLDEN MISSISSIPPI', '#2f63c9', 4.2, 700, 36), TG(8, 'BEKASI', '#e0392f', 5.8, 820)], kin=HK(8, 'PONDOK UNGU', 'BEKASI 1973'), m='bright'),
 sc(9, 9, RAYS(), [BT(540, 1550, 1.5, type='glass'), CAL(300, 900, '1974', S[9] + .8), dict(k='sparkle', x=800, y=900, s=60, at=S[9] + 3.0)], kin=HK(9, 'SETAHUN KEMUDIAN', 'BOTOL KACA', 78) + [['950 ML', 700, 120, round(S[9] + 4.4, 2), '#ffd23a', 1, round(S[10], 2)]], tags=[TG(9, 'PRODUK PERTAMA', '#e0392f', 3.4, 820, 40)], m='triumph'),
 sc(10, 10, CAFE, [dict(k='tableb', x0=100, x1=980, y=1560), BT(300, 1560, .6, type='glass'), BT(540, 1560, .6, type='glass'), BT(780, 1560, .6, type='glass')], [dict(c='EURO', x=140, y=1830, s=380, fc='happy', a='cheer'), dict(c='SCI', x=940, y=1830, s=380, f=-1, fc='smile', a='cheer')], tags=[TG(10, 'HOTEL', '#e07a1a', .6, 330, 46), TG(10, 'AIR BERSIH PRAKTIS', '#2f63c9', 2.4, 450)], m='calm'),
 sc(11, 11, RAYS(), [BT(240, 1550, 1.1, type='glass'), BT(540, 1550, 1.1, at=S[11] + 1.4, type='pet'), dict(k='jug', x=830, y=1550, s=.8, at=S[11] + 3.0)], kin=HK(11, 'BOTOL KACA', 'KE PLASTIK & GALON'), tags=[TG(11, 'LEBIH RINGAN', '#3fa35b', 1.8, 700), TG(11, 'GALON ISI ULANG', '#2f63c9', 3.4, 820)]),
 sc(12, 12, RAYS('#ffe8f0', '#2a3f8f'), [dict(k='frflag', x=270, y=1450, s=1.2), dict(k='jug', x=800, y=1550, s=.8), CAL(850, 900, '1998', S[12] + 1.2)], tags=[TG(12, 'PERUSAHAAN PRANCIS', '#2a3f8f', 3.6, 700, 38)], kin=HK(12, 'MITRA DANONE', 'TAHUN 1998'), m='triumph'),
 sc(13, 13, RAYS('#e8f4ff', '#5a96c8'), [dict(k='shelf', x=540, y=1600, s=1.3)], [dict(c='LOCAL', x=150, y=1830, s=380, fc='smile', a='wave'), dict(c='IBU', x=930, y=1830, s=380, f=-1, fc='happy', a='wave')], tags=[TG(13, 'DI WARUNG', '#e07a1a', .8, 330), TG(13, 'DI KANTOR', '#2f63c9', 3.0, 450), TG(13, 'DI PERJALANAN', '#3fa35b', 5.2, 570)], m='bright'),
 sc(14, 14, RAYS(), [BT(540, 1550, 1.5, type='pet'), dict(k='sparkle', x=250, y=900, s=60, at=S[14] + 1.5), dict(k='sparkle', x=850, y=860, s=55, at=S[14] + 2.0)], tags=[TG(14, 'DULU DIANGGAP ANEH', '#5a6a8a', .4, 330, 40), TG(14, 'KINI KEBUTUHAN SEHARI-HARI', '#3fa35b', 2.4, 450, 34)], m='triumph'),
 sc(15, 15, dict(k='rays', a='#ffe8a0', b='#e0392f'), [BT(250, 1550, 1.0, type='pet'), dict(k='jug', x=800, y=1550, s=.75), dict(k='subbtn', x=540, y=1100, s=1.4, t0=S[15] + 4.8)], kin=[['BOTOL ATAU', 380, 90, round(S[15] + .5, 2), '#ffd23a', 1, round(S[15] + 4.4, 2)], ['GALON?', 505, 100, round(S[15] + 1.0, 2), '#ffffff', 1, round(S[15] + 4.4, 2)]], pill=['Botol atau galon? Tulis di komentar!', round(END_CARD - .2, 1), 1620], tr='cut', m='triumph'),
]
SCENES[-1]['e'] = S[15] + 11
