"""Free AI backgrounds (LCM Dreamshaper v7, runs locally on CPU, ~40 s each).
/home/user/imgenv/bin/python bg.py out.png "scene description" [seed]
Prints the file; retries with new seeds if the model's safety filter blanks an image."""
import sys, torch, numpy as np
torch.set_num_threads(4)
from diffusers import DiffusionPipeline
STYLE = ("cartoon illustration background, vector art style, thick dark outlines, flat colors with soft gradients, "
         "storybook, eye-level view, simple clean shapes, empty floor in the foreground, no people, no characters, no text")
NEG = "people, person, character, text, watermark, logo, photo, photorealistic, realistic, 3d render, aerial view, duplicate, mirrored, blurry, low quality"
pipe = DiffusionPipeline.from_pretrained("SimianLuo/LCM_Dreamshaper_v7", torch_dtype=torch.float32).to("cpu")
def make(out, desc, seed=1, w=512, h=768):
    for s in range(seed, seed + 5):
        g = torch.Generator().manual_seed(s)
        im = pipe(prompt=f"{desc}, {STYLE}", negative_prompt=NEG, num_inference_steps=6, guidance_scale=8.0, width=w, height=h, generator=g).images[0]
        if np.asarray(im).mean() > 3:            # not blanked by the safety filter
            # crop the 2:3 picture to 9:16 and scale to 1080x1920
            cw = round(h * 9 / 16); x0 = (w - cw) // 2
            im = im.crop((x0, 0, x0 + cw, h)).resize((1080, 1920), 3)
            im.save(out); print("saved", out, "seed", s, flush=True); return out
    raise SystemExit("no usable image for " + desc)
if __name__ == "__main__":
    make(sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 1)
