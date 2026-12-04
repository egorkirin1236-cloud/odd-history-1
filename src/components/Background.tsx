import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { TOTAL_FRAMES } from '../data/episode1_data';

export const Background: React.FC<{ frame: number }> = ({ frame }) => {
  const currentFrame = useCurrentFrame();

  // Subtle background animation
  const gradientShift = Math.sin(currentFrame * 0.01) * 5;
  const particleFloat = Math.sin(currentFrame * 0.05) * 10;

  return (
    <div
      style={{
        position: 'absolute',
        top: 0, left: 0, width: '100%', height: '100%',
        background: `
          radial-gradient(ellipse at 50% 0%, #1a1a2e 0%, #0d0d1a 100%),
          radial-gradient(circle at 20% 80%, rgba(0,150,136,0.08) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(212,168,67,0.06) 0%, transparent 50%)
        `,
        overflow: 'hidden',
      }}
    >
      {/* Floating particles */}
      {[...Array(30)].map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${(i * 37 + currentFrame * 0.1) % 110}%`,
            top: `${(i * 23 + particleFloat + i * 10) % 110}%`,
            width: `${2 + (i % 3)}px`,
            height: `${2 + (i % 3)}px`,
            background: `rgba(${i % 3 === 0 ? '0,150,136' : i % 3 === 1 ? '212,168,67' : '255,107,107'}, 0.3)`,
            borderRadius: '50%',
            pointerEvents: 'none',
            animation: `float ${20 + i * 2}s ease-in-out infinite`,
          }}
        />
      ))}

      {/* Vignette */}
      <div style={{
        position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
        background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.4) 100%)',
        pointerEvents: 'none',
      }} />

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.3; }
          25% { transform: translate(20px, -15px) scale(1.2); opacity: 0.5; }
          50% { transform: translate(-10px, 25px) scale(0.8); opacity: 0.4; }
          75% { transform: translate(-20px, -10px) scale(1.1); opacity: 0.5; }
        }
      `}</style>
    </div>
  );
};