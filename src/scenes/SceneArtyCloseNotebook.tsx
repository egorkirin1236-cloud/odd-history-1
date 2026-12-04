import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { isActive, progress } from '../data/episode1_data';

export const SceneArtyCloseNotebook: React.FC<{ frame: number }> = ({ frame }) => {
  const currentFrame = useCurrentFrame();

  // Frames 1395-1530
  const active = isActive(currentFrame, 1395, 1530);
  if (!active) return null;

  const p = progress(currentFrame, 1395, 1530);
  const fadeIn = interpolate(p, [0, 0.1], [0, 1]);
  const fadeOut = interpolate(p, [0.9, 1], [1, 0]);
  const opacity = fadeIn * fadeOut;

  // Notebook close animation
  const notebookClose = interpolate(p, [0, 0.3], [0, 90]); // degrees
  const wiseNod = Math.sin(currentFrame * 0.15) * 3;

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
          linear-gradient(180deg, #1a2a1a 0%, #0d150d 100%),
          radial-gradient(ellipse at center, rgba(0,150,136,0.15) 0%, transparent 70%)
        `,
        borderRadius: '50%',
        border: '8px solid #004d40',
        boxShadow: '0 0 60px rgba(0,150,136,0.3), inset 0 0 60px rgba(0,0,0,0.5)',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Arty close up */}
        <div style={{
          position: 'absolute', bottom: '20%', left: '50%', transform: 'translateX(-50%)',
          width: '300px', height: '400px',
        }}>
          {/* Body - tweed jacket */}
          <div style={{
            width: '200px', height: '280px',
            background: 'linear-gradient(180deg, #004d40, #00695c)',
            borderRadius: '100px 100px 30px 30px',
            position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)',
            boxShadow: 'inset -8px 0 20px rgba(0,0,0,0.3)',
          }}>
            {/* Elbow patches */}
            <div style={{ position: 'absolute', top: '80px', left: '-20px', width: '40px', height: '60px', background: '#3e2723', borderRadius: '10px', transform: 'rotate(-20deg)' }} />
            <div style={{ position: 'absolute', top: '80px', right: '-20px', width: '40px', height: '60px', background: '#3e2723', borderRadius: '10px', transform: 'rotate(20deg)' }} />
          </div>

          {/* Vest */}
          <div style={{
            position: 'absolute', bottom: '180px', left: '50%', transform: 'translateX(-50%)',
            width: '160px', height: '120px',
            background: 'linear-gradient(180deg, #fdf6e3, #e8dcc8)',
            borderRadius: '20px', clipPath: 'polygon(50% 0%, 100% 20%, 100% 100%, 0% 100%, 0% 20%)',
          }} />

          {/* Head */}
          <div style={{
            position: 'absolute', bottom: '280px', left: '50%', transform: `translateX(-50%) rotateY(${wiseNod}deg)`,
            width: '180px', height: '200px', background: '#ebdabc',
            borderRadius: '90% 90% 80% 80%', position: 'relative',
          }}>
            {/* Hair */}
            <div style={{
              position: 'absolute', top: '-30px', left: '50%', transform: 'translateX(-50%)',
              width: '200px', height: '130px', background: '#fdf6e3',
              borderRadius: '100% 100% 60% 60%', boxShadow: 'inset -8px -8px 20px rgba(0,0,0,0.1)',
            }} />

            {/* Glasses */}
            <div style={{
              position: 'absolute', top: '30px', left: '50%', transform: 'translateX(-50%)',
              width: '160px', height: '60px', display: 'flex', justifyContent: 'space-between',
            }}>
              <div style={{ width: '60px', height: '56px', border: '4px solid #2c1810', borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
              <div style={{ width: '20px', height: '6px', marginTop: '25px', background: '#2c1810', borderRadius: '3px' }} />
              <div style={{ width: '60px', height: '56px', border: '4px solid #2c1810', borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
            </div>

            {/* Eyes - wise, knowing */}
            <div style={{
              position: 'absolute', top: '38px', left: '50%', transform: 'translateX(-50%)',
              width: '140px', height: '30px', display: 'flex', justifyContent: 'space-between',
            }}>
              <div style={{ width: '30px', height: '28px', background: '#fff', borderRadius: '50%', position: 'relative' }}>
                <div style={{ width: '14px', height: '18px', background: '#2c1810', borderRadius: '50%', position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
              </div>
              <div style={{ width: '30px', height: '28px', background: '#fff', borderRadius: '50%', position: 'relative' }}>
                <div style={{ width: '14px', height: '18px', background: '#2c1810', borderRadius: '50%', position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
              </div>
            </div>

            {/* Eyebrows - raised knowingly */}
            <div style={{
              position: 'absolute', top: '12px', left: '50%', transform: 'translateX(-50%)',
              width: '140px', height: '20px', display: 'flex', justifyContent: 'space-between',
            }}>
              <div style={{ width: '40px', height: '6px', background: '#fff', borderRadius: '3px', transform: 'rotate(-15deg)' }} />
              <div style={{ width: '40px', height: '6px', background: '#fff', borderRadius: '3px', transform: 'rotate(15deg)' }} />
            </div>

            {/* Mustache */}
            <div style={{
              position: 'absolute', top: '95px', left: '50%', transform: 'translateX(-50%)',
              width: '90px', height: '18px', background: '#fff', borderRadius: '9px',
              boxShadow: '0 3px 8px rgba(0,0,0,0.1)',
            }} />

            {/* Smile - subtle, wise */}
            <div style={{
              position: 'absolute', bottom: '30px', left: '50%', transform: 'translateX(-50%)',
              width: '100px', height: '40px',
              border: '4px solid #2c1810', borderTop: 'none',
              borderRadius: '0 0 50px 50px',
              background: 'rgba(44,24,16,0.1)',
            }} />
          </div>

          {/* Notebook - CLOSING */}
          <div style={{
            position: 'absolute', bottom: '200px', right: '-60px',
            width: '60px', height: '80px', background: '#261a0e', borderRadius: '6px',
            transform: `rotateX(${notebookClose}deg) rotateY(-15deg)`,
            transformOrigin: 'center right',
            boxShadow: '4px 4px 20px rgba(0,0,0,0.4)',
            transition: 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          }}>
            <div style={{ width: '100%', height: '4px', background: '#d4a843', marginTop: '12px' }} />
            <div style={{ width: '80%', height: '2px', background: 'rgba(212,168,67,0.3)', margin: '8px auto' }} />
            <div style={{ width: '60%', height: '2px', background: 'rgba(212,168,67,0.3)', margin: '8px auto' }} />
            <div style={{ width: '40%', height: '2px', background: 'rgba(212,168,67,0.3)', margin: '8px auto' }} />
          </div>

          {/* Pen */}
          <div style={{
            position: 'absolute', bottom: '220px', right: '-70px',
            width: '8px', height: '35px',
            background: 'linear-gradient(180deg, #d4a843, #b8923a)',
            borderRadius: '4px', transform: 'rotate(-30deg)',
          }} />

          {/* Cane */}
          <div style={{
            position: 'absolute', bottom: '0', left: '-80px',
            width: '16px', height: '350px',
            background: 'linear-gradient(180deg, #5d4037, #4e342e)',
            borderRadius: '8px',
            transform: 'rotate(-15deg)', transformOrigin: 'bottom center',
          }}>
            <div style={{
              position: 'absolute', top: '-40px', left: '50%', transform: 'translateX(-50%)',
              width: '50px', height: '50px', border: '5px solid #d4a843', borderRadius: '50%',
              clipPath: 'polygon(50% 0%, 100% 0%, 100% 50%, 50% 50%, 50% 100%, 0% 100%, 0% 50%, 50% 50%)',
            }} />
          </div>
        </div>

        {/* Sparkles of wisdom */}
        {[...Array(6)].map((_, i) => (
          <div key={i} style={{
            position: 'absolute',
            top: `${20 + Math.sin(currentFrame * 0.03 + i) * 15}%`,
            left: `${20 + Math.cos(currentFrame * 0.03 + i) * 20}%`,
            fontSize: '28px', opacity: 0.8,
            animation: `wisdomSparkle ${2 + i * 0.3}s ease-in-out infinite`,
          }}>
            ✨
          </div>
        ))}

        <style jsx>{`
          @keyframes wisdomSparkle {
            0%, 100% { transform: scale(1) rotate(0deg); opacity: 0.5; }
            50% { transform: scale(1.5) rotate(180deg); opacity: 1; }
          }
        `}</style>
      </div>
    </div>
  );
};