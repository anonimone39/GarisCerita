import json
LINES = json.load(open('/home/user/GarisCerita/krakatau/script.json'))
_W = json.load(open('/home/user/GarisCerita/krakatau/audio/words_new.json'))
S, E = {}, {}
for w in _W:
    l = w['line'] + 1; S.setdefault(l, w['s']); E[l] = w['e']
S[len(LINES) + 1] = 102.0
END_CARD = S[21] + 4.0
def TG(a, text, col, off, y, size=42): return [text, 540, y, col, round(S[a] + off, 2), size]
def HK(a, t1, t2, size=88): t0 = S[a]; return [[t1, 380, size, round(t0 + .1, 2), '#ffd23a', 1, round(t0 + 3.0, 2)], [t2, 505, size, round(t0 + .45, 2), '#ffffff', 1, round(t0 + 3.0, 2)]]
def sc(a, b, bg, items=(), chars=(), tags=(), kin=(), tr='whip', m='tense', **k): return dict(s=S[a], e=S[b + 1], tr=tr, m=m, bg=bg, items=list(items), chars=list(chars), tags=list(tags), kin=list(kin), **k)
def MP(cam, **k): return dict(cam=cam, **k)
KRK = lambda mode='day', hor=1080: dict(k='krk', mode=mode, hor=hor)
VOL = lambda x=540, y=1080, s=1.0, **k: dict(k='volcano', x=x, y=y, s=s, **k)
HOUSES = lambda xs, y=1230, s=.8: [dict(k='house', x=x, y=y, s=s) for x in xs]
SCENES = [
 sc(1, 2, KRK('ash'), [VOL(540, 1120, 1.0, erupt=1)], tags=[TG(2, 'ANAKNYA MASIH MELETUS', '#e0392f', .7, 700, 38)], kin=HK(1, 'SUARA LETUSAN', '4.800 KM!'), flash=[[S[1] + 1.0, S[1] + 1.2, .5], [S[1] + 2.2, S[1] + 2.4, .4]]),
 sc(3, 3, dict(k='nus'), [dict(k='pin', x=330, y=1030, label='KRAKATAU', col='#e0392f', at=S[3] + 3.0, sc=.9)], tags=[TG(3, 'SELAT SUNDA', '#2f63c9', .8, 330), TG(3, 'ANTARA JAWA & SUMATERA', '#e07a1a', 2.4, 450, 36)], m='calm', glow=[S[3], S[3] + 2]),
 sc(4, 5, KRK('day'), [VOL(540, 1120, 1.0, erupt=[[S[4], 0], [S[5], 0], [S[5] + 3, .6]]), dict(k='cal', x=860, y=900, s=.7, year='1883', at=S[4] + 1.0)], tags=[TG(4, 'MEI 1883', '#e0a52a', .5, 700), TG(5, 'ASAP DAN ABU', '#5a6a8a', .6, 820), TG(5, 'DENTUMAN', '#e0392f', 2.6, 940)], kin=HK(4, 'GUNUNG', 'MULAI BANGUN')),
 sc(6, 7, KRK('ash'), [VOL(540, 1120, 1.0, erupt=1), dict(k='rings', x=540, y=800, t0=S[7] + .2)], tags=[TG(6, '26 - 27 AGUSTUS 1883', '#ff6a5a', 2.6, 700, 38), TG(7, 'LEDAKAN DAHSYAT', '#e0392f', .4, 820)], kin=HK(6, 'PUNCAK', 'LETUSAN!'), flash=[[S[6] + 3.4, S[6] + 3.7, .6], [S[7] + .2, S[7] + .5, .7], [S[7] + 2.0, S[7] + 2.2, .5]], sfx=[[round(S[7] + .2, 2), 'boom', .9]]),
 sc(8, 8, KRK('ash'), [VOL(540, 1120, 1.0, erupt=1, collapse=[[S[8] + .3, 0], [S[8] + 3.0, 1]])], tags=[TG(8, 'PULAU RUNTUH KE LAUT', '#e0392f', .6, 700, 38), TG(8, 'MENINGGALKAN KALDERA', '#5a6a8a', 2.2, 820, 38)], sfx=[[round(S[8] + .4, 2), 'boom', .8]], flash=[[S[8] + .3, S[8] + .6, .5]]),
 sc(9, 10, KRK('ash', 1180), HOUSES([620, 780, 940], 1250, .8) + [dict(k='tsunami', t0=S[9] + .8, t1=S[9] + 4.6, y=1250, h=820, dark=1)], tags=[TG(9, 'TSUNAMI RAKSASA', '#2f8fc9', .4, 330), TG(9, 'PANTAI BANTEN & LAMPUNG', '#e07a1a', 2.0, 450, 36), TG(10, 'LEBIH DARI 36.000', '#e0392f', .6, 570), TG(10, 'ORANG MENINGGAL', '#5a6a8a', 2.6, 690)], m='sad'),
 sc(11, 12, dict(k='map'), [], tags=[TG(11, 'PULAU RODRIGUES', '#2f63c9', 4.2, 700), TG(12, 'SALAH SATU SUARA TERKERAS', '#e0392f', .6, 820, 36)], kin=HK(11, 'SUARA', 'TERDENGAR JAUH') + [['4.800 KM', 940, 110, round(S[11] + 3.0, 2), '#ffd23a', 1, round(S[13], 2)]], map=MP([[S[11], 720, 320, 1.5], [S[13], 720, 320, 1.6]], routes=[[[[790, 315], [650, 355]], S[11] + 3.0, 3.5, '#ffd23a', True, None, None, 16]], pins=[[790, 315, '', '#e0392f', S[11] + .6, 1.0], [650, 355, '', '#2f63c9', S[11] + 6.5, 1.0]]), m='bright'),
 sc(13, 14, KRK('calm'), [VOL(540, 1120, 1.0, collapse=1, erupt=[[S[14] + 1.2, 0], [S[14] + 3.0, .25]])], tags=[TG(13, 'LAUTAN TAMPAK TENANG', '#3fa35b', .8, 700), TG(14, 'GUNUNG API KEMBALI BANGKIT', '#e0392f', 1.0, 820, 36)], m='calm'),
 sc(15, 17, KRK('calm'), [VOL(540, 1120, .75, grow=[[S[15], .2], [S[16] + 1.0, .7]], erupt=.55), dict(k='cal', x=860, y=900, s=.7, year='1927', at=S[15] + 1.0)], tags=[TG(16, 'ANAK KRAKATAU', '#e07a1a', .2, 700), TG(17, 'TERUS TUMBUH', '#3fa35b', .4, 820), TG(17, 'SERING MELETUS', '#e0392f', 2.0, 940)], kin=HK(15, 'PULAU BARU', 'LAHIR 1927'), m='bright'),
 sc(18, 18, KRK('night'), [VOL(540, 1120, .75, erupt=.9, collapse=[[S[18] + 2.0, 0], [S[18] + 3.2, .3]], night=1)] + HOUSES([660, 810, 960], 1250, .75) + [dict(k='tsunami', t0=S[18] + 4.4, t1=S[18] + 8.4, y=1250, h=780, dark=1), dict(k='dark', a=.4)], tags=[TG(18, 'LERENG RUNTUH', '#ff6a5a', 2.4, 700), TG(18, 'TSUNAMI TANPA PERINGATAN', '#2f8fc9', 5.6, 820, 36)], kin=HK(18, 'MALAM', '22 DESEMBER 2018'), flash=[[S[18] + 3.0, S[18] + 3.3, .5]], m='tense'),
 sc(19, 19, KRK('night'), [VOL(540, 1120, .75, erupt=.25, night=1), dict(k='dark', a=.5)], tags=[TG(19, 'KORBAN JIWA', '#5a6a8a', .4, 330)], kin=[['LEBIH DARI 400', 640, 92, round(S[19] + .4, 2), '#ffd23a', 1, round(S[20], 2)]], m='sad'),
 sc(20, 21, KRK('calm'), [VOL(540, 1120, .75, erupt=.3)], [dict(c='SCI', x=190, y=1810, s=420, fc='think', a='point')], tags=[TG(20, 'TERUS DIPANTAU', '#3fa35b', .4, 330)], kin=[['ALAM TIDAK BISA DILAWAN', 640, 66, round(S[21] + .6, 2), '#ffd23a', 1, round(S[21] + 3.3, 2)], ['TAPI BISA DIPAHAMI', 760, 76, round(S[21] + 3.4, 2), '#ffffff', 1, round(S[21] + 8)]], pill=['Pernah dengar cerita Krakatau? Tulis di komentar!', round(END_CARD - .2, 1), 1620], m='calm', tr='cut'),
]
SCENES[-1]['e'] = S[21] + 9
