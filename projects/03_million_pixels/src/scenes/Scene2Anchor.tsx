import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { CrashZoomRig, ZSpacePlane } from '../components/CameraRig';
import { HighlightPill, antonFont, sansFont } from '../components/EditorialType';

export const Scene2Anchor: React.FC = () => {
  const frame = useCurrentFrame();

  // 2 micro-shots inside 164f (154f + 10f overlap):
  // Shot 2A (0..82): Dutch-Tilted Notepad.exe + 3D ZSpace floating tabs
  // Shot 2B (82..164): Crash-Zoom Out onto 1,000 x 1,000 Pixel Grid (1,000,000 pixels)

  if (frame < 82) {
    const camX = interpolate(frame, [0, 82], [28, -32]);
    const camY = interpolate(frame, [0, 82], [14, -18]);
    const typedChars = Math.floor(interpolate(frame, [8, 64], [0, 42], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
    const noteText = 'NEED TUITION MONEY.\nIDEA: 1,000,000 PIXELS = $1M'.slice(0, typedChars);

    return (
      <div style={{ position: 'absolute', inset: 0, backgroundColor: '#0F172A', overflow: 'hidden' }}>
        <ZSpacePlane depthFactor={0.35} camX={camX} camY={camY} zIndex={1}>
          <div style={{ position: 'absolute', inset: -80, background: 'radial-gradient(circle at 30% 30%, #1D4ED8 0%, #090D16 70%)' }} />
        </ZSpacePlane>

        {/* Floating background tabs */}
        <ZSpacePlane depthFactor={0.65} camX={camX} camY={camY} zIndex={2}>
          <div style={{ position: 'absolute', top: 190, left: 70, backgroundColor: '#1E293B', border: '2px solid #38BDF8', borderRadius: 10, padding: '14px 24px', color: '#E0F2FE', fontFamily: sansFont, fontWeight: 800, fontSize: 24, opacity: 0.75 }}>
            TUITION DEBT: $$$
          </div>
          <div style={{ position: 'absolute', bottom: 320, right: 70, backgroundColor: '#1E293B', border: '2px solid #FACC15', borderRadius: 10, padding: '14px 24px', color: '#FEF08A', fontFamily: sansFont, fontWeight: 800, fontSize: 24, opacity: 0.75 }}>
            WILTSHIRE, UK • AGE 21
          </div>
        </ZSpacePlane>

        {/* Hero Dutch-Tilted Notepad Window */}
        <ZSpacePlane depthFactor={1.0} camX={camX} camY={camY} zIndex={3}>
          <CrashZoomRig durationInFrames={82} enterFromScale={1.9} exitToScale={1.0} enterFrames={10} exitFrames={0} dutchDeg={-4.5}>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 70 }}>
              <HighlightPill text="ALEX TEW • 21 Y/O" bg="#FACC15" color="#111827" delay={4} fontSize={32} rotate={2} />
              <div
                style={{
                  marginTop: 28,
                  width: '100%',
                  backgroundColor: '#FFFFFF',
                  border: '4px solid #CBD5E1',
                  borderRadius: 10,
                  boxShadow: '0 36px 80px rgba(0,0,0,0.72)',
                  overflow: 'hidden',
                }}
              >
                <div style={{ backgroundColor: '#1D4ED8', color: '#FFFFFF', padding: '14px 22px', fontFamily: sansFont, fontWeight: 800, fontSize: 24 }}>
                  million_idea.txt - Notepad
                </div>
                <div style={{ padding: '44px 36px', minHeight: 340, fontFamily: 'monospace', fontWeight: 700, fontSize: 42, lineHeight: 1.45, color: '#0F172A', whiteSpace: 'pre-wrap' }}>
                  {noteText}
                  <span style={{ opacity: frame % 12 < 6 ? 1 : 0, color: '#DC2626' }}>|</span>
                </div>
              </div>
            </div>
          </CrashZoomRig>
        </ZSpacePlane>
      </div>
    );
  }

  // Shot 2B: Zoom-Out onto 1,000 x 1,000 Pixel Grid
  const cells = Array.from({ length: 100 }, (_, i) => i);
  const targetIdx = 44;

  return (
    <div style={{ position: 'absolute', inset: 0, backgroundColor: '#090A0F', overflow: 'hidden' }}>
      <CrashZoomRig durationInFrames={82} enterFromScale={2.4} exitToScale={2.1} enterFrames={12} exitFrames={9}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28 }}>
          <div style={{ fontFamily: antonFont, fontSize: 82, color: '#FFFFFF', letterSpacing: '0.03em' }}>
            1,000 × 1,000 GRID
          </div>

          <div
            style={{
              width: 740,
              height: 740,
              backgroundColor: '#FFFFFF',
              padding: 12,
              borderRadius: 10,
              boxShadow: '0 30px 80px rgba(56,189,248,0.28)',
              display: 'grid',
              gridTemplateColumns: 'repeat(10, 1fr)',
              gap: 3,
            }}
          >
            {cells.map((idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: idx === targetIdx ? '#EF4444' : '#F1F5F9',
                  border: idx === targetIdx ? '3px solid #111827' : '1px solid #CBD5E1',
                }}
              />
            ))}
          </div>

          <HighlightPill text="= 1,000,000 PIXELS" bg="#38BDF8" color="#0F172A" delay={14} fontSize={36} />
        </div>
      </CrashZoomRig>
    </div>
  );
};
