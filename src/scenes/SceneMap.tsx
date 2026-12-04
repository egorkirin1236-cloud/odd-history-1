import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { isActive, progress, TOTAL_FRAMES } from '../data/episode1_data';

export const SceneMap: React.FC<{ frame: number }> = ({ frame }) => {
  const currentFrame = useCurrentFrame();

  // Active during Venice scene (frames 60-150)
  const active = isActive(currentFrame, 60, 150);
  if (!active) return null;

  const p = progress(currentFrame, 60, 150);
  const fadeIn = interpolate(p, [0, 0.1], [0, 1]);
  const fadeOut = interpolate(p, [0.9, 1], [1, 0]);
  const opacity = fadeIn * fadeOut;

  const mapScale = interpolate(p, [0, 0.2, 1], [0.5, 1.1, 1]);
  const mapRotate = interpolate(p, [0, 1], [5, -5]);

  return (
    <div
      style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: `translate(-50%, -50%) scale(${mapScale}) rotate(${mapRotate}deg)`,
        opacity,
        pointerEvents: 'none',
        width: '800px', height: '800px',
        zIndex: 10,
      }}
    >
      {/* Map background */}
      <div style={{
        width: '100%', height: '100%',
        background: `
          radial-gradient(ellipse at center, #2d3a2d 0%, #1a251a 100%),
          url("data:image/svg+xml,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")
        `,
        borderRadius: '50%',
        border: '8px solid #3d5a3d',
        boxShadow: '0 0 60px rgba(0,150,136,0.3), inset 0 0 60px rgba(0,0,0,0.5)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Land masses */}
        <div style={{
          position: 'absolute', top: '15%', left: '25%',
          width: '50%', height: '60%',
          background: 'linear-gradient(135deg, #3d5a3d 0%, #2d4a2d 100%)',
          borderRadius: '50% 40% 60% 50% / 60% 50% 40% 50%',
          transform: 'rotate(-15deg)',
          opacity: 0.8,
        }} />

        {/* Venice marker */}
        <div style={{
          position: 'absolute', top: '35%', left: '58%',
          width: '20px', height: '20px',
          background: '#d4a843', borderRadius: '50%',
          transform: 'translate(-50%, -50%)',
          boxShadow: '0 0 20px #d4a843, 0 0 40px #d4a843',
          animation: 'pulse 2s ease-in-out infinite',
        }} />

        {/* Year label */}
        <div style={{
          position: 'absolute', bottom: '10%', left: '50%', transform: 'translateX(-50%)',
          fontFamily: "'DM Serif Display', serif", fontSize: '48px',
          color: '#d4a843', textShadow: '0 0 20px rgba(212,168,67,0.8)',
        }}>
          1004
        </div>

        {/* Route line from Byzantium to Venice */}
        <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
          <path
            d="M 200 400 Q 400 300 580 350"
            stroke="#d4a843"
            strokeWidth="3"
            fill="none"
            strokeDasharray="10, 5"
            opacity="0.7"
            style={{ animation: 'draw 3s ease-out forwards' }}
          />
        </svg>

        {/* Byzantine princess icon */}
        <div style={{
          position: 'absolute', top: '12%', left: '20%',
          fontSize: '40px', opacity: 0.9,
        }}>
          👸
        </div>

        {/* Fork icons along route */}
        {[1, 2, 3].map((i) => (
          <div key={i} style={{
            position: 'absolute',
            top: `${25 + i * 8}%`, left: `${40 + i * 10}%`,
            fontSize: '24px', transform: 'translate(-50%, -50%) rotate(-20deg)',
            animation: `forkFloat ${2 + i * 0.5}s ease-in-out infinite`,
          }}>
            🍴
          </div>
        ))}

        <style jsx>{`
          @keyframes pulse {
            0%, 100% { transform: translate(-50%, -50%) scale(1); box-shadow: 0 0 20px #d4a843; }
            50% { transform: translate(-50%, -50%) scale(1.3); box-shadow: 0 0 40px #d4a843, 0 0 60px #d4a843; }
          }
          @keyframes draw {
            from { stroke-dashoffset: 1000; }
            to { stroke-dashoffset: 0; }
          }
          @keyframes forkFloat {
            0%, 100% { transform: translate(-50%, -50%) rotate(-20deg) translateY(0); }
            50% { transform: translate(-50%, -50%) rotate(-20deg) translateY(-10px); }
          }
        `}</style>
      </div>
    </div>
  );
};