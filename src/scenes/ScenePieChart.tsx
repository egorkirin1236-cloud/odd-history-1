import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { isActive, progress } from '../data/episode1_data';

export const ScenePieChart: React.FC<{ frame: number }> = ({ frame }) => {
  const currentFrame = useCurrentFrame();

  // Frames 1260-1350
  const active = isActive(currentFrame, 1260, 1350);
  if (!active) return null;

  const p = progress(currentFrame, 1260, 1350);
  const fadeIn = interpolate(p, [0, 0.1], [0, 1]);
  const fadeOut = interpolate(p, [0.9, 1], [1, 0]);
  const opacity = fadeIn * fadeOut;

  // Pie chart growth animation
  const chopsticksProgress = interpolate(p, [0, 0.4], [0, 0.45]);
  const forkProgress = interpolate(p, [0.2, 0.6], [0, 0.30]);
  const handsProgress = interpolate(p, [0.4, 0.8], [0, 0.15]);
  const otherProgress = interpolate(p, [0.6, 1], [0, 0.10]);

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
          linear-gradient(180deg, #1a1a2e 0%, #2d2d4a 100%),
          radial-gradient(ellipse at center, rgba(63,81,181,0.1) 0%, transparent 70%)
        `,
        borderRadius: '50%',
        border: '8px solid #3f51b5',
        boxShadow: '0 0 60px rgba(63,81,181,0.2), inset 0 0 60px rgba(0,0,0,0.5)',
        position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      }}>
        {/* Title */}
        <div style={{
          position: 'absolute', top: '40px', left: '50%', transform: 'translateX(-50%)',
          fontFamily: "'DM Serif Display', serif", fontSize: '32px',
          color: '#4d80d9', textAlign: 'center', textShadow: '0 0 20px rgba(77,128,217,0.5)',
        }}>
          כלי אכילה עולמיים - סטטיסטיקה
        </div>

        {/* Pie Chart - SVG */}
        <svg
          width="400" height="400"
          viewBox="0 0 400 400"
          style={{ marginTop: '60px', filter: 'drop-shadow(0 0 30px rgba(77,128,217,0.3))' }}
        >
          {/* Background circle */}
          <circle cx="200" cy="200" r="180" fill="rgba(253,246,227,0.05)" stroke="rgba(212,168,67,0.2)" strokeWidth="2" />

          {/* Chopsticks slice - 45% */}
          <path
            d={`M 200 200 L 200 20 ${interpolate(chopsticksProgress, [0, 0.45], [0, 300])}`}
            fill="#4d80d9"
            stroke="#fff"
            strokeWidth="2"
            style={{ transformOrigin: '200px 200px', animation: 'sliceIn 1s ease-out forwards' }}
          >
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 200 200"
              to="360 200 200"
              dur="2s"
              repeatCount="indefinite"
            />
          </path>

          {/* Fork slice - 30% */}
          <path
            d={`M 200 200 L ${200 + 180 * Math.sin(0)} ${200 - 180 * Math.cos(0)} A 180 180 0 0 1 ${200 + 180 * Math.sin(forkProgress * 2 * Math.PI)} ${200 - 180 * Math.cos(forkProgress * 2 * Math.PI)} Z`}
            fill="#d4a843"
            stroke="#fff"
            strokeWidth="2"
            style={{ animation: 'sliceIn 1s ease-out 0.2s forwards' }}
          >
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 200 200"
              to="360 200 200"
              dur="2s"
              repeatCount="indefinite"
            />
          </path>

          {/* Hands slice - 15% */}
          <path
            d={`M 200 200 L ${200 + 180 * Math.sin(forkProgress * 2 * Math.PI)} ${200 - 180 * Math.cos(forkProgress * 2 * Math.PI)} A 180 180 0 0 1 ${200 + 180 * Math.sin((forkProgress + handsProgress) * 2 * Math.PI)} ${200 - 180 * Math.cos((forkProgress + handsProgress) * 2 * Math.PI)} Z`}
            fill="#ff6b6b"
            stroke="#fff"
            strokeWidth="2"
            style={{ animation: 'sliceIn 1s ease-out 0.4s forwards' }}
          >
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 200 200"
              to="360 200 200"
              dur="2s"
              repeatCount="indefinite"
            />
          </path>

          {/* Other slice - 10% */}
          <path
            d={`M 200 200 L ${200 + 180 * Math.sin((forkProgress + handsProgress) * 2 * Math.PI)} ${200 - 180 * Math.cos((forkProgress + handsProgress) * 2 * Math.PI)} A 180 180 0 0 1 ${200 + 180 * Math.sin((forkProgress + handsProgress + otherProgress) * 2 * Math.PI)} ${200 - 180 * Math.cos((forkProgress + handsProgress + otherProgress) * 2 * Math.PI)} Z`}
            fill="#8c80b3"
            stroke="#fff"
            strokeWidth="2"
            style={{ animation: 'sliceIn 1s ease-out 0.6s forwards' }}
          >
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 200 200"
              to="360 200 200"
              dur="2s"
              repeatCount="indefinite"
            />
          </path>

          {/* Center hole for donut chart */}
          <circle cx="200" cy="200" r="80" fill="#1a1a2e" stroke="rgba(212,168,67,0.3)" strokeWidth="2" />

          {/* Center icons */}
          <text x="200" y="190" textAnchor="middle" fontSize="40" fill="#fdf6e3">🥢</text>
          <text x="200" y="250" textAnchor="middle" fontSize="24" fill="#fdf6e3">45%</text>
        </svg>

        {/* Legend */}
        <div style={{
          display: 'flex', gap: '40px', justifyContent: 'center', marginTop: '30px', flexWrap: 'wrap',
        }}>
          <div className="legend-item" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '20px', height: '20px', background: '#4d80d9', borderRadius: '4px' }} />
            <span style={{ fontFamily: "'IBM Plex Sans Hebrew', sans-serif", color: '#fdf6e3', fontSize: '18px' }}>מקלות אכילה — 45%</span>
          </div>
          <div className="legend-item" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '20px', height: '20px', background: '#d4a843', borderRadius: '4px' }} />
            <span style={{ fontFamily: "'IBM Plex Sans Hebrew', sans-serif", color: '#fdf6e3', fontSize: '18px' }}>מזלג — 30%</span>
          </div>
          <div className="legend-item" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '20px', height: '20px', background: '#ff6b6b', borderRadius: '4px' }} />
            <span style={{ fontFamily: "'IBM Plex Sans Hebrew', sans-serif", color: '#fdf6e3', fontSize: '18px' }}>ידיים — 15%</span>
          </div>
          <div className="legend-item" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '20px', height: '20px', background: '#8c80b3', borderRadius: '4px' }} />
            <span style={{ fontFamily: "'IBM Plex Sans Hebrew', sans-serif", color: '#fdf6e3', fontSize: '18px' }}>אחר — 10%</span>
          </div>
        </div>

        {/* Key insight */}
        <div style={{
          position: 'absolute', bottom: '60px', left: '50%', transform: 'translateX(-50%)',
          textAlign: 'center', maxWidth: '600px',
        }}>
          <div style={{
            fontFamily: "'DM Serif Display', serif", fontSize: '24px',
            color: '#d4a843', textShadow: '0 0 20px rgba(212,168,67,0.5)', marginBottom: '10px',
          }}>
            רוב האנושות עדיין לא משתמשת במזלג ככלי עיקרי
          </div>
          <div style={{
            fontFamily: "'IBM Plex Sans Hebrew', sans-serif", fontSize: '18px',
            color: 'rgba(253,246,227,0.7)',
          }}>
            המזלג הוא המיעוט, לא הכלל
          </div>
        </div>

        <style jsx>{`
          @keyframes sliceIn {
            from { opacity: 0; transform: scale(0.5); }
            to { opacity: 1; transform: scale(1); }
          }
        `}</style>
      </div>
    </div>
  );
};