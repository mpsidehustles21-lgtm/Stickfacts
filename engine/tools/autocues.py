"""Default sound cues from timing.json: whoosh on every cut (whip), a pop on starred words (at most one per 0.5 s),
a ding on numbers, sparkle on "follow". Extra cues: cues_extra.json [[t,"sfx"],...]. Writes cues.json.
Run from the video folder: python3 ../tools/autocues.py"""
import json, os, re
T = json.load(open("timing.json")); c = [[0.05, "pop"]]; last = -9
for i, s in enumerate(T["segs"]):
    if i: c.append([max(0, s["start"] - .14), "whoosh"])
    for w in s["words"]:
        bare = re.sub(r"[^a-z0-9]", "", w[0].lower())
        if bare.startswith("follow"): c.append([w[1], "sparkle"]); last = w[1]; continue
        if "*" in w[0] and w[1] - last > .5:
            c.append([w[1], "ding" if re.search(r"\d", w[0]) else "pop"]); last = w[1]
if os.path.exists("cues_extra.json"): c += json.load(open("cues_extra.json"))
json.dump([[round(a, 3), b] for a, b in sorted(c)], open("cues.json", "w")); print(len(c), "cues")
