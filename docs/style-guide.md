# Stick Facts: PERMANENT video style ("v5 doodle"), set by the owner 2026-12-19

Applies to **every** video (Shorts and long-form), whatever the subject. Do not drift from it.

## Visual identity
- Simple, funny, **hand-drawn stick-figure doodles** on plain paper (`paper()`), ink outlines with a gentle hand-drawn wobble (`filter="url(#ink)"`).
- Clean outlines, simple shapes, a few flat accent colours (brand yellow `Y`, `RED`, `GRN`, `BLU`, `PUR`). Handwritten fonts only (`Marker` for labels/captions, `Hand` for small notes) from `engine/fonts/` (open licences).
- Expressive faces, exaggerated poses, funny body language. Simple backgrounds and props (a floor line, a sign, a whiteboard, a calendar...).
- Visual exaggeration and jokes: a money monster, a mountain of bills, a guy ageing 19 years in 2 seconds, absurd little details.
- **Never**: realistic images, AI-generated pictures/backgrounds, photos, 3D, cinematic or painterly art, preschool-style cartoons. (The old v4 AI backgrounds are retired.)

## Recurring cast (keep identical in every video)
- **Narrator**: stick figure, round white head, dot eyes, **yellow cap** (`guy({who:"narrator"})`). Acts out what the voice says.
- **Sceptic**: stick figure with **round glasses + hair tuft** (`who:"sceptic"`). Visual reactions only (faces, signs, short doodle bubbles); never a second voice.
- Extras: plain stick figures (`who:"kid"` or none), the red **interest/problem monster** (`monster()`), when the story needs them.

## Animation
- Characters **act out** the narration: poses (`poseAt`), walking/running/jumping/sitting (`legs`), face changes on every beat.
- One idea per shot. **Hard cuts** between shots (`cam5(t,SHOTS)`), slow push-in or pan inside a shot, small camera shake on punchlines.
- Use diagrams, labels, arrows, maps, counters and whiteboards when they explain something. Something new on screen every 1–2 s; never a static slideshow.
- Hook: frame 1 shows a big handwritten 2-line title; the last half second returns to frame 1 so the video loops.
- Layout (9:16): brand pill top, action y 300–1400 (floor line ~1380), captions at y ~1720 (`caps5(t,1720)`), pencil progress bar at the bottom.

## Narration: a real person talking
- Write like you talk: informal, contractions, a little sarcastic and dry where it fits ("Great plan."), short jokes, rhetorical questions.
- Voice: Chatterbox Turbo with the cloned **puck** reference voice (`engine/voices/ref_puck.wav`), the owner's pick on 2026-12-19 and the default in `tools/cb_lines.py`. Do not switch voices. Use its emotion tags sparingly, 1–3 per video, where a person would really do it: `[sarcastic]`, `[chuckle]`, `[sigh]`, `[surprised]`, `[gasp]`, `[laugh]`, `[groan]`.
- Vary rhythm: mix long and short lines, use "..." for a natural beat, pauses between thoughts (voice.py varies the gaps), not after every sentence.
- Never: robotic or monotone delivery, advert voice, dramatic documentary voice, background chatter, extra character voices.

## Audio
- Music subtle (`"music_vol": 0.10` in script.json) and fitting the mood (`chill` for explainers, `upbeat` for fun facts, `mystery` for weird ones).
- Sound effects on actions, reactions and jokes (`cues.json`: pop, whoosh, boing, ding, tick, thud, chomp, cash, scribble, slide_up, slide_down, sparkle). The mixer ducks them under the voice; they must never cover a word.

## Final check before queueing
Funny? Clear? Does every shot show what's being said? Same characters and drawing style as the last video? Voice sounds like a person? If not, fix it before posting.

Reference video: `engine/v5-debt-trap/` (scene.html shows every helper in use). Helpers: `engine/lib5.js`.
