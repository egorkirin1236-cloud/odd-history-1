import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { TOTAL_FRAMES, CHARACTER_POSITIONS, isActive, progress } from '../data/episode1_data';

export const CharacterMira: React.FC<{ frame: number }> = ({ frame }) => {
  const currentFrame = useCurrentFrame();

  const basePos = CHARACTER_POSITIONS.mira;

  // Breathing
  const breatheY = spring(currentFrame * 0.055, { stiffness: 50, damping: 20 }) * 0.02;

  // Speaking
  const isSpeaking = isActive(currentFrame, 510, 810) ||
                     isActive(currentFrame, 1260, 1350);

  const headTurn = isSpeaking
    ? Math.sin(currentFrame * 0.12) * 0.1
    : 0;

  // Tablet glow pulse
  const tabletGlow = isSpeaking
    ? 0.7 + Math.sin(currentFrame * 0.2) * 0.3
    : 0.3;

  // Typing motion
  const typingX = isActive(currentFrame, 510, 810) && !isSpeaking
    ? Math.sin(currentFrame * 0.15) * 15
    : 0;

  return (
    <div
      style={{
        position: 'absolute',
        transform: `translate3d(${basePos[0] * 100 + typingX}px, ${(basePos[1] + breatheY) * 100}px, ${basePos[2] * 100}px) rotateY(${headTurn}rad)`,
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Body */}
      <div className="mira-body" style={{
        width: '60px', height: '340px',
        background: 'linear-gradient(180deg, #8c80b3, #7986cb)',
        borderRadius: '30px',
        position: 'absolute',
        bottom: '0', left: '50%', transform: 'translateX(-50%)',
        boxShadow: 'inset -4px 0 8px rgba(0,0,0,0.2), inset 4px 0 8px rgba(255,255,255,0.1)',
      }}>
        {/* Sweater texture lines */}
        {[...Array(8)].map((_, i) => (
          <div key={i} style={{
            position: 'absolute', left: '0', right: '0', height: '1px',
            top: `${20 + i * 40}px`, background: 'rgba(255,255,255,0.08)',
          }} />
        ))}
      </div>

      {/* Head */}
      <div className="mira-head" style={{
        position: 'absolute', bottom: '340px', left: '50%', transform: 'translateX(-50%)',
        width: '100px', height: '120px',
        background: '#e0d1c7', borderRadius: '50% 50% 45% 45%',
        position: 'relative',
      }}>
        {/* Hair base */}
        <div className="mira-hair-base" style={{
          position: 'absolute', top: '-15px', left: '50%', transform: 'translateX(-50%)',
          width: '110px', height: '90px',
          background: '#1a1a2e', borderRadius: '55% 55% 40% 40%',
        }} />

        {/* Ponytail */}
        <div className="mira-ponytail" style={{
          position: 'absolute', top: '30px', right: '-25px',
          width: '20px', height: '100px',
          background: '#1a1a2e', borderRadius: '10px',
          transform: 'rotate(15deg)',
          boxShadow: 'inset -2px 0 5px rgba(0,0,0,0.3)',
        }}>
          {/* Hair strands */}
          {[...Array(4)].map((_, i) => (
            <div key={i} style={{
              position: 'absolute', left: '0', right: '0', height: '2px',
              top: `${10 + i * 25}px`, background: '#3f4d8c',
              borderRadius: '1px',
            }} />
          ))}
        </div>

        {/* Glasses on head */}
        <div className="mira-glasses" style={{
          position: 'absolute', top: '-5px', left: '50%', transform: 'translateX(-50%)',
          width: '85px', height: '30px', display: 'flex', justifyContent: 'space-between',
        }}>
          <div className="lens left" style={{
            width: '32px', height: '26px', border: '2px solid #3f51b5',
            borderRadius: '4px', background: 'rgba(63,81,181,0.1)',
          }} />
          <div className="bridge" style={{
            width: '10px', height: '3px', marginTop: '11px',
            background: '#3f51b5', borderRadius: '1.5px',
          }} />
          <div className="lens right" style={{
            width: '32px', height: '26px', border: '2px solid #3f51b5',
            borderRadius: '4px', background: 'rgba(63,81,181,0.1)',
          }} />
        </div>

        {/* Temple arms */}
        <div className="mira-temple left" style={{
          position: 'absolute', top: '5px', left: '-15px',
          width: '20px', height: '2px', background: '#3f51b5',
          transform: 'rotate(-25deg)', transformOrigin: 'right center',
        }} />
        <div className="mira-temple right" style={{
          position: 'absolute', top: '5px', right: '-15px',
          width: '20px', height: '2px', background: '#3f51b5',
          transform: 'rotate(25deg)', transformOrigin: 'left center',
        }} />

        {/* Eyes */}
        <div className="mira-eyes" style={{
          position: 'absolute', top: '22px', left: '50%', transform: 'translateX(-50%)',
          width: '80px', height: '18px', display: 'flex', justifyContent: 'space-between',
        }}>
          <div className="eye left" style={{
            width: '16px', height: '16px', background: '#fff', borderRadius: '50%',
            position: 'relative', boxShadow: 'inset -2px -2px 4px rgba(0,0,0,0.1)',
          }}>
            <div className="pupil" style={{
              width: '7px', height: '9px', background: '#1a1a2e', borderRadius: '50%',
              position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            }} />
          </div>
          <div className="eye right" style={{
            width: '16px', height: '16px', background: '#fff', borderRadius: '50%',
            position: 'relative', boxShadow: 'inset -2px -2px 4px rgba(0,0,0,0.1)',
          }}>
            <div className="pupil" style={{
              width: '7px', height: '9px', background: '#1a1a2e', borderRadius: '50%',
              position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            }} />
          </div>
        </div>

        {/* Eyebrows - sharp */}
        <div className="mira-brows" style={{
          position: 'absolute', top: '10px', left: '50%', transform: 'translateX(-50%)',
          width: '75px', height: '10px', display: 'flex', justifyContent: 'space-between',
        }}>
          <div className="brow left" style={{
            width: '24px', height: '3px', background: '#1a1a2e', borderRadius: '2px',
            transform: `rotate(-15deg) translateY(${isSpeaking ? Math.sin(currentFrame * 0.2) * 2 : 0}px)`,
          }} />
          <div className="brow right" style={{
            width: '24px', height: '3px', background: '#1a1a2e', borderRadius: '2px',
            transform: `rotate(15deg) translateY(${isSpeaking ? Math.sin(currentFrame * 0.2) * 2 : 0}px)`,
          }} />
        </div>
      </div>

      {/* Tablet */}
      <div className="mira-tablet" style={{
        position: 'absolute', bottom: '200px', left: '-80px',
        width: '100px', height: '70px',
        background: '#1a1a2e', borderRadius: '8px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
        transform: 'rotateY(-20deg) rotateX(-10deg)',
        position: 'relative',
      }}>
        {/* Screen */}
        <div className="mira-screen" style={{
          position: 'absolute', top: '5px', left: '50%', transform: 'translateX(-50%)',
          width: '90px', height: '60px',
          background: `rgba(77,128,217,${tabletGlow})`,
          borderRadius: '4px',
          boxShadow: `inset 0 0 20px rgba(77,128,217,${tabletGlow}), 0 0 30px rgba(77,128,217,${tabletGlow * 0.5})`,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          padding: '8px', boxSizing: 'border-box',
        }}>
          {isActive(currentFrame, 510, 630) && (
            <div style={{ color: '#fff', fontSize: '10px', fontWeight: 'bold', textAlign: 'center', lineHeight: 1.3 }}>
              Tang Dynasty<br/>618-907 CE
            </div>
          )}
          {isActive(currentFrame, 630, 750) && (
            <div style={{ color: '#fff', fontSize: '9px', textAlign: 'center', lineHeight: 1.4 }}>
              China: Chopsticks 3000 BCE<br/>
              Europe: Fork 1000 CE<br/>
              Gap: ~2500 years
            </div>
          )}
          {isActive(currentFrame, 750, 810) && (
            <div style={{ color: '#fff', fontSize: '11px', fontWeight: 'bold', textAlign: 'center' }}>
              CITATION NEEDED
            </div>
          )}
        </div>
      </div>

      {/* Coffee Cup */}
      <div className="mira-cup" style={{
        position: 'absolute', bottom: '160px', left: '-70px',
        width: '30px', height: '35px',
        background: '#f2f2eb', borderRadius: '0 0 4px 4px',
        boxShadow: 'inset 0 -2px 5px rgba(0,0,0,0.1)',
        display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: '4px',
      }}>
        {/* Coffee */}
        <div style={{
          width: '24px', height: '28px', background: '#2e1f14',
          borderRadius: '0 0 3px 3px',
        }} />
        {/* Handle */}
        <div className="cup-handle" style={{
          position: 'absolute', right: '-10px', top: '50%', transform: 'translateY(-50%)',
          width: '12px', height: '12px', border: '3px solid #f2f2eb',
          borderRadius: '50%', borderLeft: 'none', borderBottom: 'none',
        }} />
      </div>
    </div>
  );
};