import React from 'react';
import { Composition } from 'remotion';
import { MainReel, TOTAL_DURATION_FRAMES } from './MainReel';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MainReel"
      component={MainReel}
      durationInFrames={TOTAL_DURATION_FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
