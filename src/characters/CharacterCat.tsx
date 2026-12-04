import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { TOTAL_FRAMES, CHARACTER_POSITIONS, isActive, progress } from '../data/episode1_data';

export const CharacterCat: React.FC<{ frame: number }> = ({ frame }) => {
  const currentFrame = useCurrentFrame();

  const basePos = CHARACTER_POSITIONS.cat;

  // Breathing
  const breatheY = spring(currentFrame * 0.06, { stiffness: 50, damping: 20 }) * 0.015;

  // Tail sway
  const tailSway = Math.sin(currentFrame * 0.1) * 0.3;

  // Blink - every ~3 seconds
  const blink = Math.floor(currentFrame / 90) % 6 === 0;

  // Cat moment - knock fork (frames 1350-1395)
  const catMoment = isActive(currentFrame, 1350, 1395);
  const knockProgress = catMoment ? progress(currentFrame, 1350, 1395) : 0;
  const knockRotation = catMoment ? Math.sin(currentFrame * 0.5) * 0.3 : 0;
  const knockX = catMoment ? Math.sin(currentFrame * 0.3) * 20 : 0;

  // Bell jingle
  const bellRotation = Math.sin(currentFrame * 0.15) * 0.2;

  // Eye scale for blink
  const eyeScaleY = blink ? 0.1 : 1.2;
  const pupilScaleY = blink ? 0.1 : 1.5;

  return (
    <div
      style={{
        position: 'absolute',
        transform: `translate3d(${basePos[0] * 100 + knockX}px, ${(basePos[1] + breatheY) * 100}px, ${basePos[2] * 100}px) rotateY(${knockRotation}rad)`,
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Body */}
      <div className="cat-body" style={{
        width: '80px', height: '100px',
        background: '#0d0d14', borderRadius: '40px / 50px',
        position: 'absolute',
        bottom: '0', left: '50%', transform: 'translateX(-50%)',
        boxShadow: 'inset -4px 0 10px rgba(0,0,0,0.4), inset 4px 0 5px rgba(255,255,255,0.05)',
      }}>
        {/* Chest patch - bow tie shape */}
        <div className="cat-chest-patch" style={{
          position: 'absolute', bottom: '10px', left: '50%', transform: 'translateX(-50%)',
          width: '24px', height: '16px', background: '#fafaf2',
          clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
        }} />
      </div>

      {/* Head */}
      <div className="cat-head" style={{
        position: 'absolute', bottom: '90px', left: '50%', transform: 'translateX(-50%)',
        width: '70px', height: '65px',
        background: '#0d0d14', borderRadius: '35px 35px 30px 30px',
        position: 'relative',
      }}>
        {/* Ears */}
        <div className="cat-ears" style={{
          position: 'absolute', top: '-20px', left: '50%', transform: 'translateX(-50%)',
          width: '80px', height: '30px', display: 'flex', justifyContent: 'space-between', padding: '0 8px',
        }}>
          <div className="ear left" style={{
            width: '20px', height: '30px', background: '#0d0d14',
            clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
          }}>
            <div className="ear-inner" style={{
              width: '12px', height: '20px', background: '#f299a6',
              clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
              margin: '3px auto',
            }} />
          </div>
          <div className="ear right" style={{
            width: '20px', height: '30px', background: '#0d0d14',
            clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
          }}>
            <div className="ear-inner" style={{
              width: '12px', height: '20px', background: '#f299a6',
              clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
              margin: '3px auto',
            }} />
          </div>
        </div>

        {/* Face mask (white) */}
        <div className="cat-face-mask" style={{
          position: 'absolute', top: '5px', left: '50%', transform: 'translateX(-50%)',
          width: '60px', height: '50px', background: '#fafaf2',
          borderRadius: '30px 30px 25px 25px',
          zIndex: 1,
        }} />

        {/* Eyes - Heterochromia! */}
        <div className="cat-eyes" style={{
          position: 'absolute', top: '12px', left: '50%', transform: 'translateX(-50%)',
          width: '50px', height: '28px', display: 'flex', justifyContent: 'space-between', zIndex: 2,
        }}>
          {/* Left Eye - Green */}
          <div className="eye left" style={{
            width: '20px', height: '24px', background: '#2e7d32', borderRadius: '50% 50% 45% 50%',
            position: 'relative', boxShadow: 'inset -2px -2px 6px rgba(0,0,0,0.3)',
            transform: `scaleY(${eyeScaleY})`, transformOrigin: 'center',
            transition: 'transform 0.05s ease',
          }}>
            <div className="pupil" style={{
              width: '8px', height: '14px', background: '#000', borderRadius: '50%',
              position: 'absolute', top: '50%', left: '50%', transform: `translate(-50%, -50%) scaleY(${pupilScaleY})`,
              transformOrigin: 'center', transition: 'transform 0.05s ease',
            }} />
            {/* Cornea highlight */}
            <div className="cornea-highlight" style={{
              position: 'absolute', top: '3px', left: '3px',
              width: '6px', height: '6px', background: 'rgba(255,255,255,0.6)',
              borderRadius: '50%', pointerEvents: 'none',
            }} />
          </div>

          {/* Right Eye - Blue */}
          <div className="eye right" style={{
            width: '20px', height: '24px', background: '#1565c0', borderRadius: '50% 50% 45% 50%',
            position: 'relative', boxShadow: 'inset -2px -2px 6px rgba(0,0,0,0.3)',
            transform: `scaleY(${eyeScaleY})`, transformOrigin: 'center',
            transition: 'transform 0.05s ease',
          }}>
            <div className="pupil" style={{
              width: '8px', height: '14px', background: '#000', borderRadius: '50%',
              position: 'absolute', top: '50%', left: '50%', transform: `translate(-50%, -50%) scaleY(${pupilScaleY})`,
              transformOrigin: 'center', transition: 'transform 0.05s ease',
            }} />
            <div className="cornea-highlight" style={{
              position: 'absolute', top: '3px', left: '3px',
              width: '6px', height: '6px', background: 'rgba(255,255,255,0.6)',
              borderRadius: '50%', pointerEvents: 'none',
            }} />
          </div>
        </div>

        {/* Nose */}
        <div className="cat-nose" style={{
          position: 'absolute', top: '38px', left: '50%', transform: 'translateX(-50%)',
          width: '8px', height: '5px', background: '#f299a6', borderRadius: '4px 4px 2px 2px',
          zIndex: 2,
        }} />

        {/* Whiskers */}
        <div className="cat-whiskers" style={{
          position: 'absolute', top: '35px', left: '50%', transform: 'translateX(-50%)',
          width: '80px', height: '20px', display: 'flex', justifyContent: 'space-between', zIndex: 2,
        }}>
          <div className="whiskers-left" style={{
            display: 'flex', flexDirection: 'column', gap: '3px', alignItems: 'flex-end', paddingRight: '5px',
          }}>
            <div style={{ width: '30px', height: '1px', background: '#0d0d14', transform: 'rotate(-15deg)', transformOrigin: 'right center' }} />
            <div style={{ width: '35px', height: '1px', background: '#0d0d14' }} />
            <div style={{ width: '30px', height: '1px', background: '#0d0d14', transform: 'rotate(15deg)', transformOrigin: 'right center' }} />
          </div>
          <div className="whiskers-right" style={{
            display: 'flex', flexDirection: 'column', gap: '3px', alignItems: 'flex-start', paddingLeft: '5px',
          }}>
            <div style={{ width: '30px', height: '1px', background: '#0d0d14', transform: 'rotate(15deg)', transformOrigin: 'left center' }} />
            <div style={{ width: '35px', height: '1px', background: '#0d0d14' }} />
            <div style={{ width: '30px', height: '1px', background: '#0d0d14', transform: 'rotate(-15deg)', transformOrigin: 'left center' }} />
          </div>
        </div>
      </div>

      {/* Tail */}
      <div className="cat-tail" style={{
        position: 'absolute', bottom: '15px', right: '-25px',
        width: '25px', height: '120px',
        background: '#0d0d14', borderRadius: '12px',
        transform: `rotate(${tailSway}rad) rotate(-20deg)`,
        transformOrigin: 'bottom center',
        boxShadow: 'inset -2px 0 5px rgba(0,0,0,0.3)',
      }} />

      {/* Collar */}
      <div className="cat-collar" style={{
        position: 'absolute', bottom: '95px', left: '50%', transform: 'translateX(-50%)',
        width: '50px', height: '12px',
        background: 'linear-gradient(180deg, #d4a843, #b8923a)',
        borderRadius: '6px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {/* Bell */}
        <div className="cat-bell" style={{
          width: '10px', height: '10px', background: '#f2d94d', borderRadius: '50%',
          boxShadow: '0 2px 5px rgba(0,0,0,0.3), inset 0 -2px 5px rgba(255,255,255,0.3)',
          transform: `rotateY(${bellRotation}rad)`,
          animation: 'jingle 0.5s ease-in-out infinite alternate',
        }} />
      </div>

      <style jsx>{`
        @keyframes jingle {
          0% { transform: rotateY(0deg) rotateX(-10deg); }
          100% { transform: rotateY(20deg) rotateX(10deg); }
        }
      `}</style>
    </div>
  );
};