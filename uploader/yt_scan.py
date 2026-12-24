# Public YouTube search scan: top stick-figure / fact Shorts and their channels -> research/yt_scan.json
import json, os, urllib.parse, urllib.request
K = os.environ["YT_API_KEY"]
def api(path, **p):
    p["key"] = K
    return json.load(urllib.request.urlopen("https://www.googleapis.com/youtube/v3/" + path + "?" + urllib.parse.urlencode(p)))
Q = ["stick figure facts", "stickman facts shorts", "stick figure animation story", "stickman explains",
     "weird animal facts animated", "fun facts animation shorts"]
ids, seen = {}, set()
for q in Q:
    for after in ("2026-06-01T00:00:00Z", "2025-01-01T00:00:00Z"):
        r = api("search", part="snippet", q=q, type="video", order="viewCount", maxResults=25, publishedAfter=after, videoDuration="short")
        for it in r.get("items", []):
            v = it["id"]["videoId"]
            if v not in ids: ids[v] = q
vids = list(ids); out = []
for i in range(0, len(vids), 50):
    r = api("videos", part="snippet,statistics,contentDetails", id=",".join(vids[i:i+50]))
    for it in r["items"]:
        s, st = it["snippet"], it["statistics"]
        out.append({"id": it["id"], "q": ids[it["id"]], "title": s["title"], "channel": s["channelTitle"], "channelId": s["channelId"],
                    "published": s["publishedAt"][:10], "duration": it["contentDetails"]["duration"], "views": int(st.get("viewCount", 0)),
                    "likes": int(st.get("likeCount", 0)), "comments": int(st.get("commentCount", 0)), "tags": s.get("tags", [])[:12],
                    "desc": s.get("description", "")[:300]})
chs = list({o["channelId"] for o in out}); cinfo = {}
for i in range(0, len(chs), 50):
    r = api("channels", part="snippet,statistics", id=",".join(chs[i:i+50]))
    for it in r["items"]:
        cinfo[it["id"]] = {"title": it["snippet"]["title"], "subs": int(it["statistics"].get("subscriberCount", 0)), "videos": int(it["statistics"].get("videoCount", 0)),
                           "views": int(it["statistics"].get("viewCount", 0)), "created": it["snippet"]["publishedAt"][:10], "desc": it["snippet"].get("description", "")[:200]}
out.sort(key=lambda o: -o["views"])
os.makedirs("research", exist_ok=True)
json.dump({"videos": out, "channels": cinfo}, open("research/yt_scan.json", "w"), indent=1, ensure_ascii=False)
print(len(out), "videos,", len(cinfo), "channels")
