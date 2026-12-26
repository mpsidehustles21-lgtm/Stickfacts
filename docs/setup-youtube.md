# Connect YouTube to the uploader (one time, ~20 min)

You'll create a free Google Cloud project, get 3 keys, and save them as GitHub secrets.

## A. Google Cloud project
1. Go to console.cloud.google.com and sign in with the Google account that owns **The Stick Fact TV**.
2. Create a project called `stickfacts-uploader`.
3. APIs & Services -> Library -> search **YouTube Data API v3** -> Enable.
4. APIs & Services -> OAuth consent screen (Google Auth Platform):
   - User type **External**, app name `Stick Facts Uploader`, your email as support and developer contact.
   - Audience/Test users: add your own Google account.
   - Then **Publish app** (status "In production"). Important: in "Testing" mode the key stops working after 7 days. You don't need Google's verification for your own use; you'll just see an "unverified app" warning when signing in, which you can continue past (Advanced -> Go to app).
5. APIs & Services -> Credentials -> Create credentials -> **OAuth client ID** -> type **Web application**.
   - Authorised redirect URI: `https://developers.google.com/oauthplayground`
   - Copy the **Client ID** and **Client secret**.

## B. Get the refresh token (works on a phone)
1. Open developers.google.com/oauthplayground
2. Gear icon (top right) -> tick **Use your own OAuth credentials** -> paste Client ID and Client secret.
3. In "Input your own scopes" paste:
   `https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube.readonly`
   -> **Authorize APIs** -> pick the channel's account -> allow.
4. **Exchange authorization code for tokens** -> copy the **Refresh token**.

## C. Save them in GitHub
github.com/Rosehood-Industries-techdev/StickFacts -> Settings -> Secrets and variables -> Actions -> **New repository secret**, three times:
- `YT_CLIENT_ID`
- `YT_CLIENT_SECRET`
- `YT_REFRESH_TOKEN`

Never paste these keys into a chat.

## D. Public videos: YouTube's API audit
Google makes videos uploaded by **unaudited** API projects **private** (only you can see them). To post publicly, submit the free "YouTube API Services - Audit and Quota Extension" form (search for it on Google; it's on support.google.com/youtube). Say it's a personal tool that uploads your own channel's videos. Approval can take a few weeks. Until then, uploads land as private and you can switch them to public in the YouTube Studio app with two taps.
