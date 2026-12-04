import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { isActive, progress } from '../data/episode1_data';

export const SceneLouisXIV: React.FC<{ frame: number }> = ({ frame }) => {
  const currentFrame = useCurrentFrame();

  // Frames 330-420
  const active = isActive(currentFrame, 330, 420);
  if (!active) return null;

  const p = progress(currentFrame, 330, 420);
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
      {/* Versailles background */}
      <div style={{
        width: '100%', height: '100%',
        background: `
          linear-gradient(180deg, #3d3d2d 0%, #4a4a3d 50%, #3d3d2d 100%),
          radial-gradient(ellipse at center, rgba(212,168,67,0.2) 0%, transparent 60%)
        `,
        borderRadius: '50%',
        border: '8px solid #5a5a4a',
        boxShadow: '0 0 60px rgba(212,168,67,0.3), inset 0 0 60px rgba(0,0,0,0.4)',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Sun King emblem */}
        <div style={{
          position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)',
          width: '100px', height: '100px',
          background: 'radial-gradient(circle, #d4a843 0%, #b8923a 70%, transparent 100%)',
          borderRadius: '50%',
          boxShadow: '0 0 40px #d4a843, 0 0 80px #d4a843',
          animation: 'sunPulse 4s ease-in-out infinite',
        }} />

        {/* Louis XIV eating with hands */}
        <div style={{
          position: 'absolute', top: '35%', left: '50%', transform: 'translateX(-50%)',
          fontSize: '100px', animation: 'eat 2s ease-in-out infinite',
        }}>
          🤴🍗
        </div>

        {/* Fork rejected */}
        <div style={{
          position: 'absolute', top: '45%', left: '50%', transform: 'translateX(-50%)',
          fontSize: '60px', opacity: 0.5,
        }}>
          🍴❌
        </div>

        {/* Quote */}
        <div style={{
          position: 'absolute', bottom: '15%', left: '50%', transform: 'translateX(-50%)',
          fontFamily: "'DM Serif Display', serif", fontSize: '28px',
          color: '#d4a843', textAlign: 'center', textShadow: '0 0 20px rgba(212,168,67,0.5)',
        }}>
          "מלך לא צריך כלי לאכול"
        </div>

        {/* Fleur-de-lis pattern */}
        <div style={{
          position: 'absolute', bottom: '5%', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', gap: '20px', fontSize: '32px', opacity: 0.3,
        }}>
          ⚜️ ⚜️ ⚜️
        </div>

        <style jsx>{`
          @keyframes sunPulse {
            0%, 100% { transform: scale(1); box-shadow: 0 0 40px #d4a843; }
            50% { transform: scale(1.1); box-shadow: 0 0 80px #d4a843, 0 0 120px #d4a843; }
          }
          @keyframes eat {
            0%, 100% { transform: translateX(-50%) translateY(0); }
            50% { transform: translateX(-50%) translateY(10px); }
          }
        `}</style>
      </div>
    </div>
  );
};