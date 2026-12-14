import React from 'react';
import { Img, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { loadFont as loadSpaceGrotesk } from '@remotion/google-fonts/SpaceGrotesk';
import { loadFont as loadJetBrains } from '@remotion/google-fonts/JetBrainsMono';
import timings from '../data/v8_flashcrash_timings.json';
import { FilmGrainAndVignette } from '../components/Overlays';
import { SalmonWireCaptions } from '../components/WorldCaptions';
import { WHIP_EASE, WhipPanRig } from '../components/CameraRig';

const { fontFamily: spaceGrotesk } = loadSpaceGrotesk('normal', { weights: ['700'], subsets: ['latin'] });
const { fontFamily: monoFont } = loadJetBrains('normal', { weights: ['700'], subsets: ['latin'] });

// WORLD 11: Financial Times Broadsheet Salmon Paper (#FFF1E5) + Suburban Hounslow vs Wall Street Crimson
export const Video8FlashCrash: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div style={{ position: 'relative', width: 1080, height: 1920, backgroundColor: '#FFF1E5', overflow: 'hidden' }}>
      {/* BEAT 1 (0..224): Ordinary Hounslow Bedroom Rig -> Smash into Crimson Wall Street Panic */}
      <Sequence from={0} durationInFrames={224}>
        {(() => {
          const f = frame;
          if (f < 80) {
            return (
              <div style={{ position: 'absolute', inset: 0 }}>
                <Img
                  src={staticFile('assets/v8_bedroom_trading_rig.jpg')}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${interpolate(f, [0, 80], [1.0, 1.14])})` }}
                />
                <div style={{ position: 'absolute', top: 165, left: 68, right: 68 }}>
                  <div style={{ display: 'inline-block', backgroundColor: '#FFF1E5', color: '#111111', fontFamily: monoFont, fontSize: 26, padding: '8px 18px', borderLeft: '8px solid #111111' }}>
                    HOUNSLOW, WEST LONDON // 2010
                  </div>
                </div>
              </div>
            );
          }
          // Shot 1B: Red Crash Floor Match-Cut
          return (
            <WhipPanRig direction="right" enterFrames={6}>
              <div style={{ position: 'absolute', inset: 0 }}>
                <Img
                  src={staticFile('assets/v8_wall_street_panic.jpg')}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${interpolate(f - 80, [0, 144], [1.06, 1.22])})` }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(15,0,0,0.75) 0%, rgba(0,0,0,0.18) 50%, rgba(15,0,0,0.88) 100%)' }} />
                <div style={{ position: 'absolute', top: 185, left: 64, right: 64, textAlign: 'center' }}>
                  <div style={{ fontFamily: spaceGrotesk, fontSize: 122, fontWeight: 700, color: '#FFFFFF', lineHeight: 0.9, textShadow: '0 10px 30px #000' }}>
                    $1 TRILLION
                  </div>
                  <div style={{ fontFamily: monoFont, fontSize: 34, color: '#FCA5A5', marginTop: 14 }}>WIPED IN 36 MINUTES</div>
                </div>
              </div>
            </WhipPanRig>
          );
        })()}
      </Sequence>

      {/* BEAT 2 (224..474): Bright Daylight FT Salmon Broadsheet — Fake Spoof Orders Flickering */}
      <Sequence from={224} durationInFrames={250}>
        {(() => {
          const f = frame - 224;
          const cycle = Math.floor(f / 10);
          return (
            <div style={{ position: 'absolute', inset: 0, backgroundColor: '#FFF1E5', padding: '150px 64px' }}>
              <div style={{ borderTop: '6px solid #111111', borderBottom: '2px solid #111111', padding: '12px 0', display: 'flex', justifyContent: 'space-between', fontFamily: monoFont, fontSize: 22, color: '#111111' }}>
                <span>FINANCIAL WIRE // NAVINDER SARAO</span>
                <span>E-MINI S&amp;P</span>
              </div>
              <div style={{ fontFamily: spaceGrotesk, fontSize: 72, fontWeight: 700, color: '#111111', lineHeight: 0.98, marginTop: 26 }}>
                SPOOFING ALGORITHM:
              </div>
              <div style={{ fontFamily: monoFont, fontSize: 28, color: '#B91C1C', marginTop: 8 }}>FLOODING &amp; CANCELING MILLISECOND SELL WALLS</div>

              {/* Dynamic Orderbook Rows Flickering at 3Hz */}
              <div style={{ marginTop: 34, display: 'flex', flexDirection: 'column', gap: 14 }}>
                {[0, 1, 2, 3, 4].map((row) => {
                  const isCanceled = (cycle + row) % 3 === 0;
                  return (
                    <div
                      key={row}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '18px 24px',
                        backgroundColor: isCanceled ? '#FEE2E2' : '#FFFFFF',
                        border: `2px solid ${isCanceled ? '#DC2626' : '#111111'}`,
                        fontFamily: monoFont,
                        fontSize: 28,
                        color: isCanceled ? '#DC2626' : '#111111',
                      }}
                    >
                      <span>SELL {4000 + row * 1250} CONTRACTS</span>
                      <span>{isCanceled ? 'CANCELED (0.04s)' : 'QUEUED'}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })()}
      </Sequence>

      {/* BEAT 3 (474..696): May 6 Dow Jones Flash Crash Chart Over Crimson Trading Floor */}
      <Sequence from={474} durationInFrames={222}>
        {(() => {
          const f = frame - 474;
          const prog = interpolate(f, [24, 128], [0, 1], { easing: WHIP_EASE, extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const dowDrop = Math.round(998 * prog);
          return (
            <div style={{ position: 'absolute', inset: 0 }}>
              <Img src={staticFile('assets/v8_wall_street_panic.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'rgba(20,0,0,0.62)' }} />
              <div style={{ position: 'absolute', top: 200, left: 68, right: 68 }}>
                <div style={{ fontFamily: monoFont, fontSize: 26, color: '#FACC15' }}>MAY 6, 2010 // 2:42 PM EDT</div>
                <div style={{ fontFamily: spaceGrotesk, fontSize: 132, fontWeight: 700, color: '#EF4444', lineHeight: 0.9, marginTop: 8 }}>
                  -{dowDrop} PTS
                </div>
                <svg width="920" height="440" viewBox="0 0 920 440" style={{ marginTop: 28 }}>
                  <path
                    d="M 20 60 L 220 75 L 350 90 L 520 385 L 650 290 L 890 120"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray="1200"
                    strokeDashoffset={1200 * (1 - prog)}
                  />
                </svg>
              </div>
            </div>
          );
        })()}
      </Sequence>

      {/* BEAT 4 (696..920): Quiet Suburban Red-Brick House + $40M Twist */}
      <Sequence from={696} durationInFrames={224}>
        {(() => {
          const f = frame - 696;
          return (
            <WhipPanRig direction="left" enterFrames={7}>
              <div style={{ position: 'absolute', inset: 0 }}>
                <Img
                  src={staticFile('assets/v8_suburban_semi_house.jpg')}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${interpolate(f, [0, 224], [1.0, 1.14])})` }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(17,17,17,0.78) 0%, rgba(0,0,0,0) 45%, rgba(17,17,17,0.8) 100%)' }} />
                <div style={{ position: 'absolute', top: 175, left: 68, right: 68 }}>
                  <div style={{ backgroundColor: '#FFF1E5', color: '#111111', padding: '26px 32px', borderLeft: '12px solid #059669', boxShadow: '0 24px 60px rgba(0,0,0,0.45)' }}>
                    <div style={{ fontFamily: monoFont, fontSize: 22, color: '#059669' }}>UNASSUMING SUBURBAN HOME</div>
                    <div style={{ fontFamily: spaceGrotesk, fontSize: 96, fontWeight: 700, lineHeight: 0.92, marginTop: 6 }}>$40M PROFIT</div>
                  </div>
                </div>
              </div>
            </WhipPanRig>
          );
        })()}
      </Sequence>

      {/* BEAT 5 (920..1044): Crisp Salmon Paper Final Headline */}
      <Sequence from={920} durationInFrames={124}>
        <div style={{ position: 'absolute', inset: 0, backgroundColor: '#FFF1E5', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 72 }}>
          <div style={{ borderTop: '8px solid #111111', borderBottom: '8px solid #111111', padding: '44px 0', textAlign: 'center' }}>
            <div style={{ fontFamily: monoFont, fontSize: 26, color: '#DC2626', letterSpacing: '0.16em' }}>THE HOUND OF HOUNSLOW</div>
            <div style={{ fontFamily: spaceGrotesk, fontSize: 82, fontWeight: 700, color: '#111111', lineHeight: 0.98, marginTop: 18 }}>
              ONE BEDROOM RIG VS. WALL STREET.
            </div>
          </div>
        </div>
      </Sequence>

      <SalmonWireCaptions cues={timings.pills} />
      <FilmGrainAndVignette intensity={0.10} />
    </div>
  );
};
