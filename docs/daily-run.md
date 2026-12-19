# Daily run (for the scheduled Claude session)

The channel owner asked for this: **make 2 new videos every day, any kind of fact, be creative, queue one for the morning and one for the night, experiment with posting times, and grow the channel.** Posting to YouTube/TikTok/Instagram at the queued time is already approved; nothing needs confirming each day.

## 1. Set up (fresh container)
- Repository: `mpsidehustles21-lgtm/Stickfacts` (attach with push access, clone to `/home/user/stickfacts-repo`).
- Voice + tools: run `bash engine/tools/setup.sh` (natural voice Chatterbox Turbo in `/home/user/cbenv`, Kokoro fallback; the background generator it also installs is no longer needed for videos; ~10-15 min). Needs Hugging Face access, which this environment allows. Use `HF_HUB_DISABLE_XET=1` for any Hugging Face download.
- Rendering: Playwright + Chromium are pre-installed; `ffmpeg` too.

## 2. Pick 2 facts
- Read `docs/made.md` (never repeat a topic) and `docs/ideas.md` (backlog; you may add new ideas). If its **Next up** section lists ideas for today, make exactly those and remove them from the list.
- Mix categories across days: animals, space, human body, history, food, geography, science, technology, weird laws, record-breakers, everyday objects.
- Only facts that are true and well-sourced. Check each one (web search if available). Prefer surprising, visual, "wait, what?" facts; avoid gore, tragedy played for laughs, politics, and medical advice.
- Read `docs/growth-plan.md` (the owner's goal: monetise as fast as possible) and follow its rules and current phase.
- Read `posts/stats.json` (YouTube views/likes/comments and Instagram likes/comments, plus Instagram views once allowed; refreshed every 3 hours by the uploader) and add any new lessons to `docs/insights.md`.
- Read `docs/insights.md` (what has done best so far) and lean toward those kinds of facts and visuals, while still mixing topics. Add new lessons to it when the owner reports numbers or stats change.
- Look at `posts/stats.json` (YouTube views per video) once it exists: make more of the kinds of topics that get the most views.

## 3. Make each video (25-40 s, 9:16): PERMANENT "v5 doodle" style, set by the owner 2026-12-19
**Read `docs/style-guide.md` first and follow it exactly.** Copy `engine/v5-debt-trap/` as the template (scene.html uses every helper in `engine/lib5.js`).
- **Script** `script.json`: `{"mood":"chill"|"upbeat"|"mystery","music_vol":0.10,"lines":[{"say":"...","cap":"..."}]}`. 6-9 lines written like a real person talking: informal, a bit sarcastic/dry, a joke or two, rhetorical questions, "..." for beats. Line 1 is the hook. Last line ends "Follow for more Stick Facts!". 1-3 emotion tags in `say` where natural (`[sarcastic]`, `[chuckle]`, `[sigh]`, `[surprised]`, `[gasp]`, `[laugh]`). `say` = spoken (numbers as words); `cap` = short caption with digits, 1-3 key words in `*stars*` (yellow highlighter).
- **Voice**: `python3 ../tools/voice.py` -> `voice.wav` + `timing.json` (Chatterbox with the owner's chosen puck voice; Kokoro fallback strips the tags). Takes ~1 min per line on CPU. If it runs over ~42 s, tighten the script.
- **No AI backgrounds** any more (`tools/bg.py` is retired for videos): everything is drawn in SVG on paper.
- **Scene** `scene.html` (fonts @font-face + `../lib.js` + `../lib5.js`): one shot function per line (or per beat), listed in `SHOTS` with hard cuts and a slow push/pan; `doodleDefs(t)`, `paper()`, drawing inside `<g filter="url(#ink)">`, then `hook()` title on frame 1 and the last 0.5 s (loop), `brand5()`, `caps5(t,1720)`, `progress5(t)`. Characters act out every line (`guy()` with `poseAt`, `legs`, faces); props, arrows, labels (`ink()`), monster, money, calendars, signs. Use word times `T.segs[i].words[j][1]` to land actions on the spoken word.
- **Sound**: `cues.json` with effects on every action/joke (pop, whoosh, boing, ding, tick, thud, chomp, cash, scribble, slide_up, slide_down, sparkle); `python3 ../tools/mix.py` -> `mix.wav`.
- Check stills (`STILLS=... node ../render.js stills`, make a contact sheet and look at it) and fix overlaps; then `node ../render.js video` and encode **with `mix.wav`**: `ffmpeg -framerate 30 -i fr/%05d.jpg -i mix.wav -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart out.mp4`. Do not commit `fr/`, stills, `lines/` or wav files.
- Long-form videos use the same style and cast in 16:9 (VW=1920 VH=1080).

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
