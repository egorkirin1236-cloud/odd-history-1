import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { isActive, progress } from '../data/episode1_data';

export const SceneCatKnockFork: React.FC<{ frame: number }> = ({ frame }) => {
  const currentFrame = useCurrentFrame();

  // Frames 1350-1395 (1.5 seconds)
  const active = isActive(currentFrame, 1350, 1395);
  if (!active) return null;

  const p = progress(currentFrame, 1350, 1395);
  const fadeIn = interpolate(p, [0, 0.1], [0, 1]);
  const fadeOut = interpolate(p, [0.9, 1], [1, 0]);
  const opacity = fadeIn * fadeOut;

  // Cat paw reaching
  const pawReach = interpolate(p, [0, 0.4], [0, 1]);
  const forkFall = interpolate(p, [0.4, 0.8], [0, 1]);
  const forkRotate = forkFall * 720; // 2 full rotations
  const forkY = forkFall * 300;
  const stareIntensity = interpolate(p, [0.6, 1], [0, 1]);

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
          linear-gradient(180deg, #1a1a2e 0%, #0d0d1a 100%),
          radial-gradient(ellipse at center, rgba(0,0,0,0.3) 0%, transparent 70%)
        `,
        borderRadius: '50%',
        border: '8px solid #0d0d14',
        boxShadow: '0 0 60px rgba(0,0,0,0.5), inset 0 0 60px rgba(0,0,0,0.8)',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Table surface */}
        <div style={{
          position: 'absolute', bottom: '0', left: 0, right: 0, height: '35%',
          background: 'linear-gradient(180deg, #261a0e, #1a1008)',
          borderTop: '3px solid #d4a843',
        }} />

        {/* Arty's fork on table */}
        <div style={{
          position: 'absolute', bottom: '20%', left: '50%',
          transform: `translateX(-50%) translateY(${forkY}px) rotate(${forkRotate}deg)`,
          fontSize: '60px',
          filter: 'drop-shadow(0 0 10px #d4a843)',
          transition: 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        }}>
          🍴
        </div>

        {/* Fork shadow on floor */}
        <div style={{
          position: 'absolute', bottom: '5%', left: '50%',
          transform: `translateX(-50%) translateY(${forkY * 0.3}px) rotate(${forkRotate * 0.5}deg) scaleX(0.5)`,
          fontSize: '30px', opacity: 0.3,
        }}>
          🍴
        </div>

        {/* Cat - close up, judging stare */}
        <div style={{
          position: 'absolute', bottom: '35%', right: '10%',
          transform: `translateY(${pawReach * -20}px)`,
          width: '200px', height: '200px',
        }}>
          {/* Cat body */}
          <div style={{
            width: '160px', height: '100px', background: '#0d0d14',
            borderRadius: '80px / 50px', position: 'absolute', bottom: 0, left: '50%',
            transform: 'translateX(-50%)', boxShadow: 'inset -5px 0 15px rgba(0,0,0,0.5)',
          }} />

          {/* Chest patch */}
          <div style={{
            position: 'absolute', bottom: '15px', left: '50%', transform: 'translateX(-50%)',
            width: '30px', height: '20px', background: '#fafaf2',
            clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
          }} />

          {/* Head */}
          <div style={{
            position: 'absolute', bottom: '90px', left: '50%', transform: 'translateX(-50%)',
            width: '130px', height: '120px', background: '#0d0d14',
            borderRadius: '65px 65px 55px 55px', position: 'relative',
          }}>
            {/* Ears */}
            <div style={{
              position: 'absolute', top: '-25px', left: '50%', transform: 'translateX(-50%)',
              width: '130px', height: '40px', display: 'flex', justifyContent: 'space-between', padding: '0 10px',
            }}>
              <div style={{ width: '30px', height: '40px', background: '#0d0d14', clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}>
                <div style={{ width: '18px', height: '28px', background: '#f299a6', clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)', margin: '4px auto' }} />
              </div>
              <div style={{ width: '30px', height: '40px', background: '#0d0d14', clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}>
                <div style={{ width: '18px', height: '28px', background: '#f299a6', clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)', margin: '4px auto' }} />
              </div>
            </div>

            {/* Face mask */}
            <div style={{
              position: 'absolute', top: '5px', left: '50%', transform: 'translateX(-50%)',
              width: '110px', height: '95px', background: '#fafaf2', borderRadius: '55px 55px 50px 50px',
            }} />

            {/* Eyes - HETEROCHROMIA, intense stare */}
            <div style={{
              position: 'absolute', top: '20px', left: '50%', transform: 'translateX(-50%)',
              width: '100px', height: '50px', display: 'flex', justifyContent: 'space-between',
            }}>
              {/* Left - Green */}
              <div className="eye" style={{
                width: '40px', height: '45px', background: '#2e7d32', borderRadius: '50% 50% 45% 50%',
                position: 'relative', boxShadow: 'inset -3px -3px 8px rgba(0,0,0,0.4)',
                transform: `scaleY(${1.2 + stareIntensity * 0.3})`, transformOrigin: 'center',
              }}>
                <div className="pupil" style={{
                  width: '16px', height: '24px', background: '#000', borderRadius: '50%',
                  position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                }} />
                <div className="cornea" style={{
                  position: 'absolute', top: '4px', left: '6px', width: '10px', height: '10px',
                  background: 'rgba(255,255,255,0.7)', borderRadius: '50%',
                }} />
              </div>

              {/* Right - Blue */}
              <div className="eye" style={{
                width: '40px', height: '45px', background: '#1565c0', borderRadius: '50% 50% 45% 50%',
                position: 'relative', boxShadow: 'inset -3px -3px 8px rgba(0,0,0,0.4)',
                transform: `scaleY(${1.2 + stareIntensity * 0.3})`, transformOrigin: 'center',
              }}>
                <div className="pupil" style={{
                  width: '16px', height: '24px', background: '#000', borderRadius: '50%',
                  position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                }} />
                <div className="cornea" style={{
                  position: 'absolute', top: '4px', left: '6px', width: '10px', height: '10px',
                  background: 'rgba(255,255,255,0.7)', borderRadius: '50%',
                }} />
              </div>
            </div>

            {/* Nose */}
            <div style={{
              position: 'absolute', top: '70px', left: '50%', transform: 'translateX(-50%)',
              width: '12px', height: '8px', background: '#f299a6', borderRadius: '6px 6px 3px 3px',
            }} />

            {/* Whiskers */}
            <div style={{
              position: 'absolute', top: '65px', left: '50%', transform: 'translateX(-50%)',
              width: '140px', height: '25px', display: 'flex', justifyContent: 'space-between',
            }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'flex-end', paddingRight: '8px' }}>
                <div style={{ width: '45px', height: '1px', background: '#0d0d14', transform: 'rotate(-20deg)', transformOrigin: 'right center' }} />
                <div style={{ width: '50px', height: '1px', background: '#0d0d14' }} />
                <div style={{ width: '45px', height: '1px', background: '#0d0d14', transform: 'rotate(20deg)', transformOrigin: 'right center' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'flex-start', paddingLeft: '8px' }}>
                <div style={{ width: '45px', height: '1px', background: '#0d0d14', transform: 'rotate(20deg)', transformOrigin: 'left center' }} />
                <div style={{ width: '50px', height: '1px', background: '#0d0d14' }} />
                <div style={{ width: '45px', height: '1px', background: '#0d0d14', transform: 'rotate(-20deg)', transformOrigin: 'left center' }} />
              </div>
            </div>
          </div>

          {/* Paw reaching out */}
          <div style={{
            position: 'absolute', bottom: '100px', right: '-40px',
            width: '50px', height: '30px', background: '#0d0d14',
            borderRadius: '25px 25px 15px 15px',
            transform: `translateX(${pawReach * 40}px) rotate(${pawReach * -20}deg)`,
            transformOrigin: 'right center',
          }}>
            {/* Paw pads */}
            <div style={{
              position: 'absolute', bottom: '2px', left: '50%', transform: 'translateX(-50%)',
              display: 'flex', gap: '4px',
            }}>
              {[1,2,3,4].map(i => (
                <div key={i} style={{ width: '6px', height: '6px', background: '#f299a6', borderRadius: '50%' }} />
              ))}
            </div>
          </div>

          {/* Tail */}
          <div style={{
            position: 'absolute', bottom: '10px', right: '-30px',
            width: '20px', height: '80px', background: '#0d0d14',
            borderRadius: '10px', transform: 'rotate(30deg)',
            transformOrigin: 'bottom center',
          }} />

          {/* Collar with bell */}
          <div style={{
            position: 'absolute', bottom: '95px', left: '50%', transform: 'translateX(-50%)',
            width: '80px', height: '15px', background: 'linear-gradient(180deg, #d4a843, #b8923a)',
            borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{
              width: '14px', height: '14px', background: '#f2d94d', borderRadius: '50%',
              boxShadow: '0 2px 5px rgba(0,0,0,0.3), inset 0 -2px 5px rgba(255,255,255,0.3)',
              animation: 'bellSwing 0.3s ease-in-out infinite alternate',
            }} />
          </div>
        </div>

        {/* "BOOP" text effect */}
        <div style={{
          position: 'absolute', bottom: '45%', left: '50%', transform: 'translateX(-50%)',
          fontFamily: "'DM Serif Display', serif", fontSize: '48px',
          color: '#d4a843', textShadow: '0 0 30px rgba(212,168,67,0.8)',
          opacity: interpolate(p, [0.4, 0.6, 1], [0, 1, 0]),
          animation: 'boopPop 0.3s ease-out',
        }}>
          בּוּפּ
        </div>

        <style jsx>{`
          @keyframes bellSwing {
            0% { transform: rotate(-15deg); }
            100% { transform: rotate(15deg); }
          }
          @keyframes boopPop {
            0% { transform: translateX(-50%) scale(0); opacity: 0; }
            50% { transform: translateX(-50%) scale(1.3); }
            100% { transform: translateX(-50%) scale(1); opacity: 1; }
          }
        `}</style>
      </div>
    </div>
  );
};