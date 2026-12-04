import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { isActive, progress } from '../data/episode1_data';

export const SceneCatherineFrance: React.FC<{ frame: number }> = ({ frame }) => {
  const currentFrame = useCurrentFrame();

  // Frames 240-330
  const active = isActive(currentFrame, 240, 330);
  if (!active) return null;

  const p = progress(currentFrame, 240, 330);
  const fadeIn = interpolate(p, [0, 0.1], [0, 1]);
  const fadeOut = interpolate(p, [0.9, 1], [1, 0]);
  const opacity = fadeIn * fadeOut;

  // French court nobles laughing animation
  const nobleLaugh = Math.sin(currentFrame * 0.3) * 5;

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
      {/* French palace background */}
      <div style={{
        width: '100%', height: '100%',
        background: `
          linear-gradient(180deg, #2d2d4a 0%, #3d3d6a 50%, #2d2d4a 100%),
          radial-gradient(ellipse at 50% 30%, rgba(212,168,67,0.15) 0%, transparent 60%)
        `,
        borderRadius: '50%',
        border: '8px solid #4a4a7a',
        boxShadow: '0 0 60px rgba(212,168,67,0.2), inset 0 0 60px rgba(0,0,0,0.4)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Ornate frame pattern */}
        <div style={{
          position: 'absolute', top: '5%', left: '5%', right: '5%', bottom: '5%',
          border: '2px solid rgba(212,168,67,0.2)', borderRadius: '40%',
        }} />

        {/* Catherine de Medici */}
        <div style={{
          position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)',
          fontSize: '80px', animation: 'float 3s ease-in-out infinite',
        }}>
          👑
        </div>

        {/* Fork case */}
        <div style={{
          position: 'absolute', top: '45%', left: '50%', transform: 'translateX(-50%)',
          width: '100px', height: '50px',
          background: 'linear-gradient(135deg, #3e2723, #4e342e)',
          border: '3px solid #d4a843', borderRadius: '8px',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
          boxShadow: '0 0 30px rgba(212,168,67,0.3)',
        }}>
          <span style={{ fontSize: '32px' }}>🍴</span>
          <span style={{ fontSize: '32px' }}>🍴</span>
          <span style={{ fontSize: '32px' }}>🍴</span>
        </div>

        {/* French nobles laughing */}
        <div style={{
          position: 'absolute', top: '65%', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', gap: '40px',
        }}>
          {[1, 2, 3].map((i) => (
            <div key={i} style={{
              fontSize: '48px',
              transform: `translateY(${nobleLaugh * (i % 2 === 0 ? 1 : -1)}px)`,
              animation: `laugh ${1.5 + i * 0.2}s ease-in-out infinite`,
            }}>
              🤭
            </div>
          ))}
        </div>

        {/* Text: "Feminine" */}
        <div style={{
          position: 'absolute', bottom: '12%', left: '50%', transform: 'translateX(-50%)',
          fontFamily: "'DM Serif Display', serif", fontSize: '36px',
          color: '#ff6b6b', textShadow: '0 0 20px rgba(255,107,107,0.5)',
        }}>
          "נשי"
        </div>

        {/* Fleur-de-lis decorations */}
        <div style={{
          position: 'absolute', top: '15%', left: '15%', fontSize: '32px', opacity: 0.3,
        }}>
          ⚜️
        </div>
        <div style={{
          position: 'absolute', top: '15%', right: '15%', fontSize: '32px', opacity: 0.3,
        }}>
          ⚜️
        </div>

        <style jsx>{`
          @keyframes float {
            0%, 100% { transform: translateX(-50%) translateY(0); }
            50% { transform: translateX(-50%) translateY(-10px); }
          }
          @keyframes laugh {
            0%, 100% { transform: translateY(0) scale(1); }
            50% { transform: translateY(-5px) scale(1.1); }
          }
        `}</style>
      </div>
    </div>
  );
};