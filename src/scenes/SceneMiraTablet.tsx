import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { isActive, progress } from '../data/episode1_data';

export const SceneMiraTablet: React.FC<{ frame: number }> = ({ frame }) => {
  const currentFrame = useCurrentFrame();

  // Frames 510-630
  const active = isActive(currentFrame, 510, 630);
  if (!active) return null;

  const p = progress(currentFrame, 510, 630);
  const fadeIn = interpolate(p, [0, 0.1], [0, 1]);
  const fadeOut = interpolate(p, [0.9, 1], [1, 0]);
  const opacity = fadeIn * fadeOut;

  // Tablet content animation
  const contentSlide = interpolate(p, [0, 0.2, 0.8, 1], [-50, 0, 0, 50]);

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
      {/* Mira's tablet close-up */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '500px', height: '350px',
        background: '#1a1a2e', borderRadius: '16px',
        border: '4px solid #3f51b5',
        boxShadow: '0 0 40px rgba(63,81,181,0.4), 0 0 80px rgba(63,81,181,0.2)',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Screen glow */}
        <div style={{
          position: 'absolute', top: '10px', left: '10px', right: '10px', bottom: '10px',
          background: 'rgba(77,128,217,0.1)', borderRadius: '10px',
          animation: 'screenPulse 2s ease-in-out infinite',
        }} />

        {/* Content */}
        <div style={{
          position: 'absolute', top: '20px', left: '20px', right: '20px', bottom: '20px',
          padding: '20px', boxSizing: 'border-box',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          transform: `translateX(${contentSlide}px)`,
          transition: 'transform 0.3s ease',
        }}>
          {/* Tang Dynasty header */}
          <div style={{
            fontFamily: "'DM Serif Display', serif", fontSize: '36px',
            color: '#4d80d9', textAlign: 'center', marginBottom: '20px',
            textShadow: '0 0 20px rgba(77,128,217,0.5)',
          }}>
            שושלת טאנג • 618-907 לספירה
          </div>

          {/* Artifacts */}
          <div style={{
            display: 'flex', gap: '30px', justifyContent: 'center', flexWrap: 'wrap',
          }}>
            {/* Chopsticks */}
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '60px', marginBottom: '10px' }}>🥢</div>
              <div style={{
                fontFamily: "'IBM Plex Sans Hebrew', sans-serif", fontSize: '18px',
                color: '#fdf6e3',
              }}>
                מקלות אכילה<br/>3000+ שנה
              </div>
            </div>

            {/* Bronze fork */}
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '60px', marginBottom: '10px' }}>🍴</div>
              <div style={{
                fontFamily: "'IBM Plex Sans Hebrew', sans-serif", fontSize: '18px',
                color: '#fdf6e3',
              }}>
                מזלגות ברונזה<br/>קברי שאנג
              </div>
            </div>
          </div>

          {/* Source citation */}
          <div style={{
            marginTop: '30px', paddingTop: '20px', borderTop: '1px solid rgba(77,128,217,0.3)',
            width: '100%', textAlign: 'center',
          }}>
            <div style={{
              fontFamily: "'IBM Plex Sans Hebrew', sans-serif", fontSize: '14px',
              color: 'rgba(253,246,227,0.6)', lineHeight: 1.6,
            }}>
              מקור: כתבי חפירות שאנג • מוזיאון שנחאי
            </div>
          </div>
        </div>

        {/* Glowing border animation */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          border: '2px solid transparent', borderRadius: '16px',
          background: 'linear-gradient(45deg, #4d80d9, #009688, #d4a843, #4d80d9) border-box',
          '-webkit-mask': 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
          '-webkit-mask-composite': 'xor',
          maskComposite: 'exclude',
          animation: 'borderRotate 4s linear infinite',
        }} />

        <style jsx>{`
          @keyframes screenPulse {
            0%, 100% { opacity: 0.1; }
            50% { opacity: 0.2; }
          }
          @keyframes borderRotate {
            0% { background-position: 0% 50%; }
            100% { background-position: 100% 50%; }
          }
        `}</style>
      </div>

      {/* Floating particles around tablet */}
      {[...Array(15)].map((_, i) => (
        <div key={i} style={{
          position: 'absolute',
          top: `${30 + Math.sin(currentFrame * 0.02 + i) * 20}%`,
          left: `${30 + Math.cos(currentFrame * 0.02 + i) * 20}%`,
          fontSize: '20px', opacity: 0.6,
          animation: `floatParticle ${3 + i * 0.2}s ease-in-out infinite`,
        }}>
          ✨
        </div>
      ))}

      <style jsx>{`
        @keyframes floatParticle {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.6; }
          50% { transform: translate(20px, -20px) scale(1.3); opacity: 1; }
        }
      `}</style>
    </div>
  );
};