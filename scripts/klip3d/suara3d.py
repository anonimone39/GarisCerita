#!/usr/bin/env python3
"""suara versi 3D: narator + suara tokoh, musik lembut, efek sesuai adegan. Jalankan dengan kit/.venv."""
import asyncio, json, os, subprocess, tempfile, pathlib, numpy as np, soundfile as sf, edge_tts
from scipy import signal
H = pathlib.Path(__file__).parent; OUT = pathlib.Path('/root/reels/kerja3d'); OUT.mkdir(parents=True, exist_ok=True)
SR = 44100; rng = np.random.default_rng(5)
SUARA = {'n': ('-6%', '+0Hz'), 'h': ('-10%', '-22Hz'), 'r': ('+0%', '+20Hz')}
NAS = [
 [('n', 'Dia ditertawakan karena menanam pepaya pakai HP. Tiga bulan kemudian, semua orang terdiam!')],
 [('n', 'Di sebuah desa, Pak Hendra dikenal sebagai petani pepaya paling sukses.')],
 [('n', 'Suatu hari, Raka pulang dari kota, dan mengurus kebun pepaya warisan ayahnya yang mulai berbuah.')],
 [('n', 'Raka memasang sensor di tanah, lalu mengecek pe ha dan kelembapannya lewat HP.')],
 [('n', 'Ia membuat bedengan tinggi dan saluran air, supaya akar pepaya tidak tergenang.')],
 [('n', 'Air diteteskan sedikit demi sedikit, dan tanah diberi kompos sesuai kebutuhan.')],
 [('n', 'Buah yang terlalu rapat ia kurangi, agar sisanya tumbuh besar.')],
 [('n', 'Pak Hendra tertawa terbahak-bahak.'), ('h', 'Hahaha! Menanam pepaya kok main HP! Buahmu mau dikasih sinyal?')],
 [('n', 'Raka hanya tersenyum.'), ('r', 'Kita lihat saat panen ya, Pak.')],
 [('n', 'Tiga bulan kemudian, kebun Raka jadi bahan pembicaraan.')],
 [('n', 'Buahnya matang merata, besar, dan mulus. Satu buah ditimbang, hampir dua kilo!')],
 [('n', 'Pak Hendra mencicipi satu potong. Ia terdiam.'), ('h', 'Manis sekali!')],
 [('n', 'Pembeli pun berdatangan, dan langsung memesan untuk panen berikutnya.')],
 [('n', 'Pak Hendra melepas topinya.'), ('h', 'Raka, ajari saya cara pakai alatmu.')],
 [('n', 'Raka tertawa.'), ('r', 'Boleh, Pak. Tapi ajari saya juga cara Bapak mencari pembeli.')],
 [('n', 'Pengalaman dan teknologi, kalau digabung, hasilnya manis. Kamu tim Pak Hendra atau tim Raka? Tulis di komentar!')],
]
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
BARU = {
 21: [('n', 'Dua minggu kemudian, hujan deras turun semalaman. Raka dan Pak Hendra hanya bisa memandanginya dari teras rumah masing-masing.')],
 29: [('n', 'Begitu hujan reda, mereka segera melihat kebunnya masing-masing.')],
 22: [('n', 'Tetapi kebun Pak Hendra tergenang air. Daun pepayanya mulai layu dan menguning.'), ('h', 'Aduh, akar pepaya saya terendam! Padahal sudah dirawat bertahun-tahun.')],
 23: [('n', 'Ternyata kebun Raka aman. Air hujan mengalir ke saluran, dan bedengannya tidak tergenang.')],
 24: [('n', 'Akar pepaya juga perlu bernapas. Kalau terlalu lama terendam, udara di dalam tanah habis, dan akar bisa membusuk.')],
 25: [('n', 'Pak Hendra datang dengan wajah lesu.'), ('h', 'Raka, saya sudah salah menertawakanmu. Bisa bantu saya?'), ('r', 'Tentu, Pak. Ayo kita gali salurannya sama-sama.')],
 26: [('h', 'Lho! Kok buahmu bisa sebesar dan semulus ini?'), ('r', 'Dirawat sesuai kebutuhan tanamannya, Pak. Bukan dikira-kira.')],
 27: [('h', 'Dulu saya pikir pengalaman saja sudah cukup. Ternyata saya masih harus belajar.'), ('r', 'Saya juga, Pak. Tanpa pengalaman Bapak, saya tidak tahu cara menjual hasil panen sebanyak ini.')],
 28: [('n', 'Jadi, jangan buru-buru menertawakan cara baru. Tapi jangan juga melupakan pengalaman orang yang lebih dulu berjuang.')],
}
URUT = [1, 2, 3, 4, 5, 6, 7, 8, 9, 21, 29, 23, 22, 24, 25, 10, 11, 26, 12, 13, 14, 15, 27, 28, 16]
SEMUA = {i + 1: b for i, b in enumerate(NAS)}; SEMUA.update(BARU)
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
        gap = .26 if si < len(baris) - 1 else (.7 if idn in (1, 9, 21, 29, 22, 24, 10, 12, 28) else .42)
        vo.append(np.zeros(int(gap * SR))); t += len(vo[-1]) / SR
vo = np.concatenate(vo); DUR = round(len(vo) / SR + 2.0, 2); N = int(DUR * SR)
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
langkah = lambda at, g=.22: taruh(fx, derau(.09, 90, 700) * np.exp(-np.arange(int(.09 * SR)) / SR * 45), at, g)
ding = lambda at, g=.13: [taruh(fx, nada(mt(m), .7, .003, 6), at + i * .07, g) for i, m in enumerate((84, 88))]
pop = lambda at, g=.3: taruh(fx, nada(190, .16, .002, 22, (1, .3)), at, g)
def desir(at, g=.05):
    d = .32; tt = np.arange(int(d * SR)) / SR; taruh(fx, derau(d, 500, 5000) * np.sin(np.pi * tt / d) ** 2, at - .16, g)
for n in URUT[1:]: desir(S[n])
walk = kata(3, 'dan') - S[3] + .2
for k in range(1, int(walk / .33)): langkah(S[3] + k * .33)
air(S[6] + .3, S[7] - .2, .14)
for n in (4, 5, 6, 7, 9, 13, 15, 24): ding(S[n] + .05)
# hujan dan guntur
ha, hz = S[21], S[29]; d = hz - ha + .8; tt2 = np.arange(int(d * SR)) / SR
taruh(fx, derau(d, 500, 7000) * np.minimum(1, tt2 / 1.2) * np.minimum(1, (d - tt2) / 1.0), ha, .07)
for k, at in enumerate((ha + .9, ha + 3.0)):
    tt3 = np.arange(int(2.2 * SR)) / SR; taruh(fx, derau(2.2, 30, 160) * np.exp(-tt3 * 1.8), at, .5 - .15 * k)
for k in range(int((S[25] - S[22]) * 3)): taruh(fx, nada(1100 + rng.random() * 800, .08, .002, 45, (1,)), S[22] + k / 3 + rng.random() * .2, .03)
for i in range(2): pop(kata(7, 'ia') + i * .55 + .5)
# cangkulan
for k in range(int((S[6] - S[5]) / 1.25)): taruh(fx, derau(.16, 60, 600) * np.exp(-np.arange(int(.16 * SR)) / SR * 28), S[5] + .85 + k * 1.25, .42)
pop(kata(25, 'ayo') + .9, .25)
for k, m in enumerate((72, 76, 79, 84)): taruh(fx, nada(mt(m), 1.1, .005, 3.5), kata(11, 'satu') + .9 + k * .08, .12)
pop(kata(11, 'satu') + .45, .45)
for k in range(10): taruh(fx, nada(mt(76 + [0, 4, 7, 12, 16][k % 5]), .5, .003, 7), S[10] + .2 + k * .16, .08)
# ---------- campur ----------
env = np.abs(vo); b, a_ = signal.butter(1, 6 / (SR / 2)); env = signal.filtfilt(b, a_, env)
duck = 1 - .68 * np.clip(env / .05, 0, 1)
for a1, z1 in ((S[22], S[24]), (S[25], S[25] + 3.5)): music[int(a1 * SR):int(z1 * SR)] *= .55
music *= .11 / (np.sqrt(np.mean(music ** 2)) / .2 + 1e-9) * duck
fade = np.minimum(1, np.arange(N) / SR / 1.0) * np.minimum(1, (N - np.arange(N)) / SR / 2.0)
mix = vo + music * fade + fx
mix /= max(1.0, np.abs(mix).max() / .97)
sf.write(OUT / 'vo.wav', vo, SR); sf.write(OUT / 'mix_raw.wav', mix, SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(OUT / 'mix_raw.wav'), '-af', 'loudnorm=I=-15:TP=-1.5:LRA=9', '-ar', '44100', '-ac', '2', str(OUT / 'mix.wav')], check=True)
(H / 'words3d.js').write_text('const WORDS=' + json.dumps(WORDS, ensure_ascii=False) + ';\nconst DURASI=' + str(DUR) + ';\nconst URUT=' + json.dumps(URUT) + ';\n')
print('DUR', DUR, 'kata', len(WORDS))
