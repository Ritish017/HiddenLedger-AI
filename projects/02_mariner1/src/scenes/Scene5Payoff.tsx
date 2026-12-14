import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { HighlightPill, OdometerCounter, StampBadge, antonFont, playfairFont } from '../components/EditorialType';

export const Scene5Payoff: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Jagged oscillating radar noise wave
  const points = Array.from({ length: 42 }, (_, idx) => {
    const x = 60 + idx * 23;
    const jitter = Math.sin((idx * 1.9 + frame * 0.48)) * 78 + Math.cos(idx * 3.1 - frame * 0.65) * 42;
    const y = 220 + jitter;
    return `${idx === 0 ? 'M' : 'L'} ${x} ${y.toFixed(1)}`;
  }).join(' ');

  const cardPop = spring({
    frame: Math.max(0, frame - 78),
    fps,
    config: { damping: 14, stiffness: 190 },
  });
  const cardScale = interpolate(cardPop, [0, 1], [0.75, 1]);
  const cardOp = interpolate(cardPop, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#090A0D' }}>
      {/* Radial Danger Pulse */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at 50% 45%, rgba(220,38,38,${0.18 + 0.08 * Math.sin(frame * 0.25)}) 0%, rgba(0,0,0,0.95) 75%)`,
        }}
      />

      {/* Radar Oscilloscope Panel */}
      <div
        style={{
          position: 'absolute',
          top: 180,
          left: 70,
          right: 70,
          height: 440,
          backgroundColor: '#0B1410',
          border: '3px solid rgba(239,68,68,0.55)',
          borderRadius: 18,
          boxShadow: '0 26px 70px rgba(0,0,0,0.8)',
          overflow: 'hidden',
        }}
      >
        <div style={{ padding: '20px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <HighlightPill text="UNFILTERED RADAR FLICKER" bg="#DC2626" color="#FFFFFF" delay={4} fontSize={24} />
          <span style={{ fontFamily: antonFont, fontSize: 30, color: '#EF4444', letterSpacing: '0.08em' }}>
            ERRATIC STEERING
          </span>
        </div>

        <svg width="940" height="360" viewBox="0 0 940 360">
          <line x1="0" y1="180" x2="940" y2="180" stroke="rgba(16,185,129,0.22)" strokeWidth="2" strokeDasharray="8 8" />
          <path d={points} fill="none" stroke="#EF4444" strokeWidth="6" strokeLinejoin="round" />
        </svg>
      </div>

      {/* Inflation-Adjusted Cost Explosion */}
      <div
        style={{
          position: 'absolute',
          top: 685,
          left: 70,
          right: 70,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
          transform: `scale(${cardScale})`,
          opacity: cardOp,
        }}
      >
        <div style={{ fontFamily: playfairFont, fontSize: 48, color: '#D4D4D8' }}>
          Modern equivalent lost:
        </div>

        <div
          style={{
            backgroundColor: 'rgba(220, 38, 38, 0.14)',
            border: '4px solid #EF4444',
            borderRadius: 20,
            padding: '30px 44px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
            boxShadow: '0 30px 75px rgba(220,38,38,0.25)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <span style={{ fontFamily: antonFont, fontSize: 118, color: '#EF4444' }}>$</span>
            <OdometerCounter from={18} to={185} suffix="M" delay={84} duration={42} fontSize={142} color="#FFFFFF" />
          </div>
          <div style={{ fontFamily: antonFont, fontSize: 44, color: '#FACC15', letterSpacing: '0.06em' }}>
            FIREBALL IN THE ATLANTIC
          </div>
        </div>

        <div style={{ marginTop: 8 }}>
          <StampBadge text="TOTAL LOSS" color="#FACC15" delay={140} rotate={-4} fontSize={54} />
        </div>
      </div>
    </div>
  );
};
