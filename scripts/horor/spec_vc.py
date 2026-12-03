import json
LINES = json.load(open('/home/user/GarisCerita/horor-videocall/script.json'))
_W = json.load(open('/home/user/GarisCerita/horor-videocall/audio/words_new.json'))
S, E = {}, {}
for w in _W:
    l = w['line'] + 1; S.setdefault(l, w['s']); E[l] = w['e']
S[len(LINES) + 1] = 80.0
END_CARD = S[22] + 3.6
def TG(a, text, col, off, y, size=42): return [text, 540, y, col, round(S[a] + off, 2), size]
def HK(a, t1, t2, size=88): t0 = S[a]; return [[t1, 380, size, round(t0 + .1, 2), '#ff6a5a', 1, round(t0 + 3.0, 2)], [t2, 505, size, round(t0 + .45, 2), '#ffffff', 1, round(t0 + 3.0, 2)]]
def DLG(a, text, off=.2, size=58, y=700, until=None): return [text, y, size, round(S[a] + off, 2), '#ffd9a0', 1, round(until if until else S[a + 1] - .1, 2)]
def sc(a, b, bg, items=(), chars=(), tags=(), kin=(), tr='cut', m='tense', **k): return dict(s=S[a], e=S[b + 1], tr=tr, m=m, bg=bg, items=list(items), chars=list(chars), tags=list(tags), kin=list(kin), **k)
KOS = lambda lamp=.25: dict(k='kos', lamp=lamp)
DK = lambda a=.5: dict(k='dark', a=a)
DINA = lambda x, y, s=440, **k: dict(c='SCI', x=x, y=y, s=s, **k)
CP = lambda x, y, s, modes: dict(k='callphone', x=x, y=y, s=s, modes=modes)
SCENES = [
 sc(1, 2, KOS(.1), [CP(540, 1180, .95, [[0, 'ring']]), DK(.5)], tags=[TG(2, 'TIGA HARI LALU', '#5a6a8a', .7, 700), TG(2, 'LEWAT VIDEO CALL', '#c0392f', 2.4, 820)], kin=HK(1, 'SAHABATKU MATI', 'LALU MENELPON', 80), m='sad'),
 sc(3, 5, KOS(.7), [], [DINA(260, 1810, 430, fc='happy', a='cheer'), dict(c='IBU', x=830, y=1810, s=430, f=-1, fc='happy', a='cheer')], [TG(3, 'DINA', '#e0a52a', .2, 330), TG(4, 'SAHABAT SEJAK SMP', '#2f63c9', .5, 450, 38), TG(5, 'KECELAKAAN', '#c0392f', 1.4, 570), TG(5, 'IKUT KE PEMAKAMAN', '#5a6a8a', 3.0, 690, 38)], m='sad'),
 sc(6, 6, KOS(.12), [dict(k='bed', x=420, y=1560, s=1.0, sleep=False), CP(850, 1450, .5, [[0, 'ring']]), DK(.55)], [DINA(280, 1810, 440, fc='worry', a='idle')], [TG(6, 'PUKUL 12 TEPAT', '#ff6a5a', 3.2, 700)], HK(6, 'MALAM KETIGA', 'SETELAH PEMAKAMAN', 80)),
 sc(7, 8, KOS(.1), [CP(540, 1250, 1.0, [[0, 'ring']]), DK(.5)], [DINA(190, 1820, 380, fc='wow', a='up')], [TG(7, 'NAMA RAYA', '#ff6a5a', .5, 330), TG(8, 'TOMBOL HIJAU', '#33c060', 1.4, 450)], sfx=[[round(S[7], 2), 'heart', .5]]),
 sc(9, 10, KOS(.08), [CP(540, 1250, 1.0, [[0, 'dark']]), DK(.6)], [DINA(190, 1820, 380, fc='worry', a='up')], [TG(9, 'LAYAR GELAP', '#5a6a8a', .3, 330), TG(9, 'NAPAS YANG BERAT', '#c0392f', 2.0, 450), TG(10, 'SUARA YANG DIKENAL', '#e0a52a', .4, 570, 38)], m='tense', sfx=[[round(S[9], 2), 'riser', .22, 2.0]]),
 sc(11, 13, KOS(.08), [CP(850, 1250, .75, [[0, 'dark']]), dict(k='ghost', x=470, y=1530, s=1.3, a=.18), DK(.6)], [DINA(200, 1820, 400, fc='worry', a='up')], kin=HK(11, 'SUARA ITU', 'SANGAT DIKENAL') + [DLG(11, 'KENAPA KAMU TIDAK DATANG KE KAMARKU?', 3.0, 46), DLG(12, 'RAY, KAMU SUDAH MENINGGAL', .2, 56, 700), DLG(13, 'AKU KEDINGINAN... NYALAKAN LAMPUNYA', .2, 46, 700, S[14] - .1)]),
 sc(14, 15, KOS(.95), [CP(850, 1300, .75, [[0, 'dark'], [S[15] + 1.2, 'dark']])], [DINA(260, 1810, 440, fc='worry', a='point')], [TG(14, 'LAMPU MENYALA', '#e0a52a', .5, 330), TG(15, 'LAYAR IKUT TERANG', '#2f63c9', .2, 450)], m='tense'),
 sc(16, 17, KOS(.5), [CP(540, 1260, 1.05, [[0, 'video']]), DK(.35)], [], [TG(16, 'BUKAN KAMAR RAYA', '#ff6a5a', .3, 330), TG(17, 'KAMARKU SENDIRI', '#c0392f', .3, 450), TG(17, 'DIREKAM DARI BELAKANG', '#5a6a8a', 1.6, 570, 36)], m='tense', sfx=[[round(S[16], 2), 'riser', .25, 1.4]]),
 sc(18, 18, KOS(.5), [CP(540, 1260, 1.15, [[0, 'video']]), DK(.3)], [], [TG(18, 'DIRIKU DI TEPI RANJANG', '#e0a52a', .5, 330, 38), TG(18, 'MEMEGANG PONSEL', '#5a6a8a', 2.2, 450)], m='tense'),
 sc(19, 20, KOS(.15), [dict(k='bed', x=300, y=1560, s=.9, sleep=False), dict(k='ghost', x=760, y=1530, s=1.7, a=.92, wet=1, eyes=1), DK(.55)], [DINA(520, 1810, 440, fc='wow', a='up')], [TG(19, 'RAMBUT BASAH', '#9ad0f0', 2.0, 700), TG(19, 'WAJAH PUCAT', '#e8ecf4', 3.4, 820)], HK(19, 'DI BELAKANGKU', 'ADA SESEORANG') + [DLG(20, 'JANGAN MENOLEH YA, DIN', .4, 64, 940)], sfx=[[round(S[19], 2), 'boom', .7], [round(S[20] + .3, 2), 'riser', .22, 1.5]]),
 sc(21, 21, KOS(0), [DK(.92)], [], [], [['PONSEL MATI', 760, 90, round(S[21] + .1, 2), '#ff6a5a', 1, round(S[22], 2)]], flash=[[S[21], S[21] + .25, .6]], m='sad'),
 sc(22, 22, KOS(.06), [dict(k='drip', x=640, y=1180, t0=S[22] + 1.4), DK(.6)], [DINA(520, 1880, 760, fc='wow', a='idle')], [], [['SETETES AIR DINGIN', 380, 84, round(S[22] + 1.2, 2), '#9ad0f0', 1, round(S[22] + 5)]], pill=['Berani angkat video call tengah malam? Komentar', round(END_CARD - .2, 1), 1620], m='sad', sfx=[[round(S[22] + 2.4, 2), 'tap', .6]]),
]
SCENES[-1]['e'] = S[22] + 9
