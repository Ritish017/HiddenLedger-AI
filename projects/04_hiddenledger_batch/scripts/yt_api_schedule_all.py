"""Official YouTube Data API v3 batch banner & Shorts scheduler for HiddenLedgerAI.

Features:
- Pure OAuth2 InstalledAppFlow (uses Google Cloud `client_secret.json`, caches `token.json` locally).
  TIP: Set your Google Cloud OAuth Consent Screen to "In Production" so refresh tokens do not expire after 7 days.
- Uploads Channel Banner (`channelBanners.insert` + safe read-merge `channels.update`) to `UC_GfipTQyTphvGANBGOAR8g`.
- Resumable `videos.insert` upload with non-spoiler Title, 150-char SEO Description + Hashtags, Tags,
  `categoryId="27"` (Education), `defaultLanguage="en"`, `madeForKids=False`, and `publishAt` schedule.
- Idempotent JSON state (`out/yt_upload_state.json`) prevents duplicate uploads on re-runs or quota stops.

Dependencies:
    pip install google-api-python-client google-auth-oauthlib

Usage:
    python scripts/yt_api_schedule_all.py --dry-run
    python scripts/yt_api_schedule_all.py --secrets client_secret.json --banner-only
    python scripts/yt_api_schedule_all.py --secrets client_secret.json --limit 1   # Verify first upload!
    python scripts/yt_api_schedule_all.py --secrets client_secret.json             # Upload all pending
"""
import argparse
import csv
import datetime
import json
import os
import pathlib
import sys
import time

BASE_DIR = pathlib.Path(__file__).resolve().parent.parent
DEFAULT_CSV = BASE_DIR / "brand_kit" / "upload_schedule.csv"
DEFAULT_BANNER = BASE_DIR / "brand_kit" / "HiddenLedger_YT_Banner_Clean_2560x1440.png"
DEFAULT_STATE = BASE_DIR / "out" / "yt_upload_state.json"
DEFAULT_CHANNEL_ID = "UC_GfipTQyTphvGANBGOAR8g"

SCOPES = [
    "https://www.googleapis.com/auth/youtube.upload",
    "https://www.googleapis.com/auth/youtube",
    "https://www.googleapis.com/auth/youtube.force-ssl",
]


def parse_schedule_csv(csv_path: pathlib.Path) -> list[dict]:
    if not csv_path.exists():
        raise FileNotFoundError(f"Schedule CSV not found: {csv_path}")
    with csv_path.open("r", encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f))


def load_state(state_path: pathlib.Path) -> dict:
    if state_path.exists():
        return json.loads(state_path.read_text(encoding="utf-8"))
    return {"banner_uploaded": False, "videos": {}}


def save_state(state_path: pathlib.Path, state: dict) -> None:
    state_path.parent.mkdir(parents=True, exist_ok=True)
    state_path.write_text(json.dumps(state, indent=2, ensure_ascii=False), encoding="utf-8")


def iso_from_ist(ist_str: str) -> str:
    """Convert '2026-12-14 18:30 IST' -> '2026-12-14T18:30:00+05:30'."""
    clean = ist_str.replace(" IST", "").strip()
    dt = datetime.datetime.strptime(clean, "%Y-%m-%d %H:%M")
    ist_tz = datetime.timezone(datetime.timedelta(hours=5, minutes=30))
    return dt.replace(tzinfo=ist_tz).isoformat()


def resolve_video_path(raw_rel: str) -> pathlib.Path:
    p = pathlib.Path(raw_rel)
    if p.is_absolute() and p.exists():
        return p
    cand = BASE_DIR / raw_rel
    if cand.exists():
        return cand
    raise FileNotFoundError(f"Video file missing: {raw_rel} (checked {cand})")


def authenticate(secrets_path: pathlib.Path, token_path: pathlib.Path):
    try:
        from google.auth.transport.requests import Request
        from google.oauth2.credentials import Credentials
        from google_auth_oauthlib.flow import InstalledAppFlow
        from googleapiclient.discovery import build
    except ImportError as exc:
        print(
            "Missing official Google API packages. Install cleanly with:\n"
            "  pip install google-api-python-client google-auth-oauthlib",
            file=sys.stderr,
        )
        raise SystemExit(2) from exc

    creds = None
    if token_path.exists():
        creds = Credentials.from_authorized_user_file(str(token_path), SCOPES)
    if not creds or not creds.valid:
        if creds and creds.expired and creds.refresh_token:
            creds.refresh(Request())
        else:
            if not secrets_path.exists():
                raise FileNotFoundError(
                    f"OAuth client file missing: {secrets_path}\n"
                    "Download Desktop App OAuth JSON from Google Cloud Console -> APIs & Services -> Credentials."
                )
            flow = InstalledAppFlow.from_client_secrets_file(str(secrets_path), SCOPES)
            creds = flow.run_local_server(port=0)
        token_path.parent.mkdir(parents=True, exist_ok=True)
        token_path.write_text(creds.to_json(), encoding="utf-8")
    return build("youtube", "v3", credentials=creds)


def verify_target_channel(youtube, expected_channel_id: str) -> str:
    resp = youtube.channels().list(part="snippet,brandingSettings", mine=True).execute()
    items = resp.get("items", [])
    if not items:
        raise RuntimeError("No YouTube channel found on authorized Google account. Re-auth and pick HiddenLedgerAI.")
    ch = items[0]
    cid = ch["id"]
    title = ch.get("snippet", {}).get("title", "")
    print(f"Authenticated channel: {title} ({cid})")
    if expected_channel_id and cid != expected_channel_id:
        raise RuntimeError(
            f"Safety halt: OAuth token points to {cid} ({title}), expected {expected_channel_id} (HiddenLedgerAI). "
            "Delete token.json and select the HiddenLedgerAI brand channel on sign-in."
        )
    return cid


def upload_banner(youtube, channel_id: str, banner_path: pathlib.Path) -> str:
    from googleapiclient.http import MediaFileUpload

    if not banner_path.exists():
        raise FileNotFoundError(f"Banner not found: {banner_path}")
    print(f"Uploading banner: {banner_path.name} ...")
    media = MediaFileUpload(str(banner_path), mimetype="image/png")
    banner_resp = youtube.channelBanners().insert(media_body=media).execute()
    banner_url = banner_resp["url"]

    # Fetch existing brandingSettings first so channels.update does not wipe keywords/description
    current = youtube.channels().list(part="brandingSettings", id=channel_id).execute()["items"][0]
    branding = current.get("brandingSettings", {})
    branding.setdefault("image", {})["bannerExternalUrl"] = banner_url

    youtube.channels().update(
        part="brandingSettings",
        body={"id": channel_id, "brandingSettings": branding},
    ).execute()
    print(f"Banner applied live: {banner_url}")
    return banner_url


def build_video_body(row: dict, publish_at_iso: str, synthetic_flag: bool) -> dict:
    raw_tags = row.get("yt_tags", "")
    if raw_tags:
        tags = [t.strip().lstrip("#") for t in raw_tags.split(",") if t.strip()]
    else:
        tags = [t.strip().lstrip("#") for t in row.get("ig_hashtags", "").split() if t.strip()]
    desc = row.get("yt_description") or f"{row['pinned_comment_hook']}\n\n{row.get('ig_hashtags', '')}"
    return {
        "snippet": {
            "title": row["title_yt"][:100],
            "description": desc[:5000],
            "tags": tags[:15],
            "categoryId": "27",  # Education
            "defaultLanguage": "en",
            "defaultAudioLanguage": "en",
        },
        "status": {
            "privacyStatus": "private",
            "publishAt": publish_at_iso,
            "selfDeclaredMadeForKids": False,
            "containsSyntheticMedia": synthetic_flag,
        },
        "paidProductPlacementDetails": {
            "hasPaidProductPlacement": False,
        },
    }


def upload_video_resumable(youtube, video_path: pathlib.Path, body: dict) -> str:
    from googleapiclient.http import MediaFileUpload

    media = MediaFileUpload(str(video_path), chunksize=8 * 1024 * 1024, resumable=True, mimetype="video/mp4")
    req = youtube.videos().insert(
        part="snippet,status,paidProductPlacementDetails",
        body=body,
        media_body=media,
        notifySubscribers=False,
    )
    response = None
    while response is None:
        status, response = req.next_chunk()
        if status:
            print(f"  Upload progress {video_path.name}: {int(status.progress() * 100)}%")
    return response["id"]


def main():
    ap = argparse.ArgumentParser(description="Schedule HiddenLedgerAI banner & Shorts via YouTube Data API v3")
    ap.add_argument("--secrets", default=str(BASE_DIR / "client_secret.json"), help="Path to Google OAuth client_secret.json")
    ap.add_argument("--token", default=str(BASE_DIR / "out" / "yt_token.json"), help="Cached OAuth token file")
    ap.add_argument("--channel", default=DEFAULT_CHANNEL_ID, help="Target Channel ID safety check")
    ap.add_argument("--csv", default=str(DEFAULT_CSV), help="Schedule CSV path")
    ap.add_argument("--banner", default=str(DEFAULT_BANNER), help="Banner PNG/JPG path")
    ap.add_argument("--banner-only", action="store_true", help="Upload only the channel banner")
    ap.add_argument("--skip-banner", action="store_true", help="Skip banner upload")
    ap.add_argument("--limit", type=int, default=0, help="Max pending videos to upload this run (0 = all)")
    ap.add_argument("--synthetic", action="store_true", help="Set containsSyntheticMedia=true on uploads")
    ap.add_argument("--post-comments", action="store_true", help="Post top-level engagement question comment")
    ap.add_argument("--update-metadata", action="store_true", help="Update title/description/tags/paidProductPlacement on already-uploaded videos")
    ap.add_argument("--post-live-comments", action="store_true", help="Post pinned_comment_hook on already-public videos where comment_id is null")
    ap.add_argument("--dry-run", action="store_true", help="Validate CSV, video paths, timestamps, and JSON payloads without network calls")
    args = ap.parse_args()

    rows = parse_schedule_csv(pathlib.Path(args.csv))
    state_path = DEFAULT_STATE
    state = load_state(state_path)

    planned = []
    for row in rows:
        vp = resolve_video_path(row["video_file"])
        pub_iso = iso_from_ist(row["publish_ist"])
        payload = build_video_body(row, pub_iso, args.synthetic)
        planned.append((row, vp, pub_iso, payload))

    if args.dry_run:
        banner_p = pathlib.Path(args.banner)
        assert banner_p.exists(), f"Banner missing: {banner_p}"
        print(f"[DRY-RUN] Verified banner: {banner_p} ({banner_p.stat().st_size:,} B)")
        print(f"[DRY-RUN] Verified {len(planned)} scheduled Shorts for channel {args.channel}:")
        for row, vp, pub_iso, payload in planned:
            already = row["slot"] in state["videos"]
            print(
                f"  Slot {int(row['slot']):02d} | {'DONE' if already else 'PENDING'} | {pub_iso} | "
                f"{vp.name:28s} ({vp.stat().st_size:>10,} B) | {payload['snippet']['title']}"
            )
        return

    youtube = authenticate(pathlib.Path(args.secrets), pathlib.Path(args.token))
    cid = verify_target_channel(youtube, args.channel)

    if not args.skip_banner and not state.get("banner_uploaded"):
        b_url = upload_banner(youtube, cid, pathlib.Path(args.banner))
        state["banner_uploaded"] = True
        state["banner_url"] = b_url
        save_state(state_path, state)

    if args.banner_only:
        return

    rows_by_slot = {r["slot"]: r for r in rows}

    if args.update_metadata and state.get("videos"):
        print("\n=== Updating metadata & paidProductPlacementDetails on uploaded videos ===")
        ids = [v["video_id"] for _, v in sorted(state["videos"].items(), key=lambda kv: int(kv[0]))]
        cur_resp = youtube.videos().list(part="snippet,status,paidProductPlacementDetails", id=",".join(ids)).execute()
        cur_by_id = {it["id"]: it for it in cur_resp.get("items", [])}
        for slot, info in sorted(state["videos"].items(), key=lambda kv: int(kv[0])):
            row = rows_by_slot.get(slot)
            vid = info["video_id"]
            existing = cur_by_id.get(vid)
            if not row or not existing:
                continue
            new_meta = build_video_body(row, info.get("publish_at", ""), args.synthetic)
            upd_body = {
                "id": vid,
                "snippet": new_meta["snippet"],
                "paidProductPlacementDetails": new_meta["paidProductPlacementDetails"],
            }
            youtube.videos().update(part="snippet,paidProductPlacementDetails", body=upd_body).execute()
            info["title"] = new_meta["snippet"]["title"]
            print(f"  Updated Slot {int(slot):02d} ({vid}): {info['title']}")
        save_state(state_path, state)

    if args.post_live_comments and state.get("videos"):
        print("\n=== Checking public videos for missing opening engagement comments ===")
        ids = [v["video_id"] for _, v in sorted(state["videos"].items(), key=lambda kv: int(kv[0]))]
        st_resp = youtube.videos().list(part="status", id=",".join(ids)).execute()
        pub_map = {it["id"]: it.get("status", {}).get("privacyStatus") for it in st_resp.get("items", [])}
        for slot, info in sorted(state["videos"].items(), key=lambda kv: int(kv[0])):
            vid = info["video_id"]
            if info.get("comment_id") or pub_map.get(vid) != "public":
                continue
            row = rows_by_slot.get(slot)
            hook_txt = row.get("pinned_comment_hook", "").strip() if row else ""
            if not hook_txt:
                continue
            c_resp = youtube.commentThreads().insert(
                part="snippet",
                body={
                    "snippet": {
                        "videoId": vid,
                        "topLevelComment": {"snippet": {"textOriginal": hook_txt}},
                    }
                },
            ).execute()
            info["comment_id"] = c_resp["id"]
            print(f"  Posted comment on live Slot {int(slot):02d} ({vid}): {c_resp['id']} -> pin in Studio!")
        save_state(state_path, state)

    if args.update_metadata or args.post_live_comments:
        return

    uploaded_count = 0
    for row, vp, pub_iso, payload in planned:
        slot = row["slot"]
        if slot in state["videos"]:
            print(f"Skipping Slot {slot} ({vp.name}) — already uploaded ({state['videos'][slot]['video_id']})")
            continue
        if args.limit and uploaded_count >= args.limit:
            print(f"Stopped at --limit {args.limit}. Re-run without --limit to schedule remaining videos.")
            break

        print(f"\n[Slot {slot}] Uploading {vp.name} -> scheduled {pub_iso} ...")
        try:
            vid = upload_video_resumable(youtube, vp, payload)
        except Exception as exc:
            if "uploadLimitExceeded" in str(exc):
                print(
                    f"\nSTOPPED AT SLOT {slot}: YouTube daily upload limit reached for this channel (`uploadLimitExceeded`).\n"
                    f"Slots already uploaded ({len(state['videos'])}) are saved safely in {state_path}.\n"
                    "Verify your phone in YouTube Studio -> Settings -> Channel -> Feature eligibility -> Intermediate features,\n"
                    "or re-run this script after 24h to schedule the remaining videos cleanly.",
                    file=sys.stderr,
                )
                return
            raise
        print(f"  Uploaded! https://youtu.be/{vid} (scheduled {pub_iso})")

        comment_id = None
        if args.post_comments and row.get("pinned_comment_hook"):
            try:
                c_resp = youtube.commentThreads().insert(
                    part="snippet",
                    body={
                        "snippet": {
                            "videoId": vid,
                            "topLevelComment": {"snippet": {"textOriginal": row["pinned_comment_hook"]}},
                        }
                    },
                ).execute()
                comment_id = c_resp["id"]
                print(f"  Comment posted ({comment_id}) — pin it in YouTube Studio when public.")
            except Exception as exc:
                print(f"  Note: comment skipped while scheduled/private ({exc})")

        state["videos"][slot] = {
            "video_id": vid,
            "file": str(vp),
            "title": payload["snippet"]["title"],
            "publish_at": pub_iso,
            "comment_id": comment_id,
        }
        save_state(state_path, state)
        uploaded_count += 1
        time.sleep(1.5)


if __name__ == "__main__":
    main()
