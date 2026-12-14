"""Canonical 12-video metadata, 3/day & 1/day warmup schedule CSV, porjo/youtubeuploader JSONs,
and SamiSabarna/shorts-autopost queue/config exporter for HiddenLedgerAI.
"""
import argparse
import csv
import datetime
import json
import os
import pathlib

BASE_DIR = pathlib.Path(__file__).resolve().parent.parent
BRAND_DIR = BASE_DIR / "brand_kit"
META_DIR = BRAND_DIR / "youtubeuploader_meta"
READY_DIR = BASE_DIR / "ready_all_12"

EST = datetime.timezone(datetime.timedelta(hours=-5))
IST = datetime.timezone(datetime.timedelta(hours=5, minutes=30))

VIDEOS = [
    {
        "link": "01_v9_knight_capital.mp4",
        "source": str(BASE_DIR / "out" / "v9_knight_capital.mp4"),
        "world": "2012 Colocation Server Rack & PowerPeg Hardware (Million-View Spec)",
        "title": "7 Servers Updated. 1 Didn't—What Happened Next",
        "desc": "Knight Capital skipped PowerPeg on 1 of 8 servers in 2012, bleeding $163K/sec on Wall Street. #KnightCapital #WallStreet #CodingFail",
        "tags": ["Knight Capital", "PowerPeg", "finance history", "coding bug", "Wall Street", "trading disaster", "software glitch", "documentary shorts", "hiddenledgerai", "true story"],
        "ig_tags": "#knightcapital #wallstreet #codingfail #financehistory #techhistory",
        "pin": "Pause at 0:03 — did you catch which server blade caused the $440M glitch? 👇",
    },
    {
        "link": "02_v3_blockbuster.mp4",
        "source": str(BASE_DIR / "out" / "v3_blockbuster.mp4"),
        "world": "Daylight Ivory Retail Collage",
        "title": "He Tried to Sell His Startup for $50M—They Laughed",
        "desc": "In 2000, Blockbuster laughed Netflix out of a Dallas boardroom over a $50M deal to protect late fees. #Netflix #Blockbuster #BusinessHistory",
        "tags": ["Netflix", "Blockbuster", "Reed Hastings", "business history", "corporate collapse", "$50M deal", "documentary shorts", "hiddenledgerai", "business documentary"],
        "ig_tags": "#netflix #blockbuster #businesshistory #startupstory #businessfailure",
        "pin": "Be honest: in 2000 with dial-up internet would YOU have paid $50M for Netflix? Yes or No 👇",
    },
    {
        "link": "03_v4_swift.mp4",
        "source": str(BASE_DIR / "out" / "v4_swift.mp4"),
        "world": "MagnatesMedia 3D Fire Vault Diorama",
        "title": "The 5-Letter Typo That Set Off a $1B Bank Alarm",
        "desc": "Hackers hijacked Bangladesh Bank SWIFT codes to drain $951M from the NY Fed until one misspelled word stopped them. #SWIFT #CyberHeist #Banking",
        "tags": ["Bangladesh Bank heist", "SWIFT heist", "cyber heist", "finance history", "typo", "bank robbery", "documentary shorts", "hiddenledgerai", "true story"],
        "ig_tags": "#cyberheist #bankheist #financehistory #swift #untoldstories",
        "pin": "Wait for 0:17 — one misspelled letter cost hackers $870M. Best or worst typo ever? 👇",
    },
    {
        "link": "04_mariner1_typo_reel.mp4",
        "source": r"C:\Users\kurma\.gemini\antigravity\scratch\earn-edits-mariner1\out\mariner1_typo_reel.mp4",
        "world": "1962 NASA Blueprint & Telemetry Newsprint",
        "title": "The Missing Pencil Stroke That Doomed a NASA Rocket",
        "desc": "NASA destroyed Mariner 1 just 293 seconds after launch—not from a hyphen, but a missing mathematical overbar. #Mariner1 #NASA #Engineering",
        "tags": ["Mariner 1", "NASA", "software bug", "space history", "engineering disaster", "overbar", "documentary shorts", "hiddenledgerai", "science history"],
        "ig_tags": "#nasa #mariner1 #engineeringfails #spacehistory #codingbug",
        "pin": "Hyphen or overbar — what's the smallest bug you've ever seen break production? 👇",
    },
    {
        "link": "05_v6_barings.mp4",
        "source": str(BASE_DIR / "out" / "v6_barings.mp4"),
        "world": "1995 SIMEX Trading Pit Chalkboard & Pink Slips",
        "title": "The Secret Account Inside a 233-Year-Old Bank",
        "desc": "Nick Leeson hid $1.3B in Barings Bank losses inside secret account 88888 with zero oversight before its 1995 collapse. #BaringsBank #NickLeeson #Finance",
        "tags": ["Barings Bank", "Nick Leeson", "Account 88888", "bank collapse", "finance history", "ING", "documentary shorts", "hiddenledgerai", "true story"],
        "ig_tags": "#baringsbank #nickleeson #financehistory #bankcollapse #truecrime",
        "pin": "One trader controlled trading AND auditing at Barings. Inside job or pure negligence? 👇",
    },
    {
        "link": "06_eiffel_heist_reel.mp4",
        "source": r"C:\Users\kurma\.gemini\antigravity\scratch\earn-edits-reel\out\eiffel_heist_reel.mp4",
        "world": "1925 Paris Sepia Con-Artist Paper Cutout",
        "title": "The Con Artist Who Actually Sold the Eiffel Tower",
        "desc": "Victor Lustig forged French government papers to sell 7,300 tons of the Eiffel Tower for scrap—and came back again. #EiffelTower #VictorLustig #ConArtist",
        "tags": ["Victor Lustig", "Eiffel Tower", "con artist", "Andre Poisson", "Paris heist", "true crime", "documentary shorts", "hiddenledgerai", "true story"],
        "ig_tags": "#victorlustig #eiffeltower #conartist #paris #truecrime",
        "pin": "Would you ever tell police you bought the Eiffel Tower—or stay quiet like the buyer? 👇",
    },
    {
        "link": "07_v1_mars.mp4",
        "source": str(BASE_DIR / "out" / "v1_mars.mp4"),
        "world": "Cobalt NASA JPL Blueprint Workbench",
        "title": "Two Teams Used Different Rulers—Then This Crashed",
        "desc": "NASA lost the $125M Mars Climate Orbiter after Lockheed Martin sent imperial pounds to metric software. #MarsClimateOrbiter #NASA #SpaceHistory",
        "tags": ["Mars Climate Orbiter", "NASA", "Lockheed Martin", "engineering fail", "metric vs imperial", "space history", "documentary shorts", "hiddenledgerai", "science history"],
        "ig_tags": "#nasa #mars #engineeringfails #metric #spacehistory",
        "pin": "Metric vs Imperial burned $125M above Mars. Why does the US still refuse to switch? 👇",
    },
    {
        "link": "08_v5_vermeer.mp4",
        "source": str(BASE_DIR / "out" / "v5_vermeer.mp4"),
        "world": "Baroque Museum Chiaroscuro Gallery",
        "title": "Why This Painter Begged to Forge Art in Court",
        "desc": "Facing death for selling a Vermeer to Hermann Goring, Han van Meegeren proved in court it was a Bakelite fake. #Vermeer #ArtForgery #WW2History",
        "tags": ["Han van Meegeren", "Vermeer forgery", "art history", "WW2 history", "art heist", "documentary shorts", "hiddenledgerai", "true story"],
        "ig_tags": "#vermeer #arthistory #ww2history #artforgery #truecrime",
        "pin": "He forged art to trick Nazis and beat the gallows—hero or con man? Pick a side 👇",
    },
    {
        "link": "09_million_pixels_reel.mp4",
        "source": r"C:\Users\kurma\.gemini\antigravity\scratch\earn-edits-million-pixels\out\million_pixels_reel.mp4",
        "world": "2005 Retro OS Browser Grid",
        "title": "A Broke Student Sold Blank Squares for $1 Each...",
        "desc": "Alex Tew launched The Million Dollar Homepage in 2005, turning a 1,000x1,000 pixel grid into $1M+ for tuition. #MillionDollarHomepage #Startup #Marketing",
        "tags": ["Million Dollar Homepage", "Alex Tew", "internet history", "startup story", "marketing case study", "documentary shorts", "hiddenledgerai", "business documentary"],
        "ig_tags": "#milliondollarhomepage #internethistory #entrepreneurship #startupstory #marketing",
        "pin": "If someone launched a 1,000,000-pixel ad wall today would it make $1,000 or flop? 👇",
    },
    {
        "link": "10_v7_kodak.mp4",
        "source": str(BASE_DIR / "out" / "v7_kodak.mp4"),
        "world": "1975 Crimson Darkroom & White Slide Lightbox",
        "title": "They Secretly Built This in 1975—Then Locked It Up",
        "desc": "Steven Sasson built Kodak's first 0.01MP digital camera out of toaster parts in 1975—and executives buried it. #Kodak #StevenSasson #BusinessHistory",
        "tags": ["Kodak", "digital camera", "Steven Sasson", "tech history", "business failure", "documentary shorts", "hiddenledgerai", "business documentary"],
        "ig_tags": "#kodak #techhistory #businessfailure #innovation #untoldhistory",
        "pin": "Blockbuster passed on Netflix; Kodak buried digital cameras. Which fumble was worse? 👇",
    },
    {
        "link": "11_v2_redsquare.mp4",
        "source": str(BASE_DIR / "out" / "v2_redsquare.mp4"),
        "world": "1987 USSR Pulp Noir Aged Newsprint",
        "title": "Why Soviet Fighter Jets Let This Teenager Land",
        "desc": "German teen Mathias Rust flew a Cessna 750 km past Soviet radar and landed beside Moscow's Red Square in 1987. #MathiasRust #ColdWar #AviationHistory",
        "tags": ["Mathias Rust", "Red Square", "Cold War", "aviation history", "Kremlin", "documentary shorts", "hiddenledgerai", "true story"],
        "ig_tags": "#mathiasrust #coldwar #aviationhistory #untoldstories #historyfacts",
        "pin": "40 hours of flight time and he parked beside the Kremlin. Ballsy or pure luck? 👇",
    },
    {
        "link": "12_v8_flashcrash.mp4",
        "source": str(BASE_DIR / "out" / "v8_flashcrash.mp4"),
        "world": "Financial Times Warm Salmon Wire & Bedroom Rig",
        "title": "One Bedroom Computer Almost Broke Wall Street",
        "desc": "From his West London bedroom, Navinder Singh Sarao spoofed futures orders to trigger the 2010 Flash Crash. #FlashCrash #WallStreet #TradingHistory",
        "tags": ["2010 Flash Crash", "Navinder Singh Sarao", "Wall Street", "stock market crash", "trading history", "finance history", "documentary shorts", "hiddenledgerai", "true story"],
        "ig_tags": "#flashcrash #wallstreet #tradinghistory #stockmarket #financehistory",
        "pin": "He wiped $1T in sweatpants and drove a hatchback. Trading genius or market fraud? 👇",
    },
]

# 4 full days x 3 slots/day spaced cleanly 4h -> 6h -> 14h apart (EST: 08:00, 12:00, 18:00)
SLOTS_IST = [
    ("2026-12-14", 18, 30), ("2026-12-14", 22, 30), ("2026-12-15", 4, 30),
    ("2026-12-15", 18, 30), ("2026-12-15", 22, 30), ("2026-12-16", 4, 30),
    ("2026-12-16", 18, 30), ("2026-12-16", 22, 30), ("2026-12-17", 4, 30),
    ("2026-12-17", 18, 30), ("2026-12-17", 22, 30), ("2026-12-18", 4, 30),
]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--meta-only", action="store_true", help="Do not wipe/relink ready_all_12; update CSV/JSON configs only")
    args = ap.parse_args()

    BRAND_DIR.mkdir(parents=True, exist_ok=True)
    META_DIR.mkdir(parents=True, exist_ok=True)
    READY_DIR.mkdir(parents=True, exist_ok=True)
    if not args.meta_only:
        for old in READY_DIR.glob("*"):
            old.unlink()

    csv_path = BRAND_DIR / "upload_schedule.csv"
    autopost_queue = []

    with csv_path.open("w", encoding="utf-8", newline="") as f:
        writer = csv.writer(f)
        writer.writerow([
            "slot", "video_file", "title_yt", "yt_description", "yt_tags",
            "visual_world", "publish_ist", "publish_est", "pinned_comment_hook", "ig_hashtags"
        ])
        for idx, (v, (d, h, m)) in enumerate(zip(VIDEOS, SLOTS_IST), 1):
            src_p = pathlib.Path(v["source"])
            if not args.meta_only:
                if not src_p.exists():
                    raise FileNotFoundError(f"Missing video for slot {idx}: {src_p}")
                dst_p = READY_DIR / v["link"]
                os.link(src_p, dst_p)

            dt_ist = datetime.datetime.strptime(d, "%Y-%m-%d").replace(hour=h, minute=m, tzinfo=IST)
            dt_est = dt_ist.astimezone(EST)
            dt_utc = dt_ist.astimezone(datetime.timezone.utc)

            writer.writerow([
                idx,
                f"ready_all_12/{v['link']}",
                v["title"],
                v["desc"],
                ",".join(v["tags"]),
                v["world"],
                dt_ist.strftime("%Y-%m-%d %H:%M IST"),
                dt_est.strftime("%Y-%m-%d %H:%M EST"),
                v["pin"],
                v["ig_tags"],
            ])

            # 1) porjo/youtubeuploader -metaJSON per clip
            meta_json = {
                "title": v["title"],
                "description": v["desc"],
                "tags": v["tags"],
                "privacyStatus": "private",
                "madeForKids": False,
                "embeddable": True,
                "publicStatsViewable": True,
                "publishAt": dt_ist.isoformat(),
                "categoryId": "27",
                "language": "en",
                "containsSyntheticMedia": False,
                "hasPaidProductPlacement": False,
            }
            (META_DIR / f"{idx:02d}_{src_p.stem}.json").write_text(
                json.dumps(meta_json, indent=2, ensure_ascii=False), encoding="utf-8"
            )

            # 2) SamiSabarna/shorts-autopost compatible queue row (Hook on Line 1 above IG 90-char fold)
            autopost_queue.append({
                "id": f"hiddenledger-{idx:02d}-{src_p.stem}",
                "file": f"ready_all_12/{v['link']}",
                "scheduled_utc": dt_utc.strftime("%Y-%m-%dT%H:%M"),
                "title": v["title"],
                "youtube_description": v["desc"],
                "instagram_caption": f"{v['pin']}\n\n{v['desc'].split('#')[0].strip()}\n\n{v['ig_tags']}",
                "platforms": ["youtube", "instagram"],
            })

    (BRAND_DIR / "shorts_autopost_queue.json").write_text(
        json.dumps(autopost_queue, indent=2, ensure_ascii=False), encoding="utf-8"
    )
    print("Exported upload_schedule.csv, 12 youtubeuploader JSONs, and shorts_autopost_queue.json.")


if __name__ == "__main__":
    main()
