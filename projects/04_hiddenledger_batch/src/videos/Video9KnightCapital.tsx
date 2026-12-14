import React from 'react';
import { Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { loadFont as loadSpaceGrotesk } from '@remotion/google-fonts/SpaceGrotesk';
import { loadFont as loadJetBrains } from '@remotion/google-fonts/JetBrainsMono';
import timings from '../data/v9_knight_capital_timings.json';
import { FilmGrainAndVignette } from '../components/Overlays';
import { ServerAlertCaptions } from '../components/WorldCaptions';
import { CrashZoomRig, SLAM_EASE, WHIP_EASE, WhipPanRig } from '../components/CameraRig';

const { fontFamily: spaceGrotesk } = loadSpaceGrotesk('normal', { weights: ['700'], subsets: ['latin'] });
const { fontFamily: monoFont } = loadJetBrains('normal', { weights: ['700'], subsets: ['latin'] });

// WORLD 12 (Million-View Recursive Spec): 2012 Jersey City Colocation Server Cage + Daylight Deployment Diff
// Strictly observes x: 68..895, y: 280..1435 cross-platform safe box, 0.0s paradox hook, 1.1s pattern interrupt, cold syntactic loop.
export const Video9KnightCapital: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div style={{ position: 'relative', width: 1080, height: 1920, backgroundColor: '#070B10', overflow: 'hidden' }}>
      {/* BEAT 1 (0..189): 0.0s Bleeding Counter -> 1.1s Pattern Interrupt into Blade #8 Macro -> 8-Blade Status Matrix */}
      <Sequence from={0} durationInFrames={189}>
        {(() => {
          const f = frame;
          if (f < 33) {
            const bleed = Math.round(interpolate(f, [0, 32], [163000, 326000]));
            return (
              <CrashZoomRig durationInFrames={33} enterFromScale={1.25} exitToScale={1.42} enterFrames={6} exitFrames={8}>
                <Img
                  src={staticFile('assets/v9_server_rack_aisle.jpg')}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.12) saturate(1.1)' }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 42%, rgba(239,68,68,0.18), rgba(5,8,13,0.82) 78%)' }} />
                <div style={{ position: 'absolute', top: 300, left: 96, right: 200 }}>
                  <div style={{ fontFamily: monoFont, fontSize: 22, color: '#FCA5A5', letterSpacing: '0.16em' }}>
                    LIVE CAPITAL LOSS // PER SECOND
                  </div>
                  <div style={{ fontFamily: spaceGrotesk, fontSize: 98, fontWeight: 700, color: '#EF4444', lineHeight: 0.95, marginTop: 10, textShadow: '0 8px 28px #000' }}>
                    -${bleed.toLocaleString()}
                  </div>
                </div>
              </CrashZoomRig>
            );
          }
          if (f < 96) {
            const sf = f - 33;
            const blink = Math.floor(sf / 3) % 2 === 0 ? 1 : 0.45;
            return (
              <WhipPanRig direction="up" enterFrames={6}>
                <Img
                  src={staticFile('assets/v9_blade_patch_macro.jpg')}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transform: `scale(${interpolate(sf, [0, 63], [1.02, 1.24], { easing: SLAM_EASE })})`,
                    transformOrigin: '48% 82%',
                  }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(6,10,16,0.78) 0%, rgba(6,10,16,0.12) 48%, rgba(6,10,16,0.85) 100%)' }} />
                <div style={{ position: 'absolute', top: 295, left: 72, right: 185 }}>
                  <div style={{ display: 'inline-block', backgroundColor: '#DC2626', color: '#FFFFFF', fontFamily: monoFont, fontSize: 24, padding: '8px 16px', opacity: blink }}>
                    ALERT // BLADE 8 DESYNC
                  </div>
                  <div style={{ fontFamily: spaceGrotesk, fontSize: 64, fontWeight: 700, color: '#F8FAFC', marginTop: 14, textShadow: '0 6px 20px #000' }}>
                    7 SERVERS UPDATED.
                    <br />
                    <span style={{ color: '#EF4444' }}>1 DID NOT.</span>
                  </div>
                </div>
              </WhipPanRig>
            );
          }
          // Shot 1C (96..189): Crisp 8-Server Matrix Board strictly inside Safe Box
          const sf = f - 96;
          return (
            <div style={{ position: 'absolute', inset: 0, backgroundColor: '#0A0F16' }}>
              <Img src={staticFile('assets/v9_server_rack_aisle.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.22 }} />
              <div style={{ position: 'absolute', top: 290, left: 72, right: 185, display: 'flex', flexDirection: 'column', gap: 11 }}>
                <div style={{ fontFamily: monoFont, fontSize: 22, color: '#94A3B8', letterSpacing: '0.14em', marginBottom: 6 }}>
                  SMARS PRODUCTION CLUSTER // 8 BLADES
                </div>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
                  const isBad = n === 8;
                  const delay = (n - 1) * 3;
                  const op = interpolate(sf, [delay, delay + 6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                  const pulse = isBad && Math.floor(sf / 4) % 2 === 0 ? 1 : 0.85;
                  return (
                    <div
                      key={n}
                      style={{
                        opacity: op * pulse,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '13px 20px',
                        backgroundColor: isBad ? '#450A0A' : '#0F172A',
                        border: `2px solid ${isBad ? '#EF4444' : '#22C55E'}`,
                        borderRadius: 4,
                      }}
                    >
                      <span style={{ fontFamily: monoFont, fontSize: 24, color: '#F8FAFC' }}>NODE 0{n}</span>
                      <span style={{ fontFamily: monoFont, fontSize: 22, color: isBad ? '#FCA5A5' : '#4ADE80' }}>
                        {isBad ? 'SKIPPED // LEGACY FLAG' : 'PATCHED OK'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })()}
      </Sequence>

      {/* BEAT 2 (189..392): Polarity Flip -> Bright Cold-Steel Deployment Terminal + Flag Flip */}
      <Sequence from={189} durationInFrames={203}>
        {(() => {
          const f = frame - 189;
          if (f < 98) {
            return (
              <WhipPanRig direction="left" enterFrames={8}>
                <div style={{ position: 'absolute', inset: 0, backgroundColor: '#F3F5F8' }}>
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      backgroundImage: 'linear-gradient(to right, rgba(15,23,42,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.06) 1px, transparent 1px)',
                      backgroundSize: '64px 64px',
                    }}
                  />
                  <div style={{ position: 'absolute', top: 300, left: 72, right: 185 }}>
                    <div style={{ display: 'inline-block', backgroundColor: '#0F172A', color: '#F8FAFC', fontFamily: monoFont, fontSize: 22, padding: '8px 16px' }}>
                      DEPLOY LOG // 09:30:00 AM EDT
                    </div>
                    <div style={{ fontFamily: spaceGrotesk, fontSize: 66, fontWeight: 700, color: '#0F172A', lineHeight: 1.02, marginTop: 22 }}>
                      7 SERVERS GOT NEW CODE.
                    </div>
                    <div style={{ marginTop: 28, padding: 26, backgroundColor: '#FFFFFF', border: '2px solid #CBD5E1', boxShadow: '0 20px 45px rgba(15,23,42,0.12)' }}>
                      <div style={{ fontFamily: monoFont, fontSize: 22, color: '#475569' }}>MODULE: POWERPEG TEST HARNESS</div>
                      <div style={{ fontFamily: spaceGrotesk, fontSize: 42, color: '#DC2626', fontWeight: 700, marginTop: 10 }}>
                        SERVER #8 STILL RAN 2003 CODE
                      </div>
                      <div style={{ marginTop: 18, height: 10, backgroundColor: '#E2E8F0', overflow: 'hidden' }}>
                        <div style={{ width: `${interpolate(f, [15, 75], [0, 87.5], { extrapolateRight: 'clamp' })}%`, height: '100%', backgroundColor: '#16A34A' }} />
                      </div>
                      <div style={{ fontFamily: monoFont, fontSize: 20, color: '#64748B', marginTop: 10 }}>
                        7 / 8 VERIFIED · 1 BLADE MISSED BY HAND
                      </div>
                    </div>
                  </div>
                </div>
              </WhipPanRig>
            );
          }
          // Shot 2B (98..203): Macro Zoom on Retired Flag Switch -> Crimson Alert
          const sf = f - 98;
          const sw = spring({ frame: Math.max(0, sf - 14), fps, config: { damping: 14, stiffness: 260 } });
          return (
            <div style={{ position: 'absolute', inset: 0, backgroundColor: '#ECEFF3' }}>
              <div style={{ position: 'absolute', top: 320, left: 72, right: 185, backgroundColor: '#0F172A', padding: 34, borderRadius: 6, boxShadow: '0 26px 60px rgba(0,0,0,0.28)' }}>
                <div style={{ fontFamily: monoFont, fontSize: 22, color: '#94A3B8' }}>ROUTING CONFIG // BLADE_08.CFG</div>
                <div style={{ marginTop: 24, fontFamily: monoFont, fontSize: 32, color: '#F8FAFC', padding: '18px 20px', backgroundColor: '#1E293B', borderLeft: '6px solid #EF4444' }}>
                  FLAG_POWERPEG ={' '}
                  <span style={{ color: '#EF4444', fontWeight: 700, transform: `scale(${interpolate(sw, [0, 1], [1.4, 1])})`, display: 'inline-block' }}>
                    TRUE
                  </span>
                </div>
                <div style={{ fontFamily: spaceGrotesk, fontSize: 44, color: '#FCA5A5', marginTop: 24, lineHeight: 1.08 }}>
                  TEST SAFETY LIMITS: DISABLED.
                </div>
              </div>
            </div>
          );
        })()}
      </Sequence>

      {/* BEAT 3 (392..568): Whip Right -> NYSE Panic Floor + 4,000,000 Blind Orders Flood */}
      <Sequence from={392} durationInFrames={176}>
        {(() => {
          const f = frame - 392;
          const orders = Math.round(interpolate(f, [0, 170], [42000, 4000000], { easing: WHIP_EASE }));
          if (f < 82) {
            return (
              <WhipPanRig direction="right" enterFrames={7}>
                <Img
                  src={staticFile('assets/v9_nyse_floor_chaos.jpg')}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${interpolate(f, [0, 82], [1.04, 1.18])})` }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(7,11,16,0.82) 0%, rgba(7,11,16,0.18) 50%, rgba(7,11,16,0.88) 100%)' }} />
                <div style={{ position: 'absolute', top: 300, left: 72, right: 185 }}>
                  <div style={{ fontFamily: monoFont, fontSize: 22, color: '#FCA5A5' }}>NYSE MARKET OPEN // AUG 1, 2012</div>
                  <div style={{ fontFamily: spaceGrotesk, fontSize: 82, fontWeight: 700, color: '#FFFFFF', lineHeight: 0.96, marginTop: 12, textShadow: '0 8px 26px #000' }}>
                    {orders.toLocaleString()}
                  </div>
                  <div style={{ display: 'inline-block', backgroundColor: 'rgba(6, 10, 16, 0.84)', padding: '6px 14px', borderLeft: '4px solid #EF4444', fontFamily: monoFont, fontSize: 24, color: '#FCA5A5', marginTop: 10 }}>BLIND ORDERS FIRED AT ONCE</div>
                </div>
              </WhipPanRig>
            );
          }
          // Shot 3B (82..176): Rapid 12fps Red Tape Cascade over Blade #8
          const sf = f - 82;
          const stepIdx = Math.floor(sf / 3);
          return (
            <div style={{ position: 'absolute', inset: 0, backgroundColor: '#090D12' }}>
              <Img src={staticFile('assets/v9_blade_patch_macro.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.34, transform: 'scale(1.12)' }} />
              <div style={{ position: 'absolute', top: 295, left: 72, right: 185 }}>
                <div style={{ fontFamily: monoFont, fontSize: 24, color: '#EF4444', letterSpacing: '0.1em' }}>148 STOCKS HIJACKED</div>
                <div style={{ fontFamily: spaceGrotesk, fontSize: 78, fontWeight: 700, color: '#FFFFFF', marginTop: 6 }}>
                  {orders.toLocaleString()} ORDERS
                </div>
                <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {[0, 1, 2, 3, 4].map((row) => {
                    const price = (24.1 + ((stepIdx + row * 7) % 19) * 0.43).toFixed(2);
                    const qty = 400 + ((stepIdx * 3 + row * 11) % 9) * 100;
                    return (
                      <div key={row} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 18px', backgroundColor: 'rgba(127,29,29,0.58)', borderLeft: '5px solid #EF4444', fontFamily: monoFont, fontSize: 22, color: '#FECACA' }}>
                        <span>BUY HIGH // SELL LOW</span>
                        <span>{qty} @ ${price}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })()}
      </Sequence>

      {/* BEAT 4 (568..770): 45-Minute Burn Graph -> $440M = 4x Annual Profit Erased */}
      <Sequence from={568} durationInFrames={202}>
        {(() => {
          const f = frame - 568;
          if (f < 104) {
            const lossM = Math.round(interpolate(f, [0, 88], [0, 440], { easing: WHIP_EASE }));
            const pathLen = interpolate(f, [0, 88], [0, 1], { extrapolateRight: 'clamp' });
            return (
              <div style={{ position: 'absolute', inset: 0, backgroundColor: '#0A0D12' }}>
                <div style={{ position: 'absolute', top: 295, left: 72, right: 185 }}>
                  <div style={{ fontFamily: monoFont, fontSize: 22, color: '#94A3B8' }}>ELAPSED TIME: 09:30 → 10:15 AM</div>
                  <div style={{ fontFamily: spaceGrotesk, fontSize: 104, fontWeight: 700, color: '#EF4444', lineHeight: 0.95, marginTop: 10 }}>
                    -${lossM}M
                  </div>
                  <div style={{ fontFamily: monoFont, fontSize: 24, color: '#FCA5A5', marginTop: 8 }}>LOST IN 45 MINUTES</div>
                  <svg width="810" height="320" viewBox="0 0 810 320" style={{ marginTop: 28 }}>
                    <rect x="0" y="0" width="810" height="320" fill="#111827" stroke="#334155" strokeWidth="2" />
                    <line x1="0" y1="80" x2="810" y2="80" stroke="#1E293B" strokeWidth="1" />
                    <line x1="0" y1="160" x2="810" y2="160" stroke="#1E293B" strokeWidth="1" />
                    <line x1="0" y1="240" x2="810" y2="240" stroke="#1E293B" strokeWidth="1" />
                    <path
                      d="M 24 34 L 140 72 L 260 112 L 420 178 L 610 245 L 786 292"
                      fill="none"
                      stroke="#EF4444"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray="900"
                      strokeDashoffset={900 * (1 - pathLen)}
                    />
                  </svg>
                </div>
              </div>
            );
          }
          // Shot 4B (104..202): 4x Annual Profit Bar Shock
          const sf = f - 104;
          const barW = interpolate(sf, [6, 44], [0, 100], { easing: SLAM_EASE, extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return (
            <div style={{ position: 'absolute', inset: 0, backgroundColor: '#0B0F16' }}>
              <Img src={staticFile('assets/v9_nyse_floor_chaos.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.2 }} />
              <div style={{ position: 'absolute', top: 310, left: 72, right: 185 }}>
                <div style={{ fontFamily: monoFont, fontSize: 22, color: '#FACC15' }}>FINANCIAL IMPACT // AUDIT</div>
                <div style={{ fontFamily: spaceGrotesk, fontSize: 64, fontWeight: 700, color: '#FFFFFF', lineHeight: 1.02, marginTop: 10 }}>
                  4× YEARLY PROFIT WIPED
                </div>
                <div style={{ marginTop: 34 }}>
                  <div style={{ fontFamily: monoFont, fontSize: 22, color: '#94A3B8', marginBottom: 8 }}>2011 FULL-YEAR PROFIT: $115M</div>
                  <div style={{ width: '26%', height: 42, backgroundColor: '#22C55E', borderRadius: 3 }} />
                </div>
                <div style={{ marginTop: 28 }}>
                  <div style={{ fontFamily: monoFont, fontSize: 22, color: '#FCA5A5', marginBottom: 8 }}>45-MINUTE CODE BUG: -$440M</div>
                  <div style={{ width: `${barW}%`, height: 48, backgroundColor: '#EF4444', borderRadius: 3 }} />
                </div>
              </div>
            </div>
          );
        })()}
      </Sequence>

      {/* BEAT 5 (770..862): Cold Syntactic Loop Bridge — NO Moral Outro Card, Zero Fade, Slams Cleanly Back to Frame 0 */}
      <Sequence from={770} durationInFrames={92}>
        {(() => {
          const f = frame - 770;
          return (
            <div style={{ position: 'absolute', inset: 0 }}>
              <Img
                src={staticFile('assets/v9_blade_patch_macro.jpg')}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transform: `scale(${interpolate(f, [0, 92], [1.08, 1.32], { easing: WHIP_EASE })})`,
                  transformOrigin: '48% 82%',
                }}
              />
              <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 48% 80%, rgba(239,68,68,0.22), rgba(5,8,13,0.84) 76%)' }} />
              <div style={{ position: 'absolute', top: 315, left: 72, right: 185 }}>
                <div style={{ display: 'inline-block', backgroundColor: '#FACC15', color: '#090D12', fontFamily: monoFont, fontSize: 22, padding: '8px 16px', fontWeight: 700 }}>
                  ROOT CAUSE // BLADE 8
                </div>
                <div style={{ fontFamily: spaceGrotesk, fontSize: 70, fontWeight: 700, color: '#FFFFFF', lineHeight: 1.0, marginTop: 18, textShadow: '0 8px 26px #000' }}>
                  1 MISSED CHECK.
                  <br />
                  <span style={{ color: '#EF4444' }}>$440M GONE.</span>
                </div>
              </div>
            </div>
          );
        })()}
      </Sequence>

      <FilmGrainAndVignette intensity={0.14} />
      <ServerAlertCaptions cues={timings.pills} />
    </div>
  );
};
