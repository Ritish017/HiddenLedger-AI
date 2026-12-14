import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { CrashZoomRig, WhipPanRig } from '../components/CameraRig';
import { HighlightPill, OdometerCounter, StampBadge, antonFont, sansFont } from '../components/EditorialType';

export const Scene5Auction: React.FC = () => {
  const frame = useCurrentFrame();

  // 3 micro-shots inside 196f (186f + 10f overlap):
  // Shot 5A (0..54): CRT Glitch Flash onto "ONLY 1,000 PIXELS LEFT"
  // Shot 5B (54..136): Dutch-Tilted 2006 eBay Auction Window ($1,000 -> $38,100)
  // Shot 5C (136..196): Crash-Zoom into "$38,100 SOLD"

  if (frame < 54) {
    const glitchShift = frame < 10 ? ((frame % 2 === 0 ? 1 : -1) * 18) : 0;
    return (
      <div style={{ position: 'absolute', inset: 0, backgroundColor: '#050507', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22 }}>
        <div
          style={{
            transform: `translateX(${glitchShift}px)`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 18,
          }}
        >
          <HighlightPill text="JANUARY 1, 2006" bg="#FACC15" color="#111827" delay={2} fontSize={32} />
          <div style={{ fontFamily: antonFont, fontSize: 138, color: '#EF4444', lineHeight: 0.9, textShadow: `${glitchShift}px 0 #38BDF8` }}>
            1,000
          </div>
          <div style={{ fontFamily: antonFont, fontSize: 78, color: '#FFFFFF', letterSpacing: '0.04em' }}>
            FINAL PIXELS LEFT
          </div>
        </div>
      </div>
    );
  }

  const bidVal = Math.round(
    interpolate(frame - 54, [8, 76], [1000, 38100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  );

  if (frame < 136) {
    return (
      <div style={{ position: 'absolute', inset: 0, backgroundColor: '#0F172A', overflow: 'hidden' }}>
        <WhipPanRig direction="left" enterFrames={9}>
          <CrashZoomRig durationInFrames={82} enterFromScale={1.0} exitToScale={1.05} enterFrames={0} exitFrames={0} dutchDeg={-4}>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 66 }}>
              <div
                style={{
                  width: '100%',
                  backgroundColor: '#FFFFFF',
                  borderRadius: 14,
                  border: '6px solid #1E293B',
                  boxShadow: '0 38px 85px rgba(0,0,0,0.8)',
                  overflow: 'hidden',
                }}
              >
                {/* 2006 eBay Header */}
                <div style={{ backgroundColor: '#F8FAFC', borderBottom: '4px solid #E2E8F0', padding: '22px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontFamily: antonFont, fontSize: 64, letterSpacing: '-0.02em' }}>
                    <span style={{ color: '#E53238' }}>e</span>
                    <span style={{ color: '#0064D2' }}>B</span>
                    <span style={{ color: '#F5AF02' }}>a</span>
                    <span style={{ color: '#86B817' }}>y</span>
                  </div>
                  <HighlightPill text="LIVE BIDDING WAR" bg="#DC2626" color="#FFFFFF" delay={8} fontSize={24} />
                </div>

                <div style={{ padding: '44px 38px', display: 'flex', flexDirection: 'column', gap: 22 }}>
                  <div style={{ fontFamily: sansFont, fontWeight: 800, fontSize: 28, color: '#334155' }}>
                    Item: Last 1,000 Pixels on MillionDollarHomepage.com
                  </div>

                  <div style={{ backgroundColor: '#FEF9C3', border: '3px solid #FACC15', borderRadius: 12, padding: '26px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontFamily: sansFont, fontWeight: 800, fontSize: 22, color: '#713F12' }}>CURRENT BID</div>
                      <div style={{ fontFamily: antonFont, fontSize: 108, color: '#111827', lineHeight: 0.95 }}>
                        ${bidVal.toLocaleString()}
                      </div>
                    </div>
                    <div style={{ fontFamily: sansFont, fontWeight: 900, fontSize: 26, color: '#166534' }}>11 DAYS</div>
                  </div>
                </div>
              </div>
            </div>
          </CrashZoomRig>
        </WhipPanRig>
      </div>
    );
  }

  // Shot 5C: Crash-Zoom into $38,100 SOLD Stamp
  return (
    <div style={{ position: 'absolute', inset: 0, backgroundColor: '#090A0D', overflow: 'hidden' }}>
      <CrashZoomRig durationInFrames={60} enterFromScale={1.5} exitToScale={2.45} enterFrames={10} exitFrames={9}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
          <HighlightPill text="WINNING AUCTION BID" bg="#22C55E" color="#052E16" delay={2} fontSize={32} />
          <div style={{ display: 'flex', alignItems: 'baseline' }}>
            <span style={{ fontFamily: antonFont, fontSize: 132, color: '#4ADE80' }}>$</span>
            <OdometerCounter from={28000} to={38100} delay={2} duration={24} fontSize={148} color="#FFFFFF" />
          </div>
          <StampBadge text="AUCTION CLOSED" color="#FACC15" delay={14} rotate={-5} fontSize={54} />
        </div>
      </CrashZoomRig>
    </div>
  );
};
