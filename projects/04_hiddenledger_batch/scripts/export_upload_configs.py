"""Canonical 12-video metadata, 3/day & 1/day warmup schedule CSV, porjo/youtubeuploader JSONs,
and SamiSabarna/shorts-autopost queue/config exporter for HiddenLedgerAI.
"""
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
        "title": "One Untested Checkbox Blew $440M in 45 Minutes",
        "desc": "Imagine watching $163,000 vanish every second while 7 of 8 servers ran fine. The 2012 Knight Capital deployment glitch shook Wall Street in 45 minutes. #KnightCapital #FinanceHistory #Trading",
        "tags": ["Knight Capital", "finance history", "coding bug", "Wall Street", "trading disaster", "2012", "software glitch", "stock market"],
        "ig_tags": "#financehistory #stockmarket #codingfail #wallstreet #hiddenledger",
        "pin": "Would you ever ship production code manually across 8 servers without a checklist? 👇",
    },
    {
        "link": "02_v3_blockbuster.mp4",
        "source": str(BASE_DIR / "out" / "v3_blockbuster.mp4"),
        "world": "Daylight Ivory Retail Collage",
        "title": "He Tried to Sell His Startup for $50M—They Laughed",
        "desc": "A tiny DVD-by-mail startup walked into a Dallas boardroom asking for $50 million. Protecting late fees cost the giant everything within a decade. #BusinessHistory #Entrepreneurship #CaseStudy",
        "tags": ["Netflix", "Blockbuster", "business history", "entrepreneurship", "corporate collapse", "$50M deal", "case study"],
        "ig_tags": "#businessfailure #entrepreneurship #marketinghistory #startupstory #hiddenledger",
        "pin": "Honestly, in 2000 when nobody had fast internet, would you have paid $50M either?",
    },
    {
        "link": "03_v4_swift.mp4",
        "source": str(BASE_DIR / "out" / "v4_swift.mp4"),
        "world": "MagnatesMedia 3D Fire Vault Diorama",
        "title": "How One Misspelled Word Stopped a $951M Bank Heist",
        "desc": "Hackers already held the keys to nearly $1 billion in central bank reserves. One tiny five-letter spelling error triggered an alarm that saved almost $870M. #CyberHeist #FinanceHistory #Banking",
        "tags": ["Bangladesh Bank heist", "SWIFT heist", "cyber heist", "finance history", "typo", "bank robbery", "81 million"],
        "ig_tags": "#cyberheist #financehistory #bankheist #untoldstories #hiddenledger",
        "pin": "Losing $870,000,000 because you typed 'Fandation' instead of 'Foundation' — worst typo in history?",
    },
    {
        "link": "04_mariner1_typo_reel.mp4",
        "source": r"C:\Users\kurma\.gemini\antigravity\scratch\earn-edits-mariner1\out\mariner1_typo_reel.mp4",
        "world": "1962 NASA Blueprint & Telemetry Newsprint",
        "title": "A Single Missing Line Vaporized an $18.5M Rocket",
        "desc": "Two hundred ninety seconds after liftoff toward Venus, an $18.5M rocket veered off course and had to be destroyed. One missing mathematical overbar changed software history. #NASA #SpaceHistory #Engineering",
        "tags": ["Mariner 1", "NASA", "software bug", "space history", "engineering disaster", "overbar", "1962"],
        "ig_tags": "#spacehistory #nasa #engineeringfails #coding #hiddenledger",
        "pin": "One horizontal line above the letter R cost $18.5M in 1962 — what's the smallest bug you've ever shipped?",
    },
    {
        "link": "05_v6_barings.mp4",
        "source": str(BASE_DIR / "out" / "v6_barings.mp4"),
        "world": "1995 SIMEX Trading Pit Chalkboard & Pink Slips",
        "title": "The Secret Account That Sold a 233-Year-Old Bank for £1",
        "desc": "One young Singapore trader controlled both the desk and the back office. Hidden losses inside error account 88888 silently crossed $1.3B and ended a 233-year dynasty. #Banking #FinanceHistory #StockMarket",
        "tags": ["Barings Bank", "Nick Leeson", "Account 88888", "bank collapse", "finance history", "1995", "ING"],
        "ig_tags": "#financehistory #bankcollapse #stockmarket #wallstreet #truecrime",
        "pin": "Account '88888' buried $1.3 Billion until a 233-year-old British bank sold for £1. How did nobody check?",
    },
    {
        "link": "06_eiffel_heist_reel.mp4",
        "source": r"C:\Users\kurma\.gemini\antigravity\scratch\earn-edits-reel\out\eiffel_heist_reel.mp4",
        "world": "1925 Paris Sepia Con-Artist Paper Cutout",
        "title": "The Con Artist Who Sold the Eiffel Tower Twice",
        "desc": "A Parisian scrap dealer paid a suitcase of cash believing the city wanted 7,300 tons of iron torn down quietly. A month later, the con artist came back for round two. #History #TrueCrime #Paris",
        "tags": ["Victor Lustig", "Eiffel Tower", "con artist", "history", "true crime", "1925", "Paris"],
        "ig_tags": "#historyfacts #conartist #paris #truecrime #crazyhistory",
        "pin": "He literally sold the Eiffel Tower, waited a month, and came back to sell it a SECOND time. Genius or insane?",
    },
    {
        "link": "07_v1_mars.mp4",
        "source": str(BASE_DIR / "out" / "v1_mars.mp4"),
        "world": "Cobalt NASA JPL Blueprint Workbench",
        "title": "Two Teams Used Different Rulers—Then This Crashed",
        "desc": "After a 9-month voyage to Mars, a $125M orbiter vanished in thin atmosphere because one lab sent pound-seconds to software expecting metric newtons. #NASA #Engineering #ScienceHistory",
        "tags": ["Mars Climate Orbiter", "NASA", "engineering fail", "metric vs imperial", "space history", "1999"],
        "ig_tags": "#nasa #engineeringfails #metric #spacefacts #sciencehistory",
        "pin": "Imperial pounds vs. metric newtons burned $125M above Mars. Why hasn't the world picked one system yet?",
    },
    {
        "link": "08_v5_vermeer.mp4",
        "source": str(BASE_DIR / "out" / "v5_vermeer.mp4"),
        "world": "Baroque Museum Chiaroscuro Gallery",
        "title": "He Proved His Innocence by Faking a Masterpiece",
        "desc": "Facing execution for selling national art to Hermann Goring, a Dutch painter asked judges for a canvas and badger brushes in court to reveal the greatest forgery of WWII. #ArtHistory #WW2 #TrueCrime",
        "tags": ["Han van Meegeren", "Vermeer forgery", "art history", "WW2 history", "true crime", "heist"],
        "ig_tags": "#arthistory #ww2history #truecrime #crazyhistory #storytime",
        "pin": "He escaped the gallows by painting a fake masterpiece in front of the judge. Genius or criminal?",
    },
    {
        "link": "09_million_pixels_reel.mp4",
        "source": r"C:\Users\kurma\.gemini\antigravity\scratch\earn-edits-million-pixels\out\million_pixels_reel.mp4",
        "world": "2005 Retro OS Browser Grid",
        "title": "How a Broke Student Sold 1,000,000 Pixels for $1M",
        "desc": "To pay tuition without loans, a 21-year-old built a 1,000-by-1,000 pixel webpage and sold each tiny square for $1. BBC, CNN, and major brands fought for the final pixels. #InternetHistory #BusinessStory #2005",
        "tags": ["Million Dollar Homepage", "Alex Tew", "internet history", "startup story", "marketing", "2005"],
        "ig_tags": "#internethistory #entrepreneurship #businessstories #nostalgia #marketing",
        "pin": "Would anyone click a static 1,000,000-pixel ad grid if someone launched it today?",
    },
    {
        "link": "10_v7_kodak.mp4",
        "source": str(BASE_DIR / "out" / "v7_kodak.mp4"),
        "world": "1975 Crimson Darkroom & White Slide Lightbox",
        "title": "They Secretly Built This in 1975—Then Locked It Up",
        "desc": "An engineer built a working digital prototype out of toaster parts and a cassette tape in 1975. Terrified of cannibalizing film rolls, executives buried it for decades. #TechHistory #BusinessCase #Innovation",
        "tags": ["Kodak", "digital camera", "Steven Sasson", "tech history", "business failure", "1975"],
        "ig_tags": "#techhistory #innovation #businessfailure #marketinghistory #untoldhistory",
        "pin": "Kodak invented digital photography in 1975 and locked it away. Why do giant companies fear their own inventions?",
    },
    {
        "link": "11_v2_redsquare.mp4",
        "source": str(BASE_DIR / "out" / "v2_redsquare.mp4"),
        "world": "1987 USSR Pulp Noir Aged Newsprint",
        "title": "A 19-Year-Old Flew Straight Through Soviet Defense",
        "desc": "With less than 40 hours of flight experience, a German teenager rented a Cessna, flew 750 km through Cold War radar, and touched down right beside Moscow's Red Square. #ColdWar #Aviation #History",
        "tags": ["Mathias Rust", "Red Square", "Cold War", "aviation history", "1987", "history mystery"],
        "ig_tags": "#coldwar #aviationhistory #historyfacts #untoldstories #documentary",
        "pin": "How did a 19-year-old pilot in a Cessna get mistaken for friendly by Soviet jets and land near Red Square?",
    },
    {
        "link": "12_v8_flashcrash.mp4",
        "source": str(BASE_DIR / "out" / "v8_flashcrash.mp4"),
        "world": "Financial Times Warm Salmon Wire & Bedroom Rig",
        "title": "How One Bedroom Trader Erased $1 Trillion in 36 Min",
        "desc": "Operating from a suburban bedroom in West London, one lone futures trader spooked Wall Street's automated algorithms and wiped nearly $1 trillion in 36 chaotic minutes. #WallStreet #FlashCrash #Trading",
        "tags": ["2010 Flash Crash", "Navinder Singh Sarao", "Wall Street", "stock market crash", "trading", "finance history"],
        "ig_tags": "#stockmarket #flashcrash #tradinghistory #wallstreet #financehistory",
        "pin": "One trader in sweatpants wiped $1 Trillion off US markets from his parents' bedroom — how fragile was Wall Street?",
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
    import csv
    BRAND_DIR.mkdir(parents=True, exist_ok=True)
    META_DIR.mkdir(parents=True, exist_ok=True)
    READY_DIR.mkdir(parents=True, exist_ok=True)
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

            # 2) SamiSabarna/shorts-autopost compatible queue row
            autopost_queue.append({
                "id": f"hiddenledger-{idx:02d}-{src_p.stem}",
                "file": f"ready_all_12/{v['link']}",
                "scheduled_utc": dt_utc.strftime("%Y-%m-%dT%H:%M"),
                "title": v["title"],
                "youtube_description": v["desc"],
                "instagram_caption": f"{v['desc'].split('#')[0].strip()}\n\n{v['pin']}\n\n{v['ig_tags']}",
                "platforms": ["youtube", "instagram"],
            })

    (BRAND_DIR / "shorts_autopost_queue.json").write_text(
        json.dumps(autopost_queue, indent=2, ensure_ascii=False), encoding="utf-8"
    )
    print(f"Exported 12 ready hardlinks, upload_schedule.csv, 12 youtubeuploader JSONs, and shorts_autopost_queue.json.")


if __name__ == "__main__":
    main()
