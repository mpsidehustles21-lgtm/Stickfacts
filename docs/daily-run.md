# Daily run (for the scheduled Claude session)

The channel owner asked for this: **make 2 new videos every day, any kind of fact, be creative, queue one for the morning and one for the night, experiment with posting times, and grow the channel.** Posting to YouTube/TikTok/Instagram at the queued time is already approved; nothing needs confirming each day.

## 1. Set up (fresh container)
- Repository: `mpsidehustles21-lgtm/Stickfacts` (attach with push access, clone to `/home/user/stickfacts-repo`).
- Voice + tools: run `bash engine/tools/setup.sh` (installs the natural voice, Chatterbox Turbo, in `/home/user/cbenv`, plus Kokoro as a fallback; ~5-10 min). Needs Hugging Face access, which this environment allows.
- Rendering: Playwright + Chromium are pre-installed; `ffmpeg` too.

## 2. Pick 2 facts
- Read `docs/made.md` (never repeat a topic) and `docs/ideas.md` (backlog; you may add new ideas). If its **Next up** section lists ideas for today, make exactly those and remove them from the list.
- Mix categories across days: animals, space, human body, history, food, geography, science, technology, weird laws, record-breakers, everyday objects.
- Only facts that are true and well-sourced. Check each one (web search if available). Prefer surprising, visual, "wait, what?" facts; avoid gore, tragedy played for laughs, politics, and medical advice.
- Look at `posts/stats.json` (YouTube views per video) once it exists: make more of the kinds of topics that get the most views.

## 3. Make each video (25-35 s, 9:16) — "v2" style, approved by the owner 2026-12-18
Work in `engine/<slug>/`. `engine/otters_v2/` is the reference example: copy its structure.
- **Script** `script.json`: `{"mood":"upbeat","lines":[{"say":"...","cap":"..."}]}`. 5-8 short lines written the way a person talks (contractions, "Okay...", "Why?", "Like, actual cubes!"; no textbook phrasing). Line 1 is the hook. Last line: "Follow for more Stick Facts!". `say` = spoken text (numbers/years as words); `cap` = caption text with digits, and wrap 1-3 key words in `*stars*` to make them yellow. `mood`: `upbeat` (default), `chill` or `mystery`.
- **Voice**: `python3 ../tools/voice.py` -> `voice.wav` + `timing.json` (line + word times + mouth envelope). It uses the natural voice (reference `engine/voices/ref_puck.wav`) and falls back to Kokoro by itself.
- **Scene** `scene.html` using `../lib.js`. Required v2 features (see `engine/otters_v2/scene.html`):
  - `const CAM=cam(t,{focus:[[start,x,y,zoom,end]],shake:[[time,strength]]})`; wrap all the drawing in `<g transform="${CAM}"><g filter="url(#boil)">...</g></g>` and put `${boilDefs(t)}` in `<defs>`. Keep the STICK FACTS pill, `captions(t)` and `progressBar(t)` outside the camera group.
  - Pass `t` to every `stick({...,t})` so it lip-syncs and blinks (mouth `smile` becomes talking while the voice speaks).
  - Something should move or change every 2-3 seconds: props popping in, the narrator reacting (pose/face changes), a camera focus on the key object, a shake on the big reveal. Reuse helpers from `engine/octopus`, `engine/war`, `engine/otters_v2` (tag, bigText, clock, heart, otter...). House style: white-grey background, black line art, mustard-yellow `#F2B705`, "FOLLOW FOR MORE" ending with a wave. Keep zooms gentle (<= 1.06) so nothing important leaves the frame.
- **Sound**: write `cues.json` with sound effects at the moments things appear: `[[time,"pop"|"whoosh"|"boing"|"ding"|"tick"|"swoosh_up"],...]` (times from `timing.json`; a whoosh into each new line is added automatically). Then `python3 ../tools/mix.py` -> `mix.wav` (voice + made-from-scratch music + effects; no copyrighted audio).
- Check stills (`STILLS=... node ../render.js stills`) and fix overlaps, then `node ../render.js video` and encode **with `mix.wav`**: `ffmpeg -framerate 30 -i fr/%05d.jpg -i mix.wav -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart out.mp4`. Do not commit `fr/`, stills, `lines/` or wav files.

## 4. Queue it
- Copy the mp4 to `videos/<slug>.mp4`. Slug: `YYYY-MM-DD-am-topic` / `YYYY-MM-DD-pm-topic`.
- Write `posts/<slug>.json` (format at the top of `uploader/post.py`): title (<= 100 chars, ends with `#shorts`), caption with 4-6 hashtags incl. `#stickfacts`, platforms `["youtube","instagram","tiktok"]`, `time` in UTC, `slot`.
- **Timing experiment** (owner wants the best times found by testing). Morning slots (UTC): 06, 08, 10. Night slots (UTC): 17, 19, 21. Owner is in UTC+2 (e.g. 06 UTC = 08:00 their time, 19 UTC = 21:00).
  - Until each slot has been used 4 times: rotate through the slots in order (look at earlier `posts/*.json` to see which were used).
  - After that: compare average YouTube views per slot in `posts/stats.json` (only videos at least 48 h old). Use the best morning and best night slot most days, but 1 day in 4 try another slot.
  - Add a random 0-20 minutes to the time.
- Append both videos to `docs/made.md` (date, slug, fact, slot) and commit + push to `main`. The GitHub Actions workflow posts them when due.

## 5. Report
TikTok: until TikTok audits the app, TikTok videos arrive in the owner's TikTok inbox as drafts and the owner posts them by hand. So always include each video's TikTok caption (ready to paste) and its queued time in the summary.

Finish with a short summary: the 2 facts, their queued times, and anything that failed (including posting errors in `posts/*.result.json`, e.g. missing keys or expired tokens, which the owner must fix).
