# Stick Facts video engine

1. Narration: kokoro-onnx (model files from github.com/thewh1teagle/kokoro-onnx releases, `model-files-v1.0`), voice `am_puck`, speed 1.1 (owner picked it 2026-12-18). Write `voice.wav` and `timing.json` (`segs`: text/start/end per line, `dur`).
2. Scene: `<video>/scene.html` loads `../lib.js` (stick figure, faces, captions) and defines `window.render(t)`.
3. Render from inside the video folder: `node ../render.js video scene.html` (30 fps JPEG frames into `fr/`), or `STILLS=1,5,9 node ../render.js stills` for previews.
4. Encode: `ffmpeg -framerate 30 -i fr/%05d.jpg -i voice.wav -c:v libx264 -crf 20 -pix_fmt yuv420p -c:a aac -shortest out.mp4`
