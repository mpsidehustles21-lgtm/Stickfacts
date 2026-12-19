"""Music bed + sound effects + voice -> mix.wav. All sounds are synthesised here (no copyright issues).
Run from the video folder after voice.py:  python3 ../tools/mix.py
Optional cues.json: [[time_seconds, "pop"|"whoosh"|"boing"|"ding"|"tick"|"swoosh_up"|"chomp"|"cash"|"thud"|"scribble"|"slide_up"|"slide_down"|"sparkle"], ...]
Optional script.json "mood": "upbeat" (default) | "chill" | "mystery"; "seed": int to vary the tune.
"""
import json, os, numpy as np, soundfile as sf
SR = 44100
T = json.load(open("timing.json"))
sc = json.load(open("script.json")) if os.path.exists("script.json") else {}
v, vsr = sf.read("voice.wav", dtype="float32")
if v.ndim > 1: v = v.mean(1)
v = np.interp(np.arange(int(len(v) * SR / vsr)) / SR, np.arange(len(v)) / vsr, v).astype(np.float32)
N = len(v) + int(SR * .2)
rng = np.random.default_rng(sc.get("seed", sum(map(ord, os.path.basename(os.getcwd())))))
t_ = lambda d: np.arange(int(SR * d)) / SR

def adsr(n, a=.005, r=.3):
    e = np.ones(n); na = max(1, int(SR * a)); e[:na] = np.linspace(0, 1, na)
    return e * np.exp(-np.arange(n) / (SR * r))

def pluck(f, d=.5, bright=.35):   # marimba / kalimba-like
    x = t_(d); return (np.sin(2*np.pi*f*x) + bright*np.sin(2*np.pi*4*f*x)*np.exp(-x*30)) * adsr(len(x), .003, d/3.5)

def add(buf, sig, at, g=1.):
    i = int(at * SR)
    if i >= len(buf) or i < 0: return
    n = min(len(sig), len(buf) - i); buf[i:i+n] += sig[:n] * g

# ---------- music ----------
mood = sc.get("mood", "upbeat")
bpm = {"upbeat": 104, "chill": 84, "mystery": 76}[mood]
beat = 60 / bpm
root = 261.63 * 2 ** (int(rng.integers(-3, 3)) / 12)
progs = {"upbeat": [[0,4,7],[7,11,14],[9,12,16],[5,9,12]],
         "chill":  [[0,4,7,11],[9,12,16,19],[5,9,12,16],[7,11,14,17]],
         "mystery":[[0,3,7],[8,12,15],[5,8,12],[7,11,14]]}[mood]
if rng.random() < .5: progs = progs[:1] + progs[1:][::-1]
st = lambda s: root * 2 ** (s / 12)
music = np.zeros(N)
patt = [0, 2, 1, 2, 0, 2, 1, 3] if mood != "mystery" else [0, 1, 2, 1, 0, 2, 1, 2]
for bar in range(int(N / SR / (4 * beat)) + 1):
    ch = progs[bar % len(progs)]; b0 = bar * 4 * beat
    add(music, np.sin(2*np.pi*st(ch[0]-24)*t_(beat*2)) * adsr(int(SR*beat*2), .01, beat*1.2), b0, .55)   # bass
    add(music, np.sin(2*np.pi*st(ch[0]-24)*t_(beat*2)) * adsr(int(SR*beat*2), .01, beat*1.2), b0 + 2*beat, .45)
    for i, p in enumerate(patt):                                       # arpeggio in 8ths
        if mood == "chill" and i % 2: continue
        add(music, pluck(st(ch[p % len(ch)] + (12 if i in (3, 7) else 0)), beat), b0 + i * beat / 2, .28)
    if mood == "upbeat":
        for i in range(8):                                             # shaker + soft kick
            sh = rng.standard_normal(int(SR*.05)) * np.exp(-t_(.05)*70)
            add(music, np.diff(sh, prepend=0), b0 + i*beat/2, .10 if i % 2 else .05)
        for i in (0, 2):
            x = t_(.25); add(music, np.sin(2*np.pi*(50+90*np.exp(-x*25))*x) * np.exp(-x*12), b0 + i*beat, .45)
# fade in/out
music[:int(SR*.6)] *= np.linspace(0, 1, int(SR*.6))
music[-int(SR*1.2):] *= np.linspace(1, 0, int(SR*1.2))
music /= np.abs(music).max() + 1e-9
# duck under the voice
venv = np.convolve(np.abs(v), np.ones(int(SR*.15)) / int(SR*.15), "same")
venv = np.pad(venv, (0, N - len(venv)))
duck = 1 - .55 * np.clip(venv / (np.percentile(venv, 90) + 1e-9), 0, 1)
music *= duck * sc.get("music_vol", .136)   # owner: 15% quieter than .16; v5 style uses .10 (subtle)

# ---------- sound effects ----------
def sfx(kind):
    if kind == "pop":
        x = t_(.09); return np.sin(2*np.pi*(500+900*x/.09)*x) * np.exp(-x*45)
    if kind == "tick":
        x = t_(.03); return np.sin(2*np.pi*2200*x) * np.exp(-x*200)
    if kind == "ding":
        x = t_(.9); return (np.sin(2*np.pi*1320*x) + .5*np.sin(2*np.pi*2640*x)) * np.exp(-x*5) * .7
    if kind == "boing":
        x = t_(.5); f = 180 + 120*np.exp(-x*6)*np.sin(2*np.pi*14*x); return np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-x*5)
    if kind in ("whoosh", "swoosh_up"):
        d = .35; x = t_(d); n = rng.standard_normal(len(x))
        # sweep a simple one-pole low-pass for the swish
        fc = (300 + 4000*np.sin(np.pi*x/d)) if kind == "whoosh" else (300 + 5000*x/d)
        a = np.exp(-2*np.pi*fc/SR); y = np.zeros_like(n); s = 0.
        for i in range(len(n)): s = a[i]*s + (1-a[i])*n[i]; y[i] = s
        return y / (np.abs(y).max() + 1e-9) * np.sin(np.pi*x/d) ** 2 * .6
    if kind == "chomp":      # two quick bites
        x = t_(.09); b = rng.standard_normal(len(x)) * np.exp(-x*40) + np.sin(2*np.pi*120*x) * np.exp(-x*30)
        out = np.zeros(int(SR*.26)); out[:len(b)] += b; out[int(SR*.14):int(SR*.14)+len(b)] += b*.8; return out*.6
    if kind == "cash":       # register "ka-ching"
        x = t_(.05); k = rng.standard_normal(len(x)) * np.exp(-x*90) * .5
        y = t_(.8); bell = (np.sin(2*np.pi*2093*y) + .6*np.sin(2*np.pi*2637*y)) * np.exp(-y*6) * .6
        out = np.zeros(int(SR*.9)); out[:len(x)] += k; out[int(SR*.07):int(SR*.07)+len(y)] += bell; return out
    if kind == "thud":
        x = t_(.3); return np.sin(2*np.pi*(40+80*np.exp(-x*20))*x) * np.exp(-x*14) * 1.3
    if kind == "scribble":   # pencil scratch
        d = .45; x = t_(d); n = rng.standard_normal(len(x)); n = np.diff(n, prepend=0)
        return n * (.5 + .5*np.sin(2*np.pi*11*x) ** 2) * np.sin(np.pi*x/d) * .25
    if kind in ("slide_up", "slide_down"):   # slide whistle
        d = .5; x = t_(d); f = 500 + 900*(x/d if kind == "slide_up" else 1 - x/d)
        return np.sin(2*np.pi*np.cumsum(f)/SR) * np.sin(np.pi*x/d) * .45
    if kind == "sparkle":
        out = np.zeros(int(SR*.6))
        for j, f in enumerate([1568, 2093, 2637, 3136]):
            y = t_(.3); add(out, np.sin(2*np.pi*f*y) * np.exp(-y*14) * .4, j*.06)
        return out
    raise ValueError(kind)
fx = np.zeros(N)
cues = [[s["start"] - .18, "whoosh"] for s in T["segs"][1:]]            # a swish into each new line
if os.path.exists("cues.json"): cues += json.load(open("cues.json"))
for at, kind in cues: add(fx, sfx(kind), at, .22)
# effects never overpower the narration: duck them a little while the voice is loud
fx *= 1 - .35 * np.clip(venv / (np.percentile(venv, 90) + 1e-9), 0, 1)

out = np.pad(v, (0, N - len(v))) + music + fx
out = out / max(1, np.abs(out).max() / .95)
sf.write("mix.wav", out.astype(np.float32), SR)
print("mix.wav", round(N / SR, 2), "s,", len(cues), "sfx cues, mood", mood)
