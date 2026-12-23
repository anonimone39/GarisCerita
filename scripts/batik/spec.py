import json
LINES = json.load(open('/home/user/GarisCerita/batik/script.json'))
_W = json.load(open('/home/user/GarisCerita/batik/audio/words_new.json'))
S, E = {}, {}
for w in _W:
    l = w['line'] + 1; S.setdefault(l, w['s']); E[l] = w['e']
S[len(LINES) + 1] = 100.0
N = len(LINES)
END_CARD = S[N] + 7.3
def TG(a, text, col, off, y, size=44): return [text, 540, y + 85, col, round(S[a] + off, 2), size]
def HK(a, t1, t2, size=86): t0 = S[a]; return [[t1, 380, size, round(t0 + .1, 2), '#ffd23a', 1, round(t0 + 3.0, 2)], [t2, 505, size, round(t0 + .45, 2), '#ffffff', 1, round(t0 + 3.0, 2)]]
def sc(a, b, bg, items=(), chars=(), tags=(), kin=(), tr='whip', m='bright', **k): return dict(s=S[a], e=S[b + 1], tr=tr, m=m, bg=bg, items=list(items), chars=list(chars), tags=list(tags), kin=list(kin), **k)
R = lambda a='#fff0c6', b='#c4772a': dict(k='rays', a=a, b=b)
IT = lambda k, x, y, s=1.0, **o: dict(k=k, x=x, y=y, s=s, **o)
CAL = lambda x, y, yr, at, s=.8: dict(k='cal', x=x, y=y, s=s, year=yr, at=at)
SP = lambda a, x, y, off: dict(k='sparkle', x=x, y=y, s=55, at=S[a] + off)
CH = lambda c, x, s=420, **o: dict(c=c, x=x, y=1830, s=s, **o)
SCENES = [
 sc(1, 1, R('#ffe8c0', '#7a3a1c'), [IT('kain', 540, 1600, 1.6, type='parang'), IT('nosign', 540, 1120, 1.2, at=S[1] + 2.2)], kin=HK(1, 'BATIK', 'TERLARANG?!', 100), m='tense'),
 sc(2, 2, R(), [IT('kain', 540, 1650, 1.35, type='dots', base='#2f4a8a', ink='#ffffff')], tags=[TG(2, 'AMBA = MENULIS', '#d9382a', 3.6, 600, 50), TG(2, 'TITIK', '#2f63c9', 5.6, 710, 54)], kin=HK(2, 'ASAL KATA', 'BATIK', 96)),
 sc(3, 3, R('#fff4d8', '#b0602a'), [IT('kain', 500, 1720, 1.3, type='dots', base='#7a4a28', ink='#7a4a28', dots=1), IT('canting', 640, 1100, 1.2)], tags=[TG(3, 'MALAM = LILIN PANAS', '#e8661a', 1.8, 580, 46), TG(3, 'LALU DICELUP', '#2f4a9a', 5.0, 690, 46)], kin=HK(3, 'CARA', 'MEMBUATNYA', 90)),
 sc(4, 4, R('#fff0c6', '#5a7a3a'), [IT('kain', 300, 1620, .85, type='kawung', base='#5a3a2a'), IT('crown', 300, 1180, .9, at=S[4] + 2.0)], [CH('LOCAL', 830, 440, fc='think', a='think')], tags=[TG(4, 'MAJAPAHIT?', '#c4552b', 4.0, 590, 46), TG(4, 'MATARAM?', '#2f63c9', 6.0, 690, 46), TG(4, 'KAIN MUDAH RUSAK', '#5a6a8a', 8.0, 790, 40)], kin=HK(4, 'SEJAK KAPAN?', 'MASIH MISTERI', 80)),
 sc(5, 5, R('#fff0c6', '#6a1f2a'), [IT('kain', 540, 1720, 1.25, type='parang', base='#4a2a1a'), IT('crown', 540, 1180, 1.3), IT('nosign', 830, 1350, .7, at=S[5] + 3.6)], tags=[TG(5, 'PARANG RUSAK', '#d9382a', 2.0, 570, 52), TG(5, 'KHUSUS KELUARGA RAJA', '#f2c230', 4.2, 680, 42)], kin=HK(5, 'KHUSUS', 'KERATON!', 96), m='tense'),
 sc(6, 6, R('#e8f4ff', '#3a7a9a'), [IT('kain', 540, 1740, 1.25, type='kawung', base='#2a5a6a'), IT('cap', 540, 1340, 1.1)], tags=[TG(6, 'CAP TEMBAGA', '#c8803a', 1.6, 580, 50), TG(6, 'LEBIH CEPAT', '#2f9a3a', 4.2, 690, 46)], kin=HK(6, 'ADA', 'BATIK CAP', 96), sfx=[[round(S[6] + 1.0 + i * 1.4, 2), 'tap', .6] for i in range(4)]),
 sc(7, 7, R('#d8ecff', '#1f4a8a'), [IT('world', 540, 1700, 1.35, at=S[7] + 1.6), CAL(540, 1040, '2009', S[7] + .4, .9)], tags=[TG(7, '2 OKTOBER', '#ffd23a', .6, 560, 46), TG(7, 'UNESCO', '#1f4a8a', 2.8, 660, 56)], kin=HK(7, 'DIAKUI', 'DUNIA!', 100), m='triumph', sfx=[[round(S[7] + 1.8, 2), 'sparkle', .45]]),
 sc(8, 8, R('#fff0c6', '#d9382a'), [CAL(540, 1180, '2 OKT', S[8] + .3, 1.5), IT('kain', 240, 1750, .6, type='parang'), IT('kain', 840, 1750, .6, type='kawung', base='#2f4a8a'), SP(8, 250, 900, 1.0), SP(8, 850, 860, 1.6)], tags=[TG(8, 'HARI BATIK NASIONAL', '#2f63c9', 1.2, 600, 44)], kin=HK(8, 'SEJAK ITU', 'HARI BATIK!', 92), m='triumph'),
 sc(9, 9, R('#fff0c6', '#2f8a6a'), [IT('kain', 540, 1180, .9, type='parang', base='#8a3a2a')], [CH('KID', 220, 400, fc='happy', a='wave'), CH('IBU', 540, 420, fc='happy', a='cheer'), CH('BUDI', 860, 420, f=-1, fc='happy', a='wave')], tags=[TG(9, 'UNTUK SIAPA SAJA', '#2f9a3a', 2.0, 540, 46)], kin=HK(9, 'DARI RAJA', 'UNTUK SEMUA', 88)),
 sc(10, 10, dict(k='rays', a='#ffe8a0', b='#e0392f'), [IT('kain', 250, 1700, .6, type='parang'), IT('kain', 830, 1700, .6, type='kawung', base='#2f4a8a'), dict(k='subbtn', x=540, y=800, s=1.4, t0=S[10] + 4.3)], kin=[['MOTIF BATIK', 380, 90, round(S[10] + .4, 2), '#ffd23a', 1, round(S[10] + 4.0, 2)], ['FAVORITMU?', 505, 94, round(S[10] + .9, 2), '#ffffff', 1, round(S[10] + 4.0, 2)]], pill=['Tulis di komentar ya!', round(END_CARD - .2, 1), 1620], tr='cut', m='triumph'),
]
SCENES[-1]['e'] = S[N] + 8.9
