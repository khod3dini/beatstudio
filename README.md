# Beat Studio

Audio-reactive beat visualizer and browser-based video editor for Reels, TikTok, YouTube Shorts, square posts, and widescreen YouTube videos.

All audio decoding, visualization, project storage, MIDI extraction, and video rendering run locally in the browser—no backend server required.

## Features

- **Audio-Reactive Visual Elements**: Arrangement lanes, radial spectrum, orbit, score tracker, MIDI piano roll, waveform, 12-band matrix equalizer, progress bar, spinning/rounded cover art, customizable title card, text boxes, images, video layers, and animated stickers.
- **Multi-Track Timeline**: Selection, razor split, ripple edit, track-select forward, slip, hand, and zoom tools; snapping, markers, In/Out loop region, fades, per-clip mute/lock, undo/redo, and copy/paste/duplicate shortcuts.
- **Audio & MIDI Engine**: Upload songs, stems, and sound effects with waveform peaks. Import `.mid`/`.midi` files or extract drums, melody, and bass MIDI directly from audio and export `.mid`.
- **Auto Edit**: Build beat- or kick-synced edits from stock footage (NASA works without a key; Pexels and Pixabay support optional free API keys) with beat-reactive punch, shake, RGB split, slices, wash, and invert effects.
- **Themes & Safe Zones**: 7 built-in style presets (Aero, Aqua, Metro, Tiles, Chrome, Pop, Holo), 11 palettes, night mode, animated decorations, custom fonts, alignment/spacing tools, guides, grid, rule of thirds, and 9:16 safe zones for Instagram Reels, TikTok, and YouTube Shorts.
- **Video Export**: Frame-by-frame WebCodecs H.264 + AAC MP4 export with fast-start MP4 validation, fragmented MP4 remuxing, platform presets, and a real-time `MediaRecorder` fallback.
- **Local Persistence & Responsive UI**: Save projects, media, and reusable templates in IndexedDB, import/export template JSON files, and edit comfortably on both desktop and mobile (bottom navigation bar + bottom sheet panel).

## Project Structure

```text
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD pipeline
├── index.html                     # App shell, Google Fonts, and metadata
├── public/.nojekyll               # Prevents Jekyll processing on GitHub Pages
├── src/
│   ├── main.tsx                   # App entry point
│   ├── index.css                  # Design tokens, layout, and responsive styles
│   └── studio/
│       ├── engine.js              # Canvas renderer, audio, timeline, MIDI, export, storage
│       ├── utils.ts               # Pure helpers (timecode, palettes, aspect ratios, H.264, VLQ)
│       └── utils.test.ts          # Unit tests (node:test)
├── vite.config.ts                 # Relative base path for GitHub Pages compatibility
└── package.json
```

## Local Development

Requires **Node.js 20+**.

```bash
npm install
npm run dev      # Start local dev server at http://localhost:3000
npm test         # Run unit tests
npm run lint     # Type-check with TypeScript
npm run build    # Build production bundle into dist/
npm run preview  # Preview the production build locally
```

## Deploy to GitHub Pages

1. Push this repository to GitHub on the `main` branch.
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` automatically runs tests, builds the app with relative asset paths (`base: './'`), and publishes `dist/` to GitHub Pages.

You can also trigger a manual deploy anytime from the **Actions** tab using **Deploy to GitHub Pages → Run workflow**.

## Browser Notes

- **Smooth MP4 Export** uses WebCodecs (`VideoEncoder` + `AudioEncoder`) and works best in desktop Chrome or Edge.
- Other browsers automatically fall back to the **Real-time** `MediaRecorder` engine.
- Projects and imported media are stored locally in your browser's **IndexedDB**, so clearing site data removes saved projects.
