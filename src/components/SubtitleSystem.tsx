import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { ScriptLine } from '../data/episode1_data';

interface SubtitleSystemProps {
  frame: number;
  script: ScriptLine[];
  fps: number;
}

export const SubtitleSystem: React.FC<SubtitleSystemProps> = ({ frame, script, fps }) => {
  const currentFrame = useCurrentFrame();

  // Find active lines
  const activeLines = script.filter(line =>
    currentFrame >= line.startFrame &&
    currentFrame < line.startFrame + line.durationFrames
  );

  if (activeLines.length === 0) return null;

  // Character colors for left border
  const characterColors: Record<string, string> = {
    arty: '#009688',
    mira: '#3f51b5',
    toby: '#ff6b6b',
    narrator: '#d4a843',
  };

  return (
    <div
      style={{
        position: 'absolute',
        bottom: '12%',
        left: '50%',
        transform: 'translateX(-50%)',
        maxWidth: '90%',
        textAlign: 'center',
        pointerEvents: 'none',
        zIndex: 100,
      }}
    >
      {activeLines.map((line, index) => {
        const lineProgress = (currentFrame - line.startFrame) / line.durationFrames;
        const fadeIn = Math.min(1, lineProgress * 5);
        const fadeOut = Math.min(1, (1 - lineProgress) * 5);
        const opacity = fadeIn * fadeOut;

        const slideY = interpolate(lineProgress, [0, 0.1, 0.9, 1], [30, 0, 0, -20]);

        return (
          <div
            key={`${line.startFrame}-${index}`}
            style={{
              display: 'inline-block',
              margin: '6px auto',
              padding: '14px 28px',
              borderRadius: '50px',
              background: 'linear-gradient(180deg, rgba(0,77,64,0.95), rgba(0,0,0,0.8))',
              borderLeft: `5px solid ${characterColors[line.character] || '#d4a843'}`,
              boxShadow: '0 4px 20px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)',
              color: '#fdf6e3',
              fontSize: 'clamp(24px, 3vw, 36px)',
              fontFamily: "'IBM Plex Sans Hebrew', sans-serif",
              fontWeight: 400,
              lineHeight: 1.4,
              textShadow: '0 2px 8px #000, 1px 1px 0 #004d40',
              direction: 'rtl',
              textAlign: 'right',
              opacity,
              transform: `translateY(${slideY}px)`,
              transition: 'opacity 0.2s ease, transform 0.2s ease',
              maxWidth: '100%',
              wordWrap: 'break-word',
            }}
          >
            {line.text}
          </div>
        );
      })}
    </div>
  );
};