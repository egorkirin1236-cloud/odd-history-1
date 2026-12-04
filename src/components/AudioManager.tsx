import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { SCRIPT_DATA } from '../data/episode1_data';

export const AudioManager: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const currentFrame = useCurrentFrame();

  // In a real production, you'd have actual audio files
  // This component manages audio cues and could trigger Web Audio API
  // For now, it's a placeholder for the audio system

  // Check if any character is speaking
  const isSpeaking = SCRIPT_DATA.some(line =>
    currentFrame >= line.startFrame &&
    currentFrame < line.startFrame + line.durationFrames &&
    line.text.trim() !== ''
  );

  // Audio context for procedural sounds
  // This would be initialized once in a real app

  return (
    <>
      {/* Audio element for background music */}
      <audio
        id="bg-music"
        src="/audio/background-music.mp3"
        loop
        volume={0.3}
        autoPlay
        muted={true} // Browser policy - user must interact first
        style={{ display: 'none' }}
      />

      {/* Sound effects would be triggered here */}
      {isSpeaking && (
        <div
          style={{
            position: 'fixed', bottom: 100, right: 20, zIndex: 1000,
            background: 'rgba(0,0,0,0.7)', color: '#009688',
            padding: '4px 8px', borderRadius: '4px', fontSize: '11px',
            pointerEvents: 'none',
          }}
        >
          🎵 Speaking...
        </div>
      )}

      <script dangerouslySetInnerHTML={{
        __html: `
          // Audio initialization (runs once)
          if (!window.audioInitialized) {
            window.audioInitialized = true;
            window.audioContext = new (window.AudioContext || window.webkitAudioContext)();

            // Master gain
            window.masterGain = window.audioContext.createGain();
            window.masterGain.gain.value = 0.5;
            window.masterGain.connect(window.audioContext.destination);

            // Sound generators
            window.playTone = (freq, duration, type = 'sine', volume = 0.1) => {
              const osc = window.audioContext.createOscillator();
              const gain = window.audioContext.createGain();
              osc.type = type;
              osc.frequency.value = freq;
              gain.gain.value = volume;
              osc.connect(gain);
              gain.connect(window.masterGain);
              osc.start();
              gain.gain.exponentialRampToValueAtTime(0.001, window.audioContext.currentTime + duration);
              osc.stop(window.audioContext.currentTime + duration);
            };

            // Character voice signatures
            window.playCharacterSound = (character) => {
              const signatures = {
                arty: [220, 330, 440], // Low, warm
                mira: [440, 660, 880], // Higher, precise
                toby: [550, 825, 1100], // Bright, energetic
                narrator: [180, 270, 360], // Deep, storytelling
              };
              const notes = signatures[character] || signatures.narrator;
              notes.forEach((freq, i) => {
                setTimeout(() => window.playTone(freq, 0.15, 'triangle', 0.05), i * 30);
              }
            };
          }

          // React to frame changes (this is a simplified version)
          // In reality, you'd use Remotion's useCurrentFrame hook to trigger sounds
        `
      }} />
    </>
  );
};