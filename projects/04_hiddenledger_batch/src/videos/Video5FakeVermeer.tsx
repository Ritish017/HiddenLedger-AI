import React from 'react';
import { Img, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { loadFont as loadCormorant } from '@remotion/google-fonts/CormorantGaramond';
import { loadFont as loadCourier } from '@remotion/google-fonts/CourierPrime';
import timings from '../data/v5_vermeer_timings.json';
import { FilmGrainAndVignette } from '../components/Overlays';
import { MuseumPlacardCaptions } from '../components/WorldCaptions';
import { WHIP_EASE } from '../components/CameraRig';

const { fontFamily: cormorantBold } = loadCormorant('normal', { weights: ['700'], subsets: ['latin'] });
const { fontFamily: cormorantItalic } = loadCormorant('italic', { weights: ['700'], subsets: ['latin'] });
const { fontFamily: courierFont } = loadCourier('normal', { weights: ['700'], subsets: ['latin'] });

// WORLD: Baroque Caravaggio Chiaroscuro Museum Atelier
// Palette: Oil Umber (#16100B), Gilt Brass (#D4AF37), Linen Parchment (#EFE6D5), Wax Crimson (#991B1B)
// Fonts: Cormorant Garamond + Courier Prime (Museum Gilt-Placard Captions)
export const Video5FakeVermeer: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div style={{ position: 'relative', width: 1080, height: 1920, backgroundColor: '#120D09', overflow: 'hidden' }}>
      {/* BEAT 1 (0..191): Candlelight Macro on Vermeer Painting Pull-Out -> Goring Confession */}
      <Sequence from={0} durationInFrames={191}>
        {(() => {
          const f = frame;
          const pullScale = interpolate(f, [0, 82], [2.1, 1.0], { easing: WHIP_EASE, extrapolateRight: 'clamp' });
          const lightSweepX = interpolate(f, [0, 120], [32, 66]);
          const isQuote = f >= 106;
          return (
            <div style={{ position: 'absolute', inset: 0, backgroundColor: '#120D09' }}>
              <Img
                src={staticFile('assets/vermeer_fake.jpg')}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transform: `scale(${pullScale})`,
                  filter: isQuote ? 'brightness(0.32) sepia(0.35)' : 'brightness(0.88)',
                }}
              />
              {/* Warm moving candlelight chiaroscuro radial mask */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: `radial-gradient(circle at ${lightSweepX}% 42%, rgba(251,191,36,0.16) 0%, rgba(18,13,9,0.72) 55%, rgba(10,7,5,0.95) 100%)`,
                }}
              />
              {!isQuote ? (
                <div style={{ position: 'absolute', top: 170, left: 72, right: 72, textAlign: 'center' }}>
                  <div style={{ fontFamily: courierFont, fontSize: 24, color: '#D4AF37', letterSpacing: '0.2em' }}>AMSTERDAM // MAY 1945</div>
                  <div style={{ fontFamily: cormorantBold, fontSize: 88, color: '#EFE6D5', lineHeight: 0.94, marginTop: 14, textShadow: '0 8px 30px rgba(0,0,0,0.95)' }}>
                    SENTENCED TO HANG
                  </div>
                </div>
              ) : (
                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 76px', textAlign: 'center' }}>
                  <div style={{ fontFamily: cormorantItalic, fontSize: 52, color: '#D4AF37' }}>His only defense:</div>
                  <div style={{ fontFamily: cormorantBold, fontSize: 94, color: '#EFE6D5', lineHeight: 0.96, marginTop: 14 }}>
                    “I sold Göring a fake.”
                  </div>
                </div>
              )}
            </div>
          );
        })()}
      </Sequence>

      {/* BEAT 2 (191..386): Overhead Candlelit Oak Forger Workbench Pan (v5_forger_bench.jpg) */}
      <Sequence from={191} durationInFrames={195}>
        {(() => {
          const f = frame - 191;
          const panX = interpolate(f, [0, 195], [-25, 25]);
          const zoom = interpolate(f, [0, 195], [1.06, 1.2]);
          const stepIdx = f < 70 ? 0 : f < 130 ? 1 : 2;
          const labels = [
            { tag: 'STEP I', title: '1600s Canvases', note: 'Scraped off minor old paintings' },
            { tag: 'STEP II', title: 'Bakelite Resin', note: 'Synthetic plastic mixed into paint' },
            { tag: 'STEP III', title: '2-Hour Kiln Bake', note: 'Fake 300-year age cracks' },
          ];
          const cur = labels[stepIdx];
          return (
            <div style={{ position: 'absolute', inset: 0 }}>
              <Img
                src={staticFile('assets/v5_forger_bench.jpg')}
                style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom}) translateX(${panX}px)` }}
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(18,13,9,0.82) 0%, rgba(18,13,9,0.18) 45%, rgba(18,13,9,0.88) 100%)' }} />
              {/* Museum Brass Plaque Top */}
              <div style={{ position: 'absolute', top: 170, left: 76, right: 76, borderBottom: '2px solid rgba(212,175,55,0.65)', paddingBottom: 24 }}>
                <div style={{ fontFamily: courierFont, fontSize: 24, color: '#D4AF37', letterSpacing: '0.16em' }}>{cur.tag} // ALCHEMY OF FORGERY</div>
                <div style={{ fontFamily: cormorantBold, fontSize: 88, color: '#EFE6D5', lineHeight: 0.95, marginTop: 8 }}>{cur.title}</div>
                <div style={{ fontFamily: cormorantItalic, fontSize: 42, color: '#FDE68A', marginTop: 10 }}>{cur.note}</div>
              </div>
            </div>
          );
        })()}
      </Sequence>

      {/* BEAT 3 (386..551): Austrian Salt Mine Flashlight Discovery (v5_nazi_vault.jpg) */}
      <Sequence from={386} durationInFrames={165}>
        {(() => {
          const f = frame - 386;
          const push = interpolate(f, [0, 165], [1.0, 1.18]);
          return (
            <div style={{ position: 'absolute', inset: 0 }}>
              <Img src={staticFile('assets/v5_nazi_vault.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${push})` }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(12,9,6,0.72) 0%, rgba(12,9,6,0.12) 48%, rgba(12,9,6,0.92) 100%)' }} />
              <div style={{ position: 'absolute', top: 185, left: 72, right: 72, textAlign: 'center' }}>
                <div style={{ fontFamily: courierFont, fontSize: 24, color: '#D4AF37', letterSpacing: '0.18em' }}>ALTAUSSEE SALT MINE</div>
                <div style={{ fontFamily: cormorantBold, fontSize: 96, color: '#FACC15', lineHeight: 0.94, marginTop: 12, textShadow: '0 8px 30px #000' }}>
                  1.65 MILLION GUILDERS
                </div>
              </div>
            </div>
          );
        })()}
      </Sequence>

      {/* BEAT 4 (551..726): Sunbeams in 1945 Courtroom + Live Forgery Easel Proof (v5_courtroom_easel.jpg) */}
      <Sequence from={551} durationInFrames={175}>
        {(() => {
          const f = frame - 551;
          const paintFade = interpolate(f, [60, 128], [0, 0.88], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const courtScale = interpolate(f, [0, 175], [1.02, 1.15]);
          return (
            <div style={{ position: 'absolute', inset: 0 }}>
              <div style={{ position: 'absolute', inset: 0, transform: `scale(${courtScale})` }}>
                <Img src={staticFile('assets/v5_courtroom_easel.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                {/* Overlay miniature painting locked in same camera space over the easel canvas */}
                <div
                  style={{
                    position: 'absolute',
                    top: 896,
                    left: 452,
                    width: 198,
                    height: 260,
                    overflow: 'hidden',
                    opacity: paintFade,
                    transform: 'perspective(600px) rotateY(-6deg)',
                    boxShadow: 'inset 0 0 18px rgba(0,0,0,0.45)',
                  }}
                >
                  <Img src={staticFile('assets/vermeer_fake.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              </div>
              <div style={{ position: 'absolute', top: 170, left: 72, right: 72, textAlign: 'center' }}>
                <div style={{ fontFamily: cormorantBold, fontSize: 82, color: '#EFE6D5', textShadow: '0 8px 28px rgba(0,0,0,0.95)', lineHeight: 0.96 }}>
                  PAINTED A “VERMEER” UNDER GUARD
                </div>
              </div>
            </div>
          );
        })()}
      </Sequence>

      {/* BEAT 5 (726..902): Treason Dropped -> 1 Year Sentence Punchline */}
      <Sequence from={726} durationInFrames={176}>
        <div style={{ position: 'absolute', inset: 0, backgroundColor: '#120D09' }}>
          <Img src={staticFile('assets/vermeer_fake.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.22 }} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 76, textAlign: 'center' }}>
            <div style={{ fontFamily: courierFont, fontSize: 28, color: '#EF4444', letterSpacing: '0.18em', textDecoration: 'line-through' }}>EXECUTION FOR TREASON</div>
            <div style={{ fontFamily: cormorantBold, fontSize: 108, color: '#D4AF37', lineHeight: 0.94, marginTop: 22 }}>
              1 YEAR IN PRISON
            </div>
            <div style={{ fontFamily: cormorantItalic, fontSize: 48, color: '#EFE6D5', marginTop: 22 }}>
              The con man who outsmarted the Reich.
            </div>
          </div>
        </div>
      </Sequence>

      <MuseumPlacardCaptions cues={timings.pills} />
      <FilmGrainAndVignette intensity={0.14} />
    </div>
  );
};
