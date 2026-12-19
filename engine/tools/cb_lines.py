"""Emotion tags work inside "say": [sarcastic] [chuckle] [laugh] [sigh] [surprised] [gasp] [groan] [happy] [whispering].
Run with the Chatterbox venv: writes lines/NN.wav for each script line using the reference voice.
/home/user/cbenv/bin/python ../tools/cb_lines.py   (from the video folder)"""
import json, os, torch, numpy as np, soundfile as sf
torch.set_num_threads(os.cpu_count() or 4)
from chatterbox.tts_turbo import ChatterboxTurboTTS
here = os.path.dirname(os.path.abspath(__file__))
sc = json.load(open("script.json"))
# Owner's choice (2026-12-19): the cloned "puck" voice. "voice":"builtin" uses the model's built-in voice instead.
ref = sc.get("ref") or (None if sc.get("voice") == "builtin" else os.path.join(here, "..", "voices", "ref_puck.wav"))
m = ChatterboxTurboTTS.from_pretrained(device="cpu")
os.makedirs("lines", exist_ok=True)
for i, ln in enumerate(sc["lines"]):
    kw = {"audio_prompt_path": ref} if ref else {}
    w = m.generate(ln["say"], temperature=sc.get("temperature", 0.8), **kw).squeeze().numpy().astype(np.float32)
    sf.write(f"lines/{i:02d}.wav", w, m.sr)
    print("line", i, round(len(w) / m.sr, 2), "s", flush=True)
