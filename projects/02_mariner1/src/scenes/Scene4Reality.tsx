import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CuttingMatBg } from '../components/Overlays';
import { HighlightPill, StampBadge, antonFont, playfairFont, playfairRegular, sansFont } from '../components/EditorialType';

export const Scene4Reality: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoom = interpolate(frame, [0, 198], [1.0, 1.07], { extrapolateRight: 'clamp' });
  const padSlide = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 14, stiffness: 160 },
  });
  const padY = interpolate(padSlide, [0, 1], [480, 0]);

  // Animated red circle/arrow pointing directly at the Overbar above R
  const barGlow = spring({
    frame: Math.max(0, frame - 54),
    fps,
    config: { damping: 11, stiffness: 220 },
  });
  const barScale = interpolate(barGlow, [0, 1], [1.9, 1]);

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#12382B' }}>
      <CuttingMatBg />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${zoom})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div style={{ marginTop: 145, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <HighlightPill text="NOT A HYPHEN" bg="#DC2626" color="#FFFFFF" delay={6} fontSize={34} rotate={-1.5} />
        </div>

        {/* Tactile Wooden Clipboard with Handwritten Engineering Spec */}
        <div
          style={{
            marginTop: 30,
            width: 820,
            backgroundColor: '#8B5A2B',
            padding: 26,
            paddingTop: 60,
            borderRadius: 24,
            boxShadow: '0 40px 85px rgba(0,0,0,0.65)',
            transform: `translateY(${padY}px) rotate(-1deg)`,
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: -22,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 240,
              height: 66,
              backgroundColor: '#D4D4D8',
              borderRadius: 14,
              border: '4px solid #71717A',
            }}
          />

          {/* Ruled Engineering Sheet */}
          <div
            style={{
              backgroundColor: '#FAF6EE',
              borderRadius: 10,
              padding: '44px 42px',
              color: '#18181B',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 24,
              backgroundImage: 'repeating-linear-gradient(transparent, transparent 54px, rgba(59,130,246,0.16) 55px)',
            }}
          >
            <div style={{ fontFamily: playfairFont, fontSize: 44, color: '#52525B' }}>
              What was actually omitted:
            </div>

            {/* Side-by-side R-bar vs R comparison */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 46, marginTop: 8 }}>
              {/* Intended: R with Overbar */}
              <div
                style={{
                  backgroundColor: '#DCFCE7',
                  border: '4px solid #16A34A',
                  borderRadius: 16,
                  padding: '28px 46px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                <div style={{ position: 'relative', fontFamily: playfairRegular, fontWeight: 800, fontSize: 138, lineHeight: 0.9, color: '#111827' }}>
                  {/* Glowing Overbar */}
                  <div
                    style={{
                      position: 'absolute',
                      top: -12,
                      left: 6,
                      right: 6,
                      height: 16,
                      backgroundColor: '#DC2626',
                      borderRadius: 6,
                      transform: `scale(${barScale})`,
                      boxShadow: '0 0 24px rgba(220,38,38,0.65)',
                    }}
                  />
                  R
                </div>
                <span style={{ fontFamily: sansFont, fontWeight: 800, fontSize: 22, color: '#166534', marginTop: 12 }}>
                  SMOOTH RADAR
                </span>
              </div>

              <div style={{ fontFamily: antonFont, fontSize: 64, color: '#71717A' }}>VS</div>

              {/* Transcribed: Bare R */}
              <div
                style={{
                  backgroundColor: '#FEE2E2',
                  border: '4px solid #DC2626',
                  borderRadius: 16,
                  padding: '28px 46px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                <div style={{ fontFamily: playfairRegular, fontWeight: 800, fontSize: 138, lineHeight: 0.9, color: '#991B1B' }}>
                  R
                </div>
                <span style={{ fontFamily: sansFont, fontWeight: 800, fontSize: 22, color: '#991B1B', marginTop: 12 }}>
                  RAW NOISE
                </span>
              </div>
            </div>

            <div style={{ marginTop: 10 }}>
              <StampBadge text="THE OVERBAR" color="#DC2626" delay={56} rotate={-4} fontSize={54} />
            </div>

            <div style={{ fontFamily: sansFont, fontWeight: 700, fontSize: 28, color: '#3F3F46', textAlign: 'center' }}>
              A tiny horizontal line meant “average the signal.”
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
