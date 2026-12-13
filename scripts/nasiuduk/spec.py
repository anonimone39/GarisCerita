import json
LINES = json.load(open('/home/user/GarisCerita/nasi-uduk/script.json'))
_W = json.load(open('/home/user/GarisCerita/nasi-uduk/audio/words_new.json'))
S, E = {}, {}
for w in _W:
    l = w['line'] + 1; S.setdefault(l, w['s']); E[l] = w['e']
S[len(LINES) + 1] = 100.0
END_CARD = S[15] + 8.2
def TG(a, text, col, off, y, size=42): return [text, 540, y + 85, col, round(S[a] + off, 2), size]
def HK(a, t1, t2, size=84): t0 = S[a]; return [[t1, 380, size, round(t0 + .1, 2), '#ffd23a', 1, round(t0 + 3.0, 2)], [t2, 505, size, round(t0 + .45, 2), '#ffffff', 1, round(t0 + 3.0, 2)]]
def sc(a, b, bg, items=(), chars=(), tags=(), kin=(), tr='whip', m='calm', **k): return dict(s=S[a], e=S[b + 1], tr=tr, m=m, bg=bg, items=list(items), chars=list(chars), tags=list(tags), kin=list(kin), **k)
J = dict(k='jalan')
IT = lambda k, x, y, s=1.0, **o: dict(k=k, x=x, y=y, s=s, **o)
CH = lambda c, x, s=400, **o: dict(c=c, x=x, y=1830, s=s, **o)
GER = lambda x=330, s=.85: IT('gerobak', x, 1760, s)
SP = lambda a, x, y, off: dict(k='sparkle', x=x, y=y, s=55, at=S[a] + off)
SCENES = [
 sc(1, 1, J, [IT('gerobak', 540, 1740, 1.1)], kin=HK(1, 'JAM 11 MALAM', 'SATU LAMPU MENYALA', 78)),
 sc(2, 2, J, [GER(300, .85)], [CH('COOK', 800, 430, fc='happy', a='wave')], tags=[TG(2, 'PAK SLAMET', '#e0392f', .6, 700, 50), TG(2, 'PENJUAL NASI UDUK', '#ffffff', 1.8, 800, 42)], kin=HK(2, 'PAK SLAMET', 'PENJUAL NASI UDUK', 82)),
 sc(3, 3, J, [IT('uduk', 540, 1560, 1.3), SP(3, 250, 1150, 1.5), SP(3, 840, 1120, 2.5)], tags=[TG(3, 'NASI GURIH', '#f2b52a', .4, 560, 44), TG(3, 'TELUR DADAR', '#f2b52a', 2.4, 650, 44), TG(3, 'TEMPE OREK', '#c8903a', 3.4, 740, 44), TG(3, 'BIHUN + SAMBAL KACANG', '#e0392f', 4.6, 830, 40)], kin=HK(3, 'MENU MALAM', 'SIAP DISAJIKAN', 84)),
 sc(4, 4, J, [GER(300, .85)], [CH('WORK', 800, 430, fc='tired', a='wave')], tags=[TG(4, 'PENGEMUDI OJEK ONLINE', '#2f8f5b', 1.6, 700, 42)], kin=HK(4, 'PEMBELI PERTAMA', 'OJEK ONLINE', 82)),
 sc(5, 5, J, [GER(300, .85)], [CH('WORK', 800, 430, fc='happy', a='point')], tags=[TG(5, 'NASI UDUK 1', '#ffd23a', .8, 700, 50), TG(5, 'TELUR 2!', '#e0392f', 1.8, 800, 54)], kin=HK(5, 'NASI UDUK', 'TELUR DUA!', 88)),
 sc(6, 6, J, [GER(300, .85), IT('uduk', 820, 1500, .55, at=S[6] + 2.4)], [CH('COOK', 560, 430, fc='smile', a='work')], tags=[TG(6, 'NASI HANGAT', '#f2b52a', .6, 700, 46)], kin=HK(6, 'NASI HANGAT', 'BERASAP!', 88)),
 sc(7, 7, J, [GER(300, .85)], [CH('KID', 800, 430, fc='worry', a='think')], tags=[TG(7, 'MAHASISWI', '#d9382a', .6, 700, 46), TG(7, 'SIDANG SKRIPSI BESOK', '#ffffff', 3.2, 800, 40)], kin=HK(7, 'MAHASISWI', 'BESOK SIDANG', 86)),
 sc(8, 8, J, [GER(300, .85), IT('uduk', 820, 1500, .55), SP(8, 450, 1250, 2.4), SP(8, 700, 1180, 3.0)], [CH('COOK', 560, 400, fc='happy', a='work'), CH('KID', 900, 360, f=-1, fc='happy', a='cheer')], tags=[TG(8, 'TELUR GRATIS!', '#ffd23a', 1.0, 700, 52)], kin=HK(8, 'TELUR GRATIS', 'SEMANGAT, NAK!', 86)),
 sc(9, 9, J, [IT('bangku', 540, 1800, 1.5)], [CH('WORK', 260, 380, fc='smile', a='wave'), CH('KID', 540, 360, fc='smile', a='wave'), CH('BOSS', 820, 400, f=-1, fc='smile', a='wave')], tags=[TG(9, 'SATPAM BARU PULANG JAGA', '#2f63c9', 1.0, 700, 40)], kin=HK(9, 'PEMBELI KETIGA', 'SATPAM JAGA', 84)),
 sc(10, 10, J, [IT('bangku', 540, 1800, 1.5), SP(10, 300, 1200, 2.0), SP(10, 800, 1180, 3.0)], [CH('WORK', 260, 380, fc='happy', a='cheer'), CH('KID', 540, 360, fc='worry', a='think'), CH('BOSS', 820, 400, f=-1, fc='happy', a='cheer')], tags=[TG(10, 'NGOBROL SERU', '#ffd23a', .8, 700, 46)], kin=HK(10, 'MENGOBROL', 'DI BANGKU KAYU', 86)),
 sc(11, 11, J, [IT('kaleng', 540, 1700, 1.6)], [CH('COOK', 880, 400, f=-1, fc='smile', a='work')], tags=[TG(11, 'UANG RECEH', '#f2c230', 2.6, 640, 48)], kin=HK(11, 'HAMPIR TENGAH', 'MALAM', 86)),
 sc(12, 12, J, [IT('kaleng', 540, 1700, 1.6), SP(12, 280, 1250, 1.0), SP(12, 800, 1200, 1.6)], [CH('KID', 160, 300, fc='happy', a='wave')], tags=[TG(12, 'ONGKOS SEKOLAH ANAK', '#2f63c9', 1.0, 700, 42)], kin=HK(12, 'CUKUP UNTUK', 'ONGKOS SEKOLAH', 82)),
 sc(13, 13, J, [GER(300, .85)], [CH('IBU', 800, 400, fc='sad', a='think'), CH('COOK', 560, 400, fc='smile', a='wave')], tags=[TG(13, 'SEORANG NENEK', '#d9382a', .6, 700, 46), TG(13, 'BAYAR LAIN KALI', '#ffffff', 5.0, 800, 42)], kin=HK(13, 'PEMBELI TERAKHIR', 'SEORANG NENEK', 82)),
 sc(14, 14, J, [IT('gerobak', 540, 1560, .8), SP(14, 200, 1000, 1.0), SP(14, 880, 960, 1.6), SP(14, 540, 900, 2.2)], [CH('COOK', 150, 340, fc='happy', a='cheer'), CH('WORK', 400, 340, fc='happy', a='cheer'), CH('KID', 680, 330, fc='happy', a='cheer'), CH('IBU', 930, 340, f=-1, fc='happy', a='cheer')], kin=HK(14, 'NASI UDUK', 'HANGATKAN HATI', 84), m='triumph'),
 sc(15, 15, dict(k='rays', a='#ffe8a0', b='#e0392f'), [IT('gerobak', 540, 1740, .55), dict(k='subbtn', x=540, y=800, s=1.4, t0=S[15] + 5.0)], kin=[['PERNAH MAKAN', 380, 84, round(S[15] + .4, 2), '#ffd23a', 1, round(S[15] + 4.6, 2)], ['NASI UDUK MALAM?', 505, 84, round(S[15] + .9, 2), '#ffffff', 1, round(S[15] + 4.6, 2)]], pill=['Tulis di komentar ya!', round(END_CARD - .2, 1), 1620], tr='cut', m='triumph'),
]
SCENES[-1]['e'] = S[15] + 9.8
