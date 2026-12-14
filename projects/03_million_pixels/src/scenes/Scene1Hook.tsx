import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { CalloutSnap, CrashZoomRig, WHIP_EASE, WhipPanRig } from '../components/CameraRig';
import { HighlightPill, OdometerCounter, antonFont, playfairFont, sansFont } from '../components/EditorialType';

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();

  // 3 micro-shots inside 208f (198f visible + 10f overlap):
  // Shot 1A (0..66): XP Bliss desktop + 1px Zoom-Out slam
  // Shot 1B (66..134): Whip-Pan Left -> Beige CRT Terminal ($1,000,000+)
  // Shot 1C (134..208): Crash-Zoom into IE6 Browser URL bar

  if (frame < 66) {
    const pixelPulse = 0.6 + 0.4 * Math.sin(frame * 0.35);
    return (
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        {/* Windows XP Bliss Sky & Green Hill Backdrop */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, #2563EB 0%, #60A5FA 56%, #16A34A 58%, #15803D 100%)',
          }}
        />
        <CrashZoomRig durationInFrames={66} enterFromScale={2.5} exitToScale={1.0} enterFrames={12} exitFrames={0}>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ fontFamily: playfairFont, fontSize: 56, color: '#FFFFFF', textShadow: '0 4px 16px rgba(0,0,0,0.4)' }}>
                In
              </span>
              <HighlightPill text="2005" bg="#FACC15" color="#111827" delay={2} fontSize={54} rotate={-2} />
            </div>

            {/* Giant Single Glowing Pixel */}
            <div
              style={{
                width: 440,
                height: 440,
                backgroundColor: '#FFFFFF',
                borderRadius: 16,
                border: '6px solid #1E293B',
                boxShadow: '0 32px 70px rgba(0,0,0,0.45)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 20,
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  backgroundColor: '#EF4444',
                  boxShadow: `0 0 ${32 * pixelPulse}px rgba(239,68,68,0.85)`,
                }}
              />
              <div style={{ fontFamily: antonFont, fontSize: 54, color: '#111827' }}>1 BLANK PIXEL</div>
              <div style={{ fontFamily: sansFont, fontWeight: 800, fontSize: 22, color: '#475569' }}>
                BROKE 21-YEAR-OLD STUDENT
              </div>
            </div>
          </div>
        </CrashZoomRig>

        {/* Retro XP Taskbar */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 64,
            background: 'linear-gradient(180deg, #3B82F6 0%, #1D4ED8 100%)',
            borderTop: '3px solid #93C5FD',
            display: 'flex',
            alignItems: 'center',
            padding: '0 24px',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ backgroundColor: '#16A34A', color: '#FFFFFF', fontFamily: sansFont, fontWeight: 900, fontSize: 26, padding: '6px 24px', borderRadius: 8 }}>
            start
          </div>
          <div style={{ color: '#FFFFFF', fontFamily: sansFont, fontWeight: 700, fontSize: 24 }}>AUG 26, 2005</div>
        </div>
      </div>
    );
  }

  if (frame < 134) {
    return (
      <div style={{ position: 'absolute', inset: 0, backgroundColor: '#18181B', overflow: 'hidden' }}>
        <WhipPanRig direction="left" enterFrames={9}>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#27241D' }}>
            {/* Beige 2005 CRT Monitor */}
            <div
              style={{
                width: 860,
                height: 760,
                backgroundColor: '#E5DEC9',
                borderRadius: 34,
                padding: 48,
                boxShadow: '0 40px 90px rgba(0,0,0,0.75), inset 0 -10px 24px rgba(0,0,0,0.2)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div
                style={{
                  flex: 1,
                  backgroundColor: '#071610',
                  borderRadius: 18,
                  border: '10px solid #44403C',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 16,
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div style={{ fontFamily: sansFont, fontWeight: 800, fontSize: 26, color: '#4ADE80', letterSpacing: '0.16em' }}>
                  GROSS PAYOUT
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline' }}>
                  <span style={{ fontFamily: antonFont, fontSize: 112, color: '#4ADE80' }}>$</span>
                  <OdometerCounter from={100000} to={1037100} delay={74 - 66} duration={32} fontSize={126} color="#FFFFFF" />
                </div>
                <div style={{ fontFamily: antonFont, fontSize: 42, color: '#FACC15' }}>SELLING BLANK SQUARES</div>
              </div>
              <div style={{ textAlign: 'center', marginTop: 18, fontFamily: sansFont, fontWeight: 800, fontSize: 22, color: '#78716C', letterSpacing: '0.2em' }}>
                CRT-2005 DISPLAY
              </div>
            </div>

            <CalloutSnap text="NO PRODUCT" delay={14} x={95} y={320} bg="#FFFFFF" color="#111827" />
            <CalloutSnap text="NO ADSENSE" delay={26} x={680} y={1360} bg="#FACC15" color="#111827" />
          </div>
        </WhipPanRig>
      </div>
    );
  }

  // Shot 1C: Crash-Zoom into Retro Browser URL Bar
  const hlWidth = interpolate(frame - 134, [12, 46], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ position: 'absolute', inset: 0, backgroundColor: '#0F172A', overflow: 'hidden' }}>
      <CrashZoomRig durationInFrames={74} enterFromScale={0.85} exitToScale={2.35} enterFrames={8} exitFrames={10}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 64 }}>
          <div
            style={{
              width: '100%',
              backgroundColor: '#D4D0C8',
              border: '4px solid #FFFFFF',
              boxShadow: '0 36px 80px rgba(0,0,0,0.75)',
              borderRadius: 6,
            }}
          >
            {/* Windows Classic Titlebar */}
            <div
              style={{
                background: 'linear-gradient(90deg, #000080 0%, #1084D0 100%)',
                color: '#FFFFFF',
                padding: '14px 20px',
                fontFamily: sansFont,
                fontWeight: 800,
                fontSize: 26,
                display: 'flex',
                justifyContent: 'space-between',
              }}
            >
              <span>Microsoft Internet Explorer</span>
              <span>[ _ ] [ □ ] [ X ]</span>
            </div>

            {/* URL Address Bar with Yellow Highlighter Sweep */}
            <div style={{ padding: 20, backgroundColor: '#ECE9D8', borderBottom: '2px solid #ACA899' }}>
              <div style={{ backgroundColor: '#FFFFFF', border: '2px inset #808080', padding: '14px 18px', fontFamily: sansFont, fontWeight: 700, fontSize: 28, color: '#0000EE', position: 'relative' }}>
                <span
                  style={{
                    position: 'absolute',
                    left: 12,
                    top: 10,
                    bottom: 10,
                    width: `${hlWidth * 0.94}%`,
                    backgroundColor: '#FEF08A',
                    zIndex: 0,
                  }}
                />
                <span style={{ position: 'relative', zIndex: 1 }}>http://milliondollarhomepage.com</span>
              </div>
            </div>

            {/* Single Webpage Preview */}
            <div style={{ height: 520, backgroundColor: '#FFFFFF', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18 }}>
              <div style={{ fontFamily: antonFont, fontSize: 82, color: '#111827', lineHeight: 0.95, textAlign: 'center' }}>
                1 SINGLE WEBPAGE
              </div>
              <div
                style={{
                  fontFamily: sansFont,
                  fontWeight: 800,
                  fontSize: 30,
                  color: '#DC2626',
                  transform: `scale(${interpolate(frame - 134, [20, 45], [0.9, 1.08], { easing: WHIP_EASE, extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`,
                }}
              >
                CLICK TO OWN INTERNET HISTORY →
              </div>
            </div>
          </div>
        </div>
      </CrashZoomRig>
    </div>
  );
};
