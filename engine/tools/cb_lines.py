"""Emotion tags work inside "say": [sarcastic] [chuckle] [laugh] [sigh] [surprised] [gasp] [groan] [happy] [whispering].
Run with the Chatterbox venv: writes lines/NN.wav for each script line using the reference voice.
/home/user/cbenv/bin/python ../tools/cb_lines.py   (from the video folder)"""
import json, os, re, torch, numpy as np, soundfile as sf
torch.set_num_threads(os.cpu_count() or 4)
from chatterbox.tts_turbo import ChatterboxTurboTTS
here = os.path.dirname(os.path.abspath(__file__))
sc = json.load(open("script.json"))
# Owner's choice (2026-12-19): the cloned "puck" voice. "voice":"builtin" uses the model's built-in voice instead.
ref = sc.get("ref") or (None if sc.get("voice") == "builtin" else os.path.join(here, "..", "voices", "ref_puck.wav"))
# "cb":"std" = standard Chatterbox with exaggeration (owner's pick 2026-12-24: voice D "British storyteller",
# ref voices/ref_storyteller.wav, exaggeration .75, cfg .4). Emotion tags are Turbo-only, so they are stripped.
STD = sc.get("cb", "std") == "std"   # default from 2026-12-25 (owner); "cb":"turbo" = old puck voice
if STD:
    from chatterbox.tts import ChatterboxTTS
    m = ChatterboxTTS.from_pretrained(device="cpu")
    if not sc.get("ref"): ref = os.path.join(here, "..", "voices", "ref_storyteller.wav")
else:
    m = ChatterboxTurboTTS.from_pretrained(device="cpu")
os.makedirs("lines", exist_ok=True)
for i, ln in enumerate(sc["lines"]):
    kw = {"audio_prompt_path": ref} if ref else {}
    if STD:
        w = m.generate(re.sub(r"\[[a-z ]+\]\s*", "", ln["say"]), exaggeration=ln.get("exaggeration", sc.get("exaggeration", 0.75)), cfg_weight=sc.get("cfg", 0.4), **kw).squeeze().numpy().astype(np.float32)
    else:
        w = m.generate(ln["say"], temperature=sc.get("temperature", 0.8), **kw).squeeze().numpy().astype(np.float32)
    sf.write(f"lines/{i:02d}.wav", w, m.sr)
    print("line", i, round(len(w) / m.sr, 2), "s", flush=True)
