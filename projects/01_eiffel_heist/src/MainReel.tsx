import React from 'react';
import { TransitionSeries, linearTiming, springTiming } from '@remotion/transitions';
import { slide } from '@remotion/transitions/slide';
import { wipe } from '@remotion/transitions/wipe';
import { fade } from '@remotion/transitions/fade';

import timings from './timings.json';
import { FilmGrainAndVignette, SubtitlePillBar } from './components/Overlays';
import { Scene1Hook } from './scenes/Scene1Hook';
import { Scene2Anchor } from './scenes/Scene2Anchor';
import { Scene3Mechanism } from './scenes/Scene3Mechanism';
import { Scene4Bribe } from './scenes/Scene4Bribe';
import { Scene5Silence } from './scenes/Scene5Silence';
import { Scene6Twist } from './scenes/Scene6Twist';

export const TOTAL_DURATION_FRAMES = 1157; // 38.57s @ 30fps

export const MainReel: React.FC = () => {
  const T = 10; // 10-frame transition overlap (0.33s)

  return (
    <div style={{ position: 'relative', width: 1080, height: 1920, backgroundColor: '#090A0D', overflow: 'hidden' }}>
      {/* Visual Layer 1: 6-Beat TransitionSeries */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={180}>
          <Scene1Hook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={springTiming({ config: { damping: 20, stiffness: 200 }, durationInFrames: T })}
        />

        <TransitionSeries.Sequence durationInFrames={174}>
          <Scene2Anchor />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-bottom' })}
          timing={linearTiming({ durationInFrames: T })}
        />

        <TransitionSeries.Sequence durationInFrames={258}>
          <Scene3Mechanism />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-bottom' })}
          timing={springTiming({ config: { damping: 20, stiffness: 200 }, durationInFrames: T })}
        />

        <TransitionSeries.Sequence durationInFrames={193}>
          <Scene4Bribe />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        <TransitionSeries.Sequence durationInFrames={232}>
          <Scene5Silence />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-left' })}
          timing={linearTiming({ durationInFrames: T })}
        />

        <TransitionSeries.Sequence durationInFrames={170}>
          <Scene6Twist />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Visual Layer 2: Burned-In Tight Lower-Third Pill Subtitles */}
      <SubtitlePillBar pills={timings.pills} />

      {/* Visual Layer 3: Analog Film Grain, Halftone Matrix & Vignette */}
      <FilmGrainAndVignette intensity={0.14} />
    </div>
  );
};
