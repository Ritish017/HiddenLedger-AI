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
  const b1 = Math.round(timings.beats[1].start * 30);
  const b2 = Math.round(timings.beats[2].start * 30);
  const b3 = Math.round(timings.beats[3].start * 30);
  const b4 = Math.round(timings.beats[4].start * 30);
  const endF = Math.round(timings.totalDurationSec * 30);

  return (
    <div style={{ position: 'relative', width: 1080, height: 1920, backgroundColor: '#FFF1E5', overflow: 'hidden' }}>
      {/* BEAT 1 */}
      <Sequence from={0} durationInFrames={b1}>
        {(() => {
          const f = frame;
          if (f < 32) {
            return (
              <div style={{ position: 'absolute', inset: 0 }}>
                <Img
                  src={staticFile('assets/v8_bedroom_trading_rig.jpg')}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${interpolate(f, [0, 32], [1.0, 1.18])})` }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(17,17,17,0.72) 0%, rgba(0,0,0,0) 45%, rgba(17,17,17,0.82) 100%)' }} />
                <div style={{ position: 'absolute', top: 295, left: 68, right: 185 }}>
                  <div style={{ display: 'inline-block', backgroundColor: '#FFF1E5', color: '#111111', fontFamily: monoFont, fontSize: 24, padding: '8px 18px', borderLeft: '8px solid #DC2626' }}>
                    HOUNSLOW BEDROOM // SWEATPANTS TRADER
                  </div>
                  <div style={{ fontFamily: spaceGrotesk, fontSize: 78, fontWeight: 700, color: '#FFFFFF', lineHeight: 0.96, marginTop: 14, textShadow: '0 8px 24px #000' }}>
                    WALL STREET IN PANIC.
                  </div>
                </div>
              </div>
            );
          }
          // Shot 1B: 1.07s Red Crash Floor Pattern Interrupt
          return (
            <WhipPanRig direction="right" enterFrames={6}>
              <div style={{ position: 'absolute', inset: 0 }}>
                <Img
                  src={staticFile('assets/v8_wall_street_panic.jpg')}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${interpolate(f - 32, [0, 192], [1.06, 1.24])})` }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(15,0,0,0.78) 0%, rgba(0,0,0,0.18) 50%, rgba(15,0,0,0.88) 100%)' }} />
                <div style={{ position: 'absolute', top: 295, left: 68, right: 185 }}>
                  <div style={{ fontFamily: spaceGrotesk, fontSize: 106, fontWeight: 700, color: '#FFFFFF', lineHeight: 0.92, textShadow: '0 10px 30px #000' }}>
                    $1 TRILLION
                  </div>
                  <div style={{ fontFamily: monoFont, fontSize: 30, color: '#FCA5A5', marginTop: 14 }}>WIPED IN 36 MINUTES</div>
                </div>
              </div>
            </WhipPanRig>
          );
        })()}
      </Sequence>

      {/* BEAT 2 */}
      <Sequence from={b1} durationInFrames={b2 - b1}>
        {(() => {
          const f = frame - b1;
          const cycle = Math.floor(f / 10);
          return (
            <div style={{ position: 'absolute', inset: 0, backgroundColor: '#FFF1E5', padding: '295px 185px 380px 68px' }}>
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

      {/* BEAT 3 */}
      <Sequence from={b2} durationInFrames={b3 - b2}>
        {(() => {
          const f = frame - b2;
          const prog = interpolate(f, [24, 128], [0, 1], { easing: WHIP_EASE, extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const dowDrop = Math.round(998 * prog);
          return (
            <div style={{ position: 'absolute', inset: 0 }}>
              <Img src={staticFile('assets/v8_wall_street_panic.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'rgba(20,0,0,0.62)' }} />
              <div style={{ position: 'absolute', top: 295, left: 68, right: 185 }}>
                <div style={{ fontFamily: monoFont, fontSize: 24, color: '#FACC15' }}>MAY 6, 2010 // 2:42 PM EDT</div>
                <div style={{ fontFamily: spaceGrotesk, fontSize: 118, fontWeight: 700, color: '#EF4444', lineHeight: 0.9, marginTop: 8 }}>
                  -{dowDrop} PTS
                </div>
                <svg width="810" height="390" viewBox="0 0 920 440" style={{ marginTop: 22 }}>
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

      {/* BEAT 4 */}
      <Sequence from={b3} durationInFrames={b4 - b3}>
        {(() => {
          const f = frame - b3;
          return (
            <WhipPanRig direction="left" enterFrames={7}>
              <div style={{ position: 'absolute', inset: 0 }}>
                <Img
                  src={staticFile('assets/v8_suburban_semi_house.jpg')}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${interpolate(f, [0, 224], [1.0, 1.14])})` }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(17,17,17,0.78) 0%, rgba(0,0,0,0) 45%, rgba(17,17,17,0.8) 100%)' }} />
                <div style={{ position: 'absolute', top: 295, left: 68, right: 185 }}>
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

      {/* BEAT 5: Salmon Broadsheet Kinetic Loop Bridge */}
      <Sequence from={b4} durationInFrames={Math.max(45, endF - b4)}>
        <div style={{ position: 'absolute', inset: 0, backgroundColor: '#FFF1E5', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '295px 185px 460px 68px' }}>
          <div style={{ borderTop: '8px solid #111111', borderBottom: '8px solid #111111', padding: '36px 0', textAlign: 'center' }}>
            <div style={{ fontFamily: monoFont, fontSize: 24, color: '#DC2626', letterSpacing: '0.16em' }}>THE HOUND OF HOUNSLOW</div>
            <div style={{ fontFamily: spaceGrotesk, fontSize: 74, fontWeight: 700, color: '#111111', lineHeight: 0.98, marginTop: 16 }}>
              ONE BEDROOM COMPUTER IS WHY
            </div>
          </div>
        </div>
      </Sequence>

      <SalmonWireCaptions cues={timings.pills} />
      <FilmGrainAndVignette intensity={0.10} />
    </div>
  );
};
