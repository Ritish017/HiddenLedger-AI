import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { CalloutSnap, CrashZoomRig, LockedMatchCut, WHIP_EASE, WhipPanRig } from '../components/CameraRig';
import { HighlightPill, antonFont, sansFont } from '../components/EditorialType';

const PIXEL_ADS = [
  { brand: 'TENACIOUS D', tag: 'BAND PROMO', bg: '#7C2D12', fg: '#FDE047', price: '$400 BLOCK' },
  { brand: 'YAHOO!', tag: 'TECH GIANT', bg: '#4C1D95', fg: '#FFFFFF', price: '$1,600 BLOCK' },
  { brand: 'TIMES ONLINE', tag: 'UK PRESS', bg: '#18181B', fg: '#F5EFE6', price: '$2,500 BLOCK' },
  { brand: 'HOSTGATOR', tag: 'WEB HOSTING', bg: '#14532D', fg: '#86EFAC', price: '$900 BLOCK' },
  { brand: 'PANDA', tag: 'ANTIVIRUS', bg: '#991B1B', fg: '#FFFFFF', price: '$1,200 BLOCK' },
  { brand: 'ORANGE', tag: 'TELECOM', bg: '#EA580C', fg: '#111827', price: '$3,000 BLOCK' },
];

export const Scene3Mechanism: React.FC = () => {
  const frame = useCurrentFrame();

  // 2 sub-phases inside 233f (223f + 10f overlap):
  // Phase 3A (0..104): Clean White SaaS CAD Alignment Grid ($1/PIXEL -> 10x10=$100) + Simulated Cursor Click
  // Phase 3B (104..233): Whip-Pan -> Locked-Center Match-Cut swapping 6 early-2000s pixel ad blocks (21f = 0.7s each!)

  if (frame < 104) {
    const cursorX = interpolate(frame, [16, 62], [820, 560], { easing: WHIP_EASE, extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const cursorY = interpolate(frame, [16, 62], [1340, 1010], { easing: WHIP_EASE, extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const isClicked = frame >= 64;

    return (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: '#F8FAFC',
          overflow: 'hidden',
          backgroundImage: `
            linear-gradient(rgba(15,23,42,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(15,23,42,0.08) 1px, transparent 1px)
          `,
          backgroundSize: '90px 90px',
        }}
      >
        {/* CAD Red Alignment Reticles (EarnEdits SaaS style) */}
        <div style={{ position: 'absolute', inset: 70, border: '2px solid rgba(220,38,38,0.35)' }}>
          {['topLeft', 'topRight', 'bottomLeft', 'bottomRight'].map((pos) => (
            <div
              key={pos}
              style={{
                position: 'absolute',
                width: 14,
                height: 14,
                borderRadius: 99,
                backgroundColor: '#DC2626',
                top: pos.includes('top') ? -7 : undefined,
                bottom: pos.includes('bottom') ? -7 : undefined,
                left: pos.includes('Left') ? -7 : undefined,
                right: pos.includes('Right') ? -7 : undefined,
              }}
            />
          ))}
        </div>

        <CrashZoomRig durationInFrames={104} enterFromScale={1.7} exitToScale={1.0} enterFrames={10} exitFrames={0}>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28 }}>
            <HighlightPill text="THE PRICING MODEL" bg="#111827" color="#FACC15" delay={4} fontSize={30} />

            <div style={{ display: 'flex', alignItems: 'baseline', gap: 18 }}>
              <span style={{ fontFamily: antonFont, fontSize: 160, color: '#2563EB', lineHeight: 0.9 }}>$1</span>
              <span style={{ fontFamily: antonFont, fontSize: 74, color: '#0F172A' }}>/ PIXEL</span>
            </div>

            {/* 10x10 Block Button */}
            <div
              style={{
                backgroundColor: isClicked ? '#16A34A' : '#0F172A',
                color: '#FFFFFF',
                padding: '28px 54px',
                borderRadius: 16,
                boxShadow: '0 24px 55px rgba(15,23,42,0.35)',
                transform: `scale(${isClicked ? 0.95 : 1})`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <span style={{ fontFamily: antonFont, fontSize: 58, letterSpacing: '0.04em' }}>
                {isClicked ? 'BLOCK PURCHASED ✓' : '10×10 BLOCK = $100'}
              </span>
              <span style={{ fontFamily: sansFont, fontWeight: 700, fontSize: 22, color: '#CBD5E1' }}>
                MINIMUM ORDER
              </span>
            </div>
          </div>
        </CrashZoomRig>

        {/* Simulated Mouse Cursor */}
        <svg
          width="54"
          height="68"
          viewBox="0 0 54 68"
          style={{ position: 'absolute', left: cursorX, top: cursorY, filter: 'drop-shadow(0 8px 14px rgba(0,0,0,0.4))', zIndex: 20 }}
        >
          <polygon points="4,4 4,56 18,43 29,64 38,59 27,38 48,38" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4" />
        </svg>
      </div>
    );
  }

  // Phase 3B: Whip-Pan into Locked-Center Match-Cut Logo Swaps (0.7s per ad!)
  const localF = frame - 104;
  const activeIdx = Math.min(PIXEL_ADS.length - 1, Math.floor(localF / 21));
  const activeAd = PIXEL_ADS[activeIdx];

  const items = PIXEL_ADS.map((ad) => (
    <div
      key={ad.brand}
      style={{
        width: 540,
        height: 540,
        backgroundColor: ad.bg,
        color: ad.fg,
        border: '12px solid #FFFFFF',
        boxShadow: '0 32px 80px rgba(0,0,0,0.78)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 14,
      }}
    >
      <div style={{ fontFamily: antonFont, fontSize: 82, textAlign: 'center', lineHeight: 0.95, padding: '0 24px' }}>
        {ad.brand}
      </div>
      <div style={{ fontFamily: sansFont, fontWeight: 800, fontSize: 24, letterSpacing: '0.16em', opacity: 0.9 }}>
        PIXEL AD BLOCK
      </div>
    </div>
  ));

  return (
    <div style={{ position: 'absolute', inset: 0, backgroundColor: '#111317', overflow: 'hidden' }}>
      <WhipPanRig direction="right" enterFrames={9}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div style={{ position: 'absolute', top: 170, left: 0, right: 0, textAlign: 'center', fontFamily: antonFont, fontSize: 64, color: '#FACC15', letterSpacing: '0.05em' }}>
          EARLY BUYERS SNAPPED IN
        </div>

        <LockedMatchCut items={items} framesPerItem={21} startFrame={104} />

        {/* Dynamic Snapping Callout Tags on every swap */}
        <CalloutSnap key={`tag-${activeIdx}`} text={activeAd.tag} delay={0} x={100} y={530} bg="#FFFFFF" color="#111827" />
        <CalloutSnap key={`price-${activeIdx}`} text={activeAd.price} delay={0} x={680} y={1310} bg="#FACC15" color="#111827" />
      </WhipPanRig>
    </div>
  );
};
