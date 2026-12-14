import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { HighlightPill, OdometerCounter, StampBadge, antonFont, playfairFont } from '../components/EditorialType';

export const Scene5Silence: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // First 90 frames (3.0s): cash & train; remaining 132 frames: stark black humiliation & zero police reports
  const isStarkPhase = frame >= 88;
  const zoom = interpolate(frame, [0, 222], [1.0, 1.12], { extrapolateRight: 'clamp' });

  const starkSlide = spring({
    frame: Math.max(0, frame - 88),
    fps,
    config: { damping: 16, stiffness: 200 },
  });
  const starkOp = interpolate(starkSlide, [0, 1], [0, 1]);

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#090A0D' }}>
      {/* Cash & Night Train Plate */}
      <Img
        src={staticFile('assets/plate_cash_train.jpg')}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${zoom})`,
          filter: isStarkPhase ? 'brightness(0.22) saturate(0.2)' : 'brightness(0.85) contrast(1.08)',
        }}
      />

      {/* Gradient readability scrim */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.18) 45%, rgba(0,0,0,0.82) 100%)',
        }}
      />

      {/* Phase A: Suitcase of Cash -> Train to Vienna */}
      {!isStarkPhase && (
        <div
          style={{
            position: 'absolute',
            top: 170,
            left: 60,
            right: 60,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <HighlightPill text="SUITCASE OF CASH" bg="#FACC15" color="#111827" delay={4} fontSize={40} rotate={-1.5} />
          <div
            style={{
              fontFamily: antonFont,
              fontSize: 96,
              color: '#FFFFFF',
              textShadow: '0 10px 30px rgba(0,0,0,0.8)',
              letterSpacing: '0.04em',
            }}
          >
            NEXT STOP: VIENNA
          </div>
        </div>
      )}

      {/* Phase B: Stark Black Editorial Twist (Buffett 'WHEN PRICES CRASHED' energy) */}
      {isStarkPhase && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 70px',
            opacity: starkOp,
            gap: 24,
          }}
        >
          <div style={{ fontFamily: playfairFont, fontSize: 52, color: '#D4D4D8' }}>
            He realized the truth...
          </div>
          <div
            style={{
              fontFamily: antonFont,
              fontSize: 112,
              lineHeight: 0.94,
              color: '#FFFFFF',
              textAlign: 'center',
              textTransform: 'uppercase',
            }}
          >
            TOO HUMILIATED
          </div>

          <div
            style={{
              marginTop: 18,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              backgroundColor: 'rgba(220, 38, 38, 0.14)',
              border: '3px solid #DC2626',
              borderRadius: 16,
              padding: '24px 48px',
            }}
          >
            <OdometerCounter from={14} to={0} delay={112} duration={26} fontSize={132} color="#EF4444" />
            <div style={{ fontFamily: antonFont, fontSize: 48, color: '#F5EFE6', letterSpacing: '0.06em' }}>
              POLICE REPORTS FILED
            </div>
          </div>

          <div style={{ marginTop: 10 }}>
            <StampBadge text="SILENCE" color="#FACC15" delay={152} rotate={-5} fontSize={54} />
          </div>
        </div>
      )}
    </div>
  );
};
