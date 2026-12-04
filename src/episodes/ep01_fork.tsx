import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate, Sequence, Easing } from 'remotion';
import { CharacterArty } from '../characters/CharacterArty';
import { CharacterMira } from '../characters/CharacterMira';
import { CharacterToby } from '../characters/CharacterToby';
import { CharacterCat } from '../characters/CharacterCat';
import { SubtitleSystem } from '../components/SubtitleSystem';
import { CameraController } from '../components/CameraController';
import { SceneMap } from '../scenes/SceneMap';
import { SceneVenice1004 } from '../scenes/SceneVenice1004';
import { ScenePriestBan } from '../scenes/ScenePriestBan';
import { SceneCatherineFrance } from '../scenes/SceneCatherineFrance';
import { SceneLouisXIV } from '../scenes/SceneLouisXIV';
import { SceneForkEvolution } from '../scenes/SceneForkEvolution';
import { SceneMiraTablet } from '../scenes/SceneMiraTablet';
import { SceneTimelineGraphic } from '../scenes/SceneTimelineGraphic';
import { SceneMiraSmile } from '../scenes/SceneMiraSmile';
import { SceneToby2Tine } from '../scenes/SceneToby2Tine';
import { SceneToby3Tine } from '../scenes/SceneToby3Tine';
import { SceneToby4Tine } from '../scenes/SceneToby4Tine';
import { SceneModernRestaurant } from '../scenes/SceneModernRestaurant';
import { ScenePieChart } from '../scenes/ScenePieChart';
import { SceneCatKnockFork } from '../scenes/SceneCatKnockFork';
import { SceneArtyCloseNotebook } from '../scenes/SceneArtyCloseNotebook';
import { SceneTobySoupFail } from '../scenes/SceneTobySoupFail';
import { SceneOutro } from '../scenes/SceneOutro';
import { TitleCard } from '../components/TitleCard';
import { Background } from '../components/Background';
import { AudioManager } from '../components/AudioManager';
import { SCRIPT_DATA, CAMERA_SHOTS, TOTAL_FRAMES } from '../data/episode1_data';

export const EP01_Fork: React.FC<{ preview?: boolean }> = ({ preview }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Progress 0-1
  const progress = frame / TOTAL_FRAMES;

  // Spring for smooth transitions
  const smoothProgress = spring(frame, {
    fps,
    damping: 120,
    stiffness: 180,
    precision: 0.01,
  });

  return (
    <>
      <AudioManager frame={frame} fps={fps} />
      <Background frame={frame} />

      {/* Characters - always in scene, animated by scenes */}
      <CharacterArty frame={frame} />
      <CharacterMira frame={frame} />
      <CharacterToby frame={frame} />
      <CharacterCat frame={frame} />

      {/* Camera Controller */}
      <CameraController frame={frame} shots={CAMERA_SHOTS} totalFrames={TOTAL_FRAMES} />

      {/* Scene Sequence - each scene handles its own visibility timing */}
      <Sequence from={0} to={TOTAL_FRAMES}>
        <SceneMap frame={frame} />
        <SceneVenice1004 frame={frame} />
        <ScenePriestBan frame={frame} />
        <SceneCatherineFrance frame={frame} />
        <SceneLouisXIV frame={frame} />
        <SceneForkEvolution frame={frame} />
        <SceneMiraTablet frame={frame} />
        <SceneTimelineGraphic frame={frame} />
        <SceneMiraSmile frame={frame} />
        <SceneToby2Tine frame={frame} />
        <SceneToby3Tine frame={frame} />
        <SceneToby4Tine frame={frame} />
        <SceneModernRestaurant frame={frame} />
        <ScenePieChart frame={frame} />
        <SceneCatKnockFork frame={frame} />
        <SceneArtyCloseNotebook frame={frame} />
        <SceneTobySoupFail frame={frame} />
        <SceneOutro frame={frame} />
      </Sequence>

      {/* Title Card (Hook) */}
      <TitleCard frame={frame} fps={fps} />

      {/* Subtitle System */}
      <SubtitleSystem frame={frame} script={SCRIPT_DATA} fps={fps} />

      {/* Preview indicator */}
      {preview && (
        <div style={{
          position: 'absolute',
          top: 20,
          right: 20,
          color: 'white',
          fontSize: 24,
          fontFamily: 'monospace',
          background: 'rgba(0,0,0,0.7)',
          padding: '8px 16px',
          borderRadius: 8,
          zIndex: 1000,
        }}>
          PREVIEW MODE - Frame: {frame}/{TOTAL_FRAMES}
        </div>
      )}
    </>
  );
};