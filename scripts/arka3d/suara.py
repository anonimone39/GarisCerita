#!/usr/bin/env python3
"""suara Lapak Kecil Arka Ep.1: dialog sesuai naskah, efek, 48 kHz, -14 LUFS"""
import asyncio, json, os, subprocess, tempfile, pathlib, numpy as np, soundfile as sf, edge_tts
from scipy import signal
H = pathlib.Path(__file__).parent; OUT = pathlib.Path('/root/reels/kerja_arka'); OUT.mkdir(parents=True, exist_ok=True)
SR = 48000; rng = np.random.default_rng(7)
# suara "A" pilihan pengguna: multibahasa agar luwes, nada tidak diubah jauh
def _v(n): return n + 'Neural'
SUARA = {'arka': (_v('en-US-EmmaMultilingual'), '+2%', '+0Hz'), 'bimo': (_v('en-US-AvaMultilingual'), '+0%', '+12Hz'), 'rani': (_v('id-ID-Gadis'), '+0%', '-6Hz'), 'didi': (_v('en-US-BrianMultilingual'), '+0%', '+0Hz'), 'mandor': (_v('en-AU-WilliamMultilingual'), '-4%', '-10Hz'), 'kumis': (_v('en-US-AndrewMultilingual'), '-8%', '-14Hz')}
def halus(x):
    # buang gemuruh, lunakkan desis, sedikit gema ruangan
    x = signal.sosfilt(signal.butter(2, 75, 'high', fs=SR, output='sos'), x)
    x = x - .22 * signal.sosfilt(signal.butter(2, [2800, 4800], 'band', fs=SR, output='sos'), x)
    x = signal.sosfilt(signal.butter(2, 11500, 'low', fs=SR, output='sos'), x)
    g = np.random.default_rng(3); n = int(.22 * SR); ir = g.standard_normal(n) * np.exp(-np.arange(n) / SR * 28); ir[:int(.012 * SR)] = 0; ir /= np.sqrt((ir ** 2).sum())
    return x + .07 * signal.fftconvolve(x, ir)[:len(x)]
# (kunci, tokoh, waktu mulai paling awal menurut naskah, teks)
NASKAH = [
 ('hitung', 'arka', .6, 'Seratus empat puluh delapan ribu... tambah kembalian parkir kemarin, pas seratus lima puluh.'),
 ('yakin', 'bimo', 7.0, 'Ka, yakin nih? Kemarin lo bilang mau nabung beli sepatu bola.'),
 ('modal', 'arka', 11.5, 'Sepatu bola nggak bisa nyetak uang, Bim. Es teh bisa. Modal teh celup, gula, es batu, gelas plastik, sama spidol. Target hari ini: balik modal, plus untung dua puluh ribu.'),
 ('rugi', 'bimo', 21.5, 'Kalau rugi, lo yang ngejelasin ke emak lo ya. Gue cuma bagian megang termos.'),
 ('roda', 'bimo', 30.0, 'Ka, rodanya ngambek. Dari tadi narik ke kiri terus, kayak pengen mampir ke got.'),
 ('kompromi', 'arka', 37.0, 'Jangan dilawan, diajak kompromi. Dorongnya agak ke kanan, tahan pinggul.'),
 ('rani', 'rani', 53.6, 'Arka! Kalau esnya tumpah di depan warung gue, lo yang ngepel pakai baju sekolah lo!'),
 ('siap', 'arka', 58.0, 'Siap, Mbak! Doain aja laku, biar besok gue bisa bayar utang kerupuk!'),
 ('gula', 'bimo', 66.5, 'Ka, gulanya tadi kayaknya kurang. Tadi gue nyendoknya ragu-ragu.'),
 ('dingin', 'arka', 73.0, 'Udah, yang penting dingin. Orang haus nggak bakal ngitung gram gula.'),
 ('manis', 'didi', 79.5, 'Dek, manisnya pas ya? Jangan kayak kemarin, encer.'),
 ('awas', 'arka', 86.5, 'Dijamin nendang, Bang. Eh, awas!'),
 ('tamat', 'bimo', 93.8, 'Tamat. Modal kita hanyut, Ka.'),
 ('shift', 'didi', 98.0, 'Yah, keburu masuk shift. Besok lagi ya, Dek.'),
 ('gelas', 'arka', 103.5, 'Bim, ambil gelas kecil yang di tumpukan paling bawah. Jangan dibuang sisanya.'),
 ('diapain', 'bimo', 109.0, 'Mau diapain? Ini tinggal setengah, Ka.'),
 ('flash', 'arka', 113.0, 'Kita bikin flash sale.'),
 ('masih', 'mandor', 117.5, 'Dek, esnya masih ada? Panas banget dari tadi.'),
 ('kilat', 'arka', 122.5, 'Ada, Bang! Sisa Paket Segar Kilat. Dua ribu aja, khusus yang cepet. Tinggal enam gelas.'),
 ('borong', 'mandor', 130.5, 'Ya udah, borong empat. Sisanya buat anak buah gue.'),
 ('untung', 'bimo', 139.8, 'Seratus tujuh puluh dua ribu, Ka! Balik modal plus untung dua puluh dua!'),
 ('kan', 'arka', 145.5, 'Nah, kan. Jangan panik dulu sebelum embernya kosong.'),
 ('laris', 'kumis', 149.8, 'Laris ya, Dek. Sampai aspal basah.'),
 ('permisi', 'arka', 153.0, 'Permisi, Pak. Ini tadi nggak sengaja kesenggol sepeda.'),
 ('bukan', 'kumis', 156.0, 'Bukan itu. Uang kebersihan sama sewa titik mangkal di mulut gang, belum masuk ke catatan saya.'),
 ('untung22', 'bimo', 161.0, 'Ka... untung kita cuma dua puluh dua ribu.'),
 ('besok', 'kumis', 165.0, 'Besok pagi jam enam saya balik. Kalau belum beres, gerobak ini pindah ke belakang.'),
]
async def ucap(teks, who, mp3):
    voice, rate, pitch = SUARA[who]
    for n in range(8):
        try:
            words, ok = [], False
            com = edge_tts.Communicate(teks, voice, rate=rate, pitch=pitch, boundary='WordBoundary', proxy=os.environ.get('HTTPS_PROXY'))
            with open(mp3, 'wb') as f:
                async for ch in com.stream():
                    if ch['type'] == 'audio': f.write(ch['data']); ok = True
                    elif ch['type'] == 'WordBoundary': words.append((ch['text'], ch['offset'] / 1e7, ch['duration'] / 1e7))
            if ok and words: return words
        except Exception as e: print('ulang', e)
        await asyncio.sleep(2 * (n + 1))
    raise SystemExit('TTS gagal: ' + teks)
tmp = tempfile.mkdtemp(); klip = []; BARIS = {}; t = 0
for i, (k, who, awal, teks) in enumerate(NASKAH):
    mp3, wav = f'{tmp}/{k}.mp3', f'{tmp}/{k}.wav'
    words = asyncio.run(ucap(teks, who, mp3))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', mp3, '-ac', '1', '-ar', str(SR), wav], check=True)
    x, _ = sf.read(wav); idx = np.where(np.abs(x) > .01)[0]; lead = max(0, idx[0] - int(.02 * SR)); x = halus(np.concatenate([x[lead: idx[-1] + int(.08 * SR)], np.zeros(int(.15 * SR))]))
    rms = np.sqrt(np.mean(x[np.abs(x) > .02] ** 2)); x = x * min(.13 / rms, .95 / np.abs(x).max())
    f = int(.008 * SR); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
    mulai = max(awal, t + .35); t = mulai + len(x) / SR
    klip.append((mulai, x))
    BARIS[k] = {'s': round(mulai, 3), 'e': round(t, 3), 'who': who, 'teks': teks, 'w': [[w, round(mulai + max(0, s - lead / SR), 3), round(mulai + max(0, s - lead / SR) + d, 3)] for w, s, d in words]}
DUR = round(max(t + 2.6, 165.0), 2); N = int(DUR * SR)
vo = np.zeros(N)
def taruh(buf, x, at, g=1.0):
    i = int(at * SR)
    if 0 <= i < len(buf): j = min(len(buf), i + len(x)); buf[i:j] += x[:j - i] * g
for m, x in klip: taruh(vo, x, m)
# ---------- efek ----------
fx = np.zeros(N)
def derau(d, lo, hi):
    n = int(d * SR); b, a = signal.butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band'); return signal.lfilter(b, a, rng.standard_normal(n))
def nada(f, d, a=.008, decay=3.0, harm=(1, .35, .12)):
    n = int(d * SR); tt = np.arange(n) / SR
    x = sum(h * np.sin(2 * np.pi * f * (i + 1) * tt) for i, h in enumerate(harm))
    return x * np.minimum(1, tt / a) * np.exp(-tt * decay) * np.minimum(1, (d - tt) / .05)
env = lambda d, k: np.exp(-np.arange(int(d * SR)) / SR * k)
denting = lambda at, g=.09: [taruh(fx, nada(f, .35, .001, 14, (1, .5, .3)), at + j * .012, g) for j, f in enumerate((2300 + rng.random() * 600, 3400))]
langkah = lambda at, g=.16: taruh(fx, derau(.09, 90, 700) * env(.09, 45), at, g)
def luncur(f0, f1, d, g, at, bentuk=(1, .5, .25)):
    tt = np.arange(int(d * SR)) / SR; ph = 2 * np.pi * np.cumsum(np.linspace(f0, f1, len(tt))) / SR
    taruh(fx, sum(h * np.sin((i + 1) * ph) for i, h in enumerate(bentuk)) * np.minimum(1, tt / .04) * np.minimum(1, (d - tt) / .08), at, g)
S = lambda k: BARIS[k]['s']; E = lambda k: BARIS[k]['e']
# adegan 1: kokok jauh, kipas berderit, koin
for at in (.1, 8.8, 19.5):
    for k, (a, b, d) in enumerate(((620, 760, .18), (780, 900, .16), (900, 620, .5))): luncur(a, b, d, .025, at + k * .2)
for k in range(int(27 / 1.4)): luncur(380, 450, .12, .012, .6 + k * 1.4)
for k in range(14): denting(.5 + k * .42 + rng.random() * .1)
A2, A3, A4, A5 = round(S('roda') - .3, 2), round(S('gula') - .7, 2), round(S('gelas') - .7, 2), round(S('untung') - 2.2, 2)
taruh(fx, derau(DUR - A2, 200, 2500), A2, .006)  # suasana luar
# adegan 2: derit gerobak (ngiiik-krek) dan langkah
at = A2 + .3
while at < S('rani') - 1.6: luncur(900, 1500, .38, .035, at); taruh(fx, derau(.06, 800, 4000) * env(.06, 60), at + .45, .25); at += 1.5
for k in range(int((S('rani') - .6 - A2) / .34)): langkah(A2 + k * .34)
for at in [S('rani') - d for d in (9.1, 7.6, 6.0, 4.2, 2.8)]: taruh(fx, derau(.5, 250, 1200) * np.sin(np.pi * np.arange(int(.5 * SR)) / (.5 * SR)) ** 2, at, .09)
for k in range(3): taruh(fx, derau(.25, 1500, 6000) * env(.25, 9), S('rani') - 1.0 + k * .32, .07)  # sapu
# adegan 3: klakson, bor proyek, sepeda, tumpah
for at in (A3 + .5, A3 + 1.0, 78.6): luncur(430, 430, .22, .05, at, (1, .8, .6, .4))
for a0, d in ((A3 + 2, 2.2), (70.0, 1.6), (108.0, 1.8), (133.0, 1.5)):
    tt = np.arange(int(d * SR)) / SR; taruh(fx, derau(d, 90, 900) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 18 * tt))), a0, .03)
TUMPAH = E('awas') + .25
tt = np.arange(int(.8 * SR)) / SR; taruh(fx, derau(.8, 600, 5000) * np.sin(np.pi * tt / .8) ** 3, TUMPAH - .75, .35)
taruh(fx, derau(.35, 40, 300) * env(.35, 12), TUMPAH, .9)
taruh(fx, derau(1.1, 1000, 9000) * env(1.1, 4), TUMPAH + .04, .3)
for k in range(20): taruh(fx, nada(900 + rng.random() * 1200, .08, .002, 45, (1,)), TUMPAH + .2 + k * .05 + rng.random() * .05, .06)
luncur(120, 260, 1.2, .05, S('shift') + 2.4, (1, .7, .5, .3))  # motor berangkat
# adegan 4: spidol, gelas, koin
for k in range(5): luncur(1700 + rng.random() * 500, 2300, .16, .03, S('flash') + .1 + k * .22)
for k in range(6): taruh(fx, derau(.07, 1500, 5000) * env(.07, 50), S('gelas') + 2.0 + k * .3, .15)
for at in (E('kilat') - .5, E('borong') + .2, E('borong') + .55, E('borong') + .9, E('borong') + 1.25): [taruh(fx, nada(f, .6, .001, 7, (1, .4)), at, .08) for f in (1975, 2637)]
for k in range(10): denting(E('borong') + 2.0 + k * .28, .05)
# adegan 5: detak jam setelah Pak Kumis datang
for k in range(int((DUR - S('laris')) / 1.0)): taruh(fx, derau(.04, 1500, 4000) * env(.04, 90), S('laris') + k * 1.0, .28)
# ---------- BGM akustik ringan: hanya adegan 5, berhenti mendadak saat Pak Kumis datang ----------
music = np.zeros(N); mt = lambda m: 440 * 2 ** ((m - 69) / 12); beat = 60 / 96
chords = [[60, 64, 67, 72], [59, 62, 67, 71], [60, 64, 69, 72], [60, 65, 69, 72]]; tt = A5; bar = 0; henti = S('laris') - .15
while tt < henti:
    ch = chords[bar % 4]
    for k in range(8): taruh(music, nada(mt(ch[[0, 2, 1, 3, 2, 1, 3, 2][k]]), beat * .9, .003, 5.0), tt + k * beat / 2, .1)
    taruh(music, nada(mt(ch[0] - 12), beat * 3.8, .02, 1.0), tt, .09); tt += beat * 4; bar += 1
music[int(henti * SR):] = 0
duck = signal.filtfilt(*signal.butter(1, 6 / (SR / 2)), np.abs(vo)); music *= 1 - .6 * np.clip(duck / .05, 0, 1)
mix = vo + fx + music
mix *= np.minimum(1, (N - np.arange(N)) / SR / 1.2)
mix /= max(1.0, np.abs(mix).max() / .97)
sf.write(OUT / 'vo.wav', vo, SR); sf.write(OUT / 'mix_raw.wav', mix, SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(OUT / 'mix_raw.wav'), '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', str(SR), '-ac', '2', str(OUT / 'mix.wav')], check=True)
(H / 'data.js').write_text('const BARIS=' + json.dumps(BARIS, ensure_ascii=False) + ';\nconst ADEGAN=' + json.dumps([0, A2, A3, A4, A5]) + f';\nconst DURASI={DUR};\nconst TUMPAH={TUMPAH:.3f};\n')
print('DUR', DUR, 'tumpah', round(TUMPAH, 1))
for k, b in BARIS.items(): print(k, b['s'], b['e'], end='; ')
