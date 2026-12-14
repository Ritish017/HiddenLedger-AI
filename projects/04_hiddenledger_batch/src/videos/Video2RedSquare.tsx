import React from 'react';
import { Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { loadFont as loadPlayfair } from '@remotion/google-fonts/PlayfairDisplay';
import { loadFont as loadCourier } from '@remotion/google-fonts/CourierPrime';
import timings from '../data/v2_redsquare_timings.json';
import { FilmGrainAndVignette } from '../components/Overlays';
import { NoirNewsCaptions } from '../components/WorldCaptions';
import { WHIP_EASE, WhipPanRig } from '../components/CameraRig';

const { fontFamily: playfairFont } = loadPlayfair('normal', { weights: ['700', '900'], subsets: ['latin'] });
const { fontFamily: playfairItalic } = loadPlayfair('italic', { weights: ['700'], subsets: ['latin'] });
const { fontFamily: courierFont } = loadCourier('normal', { weights: ['700'], subsets: ['latin'] });

// WORLD: 1987 USSR Pulp Noir Collage & Archival Newspaper Microfilm
// Palette: Aged Newsprint (#EFE6D5), Kodachrome Twilight, Phosphor Green (#22C55E), Soviet Crimson (#B91C1C)
// Fonts: Playfair Display + Courier Prime (Johnny Harris dark capsule captions)
export const Video2RedSquare: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const b1 = Math.round(timings.beats[1].start * fps);
  const b2 = Math.round(timings.beats[2].start * fps);
  const b3 = Math.round(timings.beats[3].start * fps);
  const b4 = Math.round(timings.beats[4].start * fps);
  const endF = Math.round(timings.totalDurationSec * fps);

  return (
    <div style={{ position: 'relative', width: 1080, height: 1920, backgroundColor: '#12100E', overflow: 'hidden' }}>
      {/* BEAT 1 */}
      <Sequence from={0} durationInFrames={b1}>
        {(() => {
          const f = frame;
          if (f < 33) {
            return (
              <div style={{ position: 'absolute', inset: 0 }}>
                <Img
                  src={staticFile('assets/v2_soviet_radar_crt.jpg')}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${interpolate(f, [0, 33], [1.08, 1.24])})` }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 45%, rgba(220,38,38,0.22), rgba(10,10,10,0.82) 78%)' }} />
                <div style={{ position: 'absolute', top: 300, left: 72, right: 185 }}>
                  <div style={{ display: 'inline-block', backgroundColor: '#DC2626', color: '#FFFFFF', fontFamily: courierFont, fontSize: 24, padding: '8px 16px' }}>
                    AIR DEFENSE ALERT // OBJECT 8255
                  </div>
                  <div style={{ fontFamily: playfairFont, fontSize: 78, fontWeight: 900, color: '#EFE6D5', lineHeight: 0.96, marginTop: 14, textShadow: '0 8px 26px #000' }}>
                    RADAR LOCK ON.
                    <br />
                    <span style={{ color: '#FCA5A5' }}>DO NOT FIRE.</span>
                  </div>
                </div>
              </div>
            );
          }
          const planeX = interpolate(f - 33, [0, 125], [-340, 1120], { extrapolateRight: 'clamp' });
          const planeY = interpolate(f - 33, [0, 125], [820, 460], { extrapolateRight: 'clamp' });
          const zoomSky = interpolate(f - 33, [0, 172], [1.0, 1.18]);
          return (
            <WhipPanRig direction="up" enterFrames={6}>
              <div style={{ position: 'absolute', inset: 0 }}>
                <Img
                  src={staticFile('assets/v2_red_square_sky.jpg')}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoomSky})` }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(10,10,10,0.68) 0%, rgba(0,0,0,0) 45%, rgba(10,10,10,0.86) 100%)' }} />

                {/* Cutout Silhouette Cessna sweeping across Red Square domes */}
                <div
                  style={{
                    position: 'absolute',
                    left: planeX,
                    top: planeY,
                    width: 320,
                    height: 170,
                    transform: 'rotate(-8deg)',
                    filter: 'drop-shadow(0 28px 18px rgba(0,0,0,0.6))',
                  }}
                >
                  <svg viewBox="0 0 340 180" width="320" height="170">
                    <path d="M 30 95 L 250 75 L 315 88 L 285 104 L 185 106 L 120 128 L 70 105 Z" fill="#EFE6D5" stroke="#18181B" strokeWidth="4" />
                    <path d="M 90 50 L 245 48 L 235 76 L 105 78 Z" fill="#DC2626" stroke="#18181B" strokeWidth="4" />
                    <circle cx="315" cy="92" r="22" fill="rgba(255,255,255,0.28)" />
                  </svg>
                </div>

                {/* Giant Newspaper Masthead inside Safe Box */}
                <div style={{ position: 'absolute', top: 295, left: 72, right: 185 }}>
                  <div style={{ fontFamily: courierFont, fontSize: 24, color: '#FACC15', letterSpacing: '0.16em' }}>19 Y/O PILOT · 40 HRS FLIGHT</div>
                  <div style={{ fontFamily: playfairFont, fontSize: 82, fontWeight: 900, color: '#EFE6D5', lineHeight: 0.94, marginTop: 10, textShadow: '0 8px 28px rgba(0,0,0,0.9)' }}>
                    LANDED BY THE KREMLIN.
                  </div>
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
          const yarnProg = interpolate(f, [10, 122], [0, 1], { easing: WHIP_EASE, extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const camX = interpolate(yarnProg, [0, 1], [60, -70]);
          return (
            <WhipPanRig direction="left" enterFrames={8}>
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundColor: '#E8DEC8',
                  backgroundImage: 'radial-gradient(rgba(120, 80, 40, 0.14) 1px, transparent 1px)',
                  backgroundSize: '26px 26px',
                  overflow: 'hidden',
                }}
              >
                <div style={{ position: 'absolute', inset: -80, transform: `translateX(${camX}px) scale(1.06)` }}>
                  {/* Vintage Cartographic Grid + Soviet Red Dashed Border */}
                  <svg width="1240" height="2080" viewBox="0 0 1240 2080">
                    <path d="M 0 580 Q 620 490 1240 620" fill="none" stroke="#991B1B" strokeWidth="8" strokeDasharray="24 14" opacity="0.45" />
                    <path d="M 540 120 L 590 1850" fill="none" stroke="#B91C1C" strokeWidth="10" strokeDasharray="22 14" />
                    <text x="615" y="420" fill="#B91C1C" fontFamily={courierFont} fontSize="28" fontWeight="bold" transform="rotate(88 615 420)">IRON CURTAIN AIRSPACE</text>

                    {/* Animated Red Yarn Route */}
                    <path
                      d="M 270 690 Q 490 840 880 1280"
                      fill="none"
                      stroke="#DC2626"
                      strokeWidth="14"
                      strokeLinecap="round"
                      strokeDasharray="960"
                      strokeDashoffset={960 * (1 - yarnProg)}
                    />
                    <circle cx="270" cy="690" r="28" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="6" />
                    <text x="270" y="640" textAnchor="middle" fill="#1E3A8A" fontFamily={playfairFont} fontSize="42" fontWeight="900">HELSINKI</text>
                    <circle cx="880" cy="1280" r="32" fill="#B91C1C" stroke="#FFFFFF" strokeWidth="6" />
                    <text x="880" y="1355" textAnchor="middle" fill="#7F1D1D" fontFamily={playfairFont} fontSize="44" fontWeight="900">MOSCOW</text>
                  </svg>
                </div>

                {/* Archival Cessna photo clipped inside safe box */}
                <div style={{ position: 'absolute', top: 295, right: 185, width: 320, backgroundColor: '#FAF8F5', padding: '12px 12px 20px', boxShadow: '0 22px 48px rgba(0,0,0,0.38)', transform: 'rotate(3deg)' }}>
                  <Img src={staticFile('assets/mathias_rust.jpg')} style={{ width: '100%', height: 210, objectFit: 'cover' }} />
                  <div style={{ fontFamily: courierFont, fontSize: 20, color: '#111827', marginTop: 8, textAlign: 'center' }}>CESSNA F172P</div>
                </div>
                <div style={{ position: 'absolute', top: 295, left: 72, width: 430, fontFamily: playfairFont, fontSize: 54, fontWeight: 900, color: '#1C1917', lineHeight: 0.96 }}>
                  750 KM UNSTOPPED.
                </div>
              </div>
            </WhipPanRig>
          );
        })()}
      </Sequence>

      {/* BEAT 3 */}
      <Sequence from={b2} durationInFrames={b3 - b2}>
        {(() => {
          const f = frame - b2;
          const isJet = f >= 78;
          return (
            <div style={{ position: 'absolute', inset: 0 }}>
              {!isJet ? (
                <div style={{ position: 'absolute', inset: 0 }}>
                  <Img src={staticFile('assets/v2_soviet_radar_crt.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${interpolate(f, [0, 78], [1.0, 1.18])})` }} />
                  <div style={{ position: 'absolute', top: 295, left: 72, right: 185 }}>
                    <div style={{ fontFamily: courierFont, fontSize: 28, color: '#4ADE80', backgroundColor: 'rgba(0,0,0,0.82)', display: 'inline-block', padding: '8px 18px' }}>
                      TARGET DESIGNATION: OBJECT 8255
                    </div>
                  </div>
                </div>
              ) : (
                <WhipPanRig direction="right" enterFrames={7}>
                  <div style={{ position: 'absolute', inset: 0 }}>
                    <Img src={staticFile('assets/v2_mig23_sky.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${interpolate(f - 78, [0, 107], [1.06, 1.2])})` }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.8) 100%)' }} />
                    <div style={{ position: 'absolute', top: 300, left: 72, right: 185 }}>
                      <div style={{ fontFamily: playfairFont, fontSize: 78, fontWeight: 900, color: '#EFE6D5', lineHeight: 0.96, textShadow: '0 8px 24px rgba(0,0,0,0.85)' }}>
                        MiG-23 SCRAMBLED.
                      </div>
                      <div style={{ fontFamily: courierFont, fontSize: 32, color: '#FACC15', marginTop: 18, backgroundColor: 'rgba(18,16,14,0.86)', display: 'inline-block', padding: '10px 20px' }}>
                        MISIDENTIFIED AS FRIENDLY
                      </div>
                    </div>
                  </div>
                </WhipPanRig>
              )}
            </div>
          );
        })()}
      </Sequence>

      {/* BEAT 4 */}
      <Sequence from={b3} durationInFrames={b4 - b3}>
        {(() => {
          const f = frame - b3;
          return (
            <div style={{ position: 'absolute', inset: 0, backgroundColor: '#1C140E' }}>
              <Img src={staticFile('assets/v2_red_square_sky.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'sepia(0.35) contrast(1.15)', transform: `scale(${interpolate(f, [0, 175], [1.14, 1.0])})` }} />
              <div style={{ position: 'absolute', inset: 0, background: 'rgba(12, 10, 8, 0.56)' }} />
              <div style={{ position: 'absolute', top: 300, left: 72, right: 185, backgroundColor: '#EFE6D5', color: '#18181B', padding: '38px 34px', boxShadow: '0 32px 70px rgba(0,0,0,0.8)', transform: 'rotate(-1deg)' }}>
                <div style={{ fontFamily: courierFont, fontSize: 22, color: '#B91C1C', borderBottom: '2px solid #18181B', paddingBottom: 10 }}>PRAVDA DISPATCH // 19:15 MSK</div>
                <div style={{ fontFamily: playfairFont, fontSize: 66, fontWeight: 900, lineHeight: 0.98, marginTop: 18 }}>
                  PARKED BESIDE ST. BASIL’S.
                </div>
                <div style={{ fontFamily: playfairItalic, fontSize: 38, color: '#44403C', marginTop: 18 }}>
                  Signed autographs before the KGB arrived.
                </div>
              </div>
            </div>
          );
        })()}
      </Sequence>

      {/* BEAT 5: Split Newspaper Purge + Cold Loop Bridge */}
      <Sequence from={b4} durationInFrames={Math.max(45, endF - b4)}>
        {(() => {
          const f = frame - b4;
          if (f >= 75) {
            return (
              <WhipPanRig direction="up" enterFrames={6}>
                <div style={{ position: 'absolute', inset: 0, backgroundColor: '#12100E', padding: '320px 185px 460px 72px' }}>
                  <div style={{ display: 'inline-block', backgroundColor: '#B91C1C', color: '#FFFFFF', fontFamily: courierFont, fontSize: 24, padding: '8px 16px' }}>
                    HISTORICAL VERDICT // 300+ PURGED
                  </div>
                  <div style={{ fontFamily: playfairFont, fontSize: 78, fontWeight: 900, color: '#EFE6D5', lineHeight: 0.98, marginTop: 18 }}>
                    ONE KID PROVED EXACTLY WHY
                  </div>
                </div>
              </WhipPanRig>
            );
          }
          const hl = interpolate(f, [20, 62], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const panY = interpolate(f, [0, 75], [20, -25]);
          return (
            <div style={{ position: 'absolute', inset: 0, backgroundColor: '#EDE4D3', padding: '295px 185px 420px 68px', transform: `scale(1.04) translateY(${panY}px)` }}>
              <div style={{ borderTop: '8px solid #18181B', borderBottom: '4px solid #18181B', padding: '12px 0', display: 'flex', justifyContent: 'space-between', fontFamily: courierFont, fontSize: 22, color: '#18181B' }}>
                <span>THE MOSCOW CHRONICLE</span>
                <span>1987</span>
              </div>
              <div style={{ fontFamily: playfairFont, fontSize: 72, fontWeight: 900, color: '#18181B', lineHeight: 0.96, marginTop: 26 }}>
                TEEN HUMILIATES SUPERPOWER
              </div>
              <div style={{ fontFamily: playfairFont, fontSize: 38, color: '#292524', lineHeight: 1.32, marginTop: 26 }}>
                Kremlin leadership purged top defense chiefs and{' '}
                <span style={{ position: 'relative', display: 'inline-block', padding: '2px 8px' }}>
                  <span style={{ position: 'absolute', left: 0, top: 4, bottom: 4, width: `${hl}%`, backgroundColor: '#FACC15', zIndex: 0 }} />
                  <span style={{ position: 'relative', zIndex: 1, fontWeight: 900 }}>300+ Soviet generals</span>
                </span>
                {' '}after one Cessna slipped through.
              </div>
            </div>
          );
        })()}
      </Sequence>

      <NoirNewsCaptions cues={timings.pills} />
      <FilmGrainAndVignette intensity={0.14} />
    </div>
  );
};
