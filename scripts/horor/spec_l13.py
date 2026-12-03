import json
LINES = json.load(open('/home/user/GarisCerita/horor-lantai13/script.json'))
_W = json.load(open('/home/user/GarisCerita/horor-lantai13/audio/words_new.json'))
S, E = {}, {}
for w in _W:
    l = w['line'] + 1; S.setdefault(l, w['s']); E[l] = w['e']
S[len(LINES) + 1] = 90.0
END_CARD = S[22] + 3.6
def TG(a, text, col, off, y, size=42): return [text, 540, y, col, round(S[a] + off, 2), size]
def HK(a, t1, t2, size=88): t0 = S[a]; return [[t1, 380, size, round(t0 + .1, 2), '#ff6a5a', 1, round(t0 + 3.0, 2)], [t2, 505, size, round(t0 + .45, 2), '#ffffff', 1, round(t0 + 3.0, 2)]]
def DLG(a, text, off=.2, size=58, y=700, until=None): return [text, y, size, round(S[a] + off, 2), '#ffd9a0', 1, round(until if until else S[a + 1] - .1, 2)]
def sc(a, b, bg, items=(), chars=(), tags=(), kin=(), tr='cut', m='tense', **k): return dict(s=S[a], e=S[b + 1], tr=tr, m=m, bg=bg, items=list(items), chars=list(chars), tags=list(tags), kin=list(kin), **k)
OFF = lambda dead=False: dict(k='kantor', dead=dead)
LOR = dict(k='lorong')
DK = lambda a=.5: dict(k='dark', a=a)
LIFT = lambda x, y, s=1.0, **k: dict(k='lift', x=x, y=y, s=s, **k)
DIM = lambda x, y, s=440, **k: dict(c='BUDI', x=x, y=y, s=s, **k)
SCENES = [
 sc(1, 2, OFF(), [LIFT(540, 1560, 1.0, fl=[[0, '12']]), DK(.35)], tags=[TG(2, 'LIFT BERHENTI', '#5a6a8a', .6, 700), TG(2, 'DI LANTAI 13', '#ff6a5a', 2.2, 820)], kin=HK(1, 'GEDUNG 12 LANTAI', 'LIFT KE LANTAI 13?', 80), m='sad'),
 sc(3, 5, OFF(), [dict(k='dark', a=.3)], [DIM(240, 1810, 430, fc='tired', a='idle'), dict(c='PEJ', x=840, y=1810, s=430, f=-1, fc='worry', a='point', at=S[5] + .6)], [TG(3, 'DIMAS', '#e0a52a', .2, 330), TG(4, 'LEMBUR SENDIRIAN', '#5a6a8a', .5, 450), TG(4, 'LEWAT TENGAH MALAM', '#c0392f', 1.7, 570, 38), TG(5, 'PESAN SATPAM', '#e0a52a', .4, 690), TG(5, 'JANGAN NAIK LIFT SENDIRIAN', '#ff6a5a', 1.6, 810, 32)], m='sad'),
 sc(6, 6, OFF(), [DK(.3)], [DIM(300, 1810, 440, fc='happy', a='cheer')], [TG(6, 'AKU HANYA TERTAWA', '#3fa35b', .2, 330, 40)], m='sad'),
 sc(7, 7, LOR, [LIFT(540, 1560, 1.0, ok=[[S[7] + .3, 0], [S[7] + .9, 1], [S[7] + 3.6, 1], [S[7] + 4.4, 0]], fl=[[0, '11']], inside='lobby'), DK(.3)], [DIM(180, 1810, 400, fc='smile', a='idle')], [TG(7, 'LANTAI 11', '#2f63c9', .3, 330), TG(7, 'TOMBOL LOBI', '#e0a52a', 3.4, 450)], m='tense'),
 sc(8, 8, LOR, [LIFT(540, 1560, 1.0, open=0, fl=[[0, '11'], [S[8] + .8, '10'], [S[8] + 2.0, '9'], [S[8] + 3.1, '9']]), DK(.35)], [DIM(180, 1810, 400, fc='worry', a='idle')], [TG(8, 'TURUN SATU LANTAI', '#5a6a8a', .2, 330, 38), TG(8, 'LALU BERHENTI', '#ff6a5a', 2.8, 450)], m='tense', sfx=[[round(S[8] + 3.2, 2), 'riser', .25, 1.0]]),
 sc(9, 10, LOR, [LIFT(540, 1560, 1.1, ok=[[S[10] + .3, 0], [S[10] + 1.2, 1]], fl=[[0, '13']], inside='lantai13'), DK(.4)], [DIM(180, 1810, 400, fc='wow', a='up')], [TG(9, 'ANGKA 13', '#ff6a5a', .5, 700), TG(10, 'PINTU TERBUKA PELAN', '#5a6a8a', .2, 820)], HK(9, 'LANTAI 13', 'TIDAK ADA!'), sfx=[[round(S[9] + .1, 2), 'boom', .7]]),
 sc(11, 12, OFF(True), [dict(k='ghost', x=800, y=1590, s=1.2, sit=1, a=.85, f=-1), DK(.6)], [DIM(180, 1810, 400, fc='wow', a='up')], [TG(11, 'LORONG GELAP', '#5a6a8a', .3, 700), TG(11, 'LAMPU BERKEDIP', '#e0a52a', 2.2, 820), TG(11, 'MEJA BERDEBU', '#5a6a8a', 4.0, 940)], HK(12, 'DI UJUNG LORONG', 'ADA YANG DUDUK', 78), m='tense'),
 sc(13, 13, OFF(True), [dict(k='ghost', x=800, y=1590, s=1.4, sit=1, a=.95, f=-1), DK(.6)], [DIM(180, 1810, 380, fc='wow', a='up')], [TG(13, 'MENGETIK CEPAT', '#c0392f', .6, 330), TG(13, 'TANPA SUARA', '#5a6a8a', 3.0, 450)], m='tense'),
 sc(14, 14, LOR, [LIFT(540, 1560, 1.1, open=1, fl=[[0, '13']], inside='lantai13'), DK(.45)], [DIM(190, 1810, 400, fc='worry', a='point')], [TG(14, 'TOMBOL TUTUP', '#e0a52a', .2, 330), TG(14, 'TAK MAU MENUTUP', '#ff6a5a', 3.0, 450)], m='tense', sfx=[[round(S[14] + t, 2), 'tap', .8] for t in (.6, 1.2, 1.8, 2.4)]),
 sc(15, 16, OFF(True), [dict(k='ghost', x=540, y=1590, s=1.9, a=1, eyes=1), DK(.6)], [], [TG(16, 'AKU SUDAH LAMA MENUNGGU', '#ff6a5a', .1, 700, 36)], [['GILIRAN PULANG', 820, 90, round(S[16] + 1.6, 2), '#ffd9a0', 1, round(S[17], 2)]] + HK(15, 'KEPALA BERPUTAR', 'PELAN SEKALI', 80), m='tense', sfx=[[round(S[15] + 1.0, 2), 'riser', .25, 2.0]]),
 sc(17, 17, LOR, [LIFT(540, 1560, 1.1, ok=[[S[17] + .2, 1], [S[17] + 1.2, 0]], fl=[[0, '13'], [S[17] + 1.4, '9'], [S[17] + 2.2, '5'], [S[17] + 3.0, '2']], inside='lantai13'), DK(.45)], [DIM(190, 1810, 400, fc='wow', a='up')], [TG(17, 'LIFT MELUNCUR', '#ff6a5a', 1.5, 330)], m='tense', flash=[[S[17] + 1.2, S[17] + 1.5, .4]]),
 sc(18, 19, LOR, [LIFT(900, 1560, .7, open=1, fl=[[0, '1']], inside='lobby'), DK(.25)], [dict(c='BUDI', x=100, y=1810, s=420, fc='wow', a='up', m=[480, 1810, S[18], S[19]]), dict(c='PEJ', x=700, y=1810, s=420, f=-1, fc='worry', a='cross')], [TG(18, 'LARI KELUAR', '#e0a52a', .2, 330), TG(19, 'SATPAM PUCAT', '#5a6a8a', .2, 450)], m='tense'),
 sc(20, 21, LOR, [DK(.3)], [dict(c='PEJ', x=540, y=1860, s=640, fc='worry', a='cross')], [TG(21, 'PADAHAL SENDIRIAN', '#ff6a5a', .1, 330)], [DLG(20, 'MAS, TADI KENAPA NAIK LIFT BERDUA?', .3, 50, 700)], m='sad', sfx=[[round(S[20], 2), 'riser', .22, 1.2]]),
 sc(22, 22, LOR, [LIFT(540, 1560, 1.3, open=1, fl=[[0, '1']], inside='mirror'), DK(.4)], [], [], [['DI CERMIN LIFT', 380, 84, round(S[22] + .6, 2), '#ffd9a0', 1, round(S[22] + 4)], ['ADA DUA BAYANGAN', 505, 84, round(S[22] + 1.6, 2), '#ff6a5a', 1, round(S[22] + 4)], ['SATU TERSENYUM', 640, 88, round(S[22] + 3.8, 2), '#ffffff', 1, round(S[22] + 7)]], pill=['Berani naik lift sendirian tengah malam?', round(END_CARD - .2, 1), 1620], m='sad', sfx=[[round(S[22] + 3.8, 2), 'boom', .7]]),
]
SCENES[-1]['e'] = S[22] + 9
