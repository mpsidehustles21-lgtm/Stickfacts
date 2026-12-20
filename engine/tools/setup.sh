#!/bin/bash
# One-time setup in a fresh container (about 5-10 minutes). Run: bash engine/tools/setup.sh
set -e
# Fallback voice (Kokoro) + audio libs
pip install -q kokoro-onnx soundfile numpy
mkdir -p /home/user/kokoro
for f in kokoro-v1.0.onnx voices-v1.0.bin; do
  [ -s /home/user/kokoro/$f ] || curl -sSL -o /home/user/kokoro/$f "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f"
done
# Natural voice (Chatterbox Turbo) in its own venv
if [ ! -x /home/user/cbenv/bin/python ]; then
  python3 -m venv /home/user/cbenv
  /home/user/cbenv/bin/pip install -q chatterbox-tts soundfile "setuptools<81"
  /home/user/cbenv/bin/pip install -q faster-whisper   # real word timings (tools/align.py)
fi
SP=$(echo /home/user/cbenv/lib/python3*/site-packages)
# Two small dtype fixes needed with this torch/numpy combination (safe to re-run)
sed -i 's/mel_spec = self._mel_filters.to(self.device) @ magnitudes$/mel_spec = self._mel_filters.to(self.device).float() @ magnitudes.float()/' $SP/chatterbox/models/s3tokenizer/s3tokenizer.py
sed -i 's/_, (hidden, _) = self.lstm(mels)$/_, (hidden, _) = self.lstm(mels.float())/' $SP/chatterbox/models/voice_encoder/voice_encoder.py
# Download the model now (Hugging Face; plain HTTP mode)
HF_HUB_DISABLE_XET=1 /home/user/cbenv/bin/python -c "from chatterbox.tts_turbo import ChatterboxTurboTTS as M; M.from_pretrained(device='cpu'); print('chatterbox ready')"
# Free AI backgrounds (LCM Dreamshaper v7, MIT licence) in their own venv; reuses torch from cbenv
if [ ! -x /home/user/imgenv/bin/python ]; then
  python3 -m venv /home/user/imgenv
  /home/user/imgenv/bin/pip install -q "diffusers>=0.31" "transformers>=4.45,<5" accelerate safetensors pillow
fi
HF_HUB_DISABLE_XET=1 /home/user/imgenv/bin/python -c "from diffusers import DiffusionPipeline as P; P.from_pretrained('SimianLuo/LCM_Dreamshaper_v7'); print('backgrounds ready')"

# Animation skills (owner asked to install them, 2026-12-20): github.com/artemnovitckii/claude-animation-skills (MIT)
if [ ! -f "$HOME/.claude/skills/stick-figure/SKILL.md" ]; then
  T=$(mktemp -d) && git clone -q --depth 1 https://github.com/artemnovitckii/claude-animation-skills.git "$T/cas" \
    && mkdir -p "$HOME/.claude/skills" && cp -r "$T/cas/skills/"* "$HOME/.claude/skills/" \
    && rm -rf "$HOME/.claude/kit" && cp -r "$T/cas/kit" "$HOME/.claude/kit"; rm -rf "$T"
fi
