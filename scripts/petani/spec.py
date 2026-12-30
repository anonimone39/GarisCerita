import json
LINES = json.load(open('/home/user/GarisCerita/petani-pepaya/script.json'))
_W = json.load(open('/home/user/GarisCerita/petani-pepaya/audio/words_new.json'))
S, E = {}, {}
for w in _W:
    l = w['line'] + 1; S.setdefault(l, w['s']); E[l] = w['e']
N = len(LINES); S[N + 1] = 1000.0
END_CARD = E[N] + 1.2
def T(n, off=0): return round(S[n] + off, 2)
def W(n, word):
    xs = [w['s'] for w in _W if w['line'] == n - 1 and w['w'].lower().startswith(word)]
    return xs[0] if xs else S[n]
K, SORE = dict(k='ladangpepaya'), dict(k='ladangpepaya', mode='sore')
FY = 1240
def P(who, x, pose='idle', face='smile', s=1.25, y=FY, **o): return dict(k='petani', who=who, x=x, y=y, s=s, pose=pose, face=face, **o)
def IT(k, x, y, s=1.0, **o): return dict(k=k, x=x, y=y, s=s, **o)
def MV(d, x1, y1, t0, t1): d['m'] = [x1, y1, t0, t1]; return d
def TX(text, t0, col='#ffd23a', y=470, size=100, dur=1.6): return [text, y, size, t0, col, 1, round(t0 + dur, 2)]
def HK(n, a, b): t0 = S[n]; z = 88 if max(len(a), len(b)) <= 13 else 72; return [[a, 330, z, round(t0 + .1, 2), '#ffd23a', 1, round(t0 + 3.0, 2)], [b, 440, z, round(t0 + .45, 2), '#ffffff', 1, round(t0 + 3.0, 2)]]
def sc(n, bg, items, kin=(), tags=(), m='bright', tr='whip', sfx=(), **k):
    return dict(s=S[n], e=S[n + 1], tr=tr, m=m, bg=bg, items=items, chars=[], tags=list(tags), kin=list(kin), sfx=list(sfx), **k)
def TG(text, col, t0, y=470, size=44): return [text, 540, y - 120, col, round(t0, 2), size]
GREEN, BLUE, RED, BROWN = '#2f7a3a', '#2f63c9', '#d9382a', '#8a5a2e'
SCENES = [
 sc(1, K, [P('hendra', 290, 'laugh', 'laugh', until=W(1, 'tiga')), P('raka', 790, 'phone', until=W(1, 'tiga')), IT('pohon', 250, FY, 1.35, ripe=True, big=True, at=W(1, 'tiga')), P('hendra', 760, 'shock', 'shock', at=W(1, 'tiga'))], HK(1, 'DITERTAWAKAN', 'PAKAI HP?!') + [TX('3 BULAN KEMUDIAN...', W(1, 'tiga'), '#ffffff', 440, 70, 2.6)], m='tense', sfx=[[W(1, 'tiga'), 'boing', .5]]),
 sc(2, K, [IT('pohon', 180, 1150, 1.0, ripe=True), IT('peti', 850, FY, .9), P('hendra', 480, 'hip', s=1.4)], tags=[TG('PAK HENDRA', BROWN, T(2, .3), 420, 56), TG('PETANI PEPAYA SUKSES', GREEN, W(2, 'petani'), 530, 42)]),
 sc(3, K, [IT('pohon', 850, 1140, .95, n=4), IT('drone', 220, 800, .8), MV(P('raka', -180, 'walk', s=1.4, until=W(3, 'mengurus')), 440, FY, T(3, .2), W(3, 'mengurus')), P('raka', 440, 'wave', s=1.4, at=W(3, 'mengurus'))], tags=[TG('RAKA', RED, T(3, .5), 420, 60), TG('PULANG DARI KOTA', BLUE, W(3, 'pulang'), 530, 44)]),
 sc(4, K, [IT('sensor', 180, FY, 1.3), IT('hpdata', 790, 860, .95, at=W(4, 'mengecek')), P('raka', 440, 'phone', s=1.15), IT('drone', 260, 520, .7)], HK(4, 'PASANG', 'SENSOR TANAH')),
 sc(5, K, [IT('pohon', 540, 1030, .85, n=4), IT('bedeng', 540, 1130, 1.0), P('raka', 870, 'work', s=.95, y=1270)], HK(5, 'BEDENGAN', 'TINGGI!'), [TG('AKAR TIDAK TERGENANG', BLUE, W(5, 'supaya'), 520, 44)]),
 sc(6, K, [IT('pohon', 400, 1040, .9, n=4), IT('bedeng', 540, 1140, .95, drip=True), IT('kompos', 870, 1270, 1.0, at=W(6, 'kompos'))], HK(6, 'AIR TETES', '+ KOMPOS'), sfx=[[W(6, 'kompos'), 'boing', .4]]),
 sc(7, K, [IT('pohon', 640, FY, 1.6, n=8, until=W(7, 'ia')), IT('pohon', 640, FY, 1.6, n=5, big=True, at=W(7, 'ia')), P('raka', 220, 'work', s=1.0)], tags=[TG('BUAH DIKURANGI', RED, T(7, .5), 420, 50), TG('SISANYA JADI BESAR', GREEN, W(7, 'agar'), 530, 44)], sfx=[[W(7, 'ia'), 'tap', .8]]),
 sc(8, K, [P('hendra', 400, 'laugh', 'laugh', s=1.5), P('raka', 880, 'idle', 'flat', s=.95)], [TX('HA HA HA!', T(8, .4), y=390, size=120, dur=2.0), TX('MAIN HP?!', W(8, 'menanam'), '#ff5a4a', 390, 110, 2.0), TX('DIKASIH SINYAL?', W(8, 'buahmu'), '#ffffff', 390, 80, 2.2)], m='tense', sfx=[[T(8, .4), 'boing', .5]]),
 sc(9, SORE, [P('raka', 540, 'hip', 'smile', s=1.5)], tags=[TG('KITA LIHAT SAAT PANEN', BLUE, W(9, 'kita'), 410, 44)], m='calm'),
 sc(10, SORE, [IT('pohon', 190, 1150, 1.15, ripe=True, big=True), IT('pohon', 540, 1100, 1.0, ripe=True, big=True), IT('pohon', 890, 1150, 1.15, ripe=True, big=True), IT('drone', 700, 420, .8)], HK(10, '3 BULAN', 'KEMUDIAN...'), sfx=[[T(10, .2), 'riser', .4, .8]], m='triumph'),
 sc(11, K, [IT('pohon', 200, 1100, 1.0, ripe=True, big=True, until=W(11, 'satu')), IT('pohon', 850, 1100, 1.0, ripe=True, big=True, until=W(11, 'satu')), P('raka', 540, 'wave', until=W(11, 'satu')), IT('timbang', 540, FY, 1.25, at=W(11, 'satu'))], [TX('HAMPIR 2 KILO!', W(11, 'hampir'), y=420, size=96, dur=2.4)], [TG('MATANG, BESAR, MULUS', GREEN, T(11, .4), 520, 44)], sfx=[[W(11, 'satu'), 'thud', .7]], m='triumph'),
 sc(12, K, [P('hendra', 350, 'eat', 'smile', s=1.45, until=W(12, 'terdiam')), P('hendra', 350, 'shock', 'shock', s=1.45, at=W(12, 'terdiam')), IT('iris', 820, 900, .95)], [TX('...', W(12, 'terdiam'), '#ffffff', 390, 160, 1.4), TX('MANIS SEKALI!', W(12, 'manis'), '#ffd23a', 390, 100, 2.0)], sfx=[[W(12, 'manis'), 'boing', .5]]),
 sc(13, K, [IT('peti', 220, FY, 1.0), IT('peti', 860, FY, 1.0), IT('pesanan', 540, 1180, .95, at=W(13, 'memesan'))], HK(13, 'PEMBELI', 'BERDATANGAN!'), m='triumph'),
 sc(14, SORE, [P('hendra', 360, 'hatoff', 'smile', s=1.45), P('raka', 830, 'idle', 'smile', s=1.1)], tags=[TG('AJARI SAYA, RAKA', BROWN, W(14, 'ajari'), 420, 50)], m='calm'),
 sc(15, SORE, [P('hendra', 330, 'shake', 'laugh'), P('raka', 750, 'shake', 'laugh', f=-1)], tags=[TG('BOLEH, PAK!', BLUE, W(15, 'boleh'), 420, 52), TG('AJARI CARI PEMBELI JUGA', GREEN, W(15, 'tapi'), 530, 42)], m='bright'),
]
last = sc(16, K, [P('hendra', 280, 'hip', s=1.05), P('raka', 800, 'wave', s=1.05), dict(k='subbtn', x=540, y=1500, s=1.2, t0=round(E[16] - 1.8, 2))],
    [TX('TIM PAK HENDRA', W(16, 'kamu'), y=240, size=72, dur=5.0), TX('ATAU TIM RAKA?', W(16, 'atau'), '#ffffff', 335, 72, 4.6)], [TG('PENGALAMAN + TEKNOLOGI', GREEN, T(16, .4), 560, 40)], m='triumph')
last['e'] = E[16] + 2.8
SCENES.append(last)
