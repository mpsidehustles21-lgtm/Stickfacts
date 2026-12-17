# Connect TikTok to the uploader (one time, then wait for TikTok's review)

1. developers.tiktok.com -> Manage apps -> Connect an app. Add products **Login Kit** and **Content Posting API** (enable Direct Post). Scopes: `user.info.basic`, `video.publish`.
2. Submit the app for **audit**. Until TikTok approves it, API posts can only be private (Only me); the uploader then posts as "Only me" automatically.
3. Get a refresh token for the TogiTV account (authorization code flow). Ask Claude to walk you through this step when you get there.
4. GitHub repo secrets: `TT_CLIENT_KEY`, `TT_CLIENT_SECRET`, `TT_REFRESH_TOKEN`.
