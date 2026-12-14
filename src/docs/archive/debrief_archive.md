# PART 1 — pinned pre-strip archive (do not edit; L-refs = pre-strip sources)

# Debrief — every comment note in the code

Verbatim extract of ALL comment notes from the generator source: every `//` and `/* */` in `src/*.js`, every `/* */` in `src/style.css`. Code itself is untouched — the notes still live in the source; this file is the read-in-one-place copy. Generated 2026-11-22.

Order follows the page load order (`index.html` script tags), then the stylesheet. `main.pjs` and `index.html` carry no comment notes (checked: imports + `$meta` only, markup + external script tags only).

Pinned 2026-11-22: the code comments were stripped from `src/*.js` + `src/style.css` right after this extract (the code ships comment-free), so the L-line refs above point at the pre-strip sources, not the live files.

## bot.js (310 notes)

### L1
```js
// bot.js — live canvas engine: audio graph, analyser, frame loop, face warps, guides (classic script, shares window globals with the other page scripts)
```

### L8
```js
// Morph points: the deform system for AVATAR mode only (custom photos / AI images).
```

### L9
```js
// Five points. Each: On/Off, Mode
```

### L10
```js
// (pull/shrink/stretch/bounce/split), Direction (v = up-down, h = left-right),
```

### L11
```js
// Size (disc radius, fraction of width), Strength (0 = still … 5 = max;
```

### L12
```js
// your saved Goldilocks 2.5 sits mid-range: higher flaps both lips harder,
```

### L13
```js
// lower calms them).
```

### L14
```js
// true once a visitor uploads their own pic (track UI only)
```

### L15
```js
// Mascot default: visor + glows ONLY, no morphs. Avatar: the human side — mascot photo (or uploaded/AI pic) as the deform canvas, morphs ONLY, no visor.
```

### L16
```js
// Photo source: user file vs creator asset ("user" | "creator-mascot" |
```

### L17
```js
// "creator-avatar"). The bundled defaults switch suites exactly like an
```

### L18
```js
// upload; this flag (mirrored on body[data-photo-source]) tells later logic
```

### L19
```js
// which kind of picture is showing.
```

### L26
```js
// fixed engine constants (no UI)
```

### L27
```js
// GUIDES = morph guide visibility (Avatar mode only — Mascot never draws them)
```

### L29
```js
// robot antenna glow (always on, no UI)
```

### L48
```js
// Face/arms/feet layout: every point is generic — any card can park
```

### L49
```js
// anywhere (eyes, hands, feet). Points 1+2 share ONE card (wired like a
```

### L50
```js
// ⧉ Replicate: same Motion/Arrow/Shape/Size/Strength, each orb keeps its
```

### L51
```js
// own spot), so a pair moves as one. Every point starts on Motion: Pull
```

### L52
```js
// at 0.20 strength and 0.05 size — except point 4, the mouth Split, baked
```

### L53
```js
// at 1.50 strength and 0.10 size so the default talks out of the box; each point
```

### L54
```js
// shows a guide shape (the linked pair shares one Circle; Tube, tall Oval
```

### L55
```js
// jaw ring, Pyramid on the rest) so the outlines are on display
```

### L56
```js
// from the start.
```

### L57
```js
// shape: circle/tubulous/pyramid/saucer guides are GUIDE-ONLY, but "oval"
```

### L58
```js
// also shapes the deform (elliptical feathered mask, same 0.62 ratio as
```

### L59
```js
// the guide) so split/flap openings read wide-flat like a mouth.
```

### L60
```js
// Human side: no colors, no glow — plain white guides only.
```

### L61
```js
// Last orb is the Lip Sync Fine-Tune jaw: a second Split parked on the
```

### L62
```js
// chin under the mouth, so the jaw can be tuned separately from the lips
```

### L63
```js
// (it follows the same voice + viseme target as the mouth).
```

### L73
```js
// Her talking layout for the bundled Avatar default: 6 orbs on 5 generic
```

### L74
```js
// cards (cards are NOT face parts — any card can park on eyes, hands, feet).
```

### L75
```js
// Card 1 drives TWO matching circles (linked like a ⧉ Replicate: same
```

### L76
```js
// settings, own spots); card 2 is a tubulous tube; card 3 is a plain Pull
```

### L77
```js
// parked at the very crown of the head (NOT a lip driver — its own entity);
```

### L78
```js
// card 4 is a pyramid shrinking (arrow flipped 180 so the apex sits up, wide
```

### L79
```js
// base below — nose-shaped); card 5 is a small saucer parked just under the
```

### L80
```js
// chin on the upper neck (throat driver); card 6 is the Lip Sync Fine-Tune
```

### L81
```js
// Split — a wide OVAL lying horizontal ON the lips, parting with the voice
```

### L82
```js
// (its own entity: tapping the lips opens this card, tapping the crown
```

### L83
```js
// opens card 3 — never crossed).
```

### L84
```js
// Strengths are her own saved 0.2 (lips baked at 2.50).
```

### L85
```js
// Spots are parked for the current default portrait (front-facing woman).
```

### L86
```js
// Baked from the owner's own newest saved history (v22-era save): the pair
```

### L87
```js
// sits small on the irises, twin brow tubes ride the forehead, a crown pull
```

### L88
```js
// rides the very top of the head, the pyramid shrinks apex-up on the
```

### L89
```js
// nose, the chin saucer bounces softly on the upper neck, and the Lip Sync
```

### L90
```js
// Fine-Tune Split sits ON the lips (own card, same voice + viseme target).
```

### L109
```js
// ---- Morph engine: one music-clock deformer shared by all points ----
```

### L111
```js
// Global motion speed: Slow 0.5 / Medium 0.75 / Fast 1 (default = today).
```

### L112
```js
// Scales the orb music-clock, the whole-picture sway drift, AND the bass
```

### L113
```js
// kick/zoom punch (gentler pops on Slow) — never the voice envelopes (lip
```

### L114
```js
// splits), which stay exactly on the voice.
```

### L126
```js
// music clock: motion runs at song speed × Speed setting
```

### L129
```js
// 0 = vertical arrow, 90 = horizontal arrow; twist (ang) rotates freely.
```

### L133
```js
// ---- Viseme multi-shape lip overlay (parameter triples, no assets) ----
```

### L134
```js
// Chat replies know their text: chat.js builds a word→viseme schedule with
```

### L135
```js
// the TTS duration, and split orbs blend a gap-multiplier × width through
```

### L136
```js
// it instead of running the raw envelope alone. Song (no text) keeps the
```

### L137
```js
// envelope. Six poses is the ceiling the patch warp can resolve; the blend
```

### L138
```js
// is time-based (~80ms crossfade), so no extra smoothing state is needed.
```

### L147
```js
// [{t, viseme}] seconds from visemeStart, set by chat.js
```

### L149
```js
// built per reply, armed when its voice starts
```

### L153
```js
// Chat voice only: song keeps the envelope, idle keeps rest behavior.
```

### L161
```js
// Closed snaps shut and holds ~120ms (plosive pop), ignoring the blend.
```

### L169
```js
// ~80ms crossfade
```

### L179
```js
// shared beat by default (ph:0 on every orb); a point with its own ph offsets from the group
```

### L201
```js
// elongated along the arrow (rotated frame below)
```

### L203
```js
// Clamshell rest: nearly shut at idle, full part on voice — BOTH lips
```

### L204
```js
// flap up and down around the mouth line. Driven by
```

### L205
```js
// the raw lip envelope (fast attack/decay) so the mouth snaps shut
```

### L206
```js
// between syllables instead of hanging open on the smoothed mids,
```

### L207
```js
// which ride high through a whole sung line. (The old 0.25 baseline
```

### L208
```js
// also rested visibly apart at high Strength.)
```

### L211
```js
// Viseme overlay: chat blends a gap-multiplier × width through the word
```

### L212
```js
// schedule (closed forces a full shut); song/idle keep the raw envelope.
```

### L224
```js
// Flap jaw, chopper-ready: rides the raw lip envelope (instant
```

### L225
```js
// attack, ~80ms release, auto-gained to any track), NOT the smoothed
```

### L226
```js
// mids — and drawMorphs runs Flap unsmoothed, so the jaw snaps with the
```

### L227
```js
// syllable instead of smearing it.
```

### L239
```js
// Talk mode (chat voice, song stopped): only the mouth moves. Groove orbs
```

### L240
```js
// (pull/shrink/stretch/bounce) go calm so eyes/nose stop dancing while she
```

### L241
```js
// talks and the lips read clearly. Song mode keeps the full dance.
```

### L267
```js
// Saturn halo: outer lip ring (split-ovals only)
```

### L268
```js
// Saturn ring radius × inner R: the fringe-skin band around a lip oval
```

### L293
```js
// Shape-aware mask (oval guides deform as ellipses, not blobs): the same
```

### L294
```js
// rotate-then-flatten the guide uses in drawMorphGuides — rotate(-rot),
```

### L295
```js
// layFlat adds 90° — with the guide's 0.62 flatten ratio, so the deform
```

### L296
```js
// matches its outline. Split/flap openings then read wide-flat like a
```

### L297
```js
// mouth instead of round. Other shapes keep the circular patch.
```

### L305
```js
// Wide soft feather on every mode including split: the patch rim melts
```

### L306
```js
// into the photo. The melt width follows the orb's Feather setting
```

### L307
```js
// (px, default 2): tighter at 0, softer as it rises. (A hard 2px rim was
```

### L308
```js
// tried and showed visible outer lines, so it was reverted.)
```

### L317
```js
// Wide soft feather on every mode including split: the patch rim melts
```

### L318
```js
// into the photo. (A hard 2px rim was tried and showed visible outer
```

### L319
```js
// lines, so it was reverted.)
```

### L331
```js
// Viseme width: the patch stretches/squashes horizontally around the
```

### L332
```js
// middle (spread vs purse) while the elliptical mask keeps it a mouth.
```

### L335
```js
// Lip corner shaping (Corners slider, -2..2): the opening's corners tuck
```

### L336
```js
// in or sweep out, separate from the viseme width above. Your saved
```

### L337
```js
// Goldilocks 1.0 sits mid-range: higher sweeps wider, lower tucks in.
```

### L342
```js
// Elastic warp — NEVER two sliding copies: the patch is sampled ONCE
```

### L343
```js
// in thin horizontal strips and each strip is displaced smoothly.
```

### L344
```js
// Upper rows rise toward topG, lower rows sink toward botG, and both
```

### L345
```js
// rims stay pinned exactly on the photo — surrounding pixels stretch
```

### L346
```js
// in toward the mouth (closing) or out (parting) instead of doubling
```

### L347
```js
// and popping cut lines around the screen. Press stretches lip tissue
```

### L348
```js
// across the line the same smooth way, so even a photo resting open
```

### L349
```js
// seals into pressed lips instead of slabs overlapped.
```

### L350
```js
// Cross (top/bottom pressure balance, Cross slider -1..1, default 0):
```

### L351
```js
// slides the smack between the lips — 0 splits the gap evenly, +1
```

### L352
```js
// throws it all to the TOP lip (extreme pressure up top, bottom
```

### L353
```js
// stays shut), -1 throws it all to the BOTTOM lip, and back again.
```

### L354
```js
// Total openness never changes, only where it shows.
```

### L355
```js
// Press (implosion seal, Press slider 0..1): pulls nearby tissue in
```

### L356
```js
// toward the line and covers the rest with sampled lip color, so even
```

### L357
```js
// a photo resting open seals into closed lips. The pull is SHORT
```

### L358
```js
// (R*0.25 max): just enough for lip pink to cross the line — reaching
```

### L359
```js
// farther would drag teeth outward where they still show. The cover
```

### L360
```js
// ellipse below finishes the job in lip pink (mixed with the dark
```

### L361
```js
// interior by Press amount), hiding pushed teeth and the seam.
```

### L371
```js
// Cross distribution: top half opens topG, bottom half botG.
```

### L381
```js
// source px per local px
```

### L386
```js
// output row, local px
```

### L388
```js
// 1 at line, 0 at rim
```

### L389
```js
// Press rides the SAME center-peaked field so lip tissue stretches
```

### L390
```js
// across the line and covers a naturally open mouth (a rim-peaked
```

### L391
```js
// squeeze would leave the resting opening showing).
```

### L398
```js
// Inside cover: a dark mouth interior painted over the opening (Inside
```

### L399
```js
// slider, default 0.7) so teeth don't show through the parted lips.
```

### L400
```js
// The opening runs from -topG to +botG, so the ellipse rides center
```

### L401
```js
// cy=(botG-topG)/2 with radius g2 — same total openness wherever Cross
```

### L402
```js
// throws it. Inset a hair inside the patch edge so no rim line draws.
```

### L403
```js
// Closed lips (g2 ~ 0, no Press) keep the real photo untouched.
```

### L404
```js
// Press seal: the warp's short pull can't cover a resting-open mouth
```

### L405
```js
// alone, so the cover turns lip-colored — sampled live from the lip
```

### L406
```js
// bands above/below the line, mixed with the dark interior by Press
```

### L407
```js
// amount — and widens to pressPx: pushed teeth and the seam hide under
```

### L408
```js
// sampled pink, and the mouth reads shut.
```

### L414
```js
// dark interior default
```

### L451
```js
// Saturn ring (split-ovals only): a fringe-skin halo around the lip oval
```

### L452
```js
// that rides the SAME voice at HALF travel. It samples the perimeter band
```

### L453
```js
// (R..RS, the feather/skin pixels just outside the lips) and drags it
```

### L454
```js
// half as far as the inner oval — upper fringe rises topG/2, lower drops
```

### L455
```js
// botG/2, Press pulls it inward half — decaying to zero at the outer rim
```

### L456
```js
// so the stretch melts into the photo instead of seaming. Saturn
```

### L457
```js
// gravity (Saturn slider) implodes it further: pursed-lips suck plus a
```

### L458
```js
// top-edge drag down into the ring, scaled by the voice. Same Cross
```

### L459
```js
// distribution as the inner warp, same rotation frame (we are still
```

### L460
```js
// inside ctx.rotate(pose.rot)). Donut-masked, so the center (already
```

### L461
```js
// warped above) and the far photo stay untouched.
```

### L478
```js
// Donut mask: transparent inside the lip oval, opaque through the
```

### L479
```js
// fringe band, feathered to zero at the outer Saturn rim. Same
```

### L480
```js
// rotate-then-flatten as the inner oval mask + Feather softness, so
```

### L481
```js
// the ring melts instead of lining. Hole edge sits just inside R
```

### L482
```js
// (0.60 of RS) so it tucks under the inner warp's feather.
```

### L485
```js
// ~0.645
```

### L501
```js
// Half-travel follower: same side bases as the inner warp, halved,
```

### L502
```js
// decaying cosine to zero at the outer rim (pinned far photo).
```

### L508
```js
// Saturn gravity (Saturn slider 0..1, default 0 = today's halo):
```

### L509
```js
// the implosion strength — fringe skin sucks inward like pursed lips.
```

### L523
```js
// 1 at lip rim, 0 at Saturn rim
```

### L525
```js
// Saturn gravity: the halo implodes — fringe skin sucks inward
```

### L526
```js
// like pursed lips (sampled from farther out, so it draws in),
```

### L527
```js
// strongest at the lip rim via fallS, and the top edge drags DOWN
```

### L528
```js
// into the ring with the flap so openings read bigger. Scales
```

### L529
```js
// with the voice: silent = still. Clamped to the band so samples
```

### L530
```js
// never leave the halo; gS = 0 leaves sTopS bit-identical.
```

### L546
```js
// Flap jaw: the top half stays pinned
```

### L547
```js
// EXACTLY where the photo is — upper lip and nose never move — while
```

### L548
```js
// the bottom half drops by the full gap, tearing open at the mouth
```

### L549
```js
// line. The tear stretches the mouth pixels: a jaw drop, never a
```

### L550
```js
// doubled nose.
```

### L566
```js
// one smoothed pose per point per frame: deform, blend and guides all share it
```

### L567
```js
// Mouth zones (playback only): EVERY on-enabled split/flap orb moves with
```

### L568
```js
// the voice — cards are generic, so whichever Split the visitor parks on the
```

### L569
```js
// lips talks (first-split-wins used to still the mouth when another Split
```

### L570
```js
// sat earlier in the array). Groove orbs whose patch overlaps ANY lip zone
```

### L571
```js
// go calm, so nothing fights the lip motion. Editing (paused) is untouched.
```

### L587
```js
// AVATAR ONLY: the human-side deform system. Mascot mode never runs this —
```

### L588
```js
// the visor bot stays exactly as drawn (visor + glows, no deform).
```

### L590
```js
// Robot-glow style runs the legacy suite instead — never both at once.
```

### L593
```js
// single tick per frame — the music clock runs at song speed
```

### L608
```js
// Flap + Split run UNSMOOTHED (raw syllable-edge pose): any lerp here is
```

### L609
```js
// lag the ear can see on fast talk — the lip envelope already carries the
```

### L610
```js
// only smoothing speech needs. Every other mode keeps the smooth glide.
```

### L613
```js
// Non-mouth orb overlapping any mouth zone: calm it for the take so it
```

### L614
```js
// never fights the lip motion. Editing (paused) is untouched.
```

### L633
```js
// Default Mascots: four poses cycled in order (never a repeat) — the last
```

### L634
```js
// shown pose lives in localStorage, so the cycle survives reloads: every page
```

### L635
```js
// load AND every 15s song rotation steps to the NEXT pose. First visit ever
```

### L636
```js
// opens on a random pose, then the cycle takes over. All four share the same
```

### L637
```js
// head/visor framing, so the audio-reactive overlay below fits every pose.
```

### L639
```js
// NOTE: must not start with any SESSION_KEY_PREFIXES in page.js (its sweep would wipe it)
```

### L646
```js
// no storage / first visit
```

### L650
```js
// first visit: random pose
```

### L651
```js
// later visits: next pose, never a repeat
```

### L655
```js
// fresh pose, never the one showing
```

### L658
```js
// new pose restarts the 15s clock
```

### L663
```js
// Pose rotation during the song: every 15s of song playback the stage steps to
```

### L664
```js
// the NEXT pose in the cycle (never the one showing — see mascotIdx above).
```

### L665
```js
// Reloads step the cycle too, and "Back to Main" steps it as well. Only while the bundled mascot is showing
```

### L666
```js
// (Mascot mode, no custom/uploaded/AI photo) — never touches your pictures or
```

### L667
```js
// the Avatar — and the clock only ticks while the song plays, so pausing
```

### L668
```js
// pauses the rotation and chat replies (song paused) never trigger a swap.
```

### L669
```js
// preloaded: swaps never flash
```

### L679
```js
// next pose, never a repeat
```

### L687
```js
// replay starts its own 15s clock
```

### L692
```js
// Wink: one-eye blink, e.g. after the greeting. Call doWink(700).
```

### L696
```js
// Chopper-fast lip envelope: raw time-domain peak with instant attack and a
```

### L697
```js
// ~80ms release, plus a slow ceiling so any track (hers, uploads, chat voice)
```

### L698
```js
// drives the jaw full-scale. Frequency bands stay smoothed for the visuals;
```

### L699
```js
// the jaw reads THIS, frame-fresh, so rapid syllables don't smear together.
```

### L701
```js
// latest drift, so drag hit-testing tracks the live boxes
```

### L702
```js
// cover transform frame() draws the photo with (shared by the warps)
```

### L717
```js
// raw waveform for the lip envelope
```

### L718
```js
// Chat voice rides the same analyser so the mouth moves for talk, not just song.
```

### L744
```js
// paused: jaw settles shut fast, no idle wobble on Flap
```

### L749
```js
// Lip envelope: raw peak off the waveform — instant attack, fast release.
```

### L750
```js
// smoothingTimeConstant never touches time-domain data, so this is the
```

### L751
```js
// unsmeared syllable edge the bars/mids path can't give.
```

### L771
```js
// Stop-motion beat-snap: frame steps quantize to bass kicks (page.js owns
```

### L772
```js
// the toggle + pose set; this runs every audio frame in both suites).
```

### L798
```js
// Robot-glow suite owns the whole frame for custom photos in glow style.
```

### L801
```js
// Whole-picture drift runs on its own clock so Slow/Medium calm the
```

### L802
```js
// bobbing: only the drift frequencies slow — the bass-kick terms below
```

### L803
```js
// stay locked to the beat but shrink with the same setting.
```

### L810
```js
// The bass kick calms with the Speed setting too (Slow = gentler pops):
```

### L811
```js
// still on the beat, just smaller. Fast is Today's behavior exactly.
```

### L816
```js
// per-frame Creator photo alignment (poseDrawAdjust)
```

### L821
```js
// image mid-swap: hold a black frame, never NaN
```

### L833
```js
// Mascot mode: DroidShane's own visor face, audio-reactive LED pill + glows.
```

### L834
```js
// Tuned to the mascot art (square photos, eyes ~y0.42, visor bottom ~y0.53):
```

### L835
```js
// the mouth pill straddles the visor's lower lip and the chin — half on
```

### L836
```js
// the glass, half on the jaw, never over the eyes.
```

### L861
```js
// Robot mouth morph (same mirror as the glow suite): viseme poses +
```

### L862
```js
// Corners/Cross/Inside/Feather/Press via robotMouthDrive (legacy.js).
```

### L873
```js
// Rainbow container (same as the glow suite): the pill bows with the bars.
```

### L893
```js
// Rainbow lips (same as the glow suite): smile dips the middle (∪),
```

### L894
```js
// frown humps it (∩): voice-scaled plus a 7px floor so shut slits
```

### L895
```js
// still curve; rain = 0 leaves bcy2 untouched.
```

### L903
```js
// Avatar only inside (Mascot keeps the untouched visor bot)
```

### L904
```js
// end if (fxActive())
```

### L905
```js
// Export-only edge softening: while a take records, melt just the outer
```

### L906
```js
// ~2px border of each orb patch into the take. Live preview stays sharp —
```

### L907
```js
// EXPORT_BLEND is set by the take flows in streaming.js / chat.js.
```

### L909
```js
// the numbered points + direction ticks (GUIDES-gated inside)
```

### L914
```js
// White base with erased fade bands: o = {top,bottom,left,right} px.
```

### L932
```js
// Export-time edge softening: takes ONLY. Melts just the outer ~2px border
```

### L933
```js
// of each active orb's patch into the take, so hard deform edges don't alias
```

### L934
```js
// in the recording. The focal interior is never touched — the blurred copy
```

### L935
```js
// only shows through a thin ring at the patch edge. The live preview never
```

### L936
```js
// runs this — EXPORT_BLEND is set by the take flows only.
```

### L937
```js
// Export takes of the bundled song carry the credit watermark: takes ONLY.
```

### L938
```js
// The live preview never runs this — EXPORT_SONG_TAKE is set by the
```

### L939
```js
// download flow in streaming.js (chat voice replies never set it).
```

### L953
```js
// Bottom-center credit for downloads built on my music: the text plus the
```

### L954
```js
// mascot decal at 50% translucency. Song takes only, bundled track only.
```

### L967
```js
// Big badge riding at the END of the credit line (3x): a 120px sticker
```

### L968
```js
// overlapping the pill's right end, 50% translucent, circular cut.
```

### L979
```js
// Decal sticker: 50% translucent, circular cut, at the end of the credits.
```

### L1005
```js
// Edge melt width in px (the orb's Feather setting, default 2, max 12):
```

### L1006
```js
// 0 keeps the edge sharp, higher melts a wider ring around the patch
```

### L1007
```js
// border. Your saved Goldilocks 6 sits mid-range.
```

### L1019
```js
// no blur support: leave the sharp frame alone
```

### L1031
```js
// Ring mask: transparent everywhere except a px-wide border at the patch
```

### L1032
```js
// edge (rim) — feathered each way so the edge melts instead of drawing a
```

### L1033
```js
// line. The focal interior stays exactly as rendered.
```

### L1055
```js
// Mascot takes stay untouched
```

### L1060
```js
// still point: no edge to melt
```

### L1061
```js
// The ring sits at the patch's visible edge, which moves with the
```

### L1062
```js
// smoothed pose: scaled radius for pull/shrink/bounce, long axis for
```

### L1063
```js
// stretch, pushed-out halves for split.
```

### L1064
```js
// The ring sits on the patch's visible edge: the pushed-out halves for
```

### L1065
```js
// split, the dropped jaw for flap (ring recentred on the jaw midpoint so
```

### L1066
```js
// one circle passes through both the pinned lip line and the jaw edge).
```

### L1077
```js
// tight box: just the patch + room for the edge melt
```

### L1085
```js
// AVATAR ONLY: the numbered points + direction ticks. Mascot mode never
```

### L1086
```js
// shows them. Hidden while audio plays (GUIDES false): the deform
```

### L1087
```js
// keeps running — only the indicators hide. Non-oval shapes are
```

### L1088
```js
// GUIDE-ONLY; oval also shapes the deform (see drawMorph).
```

### L1090
```js
// Robot-glow style draws its own legacy guides — never the morph ones.
```

### L1092
```js
// Takes record the raw canvas: while EXPORT_BLEND is on, guides NEVER
```

### L1093
```js
// draw — no matter what any hide/show race says. (A mid-take touch flash
```

### L1094
```js
// burned boxes into her MP4 once; this makes that impossible.)
```

### L1106
```js
// All orbs on the touched card light up together (linked pair included).
```

### L1117
```js
// Human side: plain white guides only — no colors, no glow/shadow.
```

### L1118
```js
// (Mascot visor glows are untouched; they live in frame(), gated to Mascot.)
```

### L1129
```js
// Elongated along the arrow: y-axis maps to the arrow via rotate(-rot).
```

### L1130
```js
// layFlat orbs (the mouth) lie on their side: wide across the lips,
```

### L1131
```js
// tick flat. The deform matches this outline (elliptical mask in
```

### L1132
```js
// drawMorph), so what you park is what talks.
```

### L1138
```js
// Saturn ring (split-ovals = lip ovals only): a larger dashed halo at
```

### L1139
```js
// 1.55×R with 12 perimeter tick indicators — same dashed white language
```

### L1140
```js
// as the Point 3 crown circle, so it reads as one suite. Guide-only:
```

### L1141
```js
// the deform halo lives in drawMorph and always trails at half travel.
```

### L1145
```js
// Gravity preview: the dashed halo tightens as Saturn gravity rises.
```

### L1155
```js
// 12 dashed indicators around the perimeter (small radial ticks).
```

### L1161
```js
// tick straddles the ring so it reads at any zoom
```

### L1174
```js
// Capsule tube along the arrow.
```

### L1183
```js
// Rim wide across the arrow + small dome on top.
```

### L1191
```js
// Triangle pointing along the arrow (tip = arrowhead side).
```

### L1199
```js
// Direction tick through the middle (arrow axis). layFlat orbs (the
```

### L1200
```js
// mouth) lay the tick flat across the motion instead: oval AND tick
```

### L1201
```js
// horizontal. Motion itself is untouched (split parts exactly as before).
```

### L1214
```js
// Canvas number = CARD number (both orbs on a shared card show the same
```

### L1215
```js
// number, matching the card header they open).
```

## streaming.js (46 notes)

### L1
```js
// streaming.js — one-take WebM recorder: canvas+song capture, timeslices, auto-download (classic script, shares window globals with the other page scripts)
```

### L2
```js
// ---- WebM export (canvas video + song audio) ----
```

### L7
```js
// why the last ensureRecorder() build failed (shown when a take can't start)
```

### L12
```js
// Toast rules: one at a time (this single thin line), short-lived, and the
```

### L13
```js
// visitor flicks it away with the standalone ✕ (no pill around the X).
```

### L14
```js
// Repeat triggers just restart the clock instead of stacking.
```

### L19
```js
// status line stays hidden until a take writes to it
```

### L43
```js
// Prefer a native MP4 take when the browser can mux it: the file downloads
```

### L44
```js
// as .mp4 straight away with no slow wasm conversion afterwards. Falls
```

### L45
```js
// back to WebM (old behavior) where MP4 recording isn't supported.
```

### L53
```js
// The take's real format, read off the live recorder (MP4 where supported,
```

### L54
```js
// WebM elsewhere) — labels, filenames and blob types all follow this.
```

### L85
```js
// Cap the bitrate: a full 2:37 take at browser-default 1080p rates would
```

### L86
```js
// balloon past 1 GB. 8 Mbps keeps it near ~160 MB and still looks clean.
```

### L92
```js
// Privacy browsers can kill a recording mid-take: stop so saveTake
```

### L93
```js
// downloads the partial clip instead of losing the whole song.
```

### L115
```js
// export softening off again
```

### L116
```js
// watermark off again
```

### L117
```js
// boxes back after the clean take
```

### L120
```js
// casual listen: discard, no surprise download
```

### L129
```js
// A native MP4 take needs no conversion: skip the converter button and
```

### L130
```js
// say so. WebM takes still offer it, as before.
```

### L140
```js
// Build the recorder (with song audio) the first time Sing is pressed.
```

### L141
```js
// Graph first: on first Sing mediaDest doesn't exist yet, and a recorder
```

### L142
```js
// built without it would be video-only — then reused forever, since
```

### L143
```js
// ensureRecorder() early-returns once mediaRecorder exists.
```

### L146
```js
// Drop a stale video-only recorder (built before the graph existed) so it
```

### L147
```js
// rebuilds with the song audio track. Never touch a live recording.
```

### L162
```js
// Resumed inside the 3s tail: cancel the stop, the take keeps rolling.
```

### L169
```js
// 3s of dead air after the song stops before the recorder stops, so the
```

### L170
```js
// download keeps the last second (same fix as the chat reply takes).
```

### L183
```js
// One-take WebM: restarts the song, records the whole playthrough, downloads at the end.
```

### L185
```js
// set when ⏹ Stop ends a take: saveTake notes the partial clip
```

### L188
```js
// ⏹ Stop: end the take early and download what you've got so far.
```

### L189
```js
// creating stays true so the recorder's onstop (saveTake) downloads
```

### L190
```js
// the partial clip instead of discarding it.
```

### L198
```js
// onstop → saveTake downloads + resets
```

### L202
```js
// Recorder never started (quit inside the 400ms backstop): no onstop
```

### L203
```js
// coming and nothing recorded, so reset by hand like the play-failure path.
```

### L219
```js
// export softening on for the take
```

### L220
```js
// credit watermark on for the take
```

### L221
```js
// clean take: no boxes burned in
```

### L223
```js
// stays live as the ⏹ Stop button for the whole take
```

### L233
```js
// no take, no hiding
```

### L239
```js
// Backstop: if the song was already playing, no fresh 'play' event fires,
```

### L240
```js
// so make sure the recorder is running a moment later.
```

## session.js (58 notes)

### L1
```js
// session.js — session storage keys, sweeps, stash/wipe helpers, stop/work progress holds (moved intact from src/page.js; classic script, window globals)
```

### L3
```js
// Always spared by sweeps: the ✕-reset session stash (survives reloads by
```

### L4
```js
// design), the stop-motion cursor + working-tweaks holds (same rule), and
```

### L5
```js
// the post-wipe confirmation flag (set after the wipe sweep, read after its
```

### L6
```js
// reload — sweeping it would eat the confirmation note).
```

### L32
```js
// ---- Stop-motion progress hold: frame cursor + step clock + beat-snap +
```

### L33
```js
// suite survive panel hops AND the ✕ reload (↩ Restore reopens the Creator
```

### L34
```js
// where you left it). Photos/tracks ride the photo stash; this key holds
```

### L35
```js
// only the small editor state. Saved orb/glow layouts ride kv by photo
```

### L36
```js
// hash; unsaved tweaks still need 💾 Save before ✕ (its warning says so) —
```

### L37
```js
// but the step/frame/beat are never lost.
```

### L75
```js
// Restores the Creator cursor/settings onto the loaded pose set. Returns
```

### L76
```js
// true when a pose set is live (caller opens the stop panel).
```

### L90
```js
// Held per-frame photo alignment (same order as the pose set).
```

### L96
```js
// Held per-frame orb spots (same order as the pose set).
```

### L113
```js
// Land on this frame's own held spots.
```

### L136
```js
// ---- Working-tweaks hold (forget-to-save guard): the live orb + glow
```

### L137
```js
// layout rides sessionStorage under the current photo's hash, refreshed on
```

### L138
```js
// every panel hop, every 5s while editing, and on pagehide. Reloads restore
```

### L139
```js
// it on top of the kv-saved slot (same hash = same photo), so unsaved drags
```

### L140
```js
// survive the ✕ reset via ↩ Restore. Hard 💾 saves still own the kv slots;
```

### L141
```js
// this is the session safety net underneath them.
```

### L154
```js
// sanity cap
```

### L170
```js
// Re-applies the held working layout when its hash matches the loaded
```

### L171
```js
// photo. Returns true when anything landed.
```

### L188
```js
// bundled bot needs no hold
```

### L189
```js
// only while editing
```

### L194
```js
// ✅ Finish Project: hard-save everything (kv slots + session holds) and
```

### L195
```js
// land on Main WITHOUT reloading — the edit stays live underneath, and
```

### L196
```js
// ↩ Restore / Continue brings it all back even after a later reload.
```

### L210
```js
// ---- Session stash: uploads survive the ✕ page reset, die with the browser ----
```

### L211
```js
// Photos/tracks live as blob URLs (gone on reload), so every pick is also
```

### L212
```js
// compressed into sessionStorage: hitting ✕ reloads to Main,
```

### L213
```js
// but 📤 Upload your own offers ↩ Restore to bring the session's photo +
```

### L214
```js
// track back. sessionStorage is tab-scoped — a full browser shutdown clears
```

### L215
```js
// it, which is exactly the rule. The key starts with "sinfinite" so Delete
```

### L216
```js
// My History sweeps it too.
```

### L228
```js
// Shrink ladder: full → no track → fewer photos. First write that fits wins.
```

### L244
```js
/* quota — try smaller */
```

### L251
```js
// Any loadable URL (data:, blob:, http) → bounded JPEG data URL.
```

### L271
```js
// entries: [{url, name}] with url any loadable photo URL. Compress each,
```

### L272
```js
// hash the ORIGINAL bytes (so saved points/glow spots re-apply on
```

### L273
```js
// restore), merge over the kept track.
```

### L301
```js
// Hash the original bytes (not the compressed copy) so kv-saved
```

### L302
```js
// layouts keyed by content hash still match after restore.
```

### L352
```js
// Restore is offered only with no photo loaded — it is the way back to
```

### L353
```js
// the session's photo after an ✕ reset (Remove covers the loaded case).
```

### L360
```js
// The delete row rides with the restore row — offered at the same time.
```

### L394
```js
// session data URL: revoke is a safe no-op
```

### L403
```js
// session data URL — no blob to track
```

### L411
```js
// Stop-motion session? The Creator cursor (frame, step clock, beat-snap,
```

### L412
```js
// suite) rides its own stash key — reopen the Creator where it left off
```

### L413
```js
// instead of the calibrate panel.
```

### L441
```js
// Saved points/glow spots live in kv (they survive reloads) — point the
```

### L442
```js
// restored photo at its ORIGINAL hash so they land back on it, then
```

### L443
```js
// layer the held working tweaks (forget-to-save guard) on top.
```

### L444
```js
// Pose sets skip the single-photo slot: identity + spots are per frame.
```

### L456
```js
// Backfill frames that have kv saves but no held spots (held wins).
```

## panels.js (186 notes)

### L1
```js
// panels.js — panel routing, mode toggle, cal dock, transport/hint UI, audio watchdog, guides pref, speed (moved intact from src/page.js; classic script, window globals)
```

### L2
```js
// ---- Exclusive panels: only one module open at a time ----
```

### L3
```js
// Chat / AI voice / AI image / Calibrate / Stop collapse each other, so open
```

### L4
```js
// panels never stack down into the footer. `showPanel(name)` shows exactly
```

### L5
```js
// one panel ("chat"|"aiVoice"|"aiPic"|"cal"|"stop") or none (null). Panel
```

### L6
```js
// hops are tracked in panelHistory, so 🔙 Back walks back through the flow
```

### L7
```js
// losslessly (no reload, photo/orbs/track/tweaks untouched); panelsHome is
```

### L8
```js
// the root and clears the trail. Pass {fromBack:true} for programmatic
```

### L9
```js
// returns so the stack doesn't loop.
```

### L24
```js
// Leaving an editor? Hold the working tweaks first (forget-to-save guard).
```

### L32
```js
// While a module is open the page is picture + module only (footer extras hide).
```

### L34
```js
// AI voice / AI image panels pin the picture too, so it stays on top
```

### L35
```js
// while you use them.
```

### L37
```js
// Button visibility follows the panel (Chat shows while calibrating, Back
```

### L38
```js
// hides) — re-pin the phone stack once the new row height lands.
```

### L40
```js
// hint follows the open panel
```

### L41
```js
// canvas speed dial stays pinned
```

### L42
```js
// canvas guides toggle stays pinned
```

### L43
```js
// canvas track dial stays pinned
```

### L44
```js
// Save & Play label follows playback
```

### L47
```js
// Editor opens with the drawers shut (white glow says closed); transitions
```

### L48
```js
// re-shut them. Panels themselves never auto-close — tuning flow just
```

### L49
```js
// flashes the bar as a shut-the-drawers reminder (see openMorphCard/beginSingle).
```

### L55
```js
// 🔙 Back: walk one step up the panel trail, losslessly (no reload — photo,
```

### L56
```js
// pose set, orbs, track and tweaks all stay live in memory). Empty trail
```

### L57
```js
// lands on Main, also without reloading.
```

### L79
```js
// Every panel ✕ lands here: warn, then a TOTAL page refresh Back to Main.
```

### L80
```js
// Cancelling keeps everything exactly as it was (panel stays open,
```

### L81
```js
// photo/track/spots untouched). Confirming reloads, but the session holds
```

### L82
```js
// the work: photo + track (photo stash), Creator cursor (stop stash) and
```

### L83
```js
// unsaved orb/glow tweaks (work stash) all come back via ↩ Restore /
```

### L84
```js
// Continue — the Upload dialog offers it afterwards.
```

### L90
```js
// Remember which suite the visitor was in so Restore lands back in it.
```

### L101
```js
// Main screen: picture + buttons, no panel. The trail ends here (fresh
```

### L102
```js
// root) — Back from the next panel lands here too, also losslessly.
```

### L103
```js
// Every panel ✕ instead goes through homeReset — warn, then reload.
```

### L123
```js
// ---- Mascot / Avatar toggle: two separate modules, never mixed ----
```

### L124
```js
// Mascot (default): the original visor bot ONLY — visor + glows, no orbs.
```

### L125
```js
// Avatar: the human side — morph orbs deform the picture (bundled avatar.jpg until
```

### L126
```js
// you upload / AI-make one), no visor, no glows.
```

### L136
```js
// Re-tapping Avatar mid-edit (same photo, points already up) must not
```

### L137
```js
// wipe the session: skip the re-seed and keep her open card. Fresh
```

### L138
```js
// entries (Mascot → Avatar, new photo) behave exactly as before.
```

### L146
```js
// Button tap opens the Avatar editor: the mode ALWAYS carries its
```

### L147
```js
// suite (orbs), even for silent/programmatic keepPanel entries
```

### L148
```js
// (uploads, stop switch, restore) — mode and suite can never disagree.
```

### L150
```js
// No uploaded/AI picture: she is the Avatar default (bundled src/avatar.jpg,
```

### L151
```js
// always parked on the default layout — saved points never auto-apply).
```

### L152
```js
// Uploads keep their own photo.
```

### L163
```js
// Mascot button opens the Mascot editor (symmetric with Avatar): the
```

### L164
```js
// Robot-glow suite under the same calibrate panel. The mode ALWAYS
```

### L165
```js
// carries its suite, even for silent keepPanel entries (uploads, stop
```

### L166
```js
// switch, restore) — mode and suite can never disagree.
```

### L167
```js
// lips live in the Avatar suite only
```

### L172
```js
// Mascot shows no orbs at all
```

### L184
```js
// Park the view on a panel: panel top just below the (possibly sticky)
```

### L185
```js
// picture, double-parked in case scroll-anchoring compensation moves the view
```

### L186
```js
// after the first park. keepFocus skips the blur (chat input: focusing must
```

### L187
```js
// not dismiss the keyboard it just opened).
```

### L197
```js
// Calibrating on phones: the button row pins below the canvas, so the
```

### L198
```js
// panel must park below both (measured live — the row hides/shows).
```

### L211
```js
// Sticky calibrate dock: the "CALIBRATE TO YOUR PHOTO" title bar + ✓ Apply
```

### L212
```js
// pin as one unit just under the (sticky) canvas while the morph cards scroll
```

### L213
```js
// underneath. The offset is measured live (canvas height varies by viewport);
```

### L214
```js
// the CSS fallback approximates it until the first measurement lands.
```

### L221
```js
// Phone pinned stack (canvas → buttons → dock): pin offsets follow the
```

### L222
```js
// live heights so nothing overlaps and nothing scrolls away mid-calibration.
```

### L230
```js
// arrow rides the sticky canvas
```

### L234
```js
// Re-lock the open card under the Apply bar after the window changes shape
```

### L235
```js
// (rotation, keyboard popping in/out). Never yanks mid-touch.
```

### L251
```js
// Buttons shut by default in the editor; the bars re-open them on tap.
```

### L252
```js
// Closed-indicator/reminder flash (white glow, no auto-close of anything).
```

### L289
```js
// Collapse bar (top of the button row, calibrating only): folds the sticky
```

### L290
```js
// stack away so the whole editor + whole picture show; tap again restores.
```

### L291
```js
// Session-only, default expanded; offsets re-measured live after each flip.
```

### L314
```js
// AI-picture curation mode: the photo came from the AI image maker (not an
```

### L315
```js
// upload). Its transport row swaps jobs: "Back to Main" would trash the
```

### L316
```js
// curated picture, so that slot opens the AI voice maker instead — and with
```

### L317
```js
// no track loaded, "Sing loaded audio" can't play, so its slot opens a fresh AI
```

### L318
```js
// image. Uploaded-photo mode keeps the classic Back/Sing buttons.
```

### L320
```js
// Fresh custom photo: throb the Upload Audio button until the visitor starts
```

### L321
```js
// the animation (first song play). The bundled track stays the default — the
```

### L322
```js
// pulse is just a reminder that their own music can go in the slot.
```

### L324
```js
// Mode-switch reminder: if the visitor's first move is Upload your own (photo
```

### L325
```js
// loaded without ever touching the Mascot/Avatar toggle), both toggle pills
```

### L326
```js
// throb until they try the switch once. Session-only.
```

### L346
```js
// No Back button anymore (removed per user request — the panel ✕
```

### L347
```js
// already exits the editor, and 💬 Chat sits in the old slot): the
```

### L348
```js
// reset control stays hidden outside AI-picture curation.
```

### L353
```js
// row height may have changed: re-pin the phone stack
```

### L354
```js
// hint follows transport state
```

### L357
```js
// Persistent music state: a notice whenever no track is loaded, and the
```

### L358
```js
// big audio button always on offer in custom mode — "Use Audio" first,
```

### L359
```js
// "Reupload Audio" once a device file is in the slot. Bot mode hides both.
```

### L360
```js
// The bundled track stays the global default for Upload your own; the button
```

### L361
```js
// throbs (nudge class) on a fresh photo until the first play.
```

### L363
```js
// voice maker spans full row when Use Audio is out of the slot
```

### L367
```js
// Stop Creator's own Load-Your-Audio row mirrors the same slot
```

### L373
```js
// a song is in the slot
```

### L379
```js
// row height may have changed: re-pin the phone stack
```

### L380
```js
// hint follows track state
```

### L381
```js
// dial label follows the slot
```

### L384
```js
// initial: bot mode hides the audio button + notice
```

### L385
```js
// ---- Canvas track dial: ▶/⏸/⏏ top-right (the fourth corner) ----
```

### L399
```js
// button size + inset from the corner
```

### L400
```js
// top-RIGHT: guides own top-left
```

### L411
```js
// always on: the fourth corner
```

### L414
```js
// Multi-sensing: ▶ play / ⏸ pause with a track, ⏏ upload without one.
```

### L452
```js
// No track in the slot: the dial IS the upload button — same media
```

### L453
```js
// picker as 🎵 Use Audio / Load Your Audio. (A real tap opens the
```

### L454
```js
// native picker, so tests must never invoke this branch — the popup
```

### L455
```js
// below is only the picker-missing fallback now.)
```

### L462
```js
// AI-picture curation owns this slot while it lasts (same as ▶ Sing):
```

### L463
```js
// the dial opens the picture panel instead of playing.
```

### L474
```js
// (Only the src attribute counts: currentSrc can lag behind a cleared
```

### L475
```js
// slot, and play() on an empty slot never settles.)
```

### L481
```js
// The popup is the picker-missing fallback only (its text still opens the
```

### L482
```js
// media picker, ✕ just dismisses). The picker opens only on a real tap —
```

### L483
```js
// never in tests.
```

### L499
```js
// on at boot, like the other dials
```

### L501
```js
// First-load invite: the blue Sing button throbs until the first play.
```

### L503
```js
// ---- Contextual hint bar: one dismissible line by the controls ----
```

### L504
```js
// The tutorial modal stays as reference, but onboarding lives here: a single
```

### L505
```js
// line that follows the live state (fresh upload → park orbs; calibrating →
```

### L506
```js
// tune + play; new visitor → upload or sing). ✕ dismisses for the session;
```

### L507
```js
// a reload is a fresh start anyway. Hidden while the song plays (focus on
```

### L508
```js
// the show) and while chatting (the chat panel carries its own guidance).
```

### L532
```js
// row height may have changed: re-pin the phone stack
```

### L539
```js
// initial: new-visitor line on first load
```

### L540
```js
// Song play/load failure explainer: the bundled track is a *hosted* file
```

### L541
```js
// (src/track.m4a, service-worker-served until the page is saved) while chat
```

### L542
```js
// speech is a local blob — so a privacy browser can block the song while
```

### L543
```js
// speech works fine. Classify instead of failing silently:
```

### L544
```js
// dead/revoked blob → re-pick; hosted fetch/decode failure → say the host
```

### L545
```js
// may be blocked and offer the local-upload workaround; autoplay blocks →
```

### L546
```js
// say to allow autoplay.
```

### L558
```js
// NETWORK_NO_SOURCE
```

### L572
```js
// Covers fetch failures, blocked hosts, bad MIME types and wrong
```

### L573
```js
// extensions (browsers report all of these as "not supported"): the fix
```

### L574
```js
// is the same — a local upload bypasses the hosted file entirely.
```

### L582
```js
// Fires on load failure (bad URL, blocked host, revoked blob) — not on an
```

### L583
```js
// intentionally cleared slot.
```

### L587
```js
// Stall watchdog (hosted track only): the preview worker answers Range with
```

### L588
```js
// the whole file (200, octet-stream, no ranges), so a strict browser can sit
```

### L589
```js
// buffering forever instead of erroring. Blobs never stall on network, so
```

### L590
```js
// they skip this. Fires once per track; a real recovery ('playing') resets it.
```

### L613
```js
// First play starts the animation: the Upload Audio reminder has done its job.
```

### L621
```js
// Auto-toggle the boxes with the music: playing hides them for a clean view,
```

### L622
```js
// pausing/ending brings them back for editing (Avatar only). Touching the
```

### L623
```js
// stage brings them back too. Apply cancels the
```

### L624
```js
// pending restore (manual wins).
```

### L630
```js
// Preview-play owns the hidden window while it runs: don't let an audio
```

### L631
```js
// pause/end pop the guides back mid-preview (the preview timer restores).
```

### L638
```js
// Playing hides the indicators (Avatar only) so the take/view stays clean;
```

### L639
```js
// the deform keeps running underneath. Touch the stage or stop the audio to
```

### L640
```js
// bring them back. Recording a WebM hides them too (clean take), then puts
```

### L641
```js
// them back.
```

### L643
```js
// preview-play hide window (ms timestamp): guides stay hidden until this passes
```

### L644
```js
// temp guide-show timer: a canvas touch mid-song only flashes the guides briefly
```

### L652
```js
// Mid-song touch: flash the guides on for 10 seconds so you can see the orb you
```

### L653
```js
// grabbed and watch it work, then hide them again while the music keeps playing. They never
```

### L654
```js
// stick on mid-song (Apply also hides them — see the applyBtn handler).
```

### L666
```js
// The canvas is the orb drag surface in Avatar mode (Mascot has no orbs).
```

### L668
```js
// round button tracks every path
```

### L670
```js
// Mini Keep/Remove radio for the indicator points: one preference behind the
```

### L671
```js
// cal-panel radio and the legacy Show-guides checkbox, so they can never
```

### L672
```js
// disagree. Manual taps win (any pending auto-restore
```

### L673
```js
// cancels); the take/post-song auto-restore only brings the points back when
```

### L674
```js
// the preference is Keep, so Remove survives playback and chat replies while
```

### L675
```js
// exports stay clean either way (takes always hide first).
```

### L683
```js
// round canvas button agrees too
```

### L687
```js
// manual wins
```

### L697
```js
// set after the input dispatch, so a manual tick cancels it
```

### L702
```js
// Remove means removed: the auto-restore only brings the points back for Keep.
```

### L706
```js
// Cal-panel radio + legacy Show-guides checkbox both write the one preference.
```

### L715
```js
// Round top-left canvas button: show/hide the blob + orb indicators without
```

### L716
```js
// hunting for the cal radio or the chat 📍. Same one preference
```

### L717
```js
// (setGuidesPref), so all four controls always agree; a manual tap cancels
```

### L718
```js
// any pending auto-restore first, like the chat button.
```

### L725
```js
// button size + inset from the corner
```

### L726
```js
// top-LEFT: the dials own the bottom pair
```

### L737
```js
// always on: the lost control, back where fingers look
```

### L765
```js
// on at boot, like the dials
```

### L767
```js
// Speed: Slow 0.5 / Medium 0.75 / Fast 1 — one global rate for the orb
```

### L768
```js
// music-clock and the whole-picture sway (lip flap + bass kick stay on the
```

### L769
```js
// beat). Fast is today's behavior; session-only, resets to Fast on reload.
```

## uploads.js (62 notes)

### L1
```js
// uploads.js — 📤 Upload your own: Solo/Array pickers, audio upload hookup, reset/remove, ↩ Restore + 🗑 Delete-last-session rows (split intact from src/stopmotion.js; classic script, window globals)
```

### L2
```js
// ---- Upload your own: visitor's own pic + track, bot steps aside ----
```

### L5
```js
// Pose set: several visitor photos cycling like the mascot pool (same 15s
```

### L6
```js
// song clock, manual ◀ ▶ too). Blob URLs are session-only, so every pick is
```

### L7
```js
// also compressed into sessionStorage — an ✕ reload starts back on the
```

### L8
```js
// bundled bots, but the Upload dialog's ↩ Restore brings the set back until
```

### L9
```js
// the browser closes. One orb layout drives the set.
```

### L12
```js
// Solo/Array choice first — the pick itself comes from the choice tap
```

### L13
```js
// (a real user gesture, so the file dialog is allowed).
```

### L16
```js
// The remove row only offers when a photo is actually loaded — it is
```

### L17
```js
// the way back to the original Main home now that Back is gone.
```

### L18
```js
// The restore row offers when the session stash holds a photo but none
```

### L19
```js
// is loaded — the way back after an ✕ reset.
```

### L39
```js
// backdrop tap closes
```

### L47
```js
// Back to the original home: reuse the hidden reset control's full flow
```

### L48
```js
// (confirm + unload photo/track + bundled mascot + original array).
```

### L54
```js
// 🗑 Delete last session (two taps, like 🧹 Delete My History): clears the
```

### L55
```js
// session photo/track stash plus its Creator + unsaved-tweak holds.
```

### L75
```js
// boot: offer restore if a stash survived a reset
```

### L76
```js
// 🔙 Continue Where You Left Off lives inside 📤 Upload your own — no
```

### L77
```js
// auto-popups: the restore row is synced above whenever the dialog opens.
```

### L82
```js
// AI-picture flow synthesizes this event (see voice.js): claim the flag.
```

### L84
```js
// A single photo replaces any pose set (and vice versa): one photo slot.
```

### L90
```js
// solo photo: no Creator cursor to hold
```

### L91
```js
// fresh photo: no tweaks to hold yet
```

### L95
```js
// Browsers block a second file dialog unless it comes from a real tap,
```

### L96
```js
// so reveal the music button instead of auto-opening it.
```

### L98
```js
// No Back button (removed — ✕ exits, Chat took the slot).
```

### L99
```js
// Upload your own respects the Mascot/Avatar toggle: a new photo stays in
```

### L100
```js
// whichever mode is selected (Mascot = visor + Robot-glow suite, Avatar =
```

### L101
```js
// morph orbs) instead of forcing Avatar.
```

### L105
```js
// Stay where the visitor is: a pick made while chatting keeps the chat
```

### L106
```js
// open on the new photo; otherwise land on the calibrate panel as before.
```

### L112
```js
// fingers drive the picture now, not page scroll
```

### L117
```js
// Known photo? Bring back its saved points instead of the clean defaults.
```

### L124
```js
// Fresh photo in the glow suite: boxes asleep until placed.
```

### L126
```js
// Known photo? Bring back its saved glow spots instead of the clean defaults.
```

### L130
```js
// First-tap upload (toggle never tried): throb the Mascot/Avatar switch.
```

### L138
```js
// Pose set: many photos in one pick — same cycling effect as the mascot pool.
```

### L150
```js
// A pose set replaces any single photo (and vice versa): one photo slot.
```

### L160
```js
// Per-frame identity: hash every photo, pull each frame's saved spots
```

### L161
```js
// from kv (quietly). Frames without saves start from the live layout —
```

### L162
```js
// park frame 0, step on, park frame 1, every photo keeps its own orbs.
```

### L169
```js
// set swapped mid-hash: drop it
```

### L202
```js
// fresh set restarts the held cursor
```

### L203
```js
// fresh photos: tweaks re-held from here
```

### L208
```js
// No Back button (removed — ✕ exits, Chat took the slot).
```

### L209
```js
// Pose sets respect the Mascot/Avatar toggle too (see single-photo upload).
```

### L234
```js
// First-tap upload (toggle never tried): throb the Mascot/Avatar switch.
```

### L250
```js
// button flips to Reupload Audio, notice clears
```

### L251
```js
// keeps Back hidden
```

### L258
```js
// AI-picture curation: this slot is "Download AI Voice", not reset.
```

### L268
```js
// Explicit removal: the visitor chose to take their photo off, so the
```

### L269
```js
// session stash goes too (Restore only offers after an ✕ reset, never
```

### L270
```js
// after a deliberate remove or a history wipe).
```

### L272
```js
// explicit remove drops the held Creator cursor too
```

### L273
```js
// and the held tweaks
```

### L275
```js
// Her rule: leaving warns first — resetting clears the photo + session
```

### L276
```js
// Back to Main, like a refresh (and clears the session stash:
```

### L277
```js
// an explicit remove never offers ↩ Restore).
```

### L286
```js
// Reset / original bot returns to Mascot: visor on, morphs off.
```

### L294
```js
// bot mode: big audio button + track notice hide
```

## stopmotion.js (66 notes)

### L1
```js
// stopmotion.js — pose engine, Stop Motion Creator grid, decimal step-timer, beat-snap, per-frame orb swapping + photo Align, corner ⏭ skip (split intact from src/stopmotion.js; classic script, window globals)
```

### L3
```js
// Pose set core: the live photo array + cursor + step clock. Declared here
```

### L4
```js
// (not where first assigned) so release/show/restore flows can touch it
```

### L5
```js
// before any pick ever runs — without this the first releasePoseSet()
```

### L6
```js
// throws ReferenceError: customPoseUrls is not defined.
```

### L8
```js
// Per-frame orb spots: EACH array photo keeps its own indicator layout —
```

### L9
```js
// stepping frames swaps the spots, never mimics one layout across photos.
```

### L10
```js
// Entries are collected morph arrays (or null = frame still shares whatever
```

### L11
```js
// is live). customPoseHashes keys 💾 Save per frame photo.
```

### L13
```js
// Per-frame photo alignment: each pose-set photo carries its own {x,y,s}
```

### L14
```js
// pan/zoom (x,y = fractions of canvas width, s = scale) so every face lines
```

### L15
```js
// up UNDER the one shared orb layout — indicators stay parked, photos move.
```

### L16
```js
// Centered {0,0,1} until the visitor drags that frame in Align mode.
```

### L26
```js
// Keeps the parallel array the same length as the pose set (new frames
```

### L27
```js
// start centered).
```

### L45
```js
// Pixel offset + scale for the base photo draw. Both render suites
```

### L46
```js
// (bot.js frame + legacy glows) read this, and imgCover/imgOX/imgOY carry
```

### L47
```js
// it — so every warp samples the shifted photo and the orbs stay glued.
```

### L58
```js
// Align mode: canvas drags pan the CURRENT frame's photo (pinch = zoom) so
```

### L59
```js
// it sits under the indicators. Orbs/boxes lock while it is on.
```

### L61
```js
// Stop-motion step clock: seconds between frame pops (decimal text input in
```

### L62
```js
// the Stop Motion Creator, e.g. 1.00). Default 15 keeps the classic cycle.
```

### L70
```js
// Beat-snap: while the song plays, frame steps quantize to bass kicks
```

### L71
```js
// (min 0.45s apart) instead of the timer — the "tap to the beat" motion.
```

### L72
```js
// Called once per audio frame from analyze() in bot.js (both suites run
```

### L73
```js
// through it), guarded so either file works alone.
```

### L86
```js
// restarts the timer clock too
```

### L105
```js
// Holds the live orb layout on the frame being left.
```

### L116
```js
// leaving: hold this frame's spots
```

### L118
```js
// hand step restarts the 15s clock
```

### L121
```js
// Entering: this frame's own spots (or whatever is live for fresh frames).
```

### L126
```js
// 💾 Save points keys per frame photo from here on.
```

### L137
```js
// hold the frame cursor
```

### L144
```js
// beat-snap owns stepping (see analyze hook)
```

### L148
```js
// next pose, never a repeat
```

### L152
```js
// hold the auto-advanced cursor
```

### L156
```js
// ---- Stop Motion Creator: frame-grid sandbox for uploaded pose sets ----
```

### L176
```js
// frame readout rides along
```

### L179
```js
// Align row readout: toggle label + current frame's pan/zoom.
```

### L242
```js
// same picker/flow as 🎵 Use Audio
```

### L251
```js
// hold beat-snap
```

### L262
```js
// hold the step clock
```

### L271
```js
// hold the suite
```

### L278
```js
// hold the suite
```

### L282
```js
// Align mode: drag the photo itself under the parked indicators
```

### L283
```js
// (pinch = zoom). One shared orb layout, every face lined up to it.
```

### L297
```js
// hold the recenter
```

### L300
```js
// ---- Direct finger control: drag to move, pinch to resize, twist to rotate ----
```

### L301
```js
// ---- Pose skip: hovering ⏭ over the canvas bottom-right ----
```

### L302
```js
// One tap steps to the NEXT photo now and restarts the 15s song clock, so
```

### L303
```js
// the wait is skipped. Shows whenever a cycle exists: the bundled mascot
```

### L304
```js
// pool on main, or an uploaded multi-picture array (customPoseUrls > 1 in
```

### L305
```js
// custom mode). Hidden only when nothing cycles (single photo, Avatar default).
```

### L323
```js
// button size + inset from the corner
```

### L340
```js
// Uploaded pose set wins (same as ◀ ▶ hand-step: restarts the 15s clock).
```

### L346
```js
// Bundled-mascot pool on main: next pose, never a repeat, clock restarted.
```

### L374
```js
// Keep visibility glued to the live state (mode flips, pose-set loads,
```

### L375
```js
// photo removals) without hunting every call site. Cheap: hidden toggle +
```

### L376
```js
// one rect read per second while showing.
```

### L380
```js
// ---- Speed dial: 1X → 2X → 3X circle on the canvas bottom-left ----
```

### L389
```js
// keep the (now hidden) rocker tiles in sync
```

### L401
```js
// button size + inset from the corner
```

### L402
```js
// bottom-LEFT, opposite the ⏭
```

### L413
```js
// always on, like the ⏭ (speed drives the sway everywhere)
```

### L414
```js
// label follows the live rate
```

### L430
```js
// on at boot, like the ⏭
```

## calibrate.js (85 notes)

### L1
```js
// calibrate.js — card builder, ⧉ Replicate, open/park/pop, tips (classic script, window globals)
```

### L2
```js
// ---- 5 morph points: one short module each, no wall of sliders ----
```

### L3
```js
// which morph card is highlighted
```

### L4
```js
// card position -> master MORPHS index. Replica orbs
```

### L5
```js
// (⧉ Replicate) share their master's card: one card drives every replica, so
```

### L6
```js
// all of them mimic the same Motion/Arrow/Shape/Size/Strength. Positions stay
```

### L7
```js
// individual — drag each replica where it belongs.
```

### L22
```js
// Push the shared card params from the master out to every replica orb.
```

### L23
```js
// Positions (x/y) are never copied — each replica keeps its own spot.
```

### L39
```js
// was never pushed: replicas ignored Cross
```

### L53
```js
// Refresh the card that drives MORPHS[mi] (a replica refreshes its master's card).
```

### L82
```js
// ci is a CARD position: replicas share the card, so read from the master.
```

### L118
```js
// Shape picker: tappable picture-blocks, one per guide outline (icons only —
```

### L119
```js
// no reading needed). Tap the block you want.
```

### L139
```js
// Cards are built for masters only: replica orbs share their master's card.
```

### L150
```js
// One card open at a time: everything except the selected orb starts
```

### L151
```js
// folded to its header (no wall of cards to scroll through).
```

### L153
```js
// Generic names on purpose: a card is NOT a face part — it can drive
```

### L154
```js
// eyes, hands, feet, anything. ci is the CARD position (orbs sharing
```

### L155
```js
// one card share its number too). An orb may carry its own label
```

### L156
```js
// (the Lip Sync Fine-Tune jaw), which replaces the generic name.
```

### L163
```js
// Lip drivers (Split) get extra rows: corner shaping, top/bottom
```

### L164
```js
// cross balance, inside cover (hides teeth when the mouth parts),
```

### L165
```js
// edge feather in px, Saturn halo gravity and the Press seal — same
```

### L166
```js
// drag/twist/pinch gestures as every other card.
```

### L200
```js
// Tap a card's header (not its checkbox / preview button) to fold it
```

### L201
```js
// open or shut by hand. Canvas touches auto-manage this (see popToMorph).
```

### L220
```js
// Lip rows (Corners/Cross/Inside/Feather/Saturn/Press) only exist on Split cards:
```

### L221
```js
// rebuild so they appear/disappear, then reopen (no park — the
```

### L222
```js
// finger is already on the card).
```

### L233
```js
// Shape blocks: tap the picture of the outline you want.
```

### L245
```js
// lip-only rows (Corners/Cross/Inside/Feather/Saturn/Press) on Split cards only
```

### L260
```js
// Preview play hides the indicators so the deform reads clearly
```

### L261
```js
// (Avatar only — hideGuidesForTake no-ops on Mascot). Same hide/show
```

### L262
```js
// idea as audio playback: touch or preview-end brings them back.
```

### L268
```js
// superseded by a newer preview tap
```

### L272
```js
// audio still playing: its end handler restores
```

### L284
```js
// Highlight only — NEVER open/fold here. This fires before the
```

### L285
```js
// header's click-to-fold, so opening here then toggling there nets
```

### L286
```js
// to instantly-closed on a tap. Canvas touches own the open/fold
```

### L287
```js
// via openMorphCard; a tap on a folded header opens it through the
```

### L288
```js
// toggle alone.
```

### L297
```js
// A replica shares the master's card: one card drives both orbs, so they
```

### L298
```js
// mimic the same Motion/Arrow/Shape/Size/Strength. Only the spot is new.
```

### L329
```js
// ◎ Center: one tap restores a lip card to the Goldilocks middle — the
```

### L330
```js
// verified Avatar-save setup (Strength 2.5, Corners 1, Cross 0, Inside 1,
```

### L331
```js
// Feather 6, Saturn 0, Press 0: mid-range on the 0–5 / −2…2 / 0–12 scales,
```

### L332
```js
// so higher harder and lower calms it). The labeled Lip Sync Fine-Tune card also
```

### L333
```js
// re-seats its orb onto the lip line in case it was dragged off (a lip
```

### L334
```js
// orb parked anywhere else can't smack the mouth). In-memory only — tap
```

### L335
```js
// 💾 Save points to keep it. Mirrors follow via pushMirrorParams.
```

### L356
```js
// Back to the Mascot default: pristine orbs parked for the next Avatar
```

### L357
```js
// visit, guides off, canvas stays the drag surface for Avatar.
```

### L360
```js
// round guides button tracks reset
```

### L367
```js
// ✓ Apply: fold the panel and (re)start the song from this point so you
```

### L368
```js
// hear the fit at once. Manual tap, so it cancels any pending auto-restore.
```

### L369
```js
// While the song runs this button is ⏸ Pause instead (Sing hides with the
```

### L370
```js
// other duplicates while calibrating): pausing keeps the editor open.
```

### L394
```js
// Apply hides the indicators and plays: the take runs clean, and they stay
```

### L395
```js
// hidden while the music plays (a canvas touch only flashes them briefly).
```

### L410
```js
// A replica highlights its master's card.
```

### L418
```js
// One card open at a time while working the canvas: open card i, fold every
```

### L419
```js
// other orb card to its header. i < 0 folds them all (fresh photo / reset).
```

### L420
```js
// last card opened by setOpenMorph (card position)
```

### L430
```js
// Open the touched orb's card instantly (no scrolling): expands the morph
```

### L431
```js
// module, folds every other card, highlights and flashes. Safe to call
```

### L432
```js
// mid-touch — it never moves the page, so a drag in progress is undisturbed.
```

### L434
```js
// Avatar only: Mascot mode has no orbs, so there is no card to open.
```

### L438
```js
// tuning with the row open: glow reminder, never auto-close
```

### L444
```js
// Replicas share the master's card: resolve the card first, open only it.
```

### L461
```js
// Park the open card so its Motion row sits 8px below the pinned canvas +
```

### L462
```js
// Apply dock. NEVER call mid-touch: scrolling while a finger is down moves
```

### L463
```js
// the stage under the finger and the drag lands offset. Callers scroll on
```

### L464
```js
// tap-release (see endPointer) or from buttons (Replicate), never on
```

### L465
```js
// pointerdown. Cards keep list order.
```

### L468
```js
// finger down: skip
```

### L476
```js
// Anchor = the Motion dropdown row — NOT card top, NOT center, NOT Arrow.
```

### L492
```js
// Clamp to the real scroll range: a short folded list may not reach.
```

### L497
```js
// Second park after sticky/layout settles (fonts, dock measure, keyboard
```

### L498
```js
// resize): only corrects if still off by more than 2px — and never while
```

### L499
```js
// a new touch has started.
```

### L525
```js
// One-time touch tips: each element shows its tip on first touch only,
```

### L526
```js
// once per session (page load) — never nagging twice.
```

### L539
```js
// Index-keyed tips go stale when sanitize reorders replicas after the
```

### L540
```js
// masters, so the lip + replica tips resolve by orb, not by number.
```

## mouth-sync.js (93 notes)

### L1
```js
// mouth-sync.js — Lip Sync helpers (Fine-Tune card index, lip arrow), collapsible modules, cal ✕ binding, pointer/drag-pinch-twist gesture engine (split intact from src/calibrate.js; classic script, window globals)
```

### L2
```js
// Any Split/Flap tap (the lip drivers) opens the labeled Lip Sync Fine-Tune
```

### L3
```js
// card instead of its generic Point card, so a tap on the lips always lands
```

### L4
```js
// on lip tuning. The finger still drags the orb it touched — only the card
```

### L5
```js
// that pops under the canvas is redirected.
```

### L16
```js
// ---- First-open lip arrow: a bouncing ⬇⬇ over the lips ----
```

### L17
```js
// Shows once per photo (session only) when the Avatar editor opens: tap it
```

### L18
```js
// — or tap the lips themselves — to pop the Lip Sync Fine-Tune card under
```

### L19
```js
// the canvas. Drag slides the orbs, two fingers twist/pinch, like the rest.
```

### L58
```js
// playing: skip now, don't mark seen
```

### L67
```js
// Tap the arrow: same trip as tapping the lips — the Lip Sync Fine-Tune
```

### L68
```js
// card pops open and parks under the canvas.
```

### L78
```js
// Playback starts: the arrow would point at hidden guides — hide it.
```

### L81
```js
// Keep the arrow glued over the lips while it shows (scroll/resize move
```

### L82
```js
// the sticky canvas under it).
```

### L88
```js
// ---- Collapsible modules: tap a header to fold it away, tap again to unfold ----
```

### L97
```js
// ✕ in the calibrate header: warn to save, then a TOTAL page refresh Back
```

### L98
```js
// to Main. The session stash keeps the photo + track for the
```

### L99
```js
// Upload dialog's ↩ Restore — only a browser shutdown clears them.
```

### L111
```js
// gesture lock: point owning the current touch, -1 = none
```

### L112
```js
// clean-tap tracker: {mi,x,y,t}. A tap (no drag) parks the card on release; any drag/pinch clears it so the view never moves mid-touch.
```

### L113
```js
// Card-panel sync is rAF-coalesced: pointermove can fire 120Hz while the song
```

### L114
```js
// plays, and a full card rewrite per event janks the drag. One sync per frame
```

### L115
```js
// is plenty — the canvas guides already show the live position every frame.
```

### L124
```js
// Safety net: if the open card ever differs from the dragged orb's
```

### L125
```js
// card, keep the visible card fresh too.
```

### L153
```js
// grab with the row open: glow reminder, never auto-close
```

### L155
```js
// Anchor the sway drift at grab-time: the photo keeps bobbing under the
```

### L156
```js
// finger mid-song, but the drag must measure from where the photo WAS
```

### L157
```js
// when grabbed — chasing live drift walks the orb off the finger.
```

### L161
```js
// The finger takes over from here: the first-open lip arrow has done its
```

### L162
```js
// job (a lip tap opens the Fine-Tune card via lipCardTarget below).
```

### L164
```js
// Align mode (Stop Motion Creator): the finger moves the CURRENT frame's
```

### L165
```js
// photo under the parked indicators — orbs/boxes lock while it is on.
```

### L166
```js
// One finger pans, two pinch-zoom. Works in both suites.
```

### L178
```js
// photo drags never park cards
```

### L195
```js
// Robot-glow style owns canvas touches (legacy box/orb drag) — never both.
```

### L197
```js
// Mascot mode has no orbs: fingers do nothing on the canvas (no gestures,
```

### L198
```js
// no cards). The human-side orbs live in Avatar only.
```

### L205
```js
// Guides while playing: the music keeps playing with NO indicators.
```

### L206
```js
// Touching only flashes them for 10s (see showGuidesBriefly) so you can
```

### L207
```js
// see the grabbed orb — they never stick on mid-song. When nothing plays,
```

### L208
```js
// manual touch wins and the guides stay on for editing.
```

### L213
```js
// Remove means removed: a touch must not resurrect the dots behind the
```

### L214
```js
// radio's back. Otherwise manual touch wins (and syncs every control).
```

### L225
```js
// Heal leaked fingers: if no gesture is in flight, any OTHER tracked
```

### L226
```js
// pointer is stale (a missed pointerup/cancel the browser never
```

### L227
```js
// delivered) and would paralyze every later single touch by faking a
```

### L228
```js
// two-finger pinch. Drop them.
```

### L234
```js
// A real drag cancels the tap: the view must never move under a dragging finger.
```

### L242
```js
// First finger: hit-test once and lock. Miss = no gesture, no lock.
```

### L248
```js
// Open the card NOW (no scroll — scrolling mid-touch would drag the
```

### L249
```js
// stage out from under the finger and land the orb offset). A clean
```

### L250
```js
// tap parks the card on release (see endPointer); a drag never scrolls.
```

### L252
```js
// Each orb opens its own card: tapping the crown opens card 3,
```

### L253
```js
// tapping the lips opens Lip Sync Fine-Tune — two separate
```

### L254
```js
// entities, never crossed. The finger drags the orb it touched.
```

### L261
```js
// Second finger: NEVER re-hit-test. Locked point keeps control;
```

### L262
```js
// the new finger only joins it for pinch/twist.
```

### L264
```js
// a pinch is not a tap: never park mid-gesture
```

### L268
```js
// First finger missed everything: allow the new finger to start a lock.
```

### L279
```js
// 3+ fingers: ignore extras, keep the lock as-is.
```

### L285
```js
// Align touches skip the glow early-out (align owns the photo in both suites).
```

### L294
```js
// Mid-song drag: the 10s flash from pointerdown would blink the guides
```

### L295
```js
// out from under a dragging finger. Re-arming only extends that same
```

### L296
```js
// self-cancelling timer, so guides ride out the whole drag and drop ~10s
```

### L297
```js
// after release. Skipped while a take records (guidesHiddenForTake) so a
```

### L298
```js
// touch mid-take can't burn boxes into the video.
```

### L304
```js
// Pan the current frame's photo under the parked indicators.
```

### L317
```js
// Pinch-zoom the current frame's photo (stretches inward to line up).
```

### L329
```js
// Size/angle are shared card params: pinch/twist one replica and every
```

### L330
```js
// orb on that card mimics it. Positions stay individual (see drag below).
```

### L339
```js
// Clockwise fingers must turn the arrow clockwise. Stage coords are
```

### L340
```js
// y-down, so a clockwise twist GROWS pang (da > 0) — but growing ang
```

### L341
```js
// rotates the arrow counterclockwise (0 = down, 90 = right, and
```

### L342
```js
// 6-o'clock → 3-o'clock is against the clock). Subtract. (Left as a raw
```

### L343
```js
// value like before: every reader — morphAxis trig, morphDirValue — is
```

### L344
```js
// range-agnostic, and wrapping it to [0,180) would flip the pyramid tip /
```

### L345
```js
// saucer dome to the wrong end mid-twist.)
```

### L356
```js
// Drag moves only the grabbed replica — each orb keeps its own spot
```

### L357
```js
// while sharing the card's motion. Uses the grab-time sway anchor
```

### L358
```js
// (gesture.gdx/gdy), never the live bob — a held finger holds the orb.
```

### L363
```js
// No card sync here on purpose: no card field shows x/y, so a rewrite
```

### L364
```js
// per move event is pure DOM churn under a dragging finger. The canvas
```

### L365
```js
// guides track the live spot every frame instead.
```

### L370
```js
// Clean tap (touched an orb, didn't drag, lifted fast): NOW park the card
```

### L371
```js
// with Motion under the Apply bar. Scrolling here — finger up, layout
```

### L372
```js
// settled — can't offset a drag.
```

### L378
```js
// Gesture lock: the target never changes mid-gesture. Releasing one finger
```

### L379
```js
// re-anchors the SAME point (fresh offsets/distances, no re-hit-test).
```

### L380
```js
// The lock releases only when all fingers are up.
```

### L382
```js
// hold the frame's photo transform
```

### L387
```js
// Align touches: hold the frame's photo transform, re-anchor survivors.
```

## page.js (32 notes)

### L1
```js
// page.js — slim main entry: main-screen bindings, boot calls, cross-file glue (classic script, window globals)
```

### L2
```js
// page.js — UI wiring: panels, modes, poses, audio, gestures (uploads/session/transport/calibration live in sibling classic scripts) (classic script, shares window globals with the other page scripts)
```

### L3
```js
// ---- Mostly session-only settings: nothing stays on the visitor's device ----
```

### L4
```js
// Every tunable lives in memory (vars + input values) and every upload/AI
```

### L5
```js
// asset lives in a blob URL. The exceptions are 💾 saved orb layouts (see
```

### L6
```js
// src/memory.js), which live in IndexedDB via kv-plugin so a photo remembers
```

### L7
```js
// its points across reloads; the mascot pose cycler (bot.js), which keeps ONE
```

### L8
```js
// number (last shown pose) in localStorage under "mascotPoseIdx" so the four
```

### L9
```js
// poses never repeat across reloads (its sweeps below deliberately spare that
```

### L10
```js
// key); the ✕-reset session stash ("sinfinite.session.stash.v1"), which keeps
```

### L11
```js
// the visitor's photo + track in sessionStorage until the browser closes so
```

### L12
```js
// the Upload dialog's ↩ Restore survives a reset reload (Delete My History
```

### L13
```js
// and ✕ Remove clear it explicitly); and the post-wipe confirmation flag.
```

### L14
```js
// A reload otherwise starts from bot defaults. The sweeps below drop
```

### L15
```js
// same-origin keys under our namespace (sparing the stash + wipe flag) and
```

### L16
```js
// release every blob URL we created when the page is left.
```

### L18
```js
// Tapping the picture pops back to the split view (picture top half, module
```

### L19
```js
// bottom half) after scrolling drifted away. Skipped while calibrating —
```

### L20
```js
// there the big pinned picture is the drag surface, not a park button.
```

### L38
```js
// hold tweaks before URLs die
```

### L39
```js
// hold the Creator cursor
```

### L50
```js
// AI-picture curation: this slot is "New AI Image", not play.
```

### L61
```js
// AI photos switch the bundled song off, so there can be no track at all —
```

### L62
```js
// say so instead of silently doing nothing. (Only the src attribute
```

### L63
```js
// counts: currentSrc can lag behind a cleared slot, and play() on an
```

### L64
```js
// empty slot never settles.)
```

### L73
```js
// ---- How-to popup: full-width button in the old quote spot opens the guide as a modal ----
```

### L88
```js
// backdrop tap closes
```

### L97
```js
// 🔙 Back buttons (every panel header) + ✅ Finish Project (editors).
```

### L119
```js
// Points exist from the first paint: 5 numbered morphs on load.
```

### L122
```js
// Mascot default on load: visor on, orbs off. Toggle owns the switch.
```

### L124
```js
// round guides button tracks boot hide
```

## memory.js (102 notes)

### L1
```js
// memory.js — saved orb layouts: each photo remembers its points (classic script, shares window globals)
```

### L2
```js
// One slot per photo (keyed by a quick hash of the file, or "mascot-default"
```

### L3
```js
// for the bundled mascot). Uploading a photo you placed before auto-restores
```

### L4
```js
// its layout; 💾 Save points stores the current one; tap a saved row to load
```

### L5
```js
// it onto whatever photo is showing. Layouts live in IndexedDB via kv
```

### L6
```js
// (per-user on this device, survives reloads) — never on a server. The photo
```

### L7
```js
// itself is NOT stored: re-upload (or re-make) the same picture and its
```

### L8
```js
// points come back.
```

### L11
```js
// resolves when the current photo's hash lands
```

### L24
```js
// Stable photo id from CONTENT only (size + head/tail bytes) — never the file
```

### L25
```js
// name or modification date, so a re-downloaded or renamed copy of the same
```

### L26
```js
// picture still matches its saved points.
```

### L27
```js
// Talking-demo layout version: the bundled default's full working layout
```

### L28
```js
// (positions AND motions) lives in herDemoMorphs(). Any saved slot keyed by
```

### L29
```js
// her photo's content hash that was stored under an older version is
```

### L30
```js
// re-seeded to the verified talking layout, so the default always talks out
```

### L31
```js
// of the box (v25: Point 3 is a crown Pull, Lip Sync Fine-Tune sits ON the
```

### L32
```js
// lips). Slots for other photos are never touched.
```

### L39
```js
// Rebuild the verified talking layout fresh: masters first, then the
```

### L40
```js
// layout's own linked orbs (orb 2 rides orb 1's card), remapped onto the
```

### L41
```js
// surviving master positions. Spots reset to the verified layout, but
```

### L42
```js
// HER settings survive: mode/strength/shape/size/arrow carry across
```

### L43
```js
// (matched by master order on modern 5-master saves; ancient 6-master
```

### L44
```js
// saves reset fully). Her own extra replicas carry across, remapped
```

### L45
```js
// from old master indices (v10: all 6 masters 0-5; v11: master 1 folded
```

### L46
```js
// into card 1) and capped at 2 per master.
```

### L51
```js
// modern save: keep her setup, reseat spots
```

### L57
```js
// Card 3 (d-index 2) is always the fresh crown Pull now — never
```

### L58
```js
// carried: her old saves parked a mouth Split there, and the two
```

### L59
```js
// are separate entities going forward.
```

### L81
```js
// The layout's own linked orbs first (her verified pair spots).
```

### L92
```js
// Then her own extra replicas from the old save, remapped + capped.
```

### L98
```js
// max 2 replicas per master
```

### L137
```js
// storage not ready — caller retries
```

### L168
```js
// Validate a loaded layout + enforce caps: max 2 replicas per master
```

### L169
```js
// (3 orbs per card), 20 orbs total. Old mirrorOf indices are remapped.
```

### L213
```js
// max 2 replicas per master
```

### L217
```js
// replicas share the beat
```

### L228
```js
// Same-photo re-applies (Avatar re-tap, same-photo re-upload, slot load
```

### L229
```js
// of the same shape) must not fold her working card: remember it —
```

### L230
```js
// renderMorphs() keeps it open via selectedMorph — and only a stale
```

### L231
```js
// index folds everything.
```

### L248
```js
// Saved history holds ONLY morph point locations — never photo pixels. The
```

### L249
```js
// slot button shows a white-on-black position diagram, drawn live from the
```

### L250
```js
// stored points (masters big, replicas small), so nothing image-like is
```

### L251
```js
// ever written to storage.
```

### L268
```js
// Called from the upload handler with the fresh file: tracks it, and brings
```

### L269
```js
// back its saved points if this photo was placed before.
```

### L279
```js
// Her photo re-uploaded: same content hash as the bundled default,
```

### L280
```js
// so an older save gets the verified talking layout, not stale drags.
```

### L281
```js
// In memory ONLY: her stored points are never rewritten here.
```

### L282
```js
// Only her 💾 button writes the store.
```

### L299
```js
// Called from the reset ("Back to Main") handler.
```

### L309
```js
// Wait for the current photo's hash (an upload may still be resolving it).
```

### L335
```js
// Same one-time re-seed as the entry paths, but ONLY for her photo —
```

### L336
```js
// other photos keep their own spots (positions are face-specific).
```

### L337
```js
// Her settings (Split mouth etc.) survive; only spots reset.
```

### L338
```js
// In memory ONLY: nothing here rewrites her stored points.
```

### L347
```js
// The bundled Avatar default picture (src/avatar.jpg, the character): its
```

### L348
```js
// content hash, resolved once at boot so the default and any re-upload of
```

### L349
```js
// the same file share one slot.
```

### L365
```js
// Entering Avatar with no uploaded/AI picture: show her (the Avatar default)
```

### L366
```js
// and park the DEFAULT layout — always. Saved points NEVER auto-apply
```

### L367
```js
// (reload or fresh entry parks defaults, like the Mascot side); they wait
```

### L368
```js
// in history until she taps one. Only her 💾 button writes the store.
```

### L381
```js
// Her layout just landed — if the editor is already open, offer the
```

### L382
```js
// first-open lip arrow now that the parked spots are real.
```

### L405
```js
// ---- 🧹 Delete My History: destructive sweep of everything this page stored
```

### L406
```js
// on this device, then a reload back to pristine defaults. Scope is honest:
```

### L407
```js
// this button only reaches origin-accessible data this script controls —
```

### L408
```js
// saved layouts in IndexedDB (via kv), same-origin localStorage/
```

### L409
```js
// sessionStorage keys, Cache API entries, Origin Private File System files,
```

### L410
```js
// tracked blob URLs, and live media elements. It CANNOT wipe browser
```

### L411
```js
// history, cross-origin cookies, server-side logs, or data stored by
```

### L412
```js
// external hosting engines outside this origin's permissions. Every step is
```

### L413
```js
// wrapped so one blocked API can't abort the rest; the reload at the end
```

### L414
```js
// guarantees no leftover temp asset or saved layout survives in the session.
```

### L437
```js
// The sweep itself (no reload): each cleanup in its own try/catch.
```

### L439
```js
// Stop anything playing so media elements release first.
```

### L442
```js
// 1. Saved layouts: empty the kv slot maps (works even where the
```

### L443
```js
// database-listing API below doesn't exist).
```

### L446
```js
// 2. Same-origin web storage under our namespace (typed prompts, picture
```

### L447
```js
// drafts) plus the mascot pose-rotation index.
```

### L448
```js
// 2. Same-origin web storage under our namespace (typed prompts, picture
```

### L449
```js
// drafts) plus the mascot pose-rotation index. The sweep spares the ✕-reset
```

### L450
```js
// session stash and the post-wipe flag by default — the wipe clears the
```

### L451
```js
// stash explicitly below (it is a deliberate removal, like ✕ Remove).
```

### L456
```js
// 3. Every IndexedDB database on this origin (includes the kv store). The
```

### L457
```js
// slot map above is already empty, so a blocked delete loses nothing.
```

### L475
```js
// 4. Cache API entries for this origin.
```

### L484
```js
// 5. Origin Private File System files.
```

### L502
```js
// 6. Tracked blob URLs (uploads, pose sets, takes, AI voice) + any blob
```

### L503
```js
// still sitting in a media element.
```

### L523
```js
// First tap only arms — the scope warning under the button says what goes.
```

### L535
```js
// Second tap: sweep, plant the confirmation flag AFTER the storage clearing
```

### L536
```js
// so it survives it, then reload to pristine defaults.
```

### L544
```js
// backstop: never strand the page mid-wipe
```

### L554
```js
// storage not ready yet — the boot loop retries
```

### L555
```js
// One-time cleanup: older saves carried a photo thumbnail — drop those
```

### L556
```js
// pixels so history holds point locations only.
```

### L587
```js
// Post-wipe confirmation: the sweep reloads, so the flag carries the news.
```

### L594
```js
// kv can lag behind page load: keep rendering until storage answers.
```

## voice.js (70 notes)

### L1
```js
// voice.js — "Download AI Voice / Make AI image with your prompt" buttons (classic script, shares window globals).
```

### L2
```js
// Voice = local neural TTS (Paradee v1.3, one ~20MB download then offline) → MP3 preview,
```

### L3
```js
// download, or straight into the track slot. Picture = text-to-image-plugin → photo slot.
```

### L4
```js
// Nothing here touches the existing bot/upload/calibration flow.
```

### L7
```js
// Fresh AI picture not yet loaded as the photo: chat auto-applies it on open
```

### L8
```js
// (uploads apply instantly through the file input, so only AI previews need
```

### L9
```js
// this flag). Cleared whenever the picture is loaded as the photo.
```

### L24
```js
// Zip the view to the bottom of the AI picture card so the fresh result +
```

### L25
```js
// "Use as my photo" button land on screen (they sit below the fold on
```

### L26
```js
// phones). Called when generation starts (to show the dreaming status) and
```

### L27
```js
// again when it finishes (to show the image + use button).
```

### L42
```js
// Breathing room: scrollIntoView(end) parks the button flush on the
```

### L43
```js
// viewport edge — nudge it up so it's fully tappable.
```

### L45
```js
// Double-park: layout shift from the fresh image can move the view
```

### L46
```js
// after the first jump, so re-anchor once it settles.
```

### L66
```js
// Panel ✕: warn to save, then a full reload to Main.
```

### L67
```js
// (The toggle buttons below keep the plain panelsHome close.)
```

### L78
```js
// Closing walks back up the panel trail (calibrate / Creator / wherever
```

### L79
```js
// the visitor came from — nothing reloads, nothing is lost).
```

### L99
```js
// ---- Script writer: topic idea → spoken lines (editable before voicing) ----
```

### L121
```js
// ---- Neural voice: words → MP3 ----
```

### L153
```js
// No direct "use as track": the MP3 must come back in through the normal
```

### L154
```js
// file picker, so the track slot only ever holds device files.
```

### L158
```js
// fresh audio only lives in memory: warn before leaving until it's downloaded
```

### L164
```js
// MP3 is downloading: nothing left to lose
```

### L172
```js
// Reuse the normal photo flow (calibration panel, human mode, effects ON)
```

### L173
```js
// identically — but never fall back to the bundled server song: if the track
```

### L174
```js
// slot still holds it, switch to silence until the visitor adds own music.
```

### L175
```js
// 💫 Try AGC: pops Anime Gold Chat out into its own window.
```

### L180
```js
// popup blocked: fall back to a plain new tab (a real tap is never blocked)
```

### L190
```js
// now the photo (or loading as it): no longer pending
```

### L191
```js
// the photo below arrives via the upload slot: mark it AI-made
```

### L209
```js
// notice appears, button offers Use Audio
```

### L212
```js
// picture is safe in the photo slot: no leave-warning for it
```

### L216
```js
// ---- Flux dual-pass prompt polish: prefix + main scene + (synonym rehash) ----
```

### L217
```js
// Token budget for the image model (T5 branch caps at 512; the starter
```

### L218
```js
// appendix alone eats ~55). User prompt text is capped at 420 tokens so the
```

### L219
```js
// finished prompt always fits. approxTokens mirrors T5 behavior closely
```

### L220
```js
// enough for a guardrail: every digit is its own token, other chunks run
```

### L221
```js
// ~4 chars per token (measured against the real tokenizer).
```

### L228
```js
// T5 splits every digit apart
```

### L249
```js
// Retired starter prefix (kept so old saved polished prompts still strip cleanly).
```

### L257
```js
// drop a previously-added appendix (or the retired prefix) so
```

### L258
```js
// re-polishing never stacks starter tags
```

### L265
```js
// keep only the main scene if user pastes an already-polished prompt:
```

### L266
```js
// a trailing "(rehash)" — with the appendix already stripped above
```

### L271
```js
// Local fallback synonyms so Polish still works when the LLM is unavailable.
```

### L306
```js
// If the text writer isn't loaded, do the deterministic local pass.
```

### L339
```js
// ---- AI picture: prompt → image → photo slot ----
```

### L360
```js
// backstop: prefix + rehash must fit too
```

### L370
```js
// fresh until "Use as my photo" (chat auto-applies it)
```

### L371
```js
// keep the picture across a swipe-back/reload
```

### L377
```js
// Fresh image grew the card — re-zip to the bottom so the
```

### L378
```js
// "Use as my photo" button is on screen.
```

### L387
```js
// Live token counter for the Looks box (420-token cap, enforced on generate).
```

### L403
```js
// (Use-as-photo handler lives above, next to the voice panel wiring.)
```

### L405
```js
// ---- Session persistence: a swipe-back / reload in the same tab used to
```

### L406
```js
// wipe the typed prompt and the fresh picture. sessionStorage (not
```

### L407
```js
// localStorage) survives reloads and back-swipes but dies with the tab,
```

### L408
```js
// so nothing lingers between visits. Quota failures (private mode, huge
```

### L409
```js
// image) are swallowed — the page just works without restore.
```

### L420
```js
// Typing fields: restore once at load, then save on every keystroke.
```

### L430
```js
// ---- Leave-warning ("unsaved changes?"): typed prompts and fresh results
```

### L431
```js
// live in the tab, so closing it or going to another site would lose them.
```

### L432
```js
// When there's real work at stake the browser shows its built-in "leave
```

### L433
```js
// anyway?" check (modern browsers show generic text, not ours). Quiet when
```

### L434
```js
// the panels are empty or everything is already used/downloaded.
```

### L441
```js
// fresh picture not yet used as photo
```

### L450
```js
// Generated picture: restore the preview + "Use as my photo" button.
```

### L455
```js
// unused restore stays pending for chat
```

## chat.js (123 notes)

### L1
```js
// chat.js — talk-back chat with DroidShane (classic script, shares window globals).
```

### L2
```js
// Flow behind the scenes when you hit Send (or 👋 Say hi):
```

### L3
```js
//   1. your words (+ last few turns) go to root.generateText with a DroidShane persona,
```

### L4
```js
//   2. the reply text is voiced by local neural TTS (Paradee, via ensureParadee),
```

### L5
```js
//   3. that audio plays through #chatEl, which feeds the same analyser as the song,
```

### L6
```js
//      so the visor mouth moves for talk — and the canvas take recorder captures it,
```

### L7
```js
//   4. stopping the audio saves a per-reply video you can download right in the chat.
```

### L8
```js
//      The recorder starts before the voice (plus a short pre-roll) so the
```

### L9
```js
//      first bar is never clipped, and the take keeps 3s of dead air after
```

### L10
```js
//      the last bar so the download keeps the ending.
```

### L11
```js
// Browsers block audio before a tap, so the greeting is pre-made on load and
```

### L12
```js
// auto-plays on the first Chat open (that open IS the tap) — then he winks.
```

### L16
```js
// Who you're talking to follows the mode: Avatar photo = the Avatar talks,
```

### L17
```js
// Mascot = Si talks. The take recorder captures whatever is on screen.
```

### L25
```js
// Timestamped take names: every reply's video carries its date + time, so
```

### L26
```js
// downloads never overwrite each other.
```

### L35
```js
// {role:"you"|"bot", text}
```

### L48
```js
// Voice changer: one shared voice, synced both ways with the AI voice maker
```

### L49
```js
// (same pattern as the voice selectors in app-youmake-si — change one, all follow).
```

### L56
```js
// Unlock audio on the first tap/keys anywhere so the first reply plays instantly.
```

### L99
```js
// Each reply's video, recorded live while it talks: one download button in
```

### L100
```js
// the take's native format (MP4 where the browser muxes it, WebM elsewhere),
```

### L101
```js
// timestamped so replies never overwrite each other. No conversion step.
```

### L111
```js
// native take format (mp4 where the browser muxes it)
```

### L129
```js
// (MP4 conversion removed — takes record native MP4/WebM directly.)
```

### L151
```js
// If the song starts, it wins — stop talk so they never overlap.
```

### L156
```js
// Per-reply video take: canvas video + whatever the analyser hears.
```

### L157
```js
// Recorded at 512x512: small, fast, and exactly the download size.
```

### L176
```js
// fallback: full-size take
```

### L180
```js
// 512px needs far less than the 8 Mbps song take
```

### L182
```js
// Native MP4 where the browser muxes it (replies arrive as .mp4,
```

### L183
```js
// no conversion step); WebM elsewhere, as before.
```

### L191
```js
// export softening on for the chat take
```

### L199
```js
// why the reply take failed (surfaced in the take button hint)
```

### L203
```js
// export softening off again
```

### L204
```js
// lip overlay off with the voice
```

### L213
```js
// Fresh voice, fresh gain: the lip auto-gain (lipCeil) learned the last
```

### L214
```js
// track's loudness — relearn this voice from the floor so a quiet TTS
```

### L215
```js
// reply after a loud song still opens the mouth full-scale.
```

### L217
```js
// Indicator boxes off while he talks (same take flow as recordings:
```

### L218
```js
// hidden during talk, put back after, manual tick cancels the restore).
```

### L225
```js
// 3s of dead air after the last bar so the download keeps the ending.
```

### L229
```js
// Recorder FIRST, then a short pre-roll before voice starts: the
```

### L230
```js
// muxer + canvas are already capturing when the first bar lands,
```

### L231
```js
// so switching modes no longer clips its head.
```

### L233
```js
// Browser killed the recording mid-reply: finish now so whatever was
```

### L234
```js
// captured still lands as a partial clip instead of "Video unavailable".
```

### L239
```js
// Viseme overlay owns the mouth from the first bar: arm the word
```

### L240
```js
// schedule built for this exact reply (null = plain envelope).
```

### L246
```js
// Safety: never hang longer than 2 min per reply.
```

### L252
```js
// Same take flow as recordings: hidden while he talks, restored after
```

### L253
```js
// per the Keep/Remove preference. Preview-play owns the hidden window
```

### L254
```js
// while it runs (its timer restores), so an ending take never pops the
```

### L255
```js
// guides back early.
```

### L274
```js
// ---- Viseme schedule: reply text → word→pose timeline for the lip overlay ----
```

### L278
```js
// plosive onset pops shut first
```

### L279
```js
// teeth-on-lip reads near-shut
```

### L301
```js
// True utterance length for the schedule: decode the TTS blob once (the
```

### L302
```js
// shared analyser context decodes without touching the graph). Falls back
```

### L303
```js
// to a words-based estimate so a decode failure never blocks the reply.
```

### L324
```js
// Lip overlay: schedule this exact reply's word poses against the true
```

### L325
```js
// utterance length (armed when its voice starts in playChatUrl).
```

### L345
```js
// Persona first, append-only transcript second, TASK last: the shared
```

### L346
```js
// prefix stays cached, so follow-up replies start fast. Names follow the
```

### L347
```js
// character you're talking to (Avatar vs Si).
```

### L370
```js
// The bubble fills in live as the paragraph generates, then it's voiced.
```

### L379
```js
// Stop roleplaying both sides: halt if a new turn starts.
```

### L399
```js
// Greeting: pre-made on load (no autoplay), played on first tap — then he winks.
```

### L400
```js
// Re-made if the voice changed since the preload, so hello always uses the picked voice.
```

### L423
```js
// auto-plays once, on first Chat open (below)
```

### L440
```js
// played (or attempted) — later opens stay quiet
```

### L452
```js
// Closing walks back up the panel trail (calibrate / Creator / wherever
```

### L453
```js
// the chat was opened from — log and photo stay live), or home if the
```

### L454
```js
// chat is the trail root. Never reloads.
```

### L463
```js
// Park back on the picture + buttons (closing collapses the panel, which
```

### L464
```js
// otherwise strands the view down by the footer with no way back up).
```

### L479
```js
// ✕ Close: same as the header ✕ — warn to save, then a full reload to the
```

### L480
```js
// to Main (photo + track stay stashed for the session's ↩ Restore).
```

### L481
```js
// The Chat toggle button keeps the plain closeChat close.
```

### L490
```js
// Exclusive: tapping Chat while open closes it; opening it collapses the
```

### L491
```js
// AI voice / AI image / calibrate panels so they never stack into the footer.
```

### L495
```js
// She is the default: opening Chat lands on the Avatar. Guides follow the
```

### L496
```js
// same flow as every other module now (Keep/Remove preference + the round
```

### L497
```js
// canvas 📍 dial) — no forced hide, no chat-only bar.
```

### L499
```js
// Opening chat stops the song first — talk and music never overlap.
```

### L501
```js
// Park the view on the picture + module (never auto-focus the input:
```

### L502
```js
// popping her keyboard on open is what yanked the page down to the footer).
```

### L519
```js
// Opening Chat IS the tap, so the greeting can play at once — first open
```

### L520
```js
// only; later opens (and manual 👋 Say hi taps) behave as before.
```

### L527
```js
// Phone keyboard: when it opens, it shrinks the visible area — nudge the
```

### L528
```js
// input back into view above it instead of leaving it (or the latest reply)
```

### L529
```js
// hidden behind the keyboard.
```

### L534
```js
// Tapping the chat box pops back to the split view first (picture top,
```

### L535
```js
// module bottom), then the keyboard nudge keeps the input visible above it.
```

### L537
```js
// after the keyboard finishes opening
```

### L548
```js
// Talk to the Avatar or Si without leaving chat: flips the mode (photo +
```

### L549
```js
// orbs vs visor bot), keeps the chat panel open, and swaps the persona,
```

### L550
```js
// title, and placeholder to match. without leaving chat: flips the mode (photo +
```

### L551
```js
// orbs vs visor bot), keeps the chat panel open, and swaps the persona,
```

### L552
```js
// title, and placeholder to match.
```

### L570
```js
// Chat always talks with a photo when one exists: uploads apply instantly,
```

### L571
```js
// but a fresh AI picture sits in its preview until "Use as my photo" —
```

### L572
```js
// auto-load it on the way into Avatar so chat never strands on the default.
```

### L573
```js
// Installs the data URL directly (no button click): the old click-through
```

### L574
```js
// raced setAvatarMode (customMode was still false, so the default girl
```

### L575
```js
// overwrote the photo) and its showPanel("cal") closed the chat panel.
```

### L579
```js
// data URL: revoke is a safe no-op on reset
```

### L591
```js
// Back stays removed; AI curation shows Download AI Voice
```

### L599
```js
// claim it: installed below as the photo
```

### L600
```js
// AI-made photo: curation transport rules
```

### L617
```js
// New photo without leaving chat: Upload New opens the device picker
```

### L618
```js
// (the upload handler keeps the chat panel open); Make Another dreams up a
```

### L619
```js
// fresh AI picture from the AI panel's prompt and installs it at once.
```

### L629
```js
// Face idea lives here in chat (avatars, not just robots): typed here it
```

### L630
```js
// wins and mirrors to the AI panel; otherwise the AI panel's prompt; else
```

### L631
```js
// a human-avatar default — never a robot fallback.
```

### L687
```js
// already the photo: nothing pending
```

### L690
```js
// land on the Avatar with the new face, chat stays open
```

### L699
```js
// ✨ Polish Prompt: same dual-pass Flux polish as the AI panel, but acting
```

### L700
```js
// on the chat face-idea box — polished text lands here (and mirrors to the
```

### L701
```js
// AI panel when it is empty), chat never closes.
```

### L711
```js
// Deterministic local pass when the text writer isn't loaded.
```

### L758
```js
// Live token counter for the chat face-idea box (same 420-token cap).
```

## legacy.js (306 notes)

### L1
```js
// legacy.js — the retired Robot-glow calibration suite (visor pill, eye glows,
```

### L2
```js
// human mouth/eye warps, color glow orbs with dances, Feel/Mouth/Eyes/Orbs
```

### L3
```js
// sliders), back as an OPTION for uploaded robot photos. Avatar orb modules
```

### L4
```js
// stay the default; the cal-panel switch flips photoStyle between them.
```

### L5
```js
// Session-only, like the rest of the tunables: reloads start on Avatar orbs.
```

### L6
```js
// Classic script, shares window globals with the other page scripts.
```

### L7
```js
// "orbs" (Avatar morph points) or "glow" (legacy robot suite)
```

### L12
```js
// legacy engine mode: "robot" visor mouth vs "human" face warp (renamed: MODE now means mascot/avatar)
```

### L15
```js
// ---- vendored legacy (backup.old lines 16-19) ----
```

### L16
```js
// Fixed face calibration (tuned earlier, no sliders)
```

### L18
```js
// pixel warps stay asleep on a fresh photo
```

### L19
```js
// until each indicator is placed — nothing twists before its box is set.
```

### L21
```js
// ---- vendored legacy (backup.old lines 22-23) ----
```

### L22
```js
// master mouth/visor size (0.3–2.5, default 1). Was on backup line 21 with the shared engine consts.
```

### L23
```js
// Dance energy: global Strength multiplier (0–2.5, default 1). Scales clamped orb + mouth motion after safety clamps.
```

### L24
```js
// mouth tilt in degrees (-45..45), finger-twist or slider
```

### L26
```js
// ---- vendored legacy (backup.old lines 26-31) ----
```

### L27
```js
// Look + motion extras: lip color/shape, eye shape/bob, master eye shift, mouth haze
```

### L29
```js
// lip preset: natural / full / thin / pout / smile / heart
```

### L30
```js
// Robot mouth morph (mascot visor LED pill): mirrors the Avatar lip Split
```

### L31
```js
// sliders — different mouth poses + morph, with mouth sets for color.
```

### L32
```js
// MCORN corners (-2..2 edge-bar fan + width sweep), MCROSS (-1..1 top/bottom
```

### L33
```js
// bar-energy balance), MINNER (0..1 pill interior darkness), MFEATHER (0..12
```

### L34
```js
// edge glow softness), MPRESS (0..1 flatten-to-seal). MRAIN (off/smile/frown)
```

### L35
```js
// arcs the bars into rainbow lips — happy ∪ or frown ∩ over the live
```

### L36
```js
// mouth, voice keeps driving. MPOSE forces a viseme pose (auto = live
```

### L37
```js
// voice). MEDGE/MBAR/MFILL theme the pill (mouth sets).
```

### L40
```js
// rainbow lips overlay: off | smile (happy ∪) | frown (∩)
```

### L42
```js
// Shared robot-mouth drive: base pill size in, morphed size + shaping out.
```

### L43
```js
// Mirrors the lip Split pipeline (viseme poses, corners sweep, press seal)
```

### L44
```js
// so the Robot mouth synthesizer moves like the Avatar lips. Guarded: works
```

### L45
```js
// from bot.js or legacy.js, whichever renders the pill.
```

### L61
```js
// Mouth poses: forced viseme first, else the chat word schedule (same
```

### L62
```js
// source as the lip splits), else the raw voice envelope (mul = 1).
```

### L63
```js
// rainbow arc: +1 smile ∪, -1 frown ∩
```

### L76
```js
// corners sweep the width, like lip Corners
```

### L78
```js
// Press flattens to a sealed slit
```

### L81
```js
// Part isolation: Eyes on / Mouth on kill-switches so orb + pinch work never
```

### L82
```js
// drags the other part along. Off = no warp, no guides, no grab.
```

### L85
```js
// ---- vendored legacy (backup.old lines 44-46) ----
```

### L86
```js
// Glow orbs: pink antenna orb toggle, mouth-haze toggle, + up to 6 living
```

### L87
```js
// extra orbs (color wheel + X/Y/size/Wide/Glow each, six dance moves apiece).
```

### L89
```js
// Antenna pink-orb spot, in photo fractions (drag it on the picture to move;
```

### L90
```js
// the pulse then rides that spot through cover/drift/zoom + photo Align).
```

### L92
```js
// last rendered frame (hit-test + drag math)
```

### L96
```js
// ---- vendored legacy (backup.old lines 47-61) ----
```

### L113
```js
// ---- vendored legacy (backup.old lines 62-141) ----
```

### L114
```js
// Extra orbs: living lights. Each orb has six moves — bounce, thrust,
```

### L115
```js
// squish, pulse, swing, wag — but only ONE at a time per orb. Moves run off
```

### L116
```js
// the song) on its own phase, so every orb dances differently; 🔗 Sync
```

### L117
```js
// zeroes the phases so they all move as one. Moves also jiggle the photo
```

### L118
```js
// under the orb: the patch is sampled shifted and drawn home with feathered
```

### L119
```js
// edges, so the image wobbles locally instead of cloning (no double exposure).
```

### L120
```js
// Shared pose helper so the glow, the jiggle and the guide ring always agree.
```

### L130
```js
// music clock: bounce runs at song speed × Speed setting
```

### L133
```js
// Pure pose from the shared clock — no tick here. drawOrbs() ticks once
```

### L134
```js
// per frame, so every pose computed in a frame agrees with the others.
```

### L135
```js
// Move audition: ticking a move previews it ~1.5 s on wall-clock, so the
```

### L136
```js
// dance reads even in silence — then the music takes over again.
```

### L141
```js
// synced: one phase for all; else each orb its own
```

### L147
```js
// Morph-point controls: speed scales the motion rate, distance scales how
```

### L148
```js
// far the move pulls the image. Defaults make the warp obvious out of box.
```

### L152
```js
// Bounce = floaty and rounded: a smooth 0..1 cosine swell (no cusps, so no
```

### L153
```js
// direction snaps) — clearly a vertical bob.
```

### L156
```js
// Thrust = punch, NOT a float: peaky cubed pump (fast attack, quick
```

### L157
```js
// recover, longer rest) with a scale punch on the same envelope — plus a
```

### L158
```js
// small sideways snap so it reads diagonally, unmistakably not-a-bounce.
```

### L159
```js
// Still clamped to the disc below: a chop, not a teleport.
```

### L168
```js
// tail-wag: fast side swish + rock
```

### L169
```js
// Shared clamp: the pull must stay inside the jiggle disc (see
```

### L170
```js
// drawOrbJiggle), and the glow + guide ring ride this same pose — clamp
```

### L171
```js
// once here so all three always agree.
```

### L197
```js
// ---- vendored legacy (backup.old lines 142-261) ----
```

### L198
```js
// Morph point: the move visibly pulls the photo, not just the light. A wide
```

### L199
```js
// disc of the image is sampled at the pose-shifted spot and drawn back home
```

### L200
```js
// with a feathered falloff — a local deform that blends in, never a hard seam.
```

### L203
```js
// pulse alone is light-only
```

### L208
```js
// Clamp the pull to the disc: the sample must overlap home, otherwise the
```

### L209
```js
// patch is cloned from far-off image (way above the overlay) instead of
```

### L210
```js
// wobbling what's right under the orb. Dist still scales the motion up to
```

### L211
```js
// this cap, so low Dist stays gentle and max Dist pins at a hard local max.
```

### L251
```js
// Per-orb pose smoothing: beat-driven targets (esp. the snappy thrust) can
```

### L252
```js
// jump between frames, which reads as choppy on hard-edged objects like the
```

### L253
```js
// axe. Each orb lerps toward its target (~0.38/frame ≈ instant but debounced),
```

### L254
```js
// so arrivals are smooth without losing character. Glow, jiggle and guides
```

### L255
```js
// all share the smoothed pose, so they can never disagree.
```

### L273
```js
// one smoothed pose per orb per frame: jiggle, glow and guides all share it
```

### L278
```js
// the single tick per frame — the music clock runs at song speed
```

### L296
```js
// Elliptical glow: squash the radial gradient sideways for ovals
```

### L297
```js
// (Wide), tall/short for squish — both from the shared pose.
```

### L308
```js
// Hot core so the orb reads as a translucent light even over bright skin.
```

### L319
```js
// ---- vendored legacy (backup.old lines 353-455) ----
```

### L326
```js
// per-frame Creator photo alignment (poseDrawAdjust)
```

### L331
```js
// image mid-swap: hold a black frame, never NaN
```

### L343
```js
// Bot face: effects always on. Visitor photo: only once they tick ✨ Effects.
```

### L347
```js
// Pet/human photo: NO bot glows — eyes just squint with the beat, like the jaw.
```

### L348
```js
// Each warp wakes only after its own indicator is placed on the photo.
```

### L349
```js
// EYEON off = eyes frozen out: no warp, so mouth/orb work can't touch them.
```

### L364
```js
// antenna: anchor to the orb's true position in the artwork (source x 0.50, y 0.227),
```

### L365
```js
// mapped through the same cover/drift/zoom transform as the image itself,
```

### L366
```js
// so the pulse rides the orb instead of floating off it on the beat.
```

### L370
```js
// antenna pink orb: one tight pulse hugging the orb (toggleable — off = clean art, no glow)
```

### L375
```js
// eyes: small halos so the visor stays dark and the eyes stay distinct
```

### L376
```js
// EYEON off = visor eyes stay dark too, so orb/mouth tuning never lights them.
```

### L384
```js
// Wink: cover the baked right eye, draw a closed lash line instead.
```

### L392
```js
// visor mouth LED pill (robot mode only). MOUTHON off = pill hidden.
```

### L396
```js
// Robot mouth morph: viseme poses + Corners/Cross/Inside/Feather/Press
```

### L397
```js
// mirror the Avatar lip Split (see robotMouthDrive).
```

### L413
```js
// Rainbow container: when the bars grin/frown, the pill bows with them
```

### L414
```js
// (banana-pill path) so the curve never spills outside a straight shell.
```

### L432
```js
// Corners fan the edge bars outward; Cross shifts the mass top/bottom
```

### L433
```js
// and balances each bar's top/bottom energy like the lip smack.
```

### L436
```js
// Rainbow lips: arc the bar line — smile dips the middle (∪ happy),
```

### L437
```js
// frown humps it (∩): voice-scaled openness plus a 7px floor, so even
```

### L438
```js
// a shut slit still reads curved. rain = 0 leaves bcy untouched.
```

### L445
```js
// un-rotate mouth
```

### L447
```js
// end pill else
```

### L448
```js
// end if (fxActive())
```

### L449
```js
// Export-only softening: while a take records, melt the warp regions
```

### L450
```js
// (mouth / eyes / dancing orbs) into a GIF-like take. Live preview stays
```

### L451
```js
// sharp — EXPORT_BLEND is set by the take flows in streaming.js / chat.js.
```

### L458
```js
// ---- vendored legacy (backup.old lines 546-573) ----
```

### L479
```js
// glow-only orbs need no blend
```

### L488
```js
// ---- vendored legacy (backup.old lines 503-545) ----
```

### L502
```js
// no blur support: leave the sharp frame alone
```

### L533
```js
// ---- vendored legacy (backup.old lines 575-667) ----
```

### L538
```js
// Sample the face with the SAME cover/offset/drift transform frame()
```

### L539
```js
// draws the photo with (stored in imgCover/imgOX/imgOY) — otherwise
```

### L540
```js
// (esp. on non-square visitor photos) the slice comes from the wrong
```

### L541
```js
// part of the image at the wrong scale, which reads as weird
```

### L542
```js
// magnification instead of lip-sync.
```

### L546
```js
// Split-mouth: cy is the lip-line axis. The upper patch stays registered,
```

### L547
```js
// the lower patch drops, dark interior opens between — so closed lip lines
```

### L548
```js
// visibly part instead of just stretching. Outer edges stay registered
```

### L549
```js
// with the photo (no sliding), so there is never a double mouth.
```

### L550
```js
// Pure deformation of the real lips: no lip color / fullness / haze
```

### L551
```js
// overlay (MCOL/LIPF/LIPTYPE/MHZ vars remain defined for compat).
```

### L552
```js
// Drama compensation: the smaller / narrower the mouth, the harder it
```

### L553
```js
// opens — small selfie lips gape relatively wider so motion stays readable.
```

### L554
```js
// 0 at min size → 1 by 1.0
```

### L555
```js
// 0 narrow → 1 by 0.2 width
```

### L556
```js
// 1 … ~4.2
```

### L557
```js
// interior half-height
```

### L558
```js
// capped: dramatic, never a balloon
```

### L562
```js
// Strength after clamp, re-capped so max stays safe
```

### L564
```js
// tuck overlap, hidden under the interior
```

### L565
```js
// natural half-slice height
```

### L566
```js
// squashes as it opens
```

### L570
```js
// The lip-line band itself is never sampled: at rest the base photo
```

### L571
```js
// shows the real line through the gap, and the dark interior covers the
```

### L572
```js
// gap whenever the mouth opens. This kills stray line echoes for good.
```

### L604
```js
// Neutral dark interior — reads as an open mouth on any skin/lip, with
```

### L605
```js
// no color dependency. Soft radial body: near-black core feathering
```

### L606
```js
// out, so it melts into the flesh with no rim or ring.
```

### L628
```js
// ---- vendored legacy (backup.old lines 669-730) ----
```

### L630
```js
// Part isolation: a switched-off part draws no box, so there is nothing to
```

### L631
```js
// grab by accident while the other part is tuned.
```

### L648
```js
// (corner-handle hit-test in the Lgesture code uses this same hx/hy math)
```

### L653
```js
// Guides ride the same drift + master-shift as the live eyes, so what you
```

### L654
```js
// drag is what sings — each eye with its own height now.
```

### L668
```js
// Extra-orb guides: thin dotted ring + index number at each orb's live
```

### L669
```js
// pose (moves included, so the ring rides the dance). Shown only when the
```

### L670
```js
// orbs themselves render (fxActive), so guides never promise a glow that
```

### L671
```js
// stays hidden with Effects OFF.
```

### L690
```js
// Pink-orb guide: dotted ring + label at its live spot, so the antenna
```

### L691
```js
// glow can be grabbed and dragged like the other indicators.
```

### L710
```js
// ---- vendored legacy (backup.old lines 1036-1077) ----
```

### L721
```js
// Eye shape (round <-> almond) + bob/poke with the beat. poke swells the
```

### L722
```js
// eye slightly on vocals, bob rides it up on bass — both scaled by EBOB.
```

### L754
```js
// ---- vendored legacy (backup.old lines 1079-1135) ----
```

### L763
```js
// a manual tick cancels any pending take-restore
```

### L772
```js
// Touching a mouth/eye control places that indicator: its warp wakes up.
```

### L773
```js
// (Fresh photos stay untwisted until the visitor sets each box.)
```

### L774
```js
// A switched-off part stays asleep: tuning the other part can't wake it.
```

### L784
```js
// Part isolation: a switched-off part's sliders + nudge buttons go dead, so
```

### L785
```js
// tuning the other part can't leak in through a stray tap.
```

### L819
```js
// ---- vendored legacy (backup.old lines 1136-1150) ----
```

### L820
```js
// Lip color + type pickers (plain inputs, not ranges)
```

### L835
```js
// Robot mouth sets: color + morph presets (the mascot mouth arrays). Picking
```

### L836
```js
// one writes every Mouth row + the tint, like ◎ Center does for lips.
```

### L865
```js
// ---- vendored legacy (backup.old lines 1152-1297) ----
```

### L866
```js
// ---- Extra glow orbs: living lights, each with six dance moves ----
```

### L870
```js
// Plain-language dance names for lay people. Keys stay the same so old
```

### L871
```js
// takes keep working — only the labels + help text changed.
```

### L891
```js
// which orb card is highlighted / treated as active
```

### L903
```js
// One dance at a time (radio). Glow defaults ON so a new orb is visible
```

### L904
```js
// immediately — an invisible starter orb confused everyone.
```

### L910
```js
// One dance at a time per orb (radio group incl. Still). Picking a dance
```

### L911
```js
// clears the rest and plays a ~1.5 s preview even in silence.
```

### L991
```js
// Audition it: ~1.5 s live preview even in silence (see orbPose).
```

### L1022
```js
// ---- vendored legacy (backup.old lines 1299-1324) ----
```

### L1033
```js
// effects stay on, always
```

### L1057
```js
// ---- vendored legacy (backup.old lines 1326-1350) ----
```

### L1058
```js
// ---- Nudge taps, position lock, position reset ----
```

### L1075
```js
// re-applies part-off states on unlock
```

### L1084
```js
// ---- vendored legacy (backup.old lines 1380-1390) ----
```

### L1087
```js
// pink glob back to the antenna's bot-fit spot
```

### L1089
```js
// Bot-fit means both parts back in play: a part left switched off would
```

### L1090
```js
// silently swallow its reset values, so switch both back on.
```

### L1098
```js
// ---- 💾 Save spots: each photo remembers its glow-suite indicator spots ----
```

### L1099
```js
// Same idea as the Avatar orb editor's saved layouts, for the Mascot suite:
```

### L1100
```js
// mouth/eye box spots + sizes, part toggles, and the full extra-glow-orb
```

### L1101
```js
// setup (colors, dances, tempo included). One slot per photo (same content
```

### L1102
```js
// hash as the orb slots). Feel sliders (sensitivity/smoothing/groove/glow
```

### L1103
```js
// boost) are global taste, not per-photo, and are never stored. Layouts live
```

### L1104
```js
// in IndexedDB via kv ("glowSlots") — this device only, never uploaded.
```

### L1128
```js
// storage not ready — caller retries
```

### L1221
```js
// White-on-black position diagram for a saved glow layout: mouth bar, eye
```

### L1222
```js
// dots, glow dots — locations only, never photo pixels.
```

### L1244
```js
// Called from the glow-side upload handler: tracks the file, and brings back
```

### L1245
```js
// its saved glow spots if this photo was placed before.
```

### L1268
```js
// Wait for the current photo's hash (an upload may still be resolving it).
```

### L1310
```js
// storage not ready yet — the boot loop retries
```

### L1337
```js
// kv can lag behind page load: keep rendering until storage answers.
```

### L1345
```js
// ---- vendored legacy (backup.old lines 1407-1420) ----
```

### L1346
```js
// One-time touch tips: each element shows its tip on first touch only,
```

### L1347
```js
// once per session (page load) — never nagging twice.
```

### L1361
```js
// ---- vendored legacy (backup.old lines 1427-1432) ----
```

### L1369
```js
// ---- vendored legacy (backup.old lines 1433-1441) ----
```

### L1380
```js
// ---- vendored legacy (backup.old lines 1473-1488) ----
```

### L1381
```js
// Topmost orb under a point (last created wins), or -1.
```

### L1388
```js
// Ellipse-normalized grab: ovals are as easy to catch as round orbs.
```

### L1398
```js
// ---- vendored legacy (backup.old lines 1489-1510) ----
```

### L1422
```js
// ---- vendored legacy (backup.old lines 1511-1515) ----
```

### L1423
```js
// Gestures own the canvas whenever the glow suite is up — bundled defaults
```

### L1424
```js
// included, not just uploads (the customMode gate predates the defaults
```

### L1425
```js
// switch and left the Mascot boxes dead on the home screen). Orbs mode
```

### L1426
```js
// never gestures here: the morph suite owns those touches.
```

### L1436
```js
// ---- vendored legacy (backup.old lines 1518-1542) ----
```

### L1437
```js
// Start a one-finger drag remembering exactly where the finger grabbed,
```

### L1438
```js
// so the box/eye/handle never snaps or "pops" to the fingertip.
```

### L1466
```js
// ---- vendored legacy (backup.old lines 1543-1572) ----
```

### L1472
```js
// Grab priority: orb > MOUTH box > corner dot > eyes. The mouth wins over
```

### L1473
```js
// the eyes so a close-up mouth drag never grabs an eye instead. The corner
```

### L1474
```js
// dot only resizes near the corner OUTSIDE the box interior, so small-box
```

### L1475
```js
// centers move instead of resizing. A switched-off part is invisible.
```

### L1478
```js
// Pink antenna glob: grab priority right after the living orbs.
```

### L1496
```js
// Nearest eye wins when the circles overlap, so one thumb never grabs both.
```

### L1497
```js
// Each eye carries its own height now — a downward-looking right eye gets
```

### L1498
```js
// its own vertical slot instead of dragging its twin along.
```

### L1505
```js
// ---- vendored legacy (backup.old lines 1405-1406: pointer + gesture state) ----
```

### L1506
```js
// active stage pointers by pointerId (renamed: live code owns `pointers`-like names)
```

### L1507
```js
// in-progress drag/pinch gesture (renamed: live code owns `gesture`)
```

### L1509
```js
// ---- vendored legacy (backup.old lines 1573-1690) ----
```

### L1513
```js
// Tap-to-wake while hidden: grabbing a mouth/eye box, the width dot, or
```

### L1514
```js
// an orb mid-song turns the indicators back on (and cancels any pending
```

### L1515
```js
// auto-restore, so they stay until Apply or pause). Empty taps stay off.
```

### L1529
```js
// A pinch that starts on an orb stretches that orb; anywhere else it
```

### L1530
```js
// resizes the mouth (and twists the tilt), like before.
```

### L1539
```js
// Mouth off: a two-finger squeeze that isn't on an orb does nothing —
```

### L1540
```js
// it must never fall through to resizing a hidden mouth.
```

### L1546
```js
// Grabbing something on the picture pops its module open — no more hunting.
```

### L1565
```js
// mouth off: pinch is dead
```

### L1573
```js
// pinching the mouth places it — its warp wakes up
```

### L1587
```js
// mouth off: drag is dead
```

### L1590
```js
// grabbing the mouth box places it — its warp wakes up
```

### L1609
```js
// eyes off: drag is dead
```

### L1610
```js
// grabbing an eye places it — its warp wakes up
```

### L1613
```js
// Master shift stays put while a single eye is dragged — the result is
```

### L1614
```js
// stored back into that eye's own slot minus the shared offset.
```

### L1620
```js
// mouth off: width dot is dead
```

### L1623
```js
// grabbing the width dot places the mouth too
```

### L1630
```js
// Re-anchor the remaining finger where it already is, so lifting a
```

### L1631
```js
// finger after pinch/twist never snaps the box somewhere else.
```

### L1637
```js
// ---- vendored legacy (backup.old lines 1463-1472) ----
```

### L1645
```js
// restart the highlight animation
```

### L1649
```js
// ---- Robot-glow / Avatar-orbs switch ----
```

### L1655
```js
// Two-way suite toggle: picked pill always mirrors the live suite.
```

### L1660
```js
// Lavender invite: the Mascot-glow side throbs until they try the suite.
```

### L1666
```js
// Manual tap onto Avatar orbs also takes you to Avatar mode — orbs only
```

### L1667
```js
// deform the picture there. (Silent/programmatic calls never switch modes:
```

### L1668
```js
// uploads and reset own their mode explicitly.)
```

### L1675
```js
// lips live in the Avatar suite only
```

### L1710
```js
// Robot-glow owns the whole frame while its suite is selected.
```

### L1713
```js
// Whole-picture bobbing follows the Speed setting (Slow 0.5 / Medium 0.75 /
```

### L1714
```js
// Fast 1): the drift clock slows and the bass kick/zoom shrink, mirroring
```

### L1715
```js
// the Avatar frame() path. Voice-driven parts (mouth/eyes) stay on the beat.
```

### L1737
```js
// per-frame Creator photo alignment (poseDrawAdjust)
```

### L1742
```js
// image mid-swap: hold a black frame, never NaN
```

### L1754
```js
// Bot face: effects always on. Visitor photo: only once they tick ✨ Effects.
```

### L1758
```js
// Pet/human photo: NO bot glows — eyes just squint with the beat, like the jaw.
```

### L1759
```js
// Each warp wakes only after its own indicator is placed on the photo.
```

### L1760
```js
// EYEON off = eyes frozen out: no warp, so mouth/orb work can't touch them.
```

### L1775
```js
// antenna: anchor to the orb's true position in the artwork (source x 0.50, y 0.227),
```

### L1776
```js
// mapped through the same cover/drift/zoom transform as the image itself,
```

### L1777
```js
// so the pulse rides the orb instead of floating off it on the beat.
```

### L1781
```js
// antenna pink orb: one tight pulse hugging the orb (toggleable — off = clean art, no glow)
```

### L1786
```js
// eyes: small halos so the visor stays dark and the eyes stay distinct
```

### L1787
```js
// EYEON off = visor eyes stay dark too, so orb/mouth tuning never lights them.
```

### L1795
```js
// Wink: cover the baked right eye, draw a closed lash line instead.
```

### L1803
```js
// visor mouth LED pill (robot mode only). MOUTHON off = pill hidden.
```

### L1807
```js
// Robot mouth morph: viseme poses + Corners/Cross/Inside/Feather/Press
```

### L1808
```js
// mirror the Avatar lip Split (see robotMouthDrive).
```

### L1824
```js
// Rainbow container: when the bars grin/frown, the pill bows with them
```

### L1825
```js
// (banana-pill path) so the curve never spills outside a straight shell.
```

### L1843
```js
// Corners fan the edge bars outward; Cross shifts the mass top/bottom
```

### L1844
```js
// and balances each bar's top/bottom energy like the lip smack.
```

### L1847
```js
// Rainbow lips: arc the bar line — smile dips the middle (∪ happy),
```

### L1848
```js
// frown humps it (∩): voice-scaled openness plus a 7px floor, so even
```

### L1849
```js
// a shut slit still reads curved. rain = 0 leaves bcy untouched.
```

### L1856
```js
// un-rotate mouth
```

### L1858
```js
// end pill else
```

### L1859
```js
// end if (fxActive())
```

### L1860
```js
// Export-only softening: while a take records, melt the warp regions
```

### L1861
```js
// (mouth / eyes / dancing orbs) into a GIF-like take. Live preview stays
```

### L1862
```js
// sharp — EXPORT_BLEND is set by the take flows in streaming.js / chat.js.
```

## style.css (56 notes)

### L1
```css
/* DroidShane page styles — dark/purple space theme. Phone-first compact scale:
all max-widths/paddings/fonts ~15% under the old values, 16px gutters so
nothing touches the viewport edge. */
```

### L6
```css
/* Header badge: small glossy disc beside the DroidShane link. The ::after
  sheen sits on the wrapper (pseudo-elements don't render on <img> itself). */
```

### L12
```css
/* One button array: soft 3D pills, 2-col grid, icon-left labels (mockup
  language, kept in the dark theme). Asset tiles are taller with stacked
  icon + two-line labels; the tutorial bar spans both columns. Groups
  (g-main/g-mode/g-transport/g-howto/g-links) preserve the old per-row
  show/hide behavior. */
```

### L21
```css
/* Buttons keep their own pill height even when sharing a grid row with a
  tall asset tile (Poe/YouTube) — without this the row stretches the button
  into a balloon. Tiles still stretch normally. */
```

### L30
```css
/* Poe / YouTube asset pills: same column width as every button, thumbnail
  on top with the title underneath, both tiles always equal height. */
```

### L38
```css
/* Mode-switch reminder: same throb on the Mascot/Avatar pills until the
  visitor tries the toggle once (see nudgeModeSwitch/touchMode). */
```

### L41
```css
/* First-load invite: the blue Sing button throbs until the first play. */
```

### L44
```css
/* bottom 2px of the stage overlaps the panel's top border */
```

### L45
```css
/* Docked calibrate header: title bar + Apply stick together just under the
  pinned canvas while the cards scroll underneath (opaque bg + shadow so text
  slides cleanly below). Desktop: same dock, pinned near the viewport top. */
```

### L49
```css
/* Rocker box: the dock is ONE Hollywood-squares control panel — steel box,
  engraved nameplate, chunky backlit square tiles (actions span 3, speeds
  span 2, suites span 3). display:contents flattens the row wrappers so the
  real buttons are the grid items — no HTML/JS change, stop panel untouched. */
```

### L77
```css
/* Desktop widescreen: floating canvas left, UI right — two compact panels, 918 max. */
```

### L88
```css
/* Split view while a module is open: the picture fills the top half, the
  module sits on the bottom half. Sticky + opaque + shadow, so scrolled panel
  text slides cleanly underneath instead of smearing. Calibration keeps its
  own bigger pin (see body.calibrating rule above). */
```

### L93
```css
/* Phones (<900px): while calibrating the canvas, the button row and the
  dock pin as one stack (canvas → buttons → dock) so the picture stays
  docked over the open card while the cards scroll underneath. Offsets are
  measured live in syncCalDock (--stageH/--btnH on body). Without the pinned
  canvas, parking a card under the dock scrolled the picture off-screen.
  (Chat and AI panels keep their pinned canvas + attached Indicators bar
  exactly as before.) */
```

### L105
```css
/* One module on screen at a time: while any panel is open the module
  buttons hide (each module acts independently, picture top + module bottom).
  Chat + AI Voice + AI Image toggles stay so the visitor can hop between
  modules with no reload. AI panels also hide the transport row; custom/calibrate
  keeps it (Use Audio, Chat, Download, AI Voice, Sing are that workflow's own
  buttons — Back was removed, Chat took its slot) plus the image maker as a
  full-width row. */
```

### L113
```css
/* While calibrating the panel owns mode + playback, so the button row
  slims to the workflow pills only: mode (Mascot/Avatar) lives in the
  panel's Robot-glow switch, and playback is Save & Play (which doubles as
  ⏸ Pause while the song runs) — those three pills hide until the panel
  closes. Back is removed everywhere (panel ✕ exits instead), so the reset
  control stays hidden — that rule is only a backstop. */
```

### L127
```css
/* image maker rejoins the cal workflow as its own full-width row (was hidden with the other .g-main buttons) */
```

### L128
```css
/* Bot calibrate has no Use Audio in the slot: Chat + Download pair up, and
  AI Voice + AI Image pair up below — no half-width slot sits empty. Custom
  calibrate shows all five (Use Audio + Chat / Download + AI Voice / image
  maker full-width). */
```

### L137
```css
/* Five-button rule: any mini-pin layout (voice / image / stop panels) shows
  avatar + mascot + image + voice + chat = 5, so 🎵 Use Audio joins as the
  6th tile — no lonely half-slot anywhere, and a track can be loaded from any
  module. Wins over the mini-pin transport hide by coming later. */
```

### L142
```css
/* Collapsible button row (calibrating): the sticky stack can bury the
  cards, so one slim bar folds the whole row away — whole editor + whole
  picture, tap again to bring the pills back. Scoped to calibrating so the
  leftover class is harmless on Main. */
```

### L151
```css
/* Flow drawer: the rocker-box twin — same slim bar, hides the flow tiles
  but keeps the nameplate (Back/✕ must stay reachable). */
```

### L155
```css
/* White-glow "drawers shut" signal: brief pulse on the collapse bar when
  the editor opens (closed by default), on area transitions, and as a
  no-auto-close reminder when tuning starts with the row expanded. */
```

### L161
```css
/* While a module is open the page is just picture + module: footer extras
  (links, license blurb, banners) hide until the panel closes. */
```

### L164
```css
/* ✓ Apply row: full-width action under the calibrate header. */
```

### L167
```css
/* 📖 How-to: full-width button in the old quote spot, opening a popup. */
```

### L177
```css
/* Upload choice (Solo/Array): two full-width pick buttons + notes. */
```

### L195
```css
/* transport tiles hide with the array in chat */
```

### L198
```css
/* Status toast: thin rectangular dashed box — text plus a standalone ✕ (no pill/oval anywhere). */
```

### L205
```css
/* One-line contextual hint: full-width slim bar atop the buttons. */
```

### L212
```css
/* Coming-soon teaser in the Upload dialog: visibly parked, never clickable. */
```

### L214
```css
/* First-open lip arrow: bouncing double-arrow parked over the lips (fixed
  so it rides the sticky canvas), one tap pops Lip Sync Fine-Tune. */
```

### L220
```css
/* Pose skip: small hovering ⏭ pinned to the canvas bottom-right corner
  (fixed so it rides the sticky canvas like the lip arrow). One tap steps to
  the next photo NOW — bundled mascot pool or uploaded pose-set array — and
  restarts the 15s song clock, so the wait is skipped. Shows whenever
  anything cycles. */
```

### L228
```css
/* Speed dial: little 1X→2X→3X circle pinned to the canvas bottom-left,
  opposite the ⏭. Always on, everywhere. */
```

### L233
```css
/* Guides toggle: round top-left canvas button (lost control, restored) —
  same 44px dial language as ⏭ + speed; dimmed while the indicators hide. */
```

### L239
```css
/* Track dial: Pause/Play top-right (the fourth corner) + its no-track popup. */
```

### L244
```css
/* No-track popup: thin dashed note bubble under the dial; the text itself
  is the upload tap-target (opens the media picker), ✕ just dismisses. */
```

### L253
```css
/* speeds live on the canvas dial now; DOM stays for the picked-sync */
```

### L257
```css
/* Mobile: every panel/card sits 16px off each viewport edge. */
```

### L264
```css
/* Collapsible modules: tap a header to fold it away, tap again to unfold */
```

### L272
```css
/* Stop Motion Creator: frame grid sandbox for uploaded pose sets. */
```

### L294
```css
/* Morph point cards stack vertically with room to breathe. Five short
  cards, no wall of sliders. */
```

### L313
```css
/* One card open at a time while working the canvas: closed cards fold to
  just their header, so there is no wall of orb cards to scroll through.
  The touched orb's card stays open; the rest auto-close (see setOpenMorph). */
```

### L329
```css
/* Glow-spot slots (Mascot suite) share the saved-layout row language. */
```

### L335
```css
/* Indicators Keep/Remove mini radio: two small pills sharing one .srow. */
```

### L340
```css
/* Delete My History: second tap arms a red pulse so the destructive state is unmissable. */
```

### L353
```css
/* Shape blocks: five tappable previews showing the actual guide outline.
  Big touch targets, picked block glows purple. */
```

### L360
```css
/* Speed: Slow / Medium / Fast segmented control under Apply — same
  button language as the shape blocks, picked one glows purple. */
```

### L363
```css
/* Suite switch: Avatar orbs vs Mascot glow — two-way segmented toggle
  under Speed, same button language as the speed blocks, picked one glows
  purple. Always mirrors the live suite (see syncPhotoStyleUI). */
```

### L375
```css
/* Lavender invite: the Robot-glow switch throbs until they try the suite. */
```

### L378
```css
/* Invite throbs are finite (6 pulses ≈ 10s, then rest on the highlight
  border) so they never repaint forever; reduced-motion skips them entirely. */
```

### L387
```css
/* Legacy glow-orb cards: same card language as the morph points. */
```

### L407
```css
/* Main-page stack: strict vertical flow (canvas, then buttons, then panels)
  so the picture can never paint over the buttons on any phone. Sticky pins
  (chat/calibrate) keep working — stuck items still stick inside flex. */
```

### L415
```css
/* Buttons paint above the canvas and never bleed text off their edges. */
```

### L419
```css
/* AI voice / AI image / chat panels — same card language as the calibrate panel */
```

### L449
```css
/* Image prompt starts one line tall (keyboard history shows) but drag-expands. */
```

### L452
```css
/* Emoji close buttons — placed AFTER the generic panel-button rules so the
  borderless emoji wins over the pill styling above. */
```

### L464
```css
/* Desktop width caps LAST so they beat the mobile max-widths above. */
```

---
Total notes: 1595

## Post-strip additions 2026-11-22 (Press kick-snap + Saturn suck)

Notes added after the strip, so unlike the pinned section above these L-line refs point at the LIVE files. 18 in `src/bot.js`, 1 in `src/calibrate.js`.

### src/bot.js

### L286
```js
// Kick-snap state (Press): snap/drag ride bass kicks; g2voice stashes the kick-free gap so the halo never whips.
```

### L296
```js
// Kick-attack detector: fires on the bass transient (works even when a loud mix pins bass high); refractory tightens as Press rises.
```

### L315
```js
// Slam shut on the kick, spring back open between; the drag yanks lip skin down over the photo's real mouth so shut never ghosts.
```

### L326
```js
// Keep drawing through the shut so dragged skin covers the real opening (it would show through as a ghost otherwise).
```

### L344
```js
// Downward drag in source space (sample higher = skin reads lower): tiling stays seamless, no dest steps.
```

### L359
```js
// Kick seal: a brief lip-pink close riding the slam, like the Purse top-end seal.
```

### L364
```js
// Sample live lip color for the seal (skips the readback unless a seal is actually showing).
```

### L387
```js
// Blend dark interior into sampled lip pink as the seal takes over.
```

### L399
```js
// Crease line across the seal so the shut reads as closed lips, not a pink disc.
```

### L406
```js
// Saturn suck, hoisted so the halo stays alive in silence while Saturn is on.
```

### L463
```js
// Fringe follows the voice-only opening, never the press whip (the whip smeared cheeks).
```

### L468
```js
// Perimeter press: the mustache/chin/corner ring pushes in, peaking mid-band.
```

### L472
```js
// Side press toward the mouth: the corner half of the squeeze (identical sampling at 0).
```

### L492
```js
// Flap half of the kick snap, own kick keys (Press used to be dead here unless Purse was on).
```

### L503
```js
// Same kick-attack detector for the flap halves.
```

### src/calibrate.js

### L172
```js
// Lip edge shapers, last three rows: Saturn sucks the halo, Purse puckers, Press kicks on kicks.
```

### L127
```js
// Mouth shape from the sound spectrum (the lip-sync half): returns wide/gapMul, or null in silence (hold last shape).
```

### L185
```js
// Real lip sync: articulation from the spectrum (skipped when chat visemes own the mouth).
```

### L751
```js
// Spectral centroid of the voice (formant hint for lip sync): bassy rumble = round vowels, bright hiss = spread consonants.
```


---

## PART 2 — retired Sinfinite Phase 1–1.995 entries (moved per RULE 4 rollover; verbatim, do not edit)

## Sinfinite Phase 1 — Split-Lip Cavity & Opaque Rim

`mouth-vignette.js -> paintOpaqueSkinRim()` outer destination-in feather across outer 18-25% of vignette radius, elliptical when oval, preserves opaque center.

`mouth-vignette.js -> buildOpaqueDoubleVignette()` fills interior mouth band with blurred perioral skin sampled just outside upper vermilion and below mentolabial crease, then calls the rim pass so the static seam cannot ghost.

`bot.js -> morphPose()` defines ySplit 0.5 with top gap 0.4 and bot gap 0.6 for split (1.5x lower excursion, jaw-driven), zero at rest, returns top, bot, ySplit alongside gap.

`bot.js -> drawMorph()` splits strips at ySplit with horizontal philtrum bell tapering to corners, upper -top and lower +bot, samples darkest seam pixel for elliptical cavity gradient fading to 0 at lip borders, uses 18-25% outer feather.

## Sinfinite Phase 1.6 — Pixel-Only Pass A/B, Mask Removal

`bot.js -> morphPose()` jaw split top 0.35 and bot 0.65 of gap for split, zero at rest, openness guard at 0.01, returns top, bot, ySplit alongside gap.

`bot.js -> drawMorph()` split branch is pixel-only: Pass A draws a darkened soft-feathered copy of the central mouth interior first (scaleX 0.65 mouth width, scaleY openPx at ySplit, brightness 0.18 contrast 1.2, cos-squared horizontal alpha), then Pass B draws forward-mapped portrait strips over it (dy equals sy plus shift, upper shift minus round of openPx 0.35 w, lower shift plus round of openPx 0.65 w, cos-squared horizontal weight, almond gap left open, narrow S 0.035 seam band). No beginPath, moveTo, lineTo, clip, fill, ellipse, arc, quadraticCurve or fillRect in the split path. Removed the blank _morphMsk destination-in re-mask that wiped the patch transparent.

## Sinfinite Phase 1.6 Hotfix — Cached Dark Stamp, 24-Column Pass B, Syllable Snap

`bot.js -> morphPose()` openness now driven directly from gated raw lipEnv (gate below 0.08 snaps to 0, scaled by 0.92 range) instead of the smoothed tracker, so dips between syllables shut the mouth instantly while gap smoothing keeps geometry stable.

`bot.js -> drawMorph()` split path uses zero per-frame ctx.filter: a full-portrait dark copy (_robotDark) is built once per photo load, Pass A composites it in 3 blits through a precomputed cos-squared almond mask (_almondMask) scaled to 0.65 mouth width by openPx. Pass B draws 24 vertical strips as upper/lower rigid pairs (48 micro-blits) sampled from the sharp unblurred patch (_morphSharp, rim confined to outer 15%), never from blurred or seam-neutralized pixels. Measured 60fps at ~53 blits/frame versus thousands before. Deviation note: 24 columns (48 half-strip calls) chosen over 12 because the 19px shift range at full blast needs it to keep vermilion-border steps sub-visible; typical syllable openings stay under ~8px either way.

`mouth-vignette.js -> buildOpaqueDoubleVignette()` accepts an optional geom block (openPx, ySplitY, mouthW, cx) and confines the neutralizing fill to height openPx and width 0.70 mouthW around the split line, leaving outer lip, cupid's bow and chin pixels untouched; defaults preserve the old full-band behavior when geom is absent.

## Side Fix — Lip Tool 0.04 Floor

`index.html -> mwEl`, `index.html -> msizeEl`, `index.html -> mheightEl` min lowered to 0.04 (0.03 for height) step 0.005, value and max unchanged.

`src/mouth-sync.js -> morphpinch` pinch clamp lowered to 0.04 minimum.

`src/calibrate.js -> LIP_GAUGE` r min 0.045 to 0.04, widen and heighten min 0.5 to 0.03; Size row min 0.04 step 0.005.

`src/memory.js -> sanitizeMorphs` r min 0.04, widen and heighten min 0.03, preserves scales below 0.15.

## Sinfinite Phase 1.7 — Sub-Pixel Anti-Comb & Parabolic Crescent ySplitAt(u)

`bot.js -> morphPose()` reads `orb.crescent ?? 5` clamped `[1, 10]`, maps `kappa = (crescent - 5) / 5` in `[-0.8, +1.0]`, returns `cres`/`kap` alongside `top`/`bot`/`ySplit`; `crescent = 5` is flat, `10` is `U` smile cup, `1` is `∩` frown arch.

`bot.js -> drawMorph()` split path sets `ctx.imageSmoothingEnabled = true` plus `ctx.imageSmoothingQuality = high` before Pass A and Pass B, keeps `_robotDark` cached per photo load with zero per-frame main-canvas filter. Pass A builds the dark interior once per frame then composites it in `96` per-column slices centered at `ySplitAt(u)` with height `dhA * w(u)`. Pass B draws `96` overlapping columns (`192` micro-blits) with `dw = colW + 0.65` centered on `dx`, fractional shifts (`-openPx * 0.35 * w` up, `+openPx * 0.65 * w` down, no `Math.round` on shift), `w(u) = cos-squared(pi/2 * min(1, |u|))`, per-column seam `ySplitAt(u) = yBase + kap * hArch * (1 - u*u)` where `hArch = R * 0.55` and `u = xC / mouthHalf` in `[-1, 1]`, narrow `S * 0.035` seam gap centered on `ySplitAt(u)` leaving dark Pass A visible. At `crescent = 5` (`kap = 0`) both passes reduce identically to the flat centerline. Pass A/B column loops use pixel-only `drawImage`/`globalAlpha` with `save/restore/translate/rotate` only.

Verification: `lipEnv = 0.9` shows continuous lip skin and cavity with zero vertical comb lines; `orb.crescent = 8.5` (`kap = 0.7`) arcs the opening into a smooth `U` following upturned corners while `crescent = 5` stays level and `crescent = 1` (`kap = -0.8`) arches `∩`; `lipEnv = 0` yields `gap = 0`/`openness = 0` so `drawMorph()` early-returns and the portrait stays untouched. Zero UI/HTML/CSS changes, zero test files in `src/`.

## Sinfinite Phase 1.75 — Jaw-Hinge Opening, Duck-Bill Fix

`bot.js -> morphPose()` splits `gap` jaw-dominant (`top = gap * 0.12`, `bot = gap * 0.88`) and clamps `gap` to `0.76 * R` (`0.38 * mouthHeight` with `mouthHeight = 2 * R`, `R = max(3, mp.r * W)`) so peak syllables stop at a natural speech aperture instead of hyper-extending into the chin; `lipEnv = 0` still yields `gap = 0`.

`bot.js -> drawMorph()` carries the same `0.12`/`0.88` ratio in `jawTopK`/`jawBotK` defaults and per-column shifts (`-openPx * 0.12 * w` up, `+openPx * 0.88 * w` down, fractional), with wide-aperture `w(u) = cos^0.65(pi/2 * min(1, |u|))` in both Pass A and Pass B (`w(0) = 1.0`, `w(0.5) ≈ 0.80`) so the middle two-thirds open together with minimal philtrum lift. Pass A/B column loops stay pixel-only with cached `_robotDark` and zero banned APIs.

Verification: loud frames open wide with `12%` upper lift and `88%` jaw drop, never beaking at center; `lipEnv = 0` untouched; 60fps pipeline intact.

## Sinfinite Phase 1.8 — Full Jaw Travel + Bidirectional Close-on-Consonant

`bot.js -> morphPose()` TTS envelope `openness = pow(clamp01((lipEnv - 0.025) / 0.975), 0.72)` snaps true pauses to `0` while normal TTS reaches `0.65-0.95`; `gap` ceiling restored to `1.70 * R` (`0.85 * mouthHeight`) with `0.15` upper / `0.85` lower jaw split; `closeAmt = clamp01(1 - openness * 3.5)` equals `1.0` at `openness = 0` or chat `closed` M/B/P and `0.0` past `0.29`, forced to `0` when idle unless `orb.press > 0`; `vt.shut` forces `gap = 0` plus `openness = 0`.

`bot.js -> drawMorph()` split Pass A gated to `openPx > 5` via `effCavPx = max(0, openPx - 5)` with `dhA = round(effCavPx)`; Pass B converging seal `shUp = -openPx * 0.15 * w + closePx * w` down plus `shLo = openPx * 0.85 * w - closePx * w` up where `closePx = closeAmt * R * 0.22`; early-return bypassed when `closeAmt > 0.001`; `jawTopK = 0.15` plus `jawBotK = 0.85`; Pass A/B loops stay pixel-only with cached `_robotDark` and zero per-frame filter.

Verification: TTS greeting closes on M/B/P plus pauses and drops jaw boldly on vowels with zero internal dark-bubble flicker; idle/paused portrait untouched; 60fps intact with zero banned canvas APIs.

## Sinfinite Phase 1.9 — Real Jaw-Chin Drop & Clean Oral Cavity

`bot.js -> morphPose()` moderate peak excursion to `1.10 * R` (`0.55 * mouthHeight`) with `0.12` upper / `0.88` lower split; keeps `0.025` / `0.72` envelope plus `closeAmt` seal from Phase 1.8.

`bot.js -> buildRobotDark()` blurred uniform perioral shadow at load time via `blur(4px) brightness(0.10) contrast(1.4)` with zero per-frame filter; fallback multiply darkened to match.

`bot.js -> drawMorph()` deep mandible warp field `yMaxLower = 2.4 * R` below `ySplitAt(u)` with `vFall(dy)` staying `1.0` across `0 .. 0.85 * R` then `cos^2` taper to `0.0` at `2.4 * R`; upper tightly anchored to `yTopReach = 0.85 * R` with `0.12` ratio; lower `6` bands per column shifted by `shLoBase * vFall` where `shLoBase = openPx * 0.88 * w - closePx * w`; tall patch `SW x SH` with `yTopPad = 1.5` plus `yBotPad = 3.6`; Pass A widened/tucked to `dwA = 0.78 * mouthHalf * 2` plus `dhA = effCavPx * 1.15`; Pass A/B loops stay pixel-only with cached `_robotDark` and zero per-frame filter.

Verification: open vowels drop lower lip plus chin together with clean dark interior and zero pink ring; M/B/P keep Phase 1.8 closed-lip seal; idle untouched; 60fps intact.

## Sinfinite Phase 1.95 Hotfix — Scope Tall Mandible Patch Strictly to Mouth (`split`/`flap`) Orbs

`bot.js -> drawMorph()` gates patch padding on `isMouth = (mp.mode === "split" || mp.mode === "flap")`; `isMouth` false uses `yTopPad = 1.0` plus `yBotPad = 1.0` with symmetric `SH = SW` centered at `(cx, cy)`; `isMouth` true keeps `yTopPad = 1.5` plus `yBotPad = 3.6` with `pxK = SH / ((yTopPad + yBotPad) * R)`.

Verification: forehead `pull`, brow `tube`, eye `circle`, nose `pyramid`, throat `saucer` show zero offset skin stamps with centered symmetric sampling; mouth `split`/`flap` retains lower-lip plus chin drop; zero UI/HTML/CSS changes.

## Sinfinite Phase 1.96 — Lip-Only Patch & Upper-Lip-Focused Kinematics

`bot.js -> drawMorph()` removes the `1.5` / `3.6` mandible branch plus `yMaxLower = 2.4 * R` 6-band loop; restores uniform `yTopPad = 1.0` plus `yBotPad = 1.0` with `SH = SW = S` and `pxK = S / (2 * R)` across all modes; Pass B is `96` columns of 1-upper plus 1-lower strips from `_morphSharp` inside `±1.0 * R` with `cos^0.65` aperture and `ySplitAt(u)` parabolic Crescent seam, `shUp = -openPx * 0.60 * w + closePx * w`, `shLo = +openPx * 0.40 * w - closePx * w`; `jawTopK = 0.60` plus `jawBotK = 0.40`; `effCavPx = max(0, openPx - 4)`; zero per-frame `ctx.filter`; split Pass B uses `drawImage` only.

`bot.js -> morphPose()` caps `gap` at `0.84 * R` (`0.42 * mouthHeight`), keeps `0.025` / `0.72` envelope, sets `split` `top = gap * 0.60` plus `bot = gap * 0.40`.

Verification: upper lip lifts on vowels and seals down on M/B/P with restrained lower-lip dip; chin stays still; idle untouched; 60fps intact; zero UI/HTML/CSS changes.

## Sinfinite Phase 1.97 — Crescent (`1–10`) U-Shaper Slider on Split/Flap Cards

`calibrate.js -> buildMorphCards()` adds a `.srow` `Crescent` range slider (`min 1`, `max 10`, `step 0.5`, default `5`) with glyph readout (`1–3.5 ∩`, `4–6 —`, `6.5–10 ∪`, e.g. `5.0 —`) and title tooltip on Split/Flap cards; `pushMirrorParams()` propagates `crescent` to replicas; `syncMorphCard()` refreshes slider plus readout; `◎ Center` resets `mp.crescent = 5`; `replicateMorph()` copies `crescent`.

`memory.js -> sanitizeMorphs()` plus `collectMorphs()` clamp `crescent` to `[1, 10]` with fallback `5`.

`bot.js -> morphPose()` keeps `orb.crescent ?? 5` rest curvature (`kap = (cres - 5) / 5`) plus dynamic lift (`effectiveKap = clamp(kap + openness * 0.22, -0.9, 1.15)`); `drawMorph()` prefers `pose.kap` with the same clamp.

Verification: slider `1 ∩` through `5 —` to `10 ∪` reshapes the parting arc live, replicates, resets on `◎ Center`, survives save/reload; default `5` gains a gentle `∪` on wide vowels; zero button-grid/card-header changes.

## Sinfinite Phase 1.98 — True Seam-Pinned Crescent & Rim-Pinned Elastic Size Scaling

`bot.js -> drawMorph()` pins the parting cut to fixed `yBase` (`sy < yBase` upper vs `sy >= yBase` lower, never offset into the vermilion); Crescent shapes displacement only via `w0(u) = cos^0.55(pi/2 * min(1, |u|))`, `wBot(u) = w0(u) * (1 + 0.20 * kap * (1 - u^2))` plus `cornerLift = kap * openPx * 0.25 * u^2` for `kap > 0`, `wTop(u) = w0(u) * (1 + 0.45 * (-kap) * (1 - u^2))` plus `cornerDrop = (-kap) * openPx * 0.20 * u^2` for `kap < 0`; Pass A centers per column at `yMid(u) = yBase + 0.5 * (shLo(u) + shUp(u))` with height `effCavPx(u) = max(0, (shLo(u) - shUp(u)) - 4)`; Pass B maps `8` upper plus `8` lower elastic bands per column with `cos(pi/2 * |sy - yBase| / R)` taper to `0.0` at `±R` so rim and chin stay locked; `96` columns, `dw = colW + 0.65`, pixel-only `drawImage`, zero per-frame `ctx.filter`.

`bot.js -> morphPose()` decouples travel via `baseOpen = H * 0.032 * (str / 2.5)` clamped to `min(baseOpen, R * 0.72)` so `Size` scales coverage without chin-stamping at large `r` or choking at small `r`.

Verification: Crescent `1` arches `∩`, `5` stays level, `10` cups `∪` with zero dark slits in lip skin; Size sweep expands coverage uniformly with rim pinned; idle untouched; 60fps intact; zero UI/HTML/CSS changes.

## Sinfinite Phase 1.99 — `Split` & `Crescent` Isolated to Lip Sync Card

`calibrate.js -> buildMorphCards()` identifies the lip card via `isLipSyncCard(mp)` (`/lip sync/i` on `mp.label`); `morphModeOptions()` omits `split` on non-lip cards; `Crescent` renders only when lip card plus `mode === 'split'`; mode-change handler blocks `split` off-card with revert; `syncMorphCard()` crescent refresh stays null-safe.

`memory.js -> sanitizeMorphs()` plus `collectMorphs()` strip `crescent` from non-lip orbs and coerce non-lip `split`/`flap` to `pull`; lip-mirror replicas re-sync `mode` plus `crescent` from their lip master.

Verification: Points 1–5 dropdowns offer no `Split` and show no `Crescent`; Lip Sync Fine-Tune card offers `Split` with `Crescent` (`1–10`) beside the lip rows; legacy saved `split`/`crescent` on generic points sanitizes to `pull` on load; zero card-header/button-grid changes.

## Sinfinite Phase 1.995 Hotfix — Large-Size Double-Lip Split & Mid-Track Freeze

`bot.js -> morphPose()` normalizes `openG` from `normEnv = clamp01(lipEnv / max(0.06, lipCeil))` through the `0.025` gate plus `0.72` power so post-peak syllables keep full open/close travel; caps `gap` at `baseOpen = H * 0.028 * (str / 2.5)` clamped to `min(baseOpen, R * 0.55)` so Size widens coverage without over-pulling the upper lip; sets split `top = gap * 0.50` plus `bot = gap * 0.50` with `yBase` pinned to the lip centerline.

`bot.js -> drawMorph()` Pass B uses `6` upper plus `6` lower elastic bands per column inside `±1.0 * R` with `cos(pi/2 * |sy - yBase| / R)` taper to `0.0` at `±R` and seam-full `shUp(u)`/`shLo(u)` at `|sy - yBase| = 0`; carries `0.50`/`0.50` `jawTopK`/`jawBotK` plus per-column shifts (`-openPx * 0.50 * w` up, `+openPx * 0.50 * w` down); `96` columns, `dw = colW + 0.65`, pixel-only `drawImage`, zero per-frame `ctx.filter`.

`bot.js -> analyze()` decays `lipCeil = max(0.06, lipCeil * 0.992, targetOpen)` every audio frame so one loud transient never pins the ceiling and starves later bars.

Verification: Size sweep `0.04` to max holds `gap <= min(baseOpen, R * 0.55)` with `top == bot` and `drawMorph()` no-throw at `r = 0.25`; `lipEnv 0.3 / lipCeil 0.9` still drives `~28px` opening; `lipCeil 0.9` decays toward `0.34` over `120` frames; Pass B loop carries zero banned canvas APIs; idle untouched; 60fps intact; zero UI/HTML/CSS changes.


# PART 2 — rotated out of active debrief (2026-12-11; byte-cap rotation, oldest first)

Suite + Back + frames (2026-11-29): Main-first-Mascot with everywhere-else-Avatar; suite buttons flip the overlay, never the photo; calibrator Back jumps to the frame's home (one frame → AI picture card, queue → Stop card) with live orb edits parked and saved first; the AI picture card opens with the 👤/🤖/✏️ Suite trio; the frame deck keeps its suite (`stopmotion.js -> stampFrameSuite()`) with grid 👤/🤖 badges riding session restores and the queue `.zip` manifest; single `📷 Use for frame` appends (up to 12) with `voice.js -> syncPicRemakeRow()` offering 🔁 Remake plus `voice.js -> installAiFrame()` drop; Stop is a top-to-bottom studio rack with sample pads, transport bar, LCD step readout, mixer strips, and corner ❔ pips.
Auto Make hardening (2026-11-28): fixed shoulders-up prompt with no polish run; total write lock over save/session/work/stop/pose writes plus late restores (a mismatch reports as a bug, never as cache); the parked global points load as their own explicit step between voice and speech (re-seen photos keep their own save; `memory.js -> freshAvatarMorphs()` seeds only truly fresh photos); save rows are tappable (`memory.js -> saveCurrentPoints()`, newest-12, gold flash on load).
Avatar-boot default (2026-11-29, superseded same day): fresh loads opened on Avatar everywhere. Reverted — Main first load is Mascot again, everywhere else Avatar.
Playlist Builder drawer (2026-12-11, reskinned same day — see 3-zone hotfix below for the final layout): `index.html -> singBtn` is now Playlist Builder (mirrored to `index.html -> singMenuBtn`); drops + picker picks share `uploads.js -> importAudioFiles()`; per-row + Queue/Trim pills via `panels.js -> renderTrackPopList()`; AI-voice Trim pill; IDB slots feed row pills.
Streamlined 3-zone drawer (2026-12-11 hotfix): `index.html -> trackPop` is now header + list + footer only — `index.html -> trackPopHead` (`▶ Play`/`⏸ Pause` at `panels.js -> trackPopPlay`, `+ Add Audio` at `index.html -> trackPopUp` which no longer hides the drawer, `Auto` pill at `index.html -> trackPopAutoLab`, `✕`), `index.html -> trackPopList` (`max-height:220px`, titles `text-align:left` in `style.css`), `index.html -> trackPopFoot` (Download Video + AI voice side by side). Removed: `trackPopText`, `trackDropStrip`, `trackPopBtns` with the standalone `trackPopQueue`/`trackPopTrim`/`trackPopUp` bars (dead wiring deleted from `panels.js`); drag/drop now covers the whole card and glows the list (`panels.js` card-level wiring, `style.css -> .drag-over`). Rows carry per-row `+ Queue` (`panels.js -> renderTrackPopList()`, class `style.css -> .tqueue`, mint pill) ahead of the `✂️ Trim` pill. Bundled `01`–`10` runtimes are real now: `panels.js -> probeBundledDurs()` walks unprobed bundled entries one `Audio` at a time on drawer open (aborts each probe after metadata, 10s cap), stamping `BUNDLED_PLAYLIST[i].dur` and re-rendering; `song` `loadedmetadata` also stamps the played entry free. Tutorial `index.html -> howtoModal` and `src/README.md` updated for the 3-zone layout.
Audible live-scrub trimmer (2026-12-11): `mouth-sync.js -> unlockPreviewAudio()` resumes `bot.js -> actx`, forces `muted = false` + `volume = 1` and bridges the frame graph; `mouth-sync.js -> seekPreviewTo()` seeks instantly when `readyState >= 1` (plays at once) or parks the target behind a one-time `loadedmetadata` listener otherwise, so Trim-pill-opened tracks with no metadata yet still land exactly. `stopmotion.js` calls it from the wave `pointerdown`, throttled `pointermove` (`stopmotion.js -> clipScrubLive()`, 120ms), `pointerup`, the `Frame/15s/30s/Full` presets and the preview toggle; `openClipTrimmer()` unlocks on open to warm metadata. The green `style.css -> #clipPlayhead` needle already sweeps via `stopmotion.js -> clipTick()` while audible.
Buffer-backed instant seek: first Trim open of a track now shows a `style.css -> #clipBufOverlay` spinner with fetch percent over `index.html -> #clipWaveWrap`, while `stopmotion.js -> loadClipPeaks()` streams the bytes (`readWithProgress`), mints a Blob URL (mime sniffed: mp3/m4a/ogg/wav, blob inputs reused) and caches peaks+duration+blobUrl together; the decoded `.then` binds the preview element to that Blob URL and auto-seeks `mouth-sync.js -> trimState.pendingSeekSec`. `mouth-sync.js -> seekPreviewTo()` now clamps to the decoded duration, persists the pending target across retries, epoch-guards listeners, sets `_seekActive` while seeking, and only seeks once seekable covers the target (or blob+metadata/ready), with a 15s give-up; `enforceClipEl()` yields while `_seekActive` so the loop guard no longer fights unbuffered seeks. `panels.js` Trim pill bumps `song._seekEpoch` and unlocks in-gesture; `loadBundledTrackGlobal()` skips src reload when already bound. Verified live: overlay on->off, blob bind, drag to 01:57.09 holds `pendingSeekSec`, audible playback, live playhead, cached reopen with no overlay flash, 390px fit.
Wrap-up re-verify: `page_refresh` clean, zero errors; howtoModal now names 📻 Playlist Builder; 390×844 fit confirmed. No code changes.
Phase A lip realism (2026-12-11): `bot.js -> analyze()` eases percussive ducking (`analyze._pd`, 12ms attack/90ms release) instead of hard vocal clamping, holds the noise gate ~70ms (`analyze._hold`) against rapid-syllable flutter, and runs dt-normalized envelope taus (28ms attack/85ms release). `bot.js -> morphPose()` split eases `openG` asymmetrically (30/70ms) with velocity slew caps, eases plosive seals via `mp._seal` (18ms in/60ms out, 6% micro-opening + closeAmt compression instead of instant zero), and couples width to drive. `bot.js -> drawMorph()` adds a per-point eased peak follower (`mp._peakE`), deeper cavity shading, peak-rounded corner taper, and a cupid's-bow upper-edge term. Note: the handoff named `mouth-sync.js`, but it holds only trimmer/audio helpers (verified, untouched) — the phase engine lives in `bot.js`. Eye/Orb slider bounds expanded (Avatar overlays only): `index.html -> esEl` 0.002-0.30, `glow-ui.js` How-big 0.002-0.6, persist/pinch clamps widened; Mascot branches clamp `er`/`orad` to legacy maxima; background `glow()` blobs untouched. Verified live: seal 0.18->0.01 openness with closeAmt->0.96, smooth lipEnv, Avatar snapshots articulate, zero errors.


# Rotated from active debrief 2026-12-12 (resolved, pre-temp-upload; kept for reference)

Lip path, condensed from retired Phases 1.996–2.0 (full verbatim in `debrief_archive.md`, do not re-add): 1.996 made Size scale coverage plus opening with the rim taper intact; 1.997 coupled Corners into the same coordinate frame (`cornerScale`, shared `effMouthHalf`) with tucked-arch damping and diagonal wide smiles; 1.998 added the cheek guard (Pass A confined inside vermilion, `cos^3` fade to zero before the corners) and voice-gated the arch so silence closes cleanly, fixing plus-Y smile/frown signs; 1.999 smoothed Crescent into a true ∪/∩ (`cos^2` falloff, pinned displacement at `|uEff| = 1`, no M-dip/shelf/V-pinch, no high-Size corner creases); 2.0 kept the winner — one elliptical `w(u)`, direct Crescent arc, full-width motion with `closeAmt` seal — pixel-only, zero per-frame `ctx.filter`, idle untouched, 60fps intact, zero UI/HTML/CSS changes.
Seamless lip-part + Feather power (2026-12-01): parted rows sample 1.5px clear of the crease and the dark cavity draws bounded by the displaced seam; the mouth is a pinned 16×16 skin mesh (edges 1:1, zero alpha seam) with the cavity drawn first inside the gap; Feather 1 stays razor-sharp with no cover pass while 10 airbrushes and spreads the warp. `mouth-sync.js -> lipFineTuneIndex()` owns the card index; `mouth-sync.js -> positionLipArrow()` / `mouth-sync.js -> hideLipArrow()` own the bouncing ⬇⬇ entry.
Opaque double-vignette (2026-12-01): `mouth-vignette.js -> buildOpaqueDoubleVignette()` feather-softens the lip edge then backfills sampled skin tone so the rim stays opaque at wide/tall extremes; `mouth-vignette.js -> paintOpaqueSkinRim()` holds the outer feather. No background or cavity bleed, no floating sticker edge.
Widen + Heighten (2026-11-30): 5 keeps tuned size, 10 doubles it, 1 halves it; widening never touches height and heightening never tilts the lip line (`calibrate.js -> lipGaugeToPhys()`). They resample a wider/taller photo piece so pixels never smear or duplicate; stacked lip layers share one skin cover so wide/tall extremes cannot grow rails or double-image.
3s chunked capture + container header patch (2026-12-11): `bot.js -> takeSliceMs()` pins `bot.js -> TAKE_SLICE_MS` to 3000 with `bot.js -> takeMarkStart()` / `bot.js -> takeMarkStop()` / `bot.js -> takeDurationMs()` tracking `recEndMs - recStartMs`; `bot.js -> takeWebmPatch()` rewrites the EBML Duration float in the first 256KB and normalizes TimecodeScale to 1000000 in memory with zero re-encode, returning a patched Blob for instant `URL.createObjectURL` download. `streaming.js -> saveTake()` marks stop, concatenates chunks once, clears `recordedChunks` for flat RAM, patches WebM only (native `video/mp4` skips patch since fragmented `moof`/`mdat` already traverses every Cluster) and downloads instantly; both recorder starts (`streaming.js` song play + 400ms backstop) use `takeSliceMs()`. `chat.js -> playChatUrl()` uses the same 3000ms slice and patches reply WebMs before `chat.js -> addReplyTakes()` ready. `panels.js` Download tile and `stopmotion.js -> exportTrimForSong()` pin the same slice constant with zero behavior change. Verified live: 6.5s WebM capture yields 3 chunks with 389 frames at 60fps and Duration patched to 6514ms; 6.5s native MP4 yields init + media segments with zero conversion lag; `page_refresh` clean, zero console/syntax errors.
Contained lip-morph adjustment (2026-12-11): `bot.js -> VISEMES` widens mid-vowel spread (`open` 1.05->1.12, `spread` 1.25->1.38, `round` 0.85->0.78, `purse` 0.70->0.66) for less uniform roundness; `bot.js -> morphPose()` tightens plosive seal compression to 0.985 with the existing 18ms in / 60ms out `mp._seal` easing and shortens the high-energy `openG` release to 55ms (attack stays 30ms), keeping the 28ms attack / 85ms release envelope and 70ms gate hangover untouched. Verified live: `page_refresh` clean, viseme spread returns wide 1.38, closed returns shut, open returns wide 1.12, split gap stays articulate with tighter seal decay; `src/video-extract.js`, `src/backup.old`, eye/orb, Playlist Builder, trimmer, and recording path untouched.
Live mouth export + native MP4 preference (2026-12-11): `streaming.js -> pickTakeMime()` now prefers `video/mp4;codecs=avc1,mp4a.40.2` then `video/mp4` before WebM fallback and never fakes `.mp4` on WebM bytes; `streaming.js -> TAKE_HIGH_MP4` updated to the generic avc1 string; `streaming.js -> saveTake()` keeps true extension from actual recorder mime and patches WebM Duration only. `streaming.js -> downloadBtn` forces fresh `stage.captureStream(30)` from the live composited canvas each take and calls `ensureGraph()` + `actx.resume()` immediately before `mediaRecorder.start(3000)` in both song-play and 400ms backstop paths. `bot.js -> drawMorphs()` ticks `morphTick()` up front when `EXPORT_SONG_TAKE` is true so `smoothMorph`/`lipEnv`/`morphPose` keep stepping even if the Playlist Builder drawer or a modal is open. Verified live: `pickTakeMime()` returns mp4, fresh recorder yields live video+audio tracks with mp4 mime, 3000ms slice kept, `page_refresh` clean.
Download Video seeks to trim start (2026-12-11): `streaming.js -> downloadBtn` handler now pauses, bumps `song._seekEpoch`, resolves `stopmotion.js -> exportTrimForSong()` (open song trimmer window, else saved `stopmotion.js -> trackClipAt()`, else untrimmed), seeks to the clamped start (direct set when `readyState >= 3`, else waits for `canplay` with 3s backstop) and only then plays — untrimmed takes reset to 0. `mouth-sync.js -> enforceClipEl()` pauses instead of looping while `EXPORT_SONG_TAKE` is true, so trimmed exports finalize at `selE` via the existing `stopTakeSoon` path instead of looping forever. Hardening from live testing: `enforceClipEl()` yields while `el.seeking` and throttles start-snaps to 500ms, killing the seek ping-pong that self-sustains when media data is unavailable (found via hosted-mp3 stall: `seekable` cover 0 froze `currentTime` at 0 with a 300Hz seek storm). Note: `panels.js` needed no change (its Download tile forwards to `downloadBtn`); `bot.js` needed no change (`EXPORT_SONG_TAKE` already declared there). Verified live on a blob-bound track: pause at 50 + trim 118.09-148.09 -> take starts 119.16, advances to 148.1, auto-pauses, recorder finalizes 10 chunks; untrimmed pause at 30 -> starts at 0 and advances.
Preview-only Loop + touch-safe trimmer (2026-12-12): `mouth-sync.js -> clipBoundsForEl()` forces `loop:false` while `EXPORT_SONG_TAKE` is true so the Loop checkbox drives preview only; `mouth-sync.js -> enforceClipEl()` pauses audio and immediately `requestData()` + `stop()`s `mediaRecorder` with tail-timer teardown the instant `currentTime >= selE` during export instead of the 800ms/3.5s tail wait. `stopmotion.js -> clipMinLenSec()` pins `max(0.25s, 28px-in-sec)`; `stopmotion.js` pointerdown gives interior `(sx,ex)` move priority with `[-18px,+6px]` left and `[-6px,+18px]` right grip zones, expands sub-min windows on grab/open/save, and ignores outside taps within 20px of either grip so accidental touches never overwrite the saved trim; pointermove clamps both grips to the min with no crossing or inversion. `style.css -> #clipHandleL/#clipHandleR` moved to `-18px` outsides at 24px wide for fat-finger grabs; `index.html -> clipLoopChk` label and `clipTrimHint` now state Loop previews only and Download plays once. Verified live at 390px: preview bounds `loop:true` vs export bounds `loop:false`, `enforceClipEl` carries immediate `mediaRecorder.stop`, narrow 0.10s window expands to min with 28px visual and drags preserve length, `page_refresh` clean.

Temp #1 upload (2026-12-12): uploading audio (`uploads.js -> customAudioInput` change) now inserts a session-only entry (`isTempUpload:true`, `user:true`, `enabled:true`, `checked:true`, extension-stripped title) at `BUNDLED_PLAYLIST[0]` via `uploads.js -> setTempUploadTrack()`, replacing any previous temp (`uploads.js -> clearTempUploadTrack()` revokes the old blob URL and shifts `playlistPos`/`trackQueue` back), then loads index 0 (`song.src` = blob URL, `ensureGraph()`, trim reset through `stopmotion.js -> resetTrimForUpload()` plus a full-window `loadedmetadata` stamp). Root bug fixed: the handler captured the live `FileList` and then set `value=""`, which emptied it before use — every upload arrived as zero files; files are now snapshotted to an array first. Play/Queue/Trim rows and Download already bind by index/src so #1 works untouched; `panels.js -> loadBundledTrackGlobal()` word fallbacks resolve `fill`/`crazy` by id (temp-proof), the row delete hides for temp, `panels.js -> savePlaylistState()` stores temp-de-offset pos/queue, and `uploads.js -> resetToMainDefault()` drops the temp. Verified live: upload lands checked #1 with defaults below, re-upload replaces in place, Trim opens the blob, Download saves `userfiles_*_useraudio.mp4`, reload-safe stash.

Trim cut spots (2026-12-12): tapping trimmer ✓ Use trim (`stopmotion.js -> clipUseBtn`) now saves the window as its own checked #1 playlist row via `panels.js -> saveTrimCutToPlaylist()` (`isTrimmedClip:true`, same `src`, `trimStart`/`trimEnd`, `enabled`/`checked:true`, title `<Base> (MM:SS.cs–MM:SS.cs)` with parens stripped, `user` inherited from the parent) and immediately loads/plays it; full-window Use creates no cut. Row Play/Queue/Trim/Download already bind by index/src; per-row bounds are enforced by `panels.js -> applyRowTrim()` on every `loadBundledTrackGlobal()` (sets `trackClipGlobal` + stamps the closed-trimmer window, clears both on untrimmed rows), a row-bounds-first check in `stopmotion.js -> exportTrimForSong()` plus the same check in `mouth-sync.js -> clipBoundsForEl()` for audible play (play-once, pause at end), and the trimmer-closed src-match fallback in `exportTrimForSong()` is gated out so stale windows can't leak across same-`src` rows (open-trimmer live edits still win). Row Trim on a cut reopens pre-positioned via the saved global; cuts carry a CUT pill and an ✕ wired to `panels.js -> removeTrimClipEntry()` (splice + pos/queue fixup, reloads current if needed); `currentTrackIdx()` prefers `playlistPos` on exact `src` match so the cut highlights; saves de-offset the volatile (temp+cut) prefix. Verified live: cut #1 with timestamps, parent intact, second distinct cut, pre-positioned Trim, full-window no-op, Download seeks to cut start (`userfiles_*` naming for upload cuts), play snaps/clamps to bounds, queue + auto-advance + stash all cut-aware, removal restores full-track export.

Single-segment native MP4 + tight syllable lips (2026-12-12): `streaming.js -> pickTakeMime()` probes exactly `video/mp4;codecs=avc1,mp4a.40.2`, `video/mp4`, `video/webm;codecs=vp9,opus`, `video/webm`, and both recorder starts (`streaming.js` song-play path + export `startRecOnce()`) call `mediaRecorder.start()` with no timeslice, so each take is one contiguous stream with no 3-second chunks; `streaming.js -> saveTake()` keeps the true extension from the live recorder mime (never `.mp4` on WebM bytes) and Duration-patches WebM only. `bot.js -> takeSliceMs()` returns `undefined`, so chat reply takes ride the same single-segment path with no edit; the slice-constant pins in `stopmotion.js -> exportTrimForSong()` and the `panels.js` Download tile are removed. Trim bounds and no-loop are untouched (seek to trim start, `song.loop=false` during export, instant `requestData()` + `stop()` at `trimEnd` via the trim watch and `mouth-sync.js -> enforceClipEl()`). Lip envelope, contained to `bot.js` envelope/morph scaling: `analyze()` tracks `lipFast` (25 ms) and `lipSlow` (180 ms) and drives `lipEnv` from `(lipFast - lipSlow) * 2.0 + targetOpen * 0.22` with 25 ms attack / 45 ms release, so syllable attacks pop open and dips fall back instead of pinning at `1.0`; `morphPose()` applies a soft-knee ceiling at `0.62` (tops out ~`0.70`) plus hard `0.62R` pixel caps replacing the old `0.90R` hole; `spectralMouthShape()` adds mid/high-band (`bars[3..8]`, ~1.2-3.5 kHz) width coupling so vowels spread sideways instead of rounding into an `O`; split open smoothing release 55 ms -> 45 ms. Verified live: `pickTakeMime()` returns avc1 mp4, both export starts are argless, hard-driven openness `0.70` with gap inside `0.62R`, release decays `0.70 -> 0.19` over 30 poses, trim-seek/loop/stop paths intact, `page_refresh` clean. Supersedes the retired 3s-chunk + header-patch, 2026-12-11 lip-morph, and 3000 ms-slice live-export entries.

Ballistic syllable impulse + consonant closure (2026-12-12): isolated to `bot.js -> analyze()` envelope + `bot.js -> morphPose()` split math — eyes, orbs, MP4 export, trimmer, and playlist untouched. `analyze()` tracks speech-band energy `speechE` (300–3400 Hz) against a 70 ms adaptive `speechBase`; an edge-crossing onset kick (`> 0.025`) feeds `syllablePulse` decaying with ~120 ms half-life, and `lipEnv` now rides `syllablePulse * 1.15 + targetOpen * 0.10`, so each syllable is one ballistic pop that falls back even under continuous vocals. Consonant pinch: when 4–8 kHz energy beats 300–1200 Hz mid-vowel energy, `consPinch` ramps in and `morphPose()` blends vertical open down to `<= 0.10` while biasing `wide +0.25`, so sibilants/plosives visibly pinch instead of holding an `O`. Hard zero-floor: `syllablePulse < 0.14` snaps `gap` and `openness` to `0.0` in both `analyze()` and `morphPose()`. Idle frames decay the pulse states, the device-voice synth path carries a matching pulse, and the `geminiChatSpeak()` reset clears the new states. Verified live: quiescent pulse snaps shut (open 0, gap 0) despite max drive; full pinch gives open 0.10 with gap inside the `0.16 * maxGap` cap and wide biased out; mid pulse pops to open 0.70; MP4 mime, `takeSliceMs()`, and `exportTrimForSong()` confirmed unchanged, `page_refresh` clean.

Retro Theme + black-silhouette splash wrap-up (2026-12-12): `index.html` gained `#retroThemeBtn` (main-page only, `src/theme.js -> syncRetroBtn()` mirrors Auto Make visibility + `repinCanvasUI()` re-pins all canvas overlays on nav/load so corner dials never drift) bottom-centered 2px above the grabber via `positionRetroBtn()`; toggle persists `sinfinite.retroTheme.v1` with zero audio/canvas impact. `src/style.css` retro layer: white shell, black pills/buttons, splash crossfade kept; hint bar/X/menu-grips keep original rectangular transparent look with dark text; asset tiles keep original purple/26px cards. Button reads `\U0001F448 Retro Theme`. Splash: `src/1strun_assets/splash-silo.jpg` (143 KB) overlays the stage 5 s then 1 s fade (`src/splash.js`), whistle via throwaway AudioContext on load + first gesture. Verified live at 390 px: corners exact, retro gap 2 px, splash pixel-covers stage, whistle ctx running, `page_refresh` clean.

Crazy MP3 master (2026-12-12): user-supplied `crazy-remix_mastered.mp3` (6.3 MB, ID3) copied to `src/beta_assets/audio/crazy-remix_mastered.mp3`; `bot.js -> BUNDLED_PLAYLIST` crazy entry src swapped off `track.m4a` (README refs updated). Root cause of the –:– time count: the old .m4a failed raw `<audio>` metadata probes (`PIPELINE_ERROR_READ`, worker range quirk) while the warmed blob path played fine (157.3s). MP3 headers probe directly now; `panels.js -> probeBundledDurs()` keeps a fetch-to-blob fallback for any future stubborn src. Verified live: row reads 2:37, loads paused at readyState 4 with no error, `page_refresh` clean.


## Archived 2026-12-12 (tall-drawer/retro/split surfacing — moved verbatim to free cap)
Trim cuts play local WAV slices (2026-12-12): trimmer ✓ Use (`stopmotion.js -> clipUseBtn` → `panels.js -> saveTrimCutToPlaylist()`) still saves the window as its own checked #1 cut row (`cutUrl:null` at birth), but `panels.js -> loadBundledTrackGlobal()` now routes every `isTrimmedClip` row through `panels.js -> cutLocalPlayEntry()`: `panels.js -> buildCutLocalUrl()` fetches the parent bytes once, `panels.js -> decodeCutBytes()` decodes them, `panels.js -> renderCutSliceOffline()` renders only `[trimStart,trimEnd)` through `OfflineAudioContext` (AudioBuffer-slice fallback), `panels.js -> wavEncodeAudioBuffer()` encodes 16-bit PCM WAV, and the song binds that local blob URL and plays from `currentTime` 0.00 with zero remote seeks — the old `currentTime = 119.2` snap plus `bindCutBlobThenPlay()`/`armRowSeekWatch()` guessing path is gone for cuts. `mouth-sync.js -> clipBoundsForEl()` and `stopmotion.js -> exportTrimForSong()` return null for cut rows (the file already is the trim; `trackClipGlobal` stays set for reopen positioning and the CUT-pill readout), and `panels.js -> removeTrimClipEntry()` revokes the WAV URL and drops its `cutLocalCache`/`cutLocalPending` keys. Verified live: 119.2–238.4 cut binds a blob URL, starts at 0.00 and advances (0.00 → 2.46, `readyState` 4, bounds/export null), second 60–75 s cut behaves the same, reopen stays pre-positioned, removal restores 10 rows, `page_refresh` clean.

Tighter syllable pulse (2026-12-12): `bot.js -> analyze()` pulse decay tau 0.173 → 0.087 (half-life ~60 ms, was ~120 ms) so pops fall back between rapid vocal hits; zero-floor snap 0.14 → 0.22 in both `analyze()` and `morphPose()` split path for a hard close. Verified live: half-life 60.3 ms, 100 ms retention 0.317 (was 0.561), `page_refresh` clean. Supersedes the 120 ms / 0.14 values in the ballistic-syllable entry.

Graded vowel curve + mid-band width (2026-12-12): isolated to `bot.js` lip math, decay (60 ms) and 0.22 closures untouched. `bot.js -> analyze()` maps the pulse through `Math.pow(syllablePulse, 1.4) * 1.15`, so soft hits land intermediate (0.5 → 0.44, 0.3 → 0.21) and only stressed peaks open wide; new `midWide`/`lowRound` globals track `band(500, 1800)` vs `band(180, 450)` (30 ms attack / 120 ms release, idle-decayed, reset with the pulse) and `bot.js -> morphPose()` applies them after the spectral block as `wide += min(1, midWide) * 0.25`, `wide -= min(1, lowRound) * 0.12`. Verified live: deltas +0.25 / -0.12 exact, sub-floor snap shut (gap 0, open 0), `page_refresh` clean.

Auto Make main-page only (2026-12-12): `auto.js -> syncAutoBtn()` now hides `#autoMakeBtn` unless on the main page (`!currentPanelName`) or a run is in progress (`autoRunning`), and `panels.js -> showPanel()` re-syncs on every navigation (covers `goBack()`/`panelsHome()`, which both route through it); the run's `finally` block re-syncs too. Mid-run `showPanel("aiPic"/"aiVoice")` calls keep the working button + progress visible via the running exception. Verified live: visible on main, hidden in chat/stop, back on home, stays visible mid-run then hides off-main, `page_refresh` clean.

Professional header bar + hint pill (2026-12-12): `body > h1` is now a sticky full-width app bar (15 px semibold, letterspaced, `#221641 \rightarrow #120b20` gradient, gold hairline, soft shadow) in both `src/style.css` and the `index.html` first-paint fallback, with `--titleH` still measured live so the sticky canvas keeps its offset. The upload hint (`src/style.css -> #btnArray .g-hint`) is now a single-line dashed pill (12 px, nowrap + ellipsis, capped at viewport width) so it can never wrap over the Avatar/Mascot row. Verified live at 390 px: bar 42 px, zero canvas overlap, hint 259x24 single line with 10 px clearance, `page_refresh` clean. Note: the phone screenshots kept showing the old look because that page was a stale pre-save copy — reload after saving to see it.

Retro all-black + rectangular link cards (2026-12-12): removed the purple asset-tile exemption (retro `a.tile.asset` purple/26px rules deleted from `src/style.css`) so Fable 5.2 / Crazy tiles render black bg, white text, #111 borders like every other button — verified all 23 `#btnArray` buttons pure black except the intentional transparent hint X glyph. Base `#btnArray a.tile.asset` radius 26px -> 10px (thumb 16px -> 6px) so the cards read rectangular on the main view too (the 999px pill base had left them looking round). Toggle label now `\U25D0 Retro Theme` (`index.html`, sole occurrence of the old finger). Verified live: one button, label exact, tiles 10px/6px on main and black/10px in retro, toggle persists `sinfinite.retroTheme.v1`, `page_refresh` clean. Supersedes the purple-tile/finger bits of the wrap-up entry.

Splash 3s + silhouette $meta (2026-12-12): `src/splash.js` hold 5000 -> 3000 (fade 1.1s untouched); `main.pjs -> $meta` image + icon both point at the uploaded silhouette `https://user.uploads.dev/file/00d99b60b05095257d1d5b1448c3e65c.jpg` (143 KB, square, solid white bg so iOS-safe). Verified live: splash visible at load, hidden ~4s, `page_refresh` clean.

Old whistle removed + user $meta art (2026-12-12): deleted the old main-page hello catcall (`bot.js` playHelloWhistle/armHelloWhistle/helloWhistled plus the `page.js` arm call) — the `src/splash.js` throwaway-Context whistle is now the only intro tone; `src/README.md` whistle paragraph rewritten to match. User set both $meta image + icon to their own file `https://user.uploads.dev/file/2e0a1744ecd83dd9e6a1797cef173ce8.jpg` (editor-side; my silhouette upload superseded, no code change needed). Verified live: old fns undefined, splash whistle fn + silhouette el present, `page_refresh` clean.

Gold club alert + explicit tags (2026-12-12): first-load gold pulse on main `#singBtn` (`page.js -> armGoldClub()`, once per device via `sinfinite.goldClub.v1`, clears on tap/12s; `style.css` goldClubPulse ring + sweep; stronger `body #singBtn.nudge.gold-club` selector beats the never-played nudge animation). Track rows show a small bordered E (`panels.js -> renderTrackPopList()`, `style.css -> .texplicit`): always on bundled (preview until user names the explicit ones), tap-to-toggle button (dimmed `off` + aria-pressed) on user uploads persisted in `localStorage sinfinite.explicit.v1` (`panels.js -> toggleTrackExplicit/trackExplicitOn`); upload note mentions the E toggle. `#howtoBtn` border thinned to 1px #3b2a6e, inset glow dropped; `.tdur` +12px right margin off + Queue. Verified live: gold anim runs, E on 10 rows, toggle on/off persists, margins/borders exact, `page_refresh` clean.



## Archived 2026-12-12 — debrief middle sections (cap relief)

Moved verbatim from `src/docs/debrief.md` to drop it well below its 30720-byte cap (was 30287 bytes). Sections: `Architectural Decisions & Origin` + `Rejected Alternatives (Do Not Repeat)`. Note: the old "no GitHub repo files" rejection below is superseded — the 2026-12-12 reorg added root `README.md` / `PERCHANCE.md` / `LICENSE` (see Milestone 2.0 reorg entry kept in `src/docs/debrief.md`).

## Architectural Decisions & Origin

Fixed Kore intro (`chat.js -> preloadGreeting()`): instant hello with no key, no wait, identical every open. Generation survives only as the fetch-failure fallback.

Hardcoded audio model (`bot-core.js -> GEMINI_MODEL`): the `models/gemini-3.8-live` / `models/gemini-4-live` selector caused 404 mismatches, so the drawer lost its `Model` row and both Live and REST paths resolve to `models/gemini-2.5-flash-preview-tts`. (Migrated note: this intent once lived as a line comment on `bot-core.js -> GEMINI_MODEL` — single hardcoded audio model, selector removed.)

Live dot, no toggle (`bot-core.js -> geminiRenderLiveState()`): a saved key means Live is on, so the row is a `Live: 🟢/🔴` status. `geminiWireUI()` heals stale toggled-off flags on refresh; `Clear` is the off switch.

Single Try button (`bot-core.js -> geminiWireSamples()`): seven pill tiles truncated voice names on mobile, so one full-width `▶ Try Voice: <Name>` follows the `Voice` select and relabels on change.

Demo pair leads with suite (`bot-core.js -> geminiDemoOrder()`): the two demo selectors share one row as true halves (`index.html -> geminiDemoRow`, `⬇ Demo MP4` on its own full-width row) and swap so the current suite comes first — Avatar flow opens Avatar-first, Mascot flow Mascot-first. Reordered on every `panels.js -> showPanel()` arrival at the voice card plus every `panels.js -> setAvatarMode()` flip, so the order never goes stale.

Hollywood Squares boards (no native voice dropdowns): chat and Gemini key UI are 4-column `.daw-voice-grid` tile boards with a purple/amber `.lit` state; the hidden `<select>`s stay in the DOM as the single source of truth (pads set value + dispatch `change`, existing listeners do the work). Secondary screens are `.flip-card` faces toggled by `panels.js -> setFlip()` (`chatVoiceFlip`, `geminiFlip`) so hidden inputs never intercept taps; both hero banners and their dead CSS are deleted. Missing device voices revert through `voice.js -> popVoiceGuide()`, which now flips the chat board instead of opening a removed disclosure. Gold pop-back reminder moved from the hidden select to the Heart pad (`chat.js -> sayHi()` path). `▶ Try Voice` and both demo halves gained `❔` orbs from the shared tip system (`help-tips.js -> attachOne()`); voice-panel orb and wrapper layout lives in `style.css` beside the demo-row rules.

Stay-in-chat (`bot-core.js -> geminiPickFromMenu()`): picking a Gemini voice from chat no longer yanks to the voice card; it notes where the key goes and primes the drawer.

Back-history DOM truth (`panels.js -> showPanel()`): the recorded step trusts the visibly open card over the `currentPanelName` variable, so any yank always leaves a correct Back step.

Key field vs password managers (`index.html -> gemini-key-input`): `type="text"` with dot masking plus manager-ignore flags, so browsers never offer to save it. Saving is explicit via Save/Enter; `session.js -> sweepSessionKeys()` exempts the keys.

Single-shot key scroll (`bot-core.js -> geminiOpenKeyBox()`): one instant centered scroll plus one `preventScroll` focus, no repeated timeouts, no `parkOnPanel` blur — the field lands once instead of fighting the keyboard.

Key-board keyboard follow (`bot-core.js -> geminiKeyAboveKeyboard()`): focus/blur/`visualViewport` wiring mirrors `chat.js -> chatBoxAboveKeyboard()` — parks `--kbH`, scrolls `.keybar` above the keyboard, retries only while focused. Placeholder is key-aware (`bot-core.js -> geminiWireUI()`): paste-prompt with no key, `**** (Saved in browser)` with one. `▶ Try Sample` is unmissable (`style.css -> #geminiPadGrid .daw-try`): emerald gradient, 2px mint border, 20px icon.

Pad + control `❔` tips (`help-tips.js -> HELP_TIPS` / `help-tips.js -> HELP_TIP_GROUPS` / `help-tips.js -> attachGroups()`): id orbs on the key input (popover carries a clickable blue aistudio link), `Unlock 7 Gemini AI Voices`, `Missing Voices?`, and `▶ Try Sample`; selector-group orbs on all 7 Gemini pads (`geminiPadVoice` voice-directing copy) and the 9 built-in chat pads (`synthPadVoice` rhythm copy). Popover renders `innerHTML` only when the copy contains a link, clicks inside it `stopPropagation`, and `panels.js -> setFlip()` hides any open tip so flips never orphan it. Wrappers are `position:relative` grid/flex items with absolute corner orbs (`style.css`); hidden `<select>`s untouched, taps still select. Footer aistudio text link is now a full-width `🔑 Get a Free Gemini API Key (No Billing)` pill (`index.html -> .gem-link-btn`, opens `/apikey` in a new tab). Corner taps forward to the pad (`help-tips.js -> toggleBadge()`), so a ❔ tap still picks.

Verified save (`bot-core.js -> geminiVerifySave()`): Save runs no prefix or length gate — only a non-empty/no-whitespace sanity check — then a zero-token models-list ping over the `x-goog-api-key` header as the sole source of truth; only `res.ok` persists the key, turns Live on, and — when the user arrived via a chat Gemini pad (`bot-core.js -> geminiReturnChat`) — returns to `CHAT WITH SI` with that pad lit. Rejects never touch storage or navigation. Live TTS REST already sends the header; the Live WebSocket keeps `?key=` (`bot-core.js -> geminiWsUrl()`) since browsers cannot set headers on a native `WebSocket`.

Pop-back to Heart (`chat.js -> sayHi()`): the bubble and take row post instantly, then `sayHi()` waits 1s before `playChatUrl()` so eyes land on the card before her voice starts. The fixed Kore take visually lights ONLY the `gemini-kore` chat pad for the whole playback via `chatPadOverride` (no key needed, no redirect); on completion it clears and pops to Heart with the gold flash, skipped if the voice changed mid-intro.

Asset consolidation (`src/assets/audio/`, `src/assets/video/`): all shipped audio in one typed home (voice media + 10 bundled playlist tracks); `src/samples/` removed. Screenshots and duplicate uploads stay out of `src/` (public quota).

Perchance-first baseline (no GitHub): the generator ships on Perchance only — no `.gitignore`/`LICENSE`/`CONTRIBUTING.md`/workflows/clone-deploy docs. Voice media + bundled playlist tracks live in `src/assets/audio|video/` (`bot-core.js -> GEMINI_VOICE_SAMPLES` + `BUNDLED_PLAYLIST`, `chat.js -> CHAT_INTRO_KORE_URL`), `src/assets/branding/` keeps avatar/badge/splash/watermark (lips live in `src/assets/lips/`), screenshots and scratch backups stay in `scratch/` (never `src/`). The on-page tutorial (`index.html -> howtoModal`) is the user TL;DR and tracks the live UI (chat fixed-hello, `MAKE AI VOICE` zero-key demos, BYOK key flow, MP4 export) with no hosting mentions.

## Rejected Alternatives (Do Not Repeat)

`type="password"` key field: triggers save-password prompts. Never restore it.

Repeated smooth `scrollIntoView` plus `parkOnPanel` inside `geminiOpenKeyBox()`: fought the keyboard and stole focus. Single-shot only.

Model dropdown in the drawer: model-string mismatches 404'd. Hardcode only.

Live toggle button: contradicts key-means-on. Status dot only.

Seven pill voice tiles: truncated names on small screens. One synced Try button only.

Card-switch on chat voice pick: yanked users out of chat. Stay plus note.

Generated-per-voice greeting: slow, key-dependent, inconsistent. Fixed file only.

Shipping screenshots or duplicate MP3s under `src/`: public quota waste. Reference stays in `scratch/`.

GitHub repo files (`.gitignore`/`LICENSE`/`CONTRIBUTING.md`/workflows) and clone/deploy docs: out of scope — the generator ships on Perchance only. Never add them.

`sweepSessionKeys([])` on normal paths: wipes spared keys. Only the explicit wipe uses it.

Greeting through the live-synth device path: bypassed; every intro plays the unified take path so the video button always exists.

Blind save (any non-empty string persisted + Live on, failing only at first speak). Never restore it.

Stop-then-retap on `▶ Try Sample` (`bot-core.js -> geminiWireSamples()`): the Try handler stopped any playing sample and needed a second tap to hear a newly picked voice. One tap now switches straight to the lit voice (same-voice tap still toggles); picking another pad mid-play stops the stale sample first.

Direct `.lit` pokes on chat pads outside `chat.js -> syncChatPads()` (intro and keyless faux each added their own light — two pads lit at once). All transient lights now go through `chatPadOverride`, which `syncChatPads()` reads as the single lit source, so exactly one pad ever glows.

Corner `❔` taps swallowed on voice pads (orb `stopPropagation` ate taps landing on its half of the pad — the pad never picked, Heart looked stuck). `help-tips.js -> toggleBadge()` now forwards the tap to the wrapped `.daw-pad`, so a corner tap both picks the pad and shows its tip.

Load-but-paused demo switch (`chat.js` demo `pick()`): swapping demos only loaded the new clip, stranding it paused on a possibly-black frame with no obvious play affordance. The picked demo now autoplays inside the same tap, mid-play switches included.

Stacked `w0`/`cos^2`/`cos^1.5` taper choke (retired lip path): choked full-width motion and left a center dot. Elliptical `w(u)` only.

Static arch offset: left a frozen open statue between phrases. Voice-gated `archPx` only.

Inverted plus-Y smile signs: peaked the cup upside down. Shared `cornerY`/`centerY` smile cup only.

Frame picker with overwrite choice: risked wiping frames. Single append-only `📷 Use for frame` only (up to 12).

Per-card title + Back bars: duplicated the menu bar. Menu bar is the single header now.

Auto Make without a write lock: mid-run saves and late restores corrupted the parked layout. Total lock only.
