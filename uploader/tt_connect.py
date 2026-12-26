"""Exchange a one-time TikTok sign-in code. Writes the refresh token to $RUNNER_TEMP (the workflow puts it into the
repository secret, then deletes the file). Prints only the TikTok account name."""
import os, sys
sys.path.insert(0, "uploader")
import post
r = post.http("POST", "https://open.tiktokapis.com/v2/oauth/token/", {
    "client_key": os.environ["TT_CLIENT_KEY"], "client_secret": os.environ["TT_CLIENT_SECRET"],
    "code": os.environ["TT_CODE"].strip(), "grant_type": "authorization_code",
    "redirect_uri": "https://rosehood-industries-techdev.github.io/Stickfacts/"})
if "refresh_token" not in r:
    sys.exit(f"TikTok sign-in failed: {r.get('error')} {r.get('error_description')} (codes work once, for a few minutes)")
with open(os.path.join(os.environ["RUNNER_TEMP"], "tt_new_refresh"), "w") as fh:
    fh.write(r["refresh_token"])
u = post.http("GET", "https://open.tiktokapis.com/v2/user/info/?fields=display_name",
              headers={"Authorization": f"Bearer {r['access_token']}"})
print("TikTok connected:", u.get("data", {}).get("user", {}).get("display_name"))
