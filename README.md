# Odd History - Episode 1: Why the Fork Took 400 Years

Remotion Studio project for creating the first episode of "Odd History" - a 60-second vertical short (9:16) in the style of RicksClips3000.

## 🎬 Project Overview

- **Duration**: 60 seconds (1800 frames @ 30 FPS)
- **Format**: Vertical 1080x1920 (9:16)
- **Style**: Cel-shaded 2D characters with procedural animation
- **Characters**: Professor Arty Quint, Mira Volkova, Toby Alexander, Schrödinger Cat

## 📁 Project Structure

```
remotion-odd-history/
├── package.json
├── tsconfig.json
├── src/
│   ├── index.ts                    # Entry point
│   ├── composition.tsx             # Composition definition
│   ├── data/
│   │   └── episode1_data.ts        # Script, camera shots, timing, colors
│   ├── characters/
│   │   ├── CharacterArty.tsx       # Professor Arty Quint
│   │   ├── CharacterMira.tsx       # Mira Volkova
│   │   ├── CharacterToby.tsx       # Toby Alexander
│   │   └── CharacterCat.tsx        # Schrödinger Cat
│   ├── components/
│   │   ├── SubtitleSystem.tsx      # RTL Hebrew subtitles
│   │   ├── CameraController.tsx    # Camera shots
│   │   ├── TitleCard.tsx           # Hook title animation
│   │   ├── Background.tsx          # Animated background
│   │   └── AudioManager.tsx        # Audio cues
│   ├── scenes/
│   │   ├── SceneMap.tsx            # Venice 1004 map
│   │   ├── SceneVenice1004.tsx
│   │   ├── ScenePriestBan.tsx      # Church bans fork
│   │   ├── SceneCatherineFrance.tsx # Catherine de Medici
│   │   ├── SceneLouisXIV.tsx       # Sun King refuses
│   │   ├── SceneForkEvolution.tsx  # 2→3→4 tines
│   │   ├── SceneMiraTablet.tsx     # Mira's tablet (Tang Dynasty)
│   │   ├── SceneTimelineGraphic.tsx # China vs Europe timeline
│   │   ├── SceneMiraSmile.tsx      # Rare smile + "Citation needed"
│   │   ├── SceneToby2Tine.tsx      # Toby fails with 2-tine
│   │   ├── SceneToby3Tine.tsx      # Toby stuck with 3-tine
│   │   ├── SceneToby4Tine.tsx      # Toby wins with 4-tine
│   │   ├── SceneModernRestaurant.tsx # Fork vs Chopsticks
│   │   ├── ScenePieChart.tsx       # Global utensil stats
│   │   ├── SceneCatKnockFork.tsx   # Schrödinger knocks fork
│   │   ├── SceneArtyCloseNotebook.tsx # Payoff - Arty closes notebook
│   │   ├── SceneTobySoupFail.tsx   # Toby fails soup with fork
│   │   └── SceneOutro.tsx          # Logo + CTA
│   └── styles/
│       └── globals.css             # Global styles
└── public/
    ├── audio/                      # Audio files (add your own)
    │   ├── background-music.mp3
    │   ├── voice-arty.mp3
    │   ├── voice-mira.mp3
    │   ├── voice-toby.mp3
    │   └── sfx/
    └── fonts/                      # Custom fonts (optional)
```

## 🚀 Quick Start

### 1. Install Dependencies
```bash
cd remotion-odd-history
npm install
```

### 2. Start Remotion Studio (Development)
```bash
npm start
```
This opens Remotion Studio at `http://localhost:3000` where you can:
- Scrub through the timeline
- Preview frames in real-time
- Inspect component props
- Debug animations

### 3. Render Final Video
```bash
# High quality render
npm run build

# Preview render (faster, lower quality)
npm run build:preview

# Render single frame (for thumbnails)
npm run still
```

Output: `out/ep01.mp4` (or `ep01-preview.mp4`)

## 🎨 Customization

### Modify Timing
Edit `src/data/episode1_data.ts`:
- `SCRIPT_DATA` - Subtitle timing and text
- `CAMERA_SHOTS` - Camera positions per segment
- `COLORS` - Character color palette

### Character Appearance
Edit character components in `src/characters/`:
- Colors, proportions, accessories
- Animation behaviors (breathing, speaking, gestures)

### Scenes
Each scene in `src/scenes/` handles a specific story beat:
- Controls its own visibility via `isActive(frame, start, end)`
- Animates using `progress()` and `interpolate()` from Remotion

### Add Audio
1. Place audio files in `public/audio/`
2. Update `AudioManager.tsx` to load and sync with frames
3. Use Remotion's `<Audio>` component for timeline-synced audio

## 📝 Episode Script Summary

| Segment | Frames | Time | Content |
|---------|--------|------|---------|
| Hook | 0-60 | 0:00-0:02 | Arty eats spaghetti with hands |
| Venice 1004 | 60-150 | 0:02-0:05 | Byzantine princess brings fork |
| Priest Ban | 150-240 | 0:05-0:08 | Church calls fork "devil's tool" |
| Catherine de Medici | 240-330 | 0:08-0:11 | Brings forks to France |
| Louis XIV | 330-420 | 0:11-0:14 | Sun King refuses |
| Fork Evolution | 420-510 | 0:14-0:17 | 2→3→4 tines |
| Mira Tablet | 510-630 | 0:17-0:21 | Tang Dynasty chopsticks |
| Timeline | 630-750 | 0:21-0:25 | 2500 year gap graphic |
| Mira Smile | 750-810 | 0:25-0:27 | "Citation needed" |
| Toby 2-tine | 810-960 | 0:27-0:32 | Fails spectacularly |
| Toby 3-tine | 960-1050 | 0:32-0:35 | Stuck in teeth |
| Toby 4-tine | 1050-1140 | 0:35-0:38 | Victory! (forgets to chew) |
| Modern Restaurant | 1140-1260 | 0:38-0:42 | Fork vs Chopsticks |
| Pie Chart | 1260-1350 | 0:42-0:45 | Global stats |
| Cat Moment | 1350-1395 | 0:45-0:46 | Schrödinger knocks fork |
| Arty Payoff | 1395-1530 | 0:46-0:51 | "Church thought you're devil worshippers" |
| Toby Soup | 1530-1650 | 0:51-0:55 | Mira hands spoon |
| Outro | 1650-1800 | 0:55-1:00 | Logo + Subscribe CTA |

## 🔧 Technical Details

### Remotion Version
- Remotion 4.0.0
- React 18.2.0
- TypeScript 5.3.3

### Animation Approach
- **Frame-based**: All animations driven by `useCurrentFrame()`
- **Declarative**: `interpolate()`, `spring()`, `progress()` for smooth transitions
- **Component-based**: Each scene/character is a self-contained React component
- **CSS-in-JS**: Inline styles with `<style jsx>` for animations

### Performance Tips
- Use `will-change: transform, opacity` on animated elements
- Limit DOM nodes - use SVG for complex graphics
- `pointer-events: none` on overlay elements
- `transform3d` for GPU acceleration

## 📤 Export Settings

For YouTube Shorts:
- **Codec**: H.264 (MP4)
- **Resolution**: 1080x1920
- **FPS**: 30
- **Bitrate**: 8-12 Mbps
- **Audio**: AAC 128kbps+

Remotion handles this automatically with `npm run build`.

## 🐛 Troubleshooting

### Studio won't start
```bash
# Clear cache
npx remotion studio --clear-cache
# Or delete node_modules and reinstall
rm -rf node_modules package-lock.json && npm install
```

### Render fails
- Check console for specific frame errors
- Ensure no async operations in render components
- Verify all imports are correct

### Fonts not loading
- Add fonts to `public/fonts/` and reference in `globals.css`
- Or use Google Fonts (already configured for DM Serif Display + IBM Plex Sans Hebrew)

## 📚 Resources

- [Remotion Documentation](https://www.remotion.dev/docs)
- [Remotion Studio Guide](https://www.remotion.dev/docs/studio)
- [Animation API](https://www.remotion.dev/docs/animation)
- [Rendering](https://www.remotion.dev/docs/rendering)

## 📄 License

MIT - Feel free to use for your own Odd History episodes!