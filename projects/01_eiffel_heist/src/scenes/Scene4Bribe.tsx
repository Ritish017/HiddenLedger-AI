import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CuttingMatBg } from '../components/Overlays';
import { HighlightPill, StampBadge, antonFont, playfairFont, sansFont } from '../components/EditorialType';

export const Scene4Bribe: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camZoom = interpolate(frame, [0, 183], [1.0, 1.07], { extrapolateRight: 'clamp' });

  const clipboardSlide = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 14, stiffness: 155 },
  });
  const clipY = interpolate(clipboardSlide, [0, 1], [500, 0]);

  const cashPop = spring({
    frame: Math.max(0, frame - 82),
    fps,
    config: { damping: 12, stiffness: 200 },
  });
  const cashY = interpolate(cashPop, [0, 1], [280, 0]);

  // Animated floating banknotes (Buffett desk style)
  const bills = [
    { x: 110, y: 240, r: -18, speed: 0.8 },
    { x: 780, y: 290, r: 22, speed: -1.1 },
    { x: 130, y: 1280, r: 14, speed: 0.9 },
    { x: 770, y: 1220, r: -24, speed: -0.7 },
  ];

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#12382B' }}>
      <CuttingMatBg />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${camZoom})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* Floating Banknote Cutouts */}
        {bills.map((b, i) => {
          const drift = Math.sin((frame + i * 25) * 0.06) * 18;
          const rot = b.r + Math.cos((frame + i * 15) * 0.04) * 5;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: b.x,
                top: b.y + drift,
                width: 210,
                height: 105,
                backgroundColor: '#D9E5D6',
                border: '4px solid #355E3B',
                borderRadius: 8,
                boxShadow: '0 18px 36px rgba(0,0,0,0.45)',
                transform: `rotate(${rot}deg)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: antonFont,
                fontSize: 40,
                color: '#1E4620',
                opacity: interpolate(frame, [75, 92], [0.25, 0.95], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
              }}
            >
              ₣ 10,000
            </div>
          );
        })}

        {/* Top Target Selector */}
        <div style={{ marginTop: 150, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <HighlightPill text="1 MARK SELECTED" bg="#DC2626" color="#FFFFFF" delay={8} fontSize={32} rotate={-1} />
        </div>

        {/* Tactile Wooden Clipboard (Buffett style) */}
        <div
          style={{
            marginTop: 34,
            width: 780,
            backgroundColor: '#8B5A2B',
            padding: 28,
            paddingTop: 64,
            borderRadius: 24,
            boxShadow: '0 40px 85px rgba(0,0,0,0.65)',
            transform: `translateY(${clipY}px) rotate(-1deg)`,
            position: 'relative',
          }}
        >
          {/* Metallic Clip */}
          <div
            style={{
              position: 'absolute',
              top: -22,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 240,
              height: 68,
              backgroundColor: '#D4D4D8',
              borderRadius: 14,
              border: '4px solid #71717A',
              boxShadow: '0 10px 20px rgba(0,0,0,0.4)',
            }}
          />

          {/* Paper Sheet */}
          <div
            style={{
              backgroundColor: '#FAF6EE',
              borderRadius: 10,
              padding: '44px 40px',
              color: '#18181B',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 22,
            }}
          >
            <div style={{ fontFamily: playfairFont, fontSize: 44, color: '#52525B' }}>The chosen buyer:</div>
            <div
              style={{
                fontFamily: antonFont,
                fontSize: 94,
                lineHeight: 0.95,
                color: '#111827',
                letterSpacing: '0.02em',
              }}
            >
              ANDRÉ POISSON
            </div>

            <div
              style={{
                width: '100%',
                height: 3,
                backgroundColor: '#E4E4E7',
                margin: '6px 0',
              }}
            />

            <div style={{ fontFamily: sansFont, fontWeight: 700, fontSize: 30, color: '#3F3F46', textAlign: 'center' }}>
              Desperate for status. Eager to win.
            </div>

            {/* Bribe Reveal */}
            <div
              style={{
                marginTop: 10,
                transform: `translateY(${cashY * 0.25}px)`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 16,
              }}
            >
              <StampBadge text="UNDER THE TABLE BRIBE" color="#DC2626" delay={88} rotate={-4} fontSize={44} />
              <div style={{ fontFamily: sansFont, fontWeight: 800, fontSize: 28, color: '#166534' }}>
                “GUARANTEED CONTRACT”
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
