import React from 'react';
import {Composition} from 'remotion';
import {GardnerSample} from './GardnerSample';

export const Root: React.FC = () => (
  <Composition
    id="GardnerSample"
    component={GardnerSample}
    durationInFrames={720}
    fps={24}
    width={1920}
    height={1080}
  />
);
