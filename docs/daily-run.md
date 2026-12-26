# Daily run (for the scheduled Claude session)

The channel owner asked for this: **make 3 new Shorts every day (early morning, late morning, afternoon) plus 1 long-form video every week, any kind of fact, be creative, experiment with posting times, and grow the channel.** (3 a day + weekly long-form: owner's decision 2026-12-19, for the monetisation deadline in `docs/growth-plan.md`.) Posting to YouTube/TikTok/Instagram at the queued time is already approved; nothing needs confirming each day.

## 0. Already made?
- Videos are sometimes made days ahead (e.g. 26-31 Dec were made on 25 Dec). If `posts/<today>-*.json` already holds today's 3 Shorts (and, on Saturdays, the long-form), don't make new ones: check yesterday's `*.result.json` for posting errors, update stats, and send the owner the summary (with the TikTok captions from those posts).

## 1. Set up (fresh container)
- Repository: `Rosehood-Industries-techdev/Stickfacts` (attach with push access, clone to `/home/user/stickfacts-repo`).
- Voice + tools: run `bash engine/tools/setup.sh` (natural voice Chatterbox Turbo in `/home/user/cbenv`, Kokoro fallback; the background generator it also installs is no longer needed for videos; ~10-15 min). Needs Hugging Face access, which this environment allows. Use `HF_HUB_DISABLE_XET=1` for any Hugging Face download.
- Rendering: Playwright + Chromium are pre-installed; `ffmpeg` too.

## 2. Pick 3 facts (2 "wow" + 1 useful)
- Read `docs/made.md` (never repeat a topic) and `docs/ideas.md` (backlog; you may add new ideas). If its **Next up** section lists ideas for today, make exactly those and remove them from the list.
- Mix categories across days: animals, space, human body, history, food, geography, science, technology, weird laws, record-breakers, everyday objects.
- Only facts that are true and well-sourced. Check each one (web search if available). Prefer surprising, visual, "wait, what?" facts; avoid gore, tragedy played for laughs, politics, and medical advice.
- Read `docs/growth-plan.md` (the owner's goal: monetise as fast as possible) and follow its rules and current phase.
- Read `posts/stats.json` (YouTube views/likes/comments and Instagram likes/comments, plus Instagram views once allowed; refreshed every 3 hours by the uploader) and add any new lessons to `docs/insights.md`.
- Read `docs/insights.md` (what has done best so far) and lean toward those kinds of facts and visuals, while still mixing topics. Add new lessons to it when the owner reports numbers or stats change.
- Look at `posts/stats.json` (YouTube views per video) once it exists: make more of the kinds of topics that get the most views.

## 3. Make each video (20-35 s, 9:16): PERMANENT "v6 living doodle" style (owner, 2026-12-19, upgraded 2026-12-20)
**Read `docs/style-guide.md` first and follow it exactly.** Copy `engine/v6-test-owls/` as the template (scene.html uses `engine/lib5.js` + `engine/lib6.js`: `guy6`, `poseAt6`, `cam6`, `layer6`, `grade6`, `tag6`...). Every character uses `guy6` so nobody stands still; every scene has parallax layers and camera moves.
- **Script** `script.json`: `{"mood":"chill"|"upbeat"|"mystery","music_vol":0.10,"lines":[{"say":"...","cap":"..."}]}`. 6-9 lines written like a real person talking: informal, a bit sarcastic/dry, a joke or two, rhetorical questions, "..." for beats. Line 1 is the hook. Last line ends "Follow for more Stick Facts!". 1-3 emotion tags in `say` where natural (`[sarcastic]`, `[chuckle]`, `[sigh]`, `[surprised]`, `[gasp]`, `[laugh]`). `say` = spoken (numbers as words); `cap` = short caption with digits, 1-3 key words in `*stars*` (yellow highlighter).
- **Captions must match the spoken words** (word timing is spread over the caption words, so a shortened caption drifts out of sync): write "cap" as the "say" text without tags, starring key words, or run `python3 ../tools/capsync.py` (keeps old stars), then star spelled-out numbers by hand. After changing captions only, `REUSE_LINES=1 python3 ../tools/voice.py` rebuilds timing in seconds. Scenes can look words up by text: `WF(line,"word")` (see `engine/2026-12-20-pm-sharks-trees/scene.html`).
- **Voice (owner, 2026-12-24: voice D from 25 Dec)**: `python3 ../tools/voice.py` -> `voice.wav` + `timing.json`. Default is voice D, the "British storyteller" (standard Chatterbox, ref `engine/voices/ref_storyteller.wav`, exaggeration 0.75, cfg 0.4: a history-channel narrator with young hype). Emotion tags are stripped for this voice, so put the energy in the wording and punctuation. Old puck voice only with `"cb":"turbo"`. Takes ~1 min per line on CPU. If it runs over ~35 s, tighten the script.
- **Cross-promotion (owner, 2026-12-20)**: every caption (IG/TikTok/YouTube) ends with "Follow for more Stick Facts! More on YouTube: The Stick Fact TV (link in bio)". The owner has put the YouTube link in the TikTok and Instagram bios.
- **Follow ask (2026-12-20, only 3 subs from 4,100 views)**: the last line of every Short is a spoken follow ask tied to the next fact (e.g. "Follow, tomorrow's fact is even weirder"), with the narrator pointing at the follow button. Build series where it fits ("Facts that sound fake #1, #2...") so following makes sense.
- **Hook rule (2026-12-20, from retention data: 56% swiped away on the best Short)**: the first second must show the strangest visual AND say the fact itself (no "did you know", no intro). Title text on screen from frame 1. End on a line that leads back into the opening so the Short loops. Vary titles; don't always use the "X Did Y?!" pattern.
- **Follower rules (owner, 2026-12-22: views up to 400-1,100 per Short but only 6 YT subs, 0 TikTok/IG followers)**:
  1. Numbered series: every Short shows a small "STICK FACT #N" badge from frame 1 and the title starts "Stick Fact #N:" (N = running count; keep it in docs/made.md). A numbered profile looks like a collection worth following.
  2. One two-parter a day: the early Short ends on a real cliffhanger ("...but that's not the weird part. Part 2 at 4 pm, follow so you don't miss it"), the afternoon Short is Part 2 and opens with a 2-second recap. Captions say "Part 1/2" and "Part 2/2".
  3. Spoken comment prompt before the follow ask: a simple either/or question ("Would you swim sideways or fight it? Comment.") so people comment, which pushes reach.
  4. The follow ask gives a reason ("Follow for a weird fact every morning"), never just "follow for more".
- **View rules (stats 2026-12-23: wow facts 740-1,110 YT views, plain money tips 450; TikTok flat at 120-190 with 0 shares ever; long-form 21 views)**:
  1. Write useful facts as a surprise: lead with the result or a number, not the tip's name (e.g. "Your money doubles without you doing anything", not "The Rule of 72").
  2. Titles: a short claim with a number or a twist that people want to check, max ~50 characters, at most one emoji.
  3. Share prompt instead of a generic line at the end: "Send this to someone who..." tied to the fact (TikTok and Instagram push videos that get shared).
  4. Aim for 20-28 s; cut any line that doesn't add to the hook or the payoff.
  5. TikTok captions: 1-2 short sentences + question + cross-promo line + 3-4 hashtags (no long paragraph).
- **First-frame rules (YouTube 28 days, 2026-12-23: 56.4% swiped away, 43.6% stayed)**:
  1. Frame 0 must be sharp: the first shot never whip-blurs in (fixed in lib7.js `run7`; check frame 0 in the contact sheet).
  2. Frame 0 shows the fact's payoff picture, not a set-up (the black blade and the birds, not white blades; the diver at the bottom, not the boat on top).
  3. Main character big and close in the first shot (at least a third of the frame height), with motion from frame 0.
  4. Voice and a sound effect start at 0.0 s; no silent lead-in.
- **Viral-channel rules (YouTube API scan 2026-12-24, research/yt_scan.json: 216 top animated fact/stick Shorts)**. The big ones (Hoodie Guy 2.5M subs in 19 months, Health Manager 764K, FactPaw 580K, FactoHolic 24M) share:
  1. One subject, 3-5 escalating weird facts in one Short (not one fact), the weirdest last. E.g. "Platypuses are weird...": venom, glows under UV, no stomach, lays eggs.
  2. An emotional angle in the title: weird / disturbing / depressing / sad / "is an alien". Title formula: "[Animal] Are Disturbing...", "Why [Animal] Is Weird...", "Animals With Depressing Love Lives", "What Really Happens When You...". No #shorts clutter in the visible title.
  3. A recurring character things happen TO (Health Manager's unlucky hero). Ours: the sceptic with glasses is the unlucky one who tries everything.
  4. Body "Why..." questions do huge numbers ("Why does food go up your nose?"): use these as the useful/health slot.
  5. Daily, consistent volume; like rate 2-3% (ours ~1%), comments in the thousands come from dark or relatable takes.
- **LENGTH TEST (owner go-ahead 2026-12-24: "if you have to break rules to test, if it doesn't work revert, if it works keep")**: from Fri 25 Dec to Thu 31 Dec, the daily weird-animal Short is 40-50 s (3-5 escalating facts); the other 2 Shorts stay 20-35 s. On Fri 1 Jan compare YouTube views per Short (at 48 h), "stayed to watch" and likes/view for the long vs short ones. Long ones clearly better (more views and not a lower like rate) = keep 40-50 s for list Shorts and update this rule; otherwise revert to 20-35 s. Report the result to the owner either way. Log each test Short in docs/made.md with "(length test)".
- **HYPE STYLE (owner, 2026-12-24, from the platypus sample `engine/sample-hype-platypus/`, copy its `slam()`, `flash()`, `punch()` and `txt()` helpers)**: numbered facts slam in as a big red "#N" badge with a white flash and a punch zoom on the key words; big screen-space text for every fact (kept in the `scr` layer so the camera never crops it); bigger reactions from the sceptic; music mood "upbeat" at 0.11; the strangest picture in frame 0 and the end loops back to it.
- **No AI backgrounds** any more (`tools/bg.py` is retired for videos): everything is drawn in SVG on paper.
- **Scene** `scene.html` (fonts @font-face + `../lib.js` + `../lib5.js` + `../lib6.js`): one shot function per line (or per beat), listed in `SHOTS` with hard cuts and a slow push/pan; `doodleDefs(t)`, `paper()`, drawing inside `<g filter="url(#ink)">`, then `hook()` title on frame 1 and the last 0.5 s (loop), `brand5()`, `caps5(t,1720)`, `progress5(t)`. Characters act out every line (`guy()` with `poseAt`, `legs`, faces); props, arrows, labels (`ink()`), monster, money, calendars, signs. Use word times `T.segs[i].words[j][1]` to land actions on the spoken word.
- **Sound**: `cues.json` with effects on every action/joke (pop, whoosh, boing, ding, tick, thud, chomp, cash, scribble, slide_up, slide_down, sparkle); `python3 ../tools/mix.py` -> `mix.wav`.
- Check stills (`STILLS=... node ../render.js stills`, make a contact sheet and look at it) and fix overlaps; then `node ../render.js video` and encode **with `mix.wav`**: `ffmpeg -framerate 30 -i fr/%05d.jpg -i mix.wav -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart out.mp4`. Do not commit `fr/`, stills, `lines/` or wav files.
- Long-form videos use the same style and cast in 16:9 (VW=1920 VH=1080).

## 3b. Weekly long-form video (every Saturday run)
- On **Saturdays**, besides the 3 Shorts, make one 16:9 long-form video, **8-10 min** (longer = more watch hours), v6 living-doodle style, same cast and voice. Theme it (e.g. "20 Money Facts That Sound Fake", "15 History Facts Your Teacher Skipped"), with a chapter per fact, a strong 15-second intro hook and a "which one surprised you most?" ending.
- Reference for the 16:9 structure (chapters, counter, pauses): `engine/long-2026-12-20-20-facts/`; redraw it with `lib5.js` + `lib6.js` helpers.
- Also make a 1280x720 thumbnail (big handwritten title + narrator reacting), `"long": true`, `"thumbnail"`, platforms `["youtube"]`, description with chapters; queue it for Saturday 14:30 UTC (16:30 owner time).
- Commit the mp4 even if it is large (keep it under 95 MB: re-encode with a lower crf/maxrate if needed).

## 4. Queue it
- Copy the mp4 to `videos/<slug>.mp4`. Slug: `YYYY-MM-DD-am-topic` / `YYYY-MM-DD-pm-topic`.
- Write `posts/<slug>.json` (format at the top of `uploader/post.py`): title (<= 100 chars, ends with `#shorts`), caption with 4-6 hashtags incl. `#stickfacts`, platforms `["youtube","instagram","tiktok"]`, `time` in UTC, `slot`.
- **Timing experiment** (owner wants the best times found by testing). Owner's windows (set 2026-12-19, owner time UTC+2): early 05-07, late morning 10-12, afternoon 15-18. In UTC: early slots 03, 04 (post by 05:00 UTC); late-morning slots 08, 09; afternoon slots 13, 14, 15. One Short in each window every day. (The daily run starts 00:41 UTC so the early Short is ready in time: make it first.) Owner is in UTC+2 (e.g. 06 UTC = 08:00 their time, 19 UTC = 21:00).
  - **Spacing rule (owner, 2026-12-20, from 2026-12-21): the 3 Shorts must be 5-6 hours apart.** Pick the early time E between 03:00 and 04:30 UTC, then late morning = E + 5 to 6 h, afternoon = late morning + 5 to 6 h (e.g. 03:40, 09:10, 14:40 UTC). All three stay inside the owner's windows. Experiment by moving E and the gaps within these limits.
  - Until each slot has been used 4 times: rotate through the slots in order (look at earlier `posts/*.json` to see which were used).
  - After that: compare average YouTube views per slot in `posts/stats.json` (only videos at least 48 h old). Use the best slot in each window most days, but 1 day in 4 try another slot.
  - Add a random 0-20 minutes to the time.
- GitHub's scheduled uploader check often runs 30-60+ minutes late. So after queueing, schedule a message to this session (send_later) for 2 minutes after each post time; when it arrives, if that post has no `.result.json` yet, start the uploader by committing a small change to its `posts/*.json` (e.g. a `note` field) and pushing.
- Append all videos to `docs/made.md` (date, slug, fact, slot) and commit + push to `main`. The GitHub Actions workflow posts them when due.

## 5. Report
TikTok: until TikTok audits the app, TikTok videos arrive in the owner's TikTok inbox as drafts and the owner posts them by hand. So always include each video's TikTok caption (ready to paste) and its queued time in the summary.

Finish with a short summary: the 3 facts (and the long-form on Saturdays), their queued times, progress toward the deadline goal (subscribers, 90-day Shorts views, long-form watch hours), and anything that failed (including posting errors in `posts/*.result.json`, e.g. missing keys or expired tokens, which the owner must fix).
