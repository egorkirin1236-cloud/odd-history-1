import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { isActive, progress, TOTAL_FRAMES } from '../data/episode1_data';

export const SceneOutro: React.FC<{ frame: number }> = ({ frame }) => {
  const currentFrame = useCurrentFrame();

  // Frames 1650-1800 (last 5 seconds)
  const active = isActive(currentFrame, 1650, TOTAL_FRAMES);
  if (!active) return null;

  const p = progress(currentFrame, 1650, TOTAL_FRAMES);
  const fadeIn = interpolate(p, [0, 0.1], [0, 1]);
  const fadeOut = interpolate(p, [0.9, 1], [1, 0]);
  const opacity = fadeIn * fadeOut;

  // Logo animation
  const logoScale = interpolate(p, [0, 0.2, 0.8, 1], [0.5, 1.1, 1, 0.9]);
  const logoRotate = interpolate(p, [0, 0.1, 0.9, 1], [10, 0, 0, -5]);

  // CTA pulse
  const ctaPulse = 1 + Math.sin(currentFrame * 0.3) * 0.1;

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
          radial-gradient(ellipse at center, #1a1a2e 0%, #0d0d1a 100%),
          radial-gradient(circle at 30% 30%, rgba(0,150,136,0.1) 0%, transparent 50%),
          radial-gradient(circle at 70% 70%, rgba(212,168,67,0.08) 0%, transparent 50%)
        `,
        borderRadius: '50%',
        border: '8px solid #0d0d14',
        boxShadow: '0 0 80px rgba(0,150,136,0.2), inset 0 0 80px rgba(0,0,0,0.8)',
        position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      }}>
        {/* Logo */}
        <div style={{
          transform: `scale(${logoScale}) rotate(${logoRotate}deg)`,
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          textAlign: 'center',
        }}>
          {/* Logo icon */}
          <div style={{
            width: '120px', height: '120px',
            background: 'linear-gradient(135deg, #009688, #004d40)',
            borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 40px rgba(0,150,136,0.5), inset 0 0 40px rgba(255,255,255,0.1)',
            marginBottom: '20px',
            animation: 'logoPulse 3s ease-in-out infinite',
          }}>
            <span style={{ fontSize: '60px' }}>📜</span>
          </div>

          {/* Series name */}
          <div style={{
            fontFamily: "'DM Serif Display', serif", fontSize: '48px',
            color: '#fdf6e3', textShadow: '0 0 30px rgba(212,168,67,0.5), 2px 2px 0 #000',
            marginBottom: '8px',
          }}>
            Odd History
          </div>

          {/* Hebrew */}
          <div style={{
            fontFamily: "'IBM Plex Sans Hebrew', sans-serif", fontSize: '28px',
            color: '#d4a843', fontWeight: 300, letterSpacing: '4px',
          }}>
            היסטוריה מוזרה
          </div>

          {/* Tagline */}
          <div style={{
            marginTop: '20px', fontFamily: "'IBM Plex Sans Hebrew', sans-serif",
            fontSize: '20px', color: 'rgba(253,246,227,0.7)', fontWeight: 300,
          }}>
            סיפורים מוזרים שבאמת קרו
          </div>
        </div>

        {/* CTA - Subscribe */}
        <div style={{
          position: 'absolute', bottom: '120px', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px',
          transform: `scale(${ctaPulse})`,
        }}>
          <div style={{
            fontFamily: "'DM Serif Display', serif", fontSize: '32px',
            color: '#d4a843', textShadow: '0 0 20px rgba(212,168,67,0.5)',
          }}>
            הירשמו לעוד מוזרויות
          </div>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            background: 'linear-gradient(135deg, #d4a843, #009688)',
            padding: '12px 30px', borderRadius: '50px',
            boxShadow: '0 4px 20px rgba(212,168,67,0.4)',
            animation: 'ctaGlow 2s ease-in-out infinite',
          }}>
            <span style={{ fontSize: '28px' }}>🔔</span>
            <span style={{
              fontFamily: "'IBM Plex Sans Hebrew', sans-serif",
              fontSize: '20px', color: '#1a1a2e', fontWeight: 500,
            }}>
              הירשם
            </span>
          </div>
        </div>

        {/* Social handles */}
        <div style={{
          position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', gap: '30px', alignItems: 'center',
        }}>
          <div style={{
            fontFamily: "'IBM Plex Sans Hebrew', sans-serif", fontSize: '16px',
            color: 'rgba(253,246,227,0.5)',
          }}>
            #OddHistory #HistoryFacts #Shorts
          </div>
        </div>

        {/* Floating decorative elements */}
        {[...Array(12)].map((_, i) => (
          <div key={i} style={{
            position: 'absolute',
            top: `${10 + (i % 4) * 25}%`, left: `${10 + Math.floor(i / 4) * 30}%`,
            fontSize: '32px', opacity: 0.3,
            animation: `outroFloat ${4 + i * 0.5}s ease-in-out infinite`,
          }}>
            {['🍴', '🥢', '📜', '🔍', '⏳', '🧠', '🌍', '💡', '🎭', '📚', '🔬', '🗝️'][i]}
          </div>
        ))}

        <style jsx>{`
          @keyframes logoPulse {
            0%, 100% { box-shadow: 0 0 40px rgba(0,150,136,0.5); }
            50% { box-shadow: 0 0 60px rgba(0,150,136,0.8), 0 0 100px rgba(212,168,67,0.3); }
          }
          @keyframes ctaGlow {
            0%, 100% { box-shadow: 0 4px 20px rgba(212,168,67,0.4); }
            50% { box-shadow: 0 4px 30px rgba(212,168,67,0.6), 0 0 40px rgba(0,150,136,0.4); }
          }
          @keyframes outroFloat {
            0%, 100% { transform: translate(0, 0) rotate(0deg); opacity: 0.3; }
            25% { transform: translate(20px, -15px) rotate(90deg); opacity: 0.5; }
            50% { transform: translate(-15px, 20px) rotate(180deg); opacity: 0.4; }
            75% { transform: translate(-20px, -10px) rotate(270deg); opacity: 0.5; }
          }
        `}</style>
      </div>
    </div>
  );
};