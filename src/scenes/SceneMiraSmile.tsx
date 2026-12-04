import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { isActive, progress } from '../data/episode1_data';

export const SceneMiraSmile: React.FC<{ frame: number }> = ({ frame }) => {
  const currentFrame = useCurrentFrame();

  // Frames 750-810
  const active = isActive(currentFrame, 750, 810);
  if (!active) return null;

  const p = progress(currentFrame, 750, 810);
  const fadeIn = interpolate(p, [0, 0.1], [0, 1]);
  const fadeOut = interpolate(p, [0.9, 1], [1, 0]);
  const opacity = fadeIn * fadeOut;

  // Smile animation
  const smileAmount = interpolate(p, [0, 0.5, 1], [0, 1, 0.5]);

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
          linear-gradient(180deg, #2d2d4a 0%, #3f51b5 100%),
          radial-gradient(ellipse at center, rgba(77,128,217,0.2) 0%, transparent 60%)
        `,
        borderRadius: '50%',
        border: '8px solid #4d80d9',
        boxShadow: '0 0 60px rgba(77,128,217,0.3), inset 0 0 60px rgba(0,0,0,0.4)',
        position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {/* Mira's face close up */}
        <div style={{
          position: 'relative', width: '300px', height: '300px',
          background: '#e0d1c7', borderRadius: '50%',
          boxShadow: 'inset -10px -10px 30px rgba(0,0,0,0.2), inset 10px 10px 20px rgba(255,255,255,0.1)',
        }}>
          {/* Eyes with glasses */}
          <div style={{
            position: 'absolute', top: '30%', left: '50%', transform: 'translateX(-50%)',
            width: '220px', height: '60px', display: 'flex', justifyContent: 'space-between',
          }}>
            <div className="eye" style={{
              width: '80px', height: '50px', background: '#fff', borderRadius: '50%',
              position: 'relative', boxShadow: 'inset -3px -3px 8px rgba(0,0,0,0.1)',
            }}>
              <div className="pupil" style={{
                width: '30px', height: '40px', background: '#1a1a2e', borderRadius: '50%',
                position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
              }} />
              <div className="highlight" style={{
                position: 'absolute', top: '8px', left: '10px', width: '15px', height: '15px',
                background: 'rgba(255,255,255,0.8)', borderRadius: '50%',
              }} />
            </div>
            <div className="glasses-frame" style={{
              width: '20px', height: '50px', border: '3px solid #3f51b5', borderRadius: '6px',
              background: 'rgba(63,81,181,0.1)',
            }} />
            <div className="eye" style={{
              width: '80px', height: '50px', background: '#fff', borderRadius: '50%',
              position: 'relative', boxShadow: 'inset -3px -3px 8px rgba(0,0,0,0.1)',
            }}>
              <div className="pupil" style={{
                width: '30px', height: '40px', background: '#1a1a2e', borderRadius: '50%',
                position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
              }} />
              <div className="highlight" style={{
                position: 'absolute', top: '8px', left: '10px', width: '15px', height: '15px',
                background: 'rgba(255,255,255,0.8)', borderRadius: '50%',
              }} />
            </div>
          </div>

          {/* Smile - animated */}
          <div style={{
            position: 'absolute', bottom: '25%', left: '50%', transform: 'translateX(-50%)',
            width: '120px', height: '60px',
            border: `4px solid #3f51b5`, borderTop: 'none',
            borderRadius: `0 0 ${60 + smileAmount * 40}px ${60 + smileAmount * 40}px`,
            background: 'linear-gradient(180deg, transparent, rgba(63,81,181,0.1))',
            transition: 'all 0.3s ease',
          }} />

          {/* Dimples */}
          <div style={{
            position: 'absolute', bottom: '35%', left: '25%',
            width: '12px', height: '12px', background: 'rgba(140,128,179,0.5)', borderRadius: '50%',
            opacity: smileAmount,
          }} />
          <div style={{
            position: 'absolute', bottom: '35%', right: '25%',
            width: '12px', height: '12px', background: 'rgba(140,128,179,0.5)', borderRadius: '50%',
            opacity: smileAmount,
          }} />

          {/* Text: "ציטוט נדרש" */}
          <div style={{
            position: 'absolute', bottom: '10%', left: '50%', transform: 'translateX(-50%)',
            fontFamily: "'DM Serif Display', serif", fontSize: '28px',
            color: '#d4a843', textShadow: '0 0 20px rgba(212,168,67,0.5)',
            opacity: smileAmount,
          }}>
            ציטוט נדרש
          </div>
        </div>

        {/* Sparkles around smile */}
        {[...Array(8)].map((_, i) => (
          <div key={i} style={{
            position: 'absolute',
            top: `${30 + Math.sin(currentFrame * 0.05 + i) * 15}%`,
            left: `${20 + Math.cos(currentFrame * 0.05 + i) * 25}%`,
            fontSize: '24px', opacity: smileAmount * 0.8,
            animation: `sparkle ${1.5 + i * 0.2}s ease-in-out infinite`,
          }}>
            ✨
          </div>
        ))}

        <style jsx>{`
          @keyframes sparkle {
            0%, 100% { transform: scale(1) rotate(0deg); opacity: 0.5; }
            50% { transform: scale(1.5) rotate(180deg); opacity: 1; }
          }
        `}</style>
      </div>
    </div>
  );
};