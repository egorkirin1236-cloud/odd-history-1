import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { TOTAL_FRAMES, CHARACTER_POSITIONS, isActive, progress } from '../data/episode1_data';

export const CharacterToby: React.FC<{ frame: number }> = ({ frame }) => {
  const currentFrame = useCurrentFrame();

  const basePos = CHARACTER_POSITIONS.toby;

  // Breathing - more energetic
  const breatheY = spring(currentFrame * 0.08, { stiffness: 50, damping: 15 }) * 0.03;

  // Speaking
  const isSpeaking = isActive(currentFrame, 810, 1140);

  const headTurn = isSpeaking
    ? Math.sin(currentFrame * 0.15) * 0.15
    : 0;

  // Energetic bounce during demo
  const bounceY = isActive(currentFrame, 810, 1140)
    ? Math.sin(currentFrame * 0.3) * 0.05
    : 0;

  // Fork state
  const forkPhase = isActive(currentFrame, 810, 960) ? 0 : // 2-tine
                    isActive(currentFrame, 960, 1050) ? 1 : // 3-tine
                    isActive(currentFrame, 1050, 1140) ? 2 : -1; // 4-tine

  // Soup fail at payoff
  const soupFail = isActive(currentFrame, 1530, 1650)
    ? progress(currentFrame, 1530, 1600) * 0.3
    : 0;

  // Band-aids positions
  const bandaids = [
    { x: 48, y: -180, label: 'nose' },
    { x: 35, y: -80, label: 'elbow' },
    { x: -35, y: -80, label: 'elbow' },
    { x: 0, y: -195, label: 'forehead' },
    { x: 25, y: -20, label: 'knee' },
    { x: -25, y: -20, label: 'knee' },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        transform: `translate3d(${basePos[0] * 100}px, ${(basePos[1] + breatheY + bounceY) * 100}px, ${basePos[2] * 100}px) rotateY(${headTurn}rad)`,
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Body */}
      <div className="toby-body" style={{
        width: '56px', height: '400px',
        background: 'linear-gradient(180deg, #fad9bf, #f5c6a0)',
        borderRadius: '28px',
        position: 'absolute',
        bottom: '0', left: '50%', transform: 'translateX(-50%)',
        boxShadow: 'inset -4px 0 8px rgba(0,0,0,0.15), inset 4px 0 8px rgba(255,255,255,0.2)',
      }}>
        {/* Striped shirt pattern */}
        <div style={{
          position: 'absolute', top: '0', bottom: '0', left: '0', right: '0',
          background: `repeating-linear-gradient(
            transparent, transparent 20px,
            #338cd9 20px, #338cd9 22px
          )`,
          borderRadius: '28px',
          opacity: 0.9,
        }} />
      </div>

      {/* Shorts */}
      <div className="toby-shorts" style={{
        position: 'absolute', bottom: '120px', left: '50%', transform: 'translateX(-50%)',
        width: '70px', height: '40px',
        background: '#4d4033', borderRadius: '0 0 15px 15px',
      }}>
        {/* Pockets */}
        <div style={{
          position: 'absolute', top: '5px', left: '5px',
          width: '20px', height: '25px', background: '#403326',
          borderRadius: '0 0 4px 4px',
        }} />
        <div style={{
          position: 'absolute', top: '5px', right: '5px',
          width: '20px', height: '25px', background: '#403326',
          borderRadius: '0 0 4px 4px',
        }} />
      </div>

      {/* Head */}
      <div className="toby-head" style={{
        position: 'absolute', bottom: '400px', left: '50%', transform: 'translateX(-50%)',
        width: '105px', height: '125px',
        background: '#fad9bf', borderRadius: '55% 55% 50% 50%',
        position: 'relative',
      }}>
        {/* Hair - messy ginger */}
        <div className="toby-hair" style={{
          position: 'absolute', top: '-25px', left: '50%', transform: 'translateX(-50%)',
          width: '125px', height: '100px',
          background: '#c45a2a', borderRadius: '60% 60% 30% 30%',
          boxShadow: 'inset -5px -5px 15px rgba(0,0,0,0.2)',
        }}>
          {/* Messy strands */}
          {[...Array(8)].map((_, i) => (
            <div key={i} style={{
              position: 'absolute',
              left: `${10 + i * 13}px`, top: '-5px',
              width: '4px', height: `${15 + Math.random() * 20}px`,
              background: '#e68040', borderRadius: '2px',
              transform: `rotate(${Math.random() * 40 - 20}deg)`,
            }} />
          ))}
        </div>

        {/* Face */}
        <div className="toby-face" style={{
          position: 'absolute', top: '0', left: '0', right: '0', bottom: '0',
          display: 'flex', flexDirection: 'column', alignItems: 'center',
        }}>
          {/* Eyes - large and expressive */}
          <div className="toby-eyes" style={{
            marginTop: '25px', display: 'flex', justifyContent: 'center', gap: '18px',
          }}>
            <div className="eye left" style={{
              width: '22px', height: '26px', background: '#fff', borderRadius: '50% 50% 45% 50%',
              position: 'relative', boxShadow: 'inset -2px -2px 6px rgba(0,0,0,0.1)',
            }}>
              <div className="pupil" style={{
                width: '10px', height: '14px', background: '#2c1810', borderRadius: '50%',
                position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
              }} />
            </div>
            <div className="eye right" style={{
              width: '22px', height: '26px', background: '#fff', borderRadius: '50% 50% 45% 50%',
              position: 'relative', boxShadow: 'inset -2px -2px 6px rgba(0,0,0,0.1)',
            }}>
              <div className="pupil" style={{
                width: '10px', height: '14px', background: '#2c1810', borderRadius: '50%',
                position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
              }} />
            </div>
          </div>

          {/* Freckles */}
          <div className="toby-freckles" style={{
            marginTop: '5px', width: '70px', height: '30px', position: 'relative',
          }}>
            {bandaids.map((b, i) => (
              <div key={i} style={{
                position: 'absolute',
                left: `${b.x + 35}px`, top: `${b.y + 180}px`,
                width: '2px', height: '2px',
                background: '#bf5933', borderRadius: '50%',
              }} />
            ))}
          </div>

          {/* Mouth - big grin */}
          <div className="toby-mouth" style={{
            marginTop: '5px', width: '40px', height: '20px', position: 'relative',
          }}>
            <div style={{
              position: 'absolute', bottom: '0', left: '50%', transform: 'translateX(-50%)',
              width: '35px', height: '15px', border: '3px solid #2c1810',
              borderTop: 'none', borderRadius: '0 0 20px 20px',
              background: 'rgba(196,90,42,0.2)',
            }} />
            {/* Tongue when speaking */}
            {isSpeaking && (
              <div style={{
                position: 'absolute', bottom: '2px', left: '50%', transform: 'translateX(-50%)',
                width: '12px', height: '8px', background: '#ff8a8a', borderRadius: '0 0 6px 6px',
                animation: 'tongue 0.3s ease-in-out infinite alternate',
              }} />
            )}
          </div>
        </div>

        {/* Band-aids on face */}
        <div className="toby-bandaids-face" style={{
          position: 'absolute', top: '0', left: '0', right: '0', bottom: '0', pointerEvents: 'none',
        }}>
          {/* Nose bandaid */}
          <div style={{
            position: 'absolute', top: '48px', left: '50%', transform: 'translateX(-50%)',
            width: '18px', height: '8px', background: '#fad9cc', borderRadius: '4px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
          }}>
            <div style={{
              width: '10px', height: '4px', background: '#fffff2',
              margin: '2px auto', borderRadius: '2px',
            }} />
          </div>
          {/* Forehead bandaid */}
          <div style={{
            position: 'absolute', top: '12px', left: '50%', transform: 'translateX(-50%)',
            width: '20px', height: '8px', background: '#fad9cc', borderRadius: '4px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
          }}>
            <div style={{
              width: '12px', height: '4px', background: '#fffff2',
              margin: '2px auto', borderRadius: '2px',
            }} />
          </div>
        </div>
      </div>

      {/* Sneakers */}
      <div className="toby-sneakers" style={{
        position: 'absolute', bottom: '0', left: '50%', transform: 'translateX(-50%)',
        width: '80px', height: '25px', display: 'flex', justifyContent: 'space-between',
      }}>
        <div className="sneaker left" style={{
          width: '35px', height: '25px', background: '#f2f2eb',
          borderRadius: '8px 8px 0 0', boxShadow: 'inset 0 -4px 8px rgba(0,0,0,0.1)',
        }}>
          <div style={{
            width: '100%', height: '8px', background: '#99998c',
            borderRadius: '0 0 8px 8px',
          }} />
        </div>
        <div className="sneaker right" style={{
          width: '35px', height: '25px', background: '#f2f2eb',
          borderRadius: '8px 8px 0 0', boxShadow: 'inset 0 -4px 8px rgba(0,0,0,0.1)',
        }}>
          <div style={{
            width: '100%', height: '8px', background: '#99998c',
            borderRadius: '0 0 8px 8px',
          }} />
        </div>
      </div>

      {/* Band-aids on body */}
      <div className="toby-bandaids-body" style={{
        position: 'absolute', top: '0', left: '0', right: '0', bottom: '0', pointerEvents: 'none',
      }}>
        {bandaids.map((b, i) => (
          <div key={i} style={{
            position: 'absolute',
            left: `${b.x + 28}px`, top: `${b.y + 400}px`,
            width: '16px', height: '6px', background: '#fad9cc', borderRadius: '3px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
          }}>
            <div style={{
              width: '10px', height: '3px', background: '#fffff2',
              margin: '1.5px auto', borderRadius: '1.5px',
            }} />
          </div>
        ))}
      </div>

      {/* Forks - animated based on phase */}
      <div className="toby-forks" style={{
        position: 'absolute', bottom: '180px', right: '-60px',
        width: '80px', height: '120px', display: 'flex', flexDirection: 'column', gap: '10px',
        alignItems: 'flex-end',
      }}>
        {/* 2-tine fork */}
        <div className={`fork fork-2 ${forkPhase === 0 ? 'active' : ''}`} style={{
          opacity: forkPhase === 0 ? 1 : 0.2, transform: forkPhase === 0 ? 'rotate(-15deg)' : 'rotate(0deg)',
          transition: 'all 0.3s ease',
        }}>
          <div className="fork-handle" style={{
            width: '6px', height: '30px', background: '#bfc9d1', borderRadius: '3px',
            marginLeft: 'auto',
          }} />
          <div className="fork-tines" style={{
            display: 'flex', gap: '4px', justifyContent: 'flex-end', marginTop: '-2px',
          }}>
            <div style={{ width: '3px', height: '25px', background: '#bfc9d1', borderRadius: '2px' }} />
            <div style={{ width: '3px', height: '25px', background: '#bfc9d1', borderRadius: '2px' }} />
          </div>
        </div>

        {/* 3-tine fork */}
        <div className={`fork fork-3 ${forkPhase === 1 ? 'active' : ''}`} style={{
          opacity: forkPhase === 1 ? 1 : 0.2, transform: forkPhase === 1 ? 'rotate(10deg)' : 'rotate(0deg)',
          transition: 'all 0.3s ease',
        }}>
          <div className="fork-handle" style={{
            width: '6px', height: '30px', background: '#bfc9d1', borderRadius: '3px',
            marginLeft: 'auto',
          }} />
          <div className="fork-tines" style={{
            display: 'flex', gap: '3px', justifyContent: 'flex-end', marginTop: '-2px',
          }}>
            <div style={{ width: '3px', height: '25px', background: '#bfc9d1', borderRadius: '2px' }} />
            <div style={{ width: '3px', height: '25px', background: '#bfc9d1', borderRadius: '2px' }} />
            <div style={{ width: '3px', height: '25px', background: '#bfc9d1', borderRadius: '2px' }} />
          </div>
        </div>

        {/* 4-tine fork */}
        <div className={`fork fork-4 ${forkPhase === 2 ? 'active' : ''}`} style={{
          opacity: forkPhase === 2 ? 1 : 0.2, transform: forkPhase === 2 ? 'rotate(-5deg)' : 'rotate(0deg)',
          transition: 'all 0.3s ease',
        }}>
          <div className="fork-handle" style={{
            width: '6px', height: '30px', background: '#bfc9d1', borderRadius: '3px',
            marginLeft: 'auto',
          }} />
          <div className="fork-tines" style={{
            display: 'flex', gap: '2px', justifyContent: 'flex-end', marginTop: '-2px',
          }}>
            <div style={{ width: '3px', height: '25px', background: '#bfc9d1', borderRadius: '2px' }} />
            <div style={{ width: '3px', height: '25px', background: '#bfc9d1', borderRadius: '2px' }} />
            <div style={{ width: '3px', height: '25px', background: '#bfc9d1', borderRadius: '2px' }} />
            <div style={{ width: '3px', height: '25px', background: '#bfc9d1', borderRadius: '2px' }} />
          </div>
        </div>
      </div>

      {/* Soup bowl for payoff */}
      <div className="toby-soup" style={{
        position: 'absolute', bottom: '20px', left: '-70px',
        width: '60px', height: '60px',
        background: '#fdf6e3', borderRadius: '50%',
        border: '3px solid #e8dcc8', boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
        opacity: isActive(currentFrame, 1530, 1650) ? 1 : 0,
        transform: `translateX(${soupFail * 30}px) rotate(${soupFail * 30}deg)`,
        transition: 'all 0.5s ease',
      }}>
        {/* Soup */}
        <div style={{
          width: '50px', height: '35px', background: '#ffcc80', borderRadius: '0 0 25px 25px',
          margin: '0 auto', marginTop: '15px',
        }} />
        {/* Fork in soup - failing */}
        {isActive(currentFrame, 1530, 1650) && (
          <div style={{
            position: 'absolute', top: '-15px', left: '50%', transform: `translateX(-50%) rotate(${Math.sin(currentFrame * 0.5) * 20}deg)`,
            width: '4px', height: '40px', background: '#bfc9d1',
          }}>
            <div style={{
              position: 'absolute', bottom: '0', left: '50%', transform: 'translateX(-50%)',
              width: '20px', display: 'flex', gap: '2px', justifyContent: 'center',
            }}>
              <div style={{ width: '2px', height: '15px', background: '#bfc9d1' }} />
              <div style={{ width: '2px', height: '15px', background: '#bfc9d1' }} />
              <div style={{ width: '2px', height: '15px', background: '#bfc9d1' }} />
              <div style={{ width: '2px', height: '15px', background: '#bfc9d1' }} />
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes tongue {
          0% { transform: translateX(-50%) scaleY(1); }
          100% { transform: translateX(-50%) scaleY(0.7); }
        }
      `}</style>
    </div>
  );
};