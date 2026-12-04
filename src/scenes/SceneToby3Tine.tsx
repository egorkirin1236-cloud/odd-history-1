import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { isActive, progress } from '../data/episode1_data';

export const SceneToby3Tine: React.FC<{ frame: number }> = ({ frame }) => {
  const currentFrame = useCurrentFrame();

  // Frames 960-1050
  const active = isActive(currentFrame, 960, 1050);
  if (!active) return null;

  const p = progress(currentFrame, 960, 1050);
  const fadeIn = interpolate(p, [0, 0.1], [0, 1]);
  const fadeOut = interpolate(p, [0.9, 1], [1, 0]);
  const opacity = fadeIn * fadeOut;

  // Stuck animation - fork wobbling in teeth
  const wobble = Math.sin(currentFrame * 1.2) * 8;
  const crossEyes = Math.sin(currentFrame * 0.8) * 3;
  const realization = interpolate(p, [0.5, 1], [0, 1]);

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
          linear-gradient(180deg, #2d1a1a 0%, #3d2a2a 100%),
          radial-gradient(ellipse at center, rgba(255,107,107,0.15) 0%, transparent 70%)
        `,
        borderRadius: '50%',
        border: '8px solid #5a3a3a',
        boxShadow: '0 0 60px rgba(255,107,107,0.3), inset 0 0 60px rgba(0,0,0,0.5)',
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
          position: 'absolute', bottom: '20%', left: '50%', transform: 'translateX(-50%)',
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
        </div>

        {/* 3-tine fork - STUCK in teeth */}
        <div style={{
          position: 'absolute', bottom: '35%', left: '50%', transform: `translateX(-50%) rotate(${wobble}deg)`,
          fontSize: '100px', filter: 'drop-shadow(0 0 20px #ff6b6b)',
        }}>
          🍴
        </div>

        {/* Toby's face - cross-eyed, stuck */}
        <div style={{
          position: 'absolute', bottom: '50%', left: '50%', transform: 'translateX(-50%)',
          width: '200px', height: '150px', position: 'relative',
        }}>
          {/* Face */}
          <div style={{
            width: '160px', height: '140px', background: '#fad9bf', borderRadius: '50%',
            position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)',
            boxShadow: 'inset -5px -5px 15px rgba(0,0,0,0.15)',
          }} />

          {/* Eyes - CROSS-EYED */}
          <div style={{
            position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)',
            width: '140px', height: '40px', display: 'flex', justifyContent: 'space-between',
          }}>
            <div className="eye" style={{
              width: '40px', height: '40px', background: '#fff', borderRadius: '50%',
              position: 'relative', boxShadow: 'inset -2px -2px 6px rgba(0,0,0,0.1)',
            }}>
              <div className="pupil" style={{
                width: '18px', height: '24px', background: '#2c1810', borderRadius: '50%',
                position: 'absolute', top: '50%', left: `calc(50% + ${crossEyes}px)`,
                transform: 'translate(-50%, -50%)',
                animation: 'crossEye 0.3s ease-in-out infinite alternate',
              }} />
            </div>
            <div className="eye" style={{
              width: '40px', height: '40px', background: '#fff', borderRadius: '50%',
              position: 'relative', boxShadow: 'inset -2px -2px 6px rgba(0,0,0,0.1)',
            }}>
              <div className="pupil" style={{
                width: '18px', height: '24px', background: '#2c1810', borderRadius: '50%',
                position: 'absolute', top: '50%', left: `calc(50% - ${crossEyes}px)`,
                transform: 'translate(-50%, -50%)',
                animation: 'crossEye 0.3s ease-in-out infinite alternate-reverse',
              }} />
            </div>
          </div>

          {/* Mouth - strained open */}
          <div style={{
            position: 'absolute', bottom: '15%', left: '50%', transform: 'translateX(-50%)',
            width: '50px', height: '25px',
            border: '4px solid #2c1810', borderTop: 'none',
            borderRadius: '0 0 25px 25px',
            background: 'rgba(196,90,42,0.3)',
          }} />

          {/* Freckles */}
          <div style={{ position: 'absolute', top: '35%', left: '0', right: '0', display: 'flex', justifyContent: 'center', gap: '15px' }}>
            <div style={{ width: '3px', height: '3px', background: '#bf5933', borderRadius: '50%' }} />
            <div style={{ width: '3px', height: '3px', background: '#bf5933', borderRadius: '50%' }} />
            <div style={{ width: '3px', height: '3px', background: '#bf5933', borderRadius: '50%' }} />
          </div>

          {/* Band-aids */}
          <div style={{
            position: 'absolute', top: '5px', left: '50%', transform: 'translateX(-50%)',
            width: '20px', height: '8px', background: '#fad9cc', borderRadius: '4px',
          }}>
            <div style={{ width: '12px', height: '4px', background: '#fffff2', margin: '2px auto', borderRadius: '2px' }} />
          </div>
        </div>

        {/* Warning lines around fork */}
        <div style={{
          position: 'absolute', bottom: '35%', left: '50%', transform: 'translateX(-50%)',
          width: '120px', height: '120px', pointerEvents: 'none',
        }}>
          {[0, 90, 180, 270].map((angle, i) => (
            <div key={i} style={{
              position: 'absolute', top: '50%', left: '50%',
              transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-60px)`,
              width: '60px', height: '4px', background: '#ff6b6b',
              borderRadius: '2px', opacity: 0.7,
              animation: `warningPulse ${0.5 + i * 0.1}s ease-in-out infinite`,
            }} />
          ))}
        </div>

        {/* Realization text */}
        <div style={{
          position: 'absolute', top: '15%', left: '50%', transform: 'translateX(-50%)',
          opacity: realization,
        }}>
          <div style={{
            fontFamily: "'DM Serif Display', serif", fontSize: '36px',
            color: '#ff6b6b', textShadow: '0 0 20px rgba(255,107,107,0.5)',
          }}>
            אהה! שלוש שיניים—
          </div>
          <div style={{
            fontFamily: "'IBM Plex Sans Hebrew', sans-serif", fontSize: '24px',
            color: '#fdf6e3', marginTop: '8px',
          }}>
            נתקע— בשיניים—
          </div>
        </div>

        <style jsx>{`
          @keyframes crossEye {
            0% { left: calc(50% - 3px); }
            100% { left: calc(50% + 3px); }
          }
          @keyframes warningPulse {
            0%, 100% { opacity: 0.5; transform: translate(-50%, -50%) rotate(0deg) translateY(-60px) scale(1); }
            50% { opacity: 1; transform: translate(-50%, -50%) rotate(0deg) translateY(-65px) scale(1.2); }
          }
        `}</style>
      </div>
    </div>
  );
};