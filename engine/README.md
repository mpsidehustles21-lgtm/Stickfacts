# Stick Facts video engine (v2)

Setup once per container: `bash engine/tools/setup.sh`.

From inside a video folder (`engine/<slug>/`, see `otters_v2/`):
1. `script.json` -> `python3 ../tools/voice.py` -> `voice.wav` + `timing.json` (natural voice via Chatterbox Turbo, Kokoro fallback).
2. `scene.html` loads `../lib.js` and defines `window.render(t)`. v2 helpers: `cam()`, `boilDefs()`, `progressBar()`, word-highlight `captions()`, `stick({...,t})` lip-sync + blink.
3. `cues.json` -> `python3 ../tools/mix.py` -> `mix.wav` (music + sound effects + voice).
4. `node ../render.js video` (frames in `fr/`), or `STILLS=1,5,9 node ../render.js stills`.
5. `ffmpeg -framerate 30 -i fr/%05d.jpg -i mix.wav -c:v libx264 -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart out.mp4`
