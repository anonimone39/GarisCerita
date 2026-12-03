import json
LINES = json.load(open('/home/user/GarisCerita/horor-pocong/script.json'))
_W = json.load(open('/home/user/GarisCerita/horor-pocong/audio/words_new.json'))
S, E = {}, {}
for w in _W:
    l = w['line'] + 1; S.setdefault(l, w['s']); E[l] = w['e']
S[len(LINES) + 1] = 140.0
END_CARD = S[32] + 3.0
def TG(a, text, col, off, y, size=42): return [text, 540, y, col, round(S[a] + off, 2), size]
def HK(a, t1, t2, size=88): t0 = S[a]; return [[t1, 380, size, round(t0 + .1, 2), '#ffd23a', 1, round(t0 + 3.0, 2)], [t2, 505, size, round(t0 + .45, 2), '#ffffff', 1, round(t0 + 3.0, 2)]]
def sc(a, b, bg, items=(), chars=(), tags=(), kin=(), tr='cut', m='bright', **k): return dict(s=S[a], e=S[b + 1], tr=tr, m=m, bg=bg, items=list(items), chars=list(chars), tags=list(tags), kin=list(kin), **k)
KOS = lambda lamp=.85: dict(k='kos', lamp=lamp, bright=1)
OFFICE = dict(k='kantor', dead=False)
BAYU = lambda x, y, s=430, **k: dict(c='BUDI', x=x, y=y, s=s, **k)
PC = lambda x, y, s=1.0, **k: dict(k='pocong', x=x, y=y, s=s, **k)
WINPEEK = lambda at, until=None, face='scared': dict(k='pocong', x=840, y=860, s=.55, face=face, at=at, **({'until': until} if until else {}))
DESK = lambda x=640, y=1560, s=1.0: dict(k='desk', x=x, y=y, s=s)
SCENES = [
 sc(1, 2, KOS(.5), [DESK(), WINPEEK(S[1] + 1.0, face='scared')], [BAYU(240, 1810, 430, fc='tired', a='idle')], tags=[TG(2, 'DIA YANG GEMETARAN', '#c0392f', 1.0, 700, 40)], kin=HK(1, 'POCONG DI KAMAR', 'MALAH DIA TAKUT!', 80), m='tense'),
 sc(3, 4, KOS(.85), [DESK()], [BAYU(240, 1810, 430, fc='tired', a='work')], tags=[TG(3, 'SEMESTER 14', '#2f63c9', 1.0, 700), TG(4, 'REVISI SKRIPSI KE-9', '#e0392f', 1.5, 820, 38)], kin=HK(3, 'REVISI KE-9', 'JAM 02.00')),
 sc(5, 7, KOS(.25), [DESK(), PC(840, 1740, .8, hop=1, face='happy', m=[560, 1740, S[7] + .3, S[8]], at=S[7] + .3)], [BAYU(240, 1810, 430, fc='wow', a='up')], tags=[TG(5, 'LAMPU BERKEDIP', '#e0a52a', .2, 330), TG(7, 'POCONG MELOMPAT MASUK', '#5a6a8a', .3, 450, 36)], kin=[['HIHIHIHI...', 700, 100, round(S[6] + .1, 2), '#ffd9a0', 1, round(S[7], 2)]], sfx=[[round(S[7] + .6, 2), 'boing', .5, 300], [round(S[7] + 1.4, 2), 'boing', .5, 340]]),
 sc(8, 9, KOS(.85), [DESK(), PC(560, 1740, .8, hop=1, face='happy', ph=1, until=S[9] + .1), PC(560, 1740, .8, face='scared', fall=[[S[9], 0], [S[9] + .25, 1]], at=S[9] + .1)], [BAYU(240, 1810, 430, fc='wow', a='up')], tags=[TG(8, 'TALI KAFAN NYANGKUT', '#e07a1a', 1.0, 330, 38)], kin=HK(8, 'TALI KAFAN', 'NYANGKUT!') + [['GEDEBUK!', 700, 130, round(S[9] + .3, 2), '#ffd23a', 1, round(S[10], 2)]], flash=[[S[9] + .25, S[9] + .45, .5]], sfx=[[round(S[9] + .3, 2), 'thud', .8]]),
 sc(10, 12, KOS(.85), [DESK(), PC(560, 1740, .8, fall=1, face='shy', blush=1)], [BAYU(240, 1810, 430, fc='flat', a='cross')], tags=[TG(10, 'SALING MENATAP', '#5a6a8a', .2, 330), TG(12, 'AKU POCONG MAGANG', '#e07a1a', .2, 450), TG(12, 'HARI PERTAMA KERJA', '#3fa35b', 1.4, 570)]),
 sc(13, 14, KOS(.85), [DESK(), PC(560, 1760, .85, face='shy', blush=1, look=1), WINPEEK(S[14], face='happy')], [BAYU(220, 1810, 430, fc='wow', a='idle')], tags=[TG(13, 'TOLONG PURA-PURA TAKUT', '#e0392f', .3, 330, 38), TG(14, 'SENIOR MENILAI DARI JENDELA', '#7a4bc4', .2, 450, 34)]),
 sc(15, 16, KOS(.85), [DESK(), PC(560, 1760, .85, face='shy', blush=1)], [BAYU(220, 1810, 430, fc='flat', a='cross')], tags=[TG(15, 'AKU SUDAH KEBAL', '#3fa35b', .6, 700)], kin=HK(16, 'DOSEN LEBIH', 'SERAM DARI POCONG', 78)),
 sc(17, 19, KOS(.85), [DESK(), PC(500, 1760, .85, face='scared', tremble=1)], [BAYU(160, 1810, 400, fc='smile', a='idle'), dict(c='BOSS', x=900, y=1810, s=520, f=-1, fc='grin', a='cross', at=S[18])], tags=[TG(17, 'SERAM GIMANA?', '#e0a52a', .2, 330)], kin=[['REVISI LAGI...', 520, 84, round(S[18] + .6, 2), '#ff6a5a', 1, round(S[19], 2)], ['LEVEL SENIOR!', 520, 88, round(S[19] + 1.0, 2), '#ffd23a', 1, round(S[20], 2)]], sfx=[[round(S[18] + .6, 2), 'riser', .2, 1.2]]),
 sc(20, 22, KOS(.85), [DESK(), PC(560, 1760, .85, face='happy', ph=2)], [BAYU(230, 1810, 430, fc='happy', a='work')], tags=[TG(20, 'BEGADANG BERSAMA', '#3fa35b', .3, 700), TG(21, 'MERAPIKAN TALI KAFAN', '#5a6a8a', 1.0, 820, 38), TG(22, 'PARAGRAF KURANG KUAT', '#e0392f', .2, 940, 38)], kin=HK(20, 'POCONG', 'JADI KONSULTAN')),
 sc(23, 25, KOS(.85), [DESK(), PC(560, 1760, .85, face='smile', glasses=1)], [BAYU(230, 1810, 430, fc='wow', a='up')], tags=[TG(23, 'BISA BACA SKRIPSI?', '#2f63c9', .3, 330), TG(24, 'AKU DULU DOSEN', '#e0392f', .4, 450, 46), TG(25, 'AKU LANGSUNG DIAM', '#5a6a8a', .1, 570, 40)]),
 sc(26, 28, OFFICE, [], [dict(c='BOSS', x=680, y=1810, s=520, f=-1, fc='happy', a='point'), BAYU(240, 1810, 400, fc='wow', a='up')], tags=[TG(26, 'PAGI HARINYA', '#e0a52a', .2, 330), TG(26, 'DOSEN TERSENYUM', '#3fa35b', 1.6, 450)], kin=HK(26, 'SKRIPSI', 'ACC!') + [['ACC!', 700, 150, round(S[27] + .1, 2), '#33e060', 1, round(S[28], 2)]], m='triumph', sfx=[[round(S[27] + .2, 2), 'chime', .5, 1318]]),
 sc(29, 29, KOS(.85), [WINPEEK(S[29] + .2, face='happy'), dict(k='pocong', x=840, y=1500, s=.55, hop=1, face='happy', f=1, m=[880, 1500, S[29], S[30]])], [BAYU(240, 1810, 430, fc='wow', a='up')], tags=[TG(29, 'MELOMPAT GIRANG', '#3fa35b', .6, 330)], m='triumph'),
 sc(30, 32, dict(k='plain', a='#2a2f45', b='#10142a'), [dict(k='notif', x=540, y=1150, s=1.1, starsAt=[S[32] + .3, S[32] + .6, S[32] + .9, S[32] + 1.2, S[32] + 1.5])], [], tags=[TG(31, 'POCONG MINTA NILAI', '#7a4bc4', .6, 330, 40)], pill=['Kasih bintang berapa ke pocongmu? Komentar!', round(END_CARD - .2, 1), 1620], m='triumph', sfx=[[round(S[32] + t, 2), 'chime', .4, 1000 + i * 100] for i, t in enumerate((.3, .6, .9, 1.2, 1.5))]),
]
SCENES[-1]['e'] = S[32] + 8
