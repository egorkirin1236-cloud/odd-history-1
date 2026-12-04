import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { TOTAL_FRAMES, CHARACTER_POSITIONS, isActive, progress } from '../data/episode1_data';

export const CharacterArty: React.FC<{ frame: number }> = ({ frame }) => {
  const currentFrame = useCurrentFrame();

  // Base position
  const basePos = CHARACTER_POSITIONS.arty;

  // Breathing animation
  const breatheY = spring(currentFrame * 0.05, { stiffness: 50, damping: 20 }) * 0.02;

  // Speaking animation
  const isSpeaking = isActive(currentFrame, 60, 510) ||
                     isActive(currentFrame, 1140, 1260) ||
                     isActive(currentFrame, 1395, 1530) ||
                     isActive(currentFrame, 1650, 1740);

  const headTurn = isSpeaking
    ? Math.sin(currentFrame * 0.1) * 0.1
    : 0;

  const gesture = isSpeaking
    ? Math.sin(currentFrame * 0.08) * 0.15
    : 0;

  // Cane tap during fork evolution
  const caneTap = isActive(currentFrame, 420, 510)
    ? Math.sin(currentFrame * 0.8) * 0.1
    : 0;

  // Notebook close at payoff
  const notebookClose = isActive(currentFrame, 1395, 1530)
    ? progress(currentFrame, 1395, 1450) * 0.5
    : 0;

  return (
    <div
      style={{
        position: 'absolute',
        transform: `translate3d(${basePos[0] * 100}px, ${(basePos[1] + breatheY) * 100}px, ${basePos[2] * 100}px) rotateY(${headTurn}rad)`,
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Body */}
      <div className="arty-body" style={{
        width: '70px', height: '360px',
        background: 'linear-gradient(180deg, #004d40, #00695c)',
        borderRadius: '35px',
        position: 'absolute',
        bottom: '0', left: '50%', transform: 'translateX(-50%)',
        boxShadow: 'inset -5px 0 10px rgba(0,0,0,0.3), inset 5px 0 10px rgba(255,255,255,0.1)',
      }}>
        {/* Elbow patches */}
        <div className="elbow-patch left" style={{
          position: 'absolute', top: '120px', left: '-15px',
          width: '30px', height: '50px',
          background: '#3e2723', borderRadius: '8px',
          transform: 'rotate(-15deg)',
        }} />
        <div className="elbow-patch right" style={{
          position: 'absolute', top: '120px', right: '-15px',
          width: '30px', height: '50px',
          background: '#3e2723', borderRadius: '8px',
          transform: 'rotate(15deg)',
        }} />
      </div>

      {/* Vest */}
      <div className="arty-vest" style={{
        position: 'absolute', bottom: '180px', left: '50%', transform: 'translateX(-50%)',
        width: '120px', height: '160px',
        background: 'linear-gradient(180deg, #fdf6e3, #e8dcc8)',
        borderRadius: '20px',
        clipPath: 'polygon(50% 0%, 100% 15%, 100% 100%, 0% 100%, 0% 15%)',
      }} />

      {/* Head */}
      <div className="arty-head" style={{
        position: 'absolute', bottom: '360px', left: '50%', transform: 'translateX(-50%)',
        width: '110px', height: '130px',
        background: '#ebdabc', borderRadius: '55% 55% 50% 50%',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      }}>
        {/* Hair */}
        <div className="arty-hair" style={{
          position: 'absolute', top: '-20px', left: '50%', transform: 'translateX(-50%)',
          width: '130px', height: '100px',
          background: '#fdf6e3', borderRadius: '60% 60% 40% 40%',
          boxShadow: 'inset -5px -5px 15px rgba(0,0,0,0.1)',
        }} />

        {/* Glasses */}
        <div className="arty-glasses" style={{
          position: 'absolute', top: '20px', left: '50%', transform: 'translateX(-50%)',
          width: '100px', height: '40px', display: 'flex', justifyContent: 'space-between',
        }}>
          <div className="lens left" style={{
            width: '40px', height: '38px', border: '3px solid #2c1810',
            borderRadius: '50%', background: 'rgba(255,255,255,0.05)',
            boxShadow: 'inset 0 0 10px rgba(0,0,0,0.2)',
          }} />
          <div className="bridge" style={{
            width: '12px', height: '4px', marginTop: '17px',
            background: '#2c1810', borderRadius: '2px',
          }} />
          <div className="lens right" style={{
            width: '40px', height: '38px', border: '3px solid #2c1810',
            borderRadius: '50%', background: 'rgba(255,255,255,0.05)',
            boxShadow: 'inset 0 0 10px rgba(0,0,0,0.2)',
          }} />
        </div>

        {/* Eyes */}
        <div className="arty-eyes" style={{
          position: 'absolute', top: '28px', left: '50%', transform: 'translateX(-50%)',
          width: '90px', height: '20px', display: 'flex', justifyContent: 'space-between',
        }}>
          <div className="eye left" style={{
            width: '18px', height: '18px', background: '#fff', borderRadius: '50%',
            position: 'relative', boxShadow: 'inset -2px -2px 5px rgba(0,0,0,0.1)',
          }}>
            <div className="pupil" style={{
              width: '8px', height: '10px', background: '#2c1810', borderRadius: '50%',
              position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            }} />
          </div>
          <div className="eye right" style={{
            width: '18px', height: '18px', background: '#fff', borderRadius: '50%',
            position: 'relative', boxShadow: 'inset -2px -2px 5px rgba(0,0,0,0.1)',
          }}>
            <div className="pupil" style={{
              width: '8px', height: '10px', background: '#2c1810', borderRadius: '50%',
              position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            }} />
          </div>
        </div>

        {/* Eyebrows */}
        <div className="arty-brows" style={{
          position: 'absolute', top: '8px', left: '50%', transform: 'translateX(-50%)',
          width: '90px', height: '15px', display: 'flex', justifyContent: 'space-between',
        }}>
          <div className="brow left" style={{
            width: '28px', height: '5px', background: '#fff', borderRadius: '3px',
            transform: `rotate(-10deg) translateY(${isSpeaking ? Math.sin(currentFrame * 0.15) * 3 : 0}px)`,
          }} />
          <div className="brow right" style={{
            width: '28px', height: '5px', background: '#fff', borderRadius: '3px',
            transform: `rotate(10deg) translateY(${isSpeaking ? Math.sin(currentFrame * 0.15) * 3 : 0}px)`,
          }} />
        </div>

        {/* Mustache */}
        <div className="arty-mustache" style={{
          position: 'absolute', top: '65px', left: '50%', transform: 'translateX(-50%)',
          width: '60px', height: '12px', background: '#fff', borderRadius: '6px',
          boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
        }} />
      </div>

      {/* Cane */}
      <div className="arty-cane" style={{
        position: 'absolute', bottom: '0', right: '-60px',
        width: '12px', height: '300px',
        background: 'linear-gradient(180deg, #5d4037, #4e342e)',
        borderRadius: '6px',
        transform: `rotate(${caneTap}rad)`,
        transformOrigin: 'bottom center',
      }}>
        {/* Question mark handle */}
        <div className="cane-handle" style={{
          position: 'absolute', top: '-30px', left: '50%', transform: 'translateX(-50%)',
          width: '40px', height: '40px',
          border: '4px solid #d4a843', borderRadius: '50%',
          clipPath: 'polygon(50% 0%, 100% 0%, 100% 50%, 50% 50%, 50% 100%, 0% 100%, 0% 50%, 50% 50%)',
        }} />
      </div>

      {/* Notebook */}
      <div className="arty-notebook" style={{
        position: 'absolute', bottom: '260px', right: '-40px',
        width: '40px', height: '50px',
        background: '#261a0e', borderRadius: '4px',
        transform: `rotate(${notebookClose}rad) rotateY(-15deg)`,
        transformOrigin: 'center right',
        boxShadow: '2px 2px 10px rgba(0,0,0,0.3)',
      }}>
        <div style={{
          width: '100%', height: '2px', background: '#d4a843',
          marginTop: '8px',
        }} />
        <div style={{
          width: '80%', height: '1px', background: 'rgba(212,168,67,0.3)',
          margin: '4px auto',
        }} />
        <div style={{
          width: '60%', height: '1px', background: 'rgba(212,168,67,0.3)',
          margin: '4px auto',
        }} />
      </div>

      {/* Pen */}
      <div className="arty-pen" style={{
        position: 'absolute', bottom: '280px', right: '-50px',
        width: '6px', height: '24px',
        background: 'linear-gradient(180deg, #d4a843, #b8923a)',
        borderRadius: '3px',
        transform: 'rotate(-20deg)',
      }} />

      {/* Spaghetti plate (on table) */}
      <div className="arty-plate" style={{
        position: 'absolute', bottom: '-20px', left: '-100px',
        width: '120px', height: '120px',
        background: '#fdf6e3', borderRadius: '50%',
        border: '4px solid #e8dcc8',
        boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      }}>
        {/* Spaghetti strands */}
        <div className="spaghetti" style={{
          width: '80px', height: '60px', position: 'relative',
        }}>
          {[...Array(25)].map((_, i) => (
            <div key={i} className="strand" style={{
              position: 'absolute',
              left: `${10 + (i % 8) * 7}px`,
              top: `${10 + Math.floor(i / 8) * 15}px`,
              width: '5px', height: `${20 + Math.random() * 20}px`,
              background: `linear-gradient(180deg, #e6a860, #d49440)`,
              borderRadius: '3px',
              transform: `rotate(${Math.random() * 30 - 15}deg)`,
              opacity: 0.9,
            }} />
          ))}
        </div>
        {/* Sauce drops */}
        <div className="sauce-drops" style={{
          position: 'absolute', width: '100%', height: '100%',
        }}>
          {[...Array(6)].map((_, i) => (
            <div key={i} style={{
              position: 'absolute',
              left: `${20 + Math.random() * 60}px`,
              top: `${20 + Math.random() * 40}px`,
              width: '6px', height: '6px',
              background: '#c62828', borderRadius: '50%',
              boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
            }} />
          ))}
        </div>
      </div>
    </div>
  );
};