import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { TOTAL_FRAMES } from '../data/episode1_data';

export const TitleCard: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const currentFrame = useCurrentFrame();

  // Show title card from frame 45 to 75 (1.5s to 2.5s)
  const showStart = 45;
  const showEnd = 75;
  const isVisible = currentFrame >= showStart && currentFrame < showEnd;

  if (!isVisible) return null;

  const progress = (currentFrame - showStart) / (showEnd - showStart);
  const fadeIn = interpolate(progress, [0, 0.3], [0, 1]);
  const fadeOut = interpolate(progress, [0.7, 1], [1, 0]);
  const opacity = fadeIn * fadeOut;

  const scale = interpolate(progress, [0, 0.2, 0.8, 1], [0.8, 1.05, 1, 0.9]);
  const rotateY = interpolate(progress, [0, 0.1, 0.9, 1], [15, 0, 0, -10]);

  return (
    <div
      style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: `translate(-50%, -50%) scale(${scale}) rotateY(${rotateY}deg)`,
        opacity,
        textAlign: 'center',
        zIndex: 200,
        pointerEvents: 'none',
        transition: 'opacity 0.3s ease',
      }}
    >
      <div style={{
        fontFamily: "'DM Serif Display', serif",
        fontSize: 'clamp(48px, 8vw, 96px)',
        color: '#d4a843',
        textShadow: '0 0 40px rgba(212,168,67,0.9), 3px 3px 0 #000',
        lineHeight: 1.15,
        whiteSpace: 'pre-line',
      }}>
        למה למזלג לקח<br/>400 שנה לכבוש<br/>את אירופה?
      </div>
      <div style={{
        marginTop: '20px',
        fontFamily: "'IBM Plex Sans Hebrew', sans-serif",
        fontSize: 'clamp(16px, 2vw, 24px)',
        color: 'rgba(253,246,227,0.7)',
        fontWeight: 300,
        letterSpacing: '2px',
      }}>
        Odd History • Episode 1
      </div>
    </div>
  );
};