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
import { Scene4Reality } from './scenes/Scene4Reality';
import { Scene5Payoff } from './scenes/Scene5Payoff';
import { Scene6Twist } from './scenes/Scene6Twist';

export const TOTAL_DURATION_FRAMES = 1215; // 40.50s @ 30fps

export const MainReel: React.FC = () => {
  const T = 10;

  return (
    <div style={{ position: 'relative', width: 1080, height: 1920, backgroundColor: '#090A0D', overflow: 'hidden' }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={177}>
          <Scene1Hook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={springTiming({ config: { damping: 20, stiffness: 200 }, durationInFrames: T })}
        />

        <TransitionSeries.Sequence durationInFrames={242}>
          <Scene2Anchor />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-bottom' })}
          timing={linearTiming({ durationInFrames: T })}
        />

        <TransitionSeries.Sequence durationInFrames={223}>
          <Scene3Mechanism />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-bottom' })}
          timing={springTiming({ config: { damping: 20, stiffness: 200 }, durationInFrames: T })}
        />

        <TransitionSeries.Sequence durationInFrames={198}>
          <Scene4Reality />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        <TransitionSeries.Sequence durationInFrames={206}>
          <Scene5Payoff />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-left' })}
          timing={linearTiming({ durationInFrames: T })}
        />

        <TransitionSeries.Sequence durationInFrames={219}>
          <Scene6Twist />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <SubtitlePillBar pills={timings.pills} />
      <FilmGrainAndVignette intensity={0.14} />
    </div>
  );
};
