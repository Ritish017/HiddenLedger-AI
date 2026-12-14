# Camera Grammar, Velocity Curves & Transitions (After Effects → Remotion)

Never use flat linear zooms (`scale 1.0 → 1.08`). Every camera move and transition must carry physical weight and momentum.

---

## 1. Speed Graph Velocity Curves (`Easing.bezier`)

In After Effects, editors stretch Speed Graph handles to **`80%–85%` influence** so motion starts near-zero, explodes across the middle frames, and cushions to a stop:

| Curve Name | Remotion `Easing` | Use Case |
|---|---|---|
| **Whip / Crash Curve (85% sym)** | `Easing.bezier(0.85, 0, 0.15, 1)` | Whip pans, crash zooms, Z-space camera sweeps |
| **Snappy Slam-In (Asymmetric)** | `Easing.bezier(0.16, 1, 0.3, 1)` | Cards, pills, callouts snapping in and settling softly |
| **Exponential Rocket Out** | `Easing.bezier(0.7, 0, 0.84, 0)` | Zoom-through transitions accelerating into a cut |
| **Mechanical Bounce** | `spring({ damping: 12, stiffness: 240, mass: 0.8 })` | Rubber stamps, badges, UI clicks |

---

## 2. Core Camera & Cut Mechanics (30fps Frame Budgets)

### A. Crash Zoom-In / Zoom-Out (`8–14 frames`)
- **Crash In:** Scale `1.0 → 2.4` over the last `10` frames of Shot A using `Easing.bezier(0.7, 0, 0.84, 0)` + `filter: blur(${blurPx}px)` (`0 → 6px` at peak).
- **Zoom-Out Reveal:** Start Shot B at `scale: 2.3`, slam to `1.0` over the first `12` frames using `Easing.bezier(0.16, 1, 0.3, 1)` + `blur(5px → 0px)`.

### B. Motion-Blurred Whip Pan (`9–12 frames`)
- Translate out `0 → -1080px` (or `+1080px` / `±1920px` vertical) using `Easing.bezier(0.85, 0, 0.15, 1)` with peak directional `scaleX(1.18)` + `blur(10px)` on the middle 4 frames.

### C. Iris / Mask Zoom-Through (`12–18 frames`)
- Animate `clipPath: circle(${r}% at 50% 50%)` from `0% → 145%` (or invert `145% → 0%`) to punch through a lens, globe, or monitor screen.

### D. Locked-Center Match-Cuts (`12–21 frames` per item)
- Keep center coordinates `(540, 960)` locked while swapping 4–6 distinct visual plates/objects (`idx = Math.floor(localFrame / stepFrames)`). Pair every swap with `sfx_click.wav` and outward-snapping callout tags.

### E. 2×2 / Multi-Card Grid Camera Track (`60–120 frames`)
- Mount a `2160 × 3840` virtual board containing 4–6 evidence/UI panels. Animate a camera wrapper `[translateX, translateY, scale, rotate]` smoothly between panels (e.g., Wide Overview `scale: 0.5` → Panel 1 `scale: 1.05` → Pan Right to Panel 2 → Pan Down-Left to Panel 3) using `Easing.bezier(0.85, 0, 0.15, 1)` holds + bursts!

### F. Dutch Angle & Spin (`10–14 frames`)
- Cant camera `rotate: -7deg → -4deg` during tense reveals, or spin `0 → 18deg` + `scale(1 → 1.4)` + `blur(8px)` across a cut.

### G. 2.5D Z-Space Layering + Contact Shadows
- Drive background (`0.2×`), mid-wall (`0.5×`), hero (`1.0×`), and foreground dust/bokeh (`1.45×`) from a single `camX, camY, camZoom` rig.
- Add **Contact Shadows** (`radial-gradient` black ellipse under hero cards at `35–45%` opacity) and **Gobo Light Stripes** (`repeating-linear-gradient` angled at `35deg`, `opacity: 0.14`) across walls/desks.

### H. J-Cuts & L-Cuts (Audio Leading Visual)
- Offset SFX/voice transitions by `-3 to -5 frames` (`whooshFrames` starting 4 frames before visual cut) so audio pulls the viewer's brain seamlessly into the next shot.
