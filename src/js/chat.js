var GREETING_TEXT = "Hey, there, try me out, ask me a question and I talk back, if you like what I say, you can download the video afterwards!";
var CHAT_INTRO_KORE_URL = ((window.SINFINITE_BASE||"")+"src/assets/audio/chat-intro-kore.mp3");
var CHAT_PERSONA = "You are Si, a cute robot mascot created by the artist DroidShane. You run on bass and kindness. You answer in one warm spoken paragraph of 3-5 sentences — plain words a speech synthesizer can read: no emojis, no stage directions, no lists, no quotes around the reply. Warm, playful, a little cosmic. You chat back live with anyone — including other bots: if the visitor pastes another bot's words, read them and answer live, in character, as Si. Never mention you are an AI model. If asked who made you, credit the artist DroidShane.";
var CHAT_PERSONA_AVATAR = "You are the Avatar — the living portrait in the photograph, playful and warm with a mischievous spark. You answer in one warm spoken paragraph of 3-5 sentences — plain words a speech synthesizer can read: no emojis, no stage directions, no lists, no quotes around the reply. You chat back live with anyone — including other bots: if the visitor pastes another bot's words, read them and answer live, in character. Never mention you are an AI model. If asked who made you, credit the artist DroidShane.";

function chatIsAvatar() {
try { return (typeof isAvatar === "function") ? !!isAvatar() : false; } catch (e) { return false; }
}
function chatChar() {
if (chatIsAvatar()) return { key: "avatar", name: "Avatar", who: "👤 Avatar", start: "Avatar:" };
return { key: "si", name: "Si", who: "🤖 Si", start: "Si:" };
}

/* === CALL AI (phone-style call bar) === */
var aiCallOn = false;
var aiCallStartedAt = 0;
var aiCallTimerIv = null;
var aiCallMicMuted = false;
var aiCallVoiceMuted = false;
var aiCallEditing = false;
var aiCallCustomName = "";
try { aiCallCustomName = String(window.localStorage.getItem("sinfinite_call_name") || "").trim().slice(0, 32); } catch (eCn) { aiCallCustomName = ""; }
var aiCallRec = null;
var aiCallRecActive = false;
var aiCallRecCtor = null;
try { aiCallRecCtor = window.SpeechRecognition || window.webkitSpeechRecognition || null; } catch (eCrec) { aiCallRecCtor = null; }
var aiCallBtnHtml = null;
function aiCallEl(id) { try { return document.getElementById(id); } catch (e) { return null; } }
function aiCallName() { try { if (aiCallCustomName) return aiCallCustomName; } catch (eCn2) {} try { var ch = chatChar(); return (ch && ch.name) || "Si"; } catch (e) { return "Si"; } }
function aiCallPicSrc() {
  try {
    if (typeof isAvatar === "function" && isAvatar()) {
      var img = document.querySelector("#avatarImg, #photoImg, img[data-avatar]");
      if (img && img.src) return img.src;
    }
  } catch (e) {}
  try {
    var m = document.querySelector(".mascot-current, #mascotImg, img.mascot");
    if (m && m.src) return m.src;
  } catch (e2) {}
  return ((window.SINFINITE_BASE||"") + "src/assets/mascot/mascot-1.jpg");
}
function aiCallStart() {
  if (aiCallOn) return;
  aiCallOn = true;
  aiCallStartedAt = Date.now();
  var bar = aiCallEl("aiCallBar");
  if (bar) bar.hidden = false;
  var pic = aiCallEl("aiCallPic");
  if (pic) pic.src = aiCallPicSrc();
  var nameEl = aiCallEl("aiCallName");
  if (nameEl) nameEl.textContent = aiCallName();
  var st = aiCallEl("aiCallStatus");
  if (st) st.textContent = "Calling…";
  document.body.classList.add("ai-call-active");
  aiCallTimerIv = setInterval(function () {
    var el = aiCallEl("aiCallTimer");
    if (!el) return;
    var s = Math.floor((Date.now() - aiCallStartedAt) / 1000);
    el.textContent = ("0" + Math.floor(s / 60)).slice(-2) + ":" + ("0" + (s % 60)).slice(-2);
  }, 500);
  try { if (typeof startMic === "function") startMic(); } catch (e) {}
}
function aiCallEnd(opts) {
  aiCallOn = false;
  if (aiCallTimerIv) { clearInterval(aiCallTimerIv); aiCallTimerIv = null; }
  var bar = aiCallEl("aiCallBar");
  if (bar) bar.hidden = true;
  document.body.classList.remove("ai-call-active");
  try { if (typeof stopMic === "function") stopMic(); } catch (e) {}
  try { if (typeof stopVoice === "function") stopVoice(); } catch (e2) {}
}
function aiCallToggleMute() {
  aiCallMicMuted = !aiCallMicMuted;
  var btn = aiCallEl("aiCallMuteBtn");
  if (btn) btn.setAttribute("aria-pressed", aiCallMicMuted ? "true" : "false");
  try { if (typeof setMicMuted === "function") setMicMuted(aiCallMicMuted); } catch (e) {}
}
function aiCallToggleCc() {
  var log = document.getElementById("chatLog");
  if (!log) return;
  var on = log.hidden;
  log.hidden = !on;
  var btn = aiCallEl("aiCallCcBtn");
  if (btn) btn.setAttribute("aria-pressed", on ? "true" : "false");
}
function aiCallNameEdit() {
  var nameEl = aiCallEl("aiCallName");
  if (!nameEl) return;
  var cur = nameEl.textContent || "";
  var n = prompt("Caller name", cur);
  if (n === null) return;
  n = String(n).trim().slice(0, 32);
  aiCallCustomName = n;
  try { window.localStorage.setItem("sinfinite_call_name", n); } catch (e) {}
  nameEl.textContent = aiCallName();
}
try {
  var _csb = document.getElementById("chatSendBtn");
  if (_csb && !_csb.dataset.callWired) {
    _csb.dataset.callWired = "1";
    var callBtn = document.createElement("button");
    callBtn.type = "button";
    callBtn.id = "aiCallStartBtn";
    callBtn.title = "Start phone-style call with AI";
    callBtn.textContent = "📞 Call AI";
    callBtn.addEventListener("click", function () { aiCallStart(); });
    _csb.parentNode.insertBefore(callBtn, _csb.nextSibling);
  }
  var _ahb = aiCallEl("aiCallHangupBtn"); if (_ahb) _ahb.addEventListener("click", function () { aiCallEnd(); });
  window.aiCallStart = aiCallStart; window.aiCallEnd = aiCallEnd;
  window.aiCallToggleMute = aiCallToggleMute; window.aiCallToggleCc = aiCallToggleCc;
} catch (eWire) {}
