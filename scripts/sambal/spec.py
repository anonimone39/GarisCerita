import json
LINES = json.load(open('/home/user/GarisCerita/sambal/script.json'))
_W = json.load(open('/home/user/GarisCerita/sambal/audio/words_new.json'))
S, E = {}, {}
for w in _W:
    l = w['line'] + 1; S.setdefault(l, w['s']); E[l] = w['e']
S[len(LINES) + 1] = 100.0
END_CARD = S[11] + 8.4
def TG(a, text, col, off, y, size=42): return [text, 540, y + 85, col, round(S[a] + off, 2), size]
def HK(a, t1, t2, size=88): t0 = S[a]; return [[t1, 380, size, round(t0 + .1, 2), '#ffd23a', 1, round(t0 + 3.0, 2)], [t2, 505, size, round(t0 + .45, 2), '#ffffff', 1, round(t0 + 3.0, 2)]]
def sc(a, b, bg, items=(), chars=(), tags=(), kin=(), tr='whip', m='bright', **k): return dict(s=S[a], e=S[b + 1], tr=tr, m=m, bg=bg, items=list(items), chars=list(chars), tags=list(tags), kin=list(kin), **k)
WARM = lambda a='#fff0c6', b='#e8863a': dict(k='rays', a=a, b=b)
KIT = dict(k='cafe')
IT = lambda k, x, y, s=1.0, **o: dict(k=k, x=x, y=y - 330, s=round(s * 1.65, 2), **o)
def TAPS(a, b, step=.34): n = int((b - a) / step); return [[round(a + i * step, 2), 'tap', .5] for i in range(n)]
SCENES = [
 sc(1, 1, WARM(), [IT('nasi', 540, 1560, .85), dict(k='sparkle', x=250, y=980, s=60, at=S[1] + 1.2), dict(k='sparkle', x=830, y=940, s=55, at=S[1] + 1.8)], kin=HK(1, 'SAMBAL TERASI', 'BIKIN NAMBAH NASI!', 80)),
 sc(2, 2, WARM('#fff0c6', '#d9382a'), [IT('chilies', 540, 1560, 1.1)], tags=[TG(2, 'CABAI MERAH', '#d9382a', .5, 620, 46), TG(2, 'CABAI RAWIT', '#e8661a', 1.6, 730, 46)], kin=HK(2, 'BAHAN UTAMA', 'CABAI!', 84)),
 sc(3, 3, WARM('#fff0c6', '#b0407a'), [IT('onions', 540, 1560, 1.15)], tags=[TG(3, 'BAWANG MERAH', '#b0407a', .5, 620, 46), TG(3, 'BAWANG PUTIH', '#7a5a3a', 1.6, 730, 46)], kin=HK(3, 'BUMBU DASAR', 'BAWANG!', 84)),
 sc(4, 4, WARM('#fff0c6', '#e8392b'), [IT('tomato', 540, 1600, 1.25)], tags=[TG(4, '1 BUAH TOMAT', '#e8392b', .5, 640, 50)], kin=HK(4, 'TOMAT', 'BIAR SEGAR', 88)),
 sc(5, 5, dict(k='rays', a='#ffd9a0', b='#7a2a10'), [IT('terasifire', 540, 1600, 1.5)], tags=[TG(5, 'BAKAR TERASI', '#ff8a2a', 2.2, 640, 50), TG(5, 'SAMPAI HARUM', '#ffd23a', 3.0, 750, 46)], kin=HK(5, 'RAHASIANYA', 'BAKAR TERASI DULU!', 80), sfx=[[round(S[5] + .3, 2), 'crackle', .55, 3.0]], m='tense'),
 sc(6, 6, KIT, [IT('wajan', 500, 1560, 1.2, wilt=1)], tags=[TG(6, 'GORENG SEBENTAR', '#e8661a', .6, 640, 48), TG(6, 'SAMPAI LAYU', '#7a5a3a', 1.7, 750, 46)], kin=HK(6, 'DIGORENG', 'SEBENTAR!', 88), sfx=[[round(S[6] + .2, 2), 'crackle', .6, 2.2]]),
 sc(7, 7, KIT, [IT('cobek', 540, 1560, 1.25, fill=1, ulek=False)], tags=[TG(7, 'MASUK COBEK', '#5a5f69', .4, 640, 48), TG(7, '+ GARAM', '#ffffff', 2.4, 740, 46), TG(7, '+ GULA', '#ffd23a', 3.0, 830, 46)], kin=HK(7, 'MASUK COBEK', 'GARAM & GULA', 82)),
 sc(8, 8, KIT, [IT('cobek', 540, 1560, 1.25, fill=1, pound=True, fine=True)], tags=[TG(8, 'ULEK!', '#d9382a', .6, 640, 60), TG(8, 'KASAR ATAU HALUS', '#ffffff', 1.8, 750, 46)], kin=HK(8, 'ULEK SESUAI', 'SELERAMU!', 88), sfx=TAPS(S[8] + .3, S[9] - .3), m='bright'),
 sc(9, 9, WARM('#f4ffd0', '#4aa83a'), [IT('lime', 540, 1560, 1.7), dict(k='sparkle', x=800, y=980, s=55, at=S[9] + 1.6)], tags=[TG(9, 'JERUK LIMAU', '#4aa83a', .6, 640, 48)], kin=HK(9, 'TERAKHIR', 'PERAS LIMAU', 88)),
 sc(10, 10, WARM('#fff0c6', '#d9382a'), [IT('nasi', 540, 1560, .85), dict(k='sparkle', x=230, y=960, s=60, at=S[10] + 1.0), dict(k='sparkle', x=850, y=900, s=55, at=S[10] + 1.6), dict(k='sparkle', x=560, y=860, s=50, at=S[10] + 2.2)], tags=[TG(10, 'SAMBAL TERASI', '#d9382a', .4, 640, 52), TG(10, 'SIAP DISANTAP!', '#ffffff', 1.4, 750, 46)], kin=HK(10, 'SIAP', 'DISANTAP!', 92), sfx=[[round(S[10] + 1.0, 2), 'sparkle', .4]], m='triumph'),
 sc(11, 11, dict(k='rays', a='#ffe8a0', b='#e0392f'), [IT('chilies', 250, 1580, .5), IT('cobek', 830, 1580, .42, ulek=False), dict(k='subbtn', x=540, y=800, s=1.4, t0=S[11] + 5.0)], kin=[['SAMBAL', 380, 90, round(S[11] + .4, 2), '#ffd23a', 1, round(S[11] + 4.6, 2)], ['FAVORITMU?', 505, 100, round(S[11] + .9, 2), '#ffffff', 1, round(S[11] + 4.6, 2)]], pill=['Pedas banget atau sedang? Tulis di komentar!', round(END_CARD - .2, 1), 1620], tr='cut', m='triumph'),
]
SCENES[-1]['e'] = S[11] + 9.8
