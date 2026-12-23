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
    sc = scene(n, R('#ffe8a0', '#e0392f'), list(items) + [dict(k='subbtn', x=540, y=900, s=1.4, t0=round(E[n] - 1.6, 2))], hook=question, m='triumph', pill=['Tulis di komentar ya!', round(E[n] + 1.0, 1), 1180])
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

def _rain(n, items):
    return items

if CITY == 'medan':
    SCENES = [
     scene(1, FARM, [IT('rumah', 540, 1600, 1.0), IT('plang', 540, 1350, 1.3, label='MEDAN', col=GREEN, a=(1, 2.2))], [], [], ('KOTA BESAR DARI', 'KAMPUNG KECIL!'), m='tense'),
     scene(2, FARM, [IT('sungai', 540, 1600, 1.0, clean=True), IT('rumah', 540, 1320, .7, a=(2, 2.4))], [], [T('SUNGAI DELI', BLUE, 1.8, 660), T('SUNGAI BABURA', GREEN, 3.0, 770)], ('DI PERTEMUAN', 'DUA SUNGAI')),
     scene(3, FARM, [IT('rumah', 340, 1600, 1.0)], [CH('LOCAL', 820, 460, fc='happy', a='wave')], [T('GURU PATIMPUS', BROWN, 2.6, 660, 52), T('TOKOH MASYARAKAT KARO', NAVY, 4.6, 770, 40)], ('YANG MEMBUKA', 'GURU PATIMPUS')),
     scene(4, R('#fff4d8', '#8a7a2a'), [IT('plang', 540, 1500, 1.8, label='MEDAN', col=GREEN), IT('plang', 260, 1800, .8, label='?', col=BROWN, a=(4, 1.0)), IT('plang', 820, 1800, .8, label='?', col=BLUE, a=(4, 1.5))], [], [], ('ASAL NAMA', 'DARI MANA?')),
     scene(5, FARM, [IT('rumah', 800, 1500, .55)], [CH('KID', 300, 420, fc='happy', a='cheer')], [T('= TANAH LAPANG', GREEN, 1.0, 660, 52)], ('VERSI PERTAMA', 'TANAH LAPANG')),
     scene(6, R('#e8f4ff', '#3a7a5a'), [SP(6, 250, 950, 2.0), SP(6, 840, 920, 2.6)], [CH('IBU', 540, 480, fc='happy', a='cheer')], [T('BAHASA KARO', NAVY, 1.0, 660), T('MENJADI SEHAT', GREEN, 3.4, 770, 48)], ('VERSI LAIN', 'JADI SEHAT')),
     scene(7, R('#fff0c6', '#c4552b'), [CAL(7, '1 JULI', .6, 1150, 1.5), IT('plang', 540, 1780, 1.0, label='MEDAN', col=GREEN)], [], [T('TAHUN 1590', GOLD, 2.4, 660, 54)], ('HARI JADI', 'KOTA MEDAN'), m='triumph'),
     scene(8, R('#e8e8f8', '#4a4a7a'), [CAL(8, '1590?', .2, 1200, 1.3)], [CH('SCI', 200, 420, fc='think', a='think')], [T('MASIH PERKIRAAN', RED, 1.0, 660), T('DIPERDEBATKAN', NAVY, 3.0, 770)], ('BELUM', 'PASTI!')),
     scene(9, R('#d8ecff', '#2a5a8a'), [IT('rumah', 220, 1780, .7), IT('benteng', 850, 1780, .7), IT('plang', 540, 1500, 1.6, label='MEDAN', col=RED), SP(9, 240, 950, 1.0), SP(9, 850, 900, 1.6)], [], [T('KOTA BESAR', GOLD, 2.6, 700, 52)], ('KINI MEDAN', 'KOTA BESAR'), m='triumph'),
     outro(10, ('PERNAH KE', 'MEDAN?'), [IT('rumah', 540, 1780, .6)]),
    ]
elif CITY == 'makassar':
    SCENES = [
     scene(1, SEA, [dict(k='ship', kind='x', x=300, y=1350, s=1.1, flag='#e0392f'), IT('plang', 540, 1780, 1.1, label='MAKASSAR', col=RED, a=(1, 1.6))], [], [], ('NAMA YANG', 'PENUH MISTERI!'), m='tense'),
     scene(2, PORT, [dict(k='ship', kind='red', x=350, y=1400, s=1.0), IT('rumah', 760, 1780, .8)], [], [T('KOTA PELABUHAN', NAVY, 1.0, 660), T('KERAJAAN GOWA & TALLO', BROWN, 3.6, 770, 40)], ('PELABUHAN', 'PENTING')),
     scene(3, R('#fff8d8', '#1f2a5a'), [dict(k='sparkle', x=800, y=1100, s=150, at=round(S[3] + 3.0, 2))], [CH('BOSS', 270, 450, fc='wow', a='up')], [T('CERITA TURUN-TEMURUN', GOLD, .8, 640, 42), T('SOSOK BERCAHAYA', BLUE, 3.4, 750)], ('RAJA TALLO', 'MELIHAT CAHAYA'), m='calm'),
     scene(4, R('#fff8d8', '#3a2a6a'), [IT('plang', 540, 1500, 1.4, label='AKKASARAKI', col=NAVY, a=(4, 1.0)), SP(4, 250, 1000, 1.4), SP(4, 850, 950, 2.0)], [], [T('= MENAMPAKKAN DIRI', GOLD, 2.4, 680, 46)], ('ISTILAH', 'AKKASARAKI')),
     scene(5, R('#e8f4ff', '#2a5a8a'), [IT('plang', 540, 1550, 1.6, label='MAKASSAR', col=RED), SP(5, 240, 1000, .8), SP(5, 850, 960, 1.4)], [], [T('DIDUGA DARI KATA ITU', NAVY, 1.0, 680, 44)], ('MUNCUL NAMA', 'MAKASSAR'), m='triumph'),
     scene(6, R('#f0f0f8', '#4a4a6a'), [IT('plang', 540, 1600, 1.2, label='??', col=BROWN)], [CH('SCI', 200, 420, fc='think', a='think')], [T('TRADISI LISAN', BROWN, 1.0, 660), T('BELUM DIPASTIKAN', RED, 3.6, 770)], ('CATATAN', 'PENTING!')),
     scene(7, FARM, [IT('masjid', 540, 1650, 1.2)], [], [T('9 NOVEMBER 1607', GOLD, .8, 660, 48), T('SALAT JUMAT PERTAMA', GREEN, 3.0, 770, 40)], ('TAHUN 1607', 'SALAT JUMAT')),
     scene(8, R('#fff0c6', '#2f8f4a'), [CAL(8, '9 NOV', .2, 1150, 1.6), IT('plang', 540, 1780, 1.0, label='MAKASSAR', col=RED)], [], [T('HARI JADI KOTA', RED, .8, 660)], ('HARI JADI', 'MAKASSAR'), m='triumph'),
     scene(9, SEA, [dict(k='ship', kind='x', x=540, y=1450, s=1.4, flag='#2f8f5b')], [], [T('KOTA PELAUT', NAVY, .8, 660), T('DAN PEDAGANG', BROWN, 2.6, 770)], ('PELAUT DAN', 'PEDAGANG')),
     outro(10, ('SUDAH COBA', 'COTO?'), [dict(k='ship', kind='red', x=540, y=1750, s=.6)]),
    ]
elif CITY == 'yogyakarta':
    SCENES = [
     scene(1, R('#fff0c6', '#8a3a1c'), [IT('crown', 540, 1150, 1.2), IT('rumah', 300, 1700, .9, m=[180, 1700, round(S[1] + 2.5, 2), round(S[1] + 4.0, 2)]), IT('rumah', 780, 1700, .9, m=[900, 1700, round(S[1] + 2.5, 2), round(S[1] + 4.0, 2)])], [], [], ('KERAJAAN', 'DIBELAH DUA!'), m='tense'),
     scene(2, R('#fff4d8', '#5a5a3a'), [CAL(2, '1755', .6, 1150, 1.4)], [CH('BOSS', 230, 400, fc='flat', a='point'), CH('PEJ', 860, 400, f=-1, fc='flat', a='point')], [T('13 FEBRUARI', GOLD, .8, 660), T('PERJANJIAN GIYANTI', BROWN, 3.2, 770, 44)], ('PERJANJIAN', 'GIYANTI')),
     scene(3, FARM, [IT('plang', 540, 1350, 1.2, label='SURAKARTA', col=BROWN, a=(3, 1.8)), IT('plang', 540, 1750, 1.2, label='YOGYAKARTA', col=GREEN, a=(3, 3.6))], [], [T('MATARAM DIBAGI', RED, .6, 660)], ('MATARAM', 'DIBAGI DUA')),
     scene(4, R('#fff0c6', '#2f6a4a'), [IT('crown', 540, 1100, 1.0, a=(4, 1.0))], [CH('LOCAL', 540, 480, fc='happy', a='wave')], [T('PANGERAN MANGKUBUMI', BROWN, .6, 640, 40), T('SULTAN HB I', GOLD, 3.0, 750, 50)], ('SULTAN', 'PERTAMA')),
     scene(5, R('#e8f4ff', '#3a6a8a'), [IT('plang', 540, 1300, 1.2, label='NGAYOGYAKARTA', col=GREEN, a=(5, .8)), IT('plang', 540, 1800, 1.0, label='HADININGRAT', col=BROWN, a=(5, 1.8))], [], [], ('NAMA', 'WILAYAHNYA')),
     scene(6, R('#ffe8c0', '#7a3a5a'), [IT('crown', 540, 1200, 1.0), IT('plang', 540, 1700, 1.6, label='AYODYA', col=RED, a=(6, 1.2))], [], [T('KISAH RAMAYANA', NAVY, 2.8, 660)], ('SERING DIKAITKAN', 'AYODYA')),
     scene(7, FARM, [IT('rumah', 540, 1650, 1.2), SP(7, 250, 1000, 1.8), SP(7, 840, 960, 2.4)], [], [T('LAYAK', GREEN, 1.4, 660, 56), T('DAN MAKMUR', GOLD, 2.6, 770, 56)], ('ARTI NAMA', 'LAYAK & MAKMUR'), m='triumph'),
     scene(8, R('#fff4d8', '#8a5a2e'), [CAL(8, '1756', .6, 1100, 1.2), IT('rumah', 540, 1780, 1.1)], [], [T('7 OKTOBER', GOLD, .8, 660, 52), T('PINDAH KE KERATON', BROWN, 3.4, 770, 44)], ('PINDAH', 'KE KERATON')),
     scene(9, R('#fff0c6', '#d9382a'), [CAL(9, '7 OKT', .2, 1150, 1.6), IT('plang', 540, 1780, 1.0, label='YOGYAKARTA', col=GREEN), SP(9, 230, 900, .8), SP(9, 850, 860, 1.4)], [], [T('HARI JADI KOTA', RED, .8, 660)], ('HARI JADI', 'JOGJA'), m='triumph'),
     outro(10, ('SUKA APA', 'DARI JOGJA?'), [IT('rumah', 540, 1780, .6)]),
    ]
elif CITY == 'bogor':
    SCENES = [
     scene(1, HIGH, [IT('plang', 540, 1500, 1.3, label='BUITENZORG', col=NAVY, a=(1, 1.2))], [], [], ('BOGOR DULU', 'BERNAMA APA?'), m='tense'),
     scene(2, HIGH, [IT('rumah', 540, 1650, 1.4)], [], [T('PAKUAN', BROWN, 2.0, 660, 56), T('KERAJAAN PAJAJARAN', RED, 3.6, 770, 44)], ('SEBELUMNYA', 'PAKUAN')),
     scene(3, R('#fff0c6', '#8a3a1c'), [IT('crown', 540, 1150, 1.2, a=(3, 3.4)), CAL(3, '1482', .6, 1500, 1.1)], [CH('BOSS', 180, 380, fc='happy', a='cheer')], [T('3 JUNI', GOLD, .8, 660, 52), T('SRI BADUGA MAHARAJA', BROWN, 3.4, 770, 40)], ('TAHUN 1482', 'RAJA BARU!'), m='triumph'),
     scene(4, R('#fff0c6', '#2f8f4a'), [CAL(4, '3 JUNI', .2, 1150, 1.6), SP(4, 240, 920, .8), SP(4, 840, 880, 1.4)], [], [T('HARI JADI BOGOR', RED, 1.0, 660)], ('HARI JADI', 'BOGOR'), m='triumph'),
     scene(5, HIGH, [IT('benteng', 540, 1700, 1.0), IT('plang', 540, 1300, 1.3, label='BUITENZORG', col=NAVY, a=(5, 1.4))], [], [T('MASA BELANDA', NAVY, .5, 660)], ('ZAMAN', 'BELANDA')),
     scene(6, R('#f0f0f8', '#4a5a6a'), [IT('plang', 540, 1550, 1.6, label='BOGOR', col=GREEN), IT('plang', 260, 1800, .8, label='?', col=BROWN, a=(6, 1.0)), IT('plang', 820, 1800, .8, label='?', col=BLUE, a=(6, 1.5))], [], [], ('NAMA BOGOR', 'DARI MANA?')),
     scene(7, R('#e8f4ff', '#3a7a9a'), [IT('plang', 540, 1350, 1.1, label='BUITENZORG', col=NAVY), IT('plang', 540, 1750, 1.3, label='BOGOR', col=GREEN, a=(7, 3.2))], [], [T('VERSI 1', RED, .6, 660)], ('LIDAH LOKAL', 'BOGOR')),
     scene(8, FARM, [IT('aren', 540, 1700, 1.5)], [], [T('TUNGGUL KAWUNG', BROWN, 2.4, 660, 50), T('POHON AREN', GREEN, 3.8, 770, 50)], ('VERSI 2', 'POHON AREN')),
     scene(9, R('#f8f0e0', '#6a5a4a'), [IT('plang', 540, 1600, 1.4, label='??', col=BROWN)], [CH('SCI', 220, 420, fc='think', a='think')], [T('BELUM PASTI', RED, 1.0, 660, 52)], ('MANA YANG', 'BENAR?')),
     outro(10, ('PERNAH KE', 'KOTA HUJAN?'), [IT('aren', 540, 1780, .6)]),
    ]
elif CITY == 'palembang':
    SCENES = [
     scene(1, SEA, [dict(k='ship', kind='x', x=320, y=1300, s=1.0, flag='#e0a020'), IT('plang', 540, 1760, 1.2, label='PALEMBANG', col=BROWN, a=(1, 1.6))], [], [], ('NAMA YANG', 'DARI AIR?!'), m='tense'),
     scene(2, R('#e8f8ff', '#2a7a9a'), [IT('plang', 540, 1350, 1.3, label='PA', col=BROWN, a=(2, 1.6)), IT('plang', 540, 1700, 1.3, label='LEMBANG', col=BLUE, a=(2, 3.4))], [], [T('= TEMPAT', BROWN, 2.2, 660, 52), T('= TANAH TERGENANG', BLUE, 4.6, 770, 44)], ('ARTI KATA', 'PA & LEMBANG')),
     scene(3, FARM, [IT('sungai', 540, 1600, 1.0, clean=True), IT('rumah', 300, 1400, .6), IT('rumah', 780, 1380, .6)], [], [T('SUNGAI MUSI', BLUE, 2.4, 660, 52), T('DAERAH RAWA', GREEN, 4.0, 770)], ('ALAMNYA', 'PENUH AIR')),
     scene(4, R('#fff4d8', '#a87a2a'), [IT('dulang', 540, 1500, 1.5)], [], [T('MELIMBANG', BROWN, 1.6, 660, 54), T('= MENDULANG EMAS', GOLD, 3.0, 770, 44)], ('VERSI LAIN', 'MELIMBANG')),
     scene(5, HIGH, [IT('dulang', 540, 1700, 1.0)], [CH('LOCAL', 250, 420, fc='happy', a='work'), CH('IBU', 820, 420, f=-1, fc='happy', a='work')], [T('BUKIT SIGUNTANG', BROWN, 2.0, 660, 48)], ('KONON DI SINI', 'ADA EMAS')),
     scene(6, R('#ffe8c0', '#8a3a1c'), [IT('crown', 540, 1100, 1.1), dict(k='ship', kind='red', x=540, y=1600, s=1.1)], [], [T('KERAJAAN SRIWIJAYA', RED, 2.0, 660, 48)], ('PUSAT', 'SRIWIJAYA'), m='triumph'),
     scene(7, FARM, [IT('prasasti', 540, 1700, 1.3), CAL(7, '683', 3.4, 1050, 1.0)], [], [T('KEDUKAN BUKIT', BROWN, .8, 660, 50)], ('PRASASTI', 'TAHUN 683')),
     scene(8, R('#fff0c6', '#d9382a'), [CAL(8, '17 JUNI', .3, 1150, 1.6), IT('plang', 540, 1780, 1.0, label='PALEMBANG', col=BROWN)], [], [T('HARI JADI KOTA', RED, 1.0, 660)], ('HARI JADI', 'PALEMBANG'), m='triumph'),
     scene(9, R('#e8f4ff', '#1f4a8a'), [IT('prasasti', 540, 1650, 1.0), SP(9, 240, 950, 1.0), SP(9, 850, 900, 1.8)], [], [T('SALAH SATU', NAVY, 2.0, 660), T('KOTA TERTUA', GOLD, 3.0, 770, 54)], ('KOTA', 'TERTUA!'), m='triumph'),
     outro(10, ('SUKA', 'PEMPEK?'), [IT('pempek', 540, 1750, 1.0)]),
    ]
