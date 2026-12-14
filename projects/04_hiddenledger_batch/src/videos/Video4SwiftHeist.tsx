import React from 'react';
import { Img, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { loadFont as loadMontserrat } from '@remotion/google-fonts/Montserrat';
import { loadFont as loadJetBrains } from '@remotion/google-fonts/JetBrainsMono';
import timings from '../data/v4_swift_timings.json';
import { FilmGrainAndVignette } from '../components/Overlays';
import { MagnatesDropCaptions } from '../components/WorldCaptions';
import { WHIP_EASE } from '../components/CameraRig';

const { fontFamily: montserratBlack } = loadMontserrat('normal', { weights: ['700', '900'], subsets: ['latin'] });
const { fontFamily: monoFont } = loadJetBrains('normal', { weights: ['700'], subsets: ['latin'] });

// WORLD: MagnatesMedia Volumetric 3D Fin-Crime Diorama
// Palette: Obsidian (#04070A), Fire Ember (#F97316), SWIFT Green (#22C55E), Banking Crimson (#DC2626), Gold (#FACC15)
// Captions: ZERO box/pill — wide uppercase white text + Gaussian shadow!
export const Video4SwiftHeist: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div style={{ position: 'relative', width: 1080, height: 1920, backgroundColor: '#040608', overflow: 'hidden' }}>
      {/* BEAT 1 (0..196): MagnatesMedia Opening — Slow Push Into Burning Cash Vault -> Typo Crack */}
      <Sequence from={0} durationInFrames={196}>
        {(() => {
          const f = frame;
          const push = interpolate(f, [0, 196], [1.0, 1.24]);
          const emberY = interpolate(f, [0, 196], [60, -140]);
          const isTypoTease = f >= 124;
          return (
            <div style={{ position: 'absolute', inset: 0 }}>
              <Img
                src={staticFile('assets/v4_money_fire.jpg')}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transform: `scale(${push})`,
                  filter: isTypoTease ? 'brightness(0.45) contrast(1.25)' : 'contrast(1.12)',
                }}
              />
              {/* Floating ember bokeh depth particles */}
              <div style={{ position: 'absolute', inset: 0, transform: `translateY(${emberY}px)`, pointerEvents: 'none' }}>
                {[140, 320, 560, 740, 910].map((x, i) => (
                  <div
                    key={x}
                    style={{
                      position: 'absolute',
                      left: x,
                      top: 380 + i * 210,
                      width: 14 + (i % 3) * 8,
                      height: 14 + (i % 3) * 8,
                      borderRadius: '50%',
                      background: 'radial-gradient(circle, #FDE047, #EA580C 60%, transparent)',
                      opacity: 0.72,
                    }}
                  />
                ))}
              </div>
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.08) 45%, rgba(0,0,0,0.88) 100%)' }} />
              {!isTypoTease ? (
                <div style={{ position: 'absolute', top: 210, left: 64, right: 64, textAlign: 'center' }}>
                  <div style={{ fontFamily: montserratBlack, fontWeight: 900, fontSize: 124, color: '#FACC15', letterSpacing: '0.02em', lineHeight: 0.9, textShadow: '0 14px 40px rgba(0,0,0,0.95)' }}>
                    $951M
                  </div>
                  <div style={{ fontFamily: montserratBlack, fontWeight: 700, fontSize: 36, color: '#FFFFFF', letterSpacing: '0.24em', marginTop: 18 }}>
                    ALMOST GONE
                  </div>
                </div>
              ) : (
                <div style={{ position: 'absolute', top: 340, left: 64, right: 64, textAlign: 'center' }}>
                  <div style={{ fontFamily: montserratBlack, fontWeight: 900, fontSize: 88, color: '#EF4444', lineHeight: 0.96, textShadow: '0 12px 36px rgba(0,0,0,0.98)' }}>
                    1 SPELLING<br />MISTAKE.
                  </div>
                </div>
              )}
            </div>
          );
        })()}
      </Sequence>

      {/* BEAT 2 (196..390): Hooded Terminal Diorama + Floating Live SWIFT Transfer Log Overlay */}
      <Sequence from={196} durationInFrames={194}>
        {(() => {
          const f = frame - 196;
          const push = interpolate(f, [0, 194], [1.02, 1.18]);
          const txCount = Math.min(35, Math.floor(interpolate(f, [18, 125], [1, 35], { easing: WHIP_EASE, extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })));
          return (
            <div style={{ position: 'absolute', inset: 0 }}>
              <Img src={staticFile('assets/v4_hacker_silhouette.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${push})` }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(4,6,8,0.85) 0%, rgba(4,6,8,0.22) 45%, rgba(4,6,8,0.9) 100%)' }} />

              {/* Translucent Terminal Projection (NOT opaque card!) */}
              <div style={{ position: 'absolute', top: 180, left: 72, right: 72 }}>
                <div style={{ fontFamily: monoFont, fontSize: 26, color: '#4ADE80', letterSpacing: '0.14em' }}>SWIFT MT103 // BANGLADESH → NY FED</div>
                <div style={{ fontFamily: montserratBlack, fontWeight: 900, fontSize: 138, color: '#FFFFFF', lineHeight: 0.95, marginTop: 14, textShadow: '0 10px 30px rgba(34,197,94,0.45)' }}>
                  {txCount} <span style={{ fontSize: 64, color: '#4ADE80' }}>/ 35 WIRES</span>
                </div>
              </div>
            </div>
          );
        })()}
      </Sequence>

      {/* BEAT 3 (390..576): Optical Macro Focus on Wire #29 Printed Slip — "SHALIKA FANDATION" */}
      <Sequence from={390} durationInFrames={186}>
        {(() => {
          const f = frame - 390;
          const zoomMacro = interpolate(f, [60, 130], [1.0, 1.32], { easing: WHIP_EASE, extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const redCircleProg = interpolate(f, [95, 145], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return (
            <div style={{ position: 'absolute', inset: 0, backgroundColor: '#0A0D10', overflow: 'hidden' }}>
              <Img src={staticFile('assets/v4_hacker_silhouette.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.25 }} />
              {/* Printed Financial Routing Document Macro Pan */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  padding: '0 64px',
                  transform: `scale(${zoomMacro}) rotate(-2deg)`,
                }}
              >
                <div style={{ backgroundColor: '#F3F1EC', color: '#111827', padding: '54px 44px', boxShadow: '0 40px 90px rgba(0,0,0,0.9)' }}>
                  <div style={{ fontFamily: monoFont, fontSize: 22, color: '#64748B', borderBottom: '2px solid #CBD5E1', paddingBottom: 14 }}>
                    WIRE ORDER #29 // AMOUNT: USD 20,000,000.00
                  </div>
                  <div style={{ fontFamily: monoFont, fontSize: 24, color: '#475569', marginTop: 28 }}>BENEFICIARY ENTITY:</div>
                  <div style={{ fontFamily: monoFont, fontSize: 58, fontWeight: 700, marginTop: 12, letterSpacing: '-0.02em', color: '#0F172A' }}>
                    SHALIKA{' '}
                    <span style={{ position: 'relative', color: '#DC2626', display: 'inline-block' }}>
                      FANDATION
                      <span
                        style={{
                          position: 'absolute',
                          left: -10,
                          right: -10,
                          top: -6,
                          bottom: -6,
                          border: '6px solid #DC2626',
                          borderRadius: '50%',
                          opacity: redCircleProg,
                          transform: `scale(${interpolate(redCircleProg, [0, 1], [1.25, 1])}) rotate(-2deg)`,
                        }}
                      />
                    </span>
                  </div>
                  <div style={{ fontFamily: monoFont, fontSize: 24, color: '#DC2626', marginTop: 22, opacity: redCircleProg }}>
                    ▸ STATUS: MANUAL COMPLIANCE HOLD TRIGGERED
                  </div>
                </div>
              </div>
            </div>
          );
        })()}
      </Sequence>

      {/* BEAT 4 (576..785): Froze $870M vs Rotating Roulette Casino Money Trail ($81M Vanished) */}
      <Sequence from={576} durationInFrames={209}>
        {(() => {
          const f = frame - 576;
          const isCasino = f >= 100;
          const spinDeg = interpolate(f, [100, 209], [0, 145]);
          return (
            <div style={{ position: 'absolute', inset: 0, backgroundColor: '#050608' }}>
              {!isCasino ? (
                <div style={{ position: 'absolute', inset: 0 }}>
                  <Img src={staticFile('assets/v4_money_fire.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'hue-rotate(155deg) brightness(0.65)' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'rgba(4,8,16,0.58)' }} />
                  <div style={{ position: 'absolute', top: 380, left: 64, right: 64, textAlign: 'center' }}>
                    <div style={{ fontFamily: monoFont, fontSize: 28, color: '#38BDF8', letterSpacing: '0.2em' }}>DEUTSCHE BANK INTERCEPT</div>
                    <div style={{ fontFamily: montserratBlack, fontWeight: 900, fontSize: 136, color: '#4ADE80', lineHeight: 0.92, marginTop: 14 }}>
                      $870M
                    </div>
                    <div style={{ fontFamily: montserratBlack, fontWeight: 700, fontSize: 44, color: '#FFFFFF', letterSpacing: '0.16em' }}>FROZEN IN TIME</div>
                  </div>
                </div>
              ) : (
                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  {/* Real Brass & Mahogany Roulette Wheel Rotating Behind Text */}
                  <Img
                    src={staticFile('assets/v4_manila_casino.jpg')}
                    style={{
                      width: 1120,
                      height: 1120,
                      objectFit: 'contain',
                      opacity: 0.72,
                      transform: `rotate(${spinDeg}deg) scale(1.18)`,
                    }}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle, rgba(0,0,0,0.35), rgba(0,0,0,0.92))' }} />
                  <div style={{ position: 'absolute', textAlign: 'center', padding: '0 64px' }}>
                    <div style={{ fontFamily: montserratBlack, fontWeight: 900, fontSize: 144, color: '#EF4444', lineHeight: 0.9, textShadow: '0 10px 30px #000' }}>
                      $81M
                    </div>
                    <div style={{ fontFamily: montserratBlack, fontWeight: 700, fontSize: 38, color: '#FACC15', letterSpacing: '0.14em', marginTop: 14 }}>
                      VANISHED IN MANILA CASINOS
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })()}
      </Sequence>

      {/* BEAT 5 (785..946): Quiet Obsidian Ending Silhouette */}
      <Sequence from={785} durationInFrames={161}>
        <div style={{ position: 'absolute', inset: 0, backgroundColor: '#040608' }}>
          <Img src={staticFile('assets/v4_hacker_silhouette.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.32 }} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 68, textAlign: 'center' }}>
            <div style={{ fontFamily: monoFont, fontSize: 28, color: '#94A3B8', letterSpacing: '0.2em' }}>ONE MISSING “O”</div>
            <div style={{ fontFamily: montserratBlack, fontWeight: 900, fontSize: 78, color: '#FFFFFF', lineHeight: 1.04, marginTop: 24 }}>
              LOST TO SPELLCHECK.
            </div>
          </div>
        </div>
      </Sequence>

      <MagnatesDropCaptions cues={timings.pills} />
      <FilmGrainAndVignette intensity={0.16} />
    </div>
  );
};
