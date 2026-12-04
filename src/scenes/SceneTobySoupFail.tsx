import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { isActive, progress } from '../data/episode1_data';

export const SceneTobySoupFail: React.FC<{ frame: number }> = ({ frame }) => {
  const currentFrame = useCurrentFrame();

  // Frames 1530-1650
  const active = isActive(currentFrame, 1530, 1650);
  if (!active) return null;

  const p = progress(currentFrame, 1530, 1650);
  const fadeIn = interpolate(p, [0, 0.1], [0, 1]);
  const fadeOut = interpolate(p, [0.9, 1], [1, 0]);
  const opacity = fadeIn * fadeOut;

  // Soup fail animation
  const spoonStruggle = Math.sin(currentFrame * 0.8) * 20;
  const soupSpill = interpolate(p, [0.3, 0.7], [0, 1]);
  const miraHandsSpoon = interpolate(p, [0.5, 1], [0, 1]);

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

        {/* Soup bowl */}
        <div style={{
          position: 'absolute', bottom: '20%', left: '50%', transform: 'translateX(-50%)',
          width: '180px', height: '180px',
          background: '#fdf6e3', borderRadius: '50%',
          border: '5px solid #e8dcc8', boxShadow: '0 8px 30px rgba(0,0,0,0.3)',
          overflow: 'hidden',
        }}>
          {/* Soup */}
          <div style={{
            width: '100%', height: '60%', background: '#ffcc80',
            borderRadius: '0 0 90px 90px', marginTop: '40%',
            transform: `translateY(${soupSpill * 30}px)`,
            transition: 'transform 0.3s ease',
          }} />
          {/* Steam */}
          {[...Array(5)].map((_, i) => (
            <div key={i} style={{
              position: 'absolute', bottom: '55%', left: `${25 + i * 15}%`,
              width: '8px', height: '30px', background: 'rgba(255,255,255,0.5)',
              borderRadius: '4px', opacity: 0.6,
              animation: `steam ${1.5 + i * 0.2}s ease-in-out infinite`,
            }} />
          ))}
        </div>

        {/* 4-tine fork trying to eat soup - FAILING */}
        <div style={{
          position: 'absolute', bottom: '35%', left: '50%', transform: `translateX(-50%) translateX(${spoonStruggle}px)`,
          fontSize: '70px',
        }}>
          🍴
        </div>

        {/* Soup droplets flying */}
        {[...Array(8)].map((_, i) => (
          <div key={i} style={{
            position: 'absolute',
            bottom: `${35 + soupSpill * 40}%`, left: `${50 + (i % 2 === 0 ? -1 : 1) * (10 + i * 8)}%`,
            fontSize: '24px', opacity: soupSpill,
            animation: `dropletFly ${0.5 + i * 0.1}s ease-out forwards`,
            transformOrigin: 'center',
          }}>
            💧
          </div>
        ))}

        {/* Toby's face - frustrated */}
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

          {/* Eyes - frustrated */}
          <div style={{
            position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)',
            width: '140px', height: '40px', display: 'flex', justifyContent: 'space-between',
          }}>
            <div className="eye" style={{ width: '40px', height: '40px', background: '#fff', borderRadius: '50%', position: 'relative' }}>
              <div className="pupil" style={{ width: '18px', height: '24px', background: '#2c1810', borderRadius: '50%', position: 'absolute', top: '50%', left: 'calc(50% + 3px)', transform: 'translate(-50%, -50%)' }} />
            </div>
            <div className="eye" style={{ width: '40px', height: '40px', background: '#fff', borderRadius: '50%', position: 'relative' }}>
              <div className="pupil" style={{ width: '18px', height: '24px', background: '#2c1810', borderRadius: '50%', position: 'absolute', top: '50%', left: 'calc(50% - 3px)', transform: 'translate(-50%, -50%)' }} />
            </div>
          </div>

          {/* Eyebrows - furrowed */}
          <div style={{ position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)', width: '120px', height: '15px', display: 'flex', justifyContent: 'space-between' }}>
            <div style={{ width: '35px', height: '6px', background: '#bf5933', borderRadius: '3px', transform: 'rotate(20deg)' }} />
            <div style={{ width: '35px', height: '6px', background: '#bf5933', borderRadius: '3px', transform: 'rotate(-20deg)' }} />
          </div>

          {/* Mouth - downturned */}
          <div style={{ position: 'absolute', bottom: '15%', left: '50%', transform: 'translateX(-50%)', width: '50px', height: '20px', border: '4px solid #2c1810', borderBottom: 'none', borderRadius: '25px 25px 0 0', background: 'rgba(196,90,42,0.2)' }} />

          {/* Freckles & band-aids */}
          <div style={{ position: 'absolute', top: '35%', left: '0', right: '0', display: 'flex', justifyContent: 'center', gap: '15px' }}>
            <div style={{ width: '3px', height: '3px', background: '#bf5933', borderRadius: '50%' }} />
            <div style={{ width: '3px', height: '3px', background: '#bf5933', borderRadius: '50%' }} />
            <div style={{ width: '3px', height: '3px', background: '#bf5933', borderRadius: '50%' }} />
          </div>
          <div style={{ position: 'absolute', top: '5px', left: '50%', transform: 'translateX(-50%)', width: '20px', height: '8px', background: '#fad9cc', borderRadius: '4px' }}>
            <div style={{ width: '12px', height: '4px', background: '#fffff2', margin: '2px auto', borderRadius: '2px' }} />
          </div>
        </div>

        {/* Mira handing spoon - ENTERS FROM RIGHT */}
        <div style={{
          position: 'absolute', bottom: '20%', right: '5%', transform: `translateX(${miraHandsSpoon * -150}px)`,
          width: '150px', height: '100px',
        }}>
          {/* Mira's arm */}
          <div style={{ position: 'absolute', right: '0', bottom: '0', width: '30px', height: '120px', background: '#8c80b3', borderRadius: '15px', transform: 'rotate(-20deg)', transformOrigin: 'top right' }} />
          {/* Spoon */}
          <div style={{ position: 'absolute', right: '15px', bottom: '10px', fontSize: '40px', transform: 'rotate(-45deg)' }}>
            🥄
          </div>
        </div>

        {/* Text: "יש כלים נכונים לכל דבר" */}
        <div style={{ position: 'absolute', top: '15%', left: '50%', transform: 'translateX(-50%)', textAlign: 'center' }}>
          <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '36px', color: '#4d80d9', textShadow: '0 0 20px rgba(77,128,217,0.5)' }}>
            יש כלים נכונים
          </div>
          <div style={{ fontFamily: "'IBM Plex Sans Hebrew', sans-serif", fontSize: '24px', color: '#fdf6e3', marginTop: '8px' }}>
            לכל דבר. אפילו למרק.
          </div>
        </div>

        <style jsx>{`
          @keyframes steam {
            0% { transform: translateY(0) scale(1); opacity: 0.6; }
            100% { transform: translateY(-40px) scale(0.5); opacity: 0; }
          }
          @keyframes dropletFly {
            0% { transform: translate(0, 0) scale(1); opacity: 1; }
            100% { transform: translate(0, 100px) scale(0); opacity: 0; }
          }
        `}</style>
      </div>
    </div>
  );
};