import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { loadFont as loadAnton } from '@remotion/google-fonts/Anton';
import { loadFont as loadPlayfair } from '@remotion/google-fonts/PlayfairDisplay';
import { loadFont as loadMontserrat } from '@remotion/google-fonts/Montserrat';

export const { fontFamily: antonFont } = loadAnton('normal', { weights: ['400'], subsets: ['latin'] });
export const { fontFamily: playfairFont } = loadPlayfair('italic', { weights: ['700'], subsets: ['latin'] });
export const { fontFamily: playfairRegular } = loadPlayfair('normal', { weights: ['700', '800'], subsets: ['latin'] });
export const { fontFamily: sansFont } = loadMontserrat('normal', {
  weights: ['600', '700', '800', '900'],
  subsets: ['latin'],
});

export const HighlightPill: React.FC<{
  text: string;
  bg?: string;
  color?: string;
  delay?: number;
  fontSize?: number;
  rotate?: number;
}> = ({ text, bg = '#FACC15', color = '#111827', delay = 0, fontSize = 36, rotate = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.8 },
  });
  const scale = interpolate(prog, [0, 1], [0.6, 1]);
  const opacity = interpolate(prog, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        display: 'inline-block',
        backgroundColor: bg,
        color,
        fontFamily: sansFont,
        fontWeight: 800,
        fontSize,
        padding: '10px 26px',
        borderRadius: 12,
        boxShadow: '0 12px 28px rgba(0,0,0,0.38)',
        transform: `scale(${scale}) rotate(${rotate}deg)`,
        opacity,
        letterSpacing: '0.03em',
        textTransform: 'uppercase',
      }}
    >
      {text}
    </div>
  );
};

export const StampBadge: React.FC<{
  text: string;
  color?: string;
  delay?: number;
  rotate?: number;
  fontSize?: number;
}> = ({ text, color = '#DC2626', delay = 0, rotate = -8, fontSize = 62 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 11, stiffness: 260, mass: 0.9 },
  });
  const scale = interpolate(prog, [0, 1], [2.4, 1]);
  const opacity = interpolate(frame - delay, [0, 3], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        display: 'inline-block',
        border: `7px solid ${color}`,
        color,
        fontFamily: antonFont,
        fontSize,
        lineHeight: 1,
        padding: '12px 28px',
        borderRadius: 8,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        backgroundColor: 'rgba(255,255,255,0.08)',
        boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
        transform: `scale(${scale}) rotate(${rotate}deg)`,
        opacity,
      }}
    >
      {text}
    </div>
  );
};

export const PaperStripReveal: React.FC<{
  text: string;
  delay?: number;
  durationFrames?: number;
  fontSize?: number;
}> = ({ text, delay = 0, durationFrames = 22, fontSize = 44 }) => {
  const frame = useCurrentFrame();
  const wipe = interpolate(frame - delay, [0, durationFrames], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const jitter = (Math.floor(frame / 3) % 2 === 0 ? 0.4 : -0.4);

  return (
    <div
      style={{
        display: 'inline-block',
        backgroundColor: '#F5EFE6',
        color: '#111827',
        fontFamily: playfairRegular,
        fontWeight: 800,
        fontSize,
        padding: '14px 30px',
        boxShadow: '0 16px 35px rgba(0,0,0,0.45)',
        clipPath: `inset(0 ${100 - wipe}% 0 0)`,
        transform: `rotate(${jitter}deg)`,
        borderLeft: '6px solid #DC2626',
      }}
    >
      {text}
    </div>
  );
};

export const OdometerCounter: React.FC<{
  from: number;
  to: number;
  suffix?: string;
  delay?: number;
  duration?: number;
  color?: string;
  fontSize?: number;
}> = ({ from, to, suffix = '', delay = 0, duration = 34, color = '#FFFFFF', fontSize = 128 }) => {
  const frame = useCurrentFrame();
  const val = Math.round(
    interpolate(frame - delay, [0, duration], [from, to], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  return (
    <div
      style={{
        fontFamily: antonFont,
        fontSize,
        lineHeight: 0.95,
        color,
        letterSpacing: '0.02em',
        textShadow: '0 12px 32px rgba(0,0,0,0.55)',
      }}
    >
      {val.toLocaleString()}
      {suffix}
    </div>
  );
};
