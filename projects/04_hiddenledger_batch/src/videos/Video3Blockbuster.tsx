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

  return (
    <div style={{ position: 'relative', width: 1080, height: 1920, backgroundColor: '#FAF8F5', overflow: 'hidden' }}>
      {/* BEAT 1 (0..181): Sunlit 1999 Blockbuster Aisle Dolly Push -> Laughed Out Deal Rip */}
      <Sequence from={0} durationInFrames={181}>
        {(() => {
          const f = frame;
          if (f < 101) {
            const dolly = interpolate(f, [0, 101], [1.0, 1.24]);
            const ticketPop = spring({ frame: Math.max(0, f - 14), fps, config: { damping: 14, stiffness: 220 } });
            return (
              <div style={{ position: 'absolute', inset: 0 }}>
                <Img
                  src={staticFile('assets/v3_blockbuster_shelf.jpg')}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${dolly})` }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(30,58,138,0.65) 0%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.6) 100%)' }} />
                {/* Classic Blue & Yellow Blockbuster Membership / Price Tag Ticket */}
                <div
                  style={{
                    position: 'absolute',
                    top: 190,
                    left: 84,
                    right: 84,
                    backgroundColor: '#1E3A8A',
                    border: '8px solid #FACC15',
                    padding: '32px 36px',
                    boxShadow: '14px 14px 0px #0F172A',
                    transform: `scale(${interpolate(ticketPop, [0, 1], [0.7, 1])}) rotate(-1.5deg)`,
                    textAlign: 'center',
                  }}
                >
                  <div style={{ fontFamily: montserratFont, fontWeight: 900, fontSize: 28, color: '#FACC15', letterSpacing: '0.14em' }}>YEAR 2000 • DALLAS</div>
                  <div style={{ fontFamily: oswaldFont, fontSize: 102, color: '#FFFFFF', lineHeight: 0.94, marginTop: 8 }}>
                    BUY NETFLIX FOR $50M?
                  </div>
                </div>
              </div>
            );
          }
          // Shot 1B (101..181): Bright Daylight Ivory Desk with Torn Check Plate
          return (
            <WhipPanRig direction="down" enterFrames={7}>
              <div style={{ position: 'absolute', inset: 0, backgroundColor: '#FAF8F5' }}>
                <Img src={staticFile('assets/v3_netflix_mailer.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${interpolate(f - 101, [0, 80], [1.14, 1.02])})` }} />
                <div style={{ position: 'absolute', top: 180, left: 72, right: 72, textAlign: 'center' }}>
                  <div style={{ fontFamily: oswaldFont, fontSize: 118, color: '#E11D48', lineHeight: 0.9, textShadow: '6px 6px 0px #FFFFFF' }}>
                    “LAUGHED OUT”
                  </div>
                  <div style={{ fontFamily: montserratFont, fontWeight: 900, fontSize: 34, color: '#0F172A', backgroundColor: '#FACC15', display: 'inline-block', padding: '10px 26px', marginTop: 22, boxShadow: '6px 6px 0px #0F172A' }}>
                    $50M CHECK REFUSED
                  </div>
                </div>
              </div>
            </WhipPanRig>
          );
        })()}
      </Sequence>

      {/* BEAT 2 (181..445): Bright Editorial Collage — Bleeding Cash vs 9,000 Stores & $800M Late Fees */}
      <Sequence from={181} durationInFrames={264}>
        {(() => {
          const f = frame - 181;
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
                  padding: '170px 68px 260px',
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

      {/* BEAT 3 (445..557): Red Mailer Pivot & Streaming Match-Cut */}
      <Sequence from={445} durationInFrames={112}>
        {(() => {
          const f = frame - 445;
          const isStream = f >= 58;
          return (
            <div style={{ position: 'absolute', inset: 0, backgroundColor: isStream ? '#111827' : '#FAF8F5' }}>
              {!isStream ? (
                <div style={{ position: 'absolute', inset: 0 }}>
                  <Img src={staticFile('assets/v3_netflix_mailer.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${interpolate(f, [0, 58], [1.0, 1.18])})` }} />
                  <div style={{ position: 'absolute', bottom: 260, left: 68, right: 68, textAlign: 'center', fontFamily: oswaldFont, fontSize: 98, color: '#E11D48', textShadow: '4px 4px 0px #FFFFFF' }}>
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

      {/* BEAT 4 (557..766): Melancholic Shuttered Storefront (2010 Bankruptcy) -> $300B Pivot */}
      <Sequence from={557} durationInFrames={209}>
        {(() => {
          const f = frame - 557;
          const isToday = f >= 110;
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

      {/* BEAT 5 (766..891): Bright Ivory Moral Contrast Finale */}
      <Sequence from={766} durationInFrames={125}>
        <div style={{ position: 'absolute', inset: 0, backgroundColor: '#FAF8F5', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 72, textAlign: 'center' }}>
          <div style={{ fontFamily: oswaldFont, fontSize: 98, color: '#0F172A', lineHeight: 0.96 }}>
            DON’T PROTECT <span style={{ color: '#1E3A8A' }}>LATE FEES</span>
          </div>
          <div style={{ fontFamily: oswaldFont, fontSize: 98, color: '#E11D48', lineHeight: 0.96, marginTop: 18 }}>
            WHEN THE FUTURE KNOCKS.
          </div>
        </div>
      </Sequence>

      <DaylightCleanCaptions cues={timings.pills} invertDarkBg={frame >= 445 && frame < 766} />
      <FilmGrainAndVignette intensity={0.08} />
    </div>
  );
};
