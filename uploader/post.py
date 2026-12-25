"""Stick Facts uploader.

Posts queued videos (posts/*.json) whose time has come to YouTube, Instagram and TikTok,
using each platform's own API. Runs in GitHub Actions; keys come from repository secrets.
A platform whose keys are missing is skipped (the post stays queued for it).

Queue file (posts/<slug>.json):
{
  "video": "videos/<slug>.mp4",
  "title": "...",              # YouTube title, max 100 chars
  "caption": "...",            # description / caption with hashtags
  "tags": ["facts", "..."],
  "platforms": ["youtube", "instagram", "tiktok"],
  "time": "2026-12-18T07:00:00Z",   # post at or after this time (UTC)
  "slot": "07"                 # hour slot label, used for the timing experiment
}
Results are written to posts/<slug>.result.json.
"""
import json, os, sys, time, glob, datetime, urllib.request, urllib.parse, urllib.error

REPO = os.environ.get("GITHUB_REPOSITORY", "")
BRANCH = os.environ.get("GITHUB_REF_NAME", "main")
NOW = datetime.datetime.now(datetime.timezone.utc)


def log(*a):
    print(*a, flush=True)


def http(method, url, data=None, headers=None, raw=False, timeout=300):
    headers = dict(headers or {})
    body = None
    if data is not None:
        if isinstance(data, (bytes, bytearray)):
            body = data
        elif headers.get("Content-Type", "").startswith("application/json"):
            body = json.dumps(data).encode()
        else:
            body = urllib.parse.urlencode(data).encode()
            headers.setdefault("Content-Type", "application/x-www-form-urlencoded")
    req = urllib.request.Request(url, data=body, method=method, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            content = r.read()
            if raw:
                return r, content
            return json.loads(content or b"{}")
    except urllib.error.HTTPError as e:
        msg = e.read().decode(errors="replace")[:2000]
        raise RuntimeError(f"{method} {url.split('?')[0]} -> HTTP {e.code}: {msg}")


def env(*names):
    vals = [os.environ.get(n, "").strip() for n in names]
    return vals if all(vals) else None


# ---------------- YouTube ----------------
def youtube_token():
    k = env("YT_CLIENT_ID", "YT_CLIENT_SECRET", "YT_REFRESH_TOKEN")
    if not k:
        return None
    r = http("POST", "https://oauth2.googleapis.com/token", {
        "client_id": k[0], "client_secret": k[1], "refresh_token": k[2], "grant_type": "refresh_token"})
    return r["access_token"]


def post_youtube(p, video_path):
    tok = youtube_token()
    if not tok:
        return None
    meta = {
        "snippet": {"title": p["title"][:100], "description": p.get("description", p["caption"])[:5000],
                    "tags": p.get("tags", [])[:15], "categoryId": "27"},
        "status": {"privacyStatus": p.get("privacy", "public"), "selfDeclaredMadeForKids": False,
                   "containsSyntheticMedia": False},
    }
    size = os.path.getsize(video_path)
    resp, _ = http("POST",
                   "https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status",
                   meta, {"Authorization": f"Bearer {tok}", "Content-Type": "application/json; charset=UTF-8",
                          "X-Upload-Content-Type": "video/mp4", "X-Upload-Content-Length": str(size)}, raw=True)
    upload_url = resp.headers["Location"]
    with open(video_path, "rb") as f:
        r = http("PUT", upload_url, f.read(), {"Authorization": f"Bearer {tok}", "Content-Type": "video/mp4"})
    vid = r["id"]
    out = {"id": vid, "url": f"https://youtube.com/{'watch?v=' if p.get('long') else 'shorts/'}{vid}",
           "privacy": r.get("status", {}).get("privacyStatus")}
    if p.get("playlist"):  # needs a token with the full youtube scope; a failure here doesn't fail the upload
        try:
            out["playlist"] = youtube_add_to_playlist(tok, vid, p["playlist"], p.get("playlist_description", ""))
        except Exception as e:
            out["playlist"] = "failed: " + str(e)[:300]
    if p.get("thumbnail"):  # custom thumbnails need a verified channel; a failure here doesn't fail the upload
        try:
            with open(p["thumbnail"], "rb") as f:
                http("POST", f"https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId={vid}&uploadType=media",
                     f.read(), {"Authorization": f"Bearer {tok}", "Content-Type": "image/jpeg"})
            out["thumbnail"] = "set"
        except Exception as e:
            out["thumbnail"] = "failed: " + str(e)[:300]
    return out


def youtube_add_to_playlist(tok, vid, title, description=""):
    """Add the video to the channel's playlist with this title, creating the playlist if it doesn't exist."""
    h = {"Authorization": f"Bearer {tok}", "Content-Type": "application/json; charset=UTF-8"}
    api = "https://www.googleapis.com/youtube/v3/"
    pid, page = None, ""
    while pid is None:
        r = http("GET", api + "playlists?part=snippet&mine=true&maxResults=50" + (f"&pageToken={page}" if page else ""), headers=h)
        pid = next((it["id"] for it in r.get("items", []) if it["snippet"]["title"] == title), None)
        page = r.get("nextPageToken")
        if not page:
            break
    created = False
    if pid is None:
        r = http("POST", api + "playlists?part=snippet,status",
                 {"snippet": {"title": title[:150], "description": description[:5000]}, "status": {"privacyStatus": "public"}}, h)
        pid, created = r["id"], True
    http("POST", api + "playlistItems?part=snippet",
         {"snippet": {"playlistId": pid, "resourceId": {"kind": "youtube#video", "videoId": vid}}}, h)
    return {"id": pid, "title": title, "created": created}


def youtube_stats(ids):
    # public view counts: a plain API key (YT_API_KEY) is enough; otherwise needs a token with a readonly scope
    key = os.environ.get("YT_API_KEY", "").strip()
    tok = None if key else youtube_token()
    if not (key or tok) or not ids:
        return {}
    out = {}
    for i in range(0, len(ids), 50):
        url = "https://www.googleapis.com/youtube/v3/videos?part=statistics&id=" + ",".join(ids[i:i + 50])
        r = http("GET", url + "&key=" + urllib.parse.quote(key)) if key else \
            http("GET", url, headers={"Authorization": f"Bearer {tok}"})
        for it in r.get("items", []):
            out[it["id"]] = {k: int(v) for k, v in it["statistics"].items() if v.isdigit()}
    return out


def youtube_channel_stats(known_id):
    """Every video on the channel (also ones posted by hand), found via the channel's uploads playlist. API key only."""
    key = os.environ.get("YT_API_KEY", "").strip()
    if not key or not known_id:
        return []
    q = "&key=" + urllib.parse.quote(key)
    api = "https://www.googleapis.com/youtube/v3/"
    ch = http("GET", api + "videos?part=snippet&id=" + known_id + q)["items"][0]["snippet"]["channelId"]
    pl = "UU" + ch[2:]
    ids = [it["contentDetails"]["videoId"] for it in
           http("GET", api + "playlistItems?part=contentDetails&maxResults=50&playlistId=" + pl + q).get("items", [])]
    out = []
    if ids:
        for it in http("GET", api + "videos?part=snippet,statistics&id=" + ",".join(ids) + q).get("items", []):
            out.append({"youtube_id": it["id"], "title": it["snippet"]["title"][:80], "published": it["snippet"]["publishedAt"],
                        **{k: int(v) for k, v in it["statistics"].items() if v.isdigit()}})
    return out


def instagram_stats(ids):
    k = env("IG_USER_ID", "IG_ACCESS_TOKEN")
    if not k or not ids:
        return {}
    tok = k[1]
    base = "https://graph.instagram.com/v21.0" if tok.startswith("IG") else "https://graph.facebook.com/v21.0"
    out = {}
    for mid in ids:
        d = {}
        try:
            r = http("GET", f"{base}/{mid}?fields=like_count,comments_count&access_token={tok}")
            d.update({k2: r[k2] for k2 in ("like_count", "comments_count") if k2 in r})
        except Exception as e:
            d["error"] = str(e)[:200]
        try:  # views need the instagram_manage_insights permission; skipped quietly without it
            r = http("GET", f"{base}/{mid}/insights?metric=views,reach,shares,saved&access_token={tok}")
            for m in r.get("data", []):
                d[m["name"]] = m["values"][0]["value"]
        except Exception:
            pass
        out[mid] = d
    return out


# ---------------- Instagram (Instagram API with Instagram Login) ----------------
def post_instagram(p, video_url):
    k = env("IG_USER_ID", "IG_ACCESS_TOKEN")
    if not k:
        return None
    uid, tok = k
    # "IG..." tokens = Instagram Login; others (system-user / Facebook tokens) use the Facebook Graph host
    base = "https://graph.instagram.com/v21.0" if tok.startswith("IG") else "https://graph.facebook.com/v21.0"
    c = http("POST", f"{base}/{uid}/media", {"media_type": "REELS", "video_url": video_url,
                                              "caption": p.get("caption_instagram", p["caption"])[:2200], "share_to_feed": "true",
                                              "access_token": tok})
    cid = c["id"]
    for _ in range(60):
        s = http("GET", f"{base}/{cid}?fields=status_code,status&access_token={urllib.parse.quote(tok)}")
        if s.get("status_code") == "FINISHED":
            break
        if s.get("status_code") in ("ERROR", "EXPIRED"):
            raise RuntimeError(f"Instagram processing failed: {s}")
        time.sleep(10)
    r = http("POST", f"{base}/{uid}/media_publish", {"creation_id": cid, "access_token": tok})
    return {"id": r["id"]}


# ---------------- TikTok (Content Posting API, direct post) ----------------
_TT_TOKEN = None


def tiktok_token():
    # one refresh per run: TikTok may rotate the refresh token, so never refresh twice with the old one
    global _TT_TOKEN
    if _TT_TOKEN:
        return _TT_TOKEN
    k = env("TT_CLIENT_KEY", "TT_CLIENT_SECRET", "TT_REFRESH_TOKEN")
    if not k:
        return None
    r = http("POST", "https://open.tiktokapis.com/v2/oauth/token/", {
        "client_key": k[0], "client_secret": k[1], "grant_type": "refresh_token", "refresh_token": k[2]})
    if "access_token" not in r:
        raise RuntimeError(f"TikTok refresh failed: {r.get('error')} {r.get('error_description')} (reconnect TikTok: docs/setup-tiktok.md)")
    # TikTok can replace the refresh token on every refresh. Hand the new one to the workflow,
    # which writes it back into the repository secret (never into the repository itself).
    new = r.get("refresh_token")
    if new and new != k[2] and os.environ.get("RUNNER_TEMP"):
        with open(os.path.join(os.environ["RUNNER_TEMP"], "tt_new_refresh"), "w") as fh:
            fh.write(new)
    _TT_TOKEN = r["access_token"]
    return _TT_TOKEN


def tiktok_stats():
    """Views/likes of the account's latest public TikToks. Needs the video.list scope
    (reconnect TikTok after adding it, see docs/setup-tiktok.md); returns [] without it."""
    tok = tiktok_token()
    if not tok:
        return []
    r = http("POST", "https://open.tiktokapis.com/v2/video/list/?fields=id,title,create_time,view_count,like_count,comment_count,share_count",
             json.dumps({"max_count": 20}).encode(), {"Authorization": f"Bearer {tok}", "Content-Type": "application/json"})
    if r.get("error", {}).get("code") not in (None, "ok"):
        raise RuntimeError(f"TikTok video.list: {r['error']}")
    out = []
    for v in r.get("data", {}).get("videos", []):
        v["title"] = (v.get("title") or "")[:80]
        v["created"] = datetime.datetime.fromtimestamp(v.pop("create_time", 0), datetime.timezone.utc).isoformat()
        out.append(v)
    return out


def _tiktok_put(upload_url, video_path):
    size = os.path.getsize(video_path)
    with open(video_path, "rb") as f:
        http("PUT", upload_url, f.read(), {"Content-Type": "video/mp4",
                                            "Content-Range": f"bytes 0-{size - 1}/{size}"})


def post_tiktok(p, video_path):
    """Direct post when TikTok allows it; otherwise send to the owner's TikTok inbox as a draft
    (unaudited apps can only direct-post to private accounts)."""
    tok = tiktok_token()
    if not tok:
        return None
    h = {"Authorization": f"Bearer {tok}", "Content-Type": "application/json; charset=UTF-8"}
    size = os.path.getsize(video_path)
    src = {"source": "FILE_UPLOAD", "video_size": size, "chunk_size": size, "total_chunk_count": 1}
    mode = os.environ.get("TT_MODE", "auto")  # auto | direct | inbox
    if mode in ("auto", "direct"):
        try:
            info = http("POST", "https://open.tiktokapis.com/v2/post/publish/creator_info/query/", {}, h)
            allowed = info.get("data", {}).get("privacy_level_options", [])
            want = os.environ.get("TT_PRIVACY") or "PUBLIC_TO_EVERYONE"
            privacy = want if want in allowed else (allowed or ["SELF_ONLY"])[0]
            init = http("POST", "https://open.tiktokapis.com/v2/post/publish/video/init/", {
                "post_info": {"title": p.get("caption_tiktok", p["caption"])[:2200], "privacy_level": privacy, "is_aigc": True,
                              "disable_comment": False, "disable_duet": False, "disable_stitch": False},
                "source_info": src}, h)
            _tiktok_put(init["data"]["upload_url"], video_path)
            return {"mode": "direct", "publish_id": init["data"]["publish_id"], "privacy": privacy}
        except RuntimeError as e:
            if mode == "direct" or "unaudited" not in str(e):
                raise
            log("TikTok direct post not allowed yet (app not audited); sending to inbox as a draft")
    init = http("POST", "https://open.tiktokapis.com/v2/post/publish/inbox/video/init/", {"source_info": src}, h)
    _tiktok_put(init["data"]["upload_url"], video_path)
    return {"mode": "inbox_draft", "publish_id": init["data"]["publish_id"],
            "note": "Open TikTok inbox notification to finish posting; paste the caption from posts/*.json"}


POSTERS = {"youtube": "file", "instagram": "url", "tiktok": "file"}


def main():
    for qf in sorted(glob.glob("posts/*.json")):
        if qf.endswith(".result.json") or qf.endswith("stats.json"):
            continue
        p = json.load(open(qf))
        due = datetime.datetime.fromisoformat(p["time"].replace("Z", "+00:00"))
        if due > NOW:
            continue
        if (NOW - due).total_seconds() > 36 * 3600 and not p.get("force"):
            continue  # too old: don't flood the channel with a backlog (set "force": true to post anyway)
        rf = qf[:-5] + ".result.json"
        file_changed = False
        res = json.load(open(rf)) if os.path.exists(rf) else {}
        video_path = p["video"]
        video_url = f"https://raw.githubusercontent.com/{REPO}/{BRANCH}/{video_path}"
        for plat in p.get("platforms", []):
            if res.get(plat, {}).get("ok"):
                continue
            try:
                fn = {"youtube": post_youtube, "instagram": post_instagram, "tiktok": post_tiktok}[plat]
                out = fn(p, video_url if POSTERS[plat] == "url" else video_path)
                if out is None:
                    log(f"{qf}: {plat} skipped (no keys yet)")
                    continue
                res[plat] = {"ok": True, "at": NOW.isoformat(), **out}
                log(f"{qf}: {plat} posted {out}")
            except Exception as e:
                tries = res.get(plat, {}).get("tries", 0) + 1
                res[plat] = {"ok": False, "tries": tries, "error": str(e)[:1500], "at": NOW.isoformat()}
                log(f"{qf}: {plat} FAILED: {e}")
            file_changed = True
        if file_changed:
            json.dump(res, open(rf, "w"), indent=1)

    # stats for the timing experiment
    try:  # refresh stats at most every 3 hours, to keep the commit history readable
        last = datetime.datetime.fromisoformat(json.load(open("posts/stats.json"))["updated"])
        if (NOW - last).total_seconds() < 3 * 3600 and not os.environ.get("FORCE_STATS"):
            return
    except Exception:
        pass
    rows = []
    for rf in sorted(glob.glob("posts/*.result.json")):
        r = json.load(open(rf))
        q = json.load(open(rf.replace(".result.json", ".json")))
        row = {"post": os.path.basename(rf)[:-12], "slot": q.get("slot"), "time": q.get("time")}
        if r.get("youtube", {}).get("ok") and r["youtube"].get("id"):
            row["youtube_id"] = r["youtube"]["id"]
        if r.get("instagram", {}).get("ok") and r["instagram"].get("id"):
            row["instagram_id"] = r["instagram"]["id"]
        rows.append(row)
    try:
        yst = youtube_stats([x["youtube_id"] for x in rows if "youtube_id" in x])
    except Exception as e:
        log("youtube stats failed:", str(e)[:300]); yst = {}
    try:
        ist = instagram_stats([x["instagram_id"] for x in rows if "instagram_id" in x])
    except Exception as e:
        log("instagram stats failed:", str(e)[:300]); ist = {}
    try:
        yall = youtube_channel_stats(next((x["youtube_id"] for x in rows if "youtube_id" in x), None))
    except Exception as e:
        log("youtube channel stats failed:", str(e)[:200]); yall = []
    try:
        tst = tiktok_stats()
    except Exception as e:
        log("tiktok stats skipped:", str(e)[:200]); tst = []
    if yst or ist or tst:
        for x in rows:
            if x.get("youtube_id") in yst: x["youtube"] = yst[x["youtube_id"]]
            if x.get("instagram_id") in ist: x["instagram"] = ist[x["instagram_id"]]
        json.dump({"updated": NOW.isoformat(), "videos": rows, "youtube_all": yall, "tiktok_recent": tst}, open("posts/stats.json", "w"), indent=1)


if __name__ == "__main__":
    main()
