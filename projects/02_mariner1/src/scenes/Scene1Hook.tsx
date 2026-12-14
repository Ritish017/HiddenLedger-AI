import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { ConcentricWavesBg } from '../components/Overlays';
import { HighlightPill, StampBadge, antonFont, playfairFont, sansFont } from '../components/EditorialType';

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camScale = interpolate(frame, [0, 177], [1.0, 1.09], { extrapolateRight: 'clamp' });
  const cardRise = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 14, stiffness: 150, mass: 0.9 },
  });
  const cardY = interpolate(cardRise, [0, 1], [230, 0]);
  const microRot = ((Math.floor(frame / 2.5) % 3) - 1) * 0.5;

  const titlePop = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 13, stiffness: 210 },
  });
  const titleScale = interpolate(titlePop, [0, 1], [0.78, 1]);

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#0B1220' }}>
      <ConcentricWavesBg primary="#1E3A8A" secondary="#F5EFE6" />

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
          <HighlightPill text="1962" bg="#111827" color="#FACC15" fontSize={58} delay={4} rotate={-2} />
        </div>

        {/* Center Beveled Polaroid of NASA Atlas-Agena Rocket */}
        <div
          style={{
            width: 650,
            height: 850,
            backgroundColor: '#F5EFE6',
            padding: 24,
            paddingBottom: 92,
            borderRadius: 14,
            boxShadow: '0 36px 80px rgba(0,0,0,0.58)',
            transform: `translateY(${cardY}px) rotate(${microRot - 1.4}deg)`,
            position: 'relative',
          }}
        >
          <div style={{ width: '100%', height: '100%', overflow: 'hidden', borderRadius: 6, position: 'relative' }}>
            <Img
              src={staticFile('assets/plate_rocket_launch.jpg')}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${interpolate(frame, [0, 177], [1.03, 1.15])})`,
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,0.68) 100%)',
              }}
            />
          </div>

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
              fontSize: 24,
              color: '#1F2937',
              letterSpacing: '0.08em',
            }}
          >
            <span>CAPE CANAVERAL</span>
            <span style={{ color: '#DC2626' }}>$18.5 MILLION</span>
          </div>
        </div>

        {/* Red DESTROYED Stamp Slam */}
        <div style={{ position: 'absolute', top: 560, right: 80, zIndex: 20 }}>
          <StampBadge text="DESTROYED" color="#DC2626" delay={62} rotate={-10} fontSize={78} />
        </div>

        {/* Bottom-Middle Editorial Display Headline */}
        <div
          style={{
            position: 'absolute',
            bottom: 275,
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
              backgroundColor: '#111827',
              padding: '10px 28px',
              borderRadius: 10,
              boxShadow: '0 12px 30px rgba(0,0,0,0.55)',
              transform: `scale(${titleScale})`,
            }}
          >
            1 MISSING SYMBOL
          </div>
          <HighlightPill text="NASA MARINER 1" bg="#DC2626" color="#FFFFFF" delay={92} fontSize={32} rotate={1} />
        </div>
      </div>
    </div>
  );
};
