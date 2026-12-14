import React from 'react';
import { Composition, Still } from 'remotion';
import { Video1Mars } from './videos/Video1Mars';
import { Video2RedSquare } from './videos/Video2RedSquare';
import { Video3Blockbuster } from './videos/Video3Blockbuster';
import { Video4SwiftHeist } from './videos/Video4SwiftHeist';
import { Video5FakeVermeer } from './videos/Video5FakeVermeer';
import { Video6Barings } from './videos/Video6Barings';
import { Video7Kodak } from './videos/Video7Kodak';
import { Video8FlashCrash } from './videos/Video8FlashCrash';
import { Video9KnightCapital } from './videos/Video9KnightCapital';
import { BrandDPAmber, BrandDPObsidian, BrandYTBannerClean } from './brand/BrandStills';
import tV2 from './data/v2_redsquare_timings.json';
import tV3 from './data/v3_blockbuster_timings.json';
import tV8 from './data/v8_flashcrash_timings.json';
import tV9 from './data/v9_knight_capital_timings.json';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Still id="BrandDPAmber" component={BrandDPAmber} width={800} height={800} />
      <Still id="BrandDPObsidian" component={BrandDPObsidian} width={800} height={800} />
      <Still id="BrandYTBannerClean" component={BrandYTBannerClean} width={2560} height={1440} />
      <Composition id="Video1Mars" component={Video1Mars} durationInFrames={900} fps={30} width={1080} height={1920} />
      <Composition id="Video2RedSquare" component={Video2RedSquare} durationInFrames={tV2.durationInFrames ?? Math.round(tV2.totalDurationSec * 30)} fps={30} width={1080} height={1920} />
      <Composition id="Video3Blockbuster" component={Video3Blockbuster} durationInFrames={tV3.durationInFrames ?? Math.round(tV3.totalDurationSec * 30)} fps={30} width={1080} height={1920} />
      <Composition id="Video4SwiftHeist" component={Video4SwiftHeist} durationInFrames={946} fps={30} width={1080} height={1920} />
      <Composition id="Video5FakeVermeer" component={Video5FakeVermeer} durationInFrames={902} fps={30} width={1080} height={1920} />
      <Composition id="Video6Barings" component={Video6Barings} durationInFrames={1017} fps={30} width={1080} height={1920} />
      <Composition id="Video7Kodak" component={Video7Kodak} durationInFrames={971} fps={30} width={1080} height={1920} />
      <Composition id="Video8FlashCrash" component={Video8FlashCrash} durationInFrames={tV8.durationInFrames ?? Math.round(tV8.totalDurationSec * 30)} fps={30} width={1080} height={1920} />
      <Composition id="Video9KnightCapital" component={Video9KnightCapital} durationInFrames={tV9.durationInFrames ?? Math.round(tV9.totalDurationSec * 30)} fps={30} width={1080} height={1920} />
    </>
  );
};
