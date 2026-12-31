#!/usr/bin/env python3
"""suara versi 3D: narator + suara tokoh, musik lembut, efek sesuai adegan. Jalankan dengan kit/.venv."""
import asyncio, json, os, subprocess, tempfile, pathlib, numpy as np, soundfile as sf, edge_tts
from scipy import signal
H = pathlib.Path(__file__).parent; OUT = pathlib.Path('/root/reels/kerja_tebu'); OUT.mkdir(parents=True, exist_ok=True)
SR = 44100; rng = np.random.default_rng(5)
SUARA = {'n': ('-6%', '+0Hz'), 'h': ('-10%', '-22Hz'), 'r': ('+0%', '+20Hz'), 'a': ('+6%', '+55Hz')}
L = [
 [('n', 'Tebu paling tinggi di desa. Tapi begitu diperas, rasanya hambar!')],
 [('n', 'Menjelang lomba tebu termanis, Pak Hendra memamerkan batang tebunya yang menjulang.')],
 [('h', 'Lihat, Raka! Punyamu pendek. Juaranya pasti saya!')],
 [('n', 'Sejak hari itu, Pak Hendra menyiram lebih banyak, dan menambah pupuk urea, supaya tebunya makin tinggi.')],
 [('n', 'Raka justru mengurangi air menjelang panen.')],
 [('h', 'Tanaman haus begitu kamu biarkan? Kasihan!')],
 [('r', 'Bukan dibiarkan mati, Pak. Airnya dikurangi pelan-pelan, supaya dia berhenti meninggi dan menyimpan gula.')],
 [('n', 'Cara pertama, atur air. Cukup saat tumbuh, lalu dikurangi menjelang panen.')],
 [('n', 'Cara kedua, pupuk berimbang. Jangan kebanyakan nitrogen di akhir, dan cukupi kalium.')],
 [('n', 'Cara ketiga, klentek daun kering, supaya sinar matahari dan udara masuk.')],
 [('n', 'Sebelum panen, Raka mengecek air tebunya dengan refraktometer, alat pengukur perkiraan kadar gula.')],
 [('n', 'Hari lomba pun tiba. Seorang anak desa mencicipi es tebu Pak Hendra.')],
 [('a', 'Pak, kok rasanya seperti air?')],
 [('n', 'Pak Hendra terdiam. Alat ukur pun menunjukkan angka rendah.')],
 [('n', 'Lalu ia mencicipi es tebu Raka.'), ('a', 'Wah, manis! Boleh tambah lagi?')],
 [('h', 'Jadi tebu saya kebanyakan minum?')],
 [('r', 'Kurang lebih, Pak. Tinggi belum tentu manis.')],
 [('h', 'Kalau tebunya sudah dipotong, rasanya masih bisa berubah?')],
 [('r', 'Bisa, Pak. Kalau terlalu lama tidak digiling, gulanya berkurang.')],
 [('n', 'Musim berikutnya, Pak Hendra yang paling rajin mengecek tebunya.')],
 [('n', 'Jadi, tebu yang tinggi belum tentu manis. Kamu pernah minum es tebu yang hambar? Tulis di komentar!')],
]
BARU = [('n', 'Raka dan Pak Hendra sama-sama menanam tebu di kebun kecil, di belakang rumah mereka masing-masing.')]
async def ucap(teks, who, mp3):
    rate, pitch = SUARA[who]
    for n in range(8):
        try:
            words, ok = [], False
            com = edge_tts.Communicate(teks, 'id-ID-ArdiNeural', rate=rate, pitch=pitch, boundary='WordBoundary', proxy=os.environ.get('HTTPS_PROXY'))
            with open(mp3, 'wb') as f:
                async for ch in com.stream():
                    if ch['type'] == 'audio': f.write(ch['data']); ok = True
                    elif ch['type'] == 'WordBoundary': words.append((ch['text'], ch['offset'] / 1e7, ch['duration'] / 1e7))
            if ok and words: return words
        except Exception as e: print('ulang', e)
        await asyncio.sleep(2 * (n + 1))
    raise SystemExit('TTS gagal: ' + teks)
URUT = [1, 22] + list(range(2, 22))
SEMUA = {i + 1: b for i, b in enumerate(L)}; SEMUA[22] = BARU
tmp = tempfile.mkdtemp(); vo = [np.zeros(int(.15 * SR))]; t = .15; WORDS = []
for idn in URUT:
    baris = SEMUA[idn]; li = idn - 1
    for si, (who, teks) in enumerate(baris):
        mp3, wav = f'{tmp}/{li}{si}.mp3', f'{tmp}/{li}{si}.wav'
        words = asyncio.run(ucap(teks, who, mp3))
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', mp3, '-ac', '1', '-ar', str(SR), '-af', 'highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120', wav], check=True)
        x, _ = sf.read(wav); idx = np.where(np.abs(x) > .01)[0]; lead = max(0, idx[0] - int(.02 * SR)); x = x[lead: idx[-1] + int(.08 * SR)]
        rms = np.sqrt(np.mean(x[np.abs(x) > .02] ** 2)); x = x * min(.13 / rms, .95 / np.abs(x).max())
        fade = int(.008 * SR); x[:fade] *= np.linspace(0, 1, fade); x[-fade:] *= np.linspace(1, 0, fade)
        for w, s, d in words:
            s2 = t + max(0, s - lead / SR); WORDS.append({'w': w, 's': round(s2, 3), 'e': round(s2 + d, 3), 'line': li, 'who': who})
        vo.append(x); t += len(x) / SR
        gap = .26 if si < len(baris) - 1 else (.75 if idn in (1, 3, 7, 11, 13, 14, 15, 17, 19) else .45)
        vo.append(np.zeros(int(gap * SR))); t += len(vo[-1]) / SR
vo = np.concatenate(vo); DUR = max(round(len(vo) / SR + 2.0, 2), 120.0); N = int(DUR * SR)
vo = np.pad(vo, (0, N - len(vo)))
S = {}
for w in WORDS: S.setdefault(w['line'] + 1, w['s'])
S['akhir'] = DUR
def kata(line, pre): return next((w['s'] for w in WORDS if w['line'] == line - 1 and w['w'].lower().startswith(pre)), S[line])
# ---------- musik ----------
def nada(f, d, a=.008, decay=3.0, harm=(1, .35, .12)):
    n = int(d * SR); tt = np.arange(n) / SR
    x = sum(h * np.sin(2 * np.pi * f * (i + 1) * tt) for i, h in enumerate(harm))
    return x * np.minimum(1, tt / a) * np.exp(-tt * decay) * np.minimum(1, (d - tt) / .05)
def taruh(buf, x, at, g=1.0):
    i = int(at * SR)
    if 0 <= i < len(buf): j = min(len(buf), i + len(x)); buf[i:j] += x[:j - i] * g
mt = lambda m: 440 * 2 ** ((m - 69) / 12)
music = np.zeros(N); beat = 60 / 92; chords = [(48, [60, 64, 67, 72]), (43, [59, 62, 67, 71]), (45, [60, 64, 69, 72]), (41, [60, 65, 69, 72])]
tt = .0; bar = 0
while tt < DUR:
    bass, ch = chords[bar % 4]
    taruh(music, nada(mt(bass), beat * 3.8, .03, .9, (1, .2)), tt, .5)
    for k, m in enumerate(ch): taruh(music, nada(mt(m), beat * 3.9, .5, .25, (1, .1)), tt, .09)
    for k in range(8): taruh(music, nada(mt(ch[[0, 2, 1, 3, 2, 1, 3, 2][k]]), beat * .9, .004, 6.0), tt + k * beat / 2, .2 if k % 2 == 0 else .13)
    tt += beat * 4; bar += 1
b, a_ = signal.butter(2, 3500 / (SR / 2)); music = signal.lfilter(b, a_, music)
# ---------- efek ----------
fx = np.zeros(N)
def derau(d, lo, hi):
    n = int(d * SR); b, a2 = signal.butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band'); return signal.lfilter(b, a2, rng.standard_normal(n))
def air(a, z, g):
    d = z - a; n = int(d * SR); tt = np.arange(n) / SR
    x = derau(d, 900, 3800) * (.6 + .4 * np.sin(2 * np.pi * 7 * tt)) * np.minimum(1, tt / .25) * np.minimum(1, (d - tt) / .3); taruh(fx, x, a, g)
    for k in range(int(d * 6)): taruh(fx, nada(900 + rng.random() * 900, .07, .002, 40, (1,)), a + k / 6 + rng.random() * .1, g * .5)
ding = lambda at, g=.13: [taruh(fx, nada(mt(m), .7, .003, 6), at + i * .07, g) for i, m in enumerate((84, 88))]
pop = lambda at, g=.3: taruh(fx, nada(190, .16, .002, 22, (1, .3)), at, g)
def desir(at, g=.05):
    d = .32; tt = np.arange(int(d * SR)) / SR; taruh(fx, derau(d, 500, 5000) * np.sin(np.pi * tt / d) ** 2, at - .16, g)
for n in URUT[1:]: desir(S[n])
air(S[4] + .2, S[5] - .2, .13)
for n in (8, 9, 10, 11): ding(S[n] + .05)
pop(kata(5, 'mengurangi') + .8, .45)
for k in range(int((S[11] - kata(10, 'klentek')) / .75)): taruh(fx, derau(.14, 1500, 6000) * np.exp(-np.arange(int(.14 * SR)) / SR * 30), kata(10, 'klentek') + k * .75, .2)
for n in (14, 15): ding(S[n] + 1.2, .18)
for k in range(3): pop(kata(12, 'mencicipi') + k * .28, .2)
for k, m in enumerate((72, 76, 79, 84)): taruh(fx, nada(mt(m), 1.1, .005, 3.5), S[15] + 3.3 + k * .09, .12)
for k in range(6): taruh(fx, nada(mt(76 + [0, 4, 7, 12, 16][k % 5]), .5, .003, 7), S[20] + .1 + k * .14, .08)
# ---------- campur ----------
env = np.abs(vo); b, a_ = signal.butter(1, 6 / (SR / 2)); env = signal.filtfilt(b, a_, env)
duck = 1 - .68 * np.clip(env / .05, 0, 1)
for a1, z1 in ((S[13], S[15]), (S[16], S[17])): music[int(a1 * SR):int(z1 * SR)] *= .55
music *= .11 / (np.sqrt(np.mean(music ** 2)) / .2 + 1e-9) * duck
fade = np.minimum(1, np.arange(N) / SR / 1.0) * np.minimum(1, (N - np.arange(N)) / SR / 2.0)
mix = vo + music * fade + fx
mix /= max(1.0, np.abs(mix).max() / .97)
sf.write(OUT / 'vo.wav', vo, SR); sf.write(OUT / 'mix_raw.wav', mix, SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(OUT / 'mix_raw.wav'), '-af', 'loudnorm=I=-15:TP=-1.5:LRA=9', '-ar', '44100', '-ac', '2', str(OUT / 'mix.wav')], check=True)
(H / 'words_tebu.js').write_text('const WORDS=' + json.dumps(WORDS, ensure_ascii=False) + ';\nconst DURASI=' + str(DUR) + ';\nconst URUT=' + json.dumps(URUT) + ';\n')
print('DUR', DUR, 'kata', len(WORDS))
