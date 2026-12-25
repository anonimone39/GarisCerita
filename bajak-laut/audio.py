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
place(sfx, whoosh(.36), 3.6189999999999998, .35)
place(sfx, thud(55, .6, .9), 0.1, 0.8); place(sfx, chime(1046, 1.2), 0.13, .3)
place(sfx, thud(55, .6, .9), 0.45, 0.8); place(sfx, chime(1046, 1.2), 0.48, .3)
place(sfx, clang(300, 1.0), 1.0, 0.45)
place(sfx, clang(300, 1.0), 2.0, 0.45)
place(sfx, clang(300, 1.0), 3.0, 0.45)
place(sfx, whoosh(.36), 10.402, .35)
place(sfx, pop(680), 6.44, 0.38)
place(sfx, pop(680), 8.84, 0.38)
place(sfx, whoosh(.36), 14.303999999999998, .35)
place(sfx, thud(55, .6, .9), 10.72, 0.8); place(sfx, chime(1046, 1.2), 10.75, .3)
place(sfx, thud(55, .6, .9), 11.07, 0.8); place(sfx, chime(1046, 1.2), 11.1, .3)
place(sfx, riser(2.0), 10.92, 0.5)
place(sfx, whoosh(.36), 17.652, .35)
place(sfx, thud(55, .6, .9), 14.62, 0.8); place(sfx, chime(1046, 1.2), 14.649999999999999, .3)
place(sfx, whoosh(.36), 23.323, .35)
place(sfx, thud(55, .6, .9), 17.97, 0.8); place(sfx, chime(1046, 1.2), 18.0, .3)
place(sfx, thud(55, .6, .9), 18.32, 0.8); place(sfx, chime(1046, 1.2), 18.35, .3)
place(sfx, thud(55, .6, .9), 19.47, 0.7); place(sfx, chime(1046, 1.2), 19.5, .3)
place(sfx, thud(55, .6, .9), 20.87, 0.5); place(sfx, chime(1046, 1.2), 20.900000000000002, .3)
place(sfx, whoosh(.36), 27.777, .35)
place(sfx, pop(720), 23.94, 0.38)
place(sfx, thud(55, .6, .9), 26.14, 0.8); place(sfx, chime(1046, 1.2), 26.17, .3)
place(sfx, whoosh(.36), 32.042, .35)
place(sfx, thud(55, .6, .9), 28.1, 0.8); place(sfx, chime(1046, 1.2), 28.130000000000003, .3)
place(sfx, thud(55, .6, .9), 28.45, 0.8); place(sfx, chime(1046, 1.2), 28.48, .3)
place(sfx, whoosh(.36), 40.26, .35)
place(sfx, pop(520), 37.86, 0.38)
place(sfx, thud(55, .6, .9), 36.86, 0.8); place(sfx, chime(1046, 1.2), 36.89, .3)
place(sfx, clang(300, 1.0), 34.26, 0.45)
place(sfx, whoosh(.36), 44.601, .35)
place(sfx, pop(680), 40.68, 0.38)
place(sfx, whoosh(.36), 51.641, .35)
place(sfx, pop(600), 45.22, 0.38)
place(sfx, thud(55, .6, .9), 48.32, 0.8); place(sfx, chime(1046, 1.2), 48.35, .3)
place(sfx, boing(300, .5), 47.22, 0.4)
place(sfx, riser(0.8), 48.22, 0.4)
place(sfx, thud(55, .6, .9), 49.52, 0.8); place(sfx, chime(1046, 1.2), 49.550000000000004, .3)
place(sfx, whoosh(.36), 55.83, .35)
place(sfx, thud(55, .6, .9), 52.26, 0.8); place(sfx, chime(1046, 1.2), 52.29, .3)
place(sfx, thud(55, .6, .9), 54.06, 0.8); place(sfx, chime(1046, 1.2), 54.09, .3)
place(sfx, clang(300, 1.0), 52.26, 0.45)
place(sfx, clang(300, 1.0), 54.06, 0.45)
place(sfx, whoosh(.36), 61.966, .35)
place(sfx, thud(55, .6, .9), 56.15, 0.8); place(sfx, chime(1046, 1.2), 56.18, .3)
place(sfx, thud(55, .6, .9), 56.5, 0.8); place(sfx, chime(1046, 1.2), 56.53, .3)
place(sfx, riser(0.35), 56.45, 0.6)
place(sfx, thud(55, .6, .9), 60.45, 0.9); place(sfx, chime(1046, 1.2), 60.480000000000004, .3)
place(sfx, whoosh(.36), 67.412, .35)
place(sfx, thud(55, .6, .9), 65.59, 0.8); place(sfx, chime(1046, 1.2), 65.62, .3)
place(sfx, riser(0.35), 65.19, 0.6)
place(sfx, whoosh(.36), 72.865, .35)
place(sfx, thud(55, .6, .9), 69.23, 0.8); place(sfx, chime(1046, 1.2), 69.26, .3)
place(sfx, thud(55, .6, .9), 71.03, 0.8); place(sfx, chime(1046, 1.2), 71.06, .3)
place(sfx, riser(0.35), 69.23, 0.7)
place(sfx, boing(300, .5), 70.23, 0.7)
place(sfx, whoosh(.36), 78.775, .35)
place(sfx, thud(55, .6, .9), 73.18, 0.8); place(sfx, chime(1046, 1.2), 73.21000000000001, .3)
place(sfx, boing(300, .5), 73.28, 0.5)
place(sfx, whoosh(.36), 84.802, .35)
place(sfx, pop(520), 82.8, 0.38)
place(sfx, thud(55, .6, .9), 79.09, 0.8); place(sfx, chime(1046, 1.2), 79.12, .3)
place(sfx, thud(55, .6, .9), 79.45, 0.8); place(sfx, chime(1046, 1.2), 79.48, .3)
place(sfx, waves(3.0), 79.3, 0.6)
place(sfx, boing(300, .5), 82.8, 0.5)
place(sfx, whoosh(.36), 90.955, .35)
place(sfx, pop(680), 88.62, 0.38)
place(sfx, thud(55, .6, .9), 89.62, 0.8); place(sfx, chime(1046, 1.2), 89.65, .3)
place(sfx, thud(55, .6, .9), 91.27, 0.8); place(sfx, chime(1046, 1.2), 91.3, .3)
place(sfx, thud(55, .6, .9), 91.62, 0.8); place(sfx, chime(1046, 1.2), 91.65, .3)
place(sfx, sparkle_sfx(), 98.0, 0.4)
place(sfx, chime(1046, 1.0), 98.05, 0.3)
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
sec(0.0, 3.839, DM, 88, 0.6, glock_on=False)
place(music, strings((50, 56, 62), 3.839, .32), 0.0)
beat_thuds(0.2, 3.739, 84, .4)
sec(3.839, 10.622, DMAJ, 92, 0.65, glock_on=True)
place(music, strings((50, 57, 62, 66), 6.7829999999999995, .32), 3.839)
sec(10.622, 27.997, DM, 88, 0.6, glock_on=False)
place(music, strings((50, 56, 62), 17.375, .32), 10.622)
beat_thuds(10.822, 27.897, 84, .4)
sec(27.997, 32.262, DM, 80, 0.55, glock_on=False)
place(music, strings((50, 57, 62), 4.265000000000001, .32), 27.997)
sec(32.262, 40.48, DMAJ, 112, 0.85, glock_on=True)
place(music, strings((50, 57, 62, 66), 8.217999999999996, .32), 32.262)
sec(40.48, 56.05, DM, 88, 0.6, glock_on=False)
place(music, strings((50, 56, 62), 15.57, .32), 40.48)
beat_thuds(40.68, 55.949999999999996, 84, .4)
sec(56.05, 62.186, DMAJ, 112, 0.85, glock_on=True)
place(music, strings((50, 57, 62, 66), 6.136000000000003, .32), 56.05)
sec(62.186, 67.632, DM, 88, 0.6, glock_on=False)
place(music, strings((50, 56, 62), 5.446000000000005, .32), 62.186)
beat_thuds(62.386, 67.53200000000001, 84, .4)
sec(67.632, 85.022, DMAJ, 108, 0.75, glock_on=True)
sec(85.022, 91.175, DMAJ, 92, 0.65, glock_on=True)
place(music, strings((50, 57, 62, 66), 6.152999999999992, .32), 85.022)
sec(91.175, 99.767, DMAJ, 112, 0.85, glock_on=True)
place(music, strings((50, 57, 62, 66), 8.591999999999999, .32), 91.175)
for m in (62, 66, 69, 74): place(music, glock(m + 12, 1.6, .3), 98.167)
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
