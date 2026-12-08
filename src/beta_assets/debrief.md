# Debrief (active)

Rule: every code location reads `file.js -> symbolName()`. No line numbers, no L-markers.
Retired verbatim dumps live in `debrief_archive.md` (do not edit). Cap: this file stays under 30720 bytes; overflow moves resolved notes to the archive.

## System Overview & Data Flow

Panels: `panels.js -> showPanel()` shows one card and records the previously visible card on `panels.js -> panelHistory`; `panels.js -> goBack()` pops back to it; `panels.js -> panelsHome()` clears history. `panels.js -> parkOnPanel()` scrolls a card into view.

Chat: `chat.js -> sendChat()` posts the message, generates the reply, then `chat.js -> speakText()` voices it through `chat.js -> playChatUrl()`, which routes audio through the shared analyser so the face lip-syncs. `chat.js -> addReplyTakes()` records every reply as a downloadable MP4 named by `chat.js -> chatFileBase()`. `chat.js -> chatVoice()` reads the picker; `chat.js -> setSharedVoice()` keeps the chat and maker pickers in sync. Chat voices are DAW pads (`chat.js -> syncChatPads()` lights the active one; `chat.js -> buildDevicePads()` adds installed device voices at runtime; `chat.js -> chatPadPick()` handles taps — keyless Gemini taps faux-light ~650ms, then jump to the `MAKE AI VOICE` key board (flipped, key field focused, voice pre-selected) while the chat/maker pickers fall back to Heart); the board flips to OS install steps (`panels.js -> setFlip()`).

First hello is a fixed file: `chat.js -> preloadGreeting()` fetches `CHAT_INTRO_KORE_URL` (`src/beta_assets/audio/chat-intro-kore.mp3`) instead of generating; `chat.js -> sayHi()` plays it as a normal take, then reverts the shared voice to Heart with a gold flash on the picker. (Migrated note: this intent once lived as a line comment on `chat.js -> CHAT_INTRO_KORE_URL` — the take bypasses TTS for the first hello.)

Voice rendering: built-ins render via `voice.js -> sayWithVoice()`; `sys-*` device voices play live only (browsers withhold their audio, so no takes). Gemini BYOK voices: `bot.js -> geminiChatSpeak()` tries `bot.js -> geminiRunSession()` (Live Bidi socket, model `bot.js -> GEMINI_MODEL`) with REST fallback `bot.js -> geminiRestSynth()` (model `bot.js -> GEMINI_TTS_MODEL`); with no key saved it falls back to Heart and notes why.

Audio graph: `bot.js -> ensureGraph()` builds the AudioContext plus analyser. Greeting, chat, and zero-key sample elements each connect a MediaElementSourceNode into the analyser, with stereo split through a ChannelSplitterNode (`splitNode`) where present, so lip-sync works for every source.

Key storage: `bot.js -> geminiSetKey()` / `bot.js -> geminiGetKey()` persist to `localStorage` plus a `window.name` JSON backup read by `bot.js -> geminiNameObjGet()`. `session.js -> sweepSessionKeys()` spares the `sinfinite_gemini_*` keys in `session.js -> SESSION_SPARED_KEYS`, so reloads keep the key; `memory.js -> wipeSweep()` is the only explicit full wipe.

Assets: user voice media lives in `src/beta_assets/audio/` (`bot.js -> GEMINI_VOICE_SAMPLES`, `CHAT_INTRO_KORE_URL`) and `src/beta_assets/video/` (reference takes only). Bundled defaults stay in `src/1strun_assets/`.

BYOK drawer (`MAKE AI VOICE` card): key field, `Voice` select, single `▶ Try Voice` button (`bot.js -> geminiWireSamples()` / `bot.js -> geminiSamplePlay()`), `Live` status dot (`bot.js -> geminiRenderLiveState()`), zero-key demo videos (`bot.js -> geminiDemoVid()`) in a side-by-side half-bar pair that leads with the current suite (`bot.js -> geminiDemoOrder()`). `▶ Try Voice` and both demo halves carry `❔` orbs (`help-tips.js -> HELP_TIPS`). Voice front/back is a flip card (`bot.js -> geminiPadPick()` drives the 4×2 Gemini grid; `bot.js -> geminiSampleLabel()` lights the grid pad and names the try tile; `bot.js -> geminiRenderLiveState()` renders the `🟢 On`/`⚪ Off` pill). Chat voice menu picks route through `bot.js -> geminiPickFromMenu()`; `bot.js -> geminiMenuVoice()` detects `gemini-*` values. Filenames carry the voice via `bot.js -> getActiveVoiceSlug()`. Keyboard: `chat.js -> chatKeyboardH()` measures the keyboard, `chat.js -> chatBoxAboveKeyboard()` keeps the message row above it.

Safety: every AI word-path runs through `filter.js -> sanitizePrompt()` (word-boundary case-insensitive match, auto-replaced with the safe term; picture prompts finished modest). The banned list lives base64-encoded in `filter.js -> __BANNED_PAIRS` so raw words never sit in plain view; add/remove terms as `btoa("term")` pairs, lowercase unsafe word. `filter.js -> initSfwTips()` wires the notice buttons. (Migrated note: this intent once lived as a 9-line header comment on `filter.js -> __BANNED_PAIRS` — condensed to one warning line per the comment-free rule.)

## Architectural Decisions & Origin

Fixed Kore intro (`chat.js -> preloadGreeting()`): instant hello with no key, no wait, identical every open. Generation survives only as the fetch-failure fallback.

Hardcoded audio model (`bot.js -> GEMINI_MODEL`): the `models/gemini-3.8-live` / `models/gemini-4-live` selector caused 404 mismatches, so the drawer lost its `Model` row and both Live and REST paths resolve to `models/gemini-2.5-flash-preview-tts`. (Migrated note: this intent once lived as a line comment on `bot.js -> GEMINI_MODEL` — single hardcoded audio model, selector removed.)

Live dot, no toggle (`bot.js -> geminiRenderLiveState()`): a saved key means Live is on, so the row is a `Live: 🟢/🔴` status. `geminiWireUI()` heals stale toggled-off flags on refresh; `Clear` is the off switch.

Single Try button (`bot.js -> geminiWireSamples()`): seven pill tiles truncated voice names on mobile, so one full-width `▶ Try Voice: <Name>` follows the `Voice` select and relabels on change.

Demo pair leads with suite (`bot.js -> geminiDemoOrder()`): the two demo selectors share one row as true halves (`index.html -> geminiDemoRow`, `⬇ Demo MP4` on its own full-width row) and swap so the current suite comes first — Avatar flow opens Avatar-first, Mascot flow Mascot-first. Reordered on every `panels.js -> showPanel()` arrival at the voice card plus every `panels.js -> setAvatarMode()` flip, so the order never goes stale.

Hollywood Squares boards (no native voice dropdowns): chat and Gemini key UI are 4-column `.daw-voice-grid` tile boards with a purple/amber `.lit` state; the hidden `<select>`s stay in the DOM as the single source of truth (pads set value + dispatch `change`, existing listeners do the work). Secondary screens are `.flip-card` faces toggled by `panels.js -> setFlip()` (`chatVoiceFlip`, `geminiFlip`) so hidden inputs never intercept taps; both hero banners and their dead CSS are deleted. Missing device voices revert through `voice.js -> popVoiceGuide()`, which now flips the chat board instead of opening a removed disclosure. Gold pop-back reminder moved from the hidden select to the Heart pad (`chat.js -> sayHi()` path). `▶ Try Voice` and both demo halves gained `❔` orbs from the shared tip system (`help-tips.js -> attachOne()`); voice-panel orb and wrapper layout lives in `style.css` beside the demo-row rules.

Stay-in-chat (`bot.js -> geminiPickFromMenu()`): picking a Gemini voice from chat no longer yanks to the voice card; it notes where the key goes and primes the drawer.

Back-history DOM truth (`panels.js -> showPanel()`): the recorded step trusts the visibly open card over the `currentPanelName` variable, so any yank always leaves a correct Back step.

Key field vs password managers (`index.html -> gemini-key-input`): `type="text"` with dot masking plus manager-ignore flags, so browsers never offer to save it. Saving is explicit via Save/Enter; `session.js -> sweepSessionKeys()` exempts the keys.

Single-shot key scroll (`bot.js -> geminiOpenKeyBox()`): one instant centered scroll plus one `preventScroll` focus, no repeated timeouts, no `parkOnPanel` blur — the field lands once instead of fighting the keyboard.

Key-board keyboard follow (`bot.js -> geminiKeyAboveKeyboard()`): focus/blur/`visualViewport` wiring mirrors `chat.js -> chatBoxAboveKeyboard()` — parks `--kbH`, scrolls `.keybar` above the keyboard, retries only while focused. Placeholder is key-aware (`bot.js -> geminiWireUI()`): paste-prompt with no key, `**** (Saved in browser)` with one. `▶ Try Sample` is unmissable (`style.css -> #geminiPadGrid .daw-try`): emerald gradient, 2px mint border, 20px icon.

Pad + control `❔` tips (`help-tips.js -> HELP_TIPS` / `help-tips.js -> HELP_TIP_GROUPS` / `help-tips.js -> attachGroups()`): id orbs on the key input (popover carries a clickable blue aistudio link), `Unlock 7 Gemini AI Voices`, `Missing Voices?`, and `▶ Try Sample`; selector-group orbs on all 7 Gemini pads (`geminiPadVoice` voice-directing copy) and the 9 built-in chat pads (`synthPadVoice` rhythm copy). Popover renders `innerHTML` only when the copy contains a link, clicks inside it `stopPropagation`, and `panels.js -> setFlip()` hides any open tip so flips never orphan it. Wrappers are `position:relative` grid/flex items with absolute corner orbs (`style.css`); hidden `<select>`s untouched, taps still select. Footer aistudio text link is now a full-width `🔑 Get a Free Gemini API Key (No Billing)` pill (`index.html -> .gem-link-btn`, opens `/apikey` in a new tab).

Verified save (`bot.js -> geminiVerifySave()`): Save runs no prefix or length gate — only a non-empty/no-whitespace sanity check — then a zero-token models-list ping over the `x-goog-api-key` header as the sole source of truth; only `res.ok` persists the key, turns Live on, and — when the user arrived via a chat Gemini pad (`bot.js -> geminiReturnChat`) — returns to `CHAT WITH SI` with that pad lit. Rejects never touch storage or navigation. Live TTS REST already sends the header; the Live WebSocket keeps `?key=` (`bot.js -> geminiWsUrl()`) since browsers cannot set headers on a native `WebSocket`.

Pop-back to Heart (`chat.js -> sayHi()`): the bubble and take row post instantly, then `sayHi()` waits 1s before `playChatUrl()` so eyes land on the card before her voice starts. The fixed Kore take visually lights ONLY the `gemini-kore` chat pad for the whole playback via `chatPadOverride` (no key needed, no redirect); on completion it clears and pops to Heart with the gold flash, skipped if the voice changed mid-intro.

Asset consolidation (`src/beta_assets/audio/`, `src/beta_assets/video/`): all shipped voice media in one typed home; `src/samples/` removed. Screenshots and duplicate uploads stay out of `src/` (public quota).

Perchance-first baseline (no GitHub): the generator ships on Perchance only — no `.gitignore`/`LICENSE`/`CONTRIBUTING.md`/workflows/clone-deploy docs. Voice media lives in `src/beta_assets/audio|video/` (`bot.js -> GEMINI_VOICE_SAMPLES`, `chat.js -> CHAT_INTRO_KORE_URL`), `src/1strun_assets/` stays untouched, screenshots and scratch backups stay in `scratch/` (never `src/`). The on-page tutorial (`index.html -> howtoModal`) is the user TL;DR and tracks the live UI (chat fixed-hello, `MAKE AI VOICE` zero-key demos, BYOK key flow, MP4 export) with no hosting mentions.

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

Stop-then-retap on `▶ Try Sample` (`bot.js -> geminiWireSamples()`): the Try handler stopped any playing sample and needed a second tap to hear a newly picked voice. One tap now switches straight to the lit voice (same-voice tap still toggles); picking another pad mid-play stops the stale sample first.

Direct `.lit` pokes on chat pads outside `chat.js -> syncChatPads()` (intro and keyless faux each added their own light — two pads lit at once). All transient lights now go through `chatPadOverride`, which `syncChatPads()` reads as the single lit source, so exactly one pad ever glows.

Corner `❔` taps swallowed on voice pads (orb `stopPropagation` ate taps landing on its half of the pad — the pad never picked, Heart looked stuck). `help-tips.js -> toggleBadge()` now forwards the tap to the wrapped `.daw-pad`, so a corner tap both picks the pad and shows its tip.

Load-but-paused demo switch (`chat.js` demo `pick()`): swapping demos only loaded the new clip, stranding it paused on a possibly-black frame with no obvious play affordance. The picked demo now autoplays inside the same tap, mid-play switches included.

## Fragile Areas & Next Handoff

Phone-keyboard feel is logic-verified only (`chat.js -> chatBoxAboveKeyboard()` follows `visualViewport` with retries). Confirm on a real device and tune the gap if the box dips.

Live Bidi setup validity depends on Google's model surface; the REST fallback in `bot.js -> geminiChatSpeak()` covers failures. If Live voice stops, check `bot.js -> GEMINI_MODEL` first.

`window.name` must hold JSON; anything else makes `bot.js -> geminiNameObjGet()` return empty (key falls back to `localStorage` only).

`session.js -> SESSION_SPARED_KEYS` must keep the `sinfinite_gemini_*` entries or reloads lose the key and voice.

`filter.js` keeps one warning line only (comment-free rule); the full safety-list editing intent lives in System Overview above — do not re-expand the header or decode the pairs into plain view.

`src/` ships publicly with quota limits: voice media only, never screenshots or duplicates. `src/backup.old` is dead reference; never import from it.

User tutorial source is `index.html -> howtoModal`; session log is `scratch/CURRENT_TASK.md`. Update both when behavior changes.

## Sinfinite Phase 1.996 — Proportional Size & Visible Crescent

`bot.js -> morphPose()` uses `maxGap = R * 0.68 * (str / 2.5)` capped at `R * 0.95`; `gap = targetOpen * maxGap`, so Size scales coverage plus opening with the `±R` rim taper intact.

`bot.js -> drawMorph()` shapes Pass A/B with `archPx = kap * (0.28 * R + 0.45 * openPx)`; `kap > 0` lifts corners and dips center lower lip (`∪`); `kap < 0` arches center upper and drops corners (`∩`); seam on `yBase`, Pass A on `yMid(u)`; pixel-only, zero per-frame `ctx.filter`.

Verification: Size scales `gap` with `R`; Crescent `1`/`5`/`10` give `∩`/`—`/`∪`; idle untouched; 60fps intact; zero UI/HTML/CSS changes.

## Sinfinite Phase 1.997 — Coupled Corners & Crescent Warp

`bot.js -> morphPose()` derives `cornerScale = clamp(1 + (corners - 1) * 0.16, 0.65, 1.35)` from `mp.corner` plus `effMouthHalf = max(4, R * 0.9 * wide * cornerScale)` and returns both with `cres`, `kap`, `crescent`, so one coordinate frame is shared.

`bot.js -> drawMorph()` sweeps `RW` with `pose.cornerScale` (same formula fallback), normalizes Crescent against `uEff = x / effMouthHalf` in Pass A and Pass B, damps tucked arch (`archEff = archPx * min(1, cornerScale)`, center `1 + (1 - cornerScale) * 0.25`) and draws wide smiles diagonally (`dxCK = kap * (cornerScale - 1) * R * 0.12 * uEff`); `6`-band vertical rim taper still pins `±R`; pixel-only, zero per-frame `ctx.filter`.

Verification: `cornerScale` maps `-2`/`-1`/`0`/`1`/`2`/`4` to `0.65`/`0.68`/`0.84`/`1.0`/`1.16`/`1.35`; four `Corners x Crescent` extremes draw with no throw and idle untouched; Size still scales `gap` with `R`; zero UI/HTML/CSS changes.

## Sinfinite Phase 1.998 — Cheek Guard plus Voice Gated Smile

`bot.js -> morphPose()` uses `maxGap = Math.min(H * 0.055, R * 0.42) * (str / 2.5)` for sub-linear Size excursion plus `top = gap * 0.35` with `bot = gap * 0.65` upper-lip nostril guard, so wide Size settings expand coverage smoothly while upper vermilion stays clear of nostrils.

`bot.js -> drawMorph()` confines Pass A strictly inside vermilion span with `dwA = 0.56 * effMouthHalf * 2` plus per-strip `globalAlpha = crA * cos^3` taper normalized to Pass A half-width, so dark oral interior fades to zero well before mouth corners with zero cheek bleed at any Size or Corners setting.

`bot.js -> drawMorph()` gates arch to live voice with `archPx = kap * openPx * 0.48`, removing static offset, so silence closes cleanly between vocal phrases with no frozen open statue.

`bot.js -> morphPose()` plus `bot.js -> drawMorph()` fix Canvas plus-Y signs for smile versus frown with `cornerY = -archPx * uEff * uEff` upward at corners and `centerY = +archPx * 0.35 * (1 - uEff * uEff)` downward at center, shared by upper and lower lips, forming a true smile cup with no inverted peak, and mirrored frown arch, pixel-only with zero per-frame `ctx.filter`.

Verification: Size plus Corners extremes draw with no throw and no cheek bleed, Crescent extremes give frown versus flat versus smile, voice gating opens and closes with live openness, idle untouched, 60fps intact, zero UI/HTML/CSS changes.

## Sinfinite Phase 1.999 — True Smooth ∪ / ∩ Crescent Curves & Soft Corner Falloff

`bot.js -> morphPose()` clamps `kap = (cres - 5) / 5` to `[-0.8, 1.0]` with no openness bias, so Crescent `1`/`10` map to pure frown/smile drive.

`bot.js -> drawMorph()` builds `archPx = openPx * 0.42 + R * 0.14 * min(1, openness * 2)` plus `b(u) = cos^2(π/2 * min(1, |uEff|))` and `curveY(u) = kap * archPx * b(u)` added equally to upper/lower seams, so `kap > 0` dips center down into true `∪` cup and `kap < 0` lifts center up into true `∩` arch with zero `M`-dip, shelf, or `V`-pinch; Pass A centers on `yMid(u) = yBase + 0.5 * (shLo(u) + shUp(u))`; Pass B multiplies total `(base + curveY)` by `hPin(u) = cos^1.5(π/2 * min(1, |uEff|))` to pin displacement to `0` at `|uEff| = 1`, erasing high-Size horizontal corner creases; pixel-only, zero per-frame `ctx.filter`.

Verification: Crescent `1` gives smooth upward `∩` arch with no downward dip, `10` gives smooth downward `∪` cup with no flat shelf or `V`-pinch, max Size shows seamless cheek transitions with zero crease lines, idle untouched, 60fps intact, zero UI/HTML/CSS changes.

## Sinfinite Phase 2.0 — Clean Full-Width Motion plus Direct Crescent Arc

`bot.js -> morphPose()` uses bold un-choked `maxGap = R * 0.62 * (str / 2.5)` clamped to `R * 0.90`, `top = gap * 0.60` with `bot = gap * 0.40`, `cornerScale = clamp(1 + (corners - 1) * 0.18, 0.65, 1.35)`, and `effMouthHalf = R * 1.15 * cornerScale` with `kap = (cres - 5) / 5` in `[-0.8, 1.0]` plus active `closeAmt = clamp01(1 - openness * 3.5)` (`closePx = closeAmt * R * 0.22`, `0` when idle).

`bot.js -> drawMorph()` drops the stacked `w0`/`cos^2`/`cos^1.5` taper choke for one elliptical `w(u) = sqrt(max(0, 1 - u^2))` with `u = x / effMouthHalf`, direct `dYcres(u) = kap * (0.28 * R) * (1 - u^2) * min(1, openness * 2.5 + 0.25)` (`+` down `∪` at `10`, `-` up `∩` at `1`, `0` at `5`), `shUp(u) = (-openPx * 0.60 + closePx) * w + dYcres * w` and `shLo(u) = (openPx * 0.40 - closePx) * w + dYcres * w` with the `6`-band vertical rim cosine pinning `|sy - yBase| = R`, Pass A cavity `0.72 * effMouthHalf * 2` wide by `max(0, (shLo - shUp) - 3)` at `yMid(u) = yBase + 0.5 * (shLo + shUp)`; Pass B spans `±effMouthHalf` with clamped edge source sampling; pixel-only, zero per-frame `ctx.filter`.

Verification: full-width lips open on vowels and seal on consonants with no center dot, Size/Corners/Crescent (`1` = `∩`, `5` = level, `10` = `∪`) respond immediately with zero cheek bleed or chin duplication, idle untouched, 60fps intact, zero UI/HTML/CSS changes.
