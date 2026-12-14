import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { HighlightPill, OdometerCounter, antonFont, playfairFont, sansFont } from '../components/EditorialType';

export const Scene2Anchor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoom = interpolate(frame, [0, 242], [1.0, 1.08], { extrapolateRight: 'clamp' });
  const panX = interpolate(frame, [0, 242], [18, -16], { extrapolateRight: 'clamp' });

  const schematicSlide = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, stiffness: 150 },
  });
  const cardX = interpolate(schematicSlide, [0, 1], [-360, 0]);

  // Trajectory deviation animation after frame 115 (T+293 seconds)
  const veerProg = interpolate(frame, [115, 225], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const rocketX = interpolate(veerProg, [0, 0.5, 1], [0, 22, 165]);
  const rocketY = interpolate(veerProg, [0, 0.5, 1], [0, -140, -190]);
  const rocketTilt = interpolate(veerProg, [0, 0.4, 1], [0, 18, 64]);

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#0A1916' }}>
      {/* Technical Blueprint Protractor Grid (13 Animation Principles homage) */}
      <div
        style={{
          position: 'absolute',
          inset: -40,
          backgroundColor: '#0B231E',
          backgroundImage: `
            linear-gradient(rgba(52,211,153,0.11) 2px, transparent 2px),
            linear-gradient(90deg, rgba(52,211,153,0.11) 2px, transparent 2px),
            linear-gradient(rgba(52,211,153,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(52,211,153,0.04) 1px, transparent 1px)
          `,
          backgroundSize: '120px 120px, 120px 120px, 24px 24px, 24px 24px',
          transform: `translateX(${panX * 0.5}px)`,
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${zoom}) translateX(${panX * 0.4}px)`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* Top Mission Tag */}
        <div style={{ marginTop: 145, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <HighlightPill text="DESTINATION: VENUS" bg="#FACC15" color="#111827" delay={6} fontSize={32} rotate={-1.5} />
          <div style={{ fontFamily: antonFont, fontSize: 88, color: '#F5EFE6', letterSpacing: '0.04em' }}>
            MARINER ONE
          </div>
        </div>

        {/* Left-to-Center Blueprint Diagram Card */}
        <div
          style={{
            marginTop: 22,
            width: 560,
            height: 680,
            backgroundColor: '#F5EFE6',
            padding: 18,
            borderRadius: 12,
            boxShadow: '0 32px 70px rgba(0,0,0,0.65)',
            transform: `translateX(${cardX}px) rotate(-1.5deg)`,
            border: '4px solid #34D399',
            position: 'relative',
          }}
        >
          <Img
            src={staticFile('assets/plate_mariner_space.jpg')}
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 6 }}
          />
          <div
            style={{
              position: 'absolute',
              top: 26,
              left: 26,
              backgroundColor: '#064E3B',
              color: '#A7F3D0',
              fontFamily: sansFont,
              fontWeight: 800,
              fontSize: 20,
              padding: '6px 14px',
              borderRadius: 6,
            }}
          >
            NASA SCHEMATIC • 1962
          </div>
        </div>

        {/* T+293 Seconds Telemetry + Veering Rocket Card */}
        <div
          style={{
            position: 'absolute',
            bottom: 270,
            left: 86,
            right: 86,
            backgroundColor: 'rgba(9, 14, 22, 0.92)',
            border: '2px solid rgba(239, 68, 68, 0.55)',
            borderRadius: 18,
            padding: '26px 34px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxShadow: '0 26px 60px rgba(0,0,0,0.72)',
          }}
        >
          <div>
            <div style={{ fontFamily: sansFont, fontWeight: 800, fontSize: 22, color: '#FACC15', letterSpacing: '0.14em' }}>
              FLIGHT ELAPSED TIME
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
              <span style={{ fontFamily: playfairFont, fontSize: 48, color: '#EF4444' }}>T+</span>
              <OdometerCounter from={0} to={293} suffix="s" delay={85} duration={48} fontSize={106} color="#FFFFFF" />
            </div>
            <div style={{ fontFamily: antonFont, fontSize: 34, color: '#EF4444', letterSpacing: '0.05em' }}>
              VEERED OFF COURSE
            </div>
          </div>

          {/* Animated Course Deviation Radar Mini-Box */}
          <svg width="210" height="210" viewBox="0 0 210 210" style={{ backgroundColor: '#071310', borderRadius: 12, border: '2px solid #10B981' }}>
            <line x1="105" y1="15" x2="105" y2="195" stroke="rgba(16,185,129,0.28)" strokeDasharray="6 6" strokeWidth="2" />
            <path d="M 105 185 Q 110 110 165 45" fill="none" stroke="#EF4444" strokeWidth="4" strokeDasharray="6 4" opacity={veerProg} />
            <g transform={`translate(${105 + rocketX * 0.35}, ${180 + rocketY * 0.65}) rotate(${rocketTilt})`}>
              <polygon points="0,-16 8,10 -8,10" fill="#FACC15" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
};
