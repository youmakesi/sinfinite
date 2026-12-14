# Sinfinite Lip-Sync Mascot Studio

Browser-based audio-reactive lip-sync studio, stop-motion sequencer, and interactive mascot hub built by **DroidShane** under **YouMake AI: Super Intelligence**.

## Architecture & Dual-Host Setup

Sinfinite runs from a unified codebase hosted on GitHub Pages (`https://youmakesi.github.io/sinfinite/`) while bridging seamlessly into Perchance (`perchance.org/sinfinite`) via a single-line `src/boot/boot.js` loader:

- **GitHub Pages (Static Studio):** Hosts `index.html`, the core engine scripts, UI stylesheets, mascot frames, audio tracks, and video loops. Visitors can run the lip-sync visualizer, stop-motion timeline, audio player, and retro UI directly in the browser without Perchance dependencies.
- **Perchance Bridge (Cloud Plugins):** When loaded through the Perchance one-line bootloader, the studio unlocks cloud AI features (`ai-text-plugin`, `text-to-image-plugin`, and `kv-plugin`) for the Muse chatbot, FLUX AI generator, and persistent saves while pulling heavy media assets directly from GitHub to keep Perchance backups lightweight.

## Key Features

- **Audio-Reactive Lip-Sync:** Real-time amplitude and frequency tracking drives Mascot Si mouth states and facial expressions across uploaded audio or built-in tracks.
- **Custom Visuals & Retro Mode:** Swap backgrounds, upload custom mascot assets, toggle the centered Retro theme, and export video loops.
- **Direct GitHub Access:** Includes a floating GitHub badge linking straight to the `youmakesi/sinfinite` repository for open-source browsing and updates.

## Licensing & Attribution

Code is open-source under the MIT License. The DroidShane / Mascot Si™ artwork, brand trade dress, and all music tracks in the playlist are original works of DroidShane / YouMake AI and are not free to reuse. Exported WebM videos are for personal viewing only—do not re-upload the mascot, app, or music as your own.

## Developer notes

- The Perchance HTML panel contains exactly one line: the loader script tag for `src/boot/boot.js`.
- `main.pjs` imports the three plugins: `ai-text-plugin`, `text-to-image-plugin` and `kv-plugin`.
- Code changes go to GitHub. Perchance only holds the loader line and `main.pjs`.
- On every change, bump the `?v=` value in `src/boot/boot.js` (the `VERSION` constant) and in `index.html`, and in the Perchance loader line.
- `boot.js` runs a host gate before loading anything. It allows only `youmakesi.github.io/sinfinite` and the `perchance.org` generator slug `sinfinite`.
- Media loads from GitHub Pages. Audio, video and images used on a canvas are requested with `crossorigin` so they work when the page runs inside Perchance.
