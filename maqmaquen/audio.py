import numpy as np, soundfile as sf, json
from scipy import signal
SR = 44100
import json as _j, os as _os
WARP = _j.load(open('audio/warp.json')) if _os.path.exists('audio/warp.json') else None
def toNew(x):
    if not WARP: return x
    A = WARP['anchors']
    if x <= A[0][0]: return x - A[0][0] + A[0][1]
    for i in range(len(A) - 1):
        if x <= A[i + 1][0]: k = (x - A[i][0]) / (A[i + 1][0] - A[i][0]); return A[i][1] + k * (A[i + 1][1] - A[i][1])
    return x - A[-1][0] + A[-1][1]
DUR = (WARP['new_end'] + 0.6 if WARP else 37.4) + 0.6 + 4.0  # + end card
N = int(DUR * SR)
rng = np.random.default_rng(3)
def T(n): return np.arange(n) / SR
def env(n, a=.005, d=.2, curve=4):
    t = T(n); e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) * curve / max(d, 1e-4)); return e
def place(buf, x, at, g=1.0):
    i = int(toNew(at) * SR); j = min(len(buf), i + len(x))
    if i < 0 or i >= len(buf): return
    buf[i:j] += x[:j - i] * g
def bp(x, lo, hi, order=2):
    b, a = signal.butter(order, [lo / (SR / 2), min(hi / (SR / 2), .99)], 'band'); return signal.lfilter(b, a, x)
def lp(x, f, order=2):
    b, a = signal.butter(order, f / (SR / 2), 'low'); return signal.lfilter(b, a, x)
def hp(x, f, order=2):
    b, a = signal.butter(order, f / (SR / 2), 'high'); return signal.lfilter(b, a, x)

# ---------------- SFX ----------------
def whoosh(dur=.35, up=True):
    n = int(dur * SR); x = rng.standard_normal(n); t = T(n)
    lo, hi = bp(x, 250, 1200), bp(x, 1500, 6000); k = np.linspace(0, 1, n) if up else np.linspace(1, 0, n)
    e = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.5
    return (lo * (1 - k) + hi * k) * e * 1.6
def thud(f0=70, dur=.35, g=1):
    n = int(dur * SR); t = T(n); f = f0 * (1 + 1.5 * np.exp(-t * 30))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 12)
    x += lp(rng.standard_normal(n), 900) * np.exp(-t * 40) * .6
    return x * g
def clang(f0=520, dur=1.0):
    n = int(dur * SR); t = T(n); x = np.zeros(n)
    for k, (r, a, d) in enumerate([(1, 1, 5), (2.76, .6, 7), (5.4, .4, 10), (8.9, .25, 14), (1.5, .5, 6)]):
        x += a * np.sin(2 * np.pi * f0 * r * t + k) * np.exp(-t * d)
    x += hp(rng.standard_normal(n), 2000) * np.exp(-t * 60) * .8
    return x * .5 + thud(90, dur, .7)[:n]
def pluck(f, dur=.5, bright=.5):
    n = int(dur * SR); p = int(SR / f); buf = rng.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]; buf[i % p] = bright * buf[i % p] + (1 - bright) * .5 * (buf[i % p] + buf[(i + 1) % p]) * .996 if False else .5 * (buf[i % p] + buf[(i + 1) % p]) * .995
    return out
def chime(f=1760, dur=.8):
    n = int(dur * SR); t = T(n)
    return (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 2.01 * t) + .3 * np.sin(2 * np.pi * f * 3 * t)) * np.exp(-t * 6) * np.minimum(1, t / .003) * .5
def sparkle_sfx():
    out = np.zeros(int(.7 * SR))
    for i, f in enumerate([2093, 2637, 3136, 4186]): place(out, chime(f, .5) * .5, i * .05)
    return out
def tick(): n = int(.04 * SR); t = T(n); return hp(rng.standard_normal(n), 3000) * np.exp(-t * 200) * .8 + np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 150) * .4
def pop(f=600):
    n = int(.12 * SR); t = T(n); fr = f * (1 + 2 * t * 10); return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 40)
def boing(f=220, dur=.5):
    n = int(dur * SR); t = T(n); fr = f * (1 + .35 * np.sin(2 * np.pi * 9 * t) * np.exp(-t * 3)) * (1 + t)
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 5) * .6
def tweet():
    out = np.zeros(int(1.2 * SR))
    for i in range(4):
        n = int(.1 * SR); t = T(n); fr = 3200 + 900 * np.sin(2 * np.pi * 30 * t)
        place(out, np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.sin(np.pi * t / .1) * .25, i * .25)
    return out
def scribble(dur=.18):
    n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 1500, 6000) * (0.5 + .5 * np.sin(2 * np.pi * 30 * t)) * np.sin(np.pi * t / dur) * .5
def riser(dur=2.8):
    n = int(dur * SR); t = T(n); f = 200 * (2 ** (t / dur * 2.5))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * .3 + bp(rng.standard_normal(n), 800, 5000) * .3 * (t / dur)
    return x * (t / dur) ** 2
def waves(dur):
    n = int(dur * SR); t = T(n); x = lp(rng.standard_normal(n), 700, 2)
    return x * (0.5 + .5 * np.sin(2 * np.pi * t / 4.5) ** 2) * .5
def heartbeat():
    out = np.zeros(int(.8 * SR)); place(out, thud(55, .3, .8), 0); place(out, thud(50, .3, .6), .22); return out


def crackle(dur, g=1.0):
    n = int(dur * SR); x = np.zeros(n)
    base = hp(lp(rng.standard_normal(n), 3000), 500) * .12
    pops = (rng.random(n) < 0.0009).astype(float) * rng.uniform(.4, 1, n)
    pops = signal.lfilter([1], [1, -.995], pops) * .5
    return (base + hp(pops, 300) * .8) * g
def horn(f=330, dur=.6):
    n = int(dur * SR); t = T(n); ph = 2 * np.pi * np.cumsum(f * (1 + .02 * np.sin(2 * np.pi * 6 * t))) / SR
    x = np.sign(np.sin(ph)) * .4 + np.sin(ph) * .5
    return lp(x, 1800) * np.minimum(1, t / .02) * np.minimum(1, (dur - t) / .08) * .6
def woo(dur=1.2):
    n = int(dur * SR); t = T(n); f = 380 + 160 * np.sin(2 * np.pi * 1.6 * t)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / dur) * .35
def foot(n=1):
    return thud(95, .07, .35)

sfx = np.zeros(N)
sfx = np.zeros(N)
# ---- auto cues from the scene list ----
place(sfx, whoosh(.36), 8.42, .35)
place(sfx, pop(600), 6.2, 0.38)
place(sfx, thud(55, .6, .9), 0.1, 0.8); place(sfx, chime(1046, 1.2), 0.13, .3)
place(sfx, thud(55, .6, .9), 0.45, 0.8); place(sfx, chime(1046, 1.2), 0.48, .3)
place(sfx, whoosh(.36), 14.037999999999998, .35)
place(sfx, pop(520), 9.64, 0.38)
place(sfx, pop(520), 12.04, 0.38)
place(sfx, thud(55, .6, .9), 8.74, 0.8); place(sfx, chime(1046, 1.2), 8.77, .3)
place(sfx, thud(55, .6, .9), 9.09, 0.8); place(sfx, chime(1046, 1.2), 9.12, .3)
place(sfx, whoosh(.36), 24.076, .35)
place(sfx, pop(680), 14.86, 0.38)
place(sfx, pop(680), 21.4, 0.38)
place(sfx, whoosh(.36), 31.154, .35)
place(sfx, pop(640), 25.5, 0.38)
place(sfx, pop(640), 27.3, 0.38)
place(sfx, pop(640), 29.1, 0.38)
place(sfx, whoosh(.36), 43.358000000000004, .35)
place(sfx, pop(560), 32.57, 0.38)
place(sfx, pop(720), 34.77, 0.38)
place(sfx, pop(720), 38.95, 0.38)
place(sfx, whoosh(.36), 53.522, .35)
place(sfx, pop(640), 44.18, 0.38)
place(sfx, pop(640), 46.58, 0.38)
place(sfx, pop(720), 48.58, 0.38)
place(sfx, whoosh(.36), 62.414, .35)
place(sfx, pop(720), 54.54, 0.38)
place(sfx, pop(720), 57.54, 0.38)
place(sfx, whoosh(.36), 68.145, .35)
place(sfx, pop(600), 63.83, 0.38)
place(sfx, pop(600), 65.63, 0.38)
place(sfx, thud(55, .6, .9), 62.73, 0.8); place(sfx, chime(1046, 1.2), 62.76, .3)
place(sfx, thud(55, .6, .9), 63.08, 0.8); place(sfx, chime(1046, 1.2), 63.11, .3)
place(sfx, whoosh(.36), 74.177, .35)
place(sfx, pop(720), 68.96, 0.38)
place(sfx, pop(560), 70.96, 0.38)
place(sfx, pop(560), 72.77, 0.38)
place(sfx, whoosh(.36), 82.728, .35)
place(sfx, pop(720), 74.9, 0.38)
place(sfx, pop(560), 78.1, 0.38)
place(sfx, pop(640), 80.7, 0.38)
place(sfx, whoosh(.36), 87.407, .35)
place(sfx, pop(560), 84.15, 0.38)
place(sfx, whoosh(.36), 91.275, .35)
place(sfx, pop(680), 88.03, 0.38)
place(sfx, pop(600), 89.63, 0.38)
place(sfx, whoosh(.36), 101.227, .35)
place(sfx, pop(720), 92.3, 0.38)
place(sfx, pop(720), 94.7, 0.38)
place(sfx, pop(560), 97.3, 0.38)
place(sfx, pop(720), 99.5, 0.38)
place(sfx, whoosh(.36), 117.953, .35)
place(sfx, pop(680), 102.45, 0.38)
place(sfx, pop(680), 105.45, 0.38)
place(sfx, pop(680), 108.45, 0.38)
place(sfx, pop(640), 114.95, 0.38)
place(sfx, whoosh(.36), 125.721, .35)
place(sfx, pop(600), 119.67, 0.38)
place(sfx, pop(640), 123.37, 0.38)
place(sfx, whoosh(.36), 131.762, .35)
place(sfx, pop(720), 126.54, 0.38)
place(sfx, pop(640), 129.34, 0.38)
place(sfx, whoosh(.36), 144.755, .35)
place(sfx, pop(640), 132.98, 0.38)
place(sfx, pop(640), 138.98, 0.38)
place(sfx, pop(640), 141.98, 0.38)
place(sfx, whoosh(.36), 147.871, .35)
place(sfx, pop(560), 145.97, 0.38)
place(sfx, thud(55, .6, .9), 145.07, 0.8); place(sfx, chime(1046, 1.2), 145.1, .3)
place(sfx, thud(55, .6, .9), 145.42, 0.8); place(sfx, chime(1046, 1.2), 145.45, .3)
place(sfx, whoosh(.36), 154.477, .35)
place(sfx, pop(520), 148.89, 0.38)
place(sfx, whoosh(.36), 158.139, .35)
place(sfx, pop(720), 155.3, 0.38)
place(sfx, whoosh(.36), 165.313, .35)
place(sfx, pop(560), 159.76, 0.38)
place(sfx, whoosh(.36), 170.139, .35)
place(sfx, pop(640), 165.93, 0.38)
place(sfx, whoosh(.36), 183.588, .35)
place(sfx, pop(640), 176.16, 0.38)
place(sfx, pop(720), 179.36, 0.38)
place(sfx, thud(55, .6, .9), 170.46, 0.8); place(sfx, chime(1046, 1.2), 170.49, .3)
place(sfx, whoosh(.36), 190.312, .35)
place(sfx, pop(560), 187.31, 0.38)
place(sfx, thud(55, .6, .9), 183.91, 0.8); place(sfx, chime(1046, 1.2), 183.94, .3)
place(sfx, thud(55, .6, .9), 184.26, 0.8); place(sfx, chime(1046, 1.2), 184.29, .3)
place(sfx, whoosh(.36), 201.676, .35)
place(sfx, pop(560), 192.13, 0.38)
place(sfx, pop(640), 197.11, 0.38)
place(sfx, whoosh(.36), 206.089, .35)
place(sfx, pop(680), 202.0, 0.38)
place(sfx, thud(55, .6, .9), 202.2, 0.8); place(sfx, chime(1046, 1.2), 202.23, .3)
place(sfx, whoosh(.36), 213.029, .35)
place(sfx, pop(680), 206.81, 0.38)
place(sfx, pop(720), 209.31, 0.38)
place(sfx, whoosh(.36), 220.256, .35)
place(sfx, pop(600), 213.85, 0.38)
place(sfx, pop(680), 217.05, 0.38)
place(sfx, whoosh(.36), 226.491, .35)
place(sfx, pop(720), 220.78, 0.38)
place(sfx, pop(520), 222.68, 0.38)
place(sfx, whoosh(.36), 233.602, .35)
place(sfx, pop(560), 230.51, 0.38)
place(sfx, thud(55, .6, .9), 226.81, 0.8); place(sfx, chime(1046, 1.2), 226.84, .3)
place(sfx, thud(55, .6, .9), 227.16, 0.8); place(sfx, chime(1046, 1.2), 227.19, .3)
place(sfx, whoosh(.36), 242.225, .35)
place(sfx, pop(520), 235.82, 0.38)
place(sfx, thud(55, .6, .9), 239.37, 0.8); place(sfx, chime(1046, 1.2), 239.4, .3)
place(sfx, whoosh(.36), 255.23, .35)
place(sfx, pop(680), 243.44, 0.38)
place(sfx, pop(680), 249.43, 0.38)
place(sfx, pop(600), 252.23, 0.38)
place(sfx, whoosh(.36), 259.57199999999995, .35)
place(sfx, pop(520), 256.25, 0.38)
place(sfx, whoosh(.36), 270.414, .35)
place(sfx, pop(560), 260.59, 0.38)
place(sfx, pop(600), 266.64, 0.38)
place(sfx, pop(640), 269.14, 0.38)
place(sfx, whoosh(.36), 277.07899999999995, .35)
place(sfx, pop(720), 274.13, 0.38)
place(sfx, thud(55, .6, .9), 270.73, 0.8); place(sfx, chime(1046, 1.2), 270.76, .3)
place(sfx, thud(55, .6, .9), 271.08, 0.8); place(sfx, chime(1046, 1.2), 271.10999999999996, .3)
place(sfx, whoosh(.36), 284.296, .35)
place(sfx, pop(600), 277.4, 0.38)
place(sfx, pop(640), 281.1, 0.38)
place(sfx, whoosh(.36), 288.762, .35)
place(sfx, pop(680), 284.82, 0.38)
place(sfx, pop(560), 286.92, 0.38)
place(sfx, whoosh(.36), 293.952, .35)
place(sfx, pop(520), 289.28, 0.38)
place(sfx, thud(55, .6, .9), 291.58, 0.8); place(sfx, chime(1046, 1.2), 291.60999999999996, .3)
place(sfx, whoosh(.36), 298.73299999999995, .35)
place(sfx, pop(520), 294.67, 0.38)
place(sfx, pop(600), 296.67, 0.38)
place(sfx, whoosh(.36), 305.35299999999995, .35)
place(sfx, pop(720), 299.95, 0.38)
place(sfx, pop(520), 302.45, 0.38)
place(sfx, whoosh(.36), 312.25399999999996, .35)
place(sfx, pop(560), 306.17, 0.38)
place(sfx, pop(560), 308.57, 0.38)
place(sfx, whoosh(.36), 322.33099999999996, .35)
place(sfx, pop(680), 316.07, 0.38)
place(sfx, pop(640), 317.71, 0.38)
place(sfx, thud(55, .6, .9), 312.57, 0.8); place(sfx, chime(1046, 1.2), 312.59999999999997, .3)
place(sfx, thud(55, .6, .9), 312.92, 0.8); place(sfx, chime(1046, 1.2), 312.95, .3)
place(sfx, whoosh(.36), 329.679, .35)
place(sfx, pop(600), 323.05, 0.38)
place(sfx, pop(600), 326.05, 0.38)
place(sfx, whoosh(.36), 340.35699999999997, .35)
place(sfx, pop(640), 330.3, 0.38)
place(sfx, pop(640), 335.11, 0.38)
place(sfx, pop(520), 337.81, 0.38)
place(sfx, whoosh(.36), 346.10799999999995, .35)
place(sfx, pop(640), 341.18, 0.38)
place(sfx, pop(640), 343.58, 0.38)
place(sfx, whoosh(.36), 354.18499999999995, .35)
place(sfx, pop(560), 346.93, 0.38)
place(sfx, pop(720), 349.73, 0.38)
place(sfx, thud(55, .6, .9), 351.33, 0.8); place(sfx, chime(1046, 1.2), 351.35999999999996, .3)
place(sfx, whoosh(.36), 361.578, .35)
place(sfx, pop(640), 354.9, 0.38)
place(sfx, pop(680), 358.0, 0.38)
place(sfx, whoosh(.36), 372.621, .35)
place(sfx, pop(520), 364.8, 0.38)
place(sfx, pop(520), 369.0, 0.38)
place(sfx, whoosh(.36), 382.34, .35)
place(sfx, pop(680), 373.64, 0.38)
place(sfx, pop(600), 378.84, 0.38)
place(sfx, whoosh(.36), 386.11899999999997, .35)
place(sfx, pop(600), 383.06, 0.38)
place(sfx, pop(640), 384.36, 0.38)
place(sfx, whoosh(.36), 391.90299999999996, .35)
place(sfx, pop(560), 387.14, 0.38)
place(sfx, pop(720), 389.34, 0.38)
place(sfx, thud(55, .6, .9), 392.62, 0.8); place(sfx, chime(1046, 1.2), 392.65, .3)
place(sfx, thud(55, .6, .9), 394.12, 0.8); place(sfx, chime(1046, 1.2), 394.15, .3)
place(sfx, sparkle_sfx(), 397.1, 0.4)
place(sfx, chime(1046, 1.0), 397.15000000000003, 0.3)
# ---------------- music (procedural sea-shanty jig, D minor, 6/8) ----------------
BPM = 132  # dotted-quarter = beat; eighth = 60/BPM/... use eighth duration
E8 = 60 / BPM / 2 * 1.0  # eighth note seconds (6/8 feel)
def midi(m): return 440 * 2 ** ((m - 69) / 12)
def saw_pad(f, dur, g=.2):
    n = int(dur * SR); t = T(n); vib = 1 + .004 * np.sin(2 * np.pi * 5.5 * t)
    ph = np.cumsum(f * vib) / SR; x = 2 * (ph % 1) - 1 + .6 * (2 * ((ph * 1.005) % 1) - 1)
    x = lp(x, 1400); e = np.minimum(1, t / .06) * np.minimum(1, (dur - t) / .08)
    return x * e * g
mel = [62, 65, 69, 67, 65, 64, 62, 64, 65, 64, 62, 61, 62, 65, 69, 72, 70, 69, 67, 65, 64, 62, 61, 62]  # 24 eighths = 4 bars of 6/8
chords = [(50, 57, 62, 65), (48, 55, 60, 64), (46, 53, 58, 62), (45, 52, 57, 61)]
plk_cache = {}
def plk(m, dur):
    k = (m, round(dur, 2))
    if k not in plk_cache: plk_cache[k] = pluck(midi(m), dur)
    return plk_cache[k]
music = np.zeros(N)
def jig(t0, t1, g=1.0, mel_on=True, bass_on=True, pad_on=True, drum=True, mel_g=.55):
    t = t0; i = 0
    while t < t1:
        bar = (i // 6) % 4; ch = chords[bar]
        if bass_on and i % 6 == 0: place(music, plk(ch[0] - 12, E8 * 6) * .7, t, g)
        if pad_on and i % 6 == 0:
            for m in ch[1:]: place(music, saw_pad(midi(m), min(E8 * 6, t1 - t)), t, g * .25)
        if mel_on and i % 3 == 0: place(music, plk(mel[i % 24], E8 * 3) * .8, t, g * mel_g)
        # light percussion: frame drum on 1 and 4
        if drum and i % 6 == 0: place(music, thud(100, .12, .15), t, g)
        t += E8; i += 1
def drone(t0, t1, g=1.0):
    n = int((t1 - t0) * SR); t = T(n)
    x = (np.sin(2 * np.pi * 73.4 * t) + .5 * np.sin(2 * np.pi * 110 * t + 1) + .3 * np.sin(2 * np.pi * 146.8 * t * 1.003)) * (0.7 + .3 * np.sin(2 * np.pi * .3 * t))
    x *= np.minimum(1, t / .4) * np.minimum(1, (t1 - t0 - t) / .4)
    place(music, x * .25, t0, g)
# ---- whimsical comedic underscore (replaces jig) ----
music = np.zeros(N)
BEAT = 60 / 104
def pizz(m, dur=.45, g=1.0):
    k = ('pz', m, round(dur, 2))
    if k not in plk_cache:
        x = pluck(midi(m), dur); n = len(x); t = T(n)
        x = bp(x, 180, 3500) * np.exp(-t * 7) + bp(rng.standard_normal(n), 1500, 5000) * np.exp(-t * 300) * .15
        plk_cache[k] = x / (np.max(np.abs(x)) + 1e-9)
    return plk_cache[k] * g
def glock(m, dur=1.2, g=1.0):
    n = int(dur * SR); t = T(n); f = midi(m)
    x = (np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 6) + .15 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 12))
    return x * np.exp(-t * 3.5) * np.minimum(1, t / .002) * .5 * g
def reed(m, dur=.22, g=1.0):
    n = int(dur * SR); t = T(n); f = midi(m); ph = (f * t) % 1
    x = lp(np.sign(np.sin(2 * np.pi * ph)) * .6 + (2 * ph - 1) * .4, 900)
    return x * np.minimum(1, t / .015) * np.exp(-t * 6) * np.minimum(1, (dur - t) / .03) * .5 * g
def strings(ms, dur, g=1.0):
    n = int(dur * SR); t = T(n); x = np.zeros(n)
    for m in ms:
        for d in (-.004, 0, .005):
            ph = np.cumsum(midi(m) * (1 + d) * (1 + .003 * np.sin(2 * np.pi * 5 * t))) / SR; x += 2 * (ph % 1) - 1
    x = lp(x / (len(ms) * 3), 1100); e = np.minimum(1, t / .5) * np.minimum(1, (dur - t) / .5)
    return x * e * g
# progressions (root, chord tones) in midi
DM = [(38, (62, 65, 69)), (43, (62, 67, 71)), (38, (62, 65, 69)), (45, (61, 64, 67))]   # Dm G Dm A7
DMAJ = [(38, (62, 66, 69)), (43, (62, 67, 71)), (45, (61, 64, 69)), (38, (62, 66, 69))]  # D G A D
motif = [(0, 74), (.5, 77), (1, 81), (2, 79), (2.5, 77), (3, 76)]  # glock line over 1 bar
def playful(t0, t1, prog, g=1.0, glock_on=True, stabs=True):
    t = t0; bar = 0
    while t < t1 - .05:
        root, ch = prog[bar % 4]
        place(music, pizz(root, .5, .9), t, g); place(music, pizz(root + 7, .5, .7), t + 2 * BEAT, g)
        if stabs:
            for bt in (1, 3): 
                for m in ch: place(music, pizz(m - 12, .3, .28), t + bt * BEAT, g)
        if glock_on and bar % 2 == 0:
            for (bt, m) in motif:
                mm = m if prog is DM else m + (1 if m % 12 in (5,) else 0)
                if t + bt * BEAT < t1: place(music, glock(mm, 1.0, .35), t + bt * BEAT, g)
        t += 4 * BEAT; bar += 1
def sneak(t0, t1, g=1.0):
    steps = [38, 38, 41, 40, 39, 38, 36, 37]
    t = t0; i = 0
    while t < t1 - .05:
        place(music, reed(steps[i % 8] + 12, .2, .8), t, g); place(music, pizz(steps[i % 8], .35, .6), t, g)
        t += BEAT * (1 if i % 2 == 0 else 1); i += 1

music = np.zeros(N)
def sec(t0, t1, prog, bpm, g=1.0, glock_on=False, stabs=True):
    global BEAT
    BEAT = 60 / bpm; playful(t0, t1, prog, g, glock_on=glock_on, stabs=stabs)
def beat_thuds(t0, t1, bpm, g=.5):
    b = 60 / bpm; t = t0
    while t < t1: place(music, thud(75, .2, .7), t, g); t += b
sec(0.0, 8.64, DMAJ, 108, 0.75, glock_on=True)
sec(8.64, 24.296, DMAJ, 92, 0.65, glock_on=True)
place(music, strings((50, 57, 62, 66), 15.655999999999999, .32), 8.64)
sec(24.296, 31.374, DM, 80, 0.55, glock_on=False)
place(music, strings((50, 57, 62), 7.077999999999999, .32), 24.296)
sec(31.374, 43.578, DM, 88, 0.6, glock_on=False)
place(music, strings((50, 56, 62), 12.204000000000004, .32), 31.374)
beat_thuds(31.573999999999998, 43.478, 84, .4)
sec(43.578, 53.742, DM, 80, 0.55, glock_on=False)
place(music, strings((50, 57, 62), 10.163999999999994, .32), 43.578)
sec(53.742, 68.365, DMAJ, 92, 0.65, glock_on=True)
place(music, strings((50, 57, 62, 66), 14.622999999999998, .32), 53.742)
sec(68.365, 74.397, DMAJ, 108, 0.75, glock_on=True)
sec(74.397, 82.948, DMAJ, 92, 0.65, glock_on=True)
place(music, strings((50, 57, 62, 66), 8.550999999999988, .32), 74.397)
sec(82.948, 87.627, DM, 88, 0.6, glock_on=False)
place(music, strings((50, 56, 62), 4.679000000000002, .32), 82.948)
beat_thuds(83.148, 87.527, 84, .4)
sec(87.627, 101.447, DMAJ, 108, 0.75, glock_on=True)
sec(101.447, 118.173, DM, 80, 0.55, glock_on=False)
place(music, strings((50, 57, 62), 16.726, .32), 101.447)
sec(118.173, 125.941, DMAJ, 92, 0.65, glock_on=True)
place(music, strings((50, 57, 62, 66), 7.768000000000001, .32), 118.173)
sec(125.941, 131.982, DMAJ, 112, 0.85, glock_on=True)
place(music, strings((50, 57, 62, 66), 6.040999999999997, .32), 125.941)
sec(131.982, 144.975, DMAJ, 92, 0.65, glock_on=True)
place(music, strings((50, 57, 62, 66), 12.992999999999995, .32), 131.982)
sec(144.975, 148.091, DMAJ, 108, 0.75, glock_on=True)
sec(148.091, 158.359, DM, 88, 0.6, glock_on=False)
place(music, strings((50, 56, 62), 10.268, .32), 148.091)
beat_thuds(148.291, 158.25900000000001, 84, .4)
sec(158.359, 165.533, DMAJ, 92, 0.65, glock_on=True)
place(music, strings((50, 57, 62, 66), 7.173999999999978, .32), 158.359)
sec(165.533, 170.359, DM, 88, 0.6, glock_on=False)
place(music, strings((50, 56, 62), 4.826000000000022, .32), 165.533)
beat_thuds(165.73299999999998, 170.25900000000001, 84, .4)
sec(170.359, 213.249, DMAJ, 108, 0.75, glock_on=True)
sec(213.249, 226.711, DMAJ, 112, 0.85, glock_on=True)
place(music, strings((50, 57, 62, 66), 13.462000000000018, .32), 213.249)
sec(226.711, 242.445, DM, 88, 0.6, glock_on=False)
place(music, strings((50, 56, 62), 15.73399999999998, .32), 226.711)
beat_thuds(226.911, 242.345, 84, .4)
sec(242.445, 255.45, DMAJ, 92, 0.65, glock_on=True)
place(music, strings((50, 57, 62, 66), 13.004999999999995, .32), 242.445)
sec(255.45, 270.634, DMAJ, 108, 0.75, glock_on=True)
sec(270.634, 284.516, DM, 88, 0.6, glock_on=False)
place(music, strings((50, 56, 62), 13.882000000000005, .32), 270.634)
beat_thuds(270.834, 284.416, 84, .4)
sec(284.516, 288.982, DMAJ, 108, 0.75, glock_on=True)
sec(288.982, 294.172, DM, 88, 0.6, glock_on=False)
place(music, strings((50, 56, 62), 5.189999999999998, .32), 288.982)
beat_thuds(289.182, 294.072, 84, .4)
sec(294.172, 305.573, DM, 80, 0.55, glock_on=False)
place(music, strings((50, 57, 62), 11.400999999999954, .32), 294.172)
sec(305.573, 322.551, DM, 88, 0.6, glock_on=False)
place(music, strings((50, 56, 62), 16.97800000000001, .32), 305.573)
beat_thuds(305.77299999999997, 322.45099999999996, 84, .4)
sec(322.551, 340.577, DMAJ, 92, 0.65, glock_on=True)
place(music, strings((50, 57, 62, 66), 18.02600000000001, .32), 322.551)
sec(340.577, 354.405, DMAJ, 112, 0.85, glock_on=True)
place(music, strings((50, 57, 62, 66), 13.827999999999975, .32), 340.577)
sec(354.405, 361.798, DMAJ, 92, 0.65, glock_on=True)
place(music, strings((50, 57, 62, 66), 7.393000000000029, .32), 354.405)
sec(361.798, 382.56, DMAJ, 112, 0.85, glock_on=True)
place(music, strings((50, 57, 62, 66), 20.762, .32), 361.798)
sec(382.56, 386.339, DMAJ, 92, 0.65, glock_on=True)
place(music, strings((50, 57, 62, 66), 3.7789999999999964, .32), 382.56)
sec(386.339, 392.123, DMAJ, 112, 0.85, glock_on=True)
place(music, strings((50, 57, 62, 66), 5.783999999999992, .32), 386.339)
sec(392.123, 401.123, DMAJ, 92, 0.65, glock_on=True)
place(music, strings((50, 57, 62, 66), 9.0, .32), 392.123)
for m in (62, 66, 69, 74): place(music, glock(m + 12, 1.6, .3), 397.123)
music = lp(music, 6000)

# ---------------- VO + mix ----------------
vo, vsr = sf.read('audio/vo.wav')
if vo.ndim > 1: vo = vo.mean(1)
vo = signal.resample_poly(vo, SR, vsr)
vo = hp(vo, 90)
# gentle compression
envv = np.abs(signal.hilbert(vo)); envv = lp(envv, 20)
gain = np.where(envv > .15, (.15 / np.maximum(envv, 1e-6)) ** .4, 1.0); vo = vo * gain
vo = vo / np.max(np.abs(vo)) * .9
VO = np.zeros(N); VO[:min(N, len(vo))] = vo[:N]
# duck music under VO
venv = lp(np.abs(VO), 6); vtrack = np.clip(venv / .05, 0, 1)
duck = 1 - .55 * vtrack
mixL = VO * 1.0 + music * .22 * duck + sfx * .7
mixR = mixL.copy()
out = np.stack([mixL, mixR], 1)
fade = np.ones(N); fl = int(.5 * SR); fade[-fl:] = np.linspace(1, 0, fl); out *= fade[:, None]
pk = np.max(np.abs(out)); out = out / pk * .89
sf.write('audio/mix.wav', out, SR)
print('done', out.shape, 'rms dB', 20 * np.log10(np.sqrt(np.mean(out ** 2))))
