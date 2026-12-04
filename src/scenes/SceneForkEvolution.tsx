import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { isActive, progress } from '../data/episode1_data';

export const SceneForkEvolution: React.FC<{ frame: number }> = ({ frame }) => {
  const currentFrame = useCurrentFrame();

  // Frames 420-510
  const active = isActive(currentFrame, 420, 510);
  if (!active) return null;

  const p = progress(currentFrame, 420, 510);
  const fadeIn = interpolate(p, [0, 0.1], [0, 1]);
  const fadeOut = interpolate(p, [0.9, 1], [1, 0]);
  const opacity = fadeIn * fadeOut;

  // Evolution progress
  const evoProgress = interpolate(p, [0, 1], [0, 3]); // 0=2tine, 1=3tine, 2=4tine, 3=done
  const currentStage = Math.floor(evoProgress);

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
      {/* Evolution background */}
      <div style={{
        width: '100%', height: '100%',
        background: `
          linear-gradient(180deg, #1a2a1a 0%, #0d1a0d 100%),
          radial-gradient(ellipse at center, rgba(0,150,136,0.1) 0%, transparent 70%)
        `,
        borderRadius: '50%',
        border: '8px solid #004d40',
        boxShadow: '0 0 60px rgba(0,150,136,0.2), inset 0 0 60px rgba(0,0,0,0.5)',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Timeline line */}
        <div style={{
          position: 'absolute', top: '50%', left: '10%', right: '10%',
          height: '4px', background: 'linear-gradient(90deg, #009688, #d4a843, #ff6b6b)',
          transform: 'translateY(-50%)', borderRadius: '2px',
        }} />

        {/* Stage 1: 2-tine fork (1004) */}
        <div className={`fork-stage ${currentStage >= 0 ? 'active' : ''} ${currentStage > 0 ? 'past' : ''}`} style={{
          position: 'absolute', top: '30%', left: '15%',
          transform: 'translateX(-50%)',
          opacity: currentStage >= 0 ? 1 : 0.3,
          transition: 'all 0.5s ease',
        }}>
          <div style={{ fontSize: '80px', textAlign: 'center', filter: 'drop-shadow(0 0 20px #009688)' }}>
            🍴
          </div>
          <div style={{
            marginTop: '10px', fontFamily: "'DM Serif Display', serif",
            fontSize: '24px', color: '#009688', textAlign: 'center',
          }}>
            1004
          </div>
          <div style={{
            fontFamily: "'IBM Plex Sans Hebrew', sans-serif", fontSize: '16px',
            color: 'rgba(253,246,227,0.7)', textAlign: 'center', marginTop: '5px',
          }}>
            2 שיניים
          </div>
        </div>

        {/* Arrow 1 */}
        <div style={{
          position: 'absolute', top: '45%', left: '33%',
          fontSize: '40px', color: '#d4a843', opacity: currentStage >= 1 ? 1 : 0.3,
          animation: 'arrowPulse 1.5s ease-in-out infinite',
        }}>
          →
        </div>

        {/* Stage 2: 3-tine fork (1600s) */}
        <div className={`fork-stage ${currentStage >= 1 ? 'active' : ''} ${currentStage > 1 ? 'past' : ''}`} style={{
          position: 'absolute', top: '30%', left: '50%', transform: 'translateX(-50%)',
          opacity: currentStage >= 1 ? 1 : 0.3,
          transition: 'all 0.5s ease',
        }}>
          <div style={{ fontSize: '80px', textAlign: 'center', filter: 'drop-shadow(0 0 20px #ff6b6b)' }}>
            🍴
          </div>
          <div style={{
            marginTop: '10px', fontFamily: "'DM Serif Display', serif",
            fontSize: '24px', color: '#ff6b6b', textAlign: 'center',
          }}>
            1600
          </div>
          <div style={{
            fontFamily: "'IBM Plex Sans Hebrew', sans-serif", fontSize: '16px',
            color: 'rgba(253,246,227,0.7)', textAlign: 'center', marginTop: '5px',
          }}>
            3 שיניים<br/><span style={{ color: '#ff6b6b', fontWeight: 'bold' }}>נתקע בשיניים!</span>
          </div>
          {/* Warning icon */}
          <div style={{ position: 'absolute', top: '-10px', right: '-10px', fontSize: '24px', animation: 'bounce 0.5s ease-in-out infinite' }}>
            ⚠️
          </div>
        </div>

        {/* Arrow 2 */}
        <div style={{
          position: 'absolute', top: '45%', left: '67%',
          fontSize: '40px', color: '#d4a843', opacity: currentStage >= 2 ? 1 : 0.3,
          animation: 'arrowPulse 1.5s ease-in-out infinite',
        }}>
          →
        </div>

        {/* Stage 3: 4-tine fork (1700s) - FINAL */}
        <div className={`fork-stage ${currentStage >= 2 ? 'active' : ''}`} style={{
          position: 'absolute', top: '30%', right: '15%',
          transform: 'translateX(50%)',
          opacity: currentStage >= 2 ? 1 : 0.3,
          transition: 'all 0.5s ease',
        }}>
          <div style={{ fontSize: '100px', textAlign: 'center', filter: 'drop-shadow(0 0 30px #a8e04d)' }}>
            🍴
          </div>
          <div style={{
            marginTop: '10px', fontFamily: "'DM Serif Display', serif",
            fontSize: '24px', color: '#a8e04d', textAlign: 'center',
          }}>
            1700
          </div>
          <div style={{
            fontFamily: "'IBM Plex Sans Hebrew', sans-serif", fontSize: '16px',
            color: 'rgba(253,246,227,0.7)', textAlign: 'center', marginTop: '5px',
          }}>
            4 שיניים<br/><span style={{ color: '#a8e04d', fontWeight: 'bold' }}>מושלם!</span>
          </div>
          {/* Checkmark */}
          <div style={{ position: 'absolute', top: '-10px', right: '-10px', fontSize: '32px', color: '#a8e04d', animation: 'popIn 0.5s ease-out' }}>
            ✅
          </div>
        </div>

        {/* Labels */}
        <div style={{
          position: 'absolute', bottom: '15%', left: '50%', transform: 'translateX(-50%)',
          fontFamily: "'IBM Plex Sans Hebrew', sans-serif", fontSize: '20px',
          color: 'rgba(253,246,227,0.8)', textAlign: 'center',
        }}>
          אבולוציית המזלג: 2 → 3 → 4 שיניים
        </div>

        <style jsx>{`
          @keyframes arrowPulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.2); }
          }
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-5px); }
          }
          @keyframes popIn {
            0% { transform: scale(0) rotate(-180deg); opacity: 0; }
            100% { transform: scale(1) rotate(0deg); opacity: 1; }
          }
          .fork-stage.active {
            animation: stagePop 0.5s ease-out;
          }
          @keyframes stagePop {
            0% { transform: translateX(-50%) scale(0.5); opacity: 0; }
            50% { transform: translateX(-50%) scale(1.1); }
            100% { transform: translateX(-50%) scale(1); }
          }
          .fork-stage.past {
            filter: grayscale(0.3);
          }
        `}</style>
      </div>
    </div>
  );
};