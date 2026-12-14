# SINFINITE - mascot page (simple, sings, exports, custom mode, chat)

Talk-back avatar: chat + sing + export + visitor custom mode. No quote rotation.

- `main.pjs`: title + plugin imports only (quotes removed).
- `index.html` (repository root): Pages entry shell. It holds only a `<script>` tag for `src/boot/boot.js?v=...`.
- Perchance HTML panel: exactly one line, the loader script tag for `https://youmakesi.github.io/sinfinite/src/boot/boot.js?v=...`.
- `src/boot/boot.js`: shared boot loader for both hosts. It runs the host gate (only `youmakesi.github.io/sinfinite/` and the `perchance.org` slug `sinfinite` are allowed), sets `window.SINFINITE_BASE` (empty on Pages, the Pages URL on Perchance), loads the stylesheets, injects `src/partials/app.html`, loads the 31 scripts in the original order (bot-core, avatar-bot, ... help-tips), then injects `src/partials/footer.html`. The page stays hidden until the scripts have run. `VERSION` in this file, the `?v=` in `index.html`, and the `?v=` in the Perchance loader line must match and be bumped on every change.
- `src/partials/app.html`: page markup (header, canvas, buttons, panels, audio/video elements), with no scripts or styles.
- `src/partials/footer.html`: footer markup, injected after the scripts.
- `src/styles/`: all page CSS in load order: `boot.css` (first paint), `base.css`, `components.css`, `themes.css`.
- `src/js/`: the classic scripts, sharing window globals. `src/assets/proprietary_filter/filter.js` loads between `memory.js` and `voice.js`.
- `src/assets/`: media kept as files: `audio/`, `branding/`, `lips/`, `mascot/`, `video/`, `proprietary_filter/`. Audio, video and canvas images are requested with `crossorigin="anonymous"` so they work inside Perchance.
- `src/docs/`: debrief and how-to notes.
- Module map (kept for reference):
  - `src/js/session.js` — session stash + sweeps (photo/track stash, stop + work
    progress holds, blob-URL hold/release, ↩ Restore-row sync).
  - `src/js/panels.js` — exclusive panels (show/home/back), parkOnPanel,
    Mascot/Avatar mode + suite toggle, guides preference, cal dock offset,
    Playlist Builder drawer (rows, queue, trim, Auto/Built-in, save/restore).
  - `src/js/playlist.js` — Playlist transport deck (Row 2: ⏮ Back,
    ⏭ Next, `#shuffleToggle` checkbox, icon-only Mute 🔊/🔇) + live countdown ticker. Owns the
    queue-first advance order by wrapping `playlistNext`: checking Shuffle
    Fisher-Yates shuffles the visible rows via `applyShuffleOrder()` (never
    hides — `#builtInToggle` alone controls visibility), unchecking restores
    canonical 01–10 order; Next/Back/Auto step sequentially through the
    rendered screen order. Persists `sinfinite.shuffle.v1`; muted lip-sync is
    kept alive by the mute-drive branch in `bot-core.js -> analyze()`.
    24px circular speed cookie on Preview (inline SVG `×>>`/`×>>>`/`×>` vectors
    cycling 1.0x → 1.5x → 2.0x, persisted, isolated via stopPropagation). Reads trim end bounds via
    `clipBoundsForEl()`. Output safety: track switches never revoke a `blob:` URL
    still referenced by a playlist entry (`releaseOrphanUrl()`), dead user URLs
    re-hydrate from IndexedDB (`idbUserTrackGet()`), every load re-asserts
    `song.muted = window.isMuted` and resumes a suspended `AudioContext`.
  - `src/js/uploads.js` — 🖼️ Upload Pic/s (Solo/Array pickers, audio hookup,
    reset/remove, ↩ Restore + 🗑 Delete-last-session rows). Pose-set upload
    captures both seeds AFTER releasePoseSet (release clears them): parked
    Avatar morphs (non-pristine) → poseSeedMorphs, parked Mascot glow
    (mouth/eye/pink placed or extra orbs) → poseSeedGlow; kv prefills only
    fill frames still empty and the frame-0 live apply is skipped if the
    user parked since (dirtiness-guarded).
  - `src/js/stopmotion.js` — pose engine + 🎞️ Stop Motion Creator grid,
    decimal step-timer, beat-snap, per-frame orb swapping + photo Align,
    corner ⏭ skip, History card (👤 Use Avatar settings / 🤖 Use Mascot
    settings + newest-12 saved rows per suite, lock-guarded). Fresh Mascot
    frames paste poseSeedGlow (parked visor + extra orbs) instead of a
    wipe-to-defaults; isLiveGlowParked() detects a parked visor. Main
    10-mascot pool: per-photo glow memory (mascotPoolGlow) + showMascot()
    central switcher (snapshot on leave, restore-or-kv-backfill on enter,
    per-photo mascot-pool-N hash so 💾 Save spots keys per photo);
    pristine-live never clobbers a stored park; Positions reset forgets
    the current photo's stored park. Avatar save points: 💾 Save points
    keeps the layout plus a ✦ snapshot per save; tapping a row (or its ↩
    button) loads those points onto the current photo; photo loads and
    fresh saves flash the list gold (the save button when empty); the
    Morph-points note and Auto Make's closing note point at it. Each bundled mascot photo opens on
    YOUR exact saved setup: src/js/mascot-pool-defaults.js bakes all 10 saved
    pool layouts verbatim (visor, mouth incl. lip art, rainbow, eyes, pink,
    orbs) and showMascot + boot apply the photo's own baked layout before
    the async kv backfill (newer saves still win on top). The main-page
    canvas drives its mouth from the same saved MX/MY (+50 suite offset,
    like the glow suite) — never a hardcoded spot — so saved offsets show
    on Main exactly as in the calibrator. Global Avatar default is the
    user's 11/27 21:00 Avatar save baked into herDemoMorphs (same 9-orb layout:
    saucer split at 0.5101/0.6317 r0.082 str 5 corner 4 cross -0.3691
    feather 18 saturn -1 purse 0.25 master 0.75 plus the oval Fine-Tune
    str 4 corner -1 cross 0.1636 inner 0.7 feather 14.4 press 0
    saturn -0.25 purse -0.4 master 1 (gauges Size 5, Strength 8,
    Master 5, Corners 5, Cross 4, Feather 5, Saturn 4, Purse 7);
    circle pull pair / tubulous brow pair / pyramid apex-up nose /
    circle pull neck bottom (mirror of the brow circle);
    Master 1…10 scales the other sliders together, 5 = as set);
    fresh frames/photos inherit it. Two deliberate exceptions: global Lip art stays none
    (history had a different lip on each of 8 photos — no consensus) and
    eyeSet stays true (history's false is a robot-mode artifact; false
    would hide human-mode eyes until touched).
  - `src/js/calibrate.js` — morph card builder, ⧉ Replicate, card open/park/pop,
    touch tips.
  - `src/js/mouth-sync.js` — Lip Sync helpers (Fine-Tune card index, lip arrow)
    + pointer/drag-pinch-twist gesture engine. (Robot mouth mirror
    `robotMouthDrive`, Mouth sets/Tint and pink-glob drag stay in
    `src/js/glow-core.js` beside the glow renderer; photo Source/Delete-My-History
    wipe stay in their home files — see code headers.)
  - `src/js/bot-core.js` — shared state, Web Audio graph (`ensureGraph`,
    analyser, frame loop), take/export hooks, voice backend.
  - `src/js/avatar-bot.js` — human calibration coords, morph engine, avatar
    rendering (`drawMorph`/`drawMorphs`, visemes, Fine-Tune).
  - `src/js/mascot-bot.js` — mascot frames, EQ/eye/antenna glow, mascot
    rendering (`drawMascotFx`, rotation), frame-loop kickoff.
  - `src/js/streaming.js` — one-take song recorder (canvas+song capture,
    native MP4 where supported, 1 s timeslices, auto-download).
  - `src/js/page.js` — slim main entry: main-screen bindings (sing button,
    how-to, back/finish buttons, mode pills) + boot calls.
  - `src/js/voice.js` — Download AI Voice (Paradee neural TTS → MP3 preview,
    download, re-upload as track) + Make AI image (text-to-image → photo
    slot) panels and their exclusive toggles; chat/AI voice selectors share
    one synced voice.
  - `src/js/chat.js` — talk-back chat with Si (the bot; DroidShane is the artist):
    toggle panel, generateText persona (reads other bots' pasted words, chats
    back live), Paradee TTS through chatEl → same analyser so the mouth moves
    in sync, per-reply MP4/WebM takes with download links (recorder starts
    before the voice + short pre-roll so the first bar isn't clipped; 3s
    dead-air tail so the ending isn't lost), greeting + wink. Opening Chat
    lands on the Avatar; guides follow the same flow as every other module
    (guides preference + round canvas 📍 dial — no forced hide, takes
    hide while it talks and restore after per preference). A track row sits
    under the status line: ▶ Play current (same hardened play path as the
    canvas dial + Sing, label follows playback) / 🎵 Upload Audio (device
    picker, chat stays open) / 🎙️ Make AI voice (voice panel, 🔙 returns).
    Voice changer synced both ways with the AI voice maker (change one, all
    follow) + ⏹ Stop beside it; greeting is re-made if the voice changed.
    The first hello is a fixed pre-rendered take (src/assets/audio/chat-intro-kore.mp3)
    for every voice, so it never needs generating; later replies generate as before.
    After the hello the shared voice pops back to Heart with a brief gold flash
    on the chat voice picker as a reminder.
    Card order top→bottom: Track trio (▶ Play current / 🎵 Upload Audio /
    🎙️ Make AI voice, like the picture maker's row), message output with
    the two-line Anime - Gold Si ticket squeezed beside it, status toast,
    message row (Ask + Send), then Voice changer + Stop and Upload
    New / AI Maker below it. 🖼️ AI Maker opens Make-images tied to chat: dream one up, tap
    💬 Use for chat, and the face installs quietly — no calibrator nag,
    no guides popup, no auto-play — straight back to chat.
    Chat follows the main 👤 Avatar / 🤖 Mascot mode; the hello plays
    automatically on open (no Say hi button).
  - `src/js/glow-core.js`, `glow-orbs.js`, `glow-draw.js`, `glow-ui.js`,
    `glow-slots.js`, `glow-gestures.js`, `glow-frame.js` — the retired
    Robot-glow suite split seven ways (was one 104KB `legacy.js`): flags +
    tunables + mouth drive + colors; orb engine; soft-blend + human warps;
    cal bindings + orb list UI + resets; save spots; gesture engine;
    first-frame paint + suite switch + legacyDrawFrame. `src/assets/lips/` holds
    nine transparent neon lip-art PNGs (Line Pout … Pixel Wave) drawn over
    the robot mouth via the Lip art row (None = classic pill).
  - `src/styles/` — all page CSS in load order: `base.css` (resets, tokens, shell, stage, splash, calibration grid, responsive layout), `components.css` (pills, panels, menus, playlist drawer, trimmer, voice, modals, keyframes), `themes.css` (cosmic tokens + strict `retro-light`/`retro-dark` overrides, loads last).
  Classic scripts sharing window globals; cross-file calls are runtime-only.
  Details below (features described by file):
- 1080×1080 live canvas (random `src/assets/mascot/mascot-*.jpg` pose each load +
- audio-reactive visor mouth, eye glow,
    antenna plasma, head groove). 💬 Chat sits in the 4th button slot.
- `Playlist Builder` (was ▶ Sing loaded audio — one tap opens the DAW playlist drawer: 01–10 bundled tracks plus your saved 11+ device tracks with durations, USER pills and per-row ✕; drop audio files anywhere onto the drawer card or tap + Add Audio — every row has + Queue and ✂️ Trim pills into the waveform trimmer). Track source: `<audio src/assets/audio/fill_in_the_blank_Mastered.mp3>` + AudioContext analyser fft 2048,
    bass 20–150 Hz / vocals 300–3000 Hz; bot-fit calibration (see panel defaults).
- `📥 Download Video`: one-take flow — records from the song's current spot
-    (no forced rewind; restarts from 0 only if the song already ended), canvas
-    video 30fps + song audio via MediaStreamDestination, capped at 8 Mbps
-    (≈ ~160 MB for the full song) in MP4 directly where the
    browser can really mux it (High L4.0 avc1.640028, probe-verified — some browsers accept the mime but write Baseline L2.0, which YouTube rejects at 1080x1080),
    (or WebM where it can't — WebM uploads to YouTube as-is);
    the button stays live as ⏹ Stop Take for the whole recording — tapping
    it ends the take early and downloads your clip so far. Otherwise a
    "keep this tab open and listen" note, auto-downloads
    `DroidShane_Fill_In_The_Blank_<timestamp>.mp4` (or `DroidShane_Crazy_Remix_<timestamp>.mp4` when Crazy is loaded, or `.webm`, bundled song, watermarked) or `userfiles_<timestamp>_useraudio.mp4` (or `.webm`, your own track, clean) at the end. No conversion step —
    the file arrives ready to keep or upload elsewhere.
    Casual Sing/Stop just listens
    (no surprise downloads). Recorder runs on 1-second timeslices
    (`start(1000)`) so chunks flush continuously with a live MB-so-far readout
    instead of one giant end-of-song blob. Needs canvas capture + MediaRecorder:
    privacy browsers missing either (DuckDuckGo WebView, strict Shields, old iOS)
    now get a toast/hint naming the missing piece instead of failing silently;
    a mid-take kill downloads the partial clip, and a blocked song start says
    to allow audio autoplay. Song play failures are classified, not swallowed
    (notePlayFailure in page.js, wired into Sing / Download
    Video plus a song 'error' listener): dead blob → re-pick via Use Audio;
    hosted fetch/decode failure → the browser may be blocking the hosted
    track — the DuckDuckGo split (song dead, TTS speech fine, since speech
    is a local blob), fixed by a local upload; autoplay block → allow autoplay.
    A stall watchdog covers the silent case (hosted track only, 5s grace, once
    per track). Source map (measured live in the preview): bundled song =
    hosted src/assets/audio/fill_in_the_blank_Mastered.mp3 (primary; src/assets/audio/crazy-remix_mastered.mp3 is the Crazy alternate) via the preview service worker — Range answered with
    a full-file 200 (application/octet-stream, no accept-ranges), so strict
    browsers may refuse it or stall seeks; device uploads, TTS/chat speech and
    AI-voice previews are blob: URLs (no worker, no CORS, full seeking) and
    play everywhere; the neural-voice module + model are cross-origin fetches
    (tracker-block exposed, untouched by media-range handling). Startup
    whistle: the splash whistle in src/js/splash.js (throwaway AudioContext,
    fires with the silhouette on load + first gesture) is the only intro
    tone — the old main-page hello catcall (playHelloWhistle/armHelloWhistle
    in bot.js) was removed 2026-12-12.
- `🖼️ Upload Pic/s`: choose Solo (one image) or Array (several — a pose
-    set that steps every 15s), then the revealed `🎵 Add your music` button
    for their track (browsers block auto-opened second dialogs). To take the
    photo back off, open 🖼️ Upload Pic/s again → ✕ Remove my photo
    (back to the Main avatar). 🔙 in the menu bar walks back to
    Main with nothing lost: every pick
    is compressed into sessionStorage (tab-scoped, so a browser shutdown
    clears it, and Delete My History sweeps it), and the Upload dialog offers
    ↩ Restore last session photo (+ track, saved layouts re-applied by
    content hash) until then. Effects switch ON the moment the photo loads (nobody
    should wonder why nothing moves — untick ✨ Effects to compare plain).
    Every new product starts clean: all 5 modules folded shut, eyes + mouth
    reset to bot fit front-and-center, and one oval orb is pre-placed top-right
    and pre-selected (gold, Wide 1.4) — the customer starts creating, not hunting.
    Human face warp: mouth SPLITS along the lip-line axis (upper lip rides
    up, lower lip drops, dark lip-shaped interior opens between) so closed
    lip lines visibly part; the line band itself is never sampled (base photo
    shows it at rest, interior covers it when open). Eyes squint subtly with
    the beat, no bot glows. Samples the photo with the exact cover/offset/
    drift transform frame() draws with. Warp anchors to the same cx,cy as
    the MOUTH guides. Custom uploads now default to Human face warp mode.
    The calibrate panel's 🔙 walks back out of the editor (the old `🤖 Back to
    Main` button is removed — 💬 Chat sits in its slot).
- `🎙️ Download AI Voice` button (no upload needed): type the words (your prompt),
-    optional `✍️ Write it for me` (ai-text-plugin turns the Idea box into 4
-    spoken lines, streamed into the editable textarea), pick Heart (girl US),
-    Isabella (girl UK), Puck (guy US) or Fable (guy UK) — or the
-    old-school 90s computer Robot voice, synthesized locally with SAM formant
-    synthesis at normal speed (no extra download at all, fully offline),
-    three switchable retro-female Terminal presets (Terminal, Terminal+,
-    '82 Classic — same zero-download SAM path, WAV like Robot),
-    or the retro-female Librarian (meSpeak formant, same offline WAV path),
-    plus your device's own classic voices (Fred, Microsoft Sam, Microsoft
-    David, Victoria, Agnes, Microsoft Zira, Microsoft Anna, Microsoft Mary,
-    Google US English) where your device has them — missing ones carry a
-    ✕ tag and tapping one pops up the install steps instead of switching — device voices play live
-    in chat only and can't be saved as files. `🔊 Make voice` →
-    preview (MP3 for Heart, WAV for the robot, terminals and librarian). Then `⬇ Download` (audio file
-    downloader) or `🎵 Use as my track` — the voice file is fed through the normal
-    audio-upload flow, so the bot (or your photo) sings the AI voice.
- `🖼️ FLUX™ AI Gen` button (no upload needed): describe the face in the
-    2-line prompt box (drag handle resizes it), optional `🪄` square
-    (dual-pass Flux rewrite: exact film-prefix +
-    main scene + parenthetical synonym rehash, editable before generating),
-    big two-line `🖼️ Make / image` (text-to-image-plugin, 512px portrait, guidance 30,
-    seed -1; polished prompts used verbatim, plain ones get a front-facing
-    portrait helper) → preview, then
-    `📷 Use as my photo` — fed through the normal photo-upload flow
-    (custom mode, human warp, effects ON, guides). The Track row sits at
-    the TOP of the card (▶ Play current / 🎵 Upload Audio / 🎙️ Make AI
-    voice + live track name), so an AI photo gets music without
-    scrolling; Suite (👤/🤖) + ✏️ Edit photo rows jump straight to the
-    calibrator, and tapping the preview does the same (only orb touches
-    or an Edit button move you — suite taps never leave the card). Together: an AI
-    image gets an AI voice with zero user files. All in `src/js/voice.js`.
- `🤖 Mascot / 👤 Avatar` toggle (under the main buttons) — two separate
-    editors, never mixed. Main first load is the Mascot robot with glow
-    parked; everywhere else defaults to Avatar (chat included): opening
-    chat, picture, voice, or Stop with no photo yet resolves to the bundled
-    avatar photo with orbs parked, and the Avatar pill loads the avatar
-    default from any card while the bundled mascot is showing. With a user
-    photo loaded — on Main or any other card — the pills only flip the
-    indicator suite on the picture already on screen and never swap the
-    photo or move you to another card. 🤖 Mascot opens the Robot-glow editor (visor LED
-    pill + eye/antenna glows, eye/mouth boxes, glow-orbs with dances).
-    👤 Avatar opens the morph-orb editor: the 6 morph orbs on 5 generic
-    cards (Point 1 drives two orbs that move as one; cards are NOT face
-    parts — any card can park on eyes, hands, feet)
-    deform the picture — the bundled avatar photo (src/assets/branding/avatar.jpg) until
-    you upload a photo or make an AI image — with no visor and no glows.
-    Uploading a photo, making an AI image, or loading a pose set stays in
-    whichever mode the toggle shows: Mascot keeps the visor + Robot-glow
-    suite on the new photo, Avatar keeps the morph orbs. 🤖 Back to
-    Main / reset returns to the Mascot default.
-    The 🤖 Robot glow / 👤 Avatar orbs switch works on every picture —
-    bundled defaults included, not just uploads: glow hands the whole frame
-    to the legacy suite (visor, eye/mouth boxes, glow orbs), orbs hands it
-    back to the morph deformers (tapping orbs also returns to Avatar mode,
-    since orbs only deform there). The current picture's kind is tracked in
-    `photoSource` ("user" | "creator-mascot" | "creator-avatar", mirrored on
-    body[data-photo-source]).
-    Toggle only switches effects, never discards the loaded image. Tapping
-    the buttons swaps the whole indicator suite: 🤖 Mascot shows the
-    glow boxes + orbs, 👤 Avatar shows the morph points. The calibrate
-    panel carries the same choice as a Suite toggle (👤 Avatar orbs |
-    🤖 Mascot glow pills, picked pill always mirroring the live suite,
-    switchable both ways) — mode and suite can never disagree.
-    The calibrate panel's 🔙 walks straight to the frame's home (AI
-    picture card for one frame, Stop Motion card for a queue; plain
-    history walk with no frames); the old 🤖 Back to
-    Main button is removed entirely — 💬 Chat sits in its slot
-    in the editor and on main. Clearing a custom photo now goes through
-    🧹 Delete My History.
-    The Mascot glow suite has the same memory: 💾 Save spots in the
-    View &amp; Safe module stores the visor-box + glow-orb spots per photo
-    (re-upload brings them back; rows load onto any photo), and its
-    History row holds the same 🧹 Delete My History two-tap wipe (both
-    suites clear together, then reload fresh).
- `Calibrate to your photo` panel (one `Morph points` module, opens in Avatar
-    mode when you touch an orb):
    6 orbs on 5 generic cards in Avatar mode — Point 1 drives two orbs as
    one (they share the card exactly like a ⧉ Replicate: same
    Motion/Arrow/Shape/Size/Strength, individual spots; cards are NOT face
    parts — any card can park on eyes, hands, feet). The wobblers
    start on Motion: Pull at 0.20 strength and 0.05 size (Point 3 is the
    mouth Split, baked at 1.50 strength so the default talks out of the box),
    with guide outlines (matched Circles on the pair, Tube, wide Oval mouth
    ring, Pyramid, Saucer — non-oval shapes are guide-only; Oval also shapes
    the deform, so split/flap openings follow the wide-flat outline). Chat
    replies add a viseme overlay on split orbs: each word maps to one of six
    poses (open/spread/round/purse/closed/rest, as gap × width triples) timed
    across the true TTS length, blended with an ~80ms crossfade — m/b/p words
    snap the mouth shut ~120ms. Song keeps the plain voice envelope. A
    dedicated Lip Sync Fine-Tune card: on the bundled Avatar it is a Split
    parked ON the lips (Point 3 is a plain Pull riding the very crown of the
    head — two separate entities, each tap opens its own card); on fresh
    uploads it sits under the mouth tuning the jaw separately. Older saved
    slots re-seed on next load. First time the Avatar editor opens on a
    photo, a bouncing ⬇⬇ arrow marks the lips — tap it to pop
    the Fine-Tune card under the canvas. Split cards carry seven
    1…10 gauges (5 is the resting default on every one): Size (10 biggest
    opening, 1 smallest), Strength (5 resting — 6 7 8 9 10 open exposing,
    4 3 2 1 closed implosion: skin meets with a crease), Corners (10 sweeps
    wide open, 1 tucks flat), Cross (10 throws the opening to the TOP lip,
    1 to the BOTTOM lip; off-center it pulls skin down from the top-lip
    center and up from the bottom-lip center with a slight inward burst
    from the mouth corners), Feather (10 melts the edge soft, 1 keeps the
    lips sharp and original — no cover pass runs at all, the photo's own
    lip texture and vertical striations show through untouched) Saturn (10 blooms the whole perimeter open and pushes the lips
    out wider, 1 presses the ring and pulls the lips in — the halo is an
    elliptical feathered ring now, tapered strips, no rectangular slab edges) and Purse (10 spreads the mouth wide open, 1 gathers it flat
    shut — skin meets with a crease). Only a translucent tint is painted
    into the opening: no opaque plug — the open mouth shows your photo's
    own mouth under a sheer lip tint + soft interior shadow, and the lips
    themselves are never painted and never flattened: a feathered magnify/demagnify of the real
    lip pixels (voice-reactive plump, Feather-scaled so 1 stays near 1.0)
    plus thin vertical wrinkle-contour strokes (up-down striations, upper
    and lower) in
    the lip's own sampled tone — the old pre-warp flatten band is gone
    (it smeared the upper lip into a blurry solid block with horizontal
    strip steps), replaced by a mirror-only ghost cover that runs solely
    when the photo's mouth is open but the destination mouth is shut, so Cross
    can never shove a fake circle off the real lips. Small sustained openings
    (S/spread poses) get a center-weighted cavity shade, scaled by how hard the
    photo's dark seam rows squeeze into the gap, so they read as mouth interior
    instead of mini-lips — it fades out as the gap stretches past the detected
    interior and only runs on dark-dominant interiors, so teeth stay teeth. The old Inside
    (mouth-interior darkness) and Press (top-press kick snap) rows are
    gone from the cards: interior stays at each photo's saved depth (0.70 at ◎ Center)
    and the kick press stays parked (off at ◎ Center) — saved photos render exactly
    as before.
    Every lip gauge rests at 5, opens exposing through 6 7 8 9 10, and
    closes into implosion through 4 3 2 1 (Strength below 5 gathers the mouth
    shut instead of switching off — skin meets with a crease at 1):
    the patch is sampled once and the strips replace the photo 1:1 (rims
    pinned, rows hard-clamped in-bounds), so stepping macro-adjusts the
    same lips with no picture doubled underneath — and a voice-riding
    ripple + twist shear keeps the lips writhing naturally instead of hinging
    like a beak (still in silence). Size, Strength and
    Corners still tame the top end (Strength above 2.5 compresses, Corners
    beyond ±1 compresses) so 10 stays dramatic without blowing past the face.
    only On/Off, Motion (Pull / Shrink / Stretch / Bounce / Split), Arrow
    (↑↓ / ←→, plus ✳ twisted after a two-finger twist), five icon-only Shape
    blocks showing each guide outline with no text labels (guide-only), Size, Strength
    (0 = still … 5 = max pull, all orbs share one beat so they move together).
    Tamed top end: Strength above 2.5 compresses (5 lands at 3.5×, not 5×)
    and Corners beyond ±1 compresses (2 lands at 1.5× width) — max sliders
    stay dramatic without blowing past the face; everything at or below the
    Goldilocks middle renders pixel-identical to before.
    ◎ Center (lip-card foot): one tap restores the Goldilocks middle —
    Strength 2.5, Corners -1, Inside 0.7, Feather 12, Saturn -0.4, Purse 0, Press 0 — and the
    Fine-Tune card re-seats its orb onto the lip line (a lip orb dragged
    off the mouth can't move it). In-memory until 💾 Save points.
    ⧉ Replicate adds an exact replica orb on the
    same card — every orb on the card mimics its settings (max 2 copies per
    point, 3 orbs per card, so the canvas never overloads past 15 orbs).
    The round 📍 dial pinned top-left of the canvas owns the guide dots
    (always on: tap to flip, dims while hidden; the legacy Show-guides box
    mirrors the same preference), and the auto-restore after songs/takes
    only brings them back for Keep.
    💾 Save points keeps every save as its own timestamped ✦ row
    (newest first, 12 kept per suite): flip between them with ↩ to
    A/B test tunes, ✕ forgets one. The photo also auto-remembers its
    latest (IndexedDB, per-user, survives reloads): re-upload the same
    photo and its points come back; saved layouts also load onto any
    photo from the slot list.
    🧹 Delete My History (tap twice) wipes everything you made — saved layouts, menu-button order, prompts, cookies, temp files — and always leaves one starter safe point per suite (bundled Avatar + mascot defaults), pinned first and undeletable
    order, typed prompt, cookie and temp file this page stored on
    this device/browser — IndexedDB (key-by-key, so Firefox/Safari count
    too), same-origin storage, cookies, caches, private files, blob URLs —
    then reloads fresh. It can't clear browser history, other sites' data,
    or anything on Perchance's servers.
    Nothing is hidden: no Feel/Mouth/Eyes/Orbs
    sections anymore (old systems retired; legacy `backup.old` removed, Git history covers it).
    Touching the picture mid-song flashes the guides for 10 seconds so you
    can watch the grabbed point work, then they hide again on their own.
    Speed dial (canvas bottom-left, opposite the ⏭, always on): 1M + S8
    figure-8 flow by default — tap to cycle 0M → 1M → … → 9M
    (0M stills everything: no whole-picture sway/bobbing, no zoom punch); 4M is the old full speed, each step up ~33%
    faster — higher M flows faster, never shakier: one slow elliptical
    drift (12×16px loop, ~0.25 loops/s at 3M rising to ~1.4 at 9M in
    silence; bass punch halved and capped at 3M-worth); −M beside the dial steps back down, S above it cycles 10 sway shapes
    (S0 still, S1 across, S2 bob, S3 ellipse flow, S4 diagonal, S5 wide
    flat, S6 heartbeat, S7 wander, S8 figure-8, S9 slow orbit); ⏮ beside the
    bottom-right ⏭ steps poses back, ⏯ above ⏭ pauses sway +
    auto-stepping (song and voice keep playing);
    all six corner circles are 33px;
    the orbs keep driving the face
    at 0X — only the canvas drift stills — and the lip voice envelopes
    stay on the voice, so lips keep talking on a still picture. Session-only.
    Works in both Avatar and Mascot/robot-glow editors.
    Drag a point to move it, pinch to resize, twist with two fingers to turn
    its arrow; tap a point to pop its card open + flash it, parked on the
    Motion row (popToMorph → parkMorphCard, every card, so the style
    dropdown is what you see first).
    First touch of each point shows a one-line tip once per session.
    Points deform the photo itself under a feathered mask (sample-shifted
    patch drawn home — a local wobble, never a displaced clone, so no double
    exposure). Lip Split-ovals carry a Saturn ring: a dashed outer halo at
    1.55×R with 12 radial tick indicators (same dashed white language as the
    Point 3 crown circle) plus a half-travel fringe deform — the perimeter
    skin band rides the same voice/Cross at half the inner oval's
    displacement, decaying to zero at the outer rim — plus Saturn suck: the
    halo puckers slightly inward toward the mouth (vertical gather strongest
    at the lip rim plus a slight uniform width squeeze) and the
    dashed guide tightens as the suck rises. Split parts the photo open along the arrow in exact halves
    (true top half above, true bottom half below, base photo between),
    rim feathered wide so the patch melts into the photo with no edge lines,
    resting nearly shut clamshell-style at idle and opening full on voice,
    driven by the fast lip envelope so it snaps shut between syllables;
    Shrink/Stretch
    breathe with the beat; all motion scales with per-point Strength and
    follows one shared music clock and one shared beat, so the orbs move
    together instead of sporadically. The bundled Avatar default (its photo)
    ships parked on its features via herDemoMorphs (matched circles on the
    pair / brow tube / pyramid apex-up on the nose / saucer split +
    oval Fine-Tune on the mouth at baked tune (saucer str 5, Fine-Tune
    str 4) / circle pull at the neck bottom (mirror of the brow circle)),
    a subtle clamshell parting that opens/closes with the beat, so
    tapping Avatar with no upload talks out of the box; loads apply stored
    morphs raw and never reshape shapes/positions (v25 = the 11/27 21:00
    clean set; v23: baked from the owner's newest saved history —
    small pair on the irises, twin brow tubes, mouth Split at 2.5 strength,
    pyramid apex-up, chin saucer bouncing; v22: all six spots measured off
    template-matched to the photo (0.909 crop) — pair on the irises, brow tube
    and tick both horizontal, strength baked at 1.50; any old Flap anywhere
    becomes Split on sanitize, pair matched as Circles, brow tube,
    pyramid apex-up, pair seated on the irises from photo
    landmarks), other photos untouched. Replicas (⧉) share the master's card/beat, so two circles on
    the eyes move in perfect lockstep — verified live, identical pull to 5
    decimals; ovals elongate along their arrow, built for fingers/toes/arms
    in bigger pictures.
    Export takes melt just the outer ~2px border of each active orb patch
    (thin ring blend, take only) so deform edges don't alias while the focal
    interior stays exactly as rendered; the live preview stays sharp.
    Playing hides the points for a clean view (touch the picture or stop the
    audio to bring them back); recording a WebM hides them for a clean take
    (hideGuidesForTake) and puts them back afterwards. Touching the canvas
    mid-song only flashes them briefly — they never stick on while playing.
    While calibrating, the canvas pins small to the top of the screen on
    desktop (body.calibrating, sticky) so picture and controls stay visible together
    (desktop: two-column card); on phones the canvas and the button row
    pin as one measured stack (--stageH/--btnH from
    syncCalDock) so the picture stays docked over the open card while the
    cards scroll underneath — tapping an orb can never scroll the photo
    away; panel auto-scrolls into view on photo pick. While calibrating the
    dock is one Hollywood-squares rocker box (steel panel, engraved nameplate —
    Download, AI voice, Avatar/Mascot squares and Finish
    moved to the ☰ Menu dropdown in the button row (Save&Play cut — the play
    popup covers it; Speed stays on the canvas dial only — anything the canvas
    already does stays out of the menu): all eight main buttons as little 4x2
    frosted ice squares (pink Avatar, blue Mascot, violet Chat, teal Sing,
    fuchsia AI Gen, lime Upload, orange Video, purple Voice — tap a tile to
    jump to that card, white ring marks where you are; each tile has a ⠿
    grip to drag-reorder it, order saved per-device in localStorage) plus
    green Archive pinned as the full-width line at the very bottom on
    the calibrator (one code path each: tiles tap the main pills, take and
    transport labels mirrored), so the main
    buttons stay put — docked under the canvas, auto-hiding whatever the open
    card doesn't need. The menu bar is the single header: the open
    card's short name first, the Menu pill in the middle and a bare blue
    back-arrow icon (inline SVG, no pill behind it) on the end (CHAT WITH
    AVATAR, CALIBRATE
    PHOTO…), changing per card — the cards carry no title or Back
    bars of their own.
    The two old drawer-bars are gone — the
    menu toggle is the collapse now, and the menu survives collapse so
    the actions stay one tap away.
    Motion speed left the box for a 0M→…→9M dial pinned to the canvas
    bottom-left (opposite the ⏭, always on from Main), picked tiles
    glow white). The editor and the Stop Creator open with the row slimmed
    (white glow was the old closed state — the menu toggle is the collapse
    now). While calibrating the button row slims to the workflow pills (Chat,
    AI Image, Upload Pic/s — Download, AI Voice and friends live
    in the menu now), plus Make AI
    image as its own full-width row in custom cal — Chat + Voice + Image
    toggles all stay while any module is open, and the five-button rule
    puts 🎵 Use Audio 6th in every voice / image / stop layout so a track
    can be loaded from any module): 👤 Avatar / 🤖 Mascot pills sit on the
    main screen and return inside the card menus as square tiles, mode
    lives in the panel's Robot-glow switch and playback in ▶ Sing, so the
    main pills rest while a panel is open — and Sing doubles
    as ⏸ Stop while the song runs (label follows playback). The ☰ Menu
    appears with the open card as square nav tiles, docked under the canvas, so actions stay one tap away —
    the main screen keeps its own buttons and panels never auto-close.
  - Mostly session-only: every setting lives in memory and every upload/AI asset in
    a blob URL — no cookies, no sessionStorage writes of ours (the one
    sessionStorage key present belongs to the Perchance engine). localStorage
    holds exactly two tiny keys: mascotPoseIdx (bundled-pose cycle position)
    and menuTileOrderV1 (card-menu tile order) — both per-device, never
    uploaded. The one exception is 💾 saved orb layouts, which live in
    IndexedDB via kv-plugin (this device only, never uploaded). Entering
    Avatar always parks the default layout — saved points wait in history
    until those are tapped to restore them. Reload = bot defaults otherwise.
    Leaving the page revokes all blob
    URLs (photo, track, AI voice, takes, MP4 preview) and sweeps our
    storage namespace; the one sessionStorage key present belongs to the
    Perchance engine itself and is left alone.
  - Editor history hold: the AI voice maker never strands the edit — its
    toggle remembers calibrate vs Stop Motion Creator and hands you straight
    back (no reload, photo/pose set/orbs/step clock untouched). The Creator's
    frame cursor, step pace, beat-snap and suite ride a session key too, so
    even a full browser reload restores via ↩ Restore right back into the Creator.
  - 🔙 Back in the menu bar (a bare blue arrow icon, no pill — the only Back
    left, the old ✕ reload and the per-card header bars are gone) walks the panel trail losslessly (Cal ↔
    Creator ↔ Voice ↔ Chat, no reloads) and lands on Main with
    nothing lost. 💾 Archive Project (calibrate dock + Creator) hard-saves
    points/spots into the suite's history — Avatar suite to Avatar history
    (saveCurrentPoints), Mascot suite to Mascot history (saveGlowSpots) —
    plus all session holds, then lands on Main; 🔙 Continue Where
    You Left Off (sits inside 🖼️ Upload Pic/s, never auto-pops up —
    🗑 Delete last session beside it forgets the held session)
    resumes photo, track, panel, frame, pace and even unsaved orb/glow
    tweaks (5s + panel-hop + pagehide autosave under the photo's hash).
  - AI voice loads straight into the player: 🎵 Use as my track feeds the
    fresh MP3 through the normal audio-upload flow (stashed + restored like
    a device file); ⬇ Download MP3 stays for keeping the file. AI photos never play the bundled song:
    using one clears src/assets/audio/fill_in_the_blank_Mastered.mp3 to silence (a visitor's own track, if
    already loaded, is kept), and Sing with no track says to add music
    instead of silently doing nothing. The Make-images panel carries the
    same audio trio as chat (▶ Play current / 🎵 Upload Audio / 🎙️ Make AI
    voice, equal thirds, Play label follows song play/pause/ended). The
    Creator has an AI-pic row that opens Make-images in frame-pick mode:
    any fresh AI picture drops onto Frame 1…N via the Frame row (swap +
    rehash + per-frame layout reset + stash patch). Each stop-motion frame
    keeps fully independent guides (Avatar orbs + Mascot visor, kv-backed):
    fresh frames start clean, and 🔒 Lock pins a frame's positions so
    stepping away and back restores exactly them. The lock is enforced
    everywhere: canvas drags (both suites), panel sliders/cards/resets,
    saved-slot history loads, Align recenter — all toast and stop on a
    locked frame, while stepping, preview, play and saves keep working.
    Track state is persistent on screen: a gold trackNotice line appears
    whenever no song is in the slot ("tap 🎵 Use Audio…"), and the big
    purple audio button stays on offer through custom mode — "🎵 Use Audio"
    first, "🎵 Reupload Audio" once a device file plays (re-upload always
    available; reset hides both). syncTrackUI() owns all of it. The bundled
    src/assets/audio/fill_in_the_blank_Mastered.mp3 stays the global default for Upload Pic/s (src/assets/audio/crazy-remix_mastered.mp3 "Crazy (Remix)" is the alternate bundled track); on a fresh custom
    photo the audio button throbs ~10s (6 nudge pulses, then rests highlighted)
    until the first song play (photoNeedsPlay flag, cleared on song play /
    reset).
    Song-take downloads built on the bundled track burn in a bottom-center
    credit — "Artist: DroidShane   Song: Fill In The Blank" (or "Crazy (Remix)" when Crazy is loaded) plus the
    src/assets/branding/watermark.png bot badge at 50% translucency, triple-sized (120px)
    sticker overlapping the end of the line (`bot-core.js -> drawExportWatermark`,
    called from both frame loops; gated on EXPORT_SONG_TAKE, set only
    by the `streaming.js` download flow, so chat voice replies stay clean and
    custom-track takes stay clean). Filenames: bundled =
    `DroidShane_Fill_In_The_Blank_<timestamp>.mp4`/`_Crazy_Remix_` when Crazy is loaded/`.webm`, custom =
    `userfiles_<timestamp>_useraudio.mp4`/`.webm`, AI voice =
    `youmake_si_voice_<timestamp>.mp3`/`.wav`, chat reply videos =
    `youmake_si_voice_<kind>_<timestamp>.mp4`/`.webm`
    (`youmake_avatar_voice_…` in Avatar mode).
    Old systems (Feel/Mouth/Eyes/Glow-orbs panels + mouth/eye/orb warp math)
    were archived in full (legacy `backup.old` removed; use Git history to restore if needed).
    Sing never
    hides the points: the song keeps playing while points stay draggable,
    so the live canvas is the real preview.
    Recording a WebM hides the points for a clean take (hideGuidesForTake)
    and puts them back afterwards (manual taps cancel the restore).
- License line (page footer): Code is open-source under the MIT License. The DroidShane / Mascot Si™ artwork, brand trade dress, and all music tracks in the playlist are original works of DroidShane / YouMake AI and are not free to reuse. Exported WebM videos are for personal viewing only—do not re-upload the mascot, app, or music as your own.
- `🛡️ AI safety (same as Anime Gold Si)`: every AI word-path (chat replies, AI pictures from either card, AI voices, script writer, prompt polish, Auto demo) runs through the shared banned-words filter (`src/assets/proprietary_filter/filter.js` — the word list is base64-encoded in a tucked-away file, never plain text): unsafe terms auto-replace with safe ones + a ⚠️ correction note, picture prompts finished as fully-clothed modest attire. The SFW disclaimer (AI can misread prompts — use at your discretion) sits on a 🛡️ SFW? button in each AI card + a Safety section in the tutorial. Parrot echo + device-voice live playback stay verbatim (your own words, no AI output).
- `⬇ Download MP4` / MP4 conversion: REMOVED per user request — takes
    record native MP4/WebM directly, and anything else can be uploaded
    elsewhere for conversion. (`src/converter.js` deleted; the MP4 button,
    the per-reply convert buttons, and the `<video id="mp4Preview">` hookup
    are gone with it.)
- Button hierarchy (CSS only): main-screen rows are Avatar + Mascot
    (mode pills — 👤 Avatar carries a permanent dim pink tint, 🤖 Mascot a
    permanent dim baby-blue tint; 👤 Avatar also fires a bright 3-pulse
    .bootpulse intro on EVERY reload no matter what (unconditional —
    bypasses reduced-motion by owner request; Mascot's pulse still respects
    it) and both take a stronger same-hue glow while selected), Chat +
    Playlist Builder, Make AI image + Download AI Voice, Upload Pic/s +
    Download Video (all six share the one flat button style — no primary
    gradient fill). Poe/YouTube
    links smaller (12px, dimmed, pushed down).
- Canvas dials: ⏭ bottom-right steps the pose set; 0M/1M/…/9M bottom-left cycles motion speed (1M + S8 flow by default, 0M stills everything); round 📍 top-left flips the blob + orb indicators (📍 on, 🫆 greyed off) — on the main screen with no uploaded photo that corner is a 🖼️ button that opens 🖼️ Upload Pic/s instead; ▶/⏸/⏏ top-right is multi-sensing — ▶/⏸ plays/pauses the track (green glow while playing), and with no track loaded it shows ⏏ whose tap opens the media picker directly (same as 🎵 Use Audio; the "No Audio Loaded Yet" bubble is only the picker-missing fallback). All four pin to the stage corners across scroll/resize/panels. Three shrink tabs ride the stage edges (↔ left/right middle, ↕ bottom center): drag toward the canvas to shrink it down to 0.45× (steps 1/.8/.6/.45 — the old 0.3 step is gone because the corner dials touched the side tabs at that size), never past full size — but the bottom tab breaks the rule: pull it DOWN to zoom straight into the character up to 2× (mascot fills the screen edge-to-edge but never leaves it), push it up to shrink, tap to step down (tap while zoomed jumps back to full size). Tabs never touch anything: side tabs hide while zoomed past 1×, whenever the page is scrolled, while a modal is open, or while the canvas is off-screen (bottom tab hides with them when scrolled/modal/off-screen too); the track bubble nudges clear of any visible tab. All four corner dials re-pin to the resized frame. ✨ Auto Make rides top-center
    (src/js/auto.js): one tap runs picture -> voice -> intro speech -> play menu —
    polishes the picture prompt (or a default face), generates + installs it
    with Avatar orbs parked at the global default tune (herDemoMorphs — re-parked
    as its own explicit step between voice and speech; since 11/28 that step
    loads the 11/27 save's exact points instead (exact 20:00-23:00 first, then any
    11/27, then newest — stick-checked and named), and a full write lock covers
    stores + session/work/stop + pose writes + late restores, so the order is image → voice →
    saved points → speak → video → play menu with storage byte-identical
    before and after; any
    AI-installed face, Auto or manual, seeds fresh defaults; a saved layout
    for that photo still restores on top; manual uploads of your own photos
    keep carrying your parked orbs), downloads youmake_si_voice, lip-syncs the face-tune tip,
    downloads that intro as youmake_si_voice_intro_<timestamp>.mp4/.webm,
    loads the voice as the track (no autoplay — ▶ in the final play menu),
    then opens the play popup. While it works a gold tip under the button
    ticks the 4 steps (✓/→/○) and each live prompt box + button carries a
    steady gold .autoSpot border — static glow, no pulse animation. A
    transparent #autoShield covers the page while it runs (below the final
    play popup): real user taps, swipes, scrolls, twists and long-presses are
    swallowed silently (no pop-up note), programmatic clicks (isTrusted false)
    pass through so the flow can't be interrupted by moving an orb. A ⏹ Stop
    button rides top-right while it runs: tap it, confirm, and the page
    reloads fresh to the front (emergency exit).
- Canvas anchor: the title bar is sticky (top, z-index above the stack) and the canvas sticks directly beneath it (`--titleH`, measured live on boot/resize), so the picture is always anchored to the top title — verified live on desktop: opening the editor used to drop the canvas ~500px down the page (grid span + sticky mis-resolve, fixed with explicit `align-self:start`), now it sits at y48 at scroll 0 and stays at y48 scrolled 300/800/max. Mobile stickies (cal/chat/mini-pin) hang off the same `--titleH`, and the editor button-row + dock sticky offsets stack below them with the 5px tab-lane clearance kept.
- Button animations are GPU-only: every attention keyframe (addMusicNudge, avatar/mascotBootPulse, btnShutGlow, robotGlowNudge, wipeArmPulse, modflash, lipArrowBob) animates transform + opacity only — no box-shadow/margin/background/positional keyframes, so no reflow/repaint flop. Static border-color highlights still mark the state. Reduced-motion disables them entirely.
- Pose skip ⏭: a hovering button over the canvas bottom-right corner — one tap jumps to the next photo NOW and restarts the 15s song clock. Shows only when something cycles: the bundled mascot pool on main, or an uploaded multi-picture array (never on an empty front). New canvas upload button (#photoUploadBtn, same corner spot, mutually exclusive with ⏭): your lavender tile artwork as inline SVG (red double-arrows over the 4-pane window, 46×58, measured-pin positioning) — shows only on the Avatar front with no user photo loaded, and its tap opens 🖼️ Upload Pic/s. The 👤 Avatar pill itself never auto-pops the dialog.
- 🎞️ Stop Motion Creator (verified live): sandbox panel for uploaded pose sets — thumbnail grid (tap any frame to jump), step-timer TEXT input in decimal seconds (15.00 default, down to 0.20 — verified 1.00s stepping 0→1→2→0 live on the track), beat-snap toggle (frame steps quantize to bass kicks, ≥0.45s apart — verified stepping on live kicks with the timer bypassed), and an Avatar/Mascot suite switch so the array drives in either editor with its guides. A 🎵 Load Your Audio row feeds the same track slot as Use Audio (label + current-track readout mirror it). Corner ⏭ stays the manual stepper in both suites. Each frame keeps its OWN orb spots: a fresh frame pastes your parked/history orb set (the photo's own saved slot wins when it has one; otherwise the default-start 1·1·2·2·3·4·5·6 set — never raw unparked defaults), then stepping swaps layouts per frame — verified live: paste 9-orb seed onto fresh frame, per-frame park 0.31/0.99 independence, raw-stored migration to 8, timer rotation snapshot+restore) plus its OWN photo align: Align mode drags that frame's photo under the parked indicators, pinch zooms it (verified +291px shift, 1.5× cover) — indicators stay parked, photos move. Both ride the session hold and 💾 Save keys per frame photo. Phase 1 playlist (spike, verified live): 🎵 Frame audio… assigns one audio clip to the current frame (session-only blob URL, 🔊 badge on the thumb); empty frames keep the last clip playing until a frame with a new clip (carry-forward search back with wrap); stepping onto a clip pauses the global song so two tracks never clash; only clip names ride the session hold (re-pick files after reload); locked frames refuse assigns/clears.
- Robot mouth mirror (verified live): the visor LED pill in BOTH renderers (bundled-mascot frame + glow-suite legacyDrawFrame) now takes mouth poses + morph — viseme poses from the chat schedule like the lip splits (or a forced Pose: Auto/Open/Spread/Round/Purse/Closed/Rest), Corners (edge-bar fan + width sweep), Cross (top/bottom bar-energy balance), Inside (pill interior darkness), Feather (edge glow softness), Press (flatten-to-seal via one shared robotMouthDrive helper), Mouth height (pill taller/flatter, lip-art overlays scale with it). Mouth sets (Cyan Signal, Magenta Pop, Amber Bot, Lime Circuit, Ghost White, Red Alert) recolor edge/bar/fill + set the morph in one tap (Red Alert verified on the visor); Tint input re-hues live; the Pose row carries a live preview icon of the current lip shape (follows forced poses + Auto voice + Rainbow arc + Tint); Rainbow (last row: Off/Happy/Frown) arcs the bars AND the pill shell into a smile ∪ or frown ∩ over the live voice (verified: contained grin vs straight off) and persists per photo like Pose. Lip art row (under Mouth set: None + 9 transparent neon lips split from the user's sheet — Line Pout, Armor Plates, Grill Teeth, Waveform, Blade Smile, Visor Eye, LED Matrix, Razor Grin, Pixel Wave, in `src/assets/lips/`) draws the chosen art over the mouth instead of the pill in all three robot renderers (voice-scaled height, MROT-tilted, MEDGE glow; verified Waveform on main + Visor Eye in the glow suite, UI change-event wiring verified, all 9 load at native pixels) and persists per photo in glow slots like Pose. All persisted per photo in glow slots with input sync (round-trip verified). The pink antenna glob drags on the picture like any other indicator (PINK dashed guide ring; spot rides cover/drift/zoom + photo Align, saved per photo, ↺ Positions parks it back).
- `src/`: `js/bot-core.js`, `js/avatar-bot.js`, `js/mascot-bot.js`, `js/streaming.js`, `js/session.js`, `js/panels.js`, `js/uploads.js`,
    `js/mascot-pool-defaults.js`, `js/stopmotion.js`, `js/calibrate.js`, `js/mouth-vignette.js`, `js/mouth-sync.js`, `js/page.js`, `js/memory.js`,
    `assets/proprietary_filter/filter.js` (encoded banned-words safety filter + SFW disclosure wiring),
    `js/voice.js`, `js/chat.js`, `js/glow-core.js`, `js/glow-orbs.js`, `js/glow-draw.js`,
    `js/glow-ui.js`, `js/glow-slots.js`, `js/glow-gestures.js`, `js/glow-frame.js`,
    `js/chat.js`, `styles/base.css` + `styles/components.css` + `styles/themes.css` (loaded in that order; themes last), `assets/mascot/mascot-1..10.jpg` (mascot poses, cycled in order),
    `assets/branding/avatar.jpg` (avatar default),
    `assets/audio/fill_in_the_blank_Mastered.mp3` (primary default) + `assets/audio/crazy-remix_mastered.mp3` (Crazy alternate, 2:37.3; replaced `track.m4a` 2026-12-12), this README, `src/docs/debrief.md` (Part 1: pinned pre-strip
    comment archive; Part 2: live comment extract + tutorial copy + main.pjs —
    read-in-one-place, code untouched),
    archived handoff notes.

Verified: sings (recorder: vp9+opus, audio+video tracks live), 3 s take = 2.3 MB
auto-saved on Stop, Download re-saves, reset hidden until custom mode.
