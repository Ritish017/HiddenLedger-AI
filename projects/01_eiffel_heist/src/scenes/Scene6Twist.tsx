import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { HighlightPill, PaperStripReveal, antonFont, playfairFont, playfairRegular, sansFont } from '../components/EditorialType';

export const Scene6Twist: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Smooth 3D/2.5D camera glide across vintage newspaper desk (Project A119 finale homage)
  const scale = interpolate(frame, [0, 170], [1.03, 1.13], { extrapolateRight: 'clamp' });
  const panY = interpolate(frame, [0, 170], [16, -24], { extrapolateRight: 'clamp' });

  const cardPop = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 14, stiffness: 175 },
  });
  const cardScale = interpolate(cardPop, [0, 1], [0.82, 1]);

  const highlightSweep = interpolate(frame, [52, 94], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const fadeOut = interpolate(frame, [150, 170], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#17110C', opacity: fadeOut }}>
      {/* Angled Vintage Newspaper Desk Plate */}
      <Img
        src={staticFile('assets/plate_newspaper_desk.jpg')}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale}) translateY(${panY}px)`,
          filter: 'brightness(0.75) contrast(1.06)',
        }}
      />

      {/* Overhead spotlight vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 44%, rgba(251,191,36,0.12) 0%, rgba(0,0,0,0.72) 100%)',
        }}
      />

      {/* Newspaper Front-Page Overlay Card */}
      <div
        style={{
          position: 'absolute',
          top: 250,
          left: 84,
          right: 84,
          backgroundColor: '#EFE6D5',
          color: '#18181B',
          padding: '44px 42px',
          borderRadius: 6,
          boxShadow: '0 38px 80px rgba(0,0,0,0.82)',
          transform: `scale(${cardScale}) rotate(-1.8deg)`,
          borderTop: '10px solid #18181B',
          borderBottom: '6px solid #18181B',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderBottom: '2px solid #52525B',
            paddingBottom: 10,
            marginBottom: 20,
            fontFamily: sansFont,
            fontWeight: 800,
            fontSize: 20,
            letterSpacing: '0.14em',
            color: '#52525B',
          }}
        >
          <span>ONE MONTH LATER</span>
          <span>PARIS • 1925</span>
        </div>

        <div style={{ fontFamily: playfairRegular, fontWeight: 800, fontSize: 54, lineHeight: 1.12 }}>
          Con Man Returns to Sell Tower{' '}
          <span style={{ position: 'relative', display: 'inline-block', padding: '0 10px' }}>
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
            <span style={{ position: 'relative', zIndex: 1 }}>A SECOND TIME</span>
          </span>
        </div>

        <div style={{ marginTop: 26, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <PaperStripReveal text="THE AUDACITY OF VICTOR LUSTIG" delay={76} fontSize={26} />
        </div>
      </div>

      {/* Final Bold Punchline */}
      <div
        style={{
          position: 'absolute',
          bottom: 295,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <div style={{ fontFamily: playfairFont, fontSize: 44, color: '#F5EFE6', textShadow: '0 6px 20px rgba(0,0,0,0.8)' }}>
          The man who sold it...
        </div>
        <div
          style={{
            fontFamily: antonFont,
            fontSize: 126,
            lineHeight: 0.92,
            color: '#EF4444',
            backgroundColor: '#090A0D',
            padding: '10px 36px',
            borderRadius: 12,
            boxShadow: '0 20px 50px rgba(0,0,0,0.7)',
            letterSpacing: '0.04em',
          }}
        >
          TWICE.
        </div>
        <HighlightPill text="TRUE STORY • 1925" bg="#FACC15" color="#111827" delay={108} fontSize={26} />
      </div>
    </div>
  );
};
