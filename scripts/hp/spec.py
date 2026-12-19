import json
LINES = json.load(open('/home/user/GarisCerita/hp-sejarah/script.json'))
_W = json.load(open('/home/user/GarisCerita/hp-sejarah/audio/words_new.json'))
S, E = {}, {}
for w in _W:
    l = w['line'] + 1; S.setdefault(l, w['s']); E[l] = w['e']
S[len(LINES) + 1] = 100.0
END_CARD = S[11] + 7.3
def TG(a, text, col, off, y, size=44): return [text, 540, y + 85, col, round(S[a] + off, 2), size]
def HK(a, t1, t2, size=86): t0 = S[a]; return [[t1, 380, size, round(t0 + .1, 2), '#ffd23a', 1, round(t0 + 3.0, 2)], [t2, 505, size, round(t0 + .45, 2), '#ffffff', 1, round(t0 + 3.0, 2)]]
def sc(a, b, bg, items=(), chars=(), tags=(), kin=(), tr='whip', m='bright', **k): return dict(s=S[a], e=S[b + 1], tr=tr, m=m, bg=bg, items=list(items), chars=list(chars), tags=list(tags), kin=list(kin), **k)
R = lambda a='#e8f4ff', b='#5a96c8': dict(k='rays', a=a, b=b)
PH = lambda x, y, s, ty, **o: dict(k='phone', x=x, y=y, s=round(s * 1.35, 2), type=ty, **o)
CAL = lambda x, y, yr, at, s=.8: dict(k='cal', x=x, y=y, s=s, year=yr, at=at)
SP = lambda a, x, y, off: dict(k='sparkle', x=x, y=y, s=55, at=S[a] + off)
SCENES = [
 sc(1, 1, R('#fff0c6', '#e8863a'), [PH(540, 1740, 1.05, 'brick'), SP(1, 230, 1050, 1.4), SP(1, 860, 1000, 2.0)], tags=[TG(1, '± 1 KG', '#e0392f', 2.4, 580, 54), TG(1, '± $3.995', '#2f9a3a', 4.4, 700, 54)], kin=HK(1, 'HP PERTAMA', 'BERAT 1 KG!', 90)),
 sc(2, 2, R('#d8ecff', '#2a4a8a'), [CAL(540, 1000, '1973', S[2] + 2.4, 1.1)], tags=[TG(2, '3 APRIL 1973', '#ffd23a', 2.4, 640, 50), TG(2, 'NEW YORK', '#ffffff', 3.8, 740, 46)], kin=HK(2, 'AWAL MULA', 'NEW YORK 1973', 84)),
 sc(3, 3, R('#d8ecff', '#2a4a8a'), [PH(300, 1740, .8, 'brick', waves=True)], [dict(c='SCI', x=800, y=1830, s=430, fc='happy', a='cheer')], tags=[TG(3, 'MARTIN COOPER', '#ffd23a', .8, 560, 46), TG(3, 'MOTOROLA', '#ffffff', 1.8, 650, 44), TG(3, 'PANGGILAN PERTAMA', '#e0392f', 3.4, 740, 42)], kin=HK(3, 'PANGGILAN', 'PERTAMA DUNIA!', 86)),
 sc(4, 4, R('#fff0c6', '#7a5a3a'), [PH(540, 1740, 1.05, 'brick'), CAL(240, 1000, '1983', S[4] + 1.0, .8)], tags=[TG(4, 'DYNATAC 8000X', '#e0392f', 2.4, 580, 48), TG(4, 'THE BRICK', '#ffd23a', 5.2, 680, 52)], kin=HK(4, 'SI BATU BATA', 'THE BRICK', 90)),
 sc(5, 5, R('#fff0c6', '#2f9a3a'), [PH(540, 1740, 1.05, 'brick'), SP(5, 250, 1050, 1.0), SP(5, 850, 1000, 1.6)], tags=[TG(5, '± $3.995', '#2f9a3a', .4, 580, 56), TG(5, 'MAHAL BANGET!', '#e0392f', 2.4, 690, 46)], kin=HK(5, 'HARGANYA', 'MAHAL BANGET!', 90)),
 sc(6, 6, R('#ffe0b0', '#c4552b'), [PH(300, 1740, .8, 'brick')], [dict(c='LOCAL', x=800, y=1830, s=430, fc='smile', a='wave')], tags=[TG(6, 'INDONESIA', '#e0392f', 1.0, 600, 56), TG(6, '± 1984-1985', '#ffffff', 3.4, 710, 46)], kin=HK(6, 'MASUK', 'INDONESIA', 90)),
 sc(7, 7, R('#e8f6ff', '#4a8ad8'), [dict(k='sms', x=540, y=1080, s=1.0, at=S[7] + 4.2), PH(540, 1760, .8, 'candy'), CAL(850, 1300, '1992', S[7] + 1.2, .8)], tags=[TG(7, '3 DESEMBER 1992', '#ffd23a', 1.0, 560, 44)], kin=HK(7, 'SMS PERTAMA', 'TAHUN 1992', 88)),
 sc(8, 8, R('#e8f4ff', '#5a5f69'), [PH(540, 1740, 1.3, 'simon'), CAL(240, 1000, '1994', S[8] + .8, .8), SP(8, 850, 1050, 3.6)], tags=[TG(8, 'IBM SIMON', '#2f63c9', 1.6, 580, 52), TG(8, 'LAYAR SENTUH', '#e0392f', 4.0, 690, 46)], kin=HK(8, 'SMARTPHONE', 'PERTAMA?', 90)),
 sc(9, 9, R('#e8f4ff', '#5aa8ee'), [PH(540, 1740, 1.05, 'iphone'), CAL(250, 1000, '2007', S[9] + .8, .8), SP(9, 850, 1020, 3.4)], tags=[TG(9, 'STEVE JOBS', '#2f63c9', 1.4, 580, 50), TG(9, 'AIFON', '#e0392f', 3.4, 690, 54)], kin=HK(9, 'LAHIR', 'iPHONE 2007', 90)),
 sc(10, 10, R('#fff0c6', '#e0392f'), [PH(220, 1700, .8, 'brick'), PH(540, 1740, 1.0, 'iphone'), PH(860, 1700, .8, 'simon'), SP(10, 540, 900, 1.2)], tags=[TG(10, 'DULU BATU BATA', '#7a5a3a', .3, 600, 42), TG(10, 'KINI DI GENGGAMAN', '#2f63c9', 2.2, 700, 42)], kin=HK(10, 'SEMUA DUNIA', 'DI GENGGAMAN', 84), m='triumph'),
 sc(11, 11, dict(k='rays', a='#ffe8a0', b='#e0392f'), [PH(180, 1700, .4, 'brick'), PH(400, 1700, .4, 'candy'), PH(650, 1700, .4, 'simon'), PH(880, 1700, .4, 'iphone'), dict(k='subbtn', x=540, y=800, s=1.4, t0=S[11] + 4.3)], kin=[['HP PERTAMAMU', 380, 84, round(S[11] + .4, 2), '#ffd23a', 1, round(S[11] + 4.0, 2)], ['APA?', 505, 100, round(S[11] + .9, 2), '#ffffff', 1, round(S[11] + 4.0, 2)]], pill=['Tulis di komentar ya!', round(END_CARD - .2, 1), 1620], tr='cut', m='triumph'),
]
SCENES[-1]['e'] = S[11] + 8.9
