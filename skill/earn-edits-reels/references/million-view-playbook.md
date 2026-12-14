# Million-View Shorts & Reels Engineering Playbook (2025–2026 Verified)

Distilled from primary metadata/transcript audits (`@MagnatesMedia`, `@HowMoneyWorks`, `@JohnnyHarris`, `@VisualVenture`) and verified 2025–2026 platform datasets (YouTube Creator Insider, Adam Mosseri / Meta System Cards, Buffer, Metricool, VidIQ).

---

## 1. Algorithmic Retention & Distribution Gates

| Platform | Primary Breakout Gates | Target Benchmark |
|---|---|---|
| **YouTube Shorts** | **Viewed vs. Swiped Away (VVSA)** + **Engaged Views** + **APV** | **March 31, 2025 update:** Any start/replay counts as a **View**, while genuine watches past threshold count as **Engaged Views** (used for YPP & revenue). Target `>= 75–85%` Viewed; `>= 80–90%` APV (`25–38s`) or **`105–125%+`** via syntactic loop |
| **Instagram Reels** | **Watch Time**, **Sends per Reach (DM Shares)**, **Likes per Reach**, **3s Hold**, **Trial Reels** | `>= 60–65%+` 3s hold; test risky hooks on non-followers via **Trial Reels**; `4:5`/`3:4` centered grid covers |

> **July 15, 2025 YouTube "Inauthentic Content" Rule:** AI voices/TTS are **explicitly permitted**, provided adjacent uploads vary structurally and deliver distinct storytelling—never mass-produced identical templates or `In [YEAR]` clones.

---

## 1B. Container, Color Space, Closed-GOP & Audio Parity (`YouTube Help` + `Meta Graph API`)

- **Color Space & Range:** Set `remotion.config.ts` to `jpeg` + `setJpegQuality(98)` and ALWAYS run `-vf "scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p"` + `-pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv` (so full-range JPEG `yuvj420p` / `bt470bg` converts cleanly without BT.601 dark washout or headless PNG timeout).
- **Closed GOP & Edit Lists:** Force `-profile:v high -level:v 4.1 -g 15 -keyint_min 15 -sc_threshold 0 -bf 2 -flags +cgop` (`0.5s` GOP = YouTube `fps/2` spec & well under Meta's `<= 2s` cap) plus `-movflags +faststart -use_editlist 0`.
- **Two-Pass Broadcast Audio & Trim:** Trim `edge-tts` opening silence (`190–230 ms`) down to `<= 25 ms` before shifting `WordBoundary` cues; run two-pass linear `loudnorm` at `I=-14.0:TP=-1.5:LRA=5.5` pre-AAC and mux `-c:a aac -b:a 384k -ar 48000` (preventing `96 kHz` `loudnorm` upsampling & `-0.7 dBFS` peak clipping).
- **Small-Channel `VP9` Trigger:** `1080×1920` on 0-sub channels often gets compressed to blurry `avc1`; optional `1440×2560` (`lanczos` + `-maxrate 24M`) forces YouTube `vp09` while remaining inside Meta's `<= 1920` column limit (keep `Unlisted/Private` 1–2h so VP9 finishes processing before publish).

---

## 2. Hook, Pacing & Loop Rules

1. **Ban Textbook `"In [YEAR]..."` Openers:** Start frame `0.0s` directly inside an urgent 2nd-person crisis, impossible number, or physical artifact (`"Your screen just lost $163,000 a second..."`).
2. **Mandatory `0.8s–1.5s` Visual Pattern Interrupt:** Never hold frame 0 static past `1.5s`; fire a micro-cut, card slam, number tick, or redaction highlight before the viewer's thumb swipes.
3. **Every Claim Gets a Proof (`ASL 1.5s–2.2s`):** `18–26` micro-shots per `32–40s` cut. Pair every beat with J-cut SFX (`-4 frames`) + sub-bass landing hit + tactile foley.
4. **Universal `9:16` Safe Center Box (`x: 60..900, y: 270..1440`):** Keep captions at `y: 1210–1390` (`bottom: 490–560px`) at `66–86px` so Shorts & Reels bottom/right UI overlays never cover words.
5. **Cold Syntactic Loop End (Zero Moral Outro Cards):** Cut cold without music fade on an unfinished transition phrase flowing straight back into Frame 0 word 1.

---

## 3. Non-Spoiler Metadata Synergy

- **Category:** `Education` (observed on 5/5 audited `@MagnatesMedia` & `@HowMoneyWorks` viral Shorts).
- **Video Title (`<= 52–60 chars`):** Curiosity-gap entity + stakes **without spoiling the twist** or wasting characters on `#shorts` unless needed (e.g., *"He Tried to Sell His Startup for $50M—They Laughed"* instead of *"Blockbuster Laughed at Buying Netflix for $50M #shorts"*).
- **Description (`150` char lead):** Clean natural keywords in first 2 lines for LLM/AI topic classification + **2–4** niche hashtags (`#Shorts` optional on YT; **strictly 3–5 niche tags max on IG**, zero `#fyp` spam).
- **Pinned Comment Loop Trap:** Ask a polarizing question—readers opening comments keep the Short looping silently in background, lifting APV.
- **Mandatory Disclosures:** Always set **`Not made for kids`**; disclose realistic synthetic media (`containsSyntheticMedia`) only when imagery/voice could be mistaken for real unedited people/events (not stylized animated/archival motion docs).

---

## 4. Cadence, Posting Clocks & Sanctioned Upload Paths

- **3/Day Multi-TimeZone Slots (`4–6h` spacing, EST + IST synced):**
  - **Slot A (`18:30 IST` / `08:00 AM EST`):** India prime evening + US morning commute (`@MagnatesMedia` `07:21–08:42 EST` hit zone)
  - **Slot B (`22:30 IST` / `12:00 PM EST`):** India night wind-down + US lunch (`@MagnatesMedia` `273K` `11:52 EST` hit zone)
  - **Slot C (`04:30 IST next day` / `06:00 PM EST`):** Buffer's #1 US evening prime surge (`4–9 PM EST`)
- **0-Sub Warning:** Complete **YouTube Studio Phone Verification (Intermediate Features)** BEFORE batch scheduling 3/day (`scheduled` uploads count toward unverified daily caps). Expect 24–72h cold-start delay (`Shown in Feed`) on brand-new channels; never panic-delete 0-view Shorts.
- **Sanctioned Upload Tools:** Official Google **YouTube Data API v3** (`videos.insert` `100` uploads/day dedicated bucket, `status.publishAt`, `channelBanners.insert`, `channels.update`, OAuth Consent Screen **`In Production`** so refresh tokens never expire in 7 days), `porjo/youtubeuploader` (Go binary), or `SamiSabarna/shorts-autopost` (YouTube v3 + Buffer API via GitHub Pages for IG Reels). Never use password-scraping browser bots (`fawazahmed0/youtube-uploader`, `instagrapi`).
