# Debrief (active)

Rule: every code location reads `file.js -> symbolName()`. No line numbers, no L-markers.
Retired verbatim dumps live in `debrief_archive.md` (do not edit). Cap: this file stays under 30720 bytes; overflow moves resolved notes to the archive.
Wrap-up protocol: on user `Wrap up & debrief` (or `Sync docs & debrief`), run 4 steps before concluding — (1) live-verify (`page_refresh`, zero console/syntax errors, recent UI/audio clean); (2) sync `index.html -> howtoModal` to changed names/workflows/trimmer/playlist controls; (3) append the verified summary here (cap 30720 bytes, archive resolved notes first); (4) rewrite `scratch/CURRENT_TASK.md` with the verified baseline + next phase.

## System Overview & Data Flow

Panels: `panels.js -> showPanel()` shows one card and records the previously visible card on `panels.js -> panelHistory`; `panels.js -> goBack()` pops back to it; `panels.js -> panelsHome()` clears history. `panels.js -> parkOnPanel()` scrolls a card into view.

Chat: `chat.js -> sendChat()` posts the message, generates the reply, then `chat.js -> speakText()` voices it through `chat.js -> playChatUrl()`, which routes audio through the shared analyser so the face lip-syncs. `chat.js -> addReplyTakes()` records every reply as a downloadable MP4 named by `chat.js -> chatFileBase()`. `chat.js -> chatVoice()` reads the picker; `chat.js -> setSharedVoice()` keeps the chat and maker pickers in sync. Chat voices are DAW pads (`chat.js -> syncChatPads()` lights the active one; `chat.js -> buildDevicePads()` adds installed device voices at runtime; `chat.js -> chatPadPick()` handles taps — keyless Gemini taps jump straight to the `MAKE AI VOICE` key board (flipped, key field focused, tapped Gemini voice kept selected; saving returns to Chat)); the board flips to OS install steps (`panels.js -> setFlip()`).

First hello is a fixed file: `chat.js -> preloadGreeting()` fetches `CHAT_INTRO_KORE_URL` (`src/assets/audio/chat-intro-kore.mp3`) instead of generating; `chat.js -> sayHi()` plays it as a normal take, then reverts the shared voice to Heart with a gold flash on the picker. (Migrated note: this intent once lived as a line comment on `chat.js -> CHAT_INTRO_KORE_URL` — the take bypasses TTS for the first hello.)

Voice rendering: built-ins render via `voice.js -> sayWithVoice()`; `sys-*` device voices play live only (browsers withhold their audio, so no takes). Gemini BYOK voices: `bot-core.js -> geminiChatSpeak()` tries `bot-core.js -> geminiRunSession()` (Live Bidi socket, model `bot-core.js -> GEMINI_MODEL`) with REST fallback `bot-core.js -> geminiRestSynth()` (model `bot-core.js -> GEMINI_TTS_MODEL`); with no key saved it falls back to Heart and notes why.

Audio graph: `bot-core.js -> ensureGraph()` builds the AudioContext plus analyser. Greeting, chat, and zero-key sample elements each connect a MediaElementSourceNode into the analyser, with stereo split through a ChannelSplitterNode (`splitNode`) where present, so lip-sync works for every source.

Key storage: `bot-core.js -> geminiSetKey()` / `bot-core.js -> geminiGetKey()` persist to `localStorage` plus a `window.name` JSON backup read by `bot-core.js -> geminiNameObjGet()`. `session.js -> sweepSessionKeys()` spares the `sinfinite_gemini_*` keys in `session.js -> SESSION_SPARED_KEYS`, so reloads keep the key; `memory.js -> wipeSweep()` is the only explicit full wipe.

## 20261222a — Call AI phone UI
- Main/menu/corner chat buttons retitled 📞 Call AI; main button carries lip-4-waveform.png stretched long underneath.
- 📞 Call AI button beside Send in the chat bar starts a phone-style call: #aiCallBar pinned to the very top with green dot, circular caller pic (your made/uploaded photo in Avatar mode, else current mascot art), caller name/status/elapsed timer, sine mouth pulsing while Si talks.
- Hang-up button ends the call (stops voice + mic). Mute button mutes the mic dictation (SpeechRecognition where supported; else mutes AI voice).
- CC button: captions default OFF on a call (chat text hidden); tap CC to bring the chat text back.
- ✏️ beside the caller name edits it (saved on this device; used in the status lines and chat-log speaker labels; empty = back to Si/Avatar).

Symbols:
- chat.js -> aiCallStart(), aiCallEnd(), aiCallToggleMute(), aiCallToggleCc(), aiCallNameEdit()
- app.html -> #aiCallBar, .aiCallRow, #aiCallPic, #aiCallMouth
- components.css -> #aiCallBar, .aiCallPic, .aiCallMouth

Live verification: call bar pins to top, green dot, caller pic, editable name, mute/CC/hang-up work, sine mouth pulses while talking, hang-up restores UI. Main button shows 📞 Call AI over stretched waveform. page_refresh clean.
