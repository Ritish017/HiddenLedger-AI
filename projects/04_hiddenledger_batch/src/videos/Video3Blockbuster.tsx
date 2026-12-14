import React from 'react';
import { Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { loadFont as loadOswald } from '@remotion/google-fonts/Oswald';
import { loadFont as loadMontserrat } from '@remotion/google-fonts/Montserrat';
import timings from '../data/v3_blockbuster_timings.json';
import { FilmGrainAndVignette } from '../components/Overlays';
import { DaylightCleanCaptions } from '../components/WorldCaptions';
import { WHIP_EASE, WhipPanRig } from '../components/CameraRig';

const { fontFamily: oswaldFont } = loadOswald('normal', { weights: ['700'], subsets: ['latin'] });
const { fontFamily: montserratFont } = loadMontserrat('normal', { weights: ['700', '900'], subsets: ['latin'] });

// WORLD: Bright Daylight Retail Nostalgia & Torn Paper Pop Collage
// Palette: Bright Ivory (#FAF8F5), Blockbuster Royal Blue (#1E3A8A), Ticket Gold (#FACC15), Netflix Scarlet (#E11D48)
// Fonts: Oswald Heavy Condensed + Montserrat Black (Bright daylight captions over gold ribbon)
export const Video3Blockbuster: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const b1 = Math.round(timings.beats[1].start * fps);
  const b2 = Math.round(timings.beats[2].start * fps);
  const b3 = Math.round(timings.beats[3].start * fps);
  const b4 = Math.round(timings.beats[4].start * fps);
  const endF = Math.round(timings.totalDurationSec * fps);

  return (
    <div style={{ position: 'relative', width: 1080, height: 1920, backgroundColor: '#FAF8F5', overflow: 'hidden' }}>
      {/* BEAT 1 */}
      <Sequence from={0} durationInFrames={b1}>
        {(() => {
          const f = frame;
          if (f < 33) {
            const ticketPop = spring({ frame: f, fps, config: { damping: 14, stiffness: 260 } });
            return (
              <div style={{ position: 'absolute', inset: 0 }}>
                <Img
                  src={staticFile('assets/v3_blockbuster_shelf.jpg')}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${interpolate(f, [0, 33], [1.04, 1.18])})` }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(30,58,138,0.72) 0%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.68) 100%)' }} />
                <div
                  style={{
                    position: 'absolute',
                    top: 295,
                    left: 72,
                    right: 185,
                    backgroundColor: '#1E3A8A',
                    border: '8px solid #FACC15',
                    padding: '28px 30px',
                    boxShadow: '12px 12px 0px #0F172A',
                    transform: `scale(${interpolate(ticketPop, [0, 1], [0.8, 1])}) rotate(-1.5deg)`,
                    textAlign: 'center',
                  }}
                >
                  <div style={{ fontFamily: montserratFont, fontWeight: 900, fontSize: 26, color: '#FACC15', letterSpacing: '0.14em' }}>DALLAS BOARDROOM // $50M DEAL</div>
                  <div style={{ fontFamily: oswaldFont, fontSize: 88, color: '#FFFFFF', lineHeight: 0.94, marginTop: 8 }}>
                    $50,000,000 OFFER
                  </div>
                </div>
              </div>
            );
          }
          if (f < 101) {
            const sf = f - 33;
            return (
              <WhipPanRig direction="left" enterFrames={6}>
                <Img
                  src={staticFile('assets/v3_blockbuster_shelf.jpg')}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${interpolate(sf, [0, 68], [1.14, 1.28])})` }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'rgba(15, 23, 42, 0.56)' }} />
                <div style={{ position: 'absolute', top: 310, left: 72, right: 185, textAlign: 'center' }}>
                  <div style={{ display: 'inline-block', backgroundColor: '#FACC15', color: '#0F172A', fontFamily: montserratFont, fontWeight: 900, fontSize: 28, padding: '8px 20px', boxShadow: '6px 6px 0px #0F172A' }}>
                    9,000 STORES VS. ZERO DEBT
                  </div>
                  <div style={{ fontFamily: oswaldFont, fontSize: 94, color: '#FFFFFF', lineHeight: 0.94, marginTop: 18, textShadow: '6px 6px 0px #0F172A' }}>
                    THEY LAUGHED HIM OUT.
                  </div>
                </div>
              </WhipPanRig>
            );
          }
          // Shot 1C (101..181): Bright Daylight Ivory Desk with Torn Check Plate
          return (
            <WhipPanRig direction="down" enterFrames={7}>
              <div style={{ position: 'absolute', inset: 0, backgroundColor: '#FAF8F5' }}>
                <Img src={staticFile('assets/v3_netflix_mailer.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${interpolate(f - 101, [0, 80], [1.14, 1.02])})` }} />
                <div style={{ position: 'absolute', top: 295, left: 72, right: 185, textAlign: 'center' }}>
                  <div style={{ fontFamily: oswaldFont, fontSize: 108, color: '#E11D48', lineHeight: 0.9, textShadow: '6px 6px 0px #FFFFFF' }}>
                    “LAUGHED OUT”
                  </div>
                  <div style={{ fontFamily: montserratFont, fontWeight: 900, fontSize: 32, color: '#0F172A', backgroundColor: '#FACC15', display: 'inline-block', padding: '10px 24px', marginTop: 22, boxShadow: '6px 6px 0px #0F172A' }}>
                    $50M CHECK REFUSED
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
          const storesCount = Math.round(interpolate(f, [40, 125], [100, 9000], { easing: WHIP_EASE, extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
          const feesCount = Math.round(interpolate(f, [95, 165], [50, 800], { easing: WHIP_EASE, extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
          return (
            <WhipPanRig direction="left" enterFrames={8}>
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundColor: '#FAF8F5',
                  backgroundImage: 'radial-gradient(rgba(15, 23, 42, 0.09) 1.5px, transparent 1.5px)',
                  backgroundSize: '28px 28px',
                  padding: '280px 185px 380px 68px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                {/* Top Strip: Netflix in Red Ink */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '6px solid #0F172A', paddingBottom: 26 }}>
                  <div>
                    <div style={{ fontFamily: montserratFont, fontWeight: 900, fontSize: 26, color: '#E11D48' }}>NETFLIX (2000)</div>
                    <div style={{ fontFamily: oswaldFont, fontSize: 78, color: '#0F172A', lineHeight: 0.95 }}>BLEEDING CASH</div>
                  </div>
                  <div style={{ fontFamily: oswaldFont, fontSize: 82, color: '#E11D48' }}>&lt;300K</div>
                </div>

                {/* Middle Highlight: Store Shelf VHS Photo Cutout + Scale Numbers */}
                <div style={{ display: 'flex', gap: 30, alignItems: 'center' }}>
                  <div style={{ width: 380, height: 500, overflow: 'hidden', border: '6px solid #0F172A', boxShadow: '12px 12px 0px #1E3A8A', transform: 'rotate(-2deg)' }}>
                    <Img src={staticFile('assets/vhs_tape.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: montserratFont, fontWeight: 900, fontSize: 26, color: '#1E3A8A' }}>BLOCKBUSTER</div>
                    <div style={{ fontFamily: oswaldFont, fontSize: 108, color: '#1E3A8A', lineHeight: 0.9 }}>{storesCount.toLocaleString()}</div>
                    <div style={{ fontFamily: montserratFont, fontWeight: 900, fontSize: 28, color: '#0F172A', marginBottom: 28 }}>RETAIL STORES</div>

                    <div style={{ fontFamily: oswaldFont, fontSize: 112, color: '#E11D48', lineHeight: 0.9 }}>${feesCount}M</div>
                    <div style={{ fontFamily: montserratFont, fontWeight: 900, fontSize: 26, color: '#0F172A' }}>YEARLY LATE FEES</div>
                  </div>
                </div>

                <div style={{ fontFamily: montserratFont, fontWeight: 900, fontSize: 32, color: '#1E3A8A', textAlign: 'center', letterSpacing: '0.06em' }}>
                  ADDICTED TO PHYSICAL SHELVES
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
          const isStream = f >= 58;
          return (
            <div style={{ position: 'absolute', inset: 0, backgroundColor: isStream ? '#111827' : '#FAF8F5' }}>
              {!isStream ? (
                <div style={{ position: 'absolute', inset: 0 }}>
                  <Img src={staticFile('assets/v3_netflix_mailer.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${interpolate(f, [0, 58], [1.0, 1.18])})` }} />
                  <div style={{ position: 'absolute', top: 360, left: 72, right: 185, textAlign: 'center', fontFamily: oswaldFont, fontSize: 94, color: '#E11D48', textShadow: '4px 4px 0px #FFFFFF' }}>
                    ZERO LATE FEES.
                  </div>
                </div>
              ) : (
                <div style={{ position: 'absolute', inset: 0, backgroundColor: '#0F172A', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 68 }}>
                  {/* 2007 Streaming Browser Frame */}
                  <div style={{ width: '100%', backgroundColor: '#18181B', borderRadius: 16, border: '6px solid #E11D48', padding: '56px 40px', boxShadow: '0 30px 70px rgba(225,29,72,0.35)', textAlign: 'center' }}>
                    <div style={{ width: 120, height: 120, borderRadius: '50%', backgroundColor: '#E11D48', margin: '0 auto 24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <div style={{ width: 0, height: 0, marginLeft: 10, borderTop: '28px solid transparent', borderBottom: '28px solid transparent', borderLeft: '46px solid #FFFFFF' }} />
                    </div>
                    <div style={{ fontFamily: oswaldFont, fontSize: 108, color: '#FFFFFF', lineHeight: 0.9 }}>2007 STREAMING</div>
                    <div style={{ fontFamily: montserratFont, fontWeight: 700, fontSize: 32, color: '#FACC15', marginTop: 14 }}>NO SHELVES NEEDED</div>
                  </div>
                </div>
              )}
            </div>
          );
        })()}
      </Sequence>

      {/* BEAT 4 */}
      <Sequence from={b3} durationInFrames={b4 - b3}>
        {(() => {
          const f = frame - b3;
          const isToday = f >= Math.round((b4 - b3) * 0.52);
          return (
            <div style={{ position: 'absolute', inset: 0 }}>
              {!isToday ? (
                <div style={{ position: 'absolute', inset: 0 }}>
                  <Img src={staticFile('assets/v3_empty_store_2010.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${interpolate(f, [0, 110], [1.0, 1.15])})` }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(15,23,42,0.55), rgba(15,23,42,0.85))' }} />
                  <div style={{ position: 'absolute', top: 340, left: 68, right: 68, textAlign: 'center' }}>
                    <div style={{ fontFamily: montserratFont, fontWeight: 900, fontSize: 32, color: '#FACC15', letterSpacing: '0.16em' }}>SEPTEMBER 2010</div>
                    <div style={{ fontFamily: oswaldFont, fontSize: 138, color: '#FFFFFF', lineHeight: 0.9, marginTop: 14 }}>BANKRUPT</div>
                  </div>
                </div>
              ) : (
                <WhipPanRig direction="up" enterFrames={7}>
                  <div style={{ position: 'absolute', inset: 0, backgroundColor: '#E11D48', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 68, textAlign: 'center' }}>
                    <div style={{ fontFamily: montserratFont, fontWeight: 900, fontSize: 32, color: '#FACC15', letterSpacing: '0.14em' }}>MEANWHILE, NETFLIX:</div>
                    <div style={{ fontFamily: oswaldFont, fontSize: 164, color: '#FFFFFF', lineHeight: 0.88, marginTop: 18, textShadow: '10px 10px 0px #0F172A' }}>
                      $300B+
                    </div>
                  </div>
                </WhipPanRig>
              )}
            </div>
          );
        })()}
      </Sequence>

      {/* BEAT 5: Bright Ivory Syntactic Loop Bridge */}
      <Sequence from={b4} durationInFrames={Math.max(45, endF - b4)}>
        <div style={{ position: 'absolute', inset: 0, backgroundColor: '#FAF8F5', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '290px 185px 460px 68px', textAlign: 'center' }}>
          <div style={{ fontFamily: oswaldFont, fontSize: 90, color: '#0F172A', lineHeight: 0.96 }}>
            PROTECTING <span style={{ color: '#1E3A8A' }}>LATE FEES</span>
          </div>
          <div style={{ fontFamily: oswaldFont, fontSize: 90, color: '#E11D48', lineHeight: 0.96, marginTop: 18 }}>
            IS THE EXACT REASON WHY
          </div>
        </div>
      </Sequence>

      <DaylightCleanCaptions cues={timings.pills} invertDarkBg={frame >= b2 + 58 && frame < b3 + Math.round((b4 - b3) * 0.52)} />
      <FilmGrainAndVignette intensity={0.08} />
    </div>
  );
};
