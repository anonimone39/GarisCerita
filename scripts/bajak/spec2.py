import json
LINES = json.load(open('/home/user/GarisCerita/bajak-laut-2/script.json'))
_W = json.load(open('/home/user/GarisCerita/bajak-laut-2/audio/words_new.json'))
S, E = {}, {}
for w in _W:
    l = w['line'] + 1; S.setdefault(l, w['s']); E[l] = w['e']
N = len(LINES); S[N + 1] = 1000.0
END_CARD = E[N] + 1.2
D, DAWN = dict(k='deck'), dict(k='deck', mode='dawn')
FY = 1230
def T(n, off=0): return round(S[n] + off, 2)
def F(who, x, pose='idle', face='calm', s=1.45, y=FY, f=1, **o): return dict(k='fig', who=who, x=x, y=y, s=s, pose=pose, face=face, f=f, **o)
def IT(k, x, y, s=1.0, **o): return dict(k=k, x=x, y=y, s=s, **o)
def MV(d, x1, y1, t0, t1): d['m'] = [x1, y1, t0, t1]; return d
def TX(text, t0, col='#ffd23a', y=480, size=110, dur=1.2): return [text, y, size, t0, col, 1, round(t0 + dur, 2)]
def HK(n, a, b): t0 = S[n]; z = 88 if max(len(a), len(b)) <= 13 else 74; return [[a, 380, z, round(t0 + .1, 2), '#ffd23a', 1, round(t0 + 3.0, 2)], [b, 500, z, round(t0 + .45, 2), '#ffffff', 1, round(t0 + 3.0, 2)]]
def sc(n, bg, items, kin=(), tags=(), m='bright', tr='whip', sfx=(), **k):
    return dict(s=S[n], e=S[n + 1], tr=tr, m=m, bg=bg, items=items, chars=[], tags=list(tags), kin=list(kin), sfx=list(sfx), **k)
def TG(n, text, col, off, y=600, size=44): return [text, 540, y, col, T(n, off), size]
def clang(n, *offs): return [[T(n, o), 'clang', .45] for o in offs]
RED = '#d9382a'
def W(n, word, k=0):
    xs = [w['s'] for w in _W if w['line'] == n - 1 and w['w'].lower().startswith(word)]
    return xs[min(k, len(xs) - 1)] if xs else S[n]
RAKA_SLEEP = lambda x, **o: F('raka', x, 'sit', 'sleep', cloak=True, **o)
SCENES = [
 sc(1, D, [F('badai', 540, 'slash', 'angry', s=1.7), F('gondo', 190, 'point', 'laugh', s=1.15, belts=True), F('raka', 920, 'slash', 'angry', s=1.15, f=-1, sword=True)], HK(1, 'GONDO KEMBALI', 'BAWA 2 PEDANG!'), m='tense', sfx=clang(1, 1.0, 2.2, 3.4)),
 sc(2, DAWN, [IT('crates', 820, FY, 1.2), RAKA_SLEEP(380, s=1.6)], tags=[TG(2, 'TIGA HARI KEMUDIAN', '#2f63c9', .2, 560), TG(2, 'HAMPIR SAMPAI PELABUHAN', '#8a5a2e', 2.4, 650, 40)], kin=[TX('Zzz...', W(2, 'raka'), '#ffffff', 760, 90, 2.2)], m='calm'),
 sc(3, D, [IT('isle', 760, 1080, 1.0), F('gondo', 360, 'idle', 'laugh', s=1.7, belts=True)], HK(3, '3 IKAT', 'PINGGANG!'), m='tense'),
 sc(4, D, [F('gondo', 540, 'point', 'laugh', s=1.9, y=1270, belts=True), IT('sparkle', 800, 900, 90, at=T(4, .8))], [TX('ANTI MELOROT!', T(4, .4), y=420, size=96, dur=2.4)]),
 sc(5, D, [F('gondo', 220, 'idle', 'laugh', s=1.2, belts=True), MV(F('badai', 1300, 'run', 'angry', s=1.7), 660, FY, T(5, .1), T(5, 1.2))], [TX('SI BADAI', T(5, 1.6), '#c8a8ff', 420, 130, 2.0)], sfx=[[T(5, 1.2), 'thud', .8]], m='tense'),
 sc(6, D, [RAKA_SLEEP(280, s=1.45), F('badai', 830, 'point', 'angry', s=1.6, f=-1), IT('barrel', 560, FY, 1.0, until=W(6, 'menendang')), MV(IT('barrel', 560, FY, 1.0, roll=True, at=W(6, 'menendang')), 1350, 1000, W(6, 'menendang'), W(6, 'menendang') + 1.0)], [TX('GUBRAK!', W(6, 'menendang') + .1, y=560, size=110)], sfx=[[W(6, 'menendang'), 'thud', .9], [W(6, 'menendang') + .1, 'clang', .4]], m='tense'),
 sc(7, D, [RAKA_SLEEP(300, s=1.5, until=W(7, 'belum')), F('raka', 300, 'duck', 'scared', s=1.5, sword=True, at=W(7, 'belum')), F('badai', 800, 'idle', 'angry', s=1.6, f=-1, until=W(7, 'menyerang')), F('badai', 660, 'slash', 'angry', s=1.6, f=-1, at=W(7, 'menyerang'))], [TX('SUDAH SAMPAI?', W(7, 'sudah'), '#ffffff', 430, 80, 2.0), TX('BELUM!!', W(7, 'belum'), '#ff5a4a', 430, 140, 1.8)], sfx=[[W(7, 'menyerang'), 'clang', .6]]),
 sc(8, D, [F('badai', 620, 'slash', 'angry', s=1.7, f=-1), MV(F('raka', 420, 'duck', 'scared', s=1.4, sword=True), 190, FY, T(8, 2.4), T(8, 4.8))], [TX('TRANG!', T(8, .6), y=480), TX('TRANG!', T(8, 1.6), y=480)], [TG(8, 'TERPOJOK!', RED, 4.2, 580, 54)], sfx=clang(8, .6, 1.6, 2.6, 3.4), m='tense'),
 sc(9, D, [F('badai', 760, 'slash', 'angry', s=1.55, f=-1), MV(F('raka', 190, 'run', 'calm', s=1.4, sword=True, until=W(9, 'bersalto')), 200, 760, T(9, .2), W(9, 'bersalto')), MV(F('raka', 200, 'spin', 'calm', s=1.3, y=760, sword=True, at=W(9, 'bersalto')), 620, 560, W(9, 'bersalto'), W(9, 'memotong') + .4), IT('rope', 760, -150, 1.0, until=W(9, 'memotong'))], [TX('SALTO!', W(9, 'bersalto'), y=360), TX('SREET!', W(9, 'memotong'), '#ffffff', 360)], sfx=[[W(9, 'bersalto'), 'riser', .5, .7], [W(9, 'memotong'), 'clang', .5]], m='triumph'),
 sc(10, D, [F('badai', 640, 'scared', 'scared', s=1.55, sword=False, until=W(10, 'membungkus')), MV(IT('sail', 640, -200, 1.1, until=W(10, 'membungkus')), 640, 900, T(10, .1), W(10, 'membungkus')), IT('lontong', 640, FY, 1.2, at=W(10, 'membungkus')), F('raka', 230, 'idle', 'laugh', s=1.4, sword=True)], [TX('BRUK!', W(10, 'membungkus'), y=480), TX('JADI LONTONG!', W(10, 'seperti'), '#ff5a4a', 420, 100, 2.0)], sfx=[[W(10, 'membungkus'), 'thud', .9], [W(10, 'seperti'), 'boing', .6]]),
 sc(11, D, [MV(F('gondo', 140, 'run', 'scared', belts=True, sword=False, until=W(11, 'terpeleset')), 500, FY, T(11, .1), W(11, 'terpeleset')), MV(F('gondo', 500, 'spin', 'scared', belts=True, sword=False, at=W(11, 'terpeleset'), until=W(11, 'masuk')), 760, 1150, W(11, 'terpeleset'), W(11, 'masuk')), IT('pepper', 780, 1270, 1.2)], [TX('GEDEBUK!', W(11, 'terpeleset'), y=480)], sfx=[[W(11, 'terpeleset'), 'boing', .6], [W(11, 'masuk'), 'thud', .9]]),
 sc(12, D, [F('gondo', 540, 'scared', 'scared', s=1.6, y=1270, belts=True, sword=False), IT('pepper', 540, 1300, 1.5)], [TX('HATSYI!', T(12, .05), y=420, size=140, dur=1.0), TX('AMPUN!', W(12, 'ampun'), '#ffffff', 420, 130, .9), TX('HATSYI!!', W(12, 'hatsyi', 1), '#ff5a4a', 420, 150, 1.0)], sfx=[[T(12, .05), 'boing', .7], [W(12, 'hatsyi', 1), 'boing', .7]]),
 sc(13, dict(k='port'), [F('sailor', 900, 'point', 'calm', s=1.25, f=-1), F('gondo', 260, 'hold', 'sad', s=1.25, belts=True, sword=False), F('pirate', 520, 'hold', 'scared', s=1.1, sword=False), MV(IT('lontong', 720, FY, .75), 760, FY, T(13, 0), T(13, 3))], tags=[TG(13, 'DISERAHKAN KE PENJAGA', '#2f63c9', 1.4, 540, 42)], m='bright'),
 sc(14, DAWN, [F('sailor', 260, 'point', 'laugh', s=1.4), F('raka', 790, 'idle', 'calm', s=1.5, f=-1, cloak=True)], [TX('BANTAL EMPUK SAJA', W(14, 'bantal'), '#ffffff', 470, 70, 2.4)], [TG(14, 'SEKANTONG EMAS', '#c8901a', 1.4, 580, 48), TG(14, 'DITOLAK!', RED, W(14, 'menolak') - S[14], 670, 54)], m='calm'),
 sc(15, DAWN, [F('raka', 220, 'idle', 'scared', s=1.3, cloak=True), MV(F('adik', 1350, 'run', 'angry', s=1.55, f=-1), 720, FY, T(15, .2), T(15, 2.6))], HK(15, 'SIAPA', 'DIA?!'), m='tense', sfx=[[T(15, .2), 'riser', .5, 2.0]]),
 sc(16, DAWN, [F('adik', 540, 'point', 'angry', s=1.9, y=1270), IT('sparkle', 880, 820, 110, at=T(16, 1.0))], [TX('KAK!', W(16, 'kak'), '#ff5a4a', 420, 160, 1.6)], [TG(16, 'BERSAMBUNG...', '#2f63c9', 1.6, 560, 52)], m='tense', sfx=clang(16, .2)),
]
last = sc(17, dict(k='rays', a='#ffe8a0', b='#e0392f'), [F('raka', 270, 'idle', 'scared', s=1.0, y=1760), F('adik', 820, 'point', 'angry', s=1.0, y=1760, f=-1), dict(k='subbtn', x=540, y=800, s=1.4, t0=round(E[17] - 2.6, 2))], HK(17, 'SIAPA', 'PEREMPUAN ITU?'), m='triumph', tr='cut', pill=['Tunggu Bagian 3!', round(E[17] + 1.0, 1), 1050])
last['e'] = E[17] + 2.8
SCENES.append(last)
