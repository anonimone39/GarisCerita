#!/usr/bin/env python3
"""suara Semangka Hitung Mundur: narator + Raka + Pak Hendra, musik ringan, efek, 48 kHz"""
import asyncio, json, os, subprocess, tempfile, pathlib, numpy as np, soundfile as sf, edge_tts
from scipy import signal
H = pathlib.Path(__file__).parent; OUT = pathlib.Path('/root/reels/kerja_semangka'); OUT.mkdir(parents=True, exist_ok=True)
SR = 48000; rng = np.random.default_rng(11)
SUARA = {'vo': ('en-US-EmmaMultilingualNeural', '+9%', '+0Hz'), 'raka': ('en-US-BrianMultilingualNeural', '+6%', '+3Hz'), 'hendra': ('en-US-AndrewMultilingualNeural', '-2%', '-12Hz')}
# (kunci, tokoh, jeda sebelum, teks subtitle, teks yang diucapkan bila beda)
N_ = [
 ('h1','hendra',.4,'Raka! H-70! Siap-siap, waktu kita nggak banyak!','Raka! Ha tujuh puluh! Siap-siap, waktu kita nggak banyak!'),
 ('v1','vo',.4,'Orang bertani biasanya nunggu musim... tapi petani yang satu ini, nanam semangka kok kayak mau ngeluncurin roket NASA?! Pakai hitung mundur segala!',None),
 ('r1','raka',.4,'Telat sehari? Rugi ratusan juta. Kecepetan tiga hari? Hasil panen busuk di jalan!',None),
 ('v2','vo',1.0,'Kenapa sampai segitunya? Jadi gini. Di sini, semangka itu bukan cuma buah... tapi aset investasi paling panas menjelang bulan puasa!',None),
 ('r2','raka',.6,'Umur semangka itu cuma 65 sampai 70 hari dari tanam sampai panen. Kunci cuannya cuma satu: panen harus pas H-3 sebelum puasa pertama!','Umur semangka itu cuma enam puluh lima sampai tujuh puluh hari dari tanam sampai panen. Kunci cuannya cuma satu: panen harus pas ha min tiga sebelum puasa pertama!'),
 ('h2','hendra',.6,'Bayangin, pas orang lagi haus-hausnya puasa, permintaan semangka meledak 3 sampai 5 kali lipat! Kalau kita panen pas puncak-puncaknya, pembeli yang antre nyari kita, bukan kita yang nyari pembeli!','Bayangin, pas orang lagi haus-hausnya puasa, permintaan semangka meledak tiga sampai lima kali lipat! Kalau kita panen pas puncak-puncaknya, pembeli yang antre nyari kita, bukan kita yang nyari pembeli!'),
 ('v3','vo',1.1,'Operasi dimulai tepat di H-70! Ini bukan sekadar cangkul tanah.','Operasi dimulai tepat di ha tujuh puluh! Ini bukan sekadar cangkul tanah.'),
 ('r3','raka',.6,'Tanah kita cek pakai sensor IoT. pH harus pas, kelembapan harus dihitung. Kalau cuaca mendung, jadwal bisa bergeser!','Tanah kita cek pakai sensor ai o ti. Pe ha harus pas, kelembapan harus dihitung. Kalau cuaca mendung, jadwal bisa bergeser!'),
 ('h3','hendra',.6,'Mulsa hitam-perak dipasang biar suhu tanah stabil. Bibit umur 10 hari masuk ke tanah serentak!','Mulsa hitam perak dipasang biar suhu tanah stabil. Bibit umur sepuluh hari masuk ke tanah serentak!'),
 ('r4','raka',.5,'Ini kerja tim. Begitu bibit masuk, alarm hitung mundur di HP semua petani langsung nyala!','Ini kerja tim. Begitu bibit masuk, alarm hitung mundur di ha pe semua petani langsung nyala!'),
 ('v4','vo',1.4,'Masuk H-35, buah mulai sebesar kepalan tangan. Di sinilah taktik rahasia dimainkan.','Masuk ha tiga puluh lima, buah mulai sebesar kepalan tangan. Di sinilah taktik rahasia dimainkan.'),
 ('h4','hendra',.5,'Buah itu harus dialasin jerami biar pantatnya nggak busuk kena tanah lembap. Dan... harus dibalik pelan-pelan!',None),
 ('r5','raka',.6,'Kalau nggak dibalik, bagian bawahnya putih pucat dan rasanya hambar. Konsumen mau semangka yang lorengnya mulus dan manisnya merata!',None),
 ('v5','vo',.9,'Makin dekat H-10, ketegangan makin naik. Kalau hujan badai datang, drainase harus langsung dibuka biar semangka nggak pecah!','Makin dekat ha sepuluh, ketegangan makin naik. Kalau hujan badai datang, drainase harus langsung dibuka biar semangka nggak pecah!'),
 ('r6','raka',1.6,'Manisnya tembus 12 Brix! Merah, padat, renyah!','Manisnya tembus dua belas briks! Merah, padat, renyah!'),
 ('h5','hendra',.6,'H-3 Ramadan... truk-truk pengepul sudah parkir di depan kebun!','Ha min tiga Ramadan... truk-truk pengepul sudah parkir di depan kebun!'),
 ('v6','vo',.7,'Semangka segar langsung meluncur ke pasar induk. Tepat saat warga mulai mencari takjil segar untuk hari pertama buka puasa!',None),
 ('o1','hendra',1.6,'Ternyata bertani itu bukan cuma soal keringat, tapi soal strategi waktu!',None),
 ('o2','raka',.5,'Nanam semangka ngitung hari? Hasilnya... manisnya sampai ke dompet!',None),
 ('o3','raka',.6,'Menurut kalian, di daerah kalian ada tanaman apa lagi yang panennya harus dihitung pakai hari? Coba share di kolom komentar!',None),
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
def halus(x):
    x = signal.sosfilt(signal.butter(2, 75, 'high', fs=SR, output='sos'), x)
    x = x - .22 * signal.sosfilt(signal.butter(2, [2800, 4800], 'band', fs=SR, output='sos'), x)
    x = signal.sosfilt(signal.butter(2, 11500, 'low', fs=SR, output='sos'), x)
    g = np.random.default_rng(3); n = int(.22 * SR); ir = g.standard_normal(n) * np.exp(-np.arange(n) / SR * 28); ir[:int(.012 * SR)] = 0; ir /= np.sqrt((ir ** 2).sum())
    return x + .06 * signal.fftconvolve(x, ir)[:len(x)]
tmp = tempfile.mkdtemp(); klip = []; BARIS = {}; t = 0
for k, who, jeda, teks, ucapan in N_:
    mp3, wav = f'{tmp}/{k}.mp3', f'{tmp}/{k}.wav'
    words = asyncio.run(ucap(ucapan or teks, who, mp3))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', mp3, '-ac', '1', '-ar', str(SR), wav], check=True)
    x, _ = sf.read(wav); idx = np.where(np.abs(x) > .01)[0]; lead = max(0, idx[0] - int(.02 * SR))
    x = halus(np.concatenate([x[lead: idx[-1] + int(.08 * SR)], np.zeros(int(.15 * SR))]))
    x = x * min(.13 / np.sqrt(np.mean(x[np.abs(x) > .02] ** 2)), .95 / np.abs(x).max())
    mulai = t + jeda; t = mulai + len(x) / SR - .15
    klip.append((mulai, x))
    BARIS[k] = {'s': round(mulai, 3), 'e': round(t, 3), 'who': who, 'teks': teks, 'w': [[w, round(mulai + max(0, s - lead / SR), 3), round(mulai + max(0, s - lead / SR) + d, 3)] for w, s, d in words]}
DUR = round(t + 3.2, 2); N = int(DUR * SR)
S = lambda k: BARIS[k]['s']; E = lambda k: BARIS[k]['e']
vo = np.zeros(N); fx = np.zeros(N); music = np.zeros(N)
def taruh(buf, x, at, g=1.0):
    i = int(at * SR)
    if 0 <= i < len(buf): j = min(len(buf), i + len(x)); buf[i:j] += x[:j - i] * g
for m, x in klip: taruh(vo, x, m)
def derau(d, lo, hi):
    n = int(d * SR); b, a = signal.butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band'); return signal.lfilter(b, a, rng.standard_normal(n))
def nada(f, d, a=.008, decay=3.0, harm=(1, .35, .12)):
    n = int(d * SR); tt = np.arange(n) / SR
    return sum(h * np.sin(2 * np.pi * f * (i + 1) * tt) for i, h in enumerate(harm)) * np.minimum(1, tt / a) * np.exp(-tt * decay) * np.minimum(1, (d - tt) / .05)
env = lambda d, k: np.exp(-np.arange(int(d * SR)) / SR * k)
sirna = lambda d: np.sin(np.pi * np.arange(int(d * SR)) / (d * SR))
def luncur(f0, f1, d, g, at):
    tt = np.arange(int(d * SR)) / SR; ph = 2 * np.pi * np.cumsum(np.linspace(f0, f1, len(tt))) / SR
    taruh(fx, np.sin(ph) * np.minimum(1, tt / .03) * np.minimum(1, (d - tt) / .06), at, g)
# burung di kebun (kecuali saat hujan), angin tipis
hujan0, hujan1 = S('v5') + 2.2, S('r6') - .8
for at in np.arange(1.0, DUR - 2, 3.7):
    if hujan0 - 1 < at < hujan1: continue
    for j in range(3): luncur(2600 + rng.random() * 900, 3600 + rng.random() * 600, .09, .018, at + j * .13)
taruh(fx, derau(DUR, 200, 1800), 0, .004)
for at in (S('h1') - .3, S('v3') - .6, S('v4') - .9, S('r6') - 1.0, S('o1') - 1.1):  # desing pindah adegan
    taruh(fx, derau(.6, 500, 5000) * sirna(.6) ** 2, at, .12)
for k, t0 in enumerate((S('r2') + .2, S('r2') + .6)): taruh(fx, derau(.09, 120, 700) * env(.09, 30), t0, .9)  # ketuk semangka
for i in range(7): [taruh(fx, nada(f, .5, .001, 9, (1, .4)), S('h2') + 3.4 + i * .17, .05) for f in (1975, 2637)]  # koin
for i in range(11): taruh(fx, nada(1400 + i * 45, .05, .001, 60, (1,)), S('v2') + .4 + i * .42, .1)  # detak kalender
for i in range(6): taruh(fx, derau(.14, 150, 1500) * env(.14, 25), S('v3') + 2.0 + i * .55, .35)  # cangkul
luncur(190, 196, E('r3') - S('r3'), .018, S('r3'))  # dengung drone
for i in range(12): taruh(fx, nada(1568 if i % 2 else 2093, .11, .002, 10, (1, .3)), E('r4') - 1.3 + i * .13, .09)  # alarm
h = derau(hujan1 - hujan0, 600, 7000); f = int(.8 * SR); h[:f] *= np.linspace(0, 1, f); h[-f:] *= np.linspace(1, 0, f); taruh(fx, h, hujan0, .09)
for at in (hujan0 + .3, hujan0 + 3.5): taruh(fx, derau(1.8, 30, 160) * env(1.8, 2.2), at, .8)  # guntur
tt = np.arange(int((E('v6') - S('h5')) * SR)) / SR; taruh(fx, derau(len(tt) / SR, 40, 220) * (.7 + .3 * np.sin(2 * np.pi * 13 * tt[:int(len(tt) / SR * SR)])), S('h5'), .09)  # mesin truk
for at in (S('h5') + 1.4, S('h5') + 1.75): luncur(420, 420, .2, .05, at)
for i in range(30): taruh(fx, derau(.25, 300, 1600) * sirna(.25), S('v6') + 3.5 + rng.random() * 4, .03)  # riuh pasar
# musik: petikan pentatonik pelan
mt = lambda m: 440 * 2 ** ((m - 69) / 12); beat = 60 / 100; pola = [0, 2, 4, 7, 9, 7, 4, 2]; tt = 0; bar = 0
while tt < DUR - 1:
    dasar = [60, 57, 65, 67][bar % 4]
    for k in range(8): taruh(music, nada(mt(dasar + pola[(k + bar) % 8] + 12), beat * .8, .003, 7.0, (1, .25, .15)), tt + k * beat / 2, .055)
    taruh(music, nada(mt(dasar - 12), beat * 3.6, .03, 1.1), tt, .06); tt += beat * 4; bar += 1
duck = signal.filtfilt(*signal.butter(1, 6 / (SR / 2)), np.abs(vo)); music *= 1 - .65 * np.clip(duck / .05, 0, 1)
mix = vo + fx + music; mix *= np.minimum(1, (N - np.arange(N)) / SR / 1.2); mix /= max(1.0, np.abs(mix).max() / .97)
sf.write(OUT / 'vo.wav', vo, SR); sf.write(OUT / 'mix_raw.wav', mix, SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(OUT / 'mix_raw.wav'), '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', str(SR), '-ac', '2', str(OUT / 'mix.wav')], check=True)
(H / 'data.js').write_text('const BARIS=' + json.dumps(BARIS, ensure_ascii=False) + f';\nconst DURASI={DUR};\n')
print('DUR', DUR)
for k, b in BARIS.items(): print(k, b['s'], b['e'], end='; ')
