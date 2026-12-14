import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { CrashZoomRig, WhipPanRig } from '../components/CameraRig';
import { HighlightPill, OdometerCounter, antonFont, playfairFont } from '../components/EditorialType';

const FULL_COLORS = [
  '#EF4444', '#F97316', '#FACC15', '#22C55E', '#06B6D4', '#3B82F6', '#8B5CF6', '#EC4899',
  '#DC2626', '#D97706', '#65A30D', '#0D9488', '#2563EB', '#7C3AED', '#DB2777', '#F43F5E',
];

export const Scene6Punchline: React.FC = () => {
  const frame = useCurrentFrame();

  // 2 micro-shots inside 209f:
  // Shot 6A (0..90): Zoom-Out from golden final pixel block -> Full vibrant 1,000,000-pixel mosaic
  // Shot 6B (90..209): Whip-Pan Up -> Monochrome spotlight "$1,037,100" + "FROM ONE WEBPAGE."

  if (frame < 90) {
    const blocks = Array.from({ length: 144 }, (_, i) => i);
    return (
      <div style={{ position: 'absolute', inset: 0, backgroundColor: '#0F172A', overflow: 'hidden' }}>
        <CrashZoomRig durationInFrames={90} enterFromScale={3.1} exitToScale={1.0} enterFrames={18} exitFrames={0}>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28 }}>
            <div style={{ fontFamily: antonFont, fontSize: 64, color: '#FACC15', letterSpacing: '0.05em' }}>
              1,000,000 PIXELS COMPLETE
            </div>

            <div
              style={{
                width: 820,
                height: 820,
                backgroundColor: '#FFFFFF',
                padding: 12,
                borderRadius: 12,
                boxShadow: '0 32px 90px rgba(0,0,0,0.8)',
                display: 'grid',
                gridTemplateColumns: 'repeat(12, 1fr)',
                gap: 3,
              }}
            >
              {blocks.map((idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: idx === 78 ? '#FACC15' : FULL_COLORS[(idx * 7 + (idx % 5)) % FULL_COLORS.length],
                    border: idx === 78 ? '3px solid #111827' : undefined,
                  }}
                />
              ))}
            </div>
          </div>
        </CrashZoomRig>
      </div>
    );
  }

  const fadeOut = interpolate(frame, [188, 209], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{ position: 'absolute', inset: 0, backgroundColor: '#050507', overflow: 'hidden', opacity: fadeOut }}>
      {/* Overhead Monochrome Spotlight Cone (*Dream* / minimalist finale style) */}
      <div
        style={{
          position: 'absolute',
          top: -120,
          left: '50%',
          width: 960,
          height: 1500,
          transform: 'translateX(-50%)',
          background: 'radial-gradient(ellipse at 50% 10%, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.03) 45%, rgba(0,0,0,0) 75%)',
        }}
      />

      <WhipPanRig direction="up" enterFrames={10}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22, padding: '0 60px' }}>
          <div style={{ fontFamily: playfairFont, fontSize: 48, color: '#D4D4D8' }}>
            Total gross revenue:
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline' }}>
            <span style={{ fontFamily: antonFont, fontSize: 128, color: '#FACC15' }}>$</span>
            <OdometerCounter from={999000} to={1037100} delay={96 - 90} duration={28} fontSize={138} color="#FFFFFF" />
          </div>

          <div
            style={{
              marginTop: 12,
              fontFamily: antonFont,
              fontSize: 82,
              lineHeight: 0.95,
              color: '#EF4444',
              textAlign: 'center',
              letterSpacing: '0.03em',
            }}
          >
            ONE SINGLE WEBPAGE.
          </div>

          <HighlightPill text="2005 • TRUE INTERNET STORY" bg="#FACC15" color="#111827" delay={36} fontSize={28} />
        </div>
      </WhipPanRig>
    </div>
  );
};
