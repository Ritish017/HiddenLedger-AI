import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { HighlightPill, PaperStripReveal, StampBadge, antonFont, playfairRegular, sansFont } from '../components/EditorialType';

export const Scene3Mechanism: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoom = interpolate(frame, [0, 223], [1.02, 1.1], { extrapolateRight: 'clamp' });

  const abortPop = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 12, stiffness: 220 },
  });
  const abortScale = interpolate(abortPop, [0, 1], [0.75, 1]);

  const newsPop = spring({
    frame: Math.max(0, frame - 115),
    fps,
    config: { damping: 14, stiffness: 175 },
  });
  const newsY = interpolate(newsPop, [0, 1], [440, 0]);
  const highlightSweep = interpolate(frame, [145, 190], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#0E1214' }}>
      {/* Archival 1962 NASA Mission Control Plate */}
      <Img
        src={staticFile('assets/plate_control_room.jpg')}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${zoom})`,
          filter: 'brightness(0.62) contrast(1.12)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 40%, rgba(239,68,68,0.14) 0%, rgba(0,0,0,0.75) 100%)',
        }}
      />

      {/* Top Self-Destruct Console Card */}
      <div
        style={{
          position: 'absolute',
          top: 175,
          left: 88,
          right: 88,
          backgroundColor: 'rgba(15, 20, 25, 0.92)',
          border: '3px solid #EF4444',
          borderRadius: 16,
          padding: '34px 36px',
          boxShadow: '0 30px 70px rgba(0,0,0,0.78)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
          transform: `scale(${abortScale})`,
        }}
      >
        <HighlightPill text="RANGE SAFETY OFFICER" bg="#FACC15" color="#111827" delay={8} fontSize={26} />
        <div style={{ fontFamily: antonFont, fontSize: 88, color: '#FFFFFF', lineHeight: 0.96, textAlign: 'center' }}>
          MANUAL DESTRUCT
        </div>
        <div style={{ fontFamily: sansFont, fontWeight: 700, fontSize: 28, color: '#CBD5E1' }}>
          TO PROTECT ATLANTIC SHIPPING LANES
        </div>
        <StampBadge text="ABORT COMMAND SENT" color="#EF4444" delay={52} rotate={-3} fontSize={44} />
      </div>

      {/* Newspaper Blame Card at 3.8s (frame 115) */}
      <div
        style={{
          position: 'absolute',
          bottom: 270,
          left: 84,
          right: 84,
          backgroundColor: '#EFE6D5',
          color: '#18181B',
          padding: '36px 40px',
          borderRadius: 8,
          boxShadow: '0 32px 72px rgba(0,0,0,0.8)',
          transform: `translateY(${newsY}px) rotate(1.3deg)`,
          borderTop: '9px solid #18181B',
        }}
      >
        <div
          style={{
            fontFamily: sansFont,
            fontWeight: 800,
            fontSize: 20,
            letterSpacing: '0.16em',
            color: '#52525B',
            marginBottom: 10,
          }}
        >
          JULY 1962 • FRONT PAGE HEADLINE
        </div>
        <div style={{ fontFamily: playfairRegular, fontWeight: 800, fontSize: 48, lineHeight: 1.15 }}>
          “Rocket Destroyed By A{' '}
          <span style={{ position: 'relative', display: 'inline-block', padding: '0 8px' }}>
            <span
              style={{
                position: 'absolute',
                left: 0,
                top: 4,
                bottom: 2,
                width: `${highlightSweep}%`,
                backgroundColor: '#FACC15',
                zIndex: 0,
              }}
            />
            <span style={{ position: 'relative', zIndex: 1 }}>Missing Hyphen</span>
          </span>
          ”
        </div>
        <div style={{ marginTop: 16 }}>
          <PaperStripReveal text="THE FAMOUS MEDIA MYTH" delay={142} fontSize={26} />
        </div>
      </div>
    </div>
  );
};
