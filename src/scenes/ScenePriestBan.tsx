import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { isActive, progress } from '../data/episode1_data';

export const ScenePriestBan: React.FC<{ frame: number }> = ({ frame }) => {
  const currentFrame = useCurrentFrame();

  // Frames 150-240
  const active = isActive(currentFrame, 150, 240);
  if (!active) return null;

  const p = progress(currentFrame, 150, 240);
  const fadeIn = interpolate(p, [0, 0.1], [0, 1]);
  const fadeOut = interpolate(p, [0.9, 1], [1, 0]);
  const opacity = fadeIn * fadeOut;

  // Animation: cross slashing across fork
  const slashProgress = interpolate(p, [0.2, 0.8], [0, 1]);
  const slashX = interpolate(slashProgress, [0, 1], [-200, 200]);
  const slashRotate = interpolate(slashProgress, [0, 1], [-45, 45]);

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
      {/* Church background */}
      <div style={{
        width: '100%', height: '100%',
        background: `
          linear-gradient(180deg, #1a1a2e 0%, #2d1b1b 50%, #1a1a2e 100%),
          radial-gradient(ellipse at center, rgba(212,168,67,0.1) 0%, transparent 70%)
        `,
        borderRadius: '50%',
        border: '8px solid #3d2a2a',
        boxShadow: '0 0 60px rgba(212,168,67,0.2), inset 0 0 60px rgba(0,0,0,0.5)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Stained glass window pattern */}
        <div style={{
          position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)',
          width: '60%', height: '60%',
          background: `
            repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(212,168,67,0.05) 10px, rgba(212,168,67,0.05) 20px),
            repeating-linear-gradient(-45deg, transparent, transparent 10px, rgba(212,168,67,0.05) 10px, rgba(212,168,67,0.05) 20px)
          `,
          clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
        }} />

        {/* Fork in center */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%) rotate(-90deg)',
          fontSize: '120px',
          filter: 'drop-shadow(0 0 20px #d4a843)',
        }}>
          🍴
        </div>

        {/* Red cross slash animation */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: `translate(-50%, -50%) translateX(${slashX}px) rotate(${slashRotate}deg)`,
          width: '400px', height: '20px',
          background: 'linear-gradient(90deg, transparent, #c62828, transparent)',
          borderRadius: '10px',
          opacity: slashProgress > 0 && slashProgress < 1 ? 1 : 0,
          filter: 'drop-shadow(0 0 30px #c62828)',
        }} />

        {/* Latin text */}
        <div style={{
          position: 'absolute', bottom: '15%', left: '50%', transform: 'translateX(-50%)',
          fontFamily: "'DM Serif Display', serif", fontSize: '28px',
          color: 'rgba(212,168,67,0.9)', textAlign: 'center',
          textShadow: '0 0 20px rgba(212,168,67,0.5)',
        }}>
          "Deus fornacula non utitur"
        </div>
        <div style={{
          position: 'absolute', bottom: '8%', left: '50%', transform: 'translateX(-50%)',
          fontFamily: "'IBM Plex Sans Hebrew', sans-serif", fontSize: '20px',
          color: 'rgba(253,246,227,0.7)', textAlign: 'center',
        }}>
          "אלוהים לא משתמש במזלג"
        </div>

        {/* Forbidden sign */}
        <div style={{
          position: 'absolute', top: '15%', left: '50%', transform: 'translateX(-50%)',
          width: '120px', height: '120px',
          border: '8px solid #c62828', borderRadius: '50%',
          position: 'relative',
        }}>
          <div style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%, -50%) rotate(-45deg)',
            width: '100px', height: '8px', background: '#c62828',
          }} />
        </div>

        <style jsx>{`
          @keyframes slashIn {
            0% { transform: translateX(-200px) rotate(-45deg); opacity: 0; }
            20% { opacity: 1; }
            80% { opacity: 1; }
            100% { transform: translateX(200px) rotate(45deg); opacity: 0; }
          }
        `}</style>
      </div>
    </div>
  );
};