import React from 'react';
import { Composition } from 'remotion';
import { PromoScene } from './PromoScene';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="VoiceCraftPromo"
      component={PromoScene}
      durationInFrames={300}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
