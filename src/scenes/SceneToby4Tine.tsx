import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { isActive, progress } from '../data/episode1_data';

export const SceneToby4Tine: React.FC<{ frame: number }> = ({ frame }) => {
  const currentFrame = useCurrentFrame();

  // Frames 1050-1140
  const active = isActive(currentFrame, 1050, 1140);
  if (!active) return null;

  const p = progress(currentFrame, 1050, 1140);
  const fadeIn = interpolate(p, [0, 0.1], [0, 1]);
  const fadeOut = interpolate(p, [0.9, 1], [1, 0]);
  const opacity = fadeIn * fadeOut;

  // Victory animation
  const successScale = interpolate(p, [0, 0.3, 1], [0.5, 1.2, 1]);
  const celebration = interpolate(p, [0.4, 1], [0, 1]);
  const forgotToChew = interpolate(p, [0.8, 1], [0, 1]);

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
          linear-gradient(180deg, #1a2d1a 0%, #0d1d0d 100%),
          radial-gradient(ellipse at center, rgba(168,224,77,0.2) 0%, transparent 60%)
        `,
        borderRadius: '50%',
        border: '8px solid #004d40',
        boxShadow: '0 0 60px rgba(168,224,77,0.3), inset 0 0 60px rgba(0,0,0,0.4)',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Kitchen counter */}
        <div style={{
          position: 'absolute', bottom: '0', left: 0, right: 0, height: '30%',
          background: 'linear-gradient(180deg, #4d4033, #3e2723)',
          borderTop: '4px solid #a8e04d',
        }} />

        {/* Spaghetti plate - clean twirl */}
        <div style={{
          position: 'absolute', bottom: '20%', left: '50%', transform: 'translateX(-50%)',
          width: '200px', height: '200px',
          background: '#fdf6e3', borderRadius: '50%',
          border: '6px solid #e8dcc8', boxShadow: '0 8px 30px rgba(0,0,0,0.3)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        }}>
          <div className="spaghetti" style={{ width: '150px', height: '100px', position: 'relative' }}>
            {/* Perfect twirls */}
            {[...Array(8)].map((_, i) => (
              <div key={i} style={{
                position: 'absolute',
                left: `${40 + Math.cos(i * 0.8) * 35}px`,
                top: `${40 + Math.sin(i * 0.8) * 35}px`,
                width: '30px', height: '30px',
                border: '5px solid #e6a860', borderRadius: '50%',
                transform: `rotate(${i * 45}deg)`,
                opacity: 0.9,
              }} />
            ))}
          </div>
        </div>

        {/* 4-tine fork - VICTORY */}
        <div style={{
          position: 'absolute', bottom: '35%', left: '50%', transform: `translateX(-50%) scale(${successScale})`,
          fontSize: '120px', filter: 'drop-shadow(0 0 30px #a8e04d)',
          animation: 'victoryFloat 1s ease-in-out infinite',
        }}>
          🍴
        </div>

        {/* Toby's face - VICTORY then "oops" */}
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

          {/* Eyes - wide with joy then realization */}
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
                position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
              }} />
              <div className="sparkle" style={{
                position: 'absolute', top: '6px', left: '8px', width: '8px', height: '8px',
                background: '#fff', borderRadius: '50%', opacity: celebration,
              }} />
            </div>
            <div className="eye" style={{
              width: '40px', height: '40px', background: '#fff', borderRadius: '50%',
              position: 'relative', boxShadow: 'inset -2px -2px 6px rgba(0,0,0,0.1)',
            }}>
              <div className="pupil" style={{
                width: '18px', height: '24px', background: '#2c1810', borderRadius: '50%',
                position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
              }} />
              <div className="sparkle" style={{
                position: 'absolute', top: '6px', left: '8px', width: '8px', height: '8px',
                background: '#fff', borderRadius: '50%', opacity: celebration,
              }} />
            </div>
          </div>

          {/* Mouth - big grin then "oops" */}
          <div style={{
            position: 'absolute', bottom: '15%', left: '50%', transform: 'translateX(-50%)',
            width: '60px', height: '30px',
            border: `4px solid #2c1810`, borderTop: 'none',
            borderRadius: `0 0 ${30 + celebration * 20}px ${30 + celebration * 20}px`,
            background: 'linear-gradient(180deg, transparent, rgba(168,224,77,0.3))',
            transition: 'all 0.3s ease',
          }} />

          {/* Tongue sticking out at end */}
          {forgotToChew > 0.5 && (
            <div style={{
              position: 'absolute', bottom: '10%', left: '50%', transform: 'translateX(-50%)',
              width: '16px', height: '12px', background: '#ff8a8a', borderRadius: '0 0 8px 8px',
              animation: 'tongueOut 0.5s ease-in-out infinite alternate',
            }} />
          )}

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

        {/* Celebration particles */}
        {[...Array(12)].map((_, i) => (
          <div key={i} style={{
            position: 'absolute',
            bottom: '35%', left: '50%', transform: 'translateX(-50%)',
            width: '12px', height: '12px', borderRadius: '50%',
            background: ['#a8e04d', '#d4a843', '#009688', '#ff6b6b'][i % 4],
            opacity: celebration,
            animation: `confetti ${1 + i * 0.1}s ease-out forwards`,
            transformOrigin: 'center',
          }} />
        ))}

        {/* Text: "ארבע! ארבע זה הקסם!" then "אאוץ, שכחתי ללעוס" */}
        <div style={{
          position: 'absolute', top: '15%', left: '50%', transform: 'translateX(-50%)',
          textAlign: 'center',
        }}>
          <div style={{
            fontFamily: "'DM Serif Display', serif", fontSize: '36px',
            color: '#a8e04d', textShadow: '0 0 20px rgba(168,224,77,0.5)',
            opacity: celebration,
          }}>
            ארבע! ארבע זה הקסם!
          </div>
          <div style={{
            fontFamily: "'IBM Plex Sans Hebrew', sans-serif", fontSize: '24px',
            color: '#ff6b6b', marginTop: '8px', opacity: forgotToChew,
          }}>
            — אאוץ, שכחתי ללעוס.
          </div>
        </div>

        <style jsx>{`
          @keyframes victoryFloat {
            0%, 100% { transform: translateX(-50%) scale(1) translateY(0); }
            50% { transform: translateX(-50%) scale(1) translateY(-10px); }
          }
          @keyframes confetti {
            0% { transform: translate(-50%, 0) rotate(0deg) scale(1); opacity: 1; }
            100% { transform: translate(-50%, -200px) rotate(720deg) scale(0); opacity: 0; }
          }
          @keyframes tongueOut {
            0% { transform: translateX(-50%) translateY(0); }
            100% { transform: translateX(-50%) translateY(8px); }
          }
        `}</style>
      </div>
    </div>
  );
};