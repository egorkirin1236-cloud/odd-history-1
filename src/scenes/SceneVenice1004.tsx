import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { isActive, progress } from '../data/episode1_data';

export const SceneVenice1004: React.FC<{ frame: number }> = ({ frame }) => {
  const currentFrame = useCurrentFrame();

  // Frames 60-150
  const active = isActive(currentFrame, 60, 150);
  if (!active) return null;

  const p = progress(currentFrame, 60, 150);
  const fadeIn = interpolate(p, [0, 0.1], [0, 1]);
  const fadeOut = interpolate(p, [0.9, 1], [1, 0]);
  const opacity = fadeIn * fadeOut;

  return (
    <div
      style={{
        position: 'absolute',
        top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
        opacity,
        pointerEvents: 'none',
        width: '800px', height: '800px',
        zIndex: 10,
      }}
    >
      {/* Venice scene - already covered by SceneMap, this adds overlay details */}
      <div style={{
        position: 'absolute', top: '60%', left: '50%', transform: 'translateX(-50%)',
        fontFamily: "'IBM Plex Sans Hebrew', sans-serif", fontSize: '24px',
        color: 'rgba(253,246,227,0.8)', textAlign: 'center',
      }}>
        ונציה, 1004 לספירה
      </div>
    </div>
  );
};