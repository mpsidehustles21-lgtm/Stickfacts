# Daily run (for the scheduled Claude session)

The channel owner asked for this: **make 2 new videos every day, any kind of fact, be creative, queue one for the morning and one for the night, experiment with posting times, and grow the channel.** Posting to YouTube/TikTok/Instagram at the queued time is already approved; nothing needs confirming each day.

## 1. Set up (fresh container)
- Repository: `mpsidehustles21-lgtm/Stickfacts` (attach with push access, clone to `/home/user/stickfacts-repo`).
- Voice: `pip install kokoro-onnx soundfile`, then download `kokoro-v1.0.onnx` and `voices-v1.0.bin` from `https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/` into `/home/user/kokoro`. Voice `am_puck`, speed 1.1 (the owner picked it on 2026-12-18; alternate lines at x1.08 speed and put ~0.18 s pauses between lines so it sounds less robotic).
- Rendering: Playwright + Chromium are pre-installed; `ffmpeg` too.

## 2. Pick 2 facts
- Read `docs/made.md` (never repeat a topic) and `docs/ideas.md` (backlog; you may add new ideas). If its **Next up** section lists ideas for today, make exactly those and remove them from the list.
- Mix categories across days: animals, space, human body, history, food, geography, science, technology, weird laws, record-breakers, everyday objects.
- Only facts that are true and well-sourced. Check each one (web search if available). Prefer surprising, visual, "wait, what?" facts; avoid gore, tragedy played for laughs, politics, and medical advice.
- Look at `posts/stats.json` (YouTube views per video) once it exists: make more of the kinds of topics that get the most views.

## 3. Make each video (25-35 s, 9:16)
- Script: 5-8 short lines, written the way a person talks (contractions, "Okay...", "Like, actual cubes!", short punchy sentences; no textbook phrasing). Line 1 is the hook (the surprising claim). Last line: "Follow for more Stick Facts!". Spell numbers/years as words in the voice text, but show digits in captions (see `engine/war` for the speak/caption split).
- Scene: `engine/<slug>/scene.html` using `../lib.js` (stick figure with faces, poses, sit, captions). Reuse helpers from `engine/octopus` and `engine/war` (tag, bigText, clock, heart, drop...). House style: white-grey background, black line art, mustard-yellow `#F2B705` accent, "STICK FACTS" pill at the top, pop-up captions at the bottom, "FOLLOW FOR MORE" ending with a wave.
- Check stills (`STILLS=... node ../render.js stills`) and fix overlaps before the full render (`node ../render.js video`), then encode with ffmpeg (see `engine/README.md`). Do not commit `fr/` frames or stills.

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
