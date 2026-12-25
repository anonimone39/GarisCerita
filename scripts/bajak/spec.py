import json
LINES = json.load(open('/home/user/GarisCerita/bajak-laut/script.json'))
_W = json.load(open('/home/user/GarisCerita/bajak-laut/audio/words_new.json'))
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
SCENES = [
 sc(1, D, [F('gondo', 300, 'slash', 'angry'), F('raka', 800, 'slash', 'angry', f=-1, sword=True, ph=3)], HK(1, 'BAJAK LAUT', 'SALAH KORBAN!'), m='tense', sfx=clang(1, 1.0, 2.0, 3.0)),
 sc(2, D, [IT('crates', 800, FY, 1.3), F('sailor', 260, 'idle', 'calm'), F('raka', 540, 'sit', 'sleep', s=1.15, cloak=True)], tags=[TG(2, 'KAPAL CAHAYA TIMUR', '#2f63c9', 2.6), TG(2, 'PEMBAWA REMPAH', '#8a5a2e', 5.0, 700)], m='calm'),
 sc(3, D, [MV(IT('bship', 1350, 1040, .9), 620, 1070, T(3, .2), T(3, 4.0)), F('sailor', 190, 'point', 'scared', s=1.1, y=1400)], HK(3, 'KAPAL HITAM', 'MENDEKAT!'), m='tense', sfx=[[T(3, .3), 'riser', .5, 2.0]]),
 sc(4, D, [IT('bship', 800, 1060, .8), F('sailor', 330, 'scared', 'scared', s=1.7)], [TX('BAJAK LAUT!', T(4, .1), '#ff5a4a', 450, 120, 2.5)], m='tense'),
 sc(5, D, [MV(F('gondo', 1300, 'run', 'laugh', y=700), 540, FY, T(5, .3), T(5, 1.6)), MV(F('pirate', -200, 'run', 'angry', y=700), 210, FY, T(5, 1.8), T(5, 3.0)), MV(F('pirate', 1300, 'run', 'angry', y=700, f=-1, ph=2), 870, FY, T(5, 2.2), T(5, 3.4))], HK(5, 'KAPTEN', 'GONDO!'), sfx=[[T(5, 1.6), 'thud', .7], [T(5, 3.0), 'thud', .5]], m='tense'),
 sc(6, D, [F('gondo', 540, 'point', 'laugh', s=1.7), F('pirate', 170, 'idle', 'laugh', s=1.2), F('pirate', 920, 'idle', 'laugh', s=1.2, f=-1, ph=2)], [TX('HA HA HA!', T(6, 2.6), y=380, size=100, dur=1.6)], [TG(6, 'SERAHKAN HARTA KALIAN!', RED, .4, 580, 46)], m='tense'),
 sc(7, D, [F('gondo', 230, 'idle', 'angry'), MV(F('raka', 820, 'sit', 'sleep', s=1.2, f=-1, cloak=True, until=T(7, 2.4)), 820, FY, 0, .1), F('raka', 820, 'idle', 'calm', f=-1, cloak=True, at=T(7, 2.4))], HK(7, 'SIAPA', 'DIA?'), m='sad'),
 sc(8, D, [F('raka', 540, 'idle', 'calm', s=1.8, y=1270, cloak=True, until=T(8, 2.0)), F('raka', 540, 'point', 'angry', s=1.8, y=1270, sword=True, at=T(8, 2.0)), IT('sparkle', 870, 700, 120, at=T(8, 2.6))], [TX('RAKA!', T(8, 4.6), y=370, size=150, dur=2.4)], [TG(8, 'SANG KESATRIA', '#2f63c9', 5.6, 560, 46)], m='triumph', sfx=clang(8, 2.0)),
 sc(9, D, [F('raka', 290, 'point', 'calm', s=1.6, sword=True), F('gondo', 830, 'idle', 'angry', s=1.5, f=-1)], tags=[TG(9, 'TURUN DARI KAPAL INI', '#2f63c9', .2, 500, 46)], m='tense'),
 sc(10, D, [F('pirate', 170, 'slash', 'angry', until=T(10, 4.6)), F('pirate', 900, 'slash', 'angry', f=-1, ph=2, until=T(10, 4.6)), F('pirate', 170, 'fall', 'scared', at=T(10, 4.6)), F('pirate', 900, 'fall', 'scared', f=-1, at=T(10, 4.6)),
             F('raka', 540, 'idle', 'angry', sword=True, until=T(10, 2.4)), F('raka', 540, 'duck', 'angry', sword=True, at=T(10, 2.4), until=T(10, 3.4)), F('raka', 540, 'spin', 'angry', sword=True, at=T(10, 3.4), until=T(10, 4.8)), F('raka', 540, 'duck', 'angry', sword=True, at=T(10, 4.8))],
     [TX('WUSH!', T(10, 3.5), y=480)], [TG(10, '3 LAWAN 1', RED, .4, 590, 50)], m='tense', sfx=[[T(10, 2.4), 'boing', .4], [T(10, 3.4), 'riser', .4, .8], [T(10, 4.7), 'thud', .8]]),
 sc(11, D, [F('raka', 540, 'slash', 'angry', sword=True), F('pirate', 200, 'scared', 'scared', sword=False), F('pirate', 890, 'scared', 'scared', f=-1, sword=False), MV(IT('fsword', 320, 900, 1.3, at=T(11, .5)), 80, 250, T(11, .5), T(11, 1.6)), MV(IT('fsword', 760, 900, 1.3, at=T(11, 2.2)), 1010, 250, T(11, 2.2), T(11, 3.3))],
     [TX('TRANG!', T(11, .4), y=470), TX('TRANG!', T(11, 2.2), y=470)], sfx=clang(11, .4, 2.2), m='tense'),
 sc(12, D, [IT('rope', 540, -120, 1.3, until=T(12, 4.0)), MV(F('raka', 90, 'swing', 'calm', y=1150, sword=True, until=T(12, 4.4)), 640, 1000, T(12, .4), T(12, 4.2)), F('raka', 700, 'duck', 'angry', f=-1, sword=True, at=T(12, 4.4)), F('gondo', 260, 'scared', 'scared'), F('pirate', 930, 'scared', 'scared', s=1.0, y=1150, sword=False)], HK(12, 'TERBANG', 'PAKAI TALI!'), sfx=[[T(12, .4), 'riser', .6, .35], [T(12, 4.4), 'thud', .9]], m='triumph'),
 sc(13, D, [F('gondo', 330, 'slash', 'angry', s=1.6), MV(F('raka', 660, 'idle', 'calm', s=1.6, f=-1, sword=True), 880, FY, T(13, 2.8), T(13, 3.3))], [TX('LUPUT!', T(13, 3.4), '#ffffff', 470, 110)], sfx=[[T(13, 3.0), 'riser', .6, .35]], m='tense'),
 sc(14, D, [F('gondo', 360, 'idle', 'angry', s=1.7, until=T(14, 2.6)), F('gondo', 360, 'hold', 'scared', s=1.7, boxer=True, at=T(14, 2.6)), MV(F('raka', 1000, 'slash', 'angry', s=1.4, f=-1, sword=True), 820, FY, T(14, .4), T(14, 1.0))], [TX('SREET!', T(14, 1.6), y=470), TX('MELOROT!', T(14, 3.4), '#ff5a4a', 470, 120, 1.8)], sfx=[[T(14, 1.6), 'riser', .7, .35], [T(14, 2.6), 'boing', .7]], m='bright'),
 sc(15, D, [MV(F('gondo', 480, 'hold', 'scared', s=1.6, boxer=True), -250, FY, T(15, 3.0), T(15, 5.5)), MV(F('pirate', 800, 'run', 'scared', f=-1, sword=False), -100, FY, T(15, 2.4), T(15, 4.8)), F('raka', 940, 'idle', 'laugh', s=1.3, f=-1)], [TX('MUNDUR!!', T(15, .1), '#ff5a4a', 450, 120, 2.6)], sfx=[[T(15, .2), 'boing', .5]], m='bright'),
 sc(16, DAWN, [MV(IT('boat', 300, 1180, 1.25), 700, 1180, T(16, .5), T(16, 3.0)), IT('boat', 700, 1180, 1.25, spin=True, at=T(16, 3.6))], HK(16, 'KABUR NAIK', 'KAPAL KECIL'), [TG(16, 'BERPUTAR-PUTAR!', RED, 3.8, 620, 52)], sfx=[[T(16, .3), 'waves', .6, 3.0], [T(16, 3.8), 'boing', .5]]),
 sc(17, DAWN, [IT('crates', 850, FY, 1.2), F('raka', 420, 'idle', 'calm', s=1.6, cloak=True, until=T(17, 2.6)), F('raka', 420, 'sit', 'sleep', s=1.6, cloak=True, at=T(17, 2.6))], [TX('Zzz...', T(17, 4.6), '#ffffff', 520, 100, 2.4)], [TG(17, 'BANGUNKAN AKU KALAU SAMPAI', '#2f63c9', 3.6, 640, 38)], m='calm'),
]
last = sc(18, dict(k='rays', a='#ffe8a0', b='#e0392f'), [F('raka', 270, 'point', 'laugh', s=1.0, y=1760, sword=True), F('gondo', 820, 'hold', 'scared', s=1.0, y=1760, boxer=True), dict(k='subbtn', x=540, y=800, s=1.4, t0=round(E[18] - 1.6, 2))], HK(18, 'SUKA CERITA', 'SEPERTI INI?'), m='triumph', tr='cut', pill=['Tulis di komentar ya!', round(E[18] + 1.0, 1), 1050])
last['e'] = E[18] + 2.8
SCENES.append(last)
