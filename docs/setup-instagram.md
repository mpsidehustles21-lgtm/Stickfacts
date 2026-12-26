# Instagram connection (done 2026-12-17)

Connected through a Meta developer app ("Stick Facts Uploader") using **Instagram API with Unified login**:

1. Instagram account switched to a professional (Creator) account.
2. A Facebook account was needed to log in to developers.facebook.com.
3. The app needed a **business portfolio** ("Stick Facts") before the Unified login setup would open.
4. Redirect URL: `https://rosehood-industries-techdev.github.io/Stickfacts/`; configuration with a **system-user access token** (never expires), permissions `instagram_basic` + `instagram_content_publish`.
5. The Instagram account was added as **Instagram Tester** (App roles) and accepted the invite, then *Add account* -> *Generate token*.
6. GitHub repository secrets: `IG_USER_ID` (Instagram account ID) and `IG_ACCESS_TOKEN` (starts `EAA`).

The uploader uses `graph.facebook.com` for these tokens (`graph.instagram.com` for `IG...` tokens). Run the key check to see the `IGCHECK` line.
