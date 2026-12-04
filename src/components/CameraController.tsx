import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { CameraShot } from '../data/episode1_data';

interface CameraControllerProps {
  frame: number;
  shots: CameraShot[];
  totalFrames: number;
}

export const CameraController: React.FC<CameraControllerProps> = ({ frame, shots, totalFrames }) => {
  const currentFrame = useCurrentFrame();

  // Find current shot
  const currentShot = shots.find(shot =>
    currentFrame >= shot.startFrame && currentFrame < shot.endFrame
  ) || shots[shots.length - 1];

  // Find next shot for smooth transition
  const nextShot = shots.find(shot => shot.startFrame > currentFrame);

  // Calculate progress within current shot
  const shotProgress = (currentFrame - currentShot.startFrame) / (currentShot.endFrame - currentShot.startFrame);

  // Interpolate camera position and lookAt
  const position = currentShot.position;
  const lookAt = currentShot.lookAt;

  // In a real 3D renderer, this would control the Three.js camera
  // For Remotion with HTML/CSS, we'll use CSS transforms on a container
  // This is a placeholder that would be connected to the actual camera

  return (
    <div
      style={{
        position: 'absolute',
        top: 0, left: 0, width: '100%', height: '100%',
        transform: `translate3d(${-position[0] * 100}px, ${-position[1] * 100}px, ${-position[2] * 100}px)`,
        transformStyle: 'preserve-3d',
        perspective: '1000px',
      }}
    >
      {/* Camera data for debugging */}
      <div style={{
        position: 'fixed', top: 60, right: 20, zIndex: 1000,
        background: 'rgba(0,0,0,0.7)', color: '#d4a843',
        padding: '8px 12px', borderRadius: '4px', fontSize: '12px',
        fontFamily: 'monospace', pointerEvents: 'none',
      }}>
        Shot: {currentShot.type} ({currentShot.startFrame}-{currentShot.endFrame})<br/>
        Pos: [{position[0].toFixed(1)}, {position[1].toFixed(1)}, {position[2].toFixed(1)}]<br/>
        LookAt: [{lookAt[0].toFixed(1)}, {lookAt[1].toFixed(1)}, {lookAt[2].toFixed(1)}]<br/>
        Progress: {(shotProgress * 100).toFixed(0)}%
      </div>
    </div>
  );
};