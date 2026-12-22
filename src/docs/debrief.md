# Debrief (active)

Rule: every code location reads `file.js -> symbolName()`. No line numbers, no L-markers.
Retired verbatim dumps live in `debrief_archive.md` (do not edit). Cap: this file stays under 30720 bytes; overflow moves resolved notes to the archive.
Wrap-up protocol: on user `Wrap up & debrief` (or `Sync docs & debrief`), run 4 steps before concluding — (1) live-verify (`page_refresh`, zero console/syntax errors, recent UI/audio clean); (2) sync `index.html -> howtoModal` to changelog; (3) append this debrief with the new symbols; (4) commit/push only if user asked.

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
