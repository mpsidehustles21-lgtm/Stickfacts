# Daily run (for the scheduled Claude session)

The channel owner asked for this: **make 2 new videos every day, any kind of fact, be creative, queue one for the morning and one for the night, experiment with posting times, and grow the channel.** Posting to YouTube/TikTok/Instagram at the queued time is already approved; nothing needs confirming each day.

## 1. Set up (fresh container)
- Repository: `mpsidehustles21-lgtm/Stickfacts` (attach with push access, clone to `/home/user/stickfacts-repo`).
- Voice, backgrounds + tools: run `bash engine/tools/setup.sh` (natural voice Chatterbox Turbo in `/home/user/cbenv`, Kokoro fallback, and the free local background generator in `/home/user/imgenv`; ~10-15 min). Needs Hugging Face access, which this environment allows. Use `HF_HUB_DISABLE_XET=1` for any Hugging Face download.
- Rendering: Playwright + Chromium are pre-installed; `ffmpeg` too.

## 2. Pick 2 facts
- Read `docs/made.md` (never repeat a topic) and `docs/ideas.md` (backlog; you may add new ideas). If its **Next up** section lists ideas for today, make exactly those and remove them from the list.
- Mix categories across days: animals, space, human body, history, food, geography, science, technology, weird laws, record-breakers, everyday objects.
- Only facts that are true and well-sourced. Check each one (web search if available). Prefer surprising, visual, "wait, what?" facts; avoid gore, tragedy played for laughs, politics, and medical advice.
- Read `docs/growth-plan.md` (the owner's goal: monetise as fast as possible) and follow its rules and current phase.
- Read `posts/stats.json` (YouTube views/likes/comments and Instagram likes/comments, plus Instagram views once allowed; refreshed every 3 hours by the uploader) and add any new lessons to `docs/insights.md`.
- Read `docs/insights.md` (what has done best so far) and lean toward those kinds of facts and visuals, while still mixing topics. Add new lessons to it when the owner reports numbers or stats change.
- Look at `posts/stats.json` (YouTube views per video) once it exists: make more of the kinds of topics that get the most views.

## 3. Make each video (25-35 s, 9:16) — "v4" style, approved by the owner 2026-12-18
Work in `engine/<slug>/`. Reference examples: `engine/2026-12-18-am-cleopatra/` (timeline + background switch) and `engine/otters_v4/`. Copy their structure. The owner's reference look: painted cartoon backgrounds, big shaded stick-figure heads, characters framed from the knees up, lots of reactions.
- **Script** `script.json`: `{"mood":"upbeat"|"chill"|"mystery","lines":[{"say":"...","cap":"..."}]}`. 5-8 short lines written the way a person talks (contractions, "Okay...", "Why?", "Like, actual cubes!"; no textbook phrasing). Line 1 is the hook. Last line: "Follow for more Stick Facts!". `say` = spoken text (numbers/years as words); `cap` = caption text with digits; wrap 1-3 key words in `*stars*` to make them yellow.
- **Voice**: `python3 ../tools/voice.py` -> `voice.wav` + `timing.json` (natural voice, Kokoro fallback).
- **Backgrounds** (free, ~40 s each): 1-3 per video that fit the fact, e.g. `HF_HUB_DISABLE_XET=1 /home/user/imgenv/bin/python ../tools/bg.py bg_main.png "cartoon desert landscape, three pyramids on the horizon, ..." 11`. Describe a simple place with no people. Look at each one; if it has odd objects, people or a realistic look, try another seed and pick the best. Commit the chosen PNGs with the scene.
- **Scene** `scene.html` using `../lib.js`. Required:
  - In `<defs>`: `${boilDefs(t)}${headDefs()}`. Background inside the camera group, scaled up so camera moves never show an edge: `` `<g transform="translate(540 960) scale(1.22) translate(-540 -960)">`+bgImage("bg_main.png",.03)+`</g>` ``. Cross-fade to a second background with an opacity group when the story moves somewhere else.
  - Camera: `cam(t,{focus:[[start,540,930,1.02,end]],shake:[[time,strength]]})`. Zoom only (keep x = 540), zoom <= 1.03, so nothing gets cropped.
  - Two characters, framed from the knees up: narrator `actor({x:200,ground:2060,...,t,cap:Y,hs:1.2,shade:true,hands:true},jumps)` scaled .95 on the left; the sceptic `actor({x:890,ground:2080,...,t,talk:false,glasses:true,tuft:true,hs:1.2,shade:true,hands:true},jumps)` scaled .88 on the right. Use `poseAt(t,[[time,"pose"],...])` (point, pointUp, up, shrug, think, facepalm, crossed, hips, wave, present) and face changes; pass `t` so the narrator lip-syncs and both blink.
  - The sceptic reacts every few seconds: `bubble()` ("WAIT, WHAT?!", "WHY?", "NO WAY!"), `exclaim()`, `sweat()`, `stars()`, jumps. Bubbles go above their head (y ~1010-1080).
  - The fact itself is shown in the upper-middle area (y 250-1000): icons, a timeline, a counter, a comparison, a magnifier... on a semi-transparent white panel if the background is busy. Something new appears every 2-3 seconds.
  - Hook: frame 1 already shows a big 2-line title (white + yellow, thick black outline) over the finished picture; the end returns to the same picture and title so the video loops. `vignette()` after the camera group; then the STICK FACTS pill, `captions(t)` and `progressBar(t)`.
- **Sound**: write `cues.json` with sound effects at the moments things appear: `[[time,"pop"|"whoosh"|"boing"|"ding"|"tick"|"swoosh_up"],...]` (times from `timing.json`; a whoosh into each new line is added automatically). Then `python3 ../tools/mix.py` -> `mix.wav` (voice + made-from-scratch music + effects; no copyrighted audio).
- Check stills (`STILLS=... node ../render.js stills`) and fix overlaps, then `node ../render.js video` and encode **with `mix.wav`**: `ffmpeg -framerate 30 -i fr/%05d.jpg -i mix.wav -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart out.mp4`. Do not commit `fr/`, stills, `lines/` or wav files.

## 4. Queue it
- Copy the mp4 to `videos/<slug>.mp4`. Slug: `YYYY-MM-DD-am-topic` / `YYYY-MM-DD-pm-topic`.
- Write `posts/<slug>.json` (format at the top of `uploader/post.py`): title (<= 100 chars, ends with `#shorts`), caption with 4-6 hashtags incl. `#stickfacts`, platforms `["youtube","instagram","tiktok"]`, `time` in UTC, `slot`.
- **Timing experiment** (owner wants the best times found by testing). Morning slots (UTC): 06, 08, 10. Night slots (UTC): 17, 19, 21. Owner is in UTC+2 (e.g. 06 UTC = 08:00 their time, 19 UTC = 21:00).
  - Until each slot has been used 4 times: rotate through the slots in order (look at earlier `posts/*.json` to see which were used).
  - After that: compare average YouTube views per slot in `posts/stats.json` (only videos at least 48 h old). Use the best morning and best night slot most days, but 1 day in 4 try another slot.
  - Add a random 0-20 minutes to the time.
- GitHub's scheduled uploader check often runs 30-60+ minutes late. So after queueing, schedule a message to this session (send_later) for 2 minutes after each post time; when it arrives, if that post has no `.result.json` yet, start the uploader by committing a small change to its `posts/*.json` (e.g. a `note` field) and pushing.
- Append both videos to `docs/made.md` (date, slug, fact, slot) and commit + push to `main`. The GitHub Actions workflow posts them when due.

## 5. Report
TikTok: until TikTok audits the app, TikTok videos arrive in the owner's TikTok inbox as drafts and the owner posts them by hand. So always include each video's TikTok caption (ready to paste) and its queued time in the summary.

Finish with a short summary: the 2 facts, their queued times, and anything that failed (including posting errors in `posts/*.result.json`, e.g. missing keys or expired tokens, which the owner must fix).
