# Writes posts/long-2026-12-26-weird-animals.json with chapters from timing.json (run from repo root after the build).
import json, re
D = "engine/long-2026-12-26-weird-animals"
T = json.load(open(f"{D}/timing.json")); M = json.loads(open(f"{D}/meta.js").read().split("=", 1)[1].rstrip(";\n"))
ch, seen = [], set()
for i, m in enumerate(M):
    if m["ch"] in seen: continue
    seen.add(m["ch"]); t = 0 if i == 0 else T["segs"][i]["start"]
    name = {"INTRO": "Intro", "YOUR SCORE": "Your score"}.get(m["title"], f"#{m['ch']} " + m["title"].title())
    ch.append(f"{int(t//60)}:{int(t%60):02d} {name}")
desc = ("25 weird animal facts that sound completely fake, but every single one is true! Octopuses with three hearts, wombats that poop cubes, "
        "otters that hold hands, a shark that may be 400 years old, and a tiny animal that survived open space.\n\n"
        "How many did you already know? Drop your score out of 25 in the comments! 👇\n\nChapters:\n" + "\n".join(ch) +
        "\n\nNew Stick Facts every day. Subscribe so you don't miss one!\n\n#animals #weirdanimalfacts #facts #stickfacts")
d = {"video": "videos/long-2026-12-26-weird-animals.mp4", "long": True,
     "title": "25 Weird Animal Facts That Sound Fake (But Are True) 🤯",
     "caption": "25 weird animal facts that sound fake but are 100% true. How many did you know?",
     "description": desc, "thumbnail": "videos/long-2026-12-26-weird-animals-thumb.jpg",
     "tags": ["weird animal facts", "animal facts", "facts that sound fake", "fun facts", "did you know", "octopus", "wombat", "axolotl", "tardigrade", "stick facts"],
     "platforms": ["youtube"], "time": "2026-12-26T14:30:00Z", "slot": "long-sat1630", "note": "long #2"}
json.dump(d, open("posts/long-2026-12-26-weird-animals.json", "w"), indent=1, ensure_ascii=False)
print("\n".join(ch[:4]), "...", ch[-1])
