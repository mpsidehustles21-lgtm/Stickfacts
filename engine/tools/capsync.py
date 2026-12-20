"""Make each line's caption match its spoken text (tags removed) so word timing lines up.
Words that were *starred* in the old caption stay starred. Usage: python3 ../tools/capsync.py"""
import json, re
s = json.load(open("script.json"))
clean = lambda w: re.sub(r"[^a-z0-9]", "", w.lower())
for ln in s["lines"]:
    stars = {clean(w) for w in re.findall(r"\*([^*]+)\*", ln["cap"]) for w in w.split()}
    say = re.sub(r"\[[a-z ]+\]\s*", "", ln["say"]).strip()
    out = []
    for w in say.split():
        m = re.match(r"^(\W*)(.*?)(\W*)$", w)
        out.append(f"{m.group(1)}*{m.group(2)}*{m.group(3)}" if clean(w) in stars and clean(w) not in ("the","a","and","of","to","in") else w)
    ln["cap"] = " ".join(out)
json.dump(s, open("script.json", "w"), indent=1, ensure_ascii=False)
for ln in s["lines"]: print(ln["cap"])
