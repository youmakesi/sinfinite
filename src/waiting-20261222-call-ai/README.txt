WAITING TO PUSH — 2026-12-22 Call AI update (version 20261222a)
This folder holds ONLY this one update. (One folder per update, named
waiting-YYYYMMDD-<slug>; when an update is pushed, its folder gets deleted
and the next update starts a fresh folder — old updates never pile up here.)

HOW TO USE (repo: youmakesi/sinfinite)
  Copy each file below over the same path in the repo, then commit/push:
    src/waiting-20261222-call-ai/index.html              ->  index.html (repo root)
    src/waiting-20261222-call-ai/src/boot/boot.js        ->  src/boot/boot.js
    src/waiting-20261222-call-ai/src/partials/app.html   ->  src/partials/app.html
    src/waiting-20261222-call-ai/src/js/chat.js          ->  src/js/chat.js
    src/waiting-20261222-call-ai/src/styles/components.css ->  src/styles/components.css
    src/waiting-20261222-call-ai/src/docs/debrief.md     ->  src/docs/debrief.md
  After pushing, tell the chat "pushed" (or just say done) — the folder is
  deleted and the next update gets its own new folder.

WHAT'S IN THIS UPDATE (Call AI phone UI, incl. caller pic + editable name)
  - Main/menu/corner chat buttons retitled 📞 Call AI; main button carries
    lip-4-waveform.png (sine-wave mouth) stretched long underneath.
  - 📞 Call AI button beside Send in the chat bar starts a phone-style call:
    #aiCallBar pinned to the very top with green dot, circular caller pic
    (your made/uploaded photo in Avatar mode, else current mascot art),
    caller name/status/elapsed timer, sine mouth pulsing while Si talks.
  - Hang-up button ends the call (stops voice + mic). Mute button mutes the
    mic dictation (SpeechRecognition where supported; else mutes AI voice).
  - CC button: captions default OFF on a call (chat text hidden); tap CC to
    bring the chat text back.
  - ✏️ beside the caller name edits it (saved on this device; used in the
    status lines and chat-log speaker labels; empty = back to Si/Avatar).

BASELINE CHECKED 2026-12-22: GitHub main is clean for this update.
