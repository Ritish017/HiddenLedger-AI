import React from 'react';
import { interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { loadFont as loadMontserrat } from '@remotion/google-fonts/Montserrat';

const { fontFamily: montserratFont } = loadMontserrat('normal', {
  weights: ['600', '700', '800'],
  subsets: ['latin'],
});

export const FilmGrainAndVignette: React.FC<{ intensity?: number }> = ({ intensity = 0.14 }) => {
  const frame = useCurrentFrame();
  // 12fps stepped noise shift for authentic EarnEdits analog texture
  const steppedFrame = Math.floor(frame / 2.5);
  const offsetX = ((steppedFrame * 73) % 256);
  const offsetY = ((steppedFrame * 137) % 256);

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 50 }}>
      {/* Pre-baked Film Grain Tile (GPU-fast) */}
      <div
        style={{
          position: 'absolute',
          inset: -256,
          backgroundImage: `url(${staticFile('assets/grain.png')})`,
          backgroundRepeat: 'repeat',
          transform: `translate(${offsetX}px, ${offsetY}px)`,
          opacity: intensity,
          mixBlendMode: 'overlay',
        }}
      />

      {/* Subtle halftone dot matrix */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(rgba(0,0,0,0.22) 1px, transparent 1px)',
          backgroundSize: '8px 8px',
          opacity: 0.16,
          mixBlendMode: 'multiply',
        }}
      />

      {/* Cinematic vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at center, rgba(0,0,0,0) 48%, rgba(0,0,0,0.58) 100%)',
        }}
      />
    </div>
  );
};

export const ConcentricWavesBg: React.FC<{
  primary?: string;
  secondary?: string;
}> = ({ primary = '#B91C1C', secondary = '#F5EFE6' }) => {
  const frame = useCurrentFrame();
  const pulse = (frame * 1.4) % 140;

  const rings = Array.from({ length: 10 }, (_, idx) => {
    const r = 120 + idx * 140 + pulse;
    const isEven = idx % 2 === 0;
    return (
      <circle
        key={idx}
        cx="540"
        cy="920"
        r={r}
        fill="none"
        stroke={isEven ? primary : secondary}
        strokeWidth={72}
        strokeDasharray="60 18"
        transform={`rotate(${(frame * (isEven ? 0.45 : -0.35)) % 360} 540 920)`}
        opacity={0.92}
      />
    );
  });

  return (
    <div style={{ position: 'absolute', inset: 0, backgroundColor: secondary, overflow: 'hidden' }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        {rings}
      </svg>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 48%, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.45) 100%)',
        }}
      />
    </div>
  );
};

export const CuttingMatBg: React.FC = () => {
  const frame = useCurrentFrame();
  const panX = interpolate(frame, [0, 200], [0, -28]);
  return (
    <div
      style={{
        position: 'absolute',
        inset: -40,
        backgroundColor: '#12382B',
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.09) 2px, transparent 2px),
          linear-gradient(90deg, rgba(255,255,255,0.09) 2px, transparent 2px),
          linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)
        `,
        backgroundSize: '120px 120px, 120px 120px, 24px 24px, 24px 24px',
        transform: `translateX(${panX}px)`,
      }}
    />
  );
};

export interface PillCue {
  text: string;
  start: number;
  end: number;
}

export const SubtitlePillBar: React.FC<{ pills: PillCue[] }> = ({ pills }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const active = pills.find((p) => t >= p.start - 0.04 && t <= p.end + 0.16);
  if (!active) return null;

  const localFrame = Math.max(0, (t - active.start) * fps);
  const pop = spring({
    frame: localFrame,
    fps,
    config: { damping: 16, stiffness: 260, mass: 0.7 },
  });
  const scale = interpolate(pop, [0, 1], [0.88, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 148,
        left: 60,
        right: 60,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 45,
      }}
    >
      <div
        style={{
          fontFamily: montserratFont,
          fontWeight: 700,
          fontSize: 34,
          lineHeight: 1.2,
          color: '#FFFFFF',
          backgroundColor: 'rgba(12, 13, 16, 0.86)',
          padding: '12px 26px',
          borderRadius: 14,
          boxShadow: '0 10px 30px rgba(0,0,0,0.45)',
          border: '1px solid rgba(255,255,255,0.12)',
          transform: `scale(${scale})`,
          textAlign: 'center',
          letterSpacing: '-0.01em',
        }}
      >
        {active.text}
      </div>
    </div>
  );
};
