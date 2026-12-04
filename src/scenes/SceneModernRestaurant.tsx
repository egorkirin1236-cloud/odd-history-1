import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { isActive, progress } from '../data/episode1_data';

export const SceneModernRestaurant: React.FC<{ frame: number }> = ({ frame }) => {
  const currentFrame = useCurrentFrame();

  // Frames 1140-1260
  const active = isActive(currentFrame, 1140, 1260);
  if (!active) return null;

  const p = progress(currentFrame, 1140, 1260);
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
      <div style={{
        width: '100%', height: '100%',
        background: `
          linear-gradient(180deg, #2d2d2d 0%, #3d3d3d 100%),
          radial-gradient(ellipse at center, rgba(212,168,67,0.1) 0%, transparent 70%)
        `,
        borderRadius: '50%',
        border: '8px solid #4a4a4a',
        boxShadow: '0 0 60px rgba(212,168,67,0.2), inset 0 0 60px rgba(0,0,0,0.5)',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Restaurant interior */}
        <div style={{
          position: 'absolute', bottom: '0', left: 0, right: 0, height: '40%',
          background: 'linear-gradient(180deg, #3e2723, #4e342e)',
          borderTop: '4px solid #d4a843',
        }} />

        {/* Table */}
        <div style={{
          position: 'absolute', bottom: '15%', left: '50%', transform: 'translateX(-50%)',
          width: '300px', height: '20px', background: '#5d4037', borderRadius: '10px',
        }} />

        {/* Couple at table - fork vs chopsticks */}
        <div style={{
          position: 'absolute', bottom: '35%', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', gap: '60px', alignItems: 'flex-end',
        }}>
          {/* Person with fork */}
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '60px' }}>🍝🍴</div>
            <div style={{
              fontFamily: "'IBM Plex Sans Hebrew', sans-serif", fontSize: '18px',
              color: '#fdf6e3', marginTop: '5px',
            }}>
              מזלג
            </div>
          </div>

          {/* Divider */}
          <div style={{
            width: '2px', height: '80px', background: 'rgba(212,168,67,0.3)',
            marginTop: '-20px',
          }} />

          {/* Person with chopsticks */}
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '60px' }}>🍜🥢</div>
            <div style={{
              fontFamily: "'IBM Plex Sans Hebrew', sans-serif", fontSize: '18px',
              color: '#fdf6e3', marginTop: '5px',
            }}>
              מקלות
            </div>
          </div>
        </div>

        {/* Thought bubbles */}
        <div style={{
          position: 'absolute', top: '20%', left: '25%', transform: 'translateX(-50%)',
          width: '200px', height: '100px',
          background: 'rgba(253,246,227,0.1)', border: '2px solid #d4a843',
          borderRadius: '20px', padding: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{
            fontFamily: "'IBM Plex Sans Hebrew', sans-serif", fontSize: '16px',
            color: '#fdf6e3', textAlign: 'center', lineHeight: 1.4,
          }}>
            "למה לדקור<br/>את האוכל?"
          </div>
        </div>

        <div style={{
          position: 'absolute', top: '20%', right: '25%', transform: 'translateX(50%)',
          width: '200px', height: '100px',
          background: 'rgba(253,246,227,0.1)', border: '2px solid #009688',
          borderRadius: '20px', padding: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{
            fontFamily: "'IBM Plex Sans Hebrew', sans-serif", fontSize: '16px',
            color: '#fdf6e3', textAlign: 'center', lineHeight: 1.4,
          }}>
            "להרים<br/>בעדינות"
          </div>
        </div>

        {/* Cultural label */}
        <div style={{
          position: 'absolute', bottom: '10%', left: '50%', transform: 'translateX(-50%)',
          fontFamily: "'DM Serif Display', serif", fontSize: '28px',
          color: '#d4a843', textShadow: '0 0 20px rgba(212,168,67,0.5)',
        }}>
          יפן: "למה לדקור את האוכל כשאפשר להרים אותו?"
        </div>

        {/* Chopsticks and forks floating */}
        {[...Array(8)].map((_, i) => (
          <div key={i} style={{
            position: 'absolute',
            top: `${15 + Math.sin(currentFrame * 0.02 + i) * 10}%`,
            left: `${10 + (i % 4) * 25}%`,
            fontSize: '32px', opacity: 0.5,
            animation: `utensilFloat ${3 + i * 0.3}s ease-in-out infinite`,
          }}>
            {i % 2 === 0 ? '🍴' : '🥢'}
          </div>
        ))}

        <style jsx>{`
          @keyframes utensilFloat {
            0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.5; }
            50% { transform: translateY(-20px) rotate(10deg); opacity: 0.8; }
          }
        `}</style>
      </div>
    </div>
  );
};