# Paste this studio back into Perchance

GitHub Pages runs the browser. Perchance runs the cloud plugins. The same files are both.

The live generator is [perchance.org/sinfinite](https://perchance.org/sinfinite).

## What stays in the browser

On GitHub Pages, or any static host, these work with no Perchance account:

- The page in `index.html`
- Layout in `src/boot.css` and `src/style.css`
- Audio-reactive animation, stop-motion, calibration, uploads, and local voice synthesis in `src/*.js`
- Mascot photos, lip art, the bundled track, and the pre-rendered voice takes

`src/pages-host.js` only fills in `kv` with `localStorage` when the hostname is not `perchance.org`. It does not call a Perchance endpoint.

Chat text, AI pictures, and Auto Make call `root.generateText` and `root.generateImage`. Those exist only inside Perchance’s iframe bridge. If they are missing, the button says the plugin is not loaded. Nothing in this repository fetches an unauthenticated plugin URL.

## What stays on Perchance

`main.pjs` is the raw list file. It imports three hosted plugins:

- `ai-text-plugin` → `generateText`
- `text-to-image-plugin` → `generateImage`
- `kv-plugin` → `kv`

Perchance’s editor is the only place that resolves `{import:...}` and injects those objects. Copying the JavaScript to GitHub does not copy that bridge.

## Fork it inside the editor

1. Open [perchance.org/sinfinite](https://perchance.org/sinfinite) and duplicate the generator, or create a new one.
2. **Lists:** replace the list editor with the contents of [`main.pjs`](main.pjs). Leave the three imports and the `$meta` block intact.
3. **HTML:** replace the HTML editor with [`index.html`](index.html).
4. **Files:** upload the `src/` folder so the paths stay `src/style.css`, `src/bot.js`, `src/1strun_assets/…`, and the rest. Do not rename that folder. Both hosts load those relative URLs.
5. Save and open the generator. On `perchance.org`, `pages-host.js` steps aside and the imported `kv` plugin is the one that stores save spots.

Your fork then has live cloud generation. The GitHub copy stays the front-end demo.
