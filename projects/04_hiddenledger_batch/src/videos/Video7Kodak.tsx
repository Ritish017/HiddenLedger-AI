import React from 'react';
import { Img, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { loadFont as loadCourier } from '@remotion/google-fonts/CourierPrime';
import { loadFont as loadPlayfair } from '@remotion/google-fonts/PlayfairDisplay';
import timings from '../data/v7_kodak_timings.json';
import { FilmGrainAndVignette } from '../components/Overlays';
import { SlideMountCaptions } from '../components/WorldCaptions';
import { WHIP_EASE, WhipPanRig } from '../components/CameraRig';

const { fontFamily: courierFont } = loadCourier('normal', { weights: ['700'], subsets: ['latin'] });
const { fontFamily: playfairBold } = loadPlayfair('normal', { weights: ['700', '900'], subsets: ['latin'] });
const { fontFamily: playfairItalic } = loadPlayfair('italic', { weights: ['700'], subsets: ['latin'] });

// WORLD 10: 1975 Crimson Safelight Darkroom & Bright Photographer Slide Lightbox
// Palette: Safelight Crimson (#2B0909), Bright Lightbox White (#FFFBEB), Kodak Yellow (#EAB308), Lab Charcoal (#18181B)
export const Video7Kodak: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div style={{ position: 'relative', width: 1080, height: 1920, backgroundColor: '#1E0808', overflow: 'hidden' }}>
      {/* BEAT 1 (0..212): Dripping Darkroom Safelight -> Shutter Flash -> Bright Lightbox Prototype */}
      <Sequence from={0} durationInFrames={212}>
        {(() => {
          const f = frame;
          if (f < 88) {
            return (
              <div style={{ position: 'absolute', inset: 0 }}>
                <Img
                  src={staticFile('assets/v7_film_darkroom.jpg')}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${interpolate(f, [0, 88], [1.0, 1.18])})` }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(35,8,8,0.75) 0%, rgba(0,0,0,0.12) 48%, rgba(25,5,5,0.85) 100%)' }} />
                <div style={{ position: 'absolute', top: 185, left: 72, right: 72 }}>
                  <div style={{ fontFamily: courierFont, fontSize: 26, color: '#FACC15', letterSpacing: '0.16em' }}>ROCHESTER LAB // DEC 1975</div>
                  <div style={{ fontFamily: playfairBold, fontSize: 96, color: '#FFFBEB', lineHeight: 0.94, marginTop: 12 }}>
                    THE SECRET CAMERA.
                  </div>
                </div>
              </div>
            );
          }
          // Bright Lightbox Prototype Slam
          const f2 = f - 88;
          const flashOpacity = f2 < 5 ? interpolate(f2, [0, 5], [0.95, 0]) : 0;
          return (
            <div style={{ position: 'absolute', inset: 0, backgroundColor: '#F4F4F5' }}>
              <Img
                src={staticFile('assets/v7_1975_prototype_camera.jpg')}
                style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${interpolate(f2, [0, 124], [1.14, 1.0])})` }}
              />
              <div style={{ position: 'absolute', top: 140, left: 68, right: 68, textAlign: 'center' }}>
                <div style={{ fontFamily: playfairBold, fontSize: 78, color: '#18181B', lineHeight: 0.96 }}>
                  STEVEN SASSON’S PROTOTYPE
                </div>
              </div>
              {flashOpacity > 0 && <div style={{ position: 'absolute', inset: 0, backgroundColor: '#FFFFFF', opacity: flashOpacity }} />}
            </div>
          );
        })()}
      </Sequence>

      {/* BEAT 2 (212..448): Illuminated Prototype Specs Over Bright Lightbox */}
      <Sequence from={212} durationInFrames={236}>
        {(() => {
          const f = frame - 212;
          const sec = Math.min(23, Math.round(interpolate(f, [95, 165], [0, 23], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })));
          return (
            <div style={{ position: 'absolute', inset: 0, backgroundColor: '#FAFAFA' }}>
              <Img
                src={staticFile('assets/v7_1975_prototype_camera.jpg')}
                style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${interpolate(f, [0, 236], [1.0, 1.16])})` }}
              />
              {/* Clean Spec Tags pinned outside hardware silhouette (top & upper sides) */}
              <div style={{ position: 'absolute', top: 145, left: 68, right: 68, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ backgroundColor: '#18181B', color: '#FACC15', fontFamily: courierFont, fontSize: 34, padding: '10px 22px' }}>
                  8 LBS TOASTER SIZE
                </div>
                <div style={{ backgroundColor: '#DC2626', color: '#FFFFFF', fontFamily: courierFont, fontSize: 34, padding: '10px 22px' }}>
                  0.01 MP
                </div>
              </div>
              <div style={{ position: 'absolute', bottom: 265, left: 68, right: 68, textAlign: 'center' }}>
                <div style={{ display: 'inline-block', backgroundColor: '#18181B', color: '#FFFBEB', fontFamily: courierFont, fontSize: 36, padding: '12px 28px' }}>
                  CASSETTE WRITE TIME: {sec} SEC
                </div>
              </div>
            </div>
          );
        })()}
      </Sequence>

      {/* BEAT 3 (448..630): Wooden Editing Desk & Highlighted Secret Memo (v7_slide_contact_sheet.jpg) */}
      <Sequence from={448} durationInFrames={182}>
        {(() => {
          const f = frame - 448;
          const hl = interpolate(f, [72, 130], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return (
            <WhipPanRig direction="left" enterFrames={7}>
              <div style={{ position: 'absolute', inset: 0 }}>
                <Img
                  src={staticFile('assets/v7_slide_contact_sheet.jpg')}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${interpolate(f, [0, 182], [1.06, 1.18])})` }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'rgba(24,20,16,0.52)' }} />
                {/* Executive Verdict Card */}
                <div style={{ position: 'absolute', top: 320, left: 72, right: 72, backgroundColor: '#FFFBEB', color: '#18181B', padding: '44px 40px', boxShadow: '0 30px 70px rgba(0,0,0,0.65)', transform: 'rotate(-1deg)' }}>
                  <div style={{ fontFamily: courierFont, fontSize: 22, color: '#B45309' }}>KODAK EXECUTIVE RESPONSE // 1975</div>
                  <div style={{ fontFamily: playfairItalic, fontSize: 58, lineHeight: 1.15, marginTop: 18 }}>
                    “That’s cute —{' '}
                    <span style={{ position: 'relative', display: 'inline-block', padding: '2px 8px' }}>
                      <span style={{ position: 'absolute', inset: 0, width: `${hl}%`, backgroundColor: '#FDE047', zIndex: 0 }} />
                      <span style={{ position: 'relative', zIndex: 1, fontWeight: 900 }}>but don’t tell anyone.”</span>
                    </span>
                  </div>
                </div>
              </div>
            </WhipPanRig>
          );
        })()}
      </Sequence>

      {/* BEAT 4 (630..816): 2012 Bankruptcy vs Instagram $1B Contrast inside Film Frame */}
      <Sequence from={630} durationInFrames={186}>
        {(() => {
          const f = frame - 630;
          const isInsta = f >= 102;
          return (
            <WhipPanRig direction="right" enterFrames={7}>
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundColor: isInsta ? '#111827' : '#262626',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  padding: '0 68px',
                  gap: 32,
                }}
              >
                <div style={{ fontFamily: courierFont, fontSize: 28, color: '#FACC15', textAlign: 'center', letterSpacing: '0.16em' }}>YEAR 2012 • 37 YEARS LATER</div>
                <div style={{ borderTop: '12px dashed #52525B', borderBottom: '12px dashed #52525B', padding: '58px 30px', textAlign: 'center', backgroundColor: isInsta ? '#4F46E5' : '#18181B' }}>
                  <div style={{ fontFamily: playfairBold, fontSize: 96, color: isInsta ? '#FFFFFF' : '#EF4444', lineHeight: 0.94 }}>
                    {isInsta ? 'INSTAGRAM\nSOLD: $1B' : 'KODAK FILED\nBANKRUPTCY'}
                  </div>
                </div>
              </div>
            </WhipPanRig>
          );
        })()}
      </Sequence>

      {/* BEAT 5 (816..971): Darkroom Crimson Final Irony */}
      <Sequence from={816} durationInFrames={155}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Img src={staticFile('assets/v7_film_darkroom.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.45 }} />
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(20,4,4,0.68)', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 72, textAlign: 'center' }}>
            <div style={{ fontFamily: playfairItalic, fontSize: 52, color: '#FDE047' }}>They didn’t miss the future.</div>
            <div style={{ fontFamily: playfairBold, fontSize: 92, color: '#FFFBEB', lineHeight: 0.96, marginTop: 18 }}>
              THEY LOCKED IT IN A SAFE.
            </div>
          </div>
        </div>
      </Sequence>

      <SlideMountCaptions cues={timings.pills} />
      <FilmGrainAndVignette intensity={0.12} />
    </div>
  );
};
