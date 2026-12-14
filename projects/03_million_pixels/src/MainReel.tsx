import React from 'react';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';

import timings from './timings.json';
import { FilmGrainAndVignette, SubtitlePillBar } from './components/Overlays';
import { Scene1Hook } from './scenes/Scene1Hook';
import { Scene2Anchor } from './scenes/Scene2Anchor';
import { Scene3Mechanism } from './scenes/Scene3Mechanism';
import { Scene4Snowball } from './scenes/Scene4Snowball';
import { Scene5Auction } from './scenes/Scene5Auction';
import { Scene6Punchline } from './scenes/Scene6Punchline';

export const TOTAL_DURATION_FRAMES = 1157; // 38.57s @ 30fps

export const MainReel: React.FC = () => {
  const T = 8; // Tight 8-frame cuts between internal whip/crash sequences

  return (
    <div style={{ position: 'relative', width: 1080, height: 1920, backgroundColor: '#050507', overflow: 'hidden' }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={206}>
          <Scene1Hook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={162}>
          <Scene2Anchor />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={231}>
          <Scene3Mechanism />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={195}>
          <Scene4Snowball />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={194}>
          <Scene5Auction />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={209}>
          <Scene6Punchline />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <SubtitlePillBar pills={timings.pills} />
      <FilmGrainAndVignette intensity={0.12} />
    </div>
  );
};
