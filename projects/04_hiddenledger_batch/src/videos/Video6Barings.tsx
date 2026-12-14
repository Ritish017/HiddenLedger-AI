import React from 'react';
import { Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { loadFont as loadOswald } from '@remotion/google-fonts/Oswald';
import { loadFont as loadCourier } from '@remotion/google-fonts/CourierPrime';
import timings from '../data/v6_barings_timings.json';
import { FilmGrainAndVignette } from '../components/Overlays';
import { ChalkTicketCaptions } from '../components/WorldCaptions';
import { WHIP_EASE, WhipPanRig } from '../components/CameraRig';

const { fontFamily: oswaldFont } = loadOswald('normal', { weights: ['700'], subsets: ['latin'] });
const { fontFamily: courierFont } = loadCourier('normal', { weights: ['700'], subsets: ['latin'] });

// WORLD 9: 1995 SIMEX Trading Pit Chalkboard & Pink Order Tickets
// Palette: Slate Chalkboard (#14221B), Trader Jacket Gold (#FACC15), Pink Order Ticket (#FCE7F3), Crimson Chalk (#EF4444)
export const Video6Barings: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div style={{ position: 'relative', width: 1080, height: 1920, backgroundColor: '#121E18', overflow: 'hidden' }}>
      {/* BEAT 1 (0..236): Shouting Open-Outcry Pit Pan -> Secret Account 88888 Chalk Ledger */}
      <Sequence from={0} durationInFrames={236}>
        {(() => {
          const f = frame;
          if (f < 146) {
            const panX = interpolate(f, [0, 146], [-22, 22]);
            const push = interpolate(f, [0, 146], [1.06, 1.18]);
            return (
              <div style={{ position: 'absolute', inset: 0 }}>
                <Img
                  src={staticFile('assets/v6_trading_pit.jpg')}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${push}) translateX(${panX}px)` }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(16,28,22,0.82) 0%, rgba(0,0,0,0.08) 46%, rgba(16,28,22,0.85) 100%)' }} />
                <div style={{ position: 'absolute', top: 155, left: 68, right: 68 }}>
                  <div style={{ fontFamily: courierFont, fontSize: 26, color: '#FACC15', letterSpacing: '0.16em' }}>SINGAPORE // FEBRUARY 1995</div>
                  <div style={{ fontFamily: oswaldFont, fontSize: 102, color: '#FFFFFF', lineHeight: 0.92, marginTop: 10, textShadow: '0 8px 28px rgba(0,0,0,0.9)' }}>
                    28 Y/O TRADER<br />CRASHED A BANK
                  </div>
                </div>
              </div>
            );
          }
          // Shot 1B: Account 88888 Chalkboard Slam
          const pop = spring({ frame: Math.max(0, f - 148), fps, config: { damping: 14, stiffness: 220 } });
          return (
            <WhipPanRig direction="down" enterFrames={6}>
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundColor: '#14241C',
                  backgroundImage: 'radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 64,
                }}
              >
                <div style={{ fontFamily: courierFont, fontSize: 28, color: '#F472B6', letterSpacing: '0.16em' }}>SECRET ERROR ACCOUNT</div>
                <div
                  style={{
                    fontFamily: oswaldFont,
                    fontSize: 204,
                    color: '#FACC15',
                    lineHeight: 0.9,
                    marginTop: 14,
                    transform: `scale(${interpolate(pop, [0, 1], [1.45, 1])})`,
                    textShadow: '0 10px 30px rgba(0,0,0,0.6)',
                  }}
                >
                  88888
                </div>
                <div style={{ fontFamily: courierFont, fontSize: 30, color: '#E2E8F0', marginTop: 16 }}>OFF THE LONDON BOOKS</div>
              </div>
            </WhipPanRig>
          );
        })()}
      </Sequence>

      {/* BEAT 2 (236..444): Neoclassical London Bank Vault Columns + Zero-Oversight Split */}
      <Sequence from={236} durationInFrames={208}>
        {(() => {
          const f = frame - 236;
          return (
            <div style={{ position: 'absolute', inset: 0 }}>
              <Img
                src={staticFile('assets/v6_london_bank_vault.jpg')}
                style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${interpolate(f, [0, 208], [1.0, 1.15])})` }}
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(15,23,42,0.78) 0%, rgba(15,23,42,0.18) 48%, rgba(15,23,42,0.88) 100%)' }} />
              <div style={{ position: 'absolute', top: 185, left: 68, right: 68 }}>
                <div style={{ fontFamily: courierFont, fontSize: 24, color: '#FACC15' }}>NICK LEESON • BARINGS FUTURES</div>
                <div style={{ fontFamily: oswaldFont, fontSize: 82, color: '#FFFFFF', lineHeight: 0.94, marginTop: 12 }}>
                  CONTROLLED BOTH:<br />
                  <span style={{ color: '#4ADE80' }}>TRADING FLOOR</span> +{' '}
                  <span style={{ color: '#F472B6' }}>BACK OFFICE</span>
                </div>
              </div>
            </div>
          );
        })()}
      </Sequence>

      {/* BEAT 3 (444..667): Kobe Quake Nikkei Crash Plotted Over Pink SIMEX Paper */}
      <Sequence from={444} durationInFrames={223}>
        {(() => {
          const f = frame - 444;
          const dropProg = interpolate(f, [18, 128], [0, 1], { easing: WHIP_EASE, extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const lossB = (1.3 * dropProg).toFixed(1);
          return (
            <WhipPanRig direction="left" enterFrames={7}>
              <div style={{ position: 'absolute', inset: 0, backgroundColor: '#16251E', padding: '165px 68px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 28 }}>
                <div style={{ fontFamily: courierFont, fontSize: 26, color: '#FCA5A5', letterSpacing: '0.12em' }}>JAN 17, 1995 // KOBE EARTHQUAKE</div>
                {/* Animated Chalk Nikkei Crash Chart */}
                <div style={{ backgroundColor: '#0E1914', border: '3px solid rgba(255,255,255,0.22)', padding: '32px 24px' }}>
                  <svg width="880" height="420" viewBox="0 0 880 420">
                    <line x1="0" y1="210" x2="880" y2="210" stroke="rgba(255,255,255,0.12)" strokeDasharray="10 10" />
                    <path
                      d="M 30 70 L 210 95 L 360 155 L 540 280 L 710 350 L 850 385"
                      fill="none"
                      stroke="#EF4444"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray="980"
                      strokeDashoffset={980 * (1 - dropProg)}
                    />
                  </svg>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 12 }}>
                    <span style={{ fontFamily: courierFont, fontSize: 24, color: '#CBD5E1' }}>ACCOUNT 88888 DEFICIT:</span>
                    <span style={{ fontFamily: oswaldFont, fontSize: 96, color: '#EF4444' }}>-${lossB} BILLION</span>
                  </div>
                </div>
              </div>
            </WhipPanRig>
          );
        })()}
      </Sequence>

      {/* BEAT 4 (667..886): Macro One-Pound Coin Plate Over Torn Ledger Sheet */}
      <Sequence from={667} durationInFrames={219}>
        {(() => {
          const f = frame - 667;
          const zoom = interpolate(f, [0, 219], [1.0, 1.2]);
          const isPound = f >= 122;
          return (
            <div style={{ position: 'absolute', inset: 0 }}>
              <Img src={staticFile('assets/v6_one_pound_coin.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})` }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(12,10,8,0.82) 0%, rgba(0,0,0,0.12) 48%, rgba(12,10,8,0.86) 100%)' }} />
              <div style={{ position: 'absolute', top: 170, left: 68, right: 68, textAlign: 'center' }}>
                <div style={{ fontFamily: courierFont, fontSize: 24, color: '#FDE047' }}>233 YEARS OF ROYAL HERITAGE</div>
                <div style={{ fontFamily: oswaldFont, fontSize: 108, color: isPound ? '#FACC15' : '#FFFFFF', lineHeight: 0.92, marginTop: 12 }}>
                  {isPound ? 'SOLD TO ING FOR £1' : 'BANKRUPT OVERNIGHT'}
                </div>
              </div>
            </div>
          );
        })()}
      </Sequence>

      {/* BEAT 5 (886..1017): Closing Pit Freeze */}
      <Sequence from={886} durationInFrames={131}>
        <div style={{ position: 'absolute', inset: 0, backgroundColor: '#121E18' }}>
          <Img src={staticFile('assets/v6_trading_pit.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.28 }} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 72, textAlign: 'center' }}>
            <div style={{ fontFamily: courierFont, fontSize: 26, color: '#F472B6', letterSpacing: '0.16em' }}>ACCOUNT #88888</div>
            <div style={{ fontFamily: oswaldFont, fontSize: 96, color: '#FFFFFF', lineHeight: 0.96, marginTop: 16 }}>
              A ROYAL FORTUNE ERASED BY ONE CHECKLESS DESK.
            </div>
          </div>
        </div>
      </Sequence>

      <ChalkTicketCaptions cues={timings.pills} />
      <FilmGrainAndVignette intensity={0.12} />
    </div>
  );
};
