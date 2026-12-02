# Pop-up desk animation

Three.js paper-card animation with hand-drawn artwork, content-driven sticker motion, swappable card themes and three alternate desk environments.

## Current checkpoint

- Original 15-card animation: approximately 35 seconds at 60 fps.
- Paper bending, layered stickers, camera moves, depth of field, the 28–29 second folding wave and motion blur are implemented.
- Three alternate card themes: `ui`, `motion`, `design`. Each has **three illustrated demo cards** and a 15-entry copy plan. Slots 3–14 currently retain the original cards; these are not complete alternate 15-card films.
- Three alternate environments: `night`, `studio`, `cafe`. The default is `shoji`.
- Review videos, contact sheets and the complete copy plans are in [`out/demo/`](out/demo/).
- No theme or environment has been selected by the user yet. This checkpoint does not imply approval.

See [`CHECKPOINT.md`](CHECKPOINT.md) for the saved state, limitations and restart instructions.

## Requirements

- Node.js and npm.
- Google Chrome. Capture scripts currently use the Windows executable path `C:/Program Files/Google/Chrome/Application/chrome.exe`.
- FFmpeg / FFprobe on `PATH` for rendering and contact sheets.
- Python with NumPy for `audio.py`; Pillow is also used by comparison-sheet utilities.

## Run locally

Run in this directory:

```powershell
npm ci
```

```powershell
node server.mjs
```

Open `http://127.0.0.1:5178/` in a browser. The animation starts with a play/pause button and a time scrubber.

## Swap cards and rooms

Append URL parameters in the browser:

- `?theme=ui`, `?theme=motion`, or `?theme=design`: use a demo theme.
- `?room=night`, `?room=studio`, or `?room=cafe`: change the environment.
- `?theme=ui&room=cafe`: combine a theme and an environment.
- `?swap=4:gsap,7:tldraw`: replace individual slots (zero-based).
- `?cards=tailwind,motion,penpot`: replace the first slots; unspecified slots retain the selected theme.
- `?t=28.6`: pause at a particular time.

Original theme and room: `?theme=original&room=shoji`.

Registries: `src/lineup.js`, `src/cards/index.js`, `src/rooms/index.js`.

## Render

Full-resolution original lineup, without audio:

```powershell
node render.mjs out/video_only.mp4 1440 1800
```

Render a demo theme and room:

```powershell
$env:QS='&theme=ui&room=cafe'; node render.mjs out/video_ui_cafe.mp4 1440 1800
```

Clear the render override before returning to the default:

```powershell
Remove-Item Env:QS -ErrorAction SilentlyContinue
```

Capture selected frames:

```powershell
$env:NOREF='1'; $env:TAG='review_'; node snap.mjs out/review.jpg 1.8 20.5 28.6 31.6
```

`finish.sh` synthesizes the soundtrack and muxes the final video. Its comparison and contact-sheet steps require a local `ref/original.mp4`, which is deliberately not included in Git. Run that script from Git Bash only when the local reference is available.

## Files kept local

`node_modules/`, `ref/`, `snaps/`, final large renders directly under `out/`, credentials and local configuration are excluded from Git. Existing local files are not deleted. Source, the dependency lockfile, scripts and the six review clips plus stills under `out/demo/` are included.

The reference footage is not redistributed. The soundtrack is synthesized by `audio.py`. New theme illustrations are original schematic drawings, not copies of tool logos.

## Checks

There is currently no automated test suite: the default npm test command is a placeholder and fails by design. The demos were rendered and visually reviewed before this checkpoint. Syntax checks and demo-file validation are recorded in `CHECKPOINT.md`; they do not replace a full render after future changes.
