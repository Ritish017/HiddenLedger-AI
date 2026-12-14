import React from 'react';
import { Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { loadFont as loadSpaceGrotesk } from '@remotion/google-fonts/SpaceGrotesk';
import { loadFont as loadJetBrains } from '@remotion/google-fonts/JetBrainsMono';
import timings from '../data/v1_mars_timings.json';
import { FilmGrainAndVignette } from '../components/Overlays';
import { BlueprintSpecCaptions } from '../components/WorldCaptions';
import { WHIP_EASE, WhipPanRig, ZSpacePlane } from '../components/CameraRig';

const { fontFamily: spaceGrotesk } = loadSpaceGrotesk('normal', { weights: ['700'], subsets: ['latin'] });
const { fontFamily: monoFont } = loadJetBrains('normal', { weights: ['700'], subsets: ['latin'] });

// WORLD: 1999 NASA JPL Engineering Blueprint & Tactile Drafting Workbench
// Palette: Cobalt Drafting Blue (#0A2463), Manila Spec (#EADBC8), Drafting Ivory (#F8FAFC), Hazard Orange (#EA580C)
// Fonts: Space Grotesk + JetBrains Mono (ZERO Anton/Playfair, ZERO HighlightPill/StampBadge)
export const Video1Mars: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div style={{ position: 'relative', width: 1080, height: 1920, backgroundColor: '#0A2463', overflow: 'hidden' }}>
      {/* BEAT 1 (0..208): Macro-to-Workbench Pull-Out over v1_jpl_workbench.jpg -> Cutaway Ruler Sheet */}
      <Sequence from={0} durationInFrames={208}>
        {(() => {
          const f = frame;
          if (f < 116) {
            // Pull OUT cleanly from zoomed 2.1x ruler macro onto full JPL cobalt workbench + mars_orbiter cutout!
            const pullScale = interpolate(f, [0, 36], [1.95, 1.0], { easing: WHIP_EASE, extrapolateRight: 'clamp' });
            const camX = interpolate(f, [0, 116], [30, -24]);
            const orbiterSlide = spring({ frame: Math.max(0, f - 18), fps, config: { damping: 16, stiffness: 180 } });
            return (
              <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
                <ZSpacePlane depthFactor={0.4} camX={camX} camY={0} zIndex={1}>
                  <div style={{ position: 'absolute', inset: -60, transform: `scale(${pullScale})` }}>
                    <Img src={staticFile('assets/v1_jpl_workbench.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                </ZSpacePlane>
                <ZSpacePlane depthFactor={0.95} camX={camX} camY={0} zIndex={3}>
                  {/* Physical blueprint photo pinned with tape on drafting mat */}
                  <div
                    style={{
                      position: 'absolute',
                      top: 230,
                      left: 150,
                      width: 780,
                      backgroundColor: '#F8FAFC',
                      padding: '18px 18px 28px',
                      boxShadow: '0 28px 65px rgba(0,0,0,0.68)',
                      transform: `translateY(${interpolate(orbiterSlide, [0, 1], [120, 0])}px) rotate(-1.5deg)`,
                    }}
                  >
                    <div style={{ position: 'absolute', top: -18, left: '40%', width: 150, height: 34, backgroundColor: 'rgba(254, 240, 138, 0.78)', transform: 'rotate(2deg)' }} />
                    <Img src={staticFile('assets/mars_orbiter.jpg')} style={{ width: '100%', height: 640, objectFit: 'cover' }} />
                    <div style={{ marginTop: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: monoFont, color: '#0A2463' }}>
                      <span style={{ fontSize: 22 }}>JPL // MCO-98-SPEC</span>
                      <span style={{ fontSize: 34, fontWeight: 700, color: '#DC2626' }}>$125,000,000 LOST</span>
                    </div>
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      top: 1085,
                      left: 90,
                      right: 90,
                      fontFamily: spaceGrotesk,
                      fontSize: 78,
                      fontWeight: 700,
                      color: '#FFFFFF',
                      textAlign: 'center',
                      letterSpacing: '-0.03em',
                      textShadow: '0 8px 28px rgba(0,0,0,0.85)',
                    }}
                  >
                    TWO TEAMS. TWO RULERS.
                  </div>
                </ZSpacePlane>
              </div>
            );
          }
          // Shot 1B (116..208): Bright Technical Drafting Paper Comparison (Imperial vs Metric rulers drawn to scale)
          const f2 = f - 116;
          const markerW = interpolate(f2, [10, 48], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return (
            <WhipPanRig direction="left" enterFrames={8}>
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundColor: '#EFF6FF',
                  backgroundImage: 'linear-gradient(rgba(30, 58, 138, 0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(30, 58, 138, 0.14) 1px, transparent 1px)',
                  backgroundSize: '40px 40px',
                  padding: '240px 68px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  gap: 44,
                }}
              >
                <div style={{ fontFamily: monoFont, fontSize: 24, color: '#1E3A8A', letterSpacing: '0.12em' }}>FIG 1.2 // THRUSTER IMPULSE UNITS</div>
                {/* Physical Wooden Imperial Ruler */}
                <div style={{ backgroundColor: '#FDE68A', border: '3px solid #92400E', padding: '26px 32px', boxShadow: '0 14px 30px rgba(0,0,0,0.18)', transform: 'rotate(-1deg)' }}>
                  <div style={{ fontFamily: monoFont, fontSize: 22, color: '#78350F', marginBottom: 8 }}>IMPERIAL // POUND-SECONDS</div>
                  <div style={{ fontFamily: spaceGrotesk, fontSize: 64, fontWeight: 700, color: '#451A03' }}>1.00 lbf·s</div>
                  <div style={{ height: 18, marginTop: 12, backgroundImage: 'repeating-linear-gradient(90deg, #78350F 0 3px, transparent 3px 36px)' }} />
                </div>

                {/* Steel Metric Ruler */}
                <div style={{ backgroundColor: '#CBD5E1', border: '3px solid #1E293B', padding: '26px 32px', boxShadow: '0 14px 30px rgba(0,0,0,0.22)', transform: 'rotate(0.8deg)' }}>
                  <div style={{ fontFamily: monoFont, fontSize: 22, color: '#1E293B', marginBottom: 8 }}>METRIC // NEWTON-SECONDS</div>
                  <div style={{ fontFamily: spaceGrotesk, fontSize: 64, fontWeight: 700, color: '#0F172A', position: 'relative' }}>
                    <span style={{ position: 'relative', zIndex: 2 }}>4.448 N·s</span>
                    <span style={{ position: 'absolute', left: 0, top: 8, bottom: 8, width: `${markerW * 0.65}%`, backgroundColor: 'rgba(250,204,21,0.65)', zIndex: 1 }} />
                  </div>
                  <div style={{ height: 18, marginTop: 12, backgroundImage: 'repeating-linear-gradient(90deg, #0F172A 0 2px, transparent 2px 18px)' }} />
                </div>
              </div>
            </WhipPanRig>
          );
        })()}
      </Sequence>

      {/* BEAT 2 (208..346): Nine-Month Journey — Orbital CAD Plotter layered over dark cosmos + mars horizon */}
      <Sequence from={208} durationInFrames={138}>
        {(() => {
          const f = frame - 208;
          const dashProg = interpolate(f, [6, 110], [0, 1], { easing: WHIP_EASE, extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const camY = interpolate(f, [0, 138], [60, -40]);
          return (
            <div style={{ position: 'absolute', inset: 0, backgroundColor: '#050D22' }}>
              <Img src={staticFile('assets/v1_mars_burnup.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.42, transform: `scale(1.12) translateY(${camY * 0.35}px)` }} />
              {/* CAD Blueprint Hairline Grid */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: 'linear-gradient(rgba(56, 189, 248, 0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.14) 1px, transparent 1px)',
                  backgroundSize: '80px 80px',
                }}
              />
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '180px 60px' }}>
                <div style={{ fontFamily: monoFont, fontSize: 26, color: '#38BDF8', letterSpacing: '0.16em', marginBottom: 18 }}>TRAJECTORY LOG // DEC 1998 → SEP 1999</div>
                <svg width="920" height="780" viewBox="0 0 920 780">
                  <circle cx="150" cy="640" r="56" fill="#2563EB" stroke="#93C5FD" strokeWidth="4" />
                  <text x="150" y="732" textAnchor="middle" fill="#BFDBFE" fontFamily={monoFont} fontSize="24">EARTH</text>
                  <circle cx="760" cy="150" r="82" fill="#C2410C" stroke="#FDBA74" strokeWidth="4" />
                  <text x="760" y="268" textAnchor="middle" fill="#FED7AA" fontFamily={monoFont} fontSize="24">MARS INSERTION</text>
                  <path d="M 195 605 Q 320 210 680 175" fill="none" stroke="#38BDF8" strokeWidth="6" strokeDasharray="16 12" strokeDashoffset={800 * (1 - dashProg)} />
                  <path d="M 520 230 Q 650 185 780 95" fill="none" stroke="#EF4444" strokeWidth="5" strokeDasharray="8 8" opacity={dashProg > 0.72 ? 1 : 0} />
                </svg>
                <div style={{ fontFamily: spaceGrotesk, fontSize: 66, fontWeight: 700, color: '#FFFFFF', textAlign: 'center', lineHeight: 1.05 }}>
                  9 MONTHS TO MARS
                </div>
              </div>
            </div>
          );
        })()}
      </Sequence>

      {/* BEAT 3 (346..566): Manila Folder Inspection & Spec Mismatch (Lockheed 346..472 vs NASA 472..566) */}
      <Sequence from={346} durationInFrames={220}>
        {(() => {
          const f = frame - 346;
          const isNASA = f >= 126;
          const hl = interpolate(f % 126, [18, 68], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return (
            <WhipPanRig direction={isNASA ? 'down' : 'right'} enterFrames={8}>
              <div style={{ position: 'absolute', inset: 0, backgroundColor: isNASA ? '#0F172A' : '#1E293B' }}>
                <Img src={staticFile('assets/v1_jpl_workbench.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.45 }} />
                {/* Sliding Printed Manila Engineering Spec Sheet */}
                <div
                  style={{
                    position: 'absolute',
                    top: 340,
                    left: 84,
                    right: 84,
                    backgroundColor: isNASA ? '#E2E8F0' : '#F3E5AB',
                    color: '#0F172A',
                    padding: '48px 44px',
                    boxShadow: '0 34px 70px rgba(0,0,0,0.75)',
                    borderTop: `14px solid ${isNASA ? '#2563EB' : '#D97706'}`,
                    transform: `rotate(${isNASA ? '1.2deg' : '-1.4deg'})`,
                  }}
                >
                  <div style={{ fontFamily: monoFont, fontSize: 22, color: '#475569', borderBottom: '2px dashed #94A3B8', paddingBottom: 14, marginBottom: 24 }}>
                    {isNASA ? 'RECIPIENT: NASA JPL NAVIGATION' : 'SENDER: LOCKHEED MARTIN SOFTWARE'}
                  </div>
                  <div style={{ fontFamily: spaceGrotesk, fontSize: 44, fontWeight: 700, marginBottom: 18 }}>
                    {isNASA ? 'SYSTEM EXPECTED:' : 'TELEMETRY FILE SENT:'}
                  </div>
                  <div style={{ position: 'relative', display: 'inline-block', padding: '4px 12px', fontFamily: monoFont, fontSize: 64, fontWeight: 700 }}>
                    <span style={{ position: 'absolute', inset: 0, width: `${hl}%`, backgroundColor: isNASA ? 'rgba(56,189,248,0.45)' : 'rgba(239,68,68,0.35)' }} />
                    <span style={{ position: 'relative', color: isNASA ? '#1E3A8A' : '#B91C1C' }}>
                      {isNASA ? 'NEWTON-SEC' : 'POUND-SEC'}
                    </span>
                  </div>
                  <div style={{ marginTop: 28, fontFamily: monoFont, fontSize: 26, color: '#334155' }}>
                    {isNASA ? 'RATIO ERROR: 4.448× TOO HIGH' : 'OUTPUT: SMALL_FORCES.DAT'}
                  </div>
                </div>
              </div>
            </WhipPanRig>
          );
        })()}
      </Sequence>

      {/* BEAT 4 (566..740): Full-Bleed Atmospheric Burn-Up Plate + Live Altitude Strip-Chart Drop */}
      <Sequence from={566} durationInFrames={174}>
        {(() => {
          const f = frame - 566;
          const alt = Math.round(interpolate(f, [15, 118], [150, 57], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
          const pushScale = interpolate(f, [0, 174], [1.0, 1.24]);
          const shake = alt < 75 ? Math.sin(f * 2.1) * 7 : 0;
          return (
            <div style={{ position: 'absolute', inset: 0, backgroundColor: '#000' }}>
              <Img
                src={staticFile('assets/v1_mars_burnup.jpg')}
                style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${pushScale}) translateX(${shake}px)` }}
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(6,10,24,0.82) 0%, rgba(0,0,0,0) 42%, rgba(6,10,24,0.88) 100%)' }} />
              {/* HUD Altitude Gauge Top */}
              <div style={{ position: 'absolute', top: 150, left: 72, right: 72, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                  <div style={{ fontFamily: monoFont, fontSize: 24, color: '#FCA5A5' }}>ERROR MULTIPLIER: 4.45×</div>
                  <div style={{ fontFamily: spaceGrotesk, fontSize: 136, fontWeight: 700, color: alt < 85 ? '#EF4444' : '#FFFFFF', lineHeight: 0.9 }}>
                    {alt} KM
                  </div>
                </div>
                <div style={{ fontFamily: monoFont, fontSize: 24, color: '#FACC15', textAlign: 'right' }}>
                  MIN SAFE:<br />85 KM
                </div>
              </div>
            </div>
          );
        })()}
      </Sequence>

      {/* BEAT 5 (740..900): Twist & Loop — $125M Stamped Over Scorched Blueprint Workbench */}
      <Sequence from={740} durationInFrames={160}>
        {(() => {
          const f = frame - 740;
          const drop = spring({ frame: Math.max(0, f - 18), fps, config: { damping: 14, stiffness: 210 } });
          return (
            <div style={{ position: 'absolute', inset: 0, backgroundColor: '#0A2463' }}>
              <Img src={staticFile('assets/v1_jpl_workbench.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.32 }} />
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 72, gap: 28 }}>
                <div style={{ fontFamily: monoFont, fontSize: 28, color: '#38BDF8', letterSpacing: '0.14em' }}>FINAL AUDIT // SEP 23, 1999</div>
                <div style={{ fontFamily: spaceGrotesk, fontSize: 118, fontWeight: 700, color: '#FFFFFF', lineHeight: 0.92, textAlign: 'center' }}>
                  $125M<br /><span style={{ color: '#EF4444' }}>ERASED</span>
                </div>
                <div
                  style={{
                    fontFamily: monoFont,
                    fontSize: 32,
                    color: '#0A2463',
                    backgroundColor: '#FACC15',
                    padding: '14px 30px',
                    transform: `scale(${interpolate(drop, [0, 1], [1.6, 1])})`,
                    boxShadow: '0 14px 32px rgba(0,0,0,0.45)',
                  }}
                >
                  BY A SINGLE CONVERSION
                </div>
              </div>
            </div>
          );
        })()}
      </Sequence>

      <BlueprintSpecCaptions cues={timings.pills} />
      <FilmGrainAndVignette intensity={0.12} />
    </div>
  );
};
