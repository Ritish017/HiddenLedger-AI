import React from 'react';
import { AbsoluteFill } from 'remotion';
import { loadFont as loadSpaceGrotesk } from '@remotion/google-fonts/SpaceGrotesk';
import { loadFont as loadMontserrat } from '@remotion/google-fonts/Montserrat';
import { loadFont as loadJetBrains } from '@remotion/google-fonts/JetBrainsMono';

const { fontFamily: spaceGrotesk } = loadSpaceGrotesk('normal', { weights: ['600', '700'], subsets: ['latin'] });
const { fontFamily: montserrat } = loadMontserrat('normal', { weights: ['600', '700', '800'], subsets: ['latin'] });
const { fontFamily: mono } = loadJetBrains('normal', { weights: ['600', '700'], subsets: ['latin'] });

const GeometricHLMark: React.FC<{
  ink: string;
  accent: string;
  size?: number;
}> = ({ ink, accent, size = 320 }) => {
  // Exact 320x320 Swiss grid centered on 800x800 canvas (corner radius ~226px << 400px circle)
  return (
    <svg width={size} height={size} viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Left vertical pillar of H */}
      <rect x="0" y="0" width="68" height="320" fill={ink} />
      {/* Center vertical pillar (shared H right / L spine) */}
      <rect x="152" y="0" width="68" height="320" fill={ink} />
      {/* Horizontal crossbar of H */}
      <rect x="0" y="130" width="220" height="60" fill={ink} />
      {/* Bottom foot extending right for L */}
      <rect x="152" y="260" width="168" height="60" fill={ink} />
      {/* Crisp ".AI" editorial square period in top-right quadrant */}
      <rect x="252" y="0" width="68" height="68" fill={accent} />
    </svg>
  );
};

export const BrandDPAmber: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F5A612',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <GeometricHLMark ink="#111317" accent="#D62828" size={328} />
    </AbsoluteFill>
  );
};

export const BrandDPObsidian: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0E1014',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <GeometricHLMark ink="#F5F3EE" accent="#F5A612" size={328} />
    </AbsoluteFill>
  );
};

export const BrandYTBannerClean: React.FC = () => {
  const safeLeft = 662;
  const safeWidth = 1236;
  const desktopTop = 508;
  const desktopHeight = 424;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0B0D11',
        overflow: 'hidden',
        fontFamily: spaceGrotesk,
      }}
    >
      {/* Subtle architectural broadsheet grid (strictly non-glowing 1px editorial rules) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.032) 1px, transparent 1px)',
          backgroundSize: '128px 128px',
        }}
      />

      {/* Desktop horizontal band rails */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: desktopTop,
          height: 1,
          backgroundColor: 'rgba(255,255,255,0.08)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: desktopTop + desktopHeight,
          height: 1,
          backgroundColor: 'rgba(255,255,255,0.08)',
        }}
      />

      {/* Safe-zone side vertical hairlines */}
      <div
        style={{
          position: 'absolute',
          left: 507,
          top: desktopTop,
          width: 1,
          height: desktopHeight,
          backgroundColor: 'rgba(255,255,255,0.07)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 2053,
          top: desktopTop,
          width: 1,
          height: desktopHeight,
          backgroundColor: 'rgba(255,255,255,0.07)',
        }}
      />

      {/* Left Desktop Wing Margin Tag (hidden cleanly on mobile crop) */}
      <div
        style={{
          position: 'absolute',
          left: 110,
          top: 660,
          width: 340,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          opacity: 0.42,
        }}
      >
        <div style={{ width: 28, height: 2, backgroundColor: '#F5A612', marginBottom: 4 }} />
        <div style={{ fontFamily: mono, fontSize: 14, letterSpacing: '0.18em', color: '#D1D5DB' }}>
          SERIES // VERIFIED LEDGERS
        </div>
        <div style={{ fontFamily: mono, fontSize: 13, letterSpacing: '0.14em', color: '#6B7280' }}>
          PRIMARY-SOURCE ARCHIVE
        </div>
      </div>

      {/* Right Desktop Wing Margin Tag (hidden cleanly on mobile crop) */}
      <div
        style={{
          position: 'absolute',
          right: 110,
          top: 660,
          width: 340,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          gap: 10,
          opacity: 0.42,
        }}
      >
        <div style={{ width: 28, height: 2, backgroundColor: '#D62828', marginBottom: 4 }} />
        <div style={{ fontFamily: mono, fontSize: 14, letterSpacing: '0.18em', color: '#D1D5DB' }}>
          CADENCE // EVERY 48 HOURS
        </div>
        <div style={{ fontFamily: mono, fontSize: 13, letterSpacing: '0.14em', color: '#6B7280' }}>
          30–45 SEC DOCUMENTARIES
        </div>
      </div>

      {/* UNIVERSAL SAFE ZONE (1236 x 338 centered strictly for Mobile + Tablet + Desktop + TV) */}
      <div
        style={{
          position: 'absolute',
          left: safeLeft,
          top: 551,
          width: safeWidth,
          height: 338,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
        }}
      >
        {/* Eyebrow line */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            marginBottom: 18,
          }}
        >
          <span
            style={{
              width: 9,
              height: 9,
              backgroundColor: '#F5A612',
              display: 'inline-block',
            }}
          />
          <span
            style={{
              fontFamily: mono,
              fontSize: 17,
              fontWeight: 600,
              letterSpacing: '0.24em',
              color: '#9CA3AF',
            }}
          >
            VISUAL INVESTIGATIONS · FINANCE · TECH · HISTORY
          </span>
        </div>

        {/* Clean Wordmark Lockup */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 28,
          }}
        >
          <GeometricHLMark ink="#F5F3EE" accent="#F5A612" size={76} />
          <div
            style={{
              fontFamily: spaceGrotesk,
              fontSize: 98,
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1,
              color: '#F6F4EF',
            }}
          >
            HiddenLedger<span style={{ color: '#F5A612' }}>.AI</span>
          </div>
        </div>

        {/* Crisp rule divider */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            width: 760,
            height: 1,
            backgroundColor: '#232832',
            marginTop: 22,
            marginBottom: 20,
            position: 'relative',
          }}
        >
          <div style={{ width: 96, height: 2, backgroundColor: '#F5A612' }} />
        </div>

        {/* Tagline */}
        <div
          style={{
            fontFamily: montserrat,
            fontSize: 25,
            fontWeight: 600,
            letterSpacing: '0.01em',
            color: '#B6BECA',
          }}
        >
          The forgotten typos, secret ledgers &amp; anomalies that moved billions.
        </div>
      </div>
    </AbsoluteFill>
  );
};
