import json
LINES = json.load(open('/home/user/GarisCerita/horor-kamar7/script.json'))
_W = json.load(open('/home/user/GarisCerita/horor-kamar7/audio/words_new.json'))
S, E = {}, {}
for w in _W:
    l = w['line'] + 1; S.setdefault(l, w['s']); E[l] = w['e']
S[len(LINES) + 1] = 110.0
END_CARD = S[32] + 3.6
def TG(a, text, col, off, y, size=42): return [text, 540, y, col, round(S[a] + off, 2), size]
def HK(a, t1, t2, size=88): t0 = S[a]; return [[t1, 380, size, round(t0 + .1, 2), '#ff6a5a', 1, round(t0 + 3.0, 2)], [t2, 505, size, round(t0 + .45, 2), '#ffffff', 1, round(t0 + 3.0, 2)]]
def sc(a, b, bg, items=(), chars=(), tags=(), kin=(), tr='cut', m='tense', **k): return dict(s=S[a], e=S[b + 1], tr=tr, m=m, bg=bg, items=list(items), chars=list(chars), tags=list(tags), kin=list(kin), **k)
KOS = lambda lamp=.25: dict(k='kos', lamp=lamp)
LOR = dict(k='lorong')
DK = lambda a=.5: dict(k='dark', a=a)
RANI = lambda x, y, s=440, **k: dict(c='SCI', x=x, y=y, s=s, **k)
KN = lambda ts, x=860, y=1000: dict(k='knock', x=x, y=y, ts=ts)
def TOK(ts): return [['TOK.', 700, 150, round(t, 2), '#ffd9a0', 1, round(t + .9, 2)] for t in ts]
def TAPS(ts): return [[round(t, 2), 'tap', .9] for t in ts]
SCENES = [
 sc(1, 1, KOS(.1), [dict(k='bed', x=420, y=1560, s=1.0), KN([S[1] + 1.4, S[1] + 2.2, S[1] + 3.0], 860, 900), DK(.55)], kin=HK(1, 'JAM 03.00', 'ADA YANG MENGETUK', 80), sfx=TAPS([S[1] + 1.4, S[1] + 2.2, S[1] + 3.0]), m='sad'),
 sc(2, 2, LOR, [DK(.5)], [], [TG(2, 'KAMAR SEBELAH', '#5a6a8a', .7, 330), TG(2, 'KOSONG 5 TAHUN', '#c0392f', 2.2, 450)], m='sad'),
 sc(3, 5, LOR, [DK(.4)], [RANI(260, 1810, 440, fc='smile', a='wave')], [TG(4, 'KOS MURAH', '#5a6a8a', .6, 700), TG(4, 'DEKAT STASIUN LAMA', '#5a6a8a', 1.8, 820, 38), TG(5, 'KAMAR 8', '#e0a52a', .2, 940)], HK(3, 'KAMAR 7', 'SELALU TERKUNCI'), m='sad'),
 sc(6, 6, LOR, [DK(.5)], [RANI(180, 1810, 400, fc='worry', a='idle')], [TG(6, 'KAMAR 7', '#c0392f', .8, 330), TG(6, 'SELALU TERKUNCI', '#5a6a8a', 3.6, 450, 40), TG(6, 'LORONG LEBIH DINGIN', '#2f63c9', 5.6, 570, 38)], m='tense'),
 sc(7, 7, LOR, [DK(.4)], [RANI(220, 1810, 400, fc='smile', a='idle'), dict(c='IBU', x=830, y=1810, s=420, f=-1, fc='smile', a='point')], [TG(7, 'KATA IBU KOS', '#5a6a8a', .4, 330), TG(7, 'HANYA UNTUK MENYIMPAN BARANG', '#e0a52a', 1.8, 450, 32)], m='sad'),
 sc(8, 9, KOS(.1), [dict(k='bed', x=420, y=1560, s=1.0), KN([S[9] + .2, S[9] + 1.4, S[9] + 2.6], 860, 900), DK(.55)], kin=HK(8, 'SUARA ITU', 'TAHU NAMAKU') + TOK([S[9] + .2, S[9] + 1.4, S[9] + 2.6]), sfx=TAPS([S[9] + .2, S[9] + 1.4, S[9] + 2.6]), tags=[TG(8, 'TERBANGUN KARENA SUARA', '#5a6a8a', 1.8, 700, 36)]),
 sc(10, 11, KOS(.1), [dict(k='bed', x=420, y=1560, s=1.0, sleep=False), DK(.55)], [RANI(300, 1810, 440, fc='worry', a='idle')], [TG(10, 'DARI DINDING SEBELAH', '#5a6a8a', .2, 330, 38), TG(11, 'AKU DIAM', '#c0392f', .1, 450, 46)]),
 sc(12, 13, KOS(.1), [dict(k='bed', x=420, y=1560, s=1.0, sleep=False), dict(k='ghost', x=900, y=1530, s=1.4, a=.3, f=-1), DK(.5)], [RANI(250, 1810, 440, fc='wow', a='up')], [TG(12, 'SUARA PEREMPUAN', '#5a6a8a', .2, 330)], [['BOLEH PINJAM SISIRMU?', 700, 64, round(S[13] + .2, 2), '#ffd9a0', 1, round(S[14] - .1, 2)]], sfx=[[round(S[13] + .2, 2), 'riser', .22, 1.6]]),
 sc(14, 14, KOS(.1), [DK(.5)], [RANI(540, 1860, 640, fc='worry', a='cross')], [TG(14, 'BELUM PERNAH', '#5a6a8a', .6, 330), TG(14, 'MENYEBUT NAMA', '#5a6a8a', 1.7, 450), TG(14, 'PADA SIAPA PUN', '#c0392f', 2.6, 570)]),
 sc(15, 16, KOS(.1), [dict(k='bed', x=420, y=1560, s=1.0, sleep=False), KN([S[15] + 1.2, S[15] + 1.7, S[15] + 2.2, S[15] + 2.7], 860, 900), dict(k='ghost', x=900, y=1530, s=1.5, a=.38, f=-1), DK(.55)], [RANI(250, 1810, 440, fc='worry', a='up')], [TG(16, 'AKU TAHU', '#c0392f', .3, 700), TG(16, 'KAMU BELUM TIDUR', '#c0392f', 1.3, 820)], HK(15, 'MALAM KEDUA', 'LEBIH KERAS!'), sfx=TAPS([S[15] + 1.2, S[15] + 1.7, S[15] + 2.2, S[15] + 2.7])),
 sc(17, 18, LOR, [DK(.3)], [RANI(240, 1810, 420, fc='worry', a='idle'), dict(c='IBU', x=820, y=1810, s=440, f=-1, fc='worry', a='cross')], [TG(17, 'PAGI HARINYA', '#e0a52a', .3, 330), TG(18, 'WAJAHNYA PUCAT', '#c0392f', .1, 450)], m='sad'),
 sc(19, 19, LOR, [dict(k='ghost', x=540, y=1500, s=1.5, a=.22), DK(.5)], [], [TG(19, 'DULU ADA PENGHUNI', '#5a6a8a', .5, 330, 38), TG(19, 'BERNAMA SARI', '#e0a52a', 2.2, 450)], [['SARI', 700, 150, round(S[19] + 2.6, 2), '#ff6a5a', 1, round(S[19] + 5.0, 2)]], m='tense'),
 sc(20, 21, KOS(.1), [dict(k='bed', x=420, y=1560, s=1.0, sleep=False), dict(k='wardrobe', x=150, y=1520, s=1.0), DK(.55)], [RANI(560, 1810, 440, fc='worry', a='cross')], [TG(21, 'JAM 03.00 TEPAT', '#ff6a5a', .2, 700)], HK(20, 'MALAM KETIGA', 'TAK BERANI TIDUR', 80), sfx=[[round(S[21], 2), 'heart', .5]]),
 sc(22, 22, KOS(.1), [dict(k='bed', x=420, y=1560, s=1.0, sleep=False), KN([S[22] + .4, S[22] + 1.6, S[22] + 2.8], 860, 900), dict(k='wardrobe', x=150, y=1520, s=1.0), DK(.55)], [RANI(560, 1810, 440, fc='wow', a='up')], kin=TOK([S[22] + .4, S[22] + 1.6, S[22] + 2.8]), sfx=TAPS([S[22] + .4, S[22] + 1.6, S[22] + 2.8])),
 sc(23, 24, KOS(.1), [dict(k='wardrobe', x=800, y=1520, s=1.2, eyes=1), KN([S[24] + .2, S[24] + 1.1, S[24] + 2.0], 800, 1000), DK(.55)], [RANI(250, 1810, 440, fc='wow', a='up')], [TG(23, 'BUKAN DARI DINDING', '#5a6a8a', .6, 330), TG(24, 'DARI DALAM KAMARKU', '#ff6a5a', .3, 450)], sfx=TAPS([S[24] + .2, S[24] + 1.1, S[24] + 2.0])),
 sc(25, 25, KOS(.05), [dict(k='wardrobe', x=800, y=1520, s=1.2, eyes=1, open=1), dict(k='ghost', x=800, y=1500, s=1.5, a=.55, eyes=1), DK(.6)], [RANI(250, 1810, 440, fc='wow', a='up')], kin=[['DARI BALIK LEMARI', 700, 80, round(S[25] + .2, 2), '#ff6a5a', 1, round(S[26] - .05, 2)]], flash=[[S[25] + .1, S[25] + .35, .55]], sfx=[[round(S[25] + .1, 2), 'boom', .8]]),
 sc(26, 26, LOR, [DK(.4)], [dict(c='SCI', x=60, y=1810, s=440, fc='wow', a='up', m=[980, 1810, S[26], S[27] - .2])], [TG(26, 'LARI KELUAR', '#e0a52a', .3, 330), TG(26, 'TANPA MENOLEH', '#c0392f', 1.6, 450)], m='tense'),
 sc(27, 27, dict(k='taksi'), [dict(k='phone', x=540, y=1280, s=.9, label='03:00')], [], [TG(27, 'DI DALAM TAKSI', '#5a6a8a', .6, 700), TG(27, 'MEMBUKA GALERI', '#2f63c9', 3.0, 820)], HK(27, 'FOTO DI', 'GALERI PONSEL'), m='sad'),
 sc(28, 28, dict(k='taksi'), [dict(k='phone', x=540, y=1280, s=1.05, label='FOTO BARU')], [], [TG(28, 'FOTO BARU', '#2f63c9', .4, 330), TG(28, 'DIAMBIL 03.00', '#ff6a5a', 1.8, 450)], m='tense'),
 sc(29, 29, dict(k='taksi'), [dict(k='phone', x=540, y=1280, s=1.1, label='03:00', photo=1)], [], [TG(29, 'FOTOKU SENDIRI', '#e0a52a', .4, 330), TG(29, 'SEDANG TIDUR', '#5a6a8a', 1.2, 450)], m='tense'),
 sc(30, 30, dict(k='taksi'), [dict(k='phone', x=540, y=1280, s=1.25, label='03:00', photo=2), DK(.3)], [], [TG(30, 'PEREMPUAN BERAMBUT PANJANG', '#ff6a5a', 1.0, 330, 34), TG(30, 'MENYISIR RAMBUTKU', '#ff6a5a', 3.8, 450, 38)], flash=[[S[30] + .5, S[30] + .8, .4]], sfx=[[round(S[30] + .1, 2), 'riser', .25, 1.2], [round(S[30] + .7, 2), 'boom', .7]]),
 sc(31, 31, KOS(.1), [dict(k='bed', x=420, y=1560, s=1.0), dict(k='ghost', x=640, y=1500, s=1.5, sit=1, comb=1, a=.9, f=-1), DK(.55)], [], [TG(31, 'KETUKAN ITU', '#5a6a8a', .5, 330), TG(31, 'BUKAN MINTA DIBUKAKAN', '#ff6a5a', 1.8, 450, 36)], m='tense'),
 sc(32, 32, KOS(.05), [dict(k='ghost', x=540, y=1560, s=2.0, a=1, eyes=1), DK(.65)], [], [], [['SUDAH MASUK.', 430, 110, round(S[32] + 1.6, 2), '#ff6a5a', 1, round(S[32] + 5.0, 2)]], pill=['Berani tinggal di kos tua? Tulis di komentar', round(END_CARD - .2, 1), 1620], m='sad', flash=[[S[32] + 1.6, S[32] + 1.9, .35]], sfx=[[round(S[32] + 1.6, 2), 'boom', .8]]),
]
SCENES[-1]['e'] = S[32] + 9
