import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { isActive, progress } from '../data/episode1_data';

export const SceneTimelineGraphic: React.FC<{ frame: number }> = ({ frame }) => {
  const currentFrame = useCurrentFrame();

  // Frames 630-750
  const active = isActive(currentFrame, 630, 750);
  if (!active) return null;

  const p = progress(currentFrame, 630, 750);
  const fadeIn = interpolate(p, [0, 0.1], [0, 1]);
  const fadeOut = interpolate(p, [0.9, 1], [1, 0]);
  const opacity = fadeIn * fadeOut;

  // Timeline growth animation
  const chinaLength = interpolate(p, [0, 0.5], [0, 1]);
  const europeLength = interpolate(p, [0.3, 0.8], [0, 1]);
  const gapLabel = interpolate(p, [0.5, 1], [0, 1]);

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
        position: 'relative', overflow: 'hidden', padding: '40px',
        boxSizing: 'border-box',
      }}>
        {/* Title */}
        <div style={{
          position: 'absolute', top: '20px', left: '50%', transform: 'translateX(-50%)',
          fontFamily: "'DM Serif Display', serif", fontSize: '32px',
          color: '#4d80d9', textAlign: 'center', textShadow: '0 0 20px rgba(77,128,217,0.5)',
        }}>
          ציר זמן: מזרח מול מערב
        </div>

        {/* China Timeline */}
        <div style={{
          marginTop: '80px', display: 'flex', flexDirection: 'column', gap: '20px',
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '20px',
          }}>
            <div style={{
              fontFamily: "'IBM Plex Sans Hebrew', sans-serif", fontSize: '20px',
              color: '#4d80d9', minWidth: '120px', textAlign: 'right',
            }}>
              סין 🇨🇳
            </div>
            <div style={{ flex: 1, height: '30px', position: 'relative' }}>
              <div style={{
                position: 'absolute', top: 0, bottom: 0, left: 0,
                width: `${chinaLength * 100}%`,
                background: 'linear-gradient(90deg, #3f51b5, #4d80d9, #009688)',
                borderRadius: '15px', boxShadow: '0 0 20px rgba(63,81,181,0.5)',
                animation: 'growLeft 1s ease-out',
              }} />
              {/* Markers */}
              <div style={{
                position: 'absolute', top: '50%', left: '5%', transform: 'translate(-50%, -50%)',
                fontSize: '20px',
              }}>🥢</div>
              <div style={{
                position: 'absolute', top: '50%', left: '25%', transform: 'translate(-50%, -50%)',
                fontSize: '20px',
              }}>🍴</div>
              <div style={{
                position: 'absolute', top: '50%', left: '95%', transform: 'translate(-50%, -50%)',
                fontSize: '20px',
              }}>📜</div>
            </div>
            <div style={{
              fontFamily: "'IBM Plex Sans Hebrew', sans-serif", fontSize: '16px',
              color: 'rgba(253,246,227,0.7)', minWidth: '150px',
            }}>
              3000 לפנה"ס — הווה
            </div>
          </div>

          {/* Gap indicator */}
          <div style={{
            display: 'flex', justifyContent: 'center', marginTop: '10px', opacity: gapLabel,
          }}>
            <div style={{
              background: 'rgba(255,107,107,0.2)', border: '2px dashed #ff6b6b',
              borderRadius: '8px', padding: '8px 20px',
              fontFamily: "'IBM Plex Sans Hebrew', sans-serif", fontSize: '18px',
              color: '#ff6b6b', textAlign: 'center',
            }}>
              פער: ~2,500 שנה ⏳
            </div>
          </div>

          {/* Europe Timeline */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '20px',
          }}>
            <div style={{
              fontFamily: "'IBM Plex Sans Hebrew', sans-serif", fontSize: '20px',
              color: '#d4a843', minWidth: '120px', textAlign: 'right',
            }}>
              אירופה 🇪🇺
            </div>
            <div style={{ flex: 1, height: '30px', position: 'relative' }}>
              <div style={{
                position: 'absolute', top: 0, bottom: 0, left: 0,
                width: `${europeLength * 100}%`,
                background: 'linear-gradient(90deg, #5d4037, #d4a843, #fdf6e3)',
                borderRadius: '15px', boxShadow: '0 0 20px rgba(212,168,67,0.5)',
                animation: 'growLeft 1s ease-out 0.3s both',
              }} />
              {/* Markers */}
              <div style={{
                position: 'absolute', top: '50%', left: '5%', transform: 'translate(-50%, -50%)',
                fontSize: '20px',
              }}>🍴</div>
              <div style={{
                position: 'absolute', top: '50%', left: '40%', transform: 'translate(-50%, -50%)',
                fontSize: '20px',
              }}>👑</div>
              <div style={{
                position: 'absolute', top: '50%', left: '95%', transform: 'translate(-50%, -50%)',
                fontSize: '20px',
              }}>🍽️
            </div>
            <div style={{
              fontFamily: "'IBM Plex Sans Hebrew', sans-serif", fontSize: '16px',
              color: 'rgba(253,246,227,0.7)', minWidth: '150px',
            }}>
              1004 לספירה — הווה
            </div>
          </div>
        </div>

        {/* Key insight */}
        <div style={{
          position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)',
          textAlign: 'center', opacity: gapLabel,
        }}>
          <div style={{
            fontFamily: "'DM Serif Display', serif", fontSize: '28px',
            color: '#d4a843', textShadow: '0 0 20px rgba(212,168,67,0.5)',
            marginBottom: '10px',
          }}>
            אירופה לא המציאה את המזלג — היא אימצה אותו באיחור אופנתי
          </div>
          <div style={{
            fontFamily: "'IBM Plex Sans Hebrew', sans-serif", fontSize: '18px',
            color: 'rgba(253,246,227,0.7)',
          }}>
            2,500 שנות עיכוב
          </div>
        </div>

        <style jsx>{`
          @keyframes growLeft {
            from { width: 0%; }
            to { width: 100%; }
          }
        `}</style>
      </div>
    </div>
  );
};