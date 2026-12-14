# Frame-by-Frame & Audio-by-Audio Viral Breakdown Study

Analyzed locally from downloaded MP4 renders + EBU R128 loudness profiling (`ffmpeg`) + `yt-dlp` channel telemetry across `@earnedits-com`, `@MagnatesMedia`, and `@JohnnyHarris`.

---

## 1. Benchmark Shorts Studied (Directly Inspected)

| ID | Creator | Topic | Views | Likes | Duration | Loudness (`LUFS` / `LRA`) |
|---|---|---|---:|---:|---:|---|
| `x58ked13sh8` | `@earnedits-com` | 1930 World Cup Uruguay | 328 | 5 | 36s | `-13.5 LUFS` / `1.9 LU` |
| `lZR08nTjHhY` | `@earnedits-com` | IKEA Effect Psychology | 165 | 5 | 44s | `-14.2 LUFS` / `1.9 LU` |
| `MwuD1TldQrI` | `@earnedits-com` | NVIDIA RTX Spark Interface | 447 | 17 | 49s | `-12.8 LUFS` / `1.9 LU` |
| `7BAxXzoRPx0` | `@earnedits-com` | VW "Lemon" / Pratfall Effect | 124 | 2 | 44s | `-14.4 LUFS` / `2.4 LU` |
| `jJ-BUyhNStk` | `@MagnatesMedia` | Why Post-It Notes Failed | 69,471 | 2,582 | 38s | `-9.3 LUFS` / `2.3 LU` |
| `J7D3yQB0XBo` | `@JohnnyHarris` | The Miami Briefcase Heist | 252,261 | 8,520 | 172s | `-18.1 LUFS` / `5.5 LU` |

*(Plus Instagram `@earn.edits` channel benchmark from `earn_edits_deep_research.md`: `113K–232K` views per story Reel.)*

---

## 2. Frame-by-Frame & Audio Breakdown by Style

### A. `@earnedits-com` Retro Mixed-Media Desk (`x58ked13sh8` — 1930 World Cup, 36s)
- **Scene Cut Timestamps (`0.28` threshold):** `2.17s, 6.67s, 8.44s, 10.0s, 15.39s, 16.72s, 17.72s, 18.39s, 22.61s, 23.89s, 30.0s, 33.78s`.
- **Hook (`0–4s`):** Overhead turf grass with rolling date ticker (`1926→1930`) + sneaker cleats cutout + spinning ball -> snap cut behind goal net with stadium banner -> overhead center circle with 4 player cutouts standing on chalk line. Zero CSS cards; immediate physical world immersion.
- **Content Body (`4–29s`):** Switches environments aggressively every few seconds:
  1. Bright blue sky + 3D airplane silhouette + giant red `"13"`;
  2. Overhead vintage sepia Uruguay map + red-sleeved human arms physically stamping `"DECLINED"` on Spain/England/Germany cards;
  3. Live grainy B&W + archival World Cup video footage (`film burn` & dust flicker);
  4. Zoom-out inside a curved 90s CRT TV stacked with magazines + toy hippo;
  5. 3D Earth with floating landmark cutouts (`Eiffel Tower`, `Statue of Liberty`, `Taj Mahal`) -> stadium tunnel POV.
- **CTA (`30–36s`):** Cutting-mat desk with human hands dropping a gilt frame showing a live UI screen -> yellow pixel-font finale.
- **Audio & SFX:** `-13.5 LUFS`, tight `1.9 LU` dynamics; rhythmic punchy risers, stadium swell, rubber-stamp thuds, CRT static crackle, tight voice pacing (~155 WPM).

### B. `@earnedits-com` Tech / UI Collage (`MwuD1TldQrI` — NVIDIA RTX Spark, 49s)
- **Hook (`0–6s`):** Bright Windows XP sky clouds with floating 1984 Macintosh -> smash cut to rich red casino felt table with flipping face cards holding a monitor -> cyan blueprint grid.
- **Content Body (`6–43s`):** Mechanical flip-board (`2026`) -> 3D tilted iPhone scrolling real NVIDIA press release -> native iOS `Reminder` dialog overlay -> cobalt blue desk with torn paper & crumpled paper balls (`CLIP Text Encode` node graph + dot matrix + terminal logs) -> green grid with postage stamps (`Dell, ASUS, MSI, HP, Lenovo`) -> bedroom desk with ticking clock & Win98 dialog -> bright textured orange screen with live AI prompt typing.
- **Takeaway:** Even inside one video, lighting flips constantly between bright daylight sky, felt red, dark cobalt desk, green grid, and warm orange paper.

### C. `@MagnatesMedia` Volumetric 3D Diorama (`jJ-BUyhNStk` — 69,471 views, 38s)
- **Hook (`0–2s`):** Literal flames engulfing sticky notes pinned to a wall (`POST-IT NOTES WERE A MASSIVE FAILURE`).
- **Visual Grammar:** Zero rounded UI rectangles, zero pill boxes, zero flat vector backgrounds! Every beat (`1.5–4s`) is a shallow-depth-of-field lit miniature scene with dramatic key/rim light and slow continuous 3D camera pushes: purple-lit chemistry desk -> macro note push -> frosted industrial backlight silhouette -> stained glass church glow -> spotlight overhead church hymnal -> crimson tabletop match-cut -> foreground silhouette reveal.
- **Typography & Captions:** Crisp centered wide uppercase white captions **with zero pill background** (`2–3` words per beat, soft drop shadow).
- **Audio:** `-9.3 LUFS` hot commercial master; dramatic baritone narration over pulsing cinematic drone, fire crackle, paper flips, and smooth low-pass transition whooshes (not monotonous loud booms).

### D. `@JohnnyHarris` Pulp-Noir Evidence Collage (`J7D3yQB0XBo` — 252,261 views)
- **Visual Grammar:** Warm studio host + CRT dual-screen call -> cutout pulp collage on real textures (pink neon `Miami 1973` over plane silhouette, businessman at airstairs casting hard directional shadows, orange muscle car at neon `"Airport"`, close-up walking red heels & wingtips on hardwood planks, macro IRS camera flash, macro pan across handwritten blue-ink bank ledger & yellow-highlighted *NY Times* clippings).
- **Captions:** Compact rounded dark capsules (`rgba(15,15,15,0.88)`) hugging bottom center cleanly.
- **Audio:** `-18.1 LUFS` / `5.5 LU` dynamic storytelling mix with realistic foley (footsteps, jet pass, camera flash, paper turns, natural silence gaps before twists).

---

## 3. Why Our First 5 Videos Looked the Same (Root Cause Audit)

1. **Shared UI Widget Kit (`EditorialType.tsx` + `Overlays.tsx`):** All 5 imported `HighlightPill` + `StampBadge` + `SubtitlePillBar` + `Anton/Playfair/Montserrat`. Recoloring boxes did not change visual DNA.
2. **Dark-Mode CSS Rectangle Crutch:** Videos 1–5 each used only `0–1` real image and filled `~80%` of shots with dark (`#05080A`–`#120F0C`) centered Flexbox rectangles with thick colored borders.
3. **Identical Beat-1 Opening:** Videos 1, 2, 3, and 5 all started with `CrashZoomRig -> Framed Photo + Pill -> Left WhipPan -> Giant Anton`.

---

## 4. Non-Negotiable Rules for the Rebuild (v3 Upgrade)

Every video in a batch MUST differ across **5 independent axes**:
1. **Material & Lighting Polarity:** Alternate bright daylight paper / wood / parchment / sky against deep volumetric chiaroscuro / cobalt blueprint — never two dark-mode CSS slide decks back-to-back.
2. **Visual Density (`>= 4–5` real photographic/illustrated/cutout plates per 30s video):** Every 3–6 second story section gets an authentic scene plate, cutout prop, archival print, or 3D environment rather than empty vector boxes.
3. **Per-Video Typography & Caption System:** Dedicated display + body font and dedicated subtitle treatment (no pill vs gilt placard vs dark ink strip vs cyan monospace bar vs black drop-shadow).
4. **Non-Repeating Opening Hooks (Beats 0–3s):** Macro pull-out, airborne cutout parallax, physical store/desk POV, burning/lit 3D diorama dolly, chiaroscuro candlelight reveal.
5. **Custom Foley & Mix Identity:** Match foley and dynamic arc to the world (blueprint clicks, typewriter/projector, tape clacks, fire crackle/sub-bass, brushstrokes/gavel).
