# EarnEdits Visual System & Motion Grammar

Reference specifications distilled from frame-by-frame inspection of `@earn.edits` Reels (`232K` *Warren Buffett*, `194K` *The Scream*, `158K` *Project A119*, `88K` *GTA VI*, `18.7K` *13 Animation Principles*).

---

## 1. Canvas & Timing
- **Dimensions:** `1080 × 1920` (9:16 vertical)
- **Frame Rate:** `30 fps` base (`12 fps` stepped motion via `Math.floor(frame / 2.5)` for paper cutouts and film grain)
- **Sweet-Spot Duration:** `35 – 45 seconds` (`1050 – 1350` frames)
- **Visual Cadence:** 1 major scene cut every `4–7 seconds`, plus micro-entrances (pills, stamps, highlights, odometers) every `1.5–2.5 seconds`

---

## 2. Color Palettes (By Scene Mood)

### Retro Editorial / Finance (Buffett Archetype)
- Crimson Red: `#B91C1C` / `#DC2626`
- Warm Cream Paper: `#F5EFE6` / `#EDE4D3`
- Cutting-Mat Emerald: `#12382B`
- Charcoal Ink: `#111827` / `#090A0D`
- Highlight Yellow: `#FACC15`

### Vintage Art / Historical Documentary (*The Scream* / *Project A119*)
- Gallery Charcoal: `#121316`
- Spotlight Amber: `rgba(251, 191, 36, 0.22)`
- Walnut Wood: `#1C140E` / `#8B5A2B`
- Newsprint Cream: `#EFE6D5`
- Nuclear / Urgency Red: `#EF4444`

### Cyber / True-Crime Thriller (*GTA VI* Archetype)
- Midnight Slate: `#0F172A`
- Terminal Neon Green: `#22C55E`
- Cyan Accent: `#38BDF8`
- Sunset Contrast: `#F97316` → `#7C3AED`

---

## 3. Per-World Typography & Caption Matrix (NO Single Font Default)

Never reuse the same font stack or caption bar across back-to-back videos. Match typography and subtitles to the video's visual world:

| World Archetype | Display / Serif / Mono Stack | Caption Style (`bottom: 490–560px`, strict safe box `y <= 1440px`, `66–86px`) |
|---|---|---|
| **Blueprint / Engineering** | `Space Grotesk` Bold + `JetBrains Mono` | Cyan/White monospace spec bar (`rgba(10,36,99,0.9)`, `1px solid #38BDF8`) |
| **Pulp Noir / Archival Newspaper** | `Playfair Display` Bold + `Courier Prime` | Dark compact Johnny-Harris pill (`rgba(15,15,15,0.88)`) OR black ink on cream strip |
| **Daylight Editorial / Retail Nostalgia** | `Oswald` / `Bebas Neue` + `Montserrat Black` | Heavy drop-shadow ink over bright paper (`zero dark box`) or highlighter strips |
| **Volumetric 3D Diorama (`MagnatesMedia`)** | `Montserrat Black` wide tracked (`0.08em`) | **Pure uppercase white captions + soft drop shadow (`ZERO pill box`)** |
| **Museum Chiaroscuro / Art History** | `Cormorant Garamond` Bold/Italic | Warm museum placard (`#F5EFE6` on `rgba(28,20,14,0.88)`, gilt `1px` border) |

- **Chunking Rule (All Styles):** `2–4` words per cue, sprung on exact `WordBoundary` timestamp, never spanning across a natural sentence pause.

---

## 4. High-Density Visual & Prop Vocabulary (Ban Bare CSS Card Slides)

Replace generic `#090A0D` rounded rectangles with physical/environmental scenes backed by **4–5+ raster/generated visual plates per 30s**:

1. **Macro-to-Workbench Pull-Out:** Open `2.2×` tight on an authentic artifact (`ruler`, `ledger`, `ticket`), pull out smoothly to reveal desk props, tools, and photography plates.
2. **Animated Paper Cutouts + Hard Contact Shadows:** Floating vehicles/people/products over textured woodgrain, sky, felt, or newsprint (`dropShadow(0 18px 28px rgba(0,0,0,0.45))`).
3. **Printed Headline / Ledger Macro Pan:** Diagonal pan across dense archival columns with `width: 0% → 100%` translucent `#FACC15` yellow highlighter strokes.
4. **CRT / Live Hardware Screen Embed:** Video/UI playing *inside* a tilted smartphone, 1999 monitor, or gilt picture frame on a desk.
5. **Volumetric Light & Atmosphere (`MagnatesMedia`):** Warm/amber/crimson radial pools, shallow depth-of-field foreground silhouettes, fire embers, and smooth continuous dolly motion (`-9.3 to -13 LUFS` punchy master).

---

## 5. Audio Mix & Foley Identity Targets

- **Target Integrated Loudness:** **`-13.2 LUFS` (`TP: -1.0 dBTP`, `48 kHz AAC 192–256 kbps`)** with sidechain VO ducking + `1–3 kHz` music EQ pocket carve so Shorts/Reels mobile playback hits full impact at `t = 0.0s` without harsh `-9 LUFS` down-gaining.
- **Visual Safe Zone (`1080×1920`):** Keep ALL hero typography and captions inside **`x: 60..900, y: 270..1440`** (`left >= 60px`, `right >= 180px`, `top >= 270px`, `bottom >= 480px`) so neither YouTube Shorts nor Instagram Reels UI icons/titles clip captions or data callouts.
- **World-Matched Foley (NEVER spam identical booms on every cut):**
  - *Blueprint:* mechanical clicks, pencil/stylus scribble, telemetry tone
  - *Noir/Newspaper:* projector shutter click, paper flip, camera flash, typewriter key
  - *Daylight/Retail:* VHS tape clack, pop chime, register ding
  - *Diorama/Heist:* ember crackle, low cinematic sub-swell, soft air-whoosh
  - *Museum/Art:* brushstroke scrape, wooden gavel strike, wax seal thud
