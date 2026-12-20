"""Real word timings: transcribe voice.wav with faster-whisper (word timestamps) and snap the caption
words in timing.json to when they are actually spoken. Unmatched words (e.g. numbers written
differently) are spread between the nearest matched words. Run with /home/user/cbenv/bin/python
from the video folder (voice.py calls it automatically)."""
import json, re, difflib, os
from faster_whisper import WhisperModel
norm = lambda w: re.sub(r"[^a-z0-9]", "", w.lower())
T = json.load(open("timing.json"))
m = WhisperModel(os.environ.get("ALIGN_MODEL", "base.en"), device="cpu", compute_type="int8")
import soundfile as sf, numpy as np
y, sr = sf.read("voice.wav", dtype="float32")
if y.ndim > 1: y = y.mean(1)
y16 = np.interp(np.arange(int(len(y) * 16000 / sr)) / 16000, np.arange(len(y)) / sr, y).astype(np.float32)
cw = [(si, wi, norm(w[0])) for si, s in enumerate(T["segs"]) for wi, w in enumerate(s["words"])]
def run(prompt):
    segs, _ = m.transcribe(y16, word_timestamps=True, beam_size=5, vad_filter=False, condition_on_previous_text=False,
                           initial_prompt=prompt)
    hw = [(norm(w.word), w.start, w.end) for s in segs for w in s.words if norm(w.word)]
    sm = difflib.SequenceMatcher(None, [c[2] for c in cw], [h[0] for h in hw], autojunk=False)
    anchor = {}
    for a, b, n in sm.get_matching_blocks():
        for k in range(n): anchor[a + k] = (hw[b + k][1], hw[b + k][2])
    return hw, anchor
# with the script as a prompt first; if whisper skips audio (it sometimes does), retry without the prompt
hw, anchor = run(" ".join(re.sub(r"\*", "", s["text"]) for s in T["segs"])[:800])
if len(anchor) < .8 * len(cw):
    hw2, a2 = run(None)
    if len(a2) > len(anchor): hw, anchor = hw2, a2
print(f"matched {len(anchor)}/{len(cw)} caption words")
if os.environ.get("ALIGN_DEBUG"): print([h[0] for h in hw])
# fill gaps segment by segment, clamped to the segment's real audio span
for si, s in enumerate(T["segs"]):
    idx = [k for k, c in enumerate(cw) if c[0] == si]
    times = [anchor.get(k) for k in idx]
    times = [(max(s["start"], a), min(s["end"], b)) if a is not None else None for a, b in [x or (None, None) for x in times]]
    i = 0
    while i < len(idx):
        if times[i] is None:
            j = i
            while j < len(idx) and times[j] is None: j += 1
            t0 = times[i - 1][1] if i > 0 else s["start"]
            t1 = times[j][0] if j < len(idx) else s["end"]
            if t1 < t0: t1 = t0
            ln = [len(cw[idx[k]][2]) + 2 for k in range(i, j)]; tot = sum(ln); acc = 0
            for k in range(i, j):
                times[k] = (t0 + (t1 - t0) * acc / tot, t0 + (t1 - t0) * (acc + ln[k - i]) / tot); acc += ln[k - i]
            i = j
        else: i += 1
    for k, (a, b) in enumerate(times):
        s["words"][k][1], s["words"][k][2] = round(a, 3), round(max(b, a + .05), 3)
T["aligned"] = True
json.dump(T, open("timing.json", "w"))
