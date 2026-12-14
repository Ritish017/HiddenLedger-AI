import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

/**
 * 85% Speed Graph curves matching professional After Effects graph-editor easing.
 */
export const WHIP_EASE = Easing.bezier(0.85, 0, 0.15, 1);
export const SLAM_EASE = Easing.bezier(0.16, 1, 0.3, 1);
export const ROCKET_EASE = Easing.bezier(0.7, 0, 0.84, 0);

/**
 * Wraps a scene or sub-shot with an aggressive Zoom-Out reveal on entry
 * and/or an exponential Crash-Zoom push into the exit cut, plus motion blur.
 */
export const CrashZoomRig: React.FC<{
  children: React.ReactNode;
  durationInFrames: number;
  enterFromScale?: number;
  exitToScale?: number;
  enterFrames?: number;
  exitFrames?: number;
  baseDrift?: number;
  dutchDeg?: number;
}> = ({
  children,
  durationInFrames,
  enterFromScale = 1.85,
  exitToScale = 2.15,
  enterFrames = 11,
  exitFrames = 9,
  baseDrift = 0.04,
  dutchDeg = 0,
}) => {
  const frame = useCurrentFrame();

  const enterScale =
    enterFrames > 0
      ? interpolate(frame, [0, enterFrames], [enterFromScale, 1], {
          easing: SLAM_EASE,
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1;

  const exitStart = Math.max(enterFrames, durationInFrames - exitFrames);
  const exitScale =
    exitFrames > 0
      ? interpolate(frame, [exitStart, durationInFrames], [1, exitToScale], {
          easing: ROCKET_EASE,
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1;

  const drift = interpolate(frame, [0, durationInFrames], [0, baseDrift], {
    extrapolateRight: 'clamp',
  });

  const enterBlur =
    enterFrames > 0
      ? interpolate(frame, [0, Math.min(4, enterFrames)], [3.2, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
      : 0;
  const exitBlur =
    exitFrames > 0
      ? interpolate(frame, [Math.max(enterFrames, durationInFrames - 4), durationInFrames], [0, 3.8], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  const totalScale = enterScale * exitScale + drift;
  const blur = Math.max(enterBlur, exitBlur);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        transform: `scale(${totalScale}) rotate(${dutchDeg}deg)`,
        filter: blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : undefined,
        transformOrigin: '50% 50%',
      }}
    >
      {children}
    </div>
  );
};

/**
 * Directional whip-pan entrance/exit with velocity stretch and directional blur.
 */
export const WhipPanRig: React.FC<{
  children: React.ReactNode;
  direction?: 'left' | 'right' | 'up' | 'down';
  enterFrames?: number;
}> = ({ children, direction = 'left', enterFrames = 10 }) => {
  const frame = useCurrentFrame();
  const prog = interpolate(frame, [0, enterFrames], [0, 1], {
    easing: WHIP_EASE,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const sign = direction === 'left' || direction === 'up' ? 1 : -1;
  const isHoriz = direction === 'left' || direction === 'right';
  const dist = (1 - prog) * 1120 * sign;
  const blur = Math.sin(prog * Math.PI) * 9;
  const stretch = 1 + Math.sin(prog * Math.PI) * 0.14;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        transform: isHoriz
          ? `translateX(${dist}px) scaleX(${stretch})`
          : `translateY(${dist}px) scaleY(${stretch})`,
        filter: blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : undefined,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Virtual 2D/2.5D camera moving across a larger multi-panel canvas (e.g. 2x2 Caseboard or UI Grid).
 */
export const GridCameraTrack: React.FC<{
  children: React.ReactNode;
  waypoints: Array<{ frame: number; x: number; y: number; scale: number; rotate?: number }>;
}> = ({ children, waypoints }) => {
  const frame = useCurrentFrame();
  const frames = waypoints.map((w) => w.frame);
  const x = interpolate(frame, frames, waypoints.map((w) => w.x), {
    easing: WHIP_EASE,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const y = interpolate(frame, frames, waypoints.map((w) => w.y), {
    easing: WHIP_EASE,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scale = interpolate(frame, frames, waypoints.map((w) => w.scale), {
    easing: WHIP_EASE,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rotate = interpolate(frame, frames, waypoints.map((w) => w.rotate ?? 0), {
    easing: WHIP_EASE,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        transform: `translate(${x}px, ${y}px) scale(${scale}) rotate(${rotate}deg)`,
        transformOrigin: '50% 50%',
      }}
    >
      {children}
    </div>
  );
};

/**
 * 2.5D Z-Space parallax plane driven by a shared normalized camera offset (camX, camY).
 */
export const ZSpacePlane: React.FC<{
  children: React.ReactNode;
  depthFactor: number; // 0.2 = far sky, 0.5 = wall, 1.0 = hero, 1.45 = foreground dust
  camX: number;
  camY: number;
  zIndex?: number;
}> = ({ children, depthFactor, camX, camY, zIndex = 1 }) => {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex,
        transform: `translate3d(${camX * depthFactor}px, ${camY * depthFactor}px, 0)`,
        pointerEvents: depthFactor > 1.1 ? 'none' : undefined,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Locked-Center Match-Cut: cycles items at identical center coordinates on exact frame steps.
 */
export const LockedMatchCut: React.FC<{
  items: React.ReactNode[];
  framesPerItem?: number;
  startFrame?: number;
}> = ({ items, framesPerItem = 16, startFrame = 0 }) => {
  const frame = Math.max(0, useCurrentFrame() - startFrame);
  const { fps } = useVideoConfig();
  const idx = Math.min(items.length - 1, Math.floor(frame / framesPerItem));
  const localFrame = frame % framesPerItem;
  const pop = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 260, mass: 0.7 },
  });
  const scale = interpolate(pop, [0, 1], [0.92, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: `scale(${scale})`,
      }}
    >
      {items[idx]}
    </div>
  );
};

/**
 * Sharp snap-out callout tag (Nokia / SaaS style).
 */
export const CalloutSnap: React.FC<{
  text: string;
  delay?: number;
  bg?: string;
  color?: string;
  x: number;
  y: number;
}> = ({ text, delay = 0, bg = '#FFFFFF', color = '#111827', x, y }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 13, stiffness: 280, mass: 0.65 },
  });
  const scale = interpolate(prog, [0, 1], [0.4, 1]);
  const op = interpolate(prog, [0, 0.25], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        backgroundColor: bg,
        color,
        padding: '10px 22px',
        borderRadius: 8,
        fontWeight: 800,
        fontSize: 28,
        boxShadow: '0 14px 32px rgba(0,0,0,0.45)',
        transform: `scale(${scale})`,
        opacity: op,
        whiteSpace: 'nowrap',
      }}
    >
      {text}
    </div>
  );
};
