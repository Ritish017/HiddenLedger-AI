import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { GridCameraTrack } from '../components/CameraRig';
import { HighlightPill, OdometerCounter, antonFont, sansFont } from '../components/EditorialType';

const MOSAIC_COLORS = ['#EF4444', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6', '#EC4899', '#FACC15', '#14B8A6'];

export const Scene4Snowball: React.FC = () => {
  const frame = useCurrentFrame();

  // Giant 2x2 Board (2160 x 3840) centered at 540,960 -> move waypoints every ~45f (1.5s)
  const waypoints = [
    { frame: 0, x: 420, y: 740, scale: 1.05, rotate: -1 },       // Top-Left: Media Explosion
    { frame: 48, x: -420, y: 740, scale: 1.05, rotate: 1 },      // Top-Right: Traffic Spike Chart
    { frame: 96, x: 420, y: -740, scale: 1.08, rotate: -1 },     // Bottom-Left: Mosaic Filling 99%
    { frame: 146, x: -420, y: -740, scale: 1.12, rotate: 0 },     // Bottom-Right: 999,000 GONE
  ];

  // Traffic curve progress during Quadrant 2
  const chartProg = interpolate(frame, [45, 92], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const filledBlocks = Math.floor(interpolate(frame, [88, 128], [16, 63], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));

  const panelStyle: React.CSSProperties = {
    width: 820,
    height: 1120,
    backgroundColor: '#111827',
    borderRadius: 24,
    border: '4px solid rgba(250, 204, 21, 0.55)',
    boxShadow: '0 34px 80px rgba(0,0,0,0.8)',
    padding: 48,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 28,
    position: 'relative',
  };

  return (
    <div style={{ position: 'absolute', inset: 0, backgroundColor: '#07090D', overflow: 'hidden' }}>
      {/* Subtle Evidence Grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
        }}
      />

      <GridCameraTrack waypoints={waypoints}>
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 1840,
            height: 2540,
            transform: 'translate(-50%, -50%)',
            display: 'grid',
            gridTemplateColumns: '820px 820px',
            gridTemplateRows: '1120px 1120px',
            gap: 160,
            justifyContent: 'center',
            alignContent: 'center',
          }}
        >
          {/* Quadrant 1: Media Explosion */}
          <div style={panelStyle}>
            <HighlightPill text="PRESS RELEASE VIRALITY" bg="#EF4444" color="#FFFFFF" delay={2} fontSize={28} />
            <div style={{ fontFamily: antonFont, fontSize: 108, color: '#FFFFFF', textAlign: 'center', lineHeight: 0.94 }}>
              BBC • CNN • NYT
            </div>
            <div style={{ fontFamily: sansFont, fontWeight: 700, fontSize: 32, color: '#CBD5E1', textAlign: 'center' }}>
              Picked up worldwide within days
            </div>
          </div>

          {/* Quadrant 2: Traffic Spike */}
          <div style={panelStyle}>
            <HighlightPill text="BRAND RUSH" bg="#FACC15" color="#111827" delay={48} fontSize={28} />
            <svg width="680" height="360" viewBox="0 0 680 360" style={{ backgroundColor: '#090D16', borderRadius: 16, border: '2px solid #334155' }}>
              <path
                d="M 40 310 Q 190 295 310 220 T 630 45"
                fill="none"
                stroke="#22C55E"
                strokeWidth="10"
                strokeDasharray="900"
                strokeDashoffset={900 * (1 - chartProg)}
              />
            </svg>
            <div style={{ fontFamily: antonFont, fontSize: 68, color: '#4ADE80' }}>SERVER TRAFFIC EXPLODED</div>
          </div>

          {/* Quadrant 3: Pixel Mosaic Filling */}
          <div style={panelStyle}>
            <HighlightPill text="4 MONTHS LATER" bg="#38BDF8" color="#0F172A" delay={96} fontSize={28} />
            <div style={{ width: 540, height: 540, display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 6, backgroundColor: '#020617', padding: 14, borderRadius: 12 }}>
              {Array.from({ length: 64 }, (_, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: idx < filledBlocks ? MOSAIC_COLORS[(idx * 5) % MOSAIC_COLORS.length] : '#1E293B',
                    borderRadius: 4,
                  }}
                />
              ))}
            </div>
            <div style={{ fontFamily: antonFont, fontSize: 56, color: '#FFFFFF' }}>99.9% FILLED</div>
          </div>

          {/* Quadrant 4: 999,000 Gone */}
          <div style={{ ...panelStyle, borderColor: '#EF4444' }}>
            <HighlightPill text="ALMOST SOLD OUT" bg="#DC2626" color="#FFFFFF" delay={146} fontSize={28} />
            <OdometerCounter from={420000} to={999000} delay={142} duration={34} fontSize={128} color="#FFFFFF" />
            <div style={{ fontFamily: antonFont, fontSize: 56, color: '#FACC15' }}>PIXELS GONE</div>
          </div>
        </div>
      </GridCameraTrack>
    </div>
  );
};
