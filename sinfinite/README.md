# Sinfinite™

**DAW & Doll** — a browser mascot studio. Music on the fly with Mascot Si.

Built by YouTube artist [@DroidShane](https://www.youtube.com/@DroidShane), in partnership with **YouMake AI: Super Intelligence** on the Google Play Store ([youmake.ai](https://www.youmake.ai/), [Poe](https://poe.com/youmakeai)).

Creators dress a talking-head mascot the way you dress a doll, then bind the performance to a beat. The mouth, eyes, and antenna follow the audio. Stop-motion frames, swappable lip art, and a bundled track ship with the page, so the demo runs without an account.

This folder is one studio with two hosts.

**GitHub Pages** serves the client. The interface, local audio synthesis, and the canvas animation run in the visitor’s browser. They do not call Perchance.

**Perchance** serves the cloud plugins. `main.pjs` imports `ai-text-plugin`, `text-to-image-plugin`, and `kv-plugin`. Those imports only resolve inside Perchance’s editor and its iframe bridge. The live generator is [perchance.org/sinfinite](https://perchance.org/sinfinite). Pasting this tree back into that editor is how you get a working fork with live generation. Steps are in [PERCHANCE.md](PERCHANCE.md).

Open the demo from the repository root. GitHub Pages should publish `/ (root)`.

## Try the front end

From this folder:

```bash
python3 -m http.server 8080
```

Then open [http://127.0.0.1:8080/](http://127.0.0.1:8080/). Use a local server. Opening `index.html` as a file breaks audio and image fetches.

What runs with no account and no plugin:

- Mascot Si on the square stage. The visor mouth, eyes, and antenna react to the loaded track.
- **Sing** on the bundled song, or your own audio upload.
- **Stop-motion**: pose frames, step timing, beat snap, and per-frame motion.
- Face calibration. Drag, pinch, and twist the morph points. Nine neon lip-art overlays sit on the robot mouth.
- Your own pictures in the scene.
- A one-take video of the canvas plus the song (MP4 where the browser can mux it, otherwise WebM).
- Two pre-rendered lip-sync intros, female and male, with no API key.
- Device speech, SAM, meSpeak, and Paradee. Those synthesizers run locally. Gemini’s seven named voices can speak new lines only after you paste your own key from [Google AI Studio](https://aistudio.google.com/api-keys).

Chat replies, AI pictures, and Auto Make look for `root.generateText` and `root.generateImage`. On GitHub those are absent, so the control tells you the plugin is not loaded. They do not hit a Perchance URL. Save spots use `localStorage` instead of `kv-plugin`.

## Voice, in tiers

The studio stacks synthesis instead of one canned voice:

| Tier | What it is |
| --- | --- |
| Device speech | The browser’s own speech synthesis, for a zero-download read. |
| SAM and meSpeak | Small in-browser synthesizers, loaded on demand. |
| Paradee | Neural text-to-speech rendered to an MP3 you can preview, download, or drop back on the stage. |
| Gemini | Seven named voices — Aoede, Leda, Zephyr, Kore, Puck, Charon, Fenrir — including two pre-rendered intros. New lines use a free key from [Google AI Studio](https://aistudio.google.com/api-keys). Nothing is billed from this page. |

The first chat hello is a recorded Kore take in `src/beta_assets/audio/`, so that greeting never waits on a generator.

## Companion hardware

The same mascot is the face of a three-step hardware line. Figures are the roadmap, not a store listing.

| Phase | Shelf | What it is |
| --- | --- | --- |
| 1 · Core desk companion | $29.99 | Four-inch tethered desk piece. The browser does the voice and the lip-sync. Illustrative factory cost about $5.50. |
| 2 · Bluetooth companion | $129.99 | Wireless pair to the DAW & Doll page on a phone or laptop. Sings and lip-syncs the track in real time. Illustrative factory cost about $24. |
| 3 · Autonomous walker | $1,299.99 | Mobile walking robot with onboard processing and lookup. A flagship manufacturing partnership, not the first bill of materials. Illustrative factory cost about $320. |

Phase 1 is the piece this web demo already stands in for: a screen, a speaker, and a cable, with the studio in the browser.

## Layout

HTML, CSS, and JavaScript are separate from the Perchance lists.

```
index.html          interface (Pages entry, and the Perchance HTML panel)
main.pjs            raw Perchance lists: three plugin imports and $meta
PERCHANCE.md        how to paste this tree back into the editor
src/boot.css        first paint
src/style.css       the rest of the layout
src/pages-host.js   localStorage stand-in for kv, skipped on perchance.org
src/bot.js          audio graph, analyser, face loop
src/stopmotion.js   pose grid and frame timing
src/mouth-sync.js   lip-sync gestures
src/voice.js        local and bring-your-own voice tiers
src/1strun_assets/  Mascot Si photos, lip art, song, intros
src/beta_assets/    voice samples and the safety filter
src/README.md       module-by-module map of the scripts
```

## Publish on GitHub Pages

1. Push this folder as the repository root (`index.html` beside `main.pjs` and `src/`).
2. Open **Settings → Pages**.
3. Deploy from the branch you pushed, folder **`/ (root)`**.
4. `.nojekyll` is already here so Pages will not hide asset files.

Project pages live at `https://<user>.github.io/<repo>/`. Every asset path is relative to `index.html`, so that prefix works without a rewrite.

Visitors get the front-end demo immediately. Cloud generation stays on [perchance.org/sinfinite](https://perchance.org/sinfinite), or on a fork you paste together using [PERCHANCE.md](PERCHANCE.md).

Save spots use the browser’s local storage when the page is not running inside Perchance.

## License

The source of this demo is [MIT](LICENSE), copyright 2026 Shane Alan Kanode.

The Sinfinite™ mascot, its look, and “Crazy (Remix)” are not in that grant. Do not lift them into another product or upload them as your own work.
