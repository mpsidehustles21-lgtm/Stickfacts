"""Narration: script.json -> voice.wav + timing.json (segments, word times, mouth envelope).
script.json: {"voice":"am_puck","speed":1.1,"lines":[{"say":"spoken text","cap":"caption text (optional)","pause":0.25}]}
Run from the video folder: python3 ../tools/voice.py
"""
import json, re, numpy as np, soundfile as sf
import os, subprocess
SR = 24000
sc = json.load(open("script.json"))
engine = sc.get("engine", "chatterbox")
reuse = os.environ.get("REUSE_LINES") and all(os.path.exists(f"lines/{i:02d}.wav") for i in range(len(sc["lines"])))
if engine == "chatterbox" and not reuse:   # natural voice; falls back to Kokoro if it fails (REUSE_LINES=1 keeps lines/)
    here = os.path.dirname(os.path.abspath(__file__))
    r = subprocess.run(["/home/user/cbenv/bin/python", os.path.join(here, "cb_lines.py")], env={**os.environ, "HF_HUB_DISABLE_XET": "1"})
    if r.returncode != 0 or not os.path.exists(f"lines/{len(sc['lines'])-1:02d}.wav"):
        print("Chatterbox failed, using Kokoro"); engine = "kokoro"
if engine == "kokoro":
    from kokoro_onnx import Kokoro
    k = Kokoro("/home/user/kokoro/kokoro-v1.0.onnx", "/home/user/kokoro/voices-v1.0.bin")
voice, base = sc.get("kokoro_voice", "am_puck"), sc.get("speed", 1.1)
if engine == "chatterbox": base = 1.0
lang = "en-gb" if voice.startswith("b") else "en-us"
audio, segs, t = [np.zeros(int(SR * .3), np.float32)], [], .3
for i, ln in enumerate(sc["lines"]):
    sp = base * (1.06 if i % 2 else 1.0) * ln.get("speedx", 1)   # small pace changes sound less robotic
    if engine == "kokoro":
        a, _ = k.create(re.sub(r"\[[a-z ]+\]\s*", "", ln["say"]), voice=voice, speed=sp, lang=lang)
    else:
        a, lsr = sf.read(f"lines/{i:02d}.wav", dtype="float32")
        if lsr != SR: a = np.interp(np.arange(int(len(a) * SR / lsr)) / SR, np.arange(len(a)) / lsr, a)
    a = np.asarray(a, dtype=np.float32)
    # trim silence at the ends so timings are tight
    nz = np.where(np.abs(a) > .01)[0]
    a = a[max(nz[0] - 600, 0): nz[-1] + 1200] if len(nz) else a
    d = len(a) / SR
    cap = ln.get("cap", ln["say"])
    # word timings: share the line's duration by spoken-word length, mapped onto caption words
    words = cap.split()
    wts = [len(re.sub(r"[^\w]", "", w)) + 2 for w in words]
    tot, acc, wt = sum(wts), 0, []
    for w, n in zip(words, wts):
        wt.append([w, round(t + d * acc / tot, 3), round(t + d * (acc + n) / tot, 3)]); acc += n
    segs.append({"text": cap, "start": round(t, 3), "end": round(t + d, 3), "words": wt})
    # varied gaps between thoughts (never the same pause after every line)
    gap = ln.get("pause", [.18, .32, .12, .26, .4][i % 5] if i < len(sc["lines"]) - 1 else .9)
    audio += [a, np.zeros(int(SR * gap), np.float32)]
    t += d + gap
y = np.concatenate(audio)
y = y / max(1e-6, np.abs(y).max()) * .9
sf.write("voice.wav", y, SR)
# mouth-open envelope at 30 fps (0..1)
hop = SR // 30
env = [float(np.sqrt(np.mean(y[i:i + hop] ** 2))) for i in range(0, len(y), hop)]
m = np.percentile([e for e in env if e > .005] or [1], 95)
env = [round(min(1, e / m), 2) for e in env]
json.dump({"segs": segs, "dur": round(len(y) / SR, 3), "env": env}, open("timing.json", "w"))
print("dur", round(len(y) / SR, 2), "s,", len(segs), "lines")
# snap word timings to the real audio (falls back to the estimate above if alignment fails)
if os.path.exists("/home/user/cbenv/bin/python") and not os.environ.get("NO_ALIGN"):
    r = subprocess.run(["/home/user/cbenv/bin/python", os.path.join(os.path.dirname(os.path.abspath(__file__)), "align.py")], env={**os.environ, "HF_HUB_DISABLE_XET": "1"})
    if r.returncode != 0: print("alignment failed; using estimated word timings")
