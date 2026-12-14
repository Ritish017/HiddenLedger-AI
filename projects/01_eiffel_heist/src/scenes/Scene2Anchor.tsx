import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { HighlightPill, PaperStripReveal, antonFont, playfairRegular, sansFont } from '../components/EditorialType';

export const Scene2Anchor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Camera slides across dark gallery wall
  const panX = interpolate(frame, [0, 164], [24, -18], { extrapolateRight: 'clamp' });
  const zoom = interpolate(frame, [0, 164], [1.0, 1.07], { extrapolateRight: 'clamp' });

  const portraitSlide = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 15, stiffness: 140 },
  });
  const portraitX = interpolate(portraitSlide, [0, 1], [320, 0]);

  const newsPop = spring({
    frame: Math.max(0, frame - 66),
    fps,
    config: { damping: 14, stiffness: 180 },
  });
  const newsY = interpolate(newsPop, [0, 1], [420, 0]);
  const highlightWidth = interpolate(frame, [88, 128], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#121316',
        overflow: 'hidden',
      }}
    >
      {/* Overhead warm gallery spotlight cone */}
      <div
        style={{
          position: 'absolute',
          top: -120,
          left: '50%',
          width: 980,
          height: 1500,
          transform: 'translateX(-50%)',
          background:
            'radial-gradient(ellipse at 50% 10%, rgba(251,191,36,0.22) 0%, rgba(251,191,36,0.06) 45%, rgba(0,0,0,0) 75%)',
          pointerEvents: 'none',
        }}
      />

      {/* Subtle architectural wall paneling */}
      <div
        style={{
          position: 'absolute',
          inset: 60,
          border: '2px solid rgba(255,255,255,0.06)',
          transform: `translateX(${panX * 0.4}px)`,
        }}
      />

      {/* 2.5D Layer Container */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${zoom}) translateX(${panX}px)`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* Glowing 1925 / Name Header */}
        <div style={{ marginTop: 145, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          <HighlightPill text="MASTER CON ARTIST" bg="#FACC15" color="#111827" delay={6} fontSize={30} rotate={-1.5} />
          <div
            style={{
              fontFamily: antonFont,
              fontSize: 92,
              color: '#F5EFE6',
              letterSpacing: '0.04em',
              textShadow: '0 8px 32px rgba(251,191,36,0.28)',
            }}
          >
            VICTOR LUSTIG
          </div>
        </div>

        {/* Framed Portrait Cutout */}
        <div
          style={{
            marginTop: 28,
            width: 620,
            height: 790,
            border: '14px solid #2A221B',
            boxShadow: '0 34px 70px rgba(0,0,0,0.85), inset 0 0 24px rgba(0,0,0,0.6)',
            backgroundColor: '#1C1917',
            overflow: 'hidden',
            position: 'relative',
            transform: `translateX(${portraitX}px) rotate(-1.2deg)`,
          }}
        >
          <Img
            src={staticFile('assets/plate_lustig_portrait.jpg')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [0, 164], [1.03, 1.12])})`,
            }}
          />
        </div>

        {/* Newspaper Clipping Slide-up at 2.2s (frame 66) */}
        <div
          style={{
            position: 'absolute',
            bottom: 270,
            width: 860,
            backgroundColor: '#EDE4D3',
            color: '#18181B',
            padding: '28px 34px',
            borderRadius: 8,
            boxShadow: '0 26px 60px rgba(0,0,0,0.75)',
            transform: `translateY(${newsY}px) rotate(1.4deg)`,
            borderTop: '8px solid #18181B',
          }}
        >
          <div
            style={{
              fontFamily: sansFont,
              fontWeight: 800,
              fontSize: 20,
              letterSpacing: '0.16em',
              color: '#52525B',
              marginBottom: 8,
            }}
          >
            PARIS HERALD • SPRING 1925
          </div>
          <div
            style={{
              fontFamily: playfairRegular,
              fontWeight: 800,
              fontSize: 40,
              lineHeight: 1.15,
              position: 'relative',
            }}
          >
            “THE TOWER IS{' '}
            <span style={{ position: 'relative', display: 'inline-block', padding: '0 8px' }}>
              <span
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 4,
                  bottom: 2,
                  width: `${highlightWidth}%`,
                  backgroundColor: '#FACC15',
                  zIndex: 0,
                }}
              />
              <span style={{ position: 'relative', zIndex: 1 }}>RUSTING</span>
            </span>{' '}
            &amp; COSTING A FORTUNE”
          </div>
          <div style={{ marginTop: 14 }}>
            <PaperStripReveal text="UPKEEP: TOO EXPENSIVE TO SAVE?" delay={98} fontSize={26} />
          </div>
        </div>
      </div>
    </div>
  );
};
