import React from 'react';
import { Composition, Sequence, spring, interpolateColors, interpolate, Linear, still } from 'remotion';
import { EP01_Fork } from './episodes/ep01_fork';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="EP01_Fork"
        component={EP01_Fork}
        durationInFrames={1800} // 60 seconds @ 30 FPS
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          preview: false,
        }}
        metadata={{
          title: "Odd History EP01: Why the Fork Took 400 Years",
          description: "The strange history of why Europe took 400 years to adopt the fork",
        }}
      />
    </>
  );
};