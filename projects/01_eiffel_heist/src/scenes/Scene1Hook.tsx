import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { ConcentricWavesBg } from '../components/Overlays';
import { HighlightPill, StampBadge, antonFont, playfairFont, sansFont } from '../components/EditorialType';

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Continuous 2.5D camera push-in
  const camScale = interpolate(frame, [0, 170], [1.0, 1.09], { extrapolateRight: 'clamp' });
  const cardRise = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 14, stiffness: 150, mass: 0.9 },
  });
  const cardY = interpolate(cardRise, [0, 1], [220, 0]);

  // 12fps subtle stepped cutout jitter
  const jitterStep = Math.floor(frame / 3);
  const microRot = ((jitterStep % 3) - 1) * 0.55;

  // Hook text pop
  const titlePop = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 13, stiffness: 210 },
  });
  const titleScale = interpolate(titlePop, [0, 1], [0.78, 1]);

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#111827' }}>
      <ConcentricWavesBg primary="#B91C1C" secondary="#F5EFE6" />

      {/* 2.5D Camera Wrapper */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${camScale})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Top Year Badge */}
        <div
          style={{
            position: 'absolute',
            top: 150,
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            transform: `scale(${titleScale})`,
          }}
        >
          <span
            style={{
              fontFamily: playfairFont,
              fontSize: 64,
              color: '#111827',
              backgroundColor: '#F5EFE6',
              padding: '4px 20px',
              borderRadius: 10,
              boxShadow: '0 10px 24px rgba(0,0,0,0.28)',
            }}
          >
            In
          </span>
          <HighlightPill text="1925" bg="#111827" color="#FACC15" fontSize={58} delay={4} rotate={-2} />
        </div>

        {/* Center Beveled Polaroid/Archival Card of Eiffel Tower */}
        <div
          style={{
            width: 660,
            height: 860,
            backgroundColor: '#F5EFE6',
            padding: 24,
            paddingBottom: 92,
            borderRadius: 14,
            boxShadow: '0 36px 80px rgba(0,0,0,0.55)',
            transform: `translateY(${cardY}px) rotate(${microRot - 1.5}deg)`,
            position: 'relative',
          }}
        >
          <div style={{ width: '100%', height: '100%', overflow: 'hidden', borderRadius: 6, position: 'relative' }}>
            <Img
              src={staticFile('assets/plate_eiffel_1925.jpg')}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${interpolate(frame, [0, 170], [1.04, 1.16])})`,
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,0.65) 100%)',
              }}
            />
          </div>

          {/* Card bottom caption */}
          <div
            style={{
              position: 'absolute',
              bottom: 22,
              left: 30,
              right: 30,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontFamily: sansFont,
              fontWeight: 800,
              fontSize: 26,
              color: '#1F2937',
              letterSpacing: '0.08em',
            }}
          >
            <span>PARIS, FRANCE</span>
            <span style={{ color: '#B91C1C' }}>7,300 TONS</span>
          </div>
        </div>

        {/* Red SOLD Stamp Slam at 2.6s (frame 78) */}
        <div style={{ position: 'absolute', top: 580, right: 90, zIndex: 20 }}>
          <StampBadge text="SOLD" color="#DC2626" delay={78} rotate={-11} fontSize={96} />
        </div>

        {/* Bottom-Middle Editorial Display Headline */}
        <div
          style={{
            position: 'absolute',
            bottom: 280,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <div
            style={{
              fontFamily: antonFont,
              fontSize: 78,
              lineHeight: 0.96,
              color: '#FFFFFF',
              textTransform: 'uppercase',
              textShadow: '0 8px 28px rgba(0,0,0,0.75)',
              backgroundColor: '#111827',
              padding: '10px 28px',
              borderRadius: 10,
              transform: `scale(${titleScale})`,
            }}
          >
            THE EIFFEL TOWER
          </div>
          <HighlightPill text="FOR SCRAP METAL" bg="#DC2626" color="#FFFFFF" delay={96} fontSize={36} rotate={1} />
        </div>
      </div>
    </div>
  );
};
