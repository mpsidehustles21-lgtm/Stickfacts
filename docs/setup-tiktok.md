# TikTok connection

Account: **TheStickFactTv** (@thestickfact_tv), through the TikTok developer app (sandbox, not audited yet), so uploads arrive as **inbox drafts** that the owner posts by hand.

TikTok replaces its login token whenever it is used. The uploader writes the newest one back into the `TT_REFRESH_TOKEN` repository secret, which needs the `GH_SECRETS_PAT` secret below.

## One-time: let the uploader update its own TikTok secret
1. github.com -> profile picture -> **Settings -> Developer settings -> Personal access tokens -> Fine-grained tokens -> Generate new token**.
2. Name `stickfacts secrets`, expiration up to 1 year, **Repository access: Only select repositories -> Stickfacts**.
3. **Permissions -> Repository permissions -> Secrets: Read and write**. Nothing else. Generate, copy it.
4. Repo **Settings -> Secrets and variables -> Actions -> New repository secret**: name `GH_SECRETS_PAT`, paste. Don't share it in chat.

## Reconnect TikTok (works from a phone)
1. Open https://mpsidehustles21-lgtm.github.io/Stickfacts/ , paste the sandbox **Client key**, tap **Sign in with TikTok**, log in as TheStickFactTv and allow.
2. Tap **Copy code**.
3. Open https://github.com/mpsidehustles21-lgtm/Stickfacts/actions/workflows/tiktok-connect.yml -> **Run workflow** -> paste the code -> **Run workflow** (within a few minutes; codes work once).
4. The run shows "TikTok connected: TheStickFactTv" when it worked.
