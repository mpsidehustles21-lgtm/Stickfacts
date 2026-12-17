"""Print TikTok processing status for every TikTok publish_id in posts/*.result.json (no secrets printed)."""
import glob, json, sys
sys.path.insert(0, "uploader")
import post
tok = post.tiktok_token()
u = post.http("GET", "https://open.tiktokapis.com/v2/user/info/?fields=display_name,avatar_url",
              headers={"Authorization": f"Bearer {tok}"})
print("TTUSER", u.get("data", {}).get("user", {}).get("display_name"))
for rf in glob.glob("posts/*.result.json"):
    tt = json.load(open(rf)).get("tiktok", {})
    if tt.get("publish_id"):
        r = post.http("POST", "https://open.tiktokapis.com/v2/post/publish/status/fetch/", {"publish_id": tt["publish_id"]},
                      {"Authorization": f"Bearer {tok}", "Content-Type": "application/json; charset=UTF-8"})
        print("TTSTATUS", rf, json.dumps(r))
