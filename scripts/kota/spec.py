import json, os
CITY = os.environ['CITY']
D = f'/home/user/GarisCerita/kota-{CITY}'
LINES = json.load(open(f'{D}/script.json'))
_W = json.load(open(f'{D}/audio/words_new.json'))
S, E = {}, {}
for w in _W:
    l = w['line'] + 1; S.setdefault(l, w['s']); E[l] = w['e']
N = len(LINES)
S[N + 1] = 1000.0
END_CARD = E[N] + 1.2
R = lambda a='#fff0c6', b='#c4772a': dict(k='rays', a=a, b=b)
SEA, HIGH, PORT, FARM = dict(k='sea'), dict(k='highland'), dict(k='port'), dict(k='farm', top='#ffd9a0', bot='#fff0c6', g0='#d8b87a', g1='#b08850')
def IT(k, x, y, s=1.0, a=None, **o):
    d = dict(k=k, x=x, y=y, s=s, **o)
    if a: d['at'] = round(S[a[0]] + a[1], 2)
    return d
def CAL(n, yr, off, y=1150, s=1.3, x=540): return dict(k='cal', x=x, y=y, s=s, year=yr, at=round(S[n] + off, 2))
def SP(n, x, y, off): return dict(k='sparkle', x=x, y=y, s=55, at=round(S[n] + off, 2))
def CH(c, x, s=420, **o): return dict(c=c, x=x, y=1830, s=s, **o)
def scene(n, bg, items=(), chars=(), tags=(), hook=None, m='bright', **k):
    kin = []
    if hook:
        t1, t2 = hook; t0 = S[n]; size = 92 if max(len(t1), len(t2)) <= 13 else 78
        kin = [[t1, 380, size, round(t0 + .1, 2), '#ffd23a', 1, round(t0 + 3.0, 2)], [t2, 505, size, round(t0 + .45, 2), '#ffffff', 1, round(t0 + 3.0, 2)]]
    tg = [[text, 540, y, col, round(S[n] + off, 2), size] for text, col, off, y, size in tags]
    return dict(s=S[n], e=S[n + 1], tr='whip', m=m, bg=bg, items=list(items), chars=list(chars), tags=tg, kin=kin, **k)
def T(text, col, off, y=660, size=46): return (text, col, off, y, size)
def outro(n, question, items=()):
    sc = scene(n, R('#ffe8a0', '#e0392f'), list(items) + [dict(k='subbtn', x=540, y=900, s=1.4, t0=round(E[n] - 1.6, 2))], hook=question, m='triumph', pill=['Tulis di komentar ya!', round(E[n] + 1.0, 1), 1620])
    sc['tr'] = 'cut'; sc['e'] = E[n] + 2.8
    return sc
RED, BLUE, GOLD, GREEN, BROWN, NAVY = '#d9382a', '#2f63c9', '#e0a020', '#2f8f4a', '#8a5a2e', '#1f4a8a'

if CITY == 'jakarta':
    SCENES = [
     scene(1, R('#d8ecff', '#2a4a8a'), [IT('plang', 540, 1500, 1.6, label='JAKARTA', col=RED), IT('plang', 260, 1800, .8, label='?', a=(1, 2.0)), IT('plang', 820, 1800, .8, label='?', col=BLUE, a=(1, 2.6))], hook=('GANTI NAMA', 'BERKALI-KALI!'), m='tense'),
     scene(2, PORT, [dict(k='ship', kind='x', x=330, y=1400, s=1.1, flag='#e0a020'), IT('plang', 540, 1800, 1.0, label='SUNDA KELAPA', col=BROWN)], [], [T('PELABUHAN RAMAI', NAVY, 1.6, 660)], ('NAMA PERTAMA', 'SUNDA KELAPA')),
     scene(3, R('#ffe8c0', '#8a3a1c'), [IT('benteng', 540, 1620, 1.2), CAL(3, '1527', 1.0, 1000, 1.0), dict(k='ship', kind='red', x=870, y=1800, s=.6, f=-1)], [CH('PEJ', 160, 380, fc='flat', a='point')], [T('FATAHILLAH', RED, 3.0, 650)], ('TAHUN 1527', 'DIREBUT!'), m='tense'),
     scene(4, R('#fff4d8', '#c4772a'), [IT('plang', 540, 1550, 1.5, label='JAYAKARTA', col=GREEN), SP(4, 240, 1000, 1.0), SP(4, 840, 960, 1.6)], [], [T('KEMENANGAN', GOLD, 2.4, 700, 54)], ('NAMA BARU', 'JAYAKARTA'), m='triumph'),
     scene(5, R('#e8f4ff', '#5a6a7a'), [IT('benteng', 540, 1800, .9), IT('plang', 540, 1400, 1.4, label='BATAVIA', col=NAVY, a=(5, 4.0)), CAL(5, '1619', .6, 950, .9)], [], [T('DIKUASAI BELANDA', NAVY, 2.0, 640)], ('TAHUN 1619', 'JADI BATAVIA')),
     scene(6, R('#ffe0e0', '#8a2a2a'), [CAL(6, '1942', .8, 1050, 1.1), IT('plang', 540, 1650, 1.5, label='JAKARTA', col=RED, a=(6, 3.8))], [], [T('PENDUDUKAN JEPANG', BROWN, 1.0, 660), T('DARI JAYAKARTA', BLUE, 5.6, 770)], ('TAHUN 1942', 'JADI JAKARTA')),
     scene(7, R('#fff0c6', '#d9382a'), [CAL(7, '22 JUNI', .3, 1250, 1.6), SP(7, 230, 950, 1.0), SP(7, 850, 900, 1.6)], [CH('KID', 180, 360, fc='happy', a='cheer'), CH('IBU', 900, 360, f=-1, fc='happy', a='cheer')], [T('HUT JAKARTA', RED, 1.4, 680, 54)], ('SETIAP', '22 JUNI'), m='triumph'),
     outro(8, ('KOTAMU', 'APA?'), [IT('plang', 540, 1760, .9, label='JAKARTA', col=RED)]),
    ]
elif CITY == 'surabaya':
    SCENES = [
     scene(1, SEA, [IT('hiu', 300, 1150, 1.1), IT('buaya', 760, 1500, 1.1, f=-1), IT('plang', 540, 1810, .8, label='SURABAYA', col=GREEN)], [], [], ('HIU VS BUAYA', 'BENARKAH?'), m='tense'),
     scene(2, SEA, [IT('hiu', 540, 1100, 1.4, a=(2, 1.2)), IT('buaya', 540, 1600, 1.4, a=(2, 3.0))], [], [T('SURA = HIU', BLUE, 1.4, 660), T('BAYA = BUAYA', GREEN, 3.2, 770)], ('LEGENDA', 'SURA & BAYA')),
     scene(3, SEA, [IT('hiu', 270, 1350, 1.0), IT('buaya', 800, 1400, 1.0, f=-1), IT('sparkle', 540, 1330, 110, a=(3, 1.0))], [], [T('BEREBUT MANGSA', RED, 1.0, 660)], ('SERING', 'BERKELAHI!'), m='tense'),
     scene(4, SEA, [IT('hiu', 390, 1250, 1.25, m=[230, 1050, round(S[4] + 3.6, 2), round(S[4] + 5.4, 2)]), IT('buaya', 700, 1420, 1.25, f=-1)], [], [T('EKOR HAMPIR PUTUS!', RED, 1.4, 660), T('SURA KEMBALI KE LAUT', BLUE, 4.0, 770, 40)], ('PERTARUNGAN', 'SENGIT!'), m='tense'),
     scene(5, R('#fff0c6', '#2f8f4a'), [IT('hiu', 540, 1050, .9), IT('buaya', 540, 1350, .9), IT('plang', 540, 1780, 1.3, label='SURABAYA', col=GREEN, a=(5, 1.8))], [], [T('LAMBANG KOTA', GOLD, 4.6, 660)], ('KONON DARI SINI', 'NAMA KOTA'), m='triumph'),
     scene(6, R('#e8f4ff', '#4a5a9a'), [IT('plang', 540, 1350, 1.3, label='SURA', col=BLUE, a=(6, 1.4)), IT('plang', 540, 1700, 1.3, label='BAYA', col=RED, a=(6, 3.6))], [CH('SCI', 140, 340, fc='think', a='think')], [T('SELAMAT / JAYA', BLUE, 2.2, 660), T('BAHAYA', RED, 4.4, 770), T('SELAMAT HADAPI BAHAYA', GOLD, 6.4, 880, 40)], ('TAFSIR LAIN', 'BERANI!')),
     scene(7, R('#fff4d8', '#8a5a2e'), [IT('hiu', 300, 1200, .7), IT('buaya', 780, 1250, .7, f=-1), IT('plang', 540, 1720, 1.0, label='??', col=BROWN)], [CH('LOCAL', 180, 340, fc='think', a='think')], [T('LEGENDA', GREEN, .8, 660), T('MASIH DIPERDEBATKAN', RED, 2.8, 770, 42)], ('ASAL NAMA', 'MASIH MISTERI')),
     outro(8, ('VERSI MANA', 'PALING SERU?'), [IT('hiu', 250, 1550, .55), IT('buaya', 820, 1560, .55, f=-1)]),
    ]
elif CITY == 'bandung':
    SCENES = [
     scene(1, HIGH, [IT('danau', 540, 1600, 1.1), IT('plang', 540, 1520, .9, label='BANDUNG', col=GREEN, a=(1, 3.0))], [], [], ('KOTA INI DULU', 'DASAR DANAU?!'), m='tense'),
     scene(2, R('#e8f4ff', '#3a7a9a'), [IT('plang', 540, 1400, 1.5, label='BENDUNG', col=BLUE), IT('danau', 540, 1720, .9)], [], [T('= BENDUNGAN', NAVY, 2.4, 700, 54)], ('ASAL NAMA', 'DARI BENDUNG')),
     scene(3, HIGH, [IT('gunung', 340, 1500, 1.0, lava=True), IT('danau', 640, 1720, .9, lvl=[.15, 1, round(S[3] + 3.0, 2), round(S[3] + 7.0, 2)])], [], [T('TANGKUBAN PERAHU', RED, 1.6, 640), T('SUNGAI CITARUM', BLUE, 3.6, 750)], ('LETUSAN', 'MEMBENDUNG!'), m='tense'),
     scene(4, HIGH, [IT('danau', 540, 1600, 1.15, lvl=[1, .05, round(S[4] + .8, 2), round(S[4] + 4.0, 2)]), IT('rumah', 320, 1580, .6, a=(4, 3.6)), IT('rumah', 760, 1610, .6, a=(4, 4.2)), IT('rumah', 540, 1540, .5, a=(4, 4.8))], [], [T('AIR PUN SURUT', NAVY, .8, 660)], ('DANAU SURUT', 'JADI DATARAN')),
     scene(5, SEA, [IT('perahu2', 540, 1450, 1.25)], [CH('LOCAL', 540, 330, fc='happy', a='wave')] and [], [T('PERAHU BANDUNG', BROWN, 1.8, 660), T('DUA PERAHU DIIKAT', BLUE, 3.6, 770)], ('VERSI LAIN', 'DARI PERAHU')),
     scene(6, R('#fff4d8', '#2f6a4a'), [CAL(6, '1810', .6, 1150, 1.3), IT('rumah', 540, 1780, 1.0)], [], [T('25 SEPTEMBER', GOLD, .8, 660), T('IBU KOTA KABUPATEN', GREEN, 3.4, 770, 42)], ('TAHUN 1810', 'IBU KOTA!'), m='triumph'),
     scene(7, R('#fff0c6', '#2f8f4a'), [CAL(7, '25 SEP', .3, 1150, 1.6), IT('plang', 540, 1780, 1.0, label='BANDUNG', col=GREEN), SP(7, 230, 900, .8), SP(7, 850, 860, 1.4)], [], [T('HARI JADI KOTA', RED, 1.0, 660)], ('HARI JADI', 'BANDUNG'), m='triumph'),
     outro(8, ('PERNAH KE', 'BANDUNG?'), [IT('gunung', 540, 1780, .6)]),
    ]
elif CITY == 'semarang':
    SCENES = [
     scene(1, FARM, [IT('asem', 540, 1620, 1.6), IT('plang', 540, 1800, .9, label='SEMARANG', col=NAVY, a=(1, 2.4))], [], [], ('NAMA KOTA DARI', 'POHON ASAM?!')),
     scene(2, R('#fff4d8', '#8a7a2a'), [IT('plang', 540, 1300, 1.5, label='ASEM', col=GREEN, a=(2, .8)), IT('plang', 540, 1700, 1.5, label='ARANG', col=BROWN, a=(2, 2.4))], [], [T('= ASAM', GREEN, 1.4, 660, 52), T('= JARANG', BROWN, 3.0, 770, 52)], ('BAHASA JAWA', 'ASEM & ARANG')),
     scene(3, FARM, [IT('asem', 190, 1620, 1.0), IT('asem', 560, 1500, .75), IT('asem', 920, 1680, 1.0)], [], [T('LETAKNYA BERJAUHAN', NAVY, 2.6, 660)], ('TANAH SUBUR', 'ASEM ARANG')),
     scene(4, R('#e8f4ff', '#2a5a8a'), [IT('asem', 540, 1400, .9), IT('plang', 540, 1760, 1.5, label='SEMARANG', col=NAVY, a=(4, 1.2)), SP(4, 240, 1000, 1.6), SP(4, 850, 960, 2.0)], [], [], ('JADILAH', 'SEMARANG!'), m='triumph'),
     scene(5, FARM, [IT('rumah', 420, 1650, 1.2)], [CH('LOCAL', 850, 440, fc='smile', a='wave')], [T('KI AGENG PANDAN ARANG', BROWN, 1.6, 650, 42), T('MEMBUKA PERMUKIMAN', GREEN, 4.6, 760, 42), T('DAN BERDAKWAH', BLUE, 6.4, 870, 42)], ('TOKOH AWAL', 'PANDAN ARANG')),
     scene(6, R('#fff4d8', '#6a3a8a'), [CAL(6, '1547', .6, 1200, 1.5), SP(6, 250, 900, 1.6), SP(6, 840, 880, 2.0)], [], [T('2 MEI', GOLD, .6, 680, 56), T('HARI JADI SEMARANG', NAVY, 3.0, 790, 42)], ('TAHUN 1547', 'HARI JADI!'), m='triumph'),
     scene(7, PORT, [dict(k='ship', kind='x', x=300, y=1350, s=1.0, flag='#2f63c9'), IT('lunpia', 540, 1700, 1.4, a=(7, 2.4))], [], [T('KOTA PELABUHAN', NAVY, 1.0, 660), T('KOTA LUNPIA', GOLD, 2.8, 770)], ('KINI DIKENAL', 'KOTA LUNPIA')),
     outro(8, ('SUDAH COBA', 'LUNPIA?'), [IT('lunpia', 540, 1650, 1.0)]),
    ]
elif CITY == 'banyuwangi':
    SCENES = [
     scene(1, R('#d8f4ff', '#2a7a8a'), [IT('sungai', 540, 1600, 1.0, clean=True), IT('plang', 540, 1350, 1.2, label='BANYUWANGI', col=GREEN, a=(1, 1.8))], [], [], ('NAMA DARI', 'AIR HARUM?!')),
     scene(2, R('#fff4d8', '#2f8f4a'), [IT('plang', 540, 1300, 1.5, label='BANYU', col=BLUE), IT('plang', 540, 1700, 1.5, label='WANGI', col=GREEN, a=(2, 1.6))], [], [T('= AIR', BLUE, .6, 660, 54), T('= HARUM', GREEN, 2.2, 770, 54)], ('ARTI NAMA', 'BANYU & WANGI')),
     scene(3, FARM, [IT('rumah', 540, 1550, 1.2)], [CH('PEJ', 280, 420, fc='smile', a='wave'), CH('IBU', 800, 420, f=-1, fc='happy', a='wave')], [T('PATIH SIDAPAKSA', BROWN, 2.0, 660), T('SRI TANJUNG', RED, 4.4, 770)], ('LEGENDA', 'SRI TANJUNG')),
     scene(4, R('#ffe0c0', '#6a2a4a'), [IT('crown', 260, 1250, 1.0)], [CH('BOSS', 260, 420, fc='flat', a='point'), CH('PEJ', 830, 400, fc='worry', a='cross')], [T('SANG RAJA', GOLD, .4, 640), T('TUGAS BERAT', RED, 3.6, 750)], ('RAJA INGIN', 'MEMISAHKAN'), m='tense'),
     scene(5, R('#e0e0f0', '#2a2a4a'), [], [CH('PEJ', 300, 460, fc='sad', a='cross'), CH('IBU', 790, 440, f=-1, fc='worry', a='think')], [T('TERMAKAN FITNAH', RED, 3.0, 700, 50)], ('SIDAPAKSA', 'PULANG'), m='sad'),
     scene(6, FARM, [IT('sungai', 540, 1620, 1.0)], [CH('IBU', 540, 440, fc='sad', a='up')], [T('JIKA AIR INI WANGI...', BLUE, 2.0, 660), T('AKU TIDAK BERSALAH', GREEN, 4.4, 770)], ('SUMPAH', 'SRI TANJUNG'), m='tense'),
     scene(7, R('#e0fff4', '#2a9a9a'), [IT('sungai', 540, 1500, 1.0, clean=True), IT('plang', 540, 1810, 1.0, label='BANYUWANGI', col=GREEN, a=(7, 3.0)), SP(7, 230, 950, .8), SP(7, 850, 900, 1.4)], [], [T('JERNIH DAN HARUM', BLUE, 1.0, 660)], ('AIRNYA', 'JADI WANGI!'), m='triumph'),
     outro(8, ('VERSI YANG', 'KAMU TAHU?'), [IT('sungai', 540, 1760, .8, clean=True)]),
    ]
