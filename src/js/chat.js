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

function chatFileBase(prefix, voiceOverride) {
var d = new Date();
var p2 = function (n) { return ("0" + n).slice(-2); };
var stamp = d.getFullYear() + p2(d.getMonth() + 1) + p2(d.getDate()) + "-" + p2(d.getHours()) + p2(d.getMinutes()) + p2(d.getSeconds());
var whoBase = "youmake_si_voice";
try { if (chatIsAvatar()) whoBase = "youmake_avatar_voice"; } catch (e) {}
var mid = String(prefix || "chat").replace(/[^A-Za-z0-9]+/g, "") || "chat";
var slug = "heart";
try { var _cv = voiceOverride; if (!_cv) { try { _cv = (typeof chatVoice === "function") ? chatVoice() : ""; } catch (eC) {} } slug = (typeof getActiveVoiceSlug === "function") ? getActiveVoiceSlug(_cv) : "heart"; } catch (eS) { slug = "heart"; }
if (!slug) slug = "heart";
return whoBase + "_" + slug + "_" + mid + "_" + stamp;
}
var chatHistory = [];
var greetingBlob = null, greetingUrl = null, greetingReady = false, greetingVoice = null;

var chatPanel = document.getElementById("chatPanel");
var chatLog = document.getElementById("chatLog");
var chatStatus = document.getElementById("chatStatus");
var chatHiBtn = document.getElementById("chatHiBtn");
var chatSendBtn = document.getElementById("chatSendBtn");
var chatStopBtn = document.getElementById("chatStopBtn");
var chatInput = document.getElementById("chatInput");
var chatVoiceEl = document.getElementById("chatVoiceEl");
var aiVoiceEl = document.getElementById("aiVoiceEl");
if (typeof chatEl === "undefined" || !chatEl) { chatEl = document.getElementById("chatEl"); }

function setSharedVoice(v) {
if (chatVoiceEl) { try { var __has = false; for (var __i = 0; __i < chatVoiceEl.options.length; __i++) { try { if (String(chatVoiceEl.options[__i].value) === String(v)) { __has = true; break; } } catch (eH) {} } if (__has) chatVoiceEl.value = v; } catch (eS) { try { chatVoiceEl.value = v; } catch (e2) {} } }
if (aiVoiceEl) { try { var __has2 = false; for (var __j = 0; __j < aiVoiceEl.options.length; __j++) { try { if (String(aiVoiceEl.options[__j].value) === String(v)) { __has2 = true; break; } } catch (eH2) {} } if (__has2) aiVoiceEl.value = v; } catch (eS2) { try { aiVoiceEl.value = v; } catch (e3) {} } }
try { if (typeof syncChatPads === "function") syncChatPads(); } catch (eSC) {}
}
if (chatVoiceEl) chatVoiceEl.addEventListener("change", function () { setSharedVoice(chatVoiceEl.value); });
if (aiVoiceEl) aiVoiceEl.addEventListener("change", function () { setSharedVoice(aiVoiceEl.value); });
try { if (typeof ensureGeminiOptions === "function") ensureGeminiOptions(); } catch (eEG) {}
try { if (typeof populateVoices === "function") populateVoices(); } catch (ePV) {}
try { if (window.speechSynthesis && window.speechSynthesis.addEventListener) { window.speechSynthesis.addEventListener("voiceschanged", function () { try { if (typeof populateVoices === "function") populateVoices(); else if (typeof ensureGeminiOptions === "function") ensureGeminiOptions(); } catch (e) {} }); } } catch (eVL) {}
var chatPadOverride = ""; function syncChatPads() { try { var grid = document.getElementById("chatVoiceGrid"); var sel = document.getElementById("chatVoiceEl"); if (!grid || !sel) return; var cur = ""; try { cur = String(sel.value || ""); } catch (eV) {} try { if (typeof chatPadOverride === "string" && chatPadOverride) cur = chatPadOverride; } catch (eO) {} var pads = grid.querySelectorAll(".daw-pad[data-voice]"); for (var i = 0; i < pads.length; i++) { try { var on = String(pads[i].getAttribute("data-voice") || "") === cur; pads[i].classList.toggle("lit", on); pads[i].setAttribute("aria-pressed", on ? "true" : "false"); } catch (eP) {} } } catch (e) {} }
function buildDevicePads() { try { var grid = document.getElementById("chatVoiceGrid"); var sel = document.getElementById("chatVoiceEl"); if (!grid || !sel) return; if (typeof isSystemVoice !== "function" || typeof sysVoiceName !== "function" || typeof findSystemVoice !== "function") return; var gone = grid.querySelectorAll('[data-device-pad="1"]'); for (var r = gone.length - 1; r >= 0; r--) { try { gone[r].parentNode.removeChild(gone[r]); } catch (eR) {} } var names = { "sys-fred": ["Fred", "Apple"], "sys-sam": ["Sam", "Windows"], "sys-david": ["David", "Windows"], "sys-victoria": ["Victoria", "Apple"], "sys-agnes": ["Agnes", "Apple"], "sys-zira": ["Zira", "Windows"], "sys-anna": ["Anna", "Windows"], "sys-mary": ["Mary", "Windows"], "sys-google-us": ["Google US", "Chrome"] }; for (var i = 0; i < sel.options.length; i++) { try { var v = String(sel.options[i].value || ""); if (!isSystemVoice(v)) continue; var want = sysVoiceName(v); if (!want || !findSystemVoice(want)) continue; var meta = names[v] || [want, "Device"]; var b = document.createElement("button"); b.type = "button"; b.className = "daw-pad"; b.setAttribute("data-voice", v); b.setAttribute("data-device-pad", "1"); b.title = meta[0] + " — on-device voice, live only"; var a = document.createElement("span"); a.className = "pad-ico"; a.textContent = "🔊"; var c = document.createElement("span"); c.className = "pad-name"; c.textContent = meta[0]; var d = document.createElement("span"); d.className = "pad-role"; d.textContent = meta[1]; b.appendChild(a); b.appendChild(c); b.appendChild(d); grid.appendChild(b); } catch (eO) {} } try { syncChatPads(); } catch (eS) {} } catch (e) {} }
function chatPadPick(v) { try { var g = null; try { g = (typeof geminiMenuVoice === "function") ? geminiMenuVoice(v) : null; } catch (eG) {} if (g) { var has = false; try { has = (typeof geminiHasKey === "function") && geminiHasKey(); } catch (eH) {} if (!has) { try { if (typeof geminiPickFromMenu === "function") geminiPickFromMenu(v); } catch (eP) {} try { try { chatPadOverride = String(v); } catch (eO0) {} try { if (typeof syncChatPads === "function") syncChatPads(); } catch (eS0) {} setTimeout(function () { try { chatPadOverride = ""; } catch (eO2) {} try { if (typeof syncChatPads === "function") syncChatPads(); } catch (eR) {} var cur = ""; try { cur = String(document.getElementById("chatVoiceEl").value || ""); } catch (eC) { cur = ""; } if (cur !== String(v)) return; try { if (typeof setSharedVoice === "function") setSharedVoice("heart"); } catch (eS) {} try { var sel2 = document.getElementById("chatVoiceEl"); if (sel2) { sel2.value = "heart"; try { sel2.dispatchEvent(new Event("change", { bubbles: true })); } catch (eD2) {} } } catch (eV) {} try { geminiReturnChat = true; } catch (eRC) {} try { if (typeof geminiOpenKeyBox === "function") geminiOpenKeyBox(); } catch (eO) {} }, 650); } catch (eF) {} return; } } var sel = document.getElementById("chatVoiceEl"); if (!sel) return; var ok = false; try { for (var i = 0; i < sel.options.length; i++) { if (String(sel.options[i].value) === String(v)) { ok = true; break; } } } catch (eF) {} if (!ok) return; sel.value = v; try { sel.dispatchEvent(new Event("change", { bubbles: true })); } catch (eD) {} } catch (e) {} }
try { syncChatPads(); } catch (eB1) {}
try { buildDevicePads(); } catch (eB2) {}

var chatUnlocked = false;
function unlockChatAudio() {
if (chatUnlocked) return;
chatUnlocked = true;
try { if (typeof ensureGraph === "function") ensureGraph(); } catch (e) {}
try { if (typeof actx !== "undefined" && actx && actx.state === "suspended") actx.resume(); } catch (e) {}
try {
chatEl.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
var p = chatEl.play();
if (p && p.then) p.then(function () { try { chatEl.pause(); } catch (e) {} }).catch(function () {});
} catch (e) {}
}
window.addEventListener("pointerdown", unlockChatAudio);
window.addEventListener("keydown", unlockChatAudio);

function chatNote(t) {
if (!chatStatus) return;
if (!t) { chatStatus.hidden = true; chatStatus.textContent = ""; }
else { chatStatus.hidden = false; chatStatus.textContent = t; }
}
function chatVoice() {
if (chatVoiceEl && chatVoiceEl.value) return chatVoiceEl.value;
var sel = aiVoiceEl || document.getElementById("aiVoiceEl");
return (sel && sel.value) || "heart";
}
function addMsg(role, text) {
var d = document.createElement("div");
d.className = "msg " + (role === "you" ? "msg-you" : "msg-bot");
var who = document.createElement("div");
who.className = "who";
var chW = null;
try { chW = chatChar(); } catch (e) {}
who.textContent = role === "you" ? "You" : ((chW && chW.who) || "🤖 Si");
var body = document.createElement("div");
body.className = "txt";
body.textContent = text;
d.appendChild(who);
d.appendChild(body);
chatLog.appendChild(d);
chatLog.scrollTop = chatLog.scrollHeight;
return d;
}

function addReplyTakes(entry, base, voiceName) {
base = String(base || "reply").replace(/\.(webm|mp4)$/i, "") || "reply";
var _takeVoiceSlug = "";
try { _takeVoiceSlug = (typeof getActiveVoiceSlug === "function") ? getActiveVoiceSlug(voiceName || undefined) : ""; } catch (eVS) { _takeVoiceSlug = ""; }
var row = document.createElement("div");
row.className = "takeRow";
var webmBtn = document.createElement("button");
webmBtn.type = "button";
webmBtn.className = "chatTakeWebm";
webmBtn.disabled = true;
webmBtn.textContent = "⏳ Recording…";
var takeExt = "webm";
var hint = document.createElement("span");
hint.className = "takeHint";
hint.textContent = "Recording this reply…";
row.appendChild(webmBtn);
row.appendChild(hint);
try { row.dataset.voiceName = _takeVoiceSlug || ""; } catch (eDV) {}
try { webmBtn.dataset.voiceName = _takeVoiceSlug || ""; } catch (eBV) {}
entry.appendChild(row);
try { chatLog.scrollTop = chatLog.scrollHeight; } catch (e) {}
var takeBlob = null, takeUrl = null, takeBlobVoiceName = "";
var dl = function (url, name) {
var a = document.createElement("a");
a.href = url;
a.download = name;
document.body.appendChild(a);
a.click();
a.remove();
};
webmBtn.addEventListener("click", function () { if (takeUrl) dl(takeUrl, base + "." + takeExt); });

return {
ready: function (blob, ext, reason) {
if (!blob) {
webmBtn.textContent = "Video unavailable";
hint.textContent = "Video unavailable here" + (reason ? " — " + reason + "." : " — recording isn't supported in this browser.");
return;
}
takeBlob = blob;
takeBlobVoiceName = _takeVoiceSlug || "";
try { if (takeBlob) takeBlob.voiceName = _takeVoiceSlug || ""; } catch (eBN) {}
takeExt = (ext === "mp4") ? "mp4" : "webm";
takeUrl = URL.createObjectURL(blob);
webmBtn.disabled = false;
webmBtn.textContent = (takeExt === "mp4") ? "⬇ Video (MP4)" : "⬇ Video (WebM)";
hint.hidden = true;
try { chatLog.scrollTop = chatLog.scrollHeight; } catch (e) {}
}
};
}
function stopChatAudio() {
try { if (chatEl && !chatEl.paused) chatEl.pause(); } catch (e) {}
try { chatEl.removeAttribute("src"); chatEl.load(); } catch (e) {}
try { if (typeof geminiLiveStop === "function") geminiLiveStop(); } catch (e3) {}
try { if (typeof cancelSystemVoice === "function") cancelSystemVoice(); } catch (e2) {}
}

if (typeof song !== "undefined" && song) {
song.addEventListener("play", function () { try { if (chatEl && !chatEl.paused) chatEl.pause(); } catch (e) {} try { if (typeof cancelSystemVoice === "function") cancelSystemVoice(); } catch (e2) {} });
}

var chatTakeScaler = null;
function startChatTake() {
try {
var caps = "";
try { caps = "cs" + ((typeof stage !== "undefined" && stage && stage.captureStream) ? 1 : 0) + "mr" + ((typeof window !== "undefined" && window.MediaRecorder) ? 1 : 0); } catch (eC) {}
if (typeof stage === "undefined" || !stage.captureStream) return { error: "this browser can't capture canvas video (" + caps + ")" };
if (typeof mediaDest === "undefined" || !mediaDest) return { error: "the audio hookup isn't ready (" + caps + ")" };
var pump = null;
var tracks = [];
var vtracks = [];
try { vtracks = stage.captureStream(30).getVideoTracks(); tracks = tracks.concat(vtracks); } catch (e) {}
try { tracks = tracks.concat(mediaDest.stream.getAudioTracks()); } catch (e) {}
if (!tracks.length || !window.MediaRecorder) { try { clearInterval(pump); } catch (e) {} return { error: (!window.MediaRecorder ? "this browser has no video recorder (" + caps + ")" : "no audio/video tracks (" + caps + ")") }; }
var opts = { videoBitsPerSecond: 8000000, audioBitsPerSecond: 128000 };
try {

var mime = "";
try { mime = (typeof pickTakeMime === "function" && tracks.length) ? pickTakeMime(new MediaStream(tracks)) : ""; } catch (ePM) { mime = ""; }
try { if (!mime) mime = (typeof pickMp4Mime === "function" && pickMp4Mime()) || ((typeof pickMime === "function") ? pickMime() : ""); } catch (e2) {}
if (mime) opts.mimeType = mime;
} catch (e) {}
var rec = new MediaRecorder(new MediaStream(tracks), opts);
var chunks = [];
var takeInfo = { rec: rec, chunks: chunks, pump: pump, vtracks: vtracks, _evts: 0, _emptyEvts: 0, _mime: "" };
try { takeInfo._mime = rec.mimeType || ""; } catch (eM) {}
rec.ondataavailable = function (e) { try { takeInfo._evts++; } catch (e2) {} if (e.data && e.data.size) chunks.push(e.data); else { try { takeInfo._emptyEvts++; } catch (e3) {} } };
try { EXPORT_BLEND = true; } catch (e2) {}
return takeInfo;
} catch (e) { return { error: "the recorder wouldn't start (" + caps + "/" + ((e && e.name) || "err") + ")" }; }
}
function playChatUrl(url) {
return new Promise(function (resolve) {
var take = null;
var done = false;
var takeError = null;
var finish = function (ok) {
if (done) return;
done = true;
try { EXPORT_BLEND = false; } catch (e4) {}
try { visemeSchedule = null; } catch (e5) {}
try { if (take && take.pump) clearInterval(take.pump); } catch (e) {}
var rec0 = (take && take.rec) || null;
var stopped = !rec0 || rec0.state !== "recording";
var go = function () { resolve({ ok: !!ok, takeError: takeError }); };
if (stopped) { go(); return; }
try { try { rec0.requestData(); } catch (eR) {} } catch (e) {}
try {
var to0 = setTimeout(go, 2500);
try { rec0.onstop = function () { try { clearTimeout(to0); } catch (eC) {} go(); }; } catch (eS) {}
try { rec0.stop(); } catch (eX) { try { clearTimeout(to0); } catch (eC2) {} go(); }
} catch (e) { go(); }
};
try {
if (typeof ensureGraph === "function") ensureGraph();
try { if (typeof actx !== "undefined" && actx && actx.state === "suspended") actx.resume(); } catch (e) {}
try { if (typeof song !== "undefined" && song && !song.paused) song.pause(); } catch (e) {}

try { lipEnv = 0; lipCeil = 0.25; } catch (e) {}

try { if (typeof hideGuidesForTake === "function") hideGuidesForTake(); } catch (e) {}
take = startChatTake();
if (take && take.error) { takeError = take.error; take = null; }
try { if (typeof takeMarkStart === "function") takeMarkStart(); } catch (eTM) {}
try { if (take) { var csl = 3000; try { if (typeof takeSliceMs === "function") csl = takeSliceMs(); } catch (eCSL) {} take.rec.start(csl); } } catch (e) { take = null; takeError = takeError || "the recorder wouldn't start"; }
chatEl._take = take;
chatEl.src = url;
chatEl.load();
chatEl.onended = function () {

var tend0 = 0;
try { tend0 = performance.now(); } catch (eT0) {}
var tendIv = setInterval(function () {
try {
if (typeof analyser !== "undefined" && analyser && typeof td !== "undefined" && td) {
analyser.getByteTimeDomainData(td);
var pkv = 0;
for (var qv = 0; qv < td.length; qv += 7) { var vv = Math.abs(td[qv] - 128) / 128; if (vv > pkv) pkv = vv; }
if (pkv > 0.03) tend0 = performance.now();
}
} catch (ePv) {}
 var tendEl = 0;
 try { tendEl = performance.now() - tend0; } catch (eEv) {}
 // 3s tail padding so the last words are never clipped
 if (tendEl > 3000) { try { clearInterval(tendIv); } catch (eCv) {} finish(true); }
 }, 150);
 setTimeout(function () { try { clearInterval(tendIv); } catch (eCx) {} finish(true); }, 7000);
};
chatEl.onerror = function () { finish(false); };
try {
setTimeout(function () {
try {
var t0 = null; try { t0 = chatEl._take; } catch (eT) {}
if (t0 && t0.rec && (!t0.chunks.length)) {
var vs = "?", as = "?";
try { vs = t0.rec.stream.getVideoTracks().map(function (t) { return t.readyState + (t.muted ? "m" : ""); }).join(",") || "none"; } catch (eV) { vs = "novid"; }
try { as = t0.rec.stream.getAudioTracks().map(function (t) { return t.readyState + (t.muted ? "m" : ""); }).join(",") || "none"; } catch (eA) { as = "noaud"; }
t0._diag = "rec:" + t0.rec.state + " v:[" + vs + "] a:[" + as + "]";
}
} catch (eW) {}
}, 2500);
} catch (e) {}

try { if (take && take.rec) take.rec.onerror = function () { takeError = "the recording broke off — partial clip"; try { finish(true); } catch (e2) {} }; } catch (e) {}
setTimeout(function () {
if (done) return;

try { if (typeof pendingVisemeText === "string" && pendingVisemeText && chatEl.duration && isFinite(chatEl.duration) && chatEl.duration > 0.5) pendingVisemeSchedule = buildVisemeSchedule(pendingVisemeText, chatEl.duration); } catch (eRb) {}
try { visemeSchedule = pendingVisemeSchedule; pendingVisemeSchedule = null; try { pendingVisemeText = null; } catch (eTx) {} } catch (e) {}
try { visemeStart = performance.now(); } catch (e2) {}
var p = chatEl.play();
if (p && p.catch) p.catch(function () { finish(false); });
}, 350);

setTimeout(function () { finish(false); }, 120000);
} catch (e) { finish(false); }
}).then(function (r) {
var ok = !!(r && r.ok);
var resError = (r && r.takeError) || null;

var previewRunning = false;
try { previewRunning = (typeof previewUntil !== "undefined" && performance.now() < previewUntil); } catch (e3) {}
if (!previewRunning) {
try { guidesHiddenForTake = false; } catch (eG) {}
}
var take = chatEl._take;
chatEl._take = null;
try { if (take && take.vtracks) for (var svi = 0; svi < take.vtracks.length; svi++) { try { take.vtracks[svi].stop(); } catch (eVs) {} } } catch (eSvs) {}
var blob = null, ext = "webm";
var rawChat = null;
if (take && take.chunks.length) {
try {
var mt = (take.rec && take.rec.mimeType) || "";
ext = (/mp4/i.test(mt)) ? "mp4" : "webm";
rawChat = new Blob(take.chunks, { type: (ext === "mp4") ? "video/mp4" : "video/webm" });
} catch (e) { rawChat = null; }
}
try { if (typeof takeMarkStop === "function") takeMarkStop(); } catch (eTMS) {}
if (rawChat && ext !== "mp4" && typeof takeWebmPatch === "function") {
var durC = 0;
try { if (typeof takeDurationMs === "function") durC = takeDurationMs(); } catch (eDC) {}
if (durC > 0) {
try { return takeWebmPatch(rawChat, durC).then(function (pb) { blob = pb || rawChat; if (!blob && !resError && take) resError = "the recorder captured nothing"; if (!blob && !resError && !ok) resError = "the voice wouldn't play"; return { ok: ok, blob: blob, ext: ext, takeError: resError }; }, function () { blob = rawChat; return { ok: ok, blob: blob, ext: ext, takeError: resError }; }); } catch (ePC) {}
}
}
blob = rawChat;
if (!blob && !resError && take) resError = "the recorder captured nothing" + " (evts:" + (take._evts || 0) + " empty:" + (take._emptyEvts || 0) + " mime:" + (take._mime || ((take.rec && take.rec.mimeType) || "?")) + (take._diag ? " " + take._diag : "") + ")";
if (!blob && !resError && !ok) resError = "the voice wouldn't play";
return { ok: ok, blob: blob, ext: ext, takeError: resError };
});
}

function wordToViseme(w) {
w = String(w || "").toLowerCase().replace(/[^a-z']/g, "");
if (!w) return "rest";
if (/^[mbp]/.test(w)) return "closed";
if (/^[fv]/.test(w)) return "rest";
var m = w.match(/[aeiouy]+/);
var v = (m && m[0][0]) || "";
if (v === "a") return "open";
if (v === "e" || v === "i" || v === "y") return "spread";
if (v === "o") return "round";
if (v === "u") return "purse";
return "rest";
}
function buildVisemeSchedule(text, duration) {
var words = String(text || "").toLowerCase().split(/\s+/).filter(Boolean);
if (!words.length || !(duration > 0)) return null;
var total = 0, i;
for (i = 0; i < words.length; i++) total += words[i].length;
if (!total) return null;
var t = 0, out = [];
for (i = 0; i < words.length; i++) {
out.push({ t: t, viseme: wordToViseme(words[i]) });
t += (words[i].length / total) * duration;
}
return out;
}

async function ttsDuration(blob, fallbackText) {
try {
if (typeof actx !== "undefined" && actx && actx.decodeAudioData) {
var adb = await actx.decodeAudioData(await blob.arrayBuffer());
if (adb && adb.duration > 0.2) return adb.duration;
}
} catch (e) {}
try {
var n = String(fallbackText || "").split(/\s+/).filter(Boolean).length;
if (n > 0) return n * 0.38;
} catch (e2) {}
return 0;
}
async function speakText(text, entry, fileName, winkAfter) {
chatNote("Voicing it… (local neural voice, lip-synced)");
try {
var cap = (typeof parrotMode !== "undefined" && parrotMode && typeof PARROT_MAX === "number") ? PARROT_MAX : 1200;
var clean = (typeof cleanSpeech === "function") ? cleanSpeech(text, cap) : String(text).slice(0, cap);
if (!clean) { chatNote("That came out empty — try different words."); return null; }
var _cvv = ""; try { _cvv = (typeof chatVoice === "function") ? chatVoice() : ""; } catch (eCv) {} try { var _mvv = (typeof geminiMenuVoice === "function") ? geminiMenuVoice(_cvv) : null; if (_mvv) { if ((typeof geminiHasKey === "function") && geminiHasKey()) { try { if (typeof geminiSetLiveOn === "function") geminiSetLiveOn(true); } catch (eL2) {} try { if (typeof geminiSetVoice === "function") geminiSetVoice(_mvv); } catch (eSv) {} } else { try { if (typeof geminiOpenKeyBox === "function") geminiOpenKeyBox({ switchCard: false }); } catch (eO) {} try { if (typeof chatNote === "function") chatNote("Gemini " + _mvv + " needs a free key — add it in the AI voice card Gemini box. Voicing this reply with Heart for now."); } catch (eN) {} _cvv = "heart"; } } } catch (eG3) {}
try { if (typeof geminiShouldUse === "function" && typeof geminiChatSpeak === "function" && geminiShouldUse()) { var _g = await geminiChatSpeak(clean, entry, fileName); if (_g && !_g.fallback) { if (winkAfter && typeof doWink === "function") { try { doWink(800); } catch (eW) {} } try { chatNote(""); } catch (eN) {} return _g; } } } catch (eG) {}
if (typeof isSystemVoice === "function" && isSystemVoice(chatVoice())) return speakSystemLive(clean, entry, fileName);
var blob = await sayWithVoice(clean, (_cvv || chatVoice()));

try {
var _vd = await ttsDuration(blob, clean);
pendingVisemeSchedule = buildVisemeSchedule(clean, _vd);
try { pendingVisemeText = clean; } catch (eTx) {}
} catch (e) { try { pendingVisemeSchedule = null; } catch (e2) {} try { pendingVisemeText = null; } catch (eTx2) {} }
var url = URL.createObjectURL(blob);
var takes = addReplyTakes(entry, String(fileName || "youmake_si_voice").replace(/\.(webm|mp4)$/i, ""), (_cvv || ((typeof chatVoice === "function") ? chatVoice() : "")));
var res = await playChatUrl(url);
try { URL.revokeObjectURL(url); } catch (e) {}
takes.ready(res.blob, res.ext, (res && res.takeError) || null);
if (!res.ok && !res.blob) { chatNote("Couldn't play that — tap again to retry."); return null; }
if (winkAfter && typeof doWink === "function") doWink(800);
chatNote("");
return res;
} catch (e) {
chatNote("⚠ Voice failed: " + ((e && e.message) || e));
return null;
}
}
async function speakSystemLive(clean, entry, fileBase) {
chatNote("Voicing it… (device voice, live only — no video clip)");
try {
var words = String(clean || "").split(/\s+/).filter(Boolean).length;
var est = Math.max(1.2, words * 0.42);
try { visemeSchedule = buildVisemeSchedule(clean, est); } catch (eV) { try { visemeSchedule = null; } catch (eV2) {} }
try { visemeStart = performance.now(); } catch (eS) {}
try { if (typeof ensureGraph === "function") ensureGraph(); } catch (eG) {}
try { if (typeof song !== "undefined" && song && !song.paused) song.pause(); } catch (eP) {}
try { sysTalking = true; } catch (eT) {}
var takes = addReplyTakes(entry, String(fileBase || "youmake_si_voice").replace(/\.(webm|mp4)$/i, ""), ((typeof chatVoice === "function") ? chatVoice() : ""));
var r = null;
try { r = await speakSystemVoice(clean, chatVoice()); } catch (eR) { r = null; }
try { sysTalking = false; } catch (eT2) {}
try { visemeSchedule = null; } catch (eV3) {}
var label = "This device voice";
try { label = (typeof sysVoiceName === "function" && sysVoiceName(chatVoice())) || label; } catch (eL) {}
if (r && r.cancelled) { try { takes.ready(null, null, "stopped"); } catch (eT3) {} chatNote(""); return r; }
try { takes.ready(null, null, (r && r.missing) ? (label + " isn't on this device — played with your default voice, no video clip") : "device voices play live only — pick a built-in voice for video clips"); } catch (eT4) {}
if (r && r.ok) chatNote("");
else chatNote("Couldn't play that — tap again to retry.");
return r;
} catch (e) {
try { sysTalking = false; } catch (eT5) {}
try { visemeSchedule = null; } catch (eV4) {}
chatNote("⚠ Voice failed: " + ((e && e.message) || e));
return null;
}
}
function buildPrompt() {

var chP = chatChar();
var hist = chatHistory.slice(-8).map(function (m) {
return (m.role === "you" ? "You: " : chP.start + " ") + m.text;
}).join("\n");
return (chP.key === "avatar" ? CHAT_PERSONA_AVATAR : CHAT_PERSONA) +
"\n\nConversation so far:\n" + (hist || "(none yet)") +
"\n\nTASK: Write " + chP.name + "'s next reply to the visitor's last message as one spoken paragraph (3-5 sentences, plain words only). Output ONLY the reply.";
}
var parrotMode = false;
var PARROT_MAX = 4000;
function syncParrotBtn() {
try {
var b = document.getElementById("chatParrotBtn");
if (!b) return;
try { if ("checked" in b) b.checked = parrotMode; } catch (eK) {}
try { b.classList.toggle("active", parrotMode); } catch (eC) {}
b.setAttribute("aria-checked", parrotMode ? "true" : "false");
try {
if (typeof chatInput !== "undefined" && chatInput) {
chatInput.maxLength = parrotMode ? PARROT_MAX : 500;
chatInput.rows = parrotMode ? 4 : 2;
chatInput.placeholder = parrotMode ? "Parrot mode — paste up to ~4000 characters, Send speaks it…" : "Chat message...";
}
} catch (eI) {}
} catch (e) {}
}
async function sendParrot(text) {
chatSendBtn.disabled = true;
chatInput.value = "";
addMsg("you", text);
var histText = (text.length > 300) ? (text.slice(0, 300) + "…") : text;
chatHistory.push({ role: "you", text: histText });
try {
chatHistory.push({ role: "bot", text: histText });
var entry = addMsg("bot", text);
await speakText(text, entry, chatFileBase("parrot"), false);
} catch (e) {
chatNote("⚠ Parrot failed: " + ((e && e.message) || e));
}
chatSendBtn.disabled = false;
try { chatInput.focus({ preventScroll: true }); } catch (e) { try { chatInput.focus(); } catch (e2) {} }
}
async function sendChat() {
if (chatSendBtn.disabled) return;
var cap = (typeof parrotMode !== "undefined" && parrotMode && typeof PARROT_MAX === "number") ? PARROT_MAX : 500;
var text = (chatInput.value || "").trim().slice(0, cap);
if (!text) { chatInput.focus(); return; }
if (parrotMode) { await sendParrot(text); return; }
if (typeof root === "undefined" || !root.generateText) {
chatNote("⚠ Chat needs the ai-text-plugin import.");
return;
}
chatSendBtn.disabled = true;
chatInput.value = "";
addMsg("you", text);
chatHistory.push({ role: "you", text: text });
chatNote(chatIsAvatar() ? "Avatar is thinking…" : "Si is thinking…");
try {

var entry = addMsg("bot", "…");
var entryBody = entry.querySelector(".txt");
var chS = chatChar();
var escStart = chS.start.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
var stripStart = new RegExp("^" + escStart + "\\s*");
var res = await root.generateText({
instruction: buildPrompt(),
startWith: chS.start,

stopSequences: ["\nYou:", "You:", "\n" + chS.start],
onChunk: function (d) {
try {
if (entryBody && d) entryBody.textContent =
String(d.fullTextSoFar || "").replace(stripStart, "").slice(0, 900) || "…";
} catch (e) {}
}
});
var raw = (res && res.generatedText !== undefined) ? res.generatedText : String(res);
var reply = String(raw).replace(stripStart, "").replace(/\n?(You|Si|Avatar):\s*$/, "").trim().slice(0, 900) || "...";
try { if (typeof sanitizePrompt === "function") { var __scr = sanitizePrompt(reply, { attire: false }); if (__scr.changed) { reply = __scr.text; chatNote("⚠️ Auto-corrected unsafe terms to meet safety guidelines."); } } } catch (eSC) {}
chatHistory.push({ role: "bot", text: reply });
if (entryBody) entryBody.textContent = reply;
await speakText(reply, entry, chatFileBase("chat"), false);
} catch (e) {
chatNote("⚠ Chat failed: " + ((e && e.message) || e));
}
chatSendBtn.disabled = false;
try { chatInput.focus({ preventScroll: true }); } catch (e) { try { chatInput.focus(); } catch (e2) {} }
}

async function preloadGreeting() {
try {
var v = chatVoice();
var clean = (typeof cleanSpeech === "function") ? cleanSpeech(GREETING_TEXT) : GREETING_TEXT;
if (greetingUrl) { try { URL.revokeObjectURL(greetingUrl); } catch (e) {} }
try { greetingBlob = await fetch(CHAT_INTRO_KORE_URL).then(function (r) { if (!r.ok) throw new Error("intro fetch " + r.status); return r.blob(); }); } catch (eStatic) { greetingBlob = await sayWithVoice(clean, v); }
try {
var _gd = await ttsDuration(greetingBlob, clean);
pendingVisemeSchedule = buildVisemeSchedule(clean, _gd);
try { pendingVisemeText = clean; } catch (eTx3) {}
} catch (e) { try { pendingVisemeSchedule = null; } catch (e2) {} try { pendingVisemeText = null; } catch (eTx4) {} }
greetingUrl = URL.createObjectURL(greetingBlob);
greetingVoice = v;
greetingReady = true;
if (chatHiBtn) chatHiBtn.disabled = false;
chatNote("Voice ready.");
} catch (e) {
chatNote("Voice box warming up failed — just send a message to retry. (" + ((e && e.message) || e) + ")");
if (chatHiBtn) chatHiBtn.disabled = false;
}
}
var sayHiBusy = false;
var greetingPlayed = false;
async function sayHi() {
if (sayHiBusy) return;
if (chatHiBtn && chatHiBtn.disabled && greetingReady && greetingVoice === chatVoice()) return;
sayHiBusy = true;
if (chatHiBtn) chatHiBtn.disabled = true;
try {
if (!greetingReady || greetingVoice !== chatVoice()) {
chatNote("Making the hello in this voice…");
await preloadGreeting();
if (!greetingReady) { if (chatHiBtn) chatHiBtn.disabled = false; sayHiBusy = false; return; }
}
var entry = addMsg("bot", GREETING_TEXT);
chatHistory.push({ role: "bot", text: GREETING_TEXT });
var takes = addReplyTakes(entry, chatFileBase("greeting"), ((typeof chatVoice === "function") ? chatVoice() : ""));
await new Promise(function (r) { setTimeout(r, 1000); });
var _introVoice = "";
try { _introVoice = (typeof chatVoice === "function") ? chatVoice() : ""; } catch (eIV) { _introVoice = ""; }
try { chatPadOverride = "gemini-kore"; } catch (eKO) {} try { if (typeof syncChatPads === "function") syncChatPads(); } catch (eKS) {}
var res = await playChatUrl(greetingUrl);
takes.ready(res.blob, res.ext, (res && res.takeError) || null);
try {
try { chatPadOverride = ""; } catch (eKO2) {}
var _cvBack = "";
try { _cvBack = (typeof chatVoice === "function") ? chatVoice() : ""; } catch (eCB) {}
if (_cvBack && _cvBack === _introVoice) {
if (_cvBack !== "heart") {
try { var _cvsB = document.getElementById("chatVoiceEl"); if (_cvsB) { _cvsB.value = "heart"; try { _cvsB.dispatchEvent(new Event("change", { bubbles: true })); } catch (eDB) {} } } catch (eSB) {}
}
try { if (typeof syncChatPads === "function") syncChatPads(); } catch (eSP) {}
try { var _cvsG = document.querySelector('#chatVoiceGrid [data-voice="heart"]'); if (_cvsG) { try { _cvsG.classList.add("gold-remind"); } catch (eGA) {} setTimeout(function () { try { _cvsG.classList.remove("gold-remind"); } catch (eGR) {} }, 2200); } } catch (eGF) {}
}
else { try { if (typeof syncChatPads === "function") syncChatPads(); } catch (eSP2) {} }
} catch (eFB) {}
greetingPlayed = true;
if (typeof doWink === "function") doWink(900);
chatNote("Now ask anything below — every built-in reply talks back, with its own video download.");
} catch (e) {
chatNote("⚠ Hello failed: " + ((e && e.message) || e));
}
if (chatHiBtn) chatHiBtn.disabled = false;
sayHiBusy = false;
}

function closeChat() {
try { stopChatAudio(); } catch (e) {}

try {
if (typeof goBack === "function") { goBack(); return; }
if (typeof panelsHome === "function") panelsHome();
else { chatPanel.hidden = true; document.body.classList.remove("chatting"); }
} catch (e) {
chatPanel.hidden = true;
try { document.body.classList.remove("chatting"); } catch (e2) {}
}

try {
var park = function () {
try {
if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
var st2 = document.getElementById("stage");
var t2 = st2.getBoundingClientRect().top + window.scrollY - 8;
window.scrollTo({ top: Math.max(0, t2), behavior: "auto" });
} catch (e) {}
};
requestAnimationFrame(park);
setTimeout(park, 200);
} catch (e) {}
}
var chatCloseBtnEl = document.getElementById("chatCloseBtn");
if (chatCloseBtnEl) chatCloseBtnEl.addEventListener("click", function () {
closeChat();
});
document.getElementById("chatToggleBtn").addEventListener("click", function () {

if (!chatPanel.hidden) { closeChat(); return; }
if (typeof showPanel === "function") showPanel("chat");
else { chatPanel.hidden = false; try { document.body.classList.add("chatting"); } catch (e) {} }

try { if (typeof chatSetMode === "function") chatSetMode(true); } catch (e) {}

try { if (typeof song !== "undefined" && song && !song.paused) song.pause(); } catch (e) {}

if (typeof parkOnPanel === "function") parkOnPanel(chatPanel);
else {
try {
var parkOpen = function () {
try {
if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
var st = document.getElementById("stage");
var sh = st.getBoundingClientRect().height;
var pt = chatPanel.getBoundingClientRect().top + window.scrollY;
window.scrollTo({ top: Math.max(0, pt - sh - 12), behavior: "auto" });
} catch (e) {}
};
requestAnimationFrame(parkOpen);
setTimeout(parkOpen, 200);
} catch (e) {}
}

try { if (!greetingPlayed) sayHi(); } catch (e) {}
});
chatSendBtn.addEventListener("click", sendChat);
try {
var chatParrotBtn = document.getElementById("chatParrotBtn");
if (chatParrotBtn) chatParrotBtn.addEventListener("change", function () {
parrotMode = !!chatParrotBtn.checked;
try { syncParrotBtn(); } catch (e) {}
chatNote(parrotMode ? "🦜 Parrot on — paste up to ~4000 characters; Send speaks your exact words with lip-sync + video, no AI reply." : "Chat back to normal — Send gets a live AI reply.");
});
syncParrotBtn();
} catch (e) {}
chatInput.addEventListener("keydown", function (e) {
if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendChat(); }
});







var chatNudgeT = 0, chatNudgeCount = 0;
function chatKeyboardH() {
var kb = 0;
try {
if (window.visualViewport) {
var vv = window.visualViewport;
kb = window.innerHeight - vv.height - (vv.offsetTop || 0);
}
} catch (e) {}
if (!(kb > 0)) kb = 0;
return kb;
}
function chatBoxAboveKeyboard() {
try {
if (!chatPanel || chatPanel.hidden) return;
if (document.activeElement !== chatInput) return;
var kb = 0;
try { kb = chatKeyboardH(); } catch (eK) { kb = 0; }
try { document.documentElement.style.setProperty("--kbH", Math.round(kb) + "px"); } catch (eV) {}
var row = null;
try { row = chatInput.closest(".msgRow") || chatInput; } catch (eR) { row = chatInput; }
var r = row.getBoundingClientRect();
var visH = window.innerHeight, visTop = 0;
try { if (window.visualViewport) { visH = window.visualViewport.height; visTop = window.visualViewport.offsetTop || 0; } } catch (eV2) {}
var want = visTop + visH - 12;
var delta = r.bottom - want;
if (delta > 0) window.scrollBy({ top: delta, behavior: "auto" });
if (chatNudgeCount < 3 && document.activeElement === chatInput) {
chatNudgeCount++;
try { clearTimeout(chatNudgeT); } catch (eC3) {}
chatNudgeT = setTimeout(chatBoxAboveKeyboard, 220);
}
} catch (e) {}
}
function chatNudgeSoon(ms) {
try { clearTimeout(chatNudgeT); } catch (eC) {}
chatNudgeCount = 0;
chatNudgeT = setTimeout(chatBoxAboveKeyboard, ms);
}
chatInput.addEventListener("focus", function () { chatNudgeSoon(350); });
chatInput.addEventListener("blur", function () { try { clearTimeout(chatNudgeT); } catch (eC4) {} try { document.documentElement.style.removeProperty("--kbH"); } catch (eV3) {} });
if (window.visualViewport) {
window.visualViewport.addEventListener("resize", function () {
try { if (chatPanel && !chatPanel.hidden && document.activeElement === chatInput) chatNudgeSoon(120); } catch (e) {}
});
}
if (chatHiBtn) chatHiBtn.addEventListener("click", sayHi);
chatStopBtn.addEventListener("click", stopChatAudio);
var chatPlayBtn = document.getElementById("chatPlayBtn");
if (chatPlayBtn) chatPlayBtn.addEventListener("click", function () {
try {
if (typeof toggleTrackPlay === "function") { toggleTrackPlay({ anchor: chatPlayBtn }); return; }
var hasTrack = (typeof customAudioUrl !== "undefined" && customAudioUrl) ||
(typeof song !== "undefined" && song && song.getAttribute("src"));
if (!hasTrack) { try { if (typeof customAudioInput !== "undefined" && customAudioInput) customAudioInput.click(); } catch (eN) {} return; }
if (song.paused) { if (typeof playSong === "function") playSong(); }
else song.pause();
} catch (e) {}
});
var chatAudioBtn = document.getElementById("chatAudioBtn");
if (chatAudioBtn) chatAudioBtn.addEventListener("click", function () {
try { if (typeof customAudioInput !== "undefined" && customAudioInput) customAudioInput.click(); } catch (e) {}
});
var chatVoiceBtn = document.getElementById("chatVoiceBtn");
if (chatVoiceBtn) chatVoiceBtn.addEventListener("click", function () {
try {
var p = document.getElementById("aiVoicePanel");
if (typeof showPanel === "function" && p) { showPanel("aiVoice"); if (typeof parkOnPanel === "function") parkOnPanel(p); }
else if (p) p.hidden = false;
} catch (e) {}
});

var chatTitleEl = document.getElementById("chatTitle");
var chatDescEl = document.getElementById("chatDesc");
var chatAvatarBtn = document.getElementById("chatAvatarBtn");
var chatMascotBtn = document.getElementById("chatMascotBtn");
function syncChatWho() {
var av = false;
try { av = chatIsAvatar(); } catch (e) {}
try {
if (chatAvatarBtn) chatAvatarBtn.classList.toggle("active", av);
if (chatMascotBtn) chatMascotBtn.classList.toggle("active", !av);
if (chatTitleEl) chatTitleEl.textContent = av ? "Chat with Avatar" : "Chat with Si";
if (chatDescEl) chatDescEl.textContent = av
? "The Avatar (your living photo) talks back out loud — say hi, then ask anything, or paste another bot's words for a live answer. If you like a reply, download its video."
: "Si (by artist DroidShane) talks back out loud — say hi, then ask anything, or paste another bot's words and it'll answer live. If you like a reply, download its video.";
if (typeof chatInput !== "undefined" && chatInput) chatInput.placeholder = "Chat message...";
} catch (e) {}
}

function installChatPhoto(dataUrl, isAi) {
var __seed = null;
try { if (typeof snapshotMascotPool === "function") snapshotMascotPool(); } catch (ePool) {}
try {
if (!isAi) {
var __sl0 = (typeof collectMorphs === "function") ? collectMorphs() : null;
var __sp0 = false;
try { __sp0 = (typeof isPristineDefaultLayout === "function") ? isPristineDefaultLayout(__sl0) : false; } catch (eP0) {}
if (__sl0 && __sl0.length && !__sp0) __seed = __sl0;
}
} catch (eS0) { __seed = null; }
try { if (typeof customImgUrl !== "undefined" && customImgUrl) customImgUrl = releaseUrl(customImgUrl); } catch (e) {}
try { if (typeof releasePoseSet === "function") releasePoseSet(); } catch (e) {}
try { customImgUrl = dataUrl; } catch (e) {}
try { customMode = true; } catch (e) {}
try { if (typeof stashPhotoDataUrl === "function") stashPhotoDataUrl(dataUrl, isAi ? "AI picture" : "Photo"); } catch (eS) {}
try { if (typeof setPhotoSource === "function") setPhotoSource("user"); } catch (e) {}
try { if (isAi) { aiPicPending = false; aiPicMode = true; } } catch (e) {}
try { ready = false; } catch (e) {}
try { robot.src = dataUrl; } catch (e) {}
try {
if (__seed && __seed.length && typeof applyMorphs === "function") applyMorphs(__seed);
else if (typeof applyFreshAvatarMorphs === "function") applyFreshAvatarMorphs();
else if (typeof resetMorphs === "function") resetMorphs();
} catch (eM0) {}
try { selectedMorph = -1; } catch (e) {}
try { if (typeof markSelectedMorph === "function") markSelectedMorph(); } catch (e) {}
try { if (typeof setOpenMorph === "function") setOpenMorph(-1); } catch (e) {}
try { if (typeof syncTrackUI === "function") syncTrackUI(); } catch (e) {}
try { if (typeof syncTransportUI === "function") syncTransportUI(); } catch (e) {}
try { if (typeof syncModeToggle === "function") syncModeToggle(); } catch (e) {}
try { if (typeof sessSet === "function") sessSet("imgUsed", "1"); } catch (e) {}
}
function ensurePendingPhotoForChat() {
try {
if (typeof aiPicFresh === "undefined" || !aiPicFresh) return;
if (typeof aiPicDataUrl === "undefined" || !aiPicDataUrl) return;
aiPicFresh = false;
installChatPhoto(aiPicDataUrl, true);
} catch (e) {}
}
function chatSetMode(toAvatar) {
try { if (!!toAvatar) ensurePendingPhotoForChat(); } catch (e) {}
try { if (typeof touchMode === "function") touchMode(); } catch (e) {}
try {
if (typeof setAvatarMode === "function") setAvatarMode(!!toAvatar, { keepPanel: true });
else { try { avatarMode = !!toAvatar; } catch (e2) {} }
} catch (e) {}
try { if (typeof showPanel === "function") showPanel("chat"); } catch (e) {}
try { if (typeof syncModeToggle === "function") syncModeToggle(); } catch (e) {}
try { syncChatWho(); } catch (e) {}
try { if (typeof parkOnPanel === "function" && chatPanel && !chatPanel.hidden) parkOnPanel(chatPanel, true); } catch (e) {}
}
if (chatAvatarBtn) chatAvatarBtn.addEventListener("click", function () { chatSetMode(true); });
if (chatMascotBtn) chatMascotBtn.addEventListener("click", function () { chatSetMode(false); });

var chatEditBtn = document.getElementById("chatEditBtn");
if (chatEditBtn) chatEditBtn.addEventListener("click", function () {
try {
if (typeof showPanel === "function") { showPanel("cal"); if (typeof parkOnPanel === "function") parkOnPanel(document.getElementById("calPanel")); }
else { var c = document.getElementById("calPanel"); if (c) c.hidden = false; }
} catch (e) {}
});

var chatUploadBtn = document.getElementById("chatUploadBtn");
if (chatUploadBtn) chatUploadBtn.addEventListener("click", function () {
try { document.getElementById("customImageInput").click(); } catch (e) {}
});
var chatAiBtn = document.getElementById("chatAiBtn");
if (chatAiBtn) chatAiBtn.addEventListener("click", function () {
try { aiPicChatReturn = true; } catch (e) {}
try {
var p = document.getElementById("aiPicPanel");
if (typeof showPanel === "function" && p) { showPanel("aiPic"); if (typeof parkOnPanel === "function") parkOnPanel(p); }
else if (p) p.hidden = false;
} catch (e) {}
try { if (typeof syncPicChatRow === "function") syncPicChatRow(); } catch (e) {}
});
var chatMakeBtn = document.getElementById("chatMakeBtn");
var chatMakeBusy = false;
if (chatMakeBtn) chatMakeBtn.addEventListener("click", async function () {
if (chatMakeBusy) return;
if (typeof root === "undefined" || !root.generateImage) { chatNote("⚠ Picture maker isn't loaded (text-to-image-plugin import missing)."); return; }

var raw = "";
try { raw = ((document.getElementById("chatPicInput") || {}).value || "").trim().slice(0, 8000); } catch (e) {}
if (raw) {
try {
var ap = document.getElementById("aiPicInput");
if (ap && !ap.value) ap.value = raw;
} catch (e) {}
try { if (typeof sessSet === "function") { sessSet("chatPicInput", raw); sessSet("aiPicInput", raw); } } catch (e) {}
} else {
try { raw = ((document.getElementById("aiPicInput") || {}).value || "").trim().slice(0, 8000); } catch (e) {}
}
if (!raw) raw = "beautiful avatar portrait, front facing, centered face";
try {
if ((typeof PIC_TOKEN_UNLOCKED === "undefined" || !PIC_TOKEN_UNLOCKED) && typeof trimToTokens === "function" && typeof PIC_TOKEN_BUDGET !== "undefined") {
var fit = trimToTokens(raw, PIC_TOKEN_BUDGET);
raw = fit.text;
if (fit.trimmed) {
try {
var cp = document.getElementById("chatPicInput");
if (cp && cp.value) { cp.value = raw; syncChatPicTok(); }
} catch (e) {}
}
}
} catch (e) {}
var fullPrompt = raw;
try {
if (typeof fluxBuild === "function") {
var isPol = (typeof isFluxBuilt === "function") ? isFluxBuilt(raw) : (raw.toLowerCase().lastIndexOf("85mm film grade") === raw.length - "85mm film grade".length);
fullPrompt = isPol ? raw : ("front-facing portrait photo, centered face, plain background, " + raw);
} else fullPrompt = "front-facing portrait photo, centered face, plain background, " + raw;
} catch (e) { fullPrompt = "front-facing portrait photo, centered face, plain background, " + raw; }
try {
if ((typeof PIC_TOKEN_UNLOCKED === "undefined" || !PIC_TOKEN_UNLOCKED) && typeof trimToTokens === "function" && typeof PIC_TOKEN_TOTAL !== "undefined") fullPrompt = trimToTokens(fullPrompt, PIC_TOKEN_TOTAL).text;
} catch (e) {}
chatMakeBusy = true;
chatMakeBtn.disabled = true;
var old = chatMakeBtn.textContent;
chatMakeBtn.textContent = "🖼️ dreaming…";
try {
chatNote("Dreaming up another picture… (takes a few seconds)");
try { if (typeof sanitizePrompt === "function") { var __scm = sanitizePrompt(fullPrompt); fullPrompt = __scm.text; if (__scm.changed) chatNote("⚠️ Auto-corrected unsafe terms to meet safety guidelines."); } } catch (eSCm) {}
var res = await root.generateImage({
prompt: fullPrompt,
resolution: "512x512",
guidanceScale: 30,
seed: -1,
negativePrompt: "blurry, text, watermark, scary, horror, deformed"
});
var url = res && res.dataUrl;
if (!url) throw new Error("empty result");
try { aiPicDataUrl = url; aiPicFresh = false; } catch (e) {}
try { if (typeof sessSet === "function") { sessSet("img", url); sessSet("imgUsed", "1"); } } catch (e) {}
try {
var img = document.getElementById("aiPicEl");
if (img) { img.src = url; img.hidden = false; }
var use = document.getElementById("aiUsePicBtn");
if (use) use.hidden = true;
} catch (e) {}
try { installChatPhoto(url, true); } catch (e) {}
try { chatSetMode(true); } catch (e) {}
chatNote("New face on — say hi and it talks back with its own video download.");
} catch (e) {
chatNote("⚠ Picture failed: " + ((e && e.message) || e));
}
chatMakeBusy = false;
chatMakeBtn.disabled = false;
chatMakeBtn.textContent = old;
});

var chatPolishBtn = document.getElementById("chatPolishBtn");
var chatPolishBusy = false;
if (chatPolishBtn) chatPolishBtn.addEventListener("click", async function () {
if (chatPolishBusy) return;
var input = document.getElementById("chatPicInput");
if (!input) return;
var raw = "";
try { raw = (typeof fluxSplitMain === "function") ? fluxSplitMain(input.value || "") : String(input.value || "").trim(); } catch (e) { raw = String(input.value || "").trim(); }
if (!raw) { chatNote("Type a face idea above first — then Polish will rewrite it."); return; }

if (typeof root === "undefined" || !root.generateText) {
try {
input.value = fluxBuild(raw, fluxLocalRehash(raw)).slice(0, 2000);
try { if (typeof sanitizePrompt === "function") { var __scl = sanitizePrompt(input.value); if (__scl.changed) { input.value = __scl.text; chatNote("⚠️ Auto-corrected unsafe terms to meet safety guidelines."); } } } catch (eSCl) {}
try { syncChatPicTok(); } catch (e) {}
try {
var ap = document.getElementById("aiPicInput");
if (ap && !ap.value) { ap.value = input.value; try { if (typeof syncAiPicTok === "function") syncAiPicTok(); } catch (e2) {} }
} catch (e) {}
chatNote("Polished locally (AI writer unavailable) — edit freely, then FLUX™ AI Gen.");
} catch (e) { chatNote("⚠ Polish failed: " + ((e && e.message) || e)); }
return;
}
chatPolishBusy = true;
chatPolishBtn.disabled = true;
if (chatMakeBtn) chatMakeBtn.disabled = true;
var old = chatPolishBtn.textContent;
try {
chatPolishBtn.textContent = "✨ polishing 1/2…";
chatNote("Polishing… pass 1/2 (main scene)");
var mainRes = await root.generateText({
instruction: "Rewrite the user's idea as ONE clear front-facing portrait/scene description for a text-to-image model. Comma-separated visual details only, no quotation marks, no prefix, no parentheses, no trailing period. Keep faces front-facing and centered when a person/character is present. USER IDEA: " + raw.slice(0, 500)
});
var main = "";
try { main = fluxSplitMain(String(mainRes).trim()); } catch (e) { main = String(mainRes).trim(); }
if (!main) main = raw;
chatPolishBtn.textContent = "✨ polishing 2/2…";
chatNote("Polishing… pass 2/2 (synonym rehash)");
var rehashRes = await root.generateText({
instruction: "Rephrase this image description using DIFFERENT synonyms with the SAME meaning, same comma-separated style, same subjects and details, no new objects, no quotation marks, no parentheses, no trailing period. DESCRIPTION: " + main.slice(0, 800)
});
var rehash = "";
try { rehash = fluxStrip(String(rehashRes).trim()) || fluxLocalRehash(main); } catch (e) { rehash = fluxLocalRehash(main); }
input.value = fluxBuild(main, rehash).slice(0, 2000);
try { if (typeof sanitizePrompt === "function") { var __scp = sanitizePrompt(input.value); if (__scp.changed) { input.value = __scp.text; chatNote("⚠️ Auto-corrected unsafe terms to meet safety guidelines."); } } } catch (eSCp) {}
try { syncChatPicTok(); } catch (e) {}
try {
var ap2 = document.getElementById("aiPicInput");
if (ap2 && !ap2.value) { ap2.value = input.value; try { if (typeof sessSet === "function") sessSet("aiPicInput", input.value); } catch (e2) {} try { if (typeof syncAiPicTok === "function") syncAiPicTok(); } catch (e2) {} }
} catch (e) {}
try { if (typeof sessSet === "function") sessSet("chatPicInput", input.value); } catch (e) {}
chatNote("");
} catch (e) { chatNote("⚠ Polish failed: " + ((e && e.message) || e) + " — kept your text as-is."); }
chatPolishBusy = false;
chatPolishBtn.disabled = false;
if (chatMakeBtn && !chatMakeBusy) chatMakeBtn.disabled = false;
chatPolishBtn.textContent = old;
});

function syncChatPicTok() {
try {
var el = document.getElementById("chatPicInput"), out = document.getElementById("chatPicTokNote");
if (!el || !out) return;
var n = (typeof approxTokens === "function") ? approxTokens(el.value || "") : Math.ceil((el.value || "").length / 4);
out.textContent = "≈" + n + " tokens." + (n > 1024 ? " Past the model's ~1024 read." : "");
} catch (e) {}
}
(function () {
try {
var el = document.getElementById("chatPicInput");
if (el) el.addEventListener("input", function () {
syncChatPicTok();
try { if (typeof sessSet === "function") sessSet("chatPicInput", el.value); } catch (e) {}
});
syncChatPicTok();
} catch (e) {}
})();
try { syncChatWho(); } catch (e) {}

preloadGreeting();

(function () { try {
  var grid = document.getElementById("chatVoiceGrid");
  if (grid && !grid.dataset.padWired) { grid.dataset.padWired = "1"; grid.addEventListener("click", function (ev) { try { var b = ev.target && ev.target.closest ? ev.target.closest(".daw-pad") : null; if (!b || !grid.contains(b)) return; var v = b.getAttribute("data-voice"); if (!v) return; if (typeof chatPadPick === "function") chatPadPick(v); } catch (e) {} }); }
  var mb = document.getElementById("chatMissingBtn");
  if (mb && !mb.dataset.flipWired) { mb.dataset.flipWired = "1"; mb.addEventListener("click", function () { try { if (typeof setFlip === "function") setFlip("chatVoiceFlip", true); } catch (e) {} try { var f = document.getElementById("chatVoiceFlip"); if (f) f.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e2) {} }); }
  var bb = document.getElementById("chatPadsBackBtn");
  if (bb && !bb.dataset.flipWired) { bb.dataset.flipWired = "1"; bb.addEventListener("click", function () { try { if (typeof setFlip === "function") setFlip("chatVoiceFlip", false); } catch (e) {} }); }
} catch (e) {} })();
(function () { try { var vid = document.getElementById("geminiDemoVid"); var bF = document.getElementById("geminiDemoF"); var bM = document.getElementById("geminiDemoM"); var dl = document.getElementById("geminiDemoDlBtn"); if (!vid || !bF || !bM || !dl) return; var pick = function (v) { try { if (typeof geminiDemoSetVoice === "function") geminiDemoSetVoice(v); var src = (typeof geminiDemoVid === "function") ? geminiDemoVid(v) : ((v === "Puck") ? ((window.SINFINITE_BASE||"")+"src/assets/video/sinfinite-intro-male.mp4") : ((window.SINFINITE_BASE||"")+"src/assets/video/sinfinite-intro-female.mp4")); try { vid.pause(); } catch (eP) {} vid.src = src; try { vid.load(); } catch (eL) {} try { var pp = vid.play(); if (pp && pp.catch) pp.catch(function () {}); } catch (ePl) {} if (v === "Puck") { bM.classList.add("active"); try { bM.setAttribute("aria-selected", "true"); } catch (eA) {} bF.classList.remove("active"); try { bF.setAttribute("aria-selected", "false"); } catch (eA2) {} } else { bF.classList.add("active"); try { bF.setAttribute("aria-selected", "true"); } catch (eA3) {} bM.classList.remove("active"); try { bM.setAttribute("aria-selected", "false"); } catch (eA4) {} } } catch (e) {} }; bF.addEventListener("click", function () { pick("Aoede"); }); bM.addEventListener("click", function () { pick("Puck"); }); dl.addEventListener("click", function () { try { var v = "Aoede"; try { v = (typeof geminiDemoVoice === "function") ? geminiDemoVoice() : "Aoede"; } catch (eV) {} var src2 = (typeof geminiDemoVid === "function") ? geminiDemoVid(v) : ((window.SINFINITE_BASE||"")+"src/assets/video/sinfinite-intro-female.mp4"); var _dslug = "gemini-aoede"; try { _dslug = (typeof getActiveVoiceSlug === "function") ? getActiveVoiceSlug("gemini-" + String(v || "Aoede").toLowerCase()) : ("gemini-" + String(v || "Aoede").toLowerCase()); } catch (eDS) { _dslug = "gemini-" + String(v || "Aoede").toLowerCase(); } var name = (v === "Puck") ? ("sinfinite-intro-" + _dslug + "-male.mp4") : ("sinfinite-intro-" + _dslug + "-female.mp4"); dl.disabled = true; var restore = function () { try { dl.disabled = false; } catch (eR) {} }; fetch(src2).then(function (r) { if (!r || !r.ok) throw 0; return r.blob(); }).then(function (bl) { try { var url = URL.createObjectURL(bl); var a = document.createElement("a"); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { try { URL.revokeObjectURL(url); } catch (eU) {} }, 4000); } catch (eD) {} restore(); }, function () { restore(); }).catch(function () { restore(); }); } catch (e) { try { dl.disabled = false; } catch (e2) {} } }); } catch (e) {} })();

