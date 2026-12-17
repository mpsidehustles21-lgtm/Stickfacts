# Own uploader (Taisly replacement): plan

Goal: post finished videos from `videos/` to YouTube, Instagram and TikTok for free, without Taisly's post limit.

## How it works
A GitHub Actions workflow in this repository runs when a video and its post details (`posts/<name>.json`: title, caption, platforms, time) are pushed. It uploads the video to each platform with the platform's own API. Keys are kept in the repository's GitHub Secrets, never in files.

## Per platform

| Platform | API | Setup the owner does once | Limits |
|---|---|---|---|
| YouTube | YouTube Data API v3 (`videos.insert`) | Google Cloud project, enable the API, OAuth client (Desktop), one sign-in to get a refresh token, 3 secrets | Default quota 10,000 units/day; an upload costs about 1,600, so about 6 uploads/day. Videos from unverified API projects may be locked private until the project passes Google's audit. |
| Instagram | Instagram API with Instagram Login (Reels publishing) | Professional (Creator/Business) account, Meta developer app, add the account as a tester, long-lived token (refresh every 60 days; the workflow can do this) | 50 API posts per 24 h. Needs a public video URL (raw GitHub link works). |
| TikTok | Content Posting API (Direct Post) | TikTok developer app, Login Kit + Content Posting, app audit by TikTok | Until audited, posts can only be private (SELF_ONLY). Audit needed for public posts. |

## Build order
1. YouTube first (most value, no app review to start).
2. Instagram next (works for the owner's own account without full review).
3. TikTok: apply for the audit early because it takes time; until then post TikTok by hand or keep Taisly for TikTok only.
4. Then: a scheduler (cron in the workflow) so videos go out at set times, and a status log (`posts/<name>.result.json`).

## Notes
- Keep Taisly as a fallback until each platform works.
- Label AI-generated content where platforms require it (TikTok AIGC, YouTube altered/synthetic disclosure).
