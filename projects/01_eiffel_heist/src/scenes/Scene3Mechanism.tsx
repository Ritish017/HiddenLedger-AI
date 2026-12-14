import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { HighlightPill, OdometerCounter, StampBadge, antonFont, playfairRegular, sansFont } from '../components/EditorialType';

export const Scene3Mechanism: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camScale = interpolate(frame, [0, 248], [1.02, 1.11], { extrapolateRight: 'clamp' });
  const camY = interpolate(frame, [0, 248], [15, -25], { extrapolateRight: 'clamp' });

  // Forged letter drops onto walnut desk
  const docDrop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, stiffness: 170 },
  });
  const docY = interpolate(docDrop, [0, 1], [-450, 0]);

  // 6 dealer cards stagger in at ~2.2s (frame 66)
  const dealers = [1, 2, 3, 4, 5, 6];

  // Whispered secret card at ~4.5s (frame 135)
  const secretPop = spring({
    frame: Math.max(0, frame - 135),
    fps,
    config: { damping: 14, stiffness: 190 },
  });
  const secretScale = interpolate(secretPop, [0, 1], [0.72, 1]);
  const secretOp = interpolate(secretPop, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#1C140E' }}>
      {/* Overhead Walnut Desk Plate */}
      <Img
        src={staticFile('assets/plate_hotel_desk.jpg')}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${camScale}) translateY(${camY}px)`,
          filter: 'brightness(0.68) contrast(1.08)',
        }}
      />

      {/* Warm desk spotlight */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 42%, rgba(251,191,36,0.12) 0%, rgba(0,0,0,0.68) 100%)',
        }}
      />

      {/* Forged Government Letterhead */}
      <div
        style={{
          position: 'absolute',
          top: 160,
          left: 110,
          right: 110,
          backgroundColor: '#F6F0E4',
          color: '#18181B',
          padding: '42px 44px',
          borderRadius: 6,
          boxShadow: '0 34px 70px rgba(0,0,0,0.72)',
          transform: `translateY(${docY}px) rotate(-1.5deg)`,
          border: '2px solid #D6CBB8',
        }}
      >
        <div
          style={{
            borderBottom: '3px solid #18181B',
            paddingBottom: 14,
            marginBottom: 18,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ fontFamily: playfairRegular, fontWeight: 800, fontSize: 28, letterSpacing: '0.06em' }}>
            MINISTRY OF POSTS &amp; TELEGRAPHS
          </span>
          <span style={{ fontFamily: sansFont, fontWeight: 700, fontSize: 20, color: '#B91C1C' }}>N° 1925-FR</span>
        </div>

        <div style={{ fontFamily: playfairRegular, fontSize: 34, lineHeight: 1.35, color: '#27272A' }}>
          Official Invitation: Confidential Bidding for the Dismantling of the{' '}
          <strong style={{ color: '#B91C1C' }}>Eiffel Tower</strong>.
        </div>

        <div style={{ marginTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <HighlightPill text="HÔTEL DE CRILLON" bg="#1E293B" color="#F8FAFC" delay={55} fontSize={26} />
          <StampBadge text="FORGED" color="#DC2626" delay={26} rotate={-7} fontSize={44} />
        </div>
      </div>

      {/* 6 Scrap Dealers Grid */}
      <div
        style={{
          position: 'absolute',
          top: 670,
          left: 90,
          right: 90,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
        }}
      >
        <div style={{ display: 'flex', gap: 18, justifyContent: 'center' }}>
          {dealers.map((d, i) => {
            const p = spring({
              frame: Math.max(0, frame - (64 + i * 5)),
              fps,
              config: { damping: 13, stiffness: 240 },
            });
            return (
              <div
                key={d}
                style={{
                  width: 126,
                  height: 158,
                  backgroundColor: '#F5EFE6',
                  borderRadius: 10,
                  boxShadow: '0 16px 32px rgba(0,0,0,0.55)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  transform: `scale(${interpolate(p, [0, 1], [0.4, 1])})`,
                  opacity: interpolate(p, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' }),
                  borderBottom: '6px solid #B91C1C',
                }}
              >
                {/* Minimalist suit silhouette SVG */}
                <svg width="52" height="58" viewBox="0 0 52 58">
                  <circle cx="26" cy="17" r="11" fill="#1E293B" />
                  <path d="M6 54 C6 36, 46 36, 46 54 Z" fill="#1E293B" />
                </svg>
                <span style={{ fontFamily: sansFont, fontWeight: 800, fontSize: 18, color: '#18181B' }}>
                  DEALER #{d}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Secret Pitch & 7,300 Tons Odometer */}
      <div
        style={{
          position: 'absolute',
          bottom: 270,
          left: 80,
          right: 80,
          backgroundColor: 'rgba(15, 23, 42, 0.92)',
          border: '2px solid rgba(250, 204, 21, 0.45)',
          borderRadius: 18,
          padding: '32px 36px',
          boxShadow: '0 28px 65px rgba(0,0,0,0.7)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          transform: `scale(${secretScale})`,
          opacity: secretOp,
        }}
      >
        <div
          style={{
            fontFamily: sansFont,
            fontWeight: 800,
            fontSize: 24,
            letterSpacing: '0.18em',
            color: '#FACC15',
          }}
        >
          THE SECRET PITCH
        </div>
        <OdometerCounter from={1200} to={7300} suffix=" TONS" delay={142} duration={36} fontSize={106} color="#FFFFFF" />
        <div
          style={{
            fontFamily: antonFont,
            fontSize: 44,
            color: '#EF4444',
            letterSpacing: '0.04em',
          }}
        >
          “TEAR IT DOWN QUIETLY”
        </div>
      </div>
    </div>
  );
};
