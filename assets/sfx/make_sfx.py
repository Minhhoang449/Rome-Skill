#!/usr/bin/env python3
"""Generate the documentary SFX library procedurally (no third-party audio).
Usage: python3 assets/sfx/make_sfx.py list | new <name> --from <similar> | build [name ...] [--all] | preview <name> [--play]
Writes 48 kHz / 24-bit stereo WAVs next to this script, each loudness-normalized.
Every sound is synthesized from oscillators, filtered noise and physical-style models,
so the library is original work and free to use in monetized videos.
"""
import os, subprocess, json
import numpy as np
from scipy import signal

SR = 48000
HERE = os.path.dirname(os.path.abspath(__file__))
FF = os.environ.get("FFMPEG") or "ffmpeg"

def rng_for(seed): return np.random.default_rng(seed)
def t_axis(dur): return np.arange(int(dur * SR)) / SR

def noise(dur, r): return r.standard_normal(int(dur * SR))

def filt(x, kind, f, order=2):
    f = np.clip(np.asarray(f, dtype=float), 10, SR * 0.45)
    if f.ndim == 0:
        sos = signal.butter(order, float(f), btype=kind, fs=SR, output="sos")
        return signal.sosfilt(sos, x)
    # time-varying cutoff, block-wise with state carried over
    y = np.zeros_like(x); zi = None; blk = 256
    for i in range(0, len(x), blk):
        fc = float(f[min(len(f) - 1, i + blk // 2)])
        sos = signal.butter(order, fc, btype=kind, fs=SR, output="sos")
        if zi is None: zi = signal.sosfilt_zi(sos) * 0
        y[i:i + blk], zi = signal.sosfilt(sos, x[i:i + blk], zi=zi)
    return y

def band(x, lo, hi, order=2):
    return filt(filt(x, "highpass", lo, order), "lowpass", hi, order)

def env_ar(n, attack, release, hold=0.0):
    t = np.arange(n) / SR
    a = np.clip(t / max(attack, 1e-4), 0, 1)
    d = np.exp(-np.maximum(0, t - attack - hold) / max(release, 1e-4))
    return a * d

def fade(x, fin=0.02, fout=0.08):
    x = x.copy(); n = len(x)
    a = min(n, int(fin * SR)); b = min(n, int(fout * SR))
    if a: x[:a] *= np.linspace(0, 1, a).reshape(-1, *([1] * (x.ndim - 1)))
    if b: x[-b:] *= np.linspace(1, 0, b).reshape(-1, *([1] * (x.ndim - 1)))
    return x

def slow_noise(dur, r, rate=1.0, lo=0.0, hi=1.0):
    """smooth random control curve in [lo, hi]"""
    n = int(dur * SR)
    k = max(2, int(dur * rate) + 2)
    pts = r.random(k)
    c = np.interp(np.linspace(0, k - 1, n), np.arange(k), pts)
    c = filt(c, "lowpass", max(0.2, rate * 1.5))
    c = (c - c.min()) / (np.ptp(c) + 1e-9)
    return lo + (hi - lo) * c

def reson(x, f, q):
    b, a = signal.iirpeak(f, q, fs=SR)
    return signal.lfilter(b, a, x)

def place(dst, src, at, gain=1.0):
    i = int(at * SR)
    if i >= len(dst): return
    if i < 0: src = src[-i:]; i = 0
    n = min(len(src), len(dst) - i)
    dst[i:i + n] += src[:n] * gain

def stereo(L, R=None, width=0.0, r=None):
    if R is None:
        R = L.copy()
        if width and r is not None:
            d = int(0.012 * SR)
            R = np.concatenate([np.zeros(d), L[:-d]]) * 0.85 + r.standard_normal(len(L)) * 0.0 + L * 0.15
    n = min(len(L), len(R))
    return np.stack([L[:n], R[:n]], axis=1)

def pan(x, p):
    """p in -1..1 (can be an array)"""
    p = np.asarray(p)
    a = (p + 1) * np.pi / 4
    return np.stack([x * np.cos(a), x * np.sin(a)], axis=1)

def doppler(x, ratios):
    """resample with time-varying speed ratio (>1 = higher pitch)"""
    pos = np.cumsum(ratios)
    pos = pos / pos[-1] * (len(x) - 1)
    return np.interp(pos, np.arange(len(x)), x)

# ---------------------------------------------------------------- engines
def prop_engine(dur, r, base=82.0, blades=3, rpm_jit=0.012, bright=1.0):
    t = t_axis(dur); n = len(t)
    drift = 1 + rpm_jit * np.sin(2 * np.pi * 0.23 * t + r.random() * 6) + 0.006 * np.sin(2 * np.pi * 0.71 * t)
    f0 = base * drift
    ph = 2 * np.pi * np.cumsum(f0) / SR
    x = np.zeros(n)
    for k, amp in enumerate([1.0, 0.62, 0.45, 0.3, 0.22, 0.15, 0.1, 0.07], start=1):
        x += amp * np.sin(k * ph + r.random() * 6)
    # cylinder firing / blade-pass amplitude modulation
    bpf = f0 * blades / 2
    mod = 0.55 + 0.45 * np.sin(2 * np.pi * np.cumsum(bpf) / SR) ** 2
    x *= mod
    # exhaust rasp and propeller wash
    rasp = band(noise(dur, r), 300, 3500 * bright) * 0.35
    wash = band(noise(dur, r), 80, 900) * 0.5 * (0.7 + 0.3 * mod)
    x = filt(x, "lowpass", 1800) + rasp + wash
    return x

def bomber_flyover(dur=6.0):
    """Four-engine bomber formation: low harmonic drone, blade-pass throb, Doppler drop and stereo pass."""
    r = rng_for(11)
    t = t_axis(dur); n = len(t)
    engines = []
    for i, base in enumerate([74.0, 77.3, 71.8, 79.6]):
        engines.append(prop_engine(dur, r, base, 3, rpm_jit=0.018, bright=0.9))
    src = sum(e * g for e, g in zip(engines, [1.0, 0.92, 0.85, 0.8]))
    # slow beating between engines (detuned drones)
    beat = 0.82 + 0.18 * np.sin(2 * np.pi * 0.7 * t) * np.sin(2 * np.pi * 1.9 * t + 1.0)
    src *= beat
    p = t / dur
    # closest pass around 52% of the clip
    dist = np.sqrt(((p - 0.52) * 3.4) ** 2 + 0.16 ** 2)
    amp = 1 / dist
    amp /= amp.max()
    # Doppler: clearly higher on approach, drops through the pass
    ratio = 1 + 0.11 * np.tanh(-(p - 0.52) * 7.5)
    src = doppler(src, ratio)
    m = len(src)
    amp = amp[:m]; p2 = p[:m]; tt = t[:m]
    # air absorption: dull far away, brighter when close
    src = filt(src, "lowpass", 380 + 5200 * amp ** 1.15)
    src *= amp ** 1.15
    # low body of the engines
    low = filt(src, "lowpass", 160) * 0.9
    src = src + low
    panpos = np.clip((p2 - 0.52) * 3.2, -0.9, 0.9)
    out = pan(src, panpos)
    rumble = filt(noise(dur, r), "lowpass", 70)[:m] * 0.35 * amp
    out[:, 0] += rumble; out[:, 1] += rumble
    return fade(out, 0.35, 0.6)

def plane_pass(dur=4.0):
    r = rng_for(12)
    t = t_axis(dur); p = t / dur
    src = prop_engine(dur, r, 118, 2, bright=1.3)
    dist = np.sqrt(((p - 0.5) * 4.0) ** 2 + 0.18 ** 2)
    amp = 1 / dist; amp /= amp.max()
    ratio = 1 + 0.11 * np.tanh(-(p - 0.5) * 7)
    src = doppler(src, ratio)
    amp = amp[:len(src)]; p = p[:len(src)]
    src = filt(src, "lowpass", 700 + 5000 * amp ** 1.2) * amp ** 1.3
    out = pan(src, np.clip((p - 0.5) * 3.4, -0.9, 0.9))
    return fade(out, 0.2, 0.4)

def boat_engine(dur=5.0):
    r = rng_for(13)
    t = t_axis(dur)
    f0 = 34 * (1 + 0.02 * np.sin(2 * np.pi * 0.4 * t))
    ph = 2 * np.pi * np.cumsum(f0) / SR
    x = np.zeros_like(t)
    for k, a in enumerate([1, .7, .5, .35, .25, .18, .12], start=1):
        x += a * np.sin(k * ph)
    chug = 0.6 + 0.4 * np.maximum(0, np.sin(ph)) ** 3
    x *= chug
    x = filt(x, "lowpass", 700)
    exh = band(noise(dur, r), 200, 1800) * 0.25 * chug
    water = band(noise(dur, r), 400, 3000) * 0.12 * slow_noise(dur, r, 1.2, 0.4, 1)
    hull = filt(noise(dur, r), "lowpass", 120) * 0.4
    m = x + exh + water + hull
    return fade(stereo(m, m * 0.9 + np.roll(m, 300) * 0.1), 0.3, 0.4)

# ---------------------------------------------------------------- bombs & blasts
def bomb_whistle(dur=2.4):
    """Falling bomb: whistle starts high, pitch drops as it accelerates, air rush grows, cuts at impact."""
    r = rng_for(21)
    t = t_axis(dur); p = t / dur
    f = 3400 * np.exp(-1.55 * p ** 1.15) + 420
    # slight wobble from the fins
    f *= 1 + 0.018 * np.sin(2 * np.pi * 9.0 * t) + 0.008 * np.sin(2 * np.pi * 23 * t)
    ph = 2 * np.pi * np.cumsum(f) / SR
    tone = np.sin(ph) + 0.42 * np.sin(2 * ph + 0.4) + 0.18 * np.sin(3 * ph) + 0.07 * np.sin(4 * ph)
    rush = band(noise(dur, r), 900, 6500)
    rush *= 0.25 + 0.9 * p ** 1.6
    amp = (0.18 + 0.82 * p ** 1.25) * np.clip(t / 0.12, 0, 1)
    x = (tone * 0.9 + rush * 0.55) * amp
    # abrupt cut at the end (impact)
    cut = int(0.025 * SR)
    x[-cut:] *= np.linspace(1, 0, cut)
    pp = np.linspace(-0.25, 0.2, len(x))
    return pan(x, pp)

def blast(dur, r, near=True):
    t = t_axis(dur); n = len(t)
    # initial crack
    crack = band(noise(dur, r), 1200 if near else 250, 11000 if near else 3000) * env_ar(n, 0.0015, 0.045 if near else 0.12)
    # body: broadband blast rolling off
    body = filt(noise(dur, r), "lowpass", 520 if near else 240) * env_ar(n, 0.003, 0.5 if near else 0.9)
    # sub: pitch drops from ~90 Hz to ~28 Hz
    f = (30 if near else 26) + 70 * np.exp(-t * 7.5)
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * env_ar(n, 0.004, 0.55 if near else 0.9)
    sub2 = np.sin(2 * np.pi * np.cumsum(f * 0.5) / SR) * env_ar(n, 0.01, 0.8) * 0.6
    x = crack * (1.4 if near else 0.45) + body * 1.5 + sub * 2.2 + sub2 * (1.2 if near else 0.8)
    # rolling rumble tail
    rumble = filt(noise(dur, r), "lowpass", 140) * np.exp(-t / (1.1 if near else 1.6)) * 0.9
    x += rumble
    tail = band(noise(dur, r), 80, 1800 if near else 600) * np.exp(-t / (0.8 if near else 1.3)) * 0.3
    x += tail
    if near:
        # debris: falling dirt and fragments pattering after the blast
        for k in range(46):
            at = 0.18 + (r.random() ** 0.8) * (dur - 0.5)
            d = int((0.02 + r.random() * 0.06) * SR)
            tt = np.arange(d) / SR
            if r.random() < 0.5:
                deb = band(r.standard_normal(d), 1800, 9000) * np.exp(-tt / 0.006)
            else:
                ff = 180 + r.random() * 400
                deb = np.sin(2 * np.pi * ff * tt) * np.exp(-tt / 0.02) + band(r.standard_normal(d), 300, 2000) * np.exp(-tt / 0.012) * 0.5
            place(x, deb, at, (0.25 + 0.35 * r.random()) * np.exp(-at / 1.6))
        # secondary crackle
        crackle = band(noise(dur, r), 2000, 8000) * (r.random(n) > 0.997)
        crackle = filt(crackle, "lowpass", 7000) * np.exp(-t / 1.2) * 0.8
        x += crackle
    else:
        x = filt(x, "lowpass", 900)
        d = int(0.38 * SR); x[d:] += x[:-d] * 0.25
    x = np.tanh(x * 1.1)
    return x

def explosion_near(dur=3.2):
    r = rng_for(31)
    x = blast(dur, r, True)
    L = x; R = np.concatenate([np.zeros(int(0.009 * SR)), x[:-int(0.009 * SR)]])
    return fade(stereo(L, R), 0.001, 0.4)

def explosion_far(dur=3.6):
    r = rng_for(32)
    x = blast(dur, r, False)
    return fade(stereo(x, np.concatenate([np.zeros(400), x[:-400]])), 0.002, 0.5)

def artillery_distant(dur=6.0):
    r = rng_for(33)
    n = int(dur * SR); x = np.zeros(n)
    for at, g in [(0.2, 1.0), (1.3, 0.7), (2.1, 0.85), (3.6, 0.6), (4.4, 0.9)]:
        b = blast(2.2, r, False)
        place(x, b, at, g)
    rumble = filt(noise(dur, r), "lowpass", 70) * 0.3
    x += rumble
    return fade(stereo(x, np.concatenate([np.zeros(700), x[:-700]]) * 0.9 + x * 0.1), 0.1, 0.6)

# ---------------------------------------------------------------- gunfire
def gunshot(r, kind="rifle", dist=0.0):
    dur = 0.55 if kind == "rifle" else 0.28
    n = int(dur * SR); t = np.arange(n) / SR
    crack = band(noise(dur, r), 1200, 10000) * np.exp(-t / 0.012)
    body = filt(noise(dur, r), "lowpass", 900) * np.exp(-t / 0.05)
    thump = np.sin(2 * np.pi * (120 - 60 * t) * t) * np.exp(-t / 0.04)
    x = crack * 1.3 + body * 0.9 + thump * 0.6
    if dist > 0:
        x = filt(x, "lowpass", 2500 - 1800 * dist) * (1 - 0.5 * dist)
        d = int((0.12 + 0.2 * dist) * SR)
        echo = np.zeros(n + d); echo[:n] += x; echo[d:] += filt(x, "lowpass", 1200) * 0.35 * dist
        x = echo
    return np.tanh(x * 1.5)

def rifle_volley(dur=3.0):
    r = rng_for(41)
    L = np.zeros(int(dur * SR)); R = np.zeros_like(L)
    for burst_at in [0.1, 1.35]:
        for k in range(9):
            at = burst_at + r.random() * 0.22
            s = gunshot(r, "rifle", r.random() * 0.5)
            p = r.uniform(-0.8, 0.8); g = 0.6 + 0.4 * r.random()
            place(L, s, at, g * np.cos((p + 1) * np.pi / 4)); place(R, s, at, g * np.sin((p + 1) * np.pi / 4))
    return fade(stereo(L, R), 0.002, 0.3)

def machine_gun_burst(dur=2.6):
    r = rng_for(42)
    L = np.zeros(int(dur * SR)); R = np.zeros_like(L)
    for start, count in [(0.08, 9), (1.25, 12)]:
        tt = start
        for k in range(count):
            s = gunshot(r, "mg", 0.15)
            g = 0.8 + 0.2 * r.random()
            place(L, s, tt, g * 0.8); place(R, s, tt + 0.004, g * 0.7)
            tt += 0.085 + r.normal(0, 0.004)
    return fade(stereo(L, R), 0.002, 0.3)

def firefight_ambience(dur=6.0):
    r = rng_for(43)
    n = int(dur * SR); L = np.zeros(n); R = np.zeros(n)
    tt = 0.1
    while tt < dur - 0.4:
        s = gunshot(r, "rifle", 0.3 + 0.6 * r.random())
        p = r.uniform(-0.9, 0.9); g = 0.35 + 0.5 * r.random()
        place(L, s, tt, g * np.cos((p + 1) * np.pi / 4)); place(R, s, tt, g * np.sin((p + 1) * np.pi / 4))
        tt += r.exponential(0.28) + 0.05
    for start in [1.0, 3.4]:
        tt = start
        for k in range(int(r.integers(6, 12))):
            s = gunshot(r, "mg", 0.6)
            place(L, s, tt, 0.45); place(R, s, tt, 0.55)
            tt += 0.09
    for at in [2.2, 4.8]:
        b = blast(1.8, r, False)
        place(L, b, at, 0.5); place(R, b, at + 0.01, 0.45)
    bed = filt(noise(dur, r), "lowpass", 300) * 0.08
    L += bed; R += bed
    return fade(stereo(L, R), 0.1, 0.4)

# ---------------------------------------------------------------- labour
def stone_drag(dur=5.0):
    """Limestone block on a wooden sledge: gritty scrape in jerks, low grind, wooden runner squeaks."""
    r = rng_for(51)
    t = t_axis(dur); n = len(t)
    pull = np.zeros(n)
    starts = np.arange(0.25, dur - 0.3, 1.1)
    for at in starts:
        m = int(0.75 * SR); tt = np.arange(m) / SR
        e = np.sin(np.pi * np.clip(tt / 0.75, 0, 1)) ** 1.3
        # judder inside each pull
        e *= 0.75 + 0.25 * np.sin(2 * np.pi * 11 * tt + r.random() * 6) ** 2
        place(pull, e, at)
    grit = band(noise(dur, r), 400, 6000)
    grain = slow_noise(dur, r, 26, 0.25, 1.0)
    scrape = grit * grain * pull
    # individual grit crackles
    crackle = np.zeros(n)
    for k in range(int(dur * 40)):
        at = r.random() * dur
        idx = int(at * SR)
        if pull[min(idx, n - 1)] < 0.25: continue
        d = int(0.012 * SR)
        deb = band(r.standard_normal(d), 1500, 7000) * np.exp(-np.arange(d) / (0.0025 * SR))
        place(crackle, deb, at, 0.5 + r.random())
    low = filt(noise(dur, r), "lowpass", 160) * pull * 1.1
    grind = reson(noise(dur, r), 120, 7) * pull * 0.7
    # wooden runner groan
    groan = np.zeros(n)
    for at in starts:
        m = int(0.6 * SR); tt = np.arange(m) / SR
        ff = 210 + 60 * np.sin(np.pi * tt / 0.6)
        tone = reson(r.standard_normal(m), 0, 1) if False else np.sin(2 * np.pi * np.cumsum(ff) / SR)
        tone = tone + 0.4 * np.sin(2 * np.pi * np.cumsum(ff * 2.01) / SR)
        groan_e = np.sin(np.pi * tt / 0.6) ** 1.5
        place(groan, tone * groan_e, at + 0.05, 0.18)
    x = scrape * 1.3 + crackle * 0.8 + low + grind + groan
    x = np.tanh(x * 1.2)
    return fade(stereo(x, np.concatenate([np.zeros(260), x[:-260]]) * 0.8 + x * 0.2), 0.1, 0.3)

def rope_creak(dur=4.0):
    """Fibre rope under load: stick-slip creaks that tighten on each pull, plus fibre strain."""
    r = rng_for(52)
    n = int(dur * SR); x = np.zeros(n)
    for at in np.arange(0.3, dur - 0.4, 1.1):
        d = 0.55 + r.random() * 0.15
        m = int(d * SR); tt = np.arange(m) / SR
        rate = 14 + 55 * np.sin(np.pi * tt / d) ** 1.2
        rate = rate * (1 + 0.08 * np.sin(2 * np.pi * 6 * tt))
        ph = np.cumsum(rate) / SR
        pulse = np.exp(-((np.mod(ph, 1)) / 0.12) ** 2)
        pulse = pulse - pulse.mean()
        tone = reson(pulse, 520 + r.random() * 180, 11) + 0.7 * reson(pulse, 1350 + r.random() * 300, 14) + 0.35 * reson(pulse, 2400, 10)
        e = np.sin(np.pi * tt / d) ** 0.7
        place(x, tone * e, at + r.normal(0, 0.03), 0.9)
        # strain hiss
        strain = band(r.standard_normal(m), 1500, 5000) * e * 0.08
        place(x, strain, at)
    return fade(stereo(x, np.roll(x, 180)), 0.05, 0.2)

def voiced(dur, r, f0, f0_end, formants, breath=0.3, effort=1.0):
    n = int(dur * SR); t = np.arange(n) / SR
    f = np.linspace(f0, f0_end, n) * (1 + 0.015 * np.sin(2 * np.pi * 5.5 * t))
    ph = 2 * np.pi * np.cumsum(f) / SR
    src = np.zeros(n)
    for k in range(1, 40):
        if k * f0 > 5000: break
        src += np.sin(k * ph) / k ** 0.9
    src += noise(dur, r) * breath
    x = np.zeros(n)
    for ff, q, g in formants:
        x += reson(src, ff, q) * g
    return x

def grunt(r, dur=0.45, pitch=110):
    """Voiced effort: glottal pulse train through vowel formants, with a breathy onset."""
    n = int(dur * SR); t = np.arange(n) / SR
    f0 = pitch * (1.08 - 0.22 * t / dur)
    f0 *= 1 + 0.02 * np.sin(2 * np.pi * 5.0 * t)
    ph = np.cumsum(f0) / SR
    # glottal-like pulse: asymmetric
    frac = np.mod(ph, 1)
    src = np.where(frac < 0.6, np.sin(np.pi * frac / 0.6), -0.4 * np.sin(np.pi * (frac - 0.6) / 0.4))
    src = src - src.mean()
    breath = noise(dur, r) * 0.18
    src = src + breath
    # "huh" / "heave" vowel: open back vowel moving slightly
    x = (reson(src, 600, 5) * 1.0 + reson(src, 1150, 7) * 0.55 + reson(src, 2500, 8) * 0.2)
    e = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 0.6
    onset = band(noise(dur, r), 800, 4000) * np.exp(-t / 0.03) * 0.25
    return x * e + onset

def crowd_heave(dur=5.0):
    r = rng_for(53)
    n = int(dur * SR); L = np.zeros(n); R = np.zeros(n)
    for at in np.arange(0.3, dur - 0.6, 1.1):
        for k in range(6):
            g = grunt(r, 0.38 + r.random() * 0.25, 85 + r.random() * 70)
            p = r.uniform(-0.8, 0.8); gg = 0.5 + 0.5 * r.random()
            a = at + r.normal(0, 0.06)
            place(L, g, a, gg * np.cos((p + 1) * np.pi / 4)); place(R, g, a, gg * np.sin((p + 1) * np.pi / 4))
    return fade(stereo(L, R), 0.05, 0.3)

def grunts(dur=3.0):
    r = rng_for(54)
    n = int(dur * SR); x = np.zeros(n)
    for at in [0.1, 1.05, 1.9]:
        place(x, grunt(r, 0.45 + r.random() * 0.2, 95 + r.random() * 30), at)
    return fade(stereo(x, np.roll(x, 120)), 0.02, 0.2)

def breath(r, dur, inhale=True):
    n = int(dur * SR); t = np.arange(n) / SR
    x = noise(dur, r)
    if inhale:
        x = band(x, 450, 3800)
        x = x + reson(x, 1500, 4) * 1.0 + reson(x, 2600, 5) * 0.4
        e = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.1
    else:
        x = band(x, 250, 3000)
        x = x + reson(x, 850, 3) * 0.9 + reson(x, 1900, 4) * 0.35
        e = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 0.8 * np.exp(-t / (dur * 1.6))
    return x * e

def heavy_breathing(dur=5.0):
    r = rng_for(55)
    n = int(dur * SR); x = np.zeros(n)
    at = 0.05
    while at < dur - 0.5:
        inh = 0.38 + r.random() * 0.1
        exh = 0.45 + r.random() * 0.15
        place(x, breath(r, inh, True), at, 0.8)
        place(x, breath(r, exh, False), at + inh + 0.04, 1.0)
        at += inh + exh + 0.12
    return fade(stereo(x, np.roll(x, 90)), 0.05, 0.3)

# ---------------------------------------------------------------- movement
def step(r, kind="boot"):
    d = 0.22; n = int(d * SR); t = np.arange(n) / SR
    if kind == "boot":
        x = band(noise(d, r), 150, 2500) * np.exp(-t / 0.035)
        x += np.sin(2 * np.pi * 70 * t) * np.exp(-t / 0.05) * 0.8
        x += band(noise(d, r), 3000, 8000) * np.exp(-t / 0.012) * 0.25
    else:  # hoof
        x = band(noise(d, r), 300, 3500) * np.exp(-t / 0.018)
        x += np.sin(2 * np.pi * 180 * t) * np.exp(-t / 0.025) * 0.5
    return x

def footsteps_march(dur=5.0):
    r = rng_for(61)
    n = int(dur * SR); L = np.zeros(n); R = np.zeros(n)
    tempo = 0.5  # 120 steps per minute
    for person in range(6):
        off = r.normal(0, 0.025); p = r.uniform(-0.7, 0.7); g = 0.45 + 0.3 * r.random()
        k = 0
        while True:
            at = 0.1 + off + k * tempo + r.normal(0, 0.008)
            if at > dur - 0.3: break
            s = step(r, "boot")
            place(L, s, at, g * np.cos((p + 1) * np.pi / 4)); place(R, s, at, g * np.sin((p + 1) * np.pi / 4))
            k += 1
    return fade(stereo(L, R), 0.1, 0.4)

def horse_gallop(dur=4.5):
    r = rng_for(62)
    n = int(dur * SR); L = np.zeros(n); R = np.zeros(n)
    at = 0.1; stride = 0.42
    while at < dur - 0.4:
        for k, dt in enumerate([0.0, 0.09, 0.2]):
            s = step(r, "hoof")
            g = 0.7 + 0.3 * r.random()
            place(L, s, at + dt, g * (0.9 if k != 1 else 0.7)); place(R, s, at + dt + 0.003, g * (0.7 if k != 1 else 0.9))
        at += stride + r.normal(0, 0.01)
    snort_at = 2.3
    sn = band(noise(0.35, r), 200, 1800) * np.sin(np.pi * np.linspace(0, 1, int(0.35 * SR))) ** 2
    place(L, sn, snort_at, 0.35); place(R, sn, snort_at, 0.3)
    return fade(stereo(L, R), 0.05, 0.4)

# ---------------------------------------------------------------- ambience
def wind(dur=6.0):
    r = rng_for(71)
    n = int(dur * SR)
    def ch(seed):
        rr = rng_for(seed)
        x = noise(dur, rr)
        c = slow_noise(dur, rr, 0.6, 250, 1100)
        x = filt(x, "lowpass", c)
        x = filt(x, "highpass", 60)
        gust = slow_noise(dur, rr, 0.5, 0.35, 1.0)
        whistle = reson(noise(dur, rr), 700, 8) * slow_noise(dur, rr, 0.4, 0.0, 0.25)
        return (x * 3 + whistle) * gust
    return fade(stereo(ch(71), ch(72)), 0.6, 0.8)

def sea_waves(dur=7.0):
    r = rng_for(73)
    t = t_axis(dur); n = len(t)
    def ch(seed):
        rr = rng_for(seed)
        x = np.zeros(n)
        for k, at in enumerate(np.arange(0.0, dur, 2.6)):
            m = int(2.8 * SR); tt = np.arange(m) / SR
            swell = np.sin(np.pi * np.clip(tt / 2.8, 0, 1)) ** 2
            w = noise(2.8, rr)
            w = filt(w, "lowpass", 600 + 2500 * swell)
            foam = band(noise(2.8, rr), 2000, 9000) * np.clip(swell - 0.55, 0, 1) * 1.2
            place(x, (w * 2.2 + foam) * swell, at, 0.8 + 0.2 * rr.random())
        x += filt(noise(dur, rr), "lowpass", 250) * 0.5
        return x
    return fade(stereo(ch(73), ch(74)), 0.5, 0.8)

def sword_clash(dur=2.2):
    r = rng_for(81)
    n = int(dur * SR); t = np.arange(n) / SR
    x = band(noise(dur, r), 2000, 12000) * np.exp(-t / 0.006) * 1.2
    modes = [1850, 2790, 3960, 5230, 6480, 7900]
    for k, f in enumerate(modes):
        f2 = f * (1 + 0.002 * np.sin(2 * np.pi * (5 + k) * t))
        ring = np.sin(2 * np.pi * np.cumsum(f2) / SR) * np.exp(-t / (0.7 / (1 + k * 0.35)))
        x += ring * (0.6 / (1 + k * 0.3))
    x += band(noise(dur, r), 3000, 9000) * np.exp(-t / 0.25) * 0.08
    return fade(stereo(x, np.roll(x, 60)), 0.001, 0.3)

def shout(r, dur, f0):
    x = voiced(dur, r, f0, f0 * 0.8, [(700, 5, 1.0), (1250, 7, 0.8), (2600, 8, 0.4), (3400, 8, 0.2)], breath=0.35)
    n = len(x); t = np.arange(n) / SR
    e = np.clip(t / 0.05, 0, 1) * np.clip((dur - t) / 0.25, 0, 1)
    e *= 0.85 + 0.15 * np.sin(2 * np.pi * 6 * t)
    return np.tanh(x * e * 1.5)

def crowd_battle_cry(dur=3.6):
    r = rng_for(82)
    n = int(dur * SR); L = np.zeros(n); R = np.zeros(n)
    for k in range(18):
        d = 1.0 + r.random() * 1.2
        s = shout(r, d, 130 + r.random() * 140)
        p = r.uniform(-0.9, 0.9); g = 0.35 + 0.4 * r.random()
        at = r.random() * 0.5
        place(L, s, at, g * np.cos((p + 1) * np.pi / 4)); place(R, s, at, g * np.sin((p + 1) * np.pi / 4))
    roar = band(noise(dur, r), 300, 3000) * 0.15
    L += roar; R += roar
    return fade(stereo(L, R), 0.05, 0.6)

def fire_crackle(dur=6.0):
    r = rng_for(83)
    n = int(dur * SR)
    def ch(seed):
        rr = rng_for(seed)
        x = filt(noise(dur, rr), "lowpass", 400) * 0.35 * slow_noise(dur, rr, 1.5, 0.6, 1.0)
        x += band(noise(dur, rr), 400, 2000) * 0.08
        tt = 0.05
        while tt < dur - 0.1:
            d = 0.004 + rr.random() * 0.02
            m = int(d * SR)
            pop = band(rr.standard_normal(m), 1500, 10000) * np.exp(-np.arange(m) / (d * SR / 4))
            if rr.random() < 0.15:
                pop = np.concatenate([pop, band(rr.standard_normal(m * 3), 800, 5000) * np.exp(-np.arange(m * 3) / (0.01 * SR)) * 0.5])
            place(x, pop, tt, 0.3 + rr.random() * 0.9)
            tt += rr.exponential(0.045)
        return x
    return fade(stereo(ch(83), ch(84)), 0.2, 0.5)

SOUNDS = {
    "bomber_flyover": (bomber_flyover, -20.0),
    "plane_pass": (plane_pass, -20.0),
    "bomb_whistle": (bomb_whistle, -19.0),
    "explosion_near": (explosion_near, -15.0),
    "explosion_far": (explosion_far, -19.0),
    "artillery_distant": (artillery_distant, -20.0),
    "rifle_volley": (rifle_volley, -17.0),
    "machine_gun_burst": (machine_gun_burst, -17.0),
    "firefight_ambience": (firefight_ambience, -19.0),
    "stone_drag": (stone_drag, -20.0),
    "rope_creak": (rope_creak, -21.0),
    "crowd_heave": (crowd_heave, -19.0),
    "grunts": (grunts, -19.0),
    "heavy_breathing": (heavy_breathing, -22.0),
    "footsteps_march": (footsteps_march, -21.0),
    "wind": (wind, -24.0),
    "sea_waves": (sea_waves, -23.0),
    "boat_engine": (boat_engine, -21.0),
    "horse_gallop": (horse_gallop, -20.0),
    "sword_clash": (sword_clash, -18.0),
    "crowd_battle_cry": (crowd_battle_cry, -18.0),
    "fire_crackle": (fire_crackle, -23.0),
}

def write_wav(path, x):
    raw = path + ".f32"
    x = np.asarray(x, dtype=np.float32)
    peak = float(np.max(np.abs(x))) or 1.0
    x = x / peak * 0.7
    x.tofile(raw)
    subprocess.run([FF, "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", raw, "-c:a", "pcm_s24le", path], check=True)
    os.remove(raw)

def loudnorm(path, target):
    first = subprocess.run([FF, "-hide_banner", "-nostats", "-i", path, "-af", f"loudnorm=I={target}:TP=-2:LRA=20:print_format=json", "-f", "null", "-"], capture_output=True, text=True)
    import re
    m = re.search(r"\{[^{}]*\"input_i\"[\s\S]*?\}", first.stderr)
    j = json.loads(m.group(0))
    tmp = path + ".norm.wav"
    flt = f"loudnorm=I={target}:TP=-2:LRA=20:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true"
    subprocess.run([FF, "-v", "error", "-y", "-i", path, "-af", flt, "-ar", str(SR), "-c:a", "pcm_s24le", tmp], check=True)
    os.replace(tmp, path)

if __name__ == "__main__":
    import sys
    sys.dont_write_bytecode = True
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    sys.modules["make_sfx"] = sys.modules["__main__"]
    import sfx_engine
    args = sys.argv[1:]
    sys.exit(sfx_engine.cli(args if args else ["build"]))
