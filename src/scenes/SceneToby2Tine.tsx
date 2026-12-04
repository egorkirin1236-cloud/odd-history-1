import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { isActive, progress } from '../data/episode1_data';

export const SceneToby2Tine: React.FC<{ frame: number }> = ({ frame }) => {
  const currentFrame = useCurrentFrame();

  // Frames 810-960
  const active = isActive(currentFrame, 810, 960);
  if (!active) return null;

  const p = progress(currentFrame, 810, 960);
  const fadeIn = interpolate(p, [0, 0.1], [0, 1]);
  const fadeOut = interpolate(p, [0.9, 1], [1, 0]);
  const opacity = fadeIn * fadeOut;

  // Struggle animation
  const struggleShake = Math.sin(currentFrame * 0.8) * interpolate(p, [0, 0.5, 1], [0, 15, 10]);
  const sauceSplat = interpolate(p, [0.3, 0.7], [0, 1]);
  const foreheadSauce = sauceSplat > 0.5 ? 1 : 0;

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
      <div style={{
        width: '100%', height: '100%',
        background: `
          linear-gradient(180deg, #2d2d1a 0%, #3d3d2a 100%),
          radial-gradient(ellipse at center, rgba(255,107,107,0.1) 0%, transparent 70%)
        `,
        borderRadius: '50%',
        border: '8px solid #5a5a3a',
        boxShadow: '0 0 60px rgba(255,107,107,0.2), inset 0 0 60px rgba(0,0,0,0.5)',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Kitchen counter */}
        <div style={{
          position: 'absolute', bottom: '0', left: 0, right: 0, height: '30%',
          background: 'linear-gradient(180deg, #4d4033, #3e2723)',
          borderTop: '4px solid #d4a843',
        }} />

        {/* Spaghetti plate */}
        <div style={{
          position: 'absolute', bottom: '20%', left: '50%', transform: `translateX(-50%) translateX(${struggleShake}px)`,
          width: '200px', height: '200px',
          background: '#fdf6e3', borderRadius: '50%',
          border: '6px solid #e8dcc8', boxShadow: '0 8px 30px rgba(0,0,0,0.3)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        }}>
          <div className="spaghetti" style={{ width: '150px', height: '100px', position: 'relative' }}>
            {[...Array(35)].map((_, i) => (
              <div key={i} style={{
                position: 'absolute',
                left: `${10 + (i % 10) * 12}px`,
                top: `${10 + Math.floor(i / 10) * 20}px`,
                width: '7px', height: `${25 + Math.random() * 20}px`,
                background: `linear-gradient(180deg, #e6a860, #d49440)`,
                borderRadius: '4px',
                transform: `rotate(${Math.random() * 40 - 20}deg)`,
                opacity: 0.95,
              }} />
            ))}
          </div>
          {/* Sauce on plate */}
          <div style={{ position: 'absolute', bottom: '10px', left: '10px', right: '10px', height: '30px',
            background: 'linear-gradient(180deg, transparent, #c62828)', borderRadius: '0 0 50px 50px' }} />
        </div>

        {/* 2-tine fork in Toby's hand - struggling */}
        <div style={{
          position: 'absolute', bottom: '35%', left: '50%', transform: `translateX(-50%) translateX(${struggleShake}px)`,
          fontSize: '80px', animation: 'forkStruggle 0.2s ease-in-out infinite',
        }}>
          🍴
        </div>

        {/* Sauce splatters on face */}
        <div style={{
          position: 'absolute', bottom: '55%', left: '50%', transform: `translateX(-50%) translateX(${struggleShake * 0.5}px)`,
          opacity: foreheadSauce,
        }}>
          <div style={{ fontSize: '30px' }}>💥</div>
          <div style={{ fontSize: '20px', marginTop: '-5px' }}>🍅</div>
        </div>

        {/* Sweat drops */}
        {[...Array(5)].map((_, i) => (
          <div key={i} style={{
            position: 'absolute',
            bottom: `${55 + i * 2}%`, left: `${50 + (i % 2 === 0 ? -1 : 1) * (10 + i * 5)}%`,
            fontSize: '20px', opacity: 0.8,
            animation: `sweatDrop ${0.5 + i * 0.1}s ease-out infinite`,
          }}>
            💦
          </div>
        ))}

        {/* Text: "בלתי אפשרי!" */}
        <div style={{
          position: 'absolute', top: '15%', left: '50%', transform: 'translateX(-50%)',
          fontFamily: "'DM Serif Display', serif", fontSize: '36px',
          color: '#ff6b6b', textShadow: '0 0 20px rgba(255,107,107,0.5)',
        }}>
          בלתי אפשרי!
        </div>

        <style jsx>{`
          @keyframes forkStruggle {
            0%, 100% { transform: rotate(-15deg); }
            50% { transform: rotate(15deg); }
          }
          @keyframes sweatDrop {
            0% { transform: translateY(0) scale(1); opacity: 1; }
            100% { transform: translateY(30px) scale(0.5); opacity: 0; }
          }
        `}</style>
      </div>
    </div>
  );
};