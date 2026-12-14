import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { loadFont as loadJetBrains } from '@remotion/google-fonts/JetBrainsMono';
import { loadFont as loadCourier } from '@remotion/google-fonts/CourierPrime';
import { loadFont as loadMontserrat } from '@remotion/google-fonts/Montserrat';
import { loadFont as loadCormorant } from '@remotion/google-fonts/CormorantGaramond';
import { loadFont as loadOswald } from '@remotion/google-fonts/Oswald';
import { loadFont as loadSpaceGrotesk } from '@remotion/google-fonts/SpaceGrotesk';

const { fontFamily: monoFont } = loadJetBrains('normal', { weights: ['700'], subsets: ['latin'] });
const { fontFamily: courierFont } = loadCourier('normal', { weights: ['700'], subsets: ['latin'] });
const { fontFamily: montserratBlack } = loadMontserrat('normal', { weights: ['800', '900'], subsets: ['latin'] });
const { fontFamily: cormorantFont } = loadCormorant('italic', { weights: ['700'], subsets: ['latin'] });
const { fontFamily: oswaldFont } = loadOswald('normal', { weights: ['700'], subsets: ['latin'] });
const { fontFamily: spaceGroteskFont } = loadSpaceGrotesk('normal', { weights: ['700'], subsets: ['latin'] });

export interface CaptionCue {
  text: string;
  start: number;
  end: number;
}

function useActiveCue(cues: CaptionCue[]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const active = cues.find((c) => t >= c.start - 0.04 && t <= c.end + 0.14);
  if (!active) return null;
  const localFrame = Math.max(0, (t - active.start) * fps);
  const pop = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 280, mass: 0.7 },
  });
  return { active, pop, scale: interpolate(pop, [0, 1], [0.9, 1]) };
}

// 1. Mars Blueprint: Cyan/navy aerospace telemetry spec bar
export const BlueprintSpecCaptions: React.FC<{ cues: CaptionCue[] }> = ({ cues }) => {
  const res = useActiveCue(cues);
  if (!res) return null;
  return (
    <div style={{ position: 'absolute', bottom: 136, left: 60, right: 60, display: 'flex', justifyContent: 'center', zIndex: 45, pointerEvents: 'none' }}>
      <div
        style={{
          fontFamily: monoFont,
          fontSize: 28,
          fontWeight: 700,
          color: '#E0F2FE',
          backgroundColor: 'rgba(8, 28, 72, 0.92)',
          border: '1.5px solid #38BDF8',
          padding: '12px 24px',
          borderRadius: 4,
          boxShadow: '0 8px 26px rgba(0,0,0,0.55)',
          transform: `scale(${res.scale})`,
          letterSpacing: '0.03em',
          textTransform: 'uppercase',
          textAlign: 'center',
        }}
      >
        <span style={{ color: '#38BDF8', marginRight: 10 }}>▸</span>
        {res.active.text}
      </div>
    </div>
  );
};

// 2. Red Square Noir: Johnny-Harris compact cream capsule in typewriter Courier
export const NoirNewsCaptions: React.FC<{ cues: CaptionCue[] }> = ({ cues }) => {
  const res = useActiveCue(cues);
  if (!res) return null;
  return (
    <div style={{ position: 'absolute', bottom: 144, left: 68, right: 68, display: 'flex', justifyContent: 'center', zIndex: 45, pointerEvents: 'none' }}>
      <div
        style={{
          fontFamily: courierFont,
          fontSize: 32,
          fontWeight: 700,
          color: '#F5EFE6',
          backgroundColor: 'rgba(18, 16, 14, 0.92)',
          padding: '10px 22px',
          borderRadius: 8,
          boxShadow: '0 10px 28px rgba(0,0,0,0.65)',
          transform: `scale(${res.scale})`,
          textAlign: 'center',
        }}
      >
        {res.active.text}
      </div>
    </div>
  );
};

// 3. Blockbuster Daylight: Pure crisp heavy drop-shadow type over golden highlight ribbon
export const DaylightCleanCaptions: React.FC<{ cues: CaptionCue[]; invertDarkBg?: boolean }> = ({ cues, invertDarkBg = false }) => {
  const res = useActiveCue(cues);
  if (!res) return null;
  return (
    <div style={{ position: 'absolute', bottom: 140, left: 60, right: 60, display: 'flex', justifyContent: 'center', zIndex: 45, pointerEvents: 'none' }}>
      <div
        style={{
          fontFamily: montserratBlack,
          fontSize: 36,
          fontWeight: 900,
          color: invertDarkBg ? '#FFFFFF' : '#0F172A',
          backgroundColor: invertDarkBg ? 'rgba(225,29,72,0.92)' : '#FACC15',
          padding: '10px 24px',
          borderRadius: 6,
          boxShadow: '6px 6px 0px rgba(15, 23, 42, 0.92)',
          transform: `scale(${res.scale}) rotate(-0.8deg)`,
          textTransform: 'uppercase',
          textAlign: 'center',
          letterSpacing: '-0.02em',
        }}
      >
        {res.active.text}
      </div>
    </div>
  );
};

// 4. MagnatesMedia Diorama: ZERO box, ZERO pill — pure uppercase bold white drop-shadow
export const MagnatesDropCaptions: React.FC<{ cues: CaptionCue[] }> = ({ cues }) => {
  const res = useActiveCue(cues);
  if (!res) return null;
  return (
    <div style={{ position: 'absolute', bottom: 155, left: 56, right: 56, display: 'flex', justifyContent: 'center', zIndex: 45, pointerEvents: 'none' }}>
      <div
        style={{
          fontFamily: montserratBlack,
          fontSize: 40,
          fontWeight: 900,
          color: '#FFFFFF',
          textShadow: '0 4px 18px rgba(0,0,0,0.98), 0 2px 6px rgba(0,0,0,1)',
          transform: `scale(${res.scale})`,
          textTransform: 'uppercase',
          textAlign: 'center',
          letterSpacing: '0.06em',
          lineHeight: 1.15,
        }}
      >
        {res.active.text}
      </div>
    </div>
  );
};

// 5. Vermeer Museum Atelier: Classical italic serif museum placard with antique gilt hairline
export const MuseumPlacardCaptions: React.FC<{ cues: CaptionCue[] }> = ({ cues }) => {
  const res = useActiveCue(cues);
  if (!res) return null;
  return (
    <div style={{ position: 'absolute', bottom: 140, left: 68, right: 68, display: 'flex', justifyContent: 'center', zIndex: 45, pointerEvents: 'none' }}>
      <div
        style={{
          fontFamily: cormorantFont,
          fontSize: 38,
          fontWeight: 700,
          color: '#F5EFE6',
          backgroundColor: 'rgba(24, 17, 11, 0.90)',
          border: '1px solid rgba(212, 175, 55, 0.55)',
          padding: '10px 28px',
          borderRadius: 2,
          boxShadow: '0 12px 32px rgba(0,0,0,0.75)',
          transform: `scale(${res.scale})`,
          textAlign: 'center',
        }}
      >
        {res.active.text}
      </div>
    </div>
  );
};

// 6. SIMEX Trading Pit: 1995 pink-edged order ticket strip with Oswald condensed ink
export const ChalkTicketCaptions: React.FC<{ cues: CaptionCue[] }> = ({ cues }) => {
  const res = useActiveCue(cues);
  if (!res) return null;
  return (
    <div style={{ position: 'absolute', bottom: 138, left: 60, right: 60, display: 'flex', justifyContent: 'center', zIndex: 45, pointerEvents: 'none' }}>
      <div
        style={{
          fontFamily: oswaldFont,
          fontSize: 38,
          fontWeight: 700,
          color: '#111827',
          backgroundColor: '#FDE8F3',
          borderLeft: '8px solid #DB2777',
          padding: '10px 26px',
          borderRadius: 3,
          boxShadow: '0 10px 26px rgba(0,0,0,0.55)',
          transform: `scale(${res.scale})`,
          textTransform: 'uppercase',
          letterSpacing: '0.02em',
          textAlign: 'center',
        }}
      >
        {res.active.text}
      </div>
    </div>
  );
};

// 7. Kodak 1975 Darkroom: Cardboard 35mm Slide Mount ivory tag
export const SlideMountCaptions: React.FC<{ cues: CaptionCue[] }> = ({ cues }) => {
  const res = useActiveCue(cues);
  if (!res) return null;
  return (
    <div style={{ position: 'absolute', bottom: 140, left: 68, right: 68, display: 'flex', justifyContent: 'center', zIndex: 45, pointerEvents: 'none' }}>
      <div
        style={{
          fontFamily: courierFont,
          fontSize: 31,
          fontWeight: 700,
          color: '#18181B',
          backgroundColor: '#FFFBEB',
          border: '3px solid #D97706',
          padding: '10px 24px',
          borderRadius: 2,
          boxShadow: '0 10px 28px rgba(0,0,0,0.62)',
          transform: `scale(${res.scale})`,
          textAlign: 'center',
        }}
      >
        {res.active.text}
      </div>
    </div>
  );
};

// 8. FT Salmon Financial Wire: Jet-black editorial ticker bar over FT salmon tint
export const SalmonWireCaptions: React.FC<{ cues: CaptionCue[] }> = ({ cues }) => {
  const res = useActiveCue(cues);
  if (!res) return null;
  return (
    <div style={{ position: 'absolute', bottom: 140, left: 60, right: 60, display: 'flex', justifyContent: 'center', zIndex: 45, pointerEvents: 'none' }}>
      <div
        style={{
          fontFamily: spaceGroteskFont,
          fontSize: 33,
          fontWeight: 700,
          color: '#FFF1E5',
          backgroundColor: '#111111',
          borderBottom: '4px solid #DC2626',
          padding: '11px 24px',
          borderRadius: 2,
          boxShadow: '0 10px 26px rgba(0,0,0,0.45)',
          transform: `scale(${res.scale})`,
          textAlign: 'center',
        }}
      >
        {res.active.text}
      </div>
    </div>
  );
};

// 9. Million-View Universal Safe-Zone Telemetry Captions (strictly inside x: 68..895, y: 280..1435)
export const ServerAlertCaptions: React.FC<{ cues: CaptionCue[] }> = ({ cues }) => {
  const res = useActiveCue(cues);
  if (!res) return null;
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 505,
        left: 68,
        right: 185,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 55,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          fontFamily: spaceGroteskFont,
          fontSize: 52,
          fontWeight: 700,
          lineHeight: 1.08,
          color: '#FFFFFF',
          backgroundColor: 'rgba(8, 12, 18, 0.86)',
          borderLeft: '8px solid #EF4444',
          padding: '10px 22px',
          borderRadius: 4,
          boxShadow: '0 14px 34px rgba(0,0,0,0.68)',
          textShadow: '0 3px 10px rgba(0,0,0,0.9)',
          transform: `scale(${res.scale})`,
          textTransform: 'uppercase',
          letterSpacing: '0.015em',
          textAlign: 'center',
        }}
      >
        {res.active.text}
      </div>
    </div>
  );
};
