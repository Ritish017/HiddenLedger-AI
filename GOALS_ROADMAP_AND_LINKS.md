# Session Goal, Original Research Links & Wave 3 Content Roadmap

This document captures the full strategic mission from Message #1 of this project: every seed URL originally provided for analysis, the exact short-form documentary quality bar we engineered, and the next 12 ready-to-produce episode blueprints (`Ep 13–24`).

---

## 1. Original Links & Benchmarks Researched From Start to Finish

### A. Initial Seed Channel (`Turn 1`)
- **Primary Instagram Reference:** https://www.instagram.com/earn.edits?jplx=dG5lc3RocjJ4amNr (`@earn.edits`, 60.3K followers, 104 posts — 36+ reels cataloged, hitting `113K–232K` views on story Reels vs `7.8K–24K` on promo spots)
- **Associated EarnEdits Ecosystem:**
  - Instagram Sister Account: https://www.instagram.com/earnera.co/ (`@earnera.co`)
  - YouTube Shorts Channel: https://www.youtube.com/@earnedits-com (`44` videos audited via `yt-dlp`; UNIX timestamps in `research/channel_audit/earnedits-com_shorts.txt`)
  - Lead Editor Collaborator: https://www.youtube.com/@ErfanTalebizadeh & https://www.instagram.com/erfantalebizadeh._/

### B. Million-View Benchmark Channels Added via Deep Research
| Channel | Platform | Subscribers / Scale | Why Studied & Exact Artifacts Saved |
|---|---|---:|---|
| **`@MagnatesMedia`** | YouTube | `1.86M` | Pixel audit of Amber `#FFA808` DP; 15 Shorts UNIX timestamps (`2025-02-12` 3/day spacing & `273,341` view peak); full metadata & spoken transcripts of `xxO81tbylKs`, `N6IWoMOSPEU`, `d4hypdMl3G4`, and `-9.3 LUFS` 3D diorama teardown (`jJ-BUyhNStk`) |
| **`@JohnnyHarris`** | YouTube | Global doc leader | Frame-by-frame & audio (`-18.1 LUFS`, `5.5 LU` dynamic foley) teardown of `J7D3yQB0XBo` (`252,261` views) — tactile archival newsprint macro pans + yellow highlighters |
| **`@HowMoneyWorks`** | YouTube | `1.77M` | Audited high-view zero-spoiler business/curiosity Shorts (`HG2KQJExaYI` `113.6K`, `oQBssOH06Hg` `97.5K`, 100% Category `Education`) |
| **`@fern-tv`** | YouTube | `5.77M` | Electric high-contrast DP audit (`#00FF49` + minimal black `f`) & 3D documentary craft |
| **`@ModernMBA`** / **`@BusinessCasual`** / **`@VisualVenture`** | YouTube | `861K`–`2.07M` | Naming patterns, minimal `98×98px` & `32×32px` DP legibility, and bio/funnel structuring |

### C. Local Reference Inspection Set (`ref_study` Metadata Ledger)
*(Six benchmark MP4s downloaded strictly for local EBU R128 loudness & cut-cadence analysis; not redistributed in Git to respect creator copyright.)*
1. `x58ked13sh8` (`@earnedits-com` — 1930 World Cup, `36s`, `-13.5 LUFS`, `12` cuts)
2. `lZR08nTjHhY` (`@earnedits-com` — IKEA Effect, `44s`, `-14.2 LUFS`)
3. `MwuD1TldQrI` (`@earnedits-com` — NVIDIA RTX Spark, `49s`, `-12.8 LUFS`)
4. `7BAxXzoRPx0` (`@earnedits-com` — VW Lemon, `44s`, `-14.4 LUFS`)
5. `jJ-BUyhNStk` (`@MagnatesMedia` — Post-It Notes Failure, `38s`, `69.4K` views, `-9.3 LUFS`)
6. `J7D3yQB0XBo` (`@JohnnyHarris` — Miami Briefcase Heist, `172s`, `252.2K` views, `-18.1 LUFS`)

### D. Audited Upload & Automation Repositories
- [`porjo/youtubeuploader`](https://github.com/porjo/youtubeuploader) (`902★`, Apache-2.0) — exported 12 ready `-metaJSON` files in `brand_kit/youtubeuploader_meta/`
- [`SamiSabarna/shorts-autopost`](https://github.com/SamiSabarna/shorts-autopost) (MIT) — YouTube v3 + Buffer GraphQL via GitHub Pages staging (`brand_kit/shorts_autopost_queue.json`)
- [`gitroomhq/postiz-app`](https://github.com/gitroomhq/postiz-app), [`Matthew-Selvam/Open-Dispatch`](https://github.com/Matthew-Selvam/Open-Dispatch), [`visiansystems/feedkeeping-bulk-scheduler`](https://github.com/visiansystems/feedkeeping-bulk-scheduler), and [`Panniantong/Agent-Reach`](https://github.com/Panniantong/Agent-Reach)

---

## 2. Core Channel Goal: What Type of Content We Must Consistently Achieve

**Mission:** Turn **HiddenLedgerAI** (`UC_GfipTQyTphvGANBGOAR8g`) into a repeatable **1M+ view short-form documentary studio** on YouTube Shorts & Instagram Reels.

### Content Pillars
Every video uncovers a **verifiable, counterintuitive hidden mechanism** across 4 high-RPM/high-share themes:
1. **Million/Billion-Dollar Typos & Software Glitches** (*Knight Capital $440M, Mariner 1, Bangladesh Bank SWIFT, Mars Orbiter*)
2. **Corporate Blindness & Refused Deals** (*Blockbuster vs Netflix, Kodak 1975 Digital Camera*)
3. **Audacious Financial Collapses & Rogue Accounts** (*Barings Bank Account 88888, 2010 Flash Crash*)
4. **Unbelievable Historical Anomalies & Heists** (*Victor Lustig Eiffel Tower, Fake Vermeer, Mathias Rust Red Square, Million Dollar Homepage*)

### Non-Negotiable Million-View Craft Bar (`skill/earn-edits-reels`)
1. **Zero Template Repetition:** Adjacent uploads MUST flip **material/lighting polarity**, **font stack**, **caption design**, and **0.0s hook structure**.
2. **Ban `"In [YEAR]..."` Openers:** Frame `0.0s` launches inside active 2nd-person tension or numerical shock, followed by a **mandatory visual pattern interrupt within `0.8s–1.5s`**.
3. **Fast Bespoke Micro-Pacing (`ASL 1.5s–2.2s`):** `18–26` rapid visual cuts/state shifts per `28–42s` episode (`Every Claim Gets a Visual Proof`).
4. **Universal Cross-Platform Safe Zone (`x: 68..895, y: 280..1435`):** Never place captions or key numbers behind YouTube Shorts or Instagram Reels bottom/right UI overlays.
5. **Cold Syntactic Infinite Loop (`>100% APV`):** Cut cold without fade-outs on an unfinished conjunction feeding straight back into Frame 0 word 1 (matching `v9_knight_capital.mp4`).
6. **Broadcast Audio Parity (`-13.2` to `-13.6 LUFS`, `48 kHz AAC`):** Sidechain-ducked underscore with `2 kHz` pocket carve so phone speakers hit full clarity at `t = 0.0s`.
7. **Zero-Spoiler Titles (`<= 55 chars`) & Clean Metadata:** Category `Education` (`27`), first-150-char SEO description, `3` focused hashtags (`3–5` max on IG), debate-question pinned comment, and `4h/6h/14h` multi-timezone spacing (`18:30 / 22:30 / 04:30 IST`).

---

## 3. Immediate Launch Checklist + Wave 3 Video Queue (Next 12 Episodes Ready to Produce)

### Open Action Items From This Session
- [x] Channel `HiddenLedgerAI` created (`UC_GfipTQyTphvGANBGOAR8g`), non-AI Banner live, Category `Education`, clean keywords saved, Audience `Not made for kids`.
- [x] All **12** existing Shorts remastered to `-13.4` to `-13.6 LUFS`; **Slots 01–10 scheduled live via API** (`19GoXQgjh0Y`–`TNVs1oh0tUw`).
- [ ] **Upload DP Avatar manually** in Studio Customization (`brand_kit/HiddenLedger_DP_Clean_Amber_800x800.png`) -> Publish.
- [ ] **Complete Phone Verification** (`Studio -> Settings -> Channel -> Feature eligibility -> Intermediate features`), then run `python scripts/yt_api_schedule_all.py` to schedule remaining **Slots 11 & 12** (`v2_redsquare.mp4`, `v8_flashcrash.mp4`).
- [ ] **Launch Instagram `@HiddenLedgerAI`** (Creator account, DP, bio, 3–5 tags via `brand_kit/shorts_autopost_queue.json` or Meta Business Suite).

### Wave 3 Video Backlog (`Ep 13–24` — Ready to Direct & Render)
Every queued topic below pairs a distinct visual world + non-spoiler title + `0.0s` active paradox hook (zero `"In [year]..."` openers):

| Ep | Topic & Real Historical Hook | Distinct Visual World | Non-Spoiler Title (`<= 55 chars`) |
|---:|---|---|---|
| **13** | **Ariane 5 Flight 501 (1996):** `64-bit` float crammed into `16-bit` reused code blew up a `$370M` ESA rocket `37` seconds after liftoff | *Daylight French Guiana Launch Telemetry & Red Overflow Register* | `37 Seconds After Liftoff, 1 Number Blew Up $370M` |
| **14** | **The $2.13 Million Comma (Rogers vs. Aliant 2006):** One misplaced comma inside a `14`-page contract let a partner cancel `5` years early | *Cream Legal Brief Macro Pan & Crimson Red-Pencil Strike* | `One Misplaced Comma Cost This Company $2.13 Million` |
| **15** | **Mizuho "Fat-Finger" Typo (2005):** Typed `610,000` shares at `1 yen` instead of `1` share at `610,000 yen` — losing `$225M` on Tokyo Stock Exchange | *2005 Tokyo Trading Desk Amber CRT & Paper Order Slip* | `He Swapped Two Numbers—And Lost $225M in Minutes` |
| **16** | **Stanislav Petrov (1983):** Soviet radar screamed `5` US nuclear missiles incoming; he trusted a hunch instead of pressing the launch button | *1983 Serpukhov-15 Phosphor Radar Screen & Bakelite Safety Cap* | `His Radar Showed 5 Nukes Inbound—Why Didn't He Fire?` |
| **17** | **American Airlines Unlimited Pass (1981):** Sold lifetime unlimited First-Class seats for `$250K`; one flyer booked `10,000` flights costing `$21M` | *Brushed Aluminum Solari Split-Flap Board & Gold Ticket* | `They Sold Unlimited First-Class Flights—Big Mistake` |
| **18** | **Pepsi's 1989 Soviet Navy (17 Submarines):** USSR had no convertible cash for Pepsi syrup, so they traded warships for soda | *1989 Cold-War Cobalt Soda Can & Steel Submarine Cutout* | `How Pepsi Briefly Owned 17 Submarines and 3 Warships` |
| **19** | **Gregor MacGregor's Fake Country (1822):** Sold bonds and boat tickets to an imaginary Caribbean nation (`Poyais`) in high-society London | *Regency Engraved Parchment Ledger & Fake Emerald Banknote* | `He Sold Real Estate in a Country That Never Existed` |
| **20** | **NASA Recorded Over Original Apollo 11 Tapes:** `45` boxes of raw high-res Moon landing telemetry were wiped to reuse `$100` magnetic tape | *1969 Ampex Reel-to-Reel Tape Deck & Sunlit Archive Vault* | `Why NASA Quietly Recorded Over the Moon Landing` |
| **21** | **Sleipner A Platform Collapse (1991):** Finite-element software miscalculated shear stress by `47%` and sank a `$700M` concrete rig like a rock | *Nordic Blueprint Concrete Cross-Section & Sonar Pressure Meter* | `Why a $700M Offshore Oil Rig Sank Like a Stone` |
| **22** | **14-Year-Old Hacked City Trams With a TV Remote (Łódź 2008):** Rewired infrared remote switched live track junctions and derailed 4 trams | *Midnight Cobblestone Diorama & Glowing Infrared Beam Map* | `A 14-Year-Old Derailed City Trams With a TV Remote` |
| **23** | **Why "Black Boxes" Are Neon Orange:** Early photographic recorders sat inside blackened foil housings until crash investigators painted titanium shells bright orange | *Clean Aerospace Hangar Grid & Titanium Cutaway Shell* | `Why Every Airplane's "Black Box" Is Actually Orange` |
| **24** | **Inverted Jenny Stamp (1918):** Post office clerk accidentally printed `100` sheets with the biplane upside down; one stamp sold for `$2M` | *Warm Oak Philatelist Workbench, Brass Loupe & Perforated Sheet* | `A Printer Fed 1 Paper Backwards—Now It's Worth $2M` |
