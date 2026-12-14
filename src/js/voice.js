var PARADEE_URL = "https://user.uploads.dev/file/91f283a1bf1d6e318062d04ca4ef3cc6.js";
var PARADEE_LAME_URL = "https://user.uploads.dev/file/1c08172d7ec824a1143633a4e8a2fea6.js";
var paradeePromise = null, aiVoiceBlob = null, aiVoiceUrl = null, aiPicDataUrl = null, aiVoiceUnsaved = false, aiVoiceSlug = "";

var aiPicFresh = false;
var aiPicChatReturn = false;
var aiPicFromStop = false;
var aiRemakeFrameIdx = -1;

function aiVoiceNote(t) {
var el = document.getElementById("aiVoiceStatus");
if (!el) return;
if (!t) { el.hidden = true; el.textContent = ""; }
else { el.hidden = false; el.textContent = t; }
}
function aiPicNote(t) {
var el = document.getElementById("aiPicStatus");
if (!el) return;
if (!t) { el.hidden = true; el.textContent = ""; }
else { el.hidden = false; el.textContent = t; }
}
var aiPicCountTimer = null, aiPicCountSec = 0, aiPicCountOv = null;
function aiPicCountStart() {
try {
var img = document.getElementById("aiPicEl");
if (!img || img.hidden) return;
img.style.opacity = "0.35";
var card = img.parentElement;
if (card) { try { if (getComputedStyle(card).position === "static") card.style.position = "relative"; } catch (eP) {} }
aiPicCountOv = document.createElement("div");
aiPicCountOv.style.cssText = "position:absolute;left:" + img.offsetLeft + "px;top:" + img.offsetTop + "px;width:" + img.offsetWidth + "px;height:" + img.offsetHeight + "px;display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:800;color:#fff;text-shadow:0 2px 12px #000;pointer-events:none;z-index:5;";
aiPicCountSec = 0;
aiPicCountOv.textContent = "⏳ 0s";
card.appendChild(aiPicCountOv);
aiPicCountTimer = setInterval(function () {
aiPicCountSec++;
try { if (aiPicCountOv) aiPicCountOv.textContent = "⏳ " + aiPicCountSec + "s"; } catch (e) {}
}, 1000);
} catch (e) {}
}
function aiPicCountStop() {
try { if (aiPicCountTimer) clearInterval(aiPicCountTimer); } catch (e) {}
aiPicCountTimer = null;
try { if (aiPicCountOv && aiPicCountOv.parentElement) aiPicCountOv.parentElement.removeChild(aiPicCountOv); } catch (e) {}
aiPicCountOv = null;
try { var img = document.getElementById("aiPicEl"); if (img) img.style.opacity = ""; } catch (e) {}
}

function aiPicJumpToBottom(instant) {
try {
var panel = document.getElementById("aiPicPanel");
if (!panel || panel.hidden) return;
var useBtn = document.getElementById("aiUsePicBtn");
var img = document.getElementById("aiPicEl");
var status = document.getElementById("aiPicStatus");
var anchor = null;
if (useBtn && !useBtn.hidden) anchor = useBtn;
else if (img && !img.hidden) anchor = img;
else if (status && !status.hidden) anchor = status;
var mode = instant ? "auto" : "smooth";
if (anchor) {
try { anchor.scrollIntoView({ block: "end", inline: "nearest", behavior: mode }); } catch (e) { anchor.scrollIntoView(false); }

try { window.scrollBy({ top: 24, behavior: mode }); } catch (e) { window.scrollBy(0, 24); }

setTimeout(function () {
try { anchor.scrollIntoView({ block: "end", inline: "nearest" }); window.scrollBy(0, 24); } catch (e2) {}
}, 350);
} else {
var card = panel.querySelector(".card") || panel;
var bottom = card.getBoundingClientRect().bottom + window.scrollY;
var top = Math.max(0, bottom - window.innerHeight + 16);
try { window.scrollTo({ top: top, behavior: mode }); } catch (e) { window.scrollTo(0, top); }
setTimeout(function () {
try {
var b2 = card.getBoundingClientRect().bottom + window.scrollY;
window.scrollTo(0, Math.max(0, b2 - window.innerHeight + 16));
} catch (e2) {}
}, 350);
}
} catch (e) {}
}

document.getElementById("aiVoiceToggleBtn").addEventListener("click", function () {
var p = document.getElementById("aiVoicePanel");
if (!p.hidden) {

try { if (typeof goBack === "function") { goBack(); return; } } catch (e) {}
if (typeof panelsHome === "function") { panelsHome(); return; }
}
if (typeof showPanel === "function") { showPanel("aiVoice"); parkOnPanel(p); return; }
if (typeof showPanel === "function") { showPanel("aiVoice"); parkOnPanel(p); return; }
p.hidden = !p.hidden;
if (!p.hidden) p.scrollIntoView({ block: "start" });
});

(function () { var m = document.getElementById("aiVoiceMainBtn"); if (!m) return; m.addEventListener("click", function () { try { var t = document.getElementById("aiVoiceToggleBtn"); if (t) t.click(); } catch (e) {} }); })();
(function () {
var vp = document.getElementById("voicePlayBtn");
if (vp) vp.addEventListener("click", function () {
try {
try { hideVoicePop(); } catch (eH0) {}
if (typeof toggleTrackPlay === "function") { toggleTrackPlay({ anchor: vp }); return; }
var playing = false;
try { playing = (typeof song !== "undefined" && song && !song.paused); } catch (eP) {}
if (playing) { try { song.pause(); } catch (eS) {} return; }
var hasTrack = false;
try { hasTrack = (typeof trackHasAir === "function") ? trackHasAir() : !!((typeof customAudioUrl !== "undefined" && customAudioUrl) || (typeof song !== "undefined" && song && song.getAttribute("src"))); } catch (eH2) {}
if (hasTrack) { try { if (typeof playSong === "function") playSong(); } catch (eP2) {} return; }
try { if (typeof customAudioInput !== "undefined" && customAudioInput) customAudioInput.click(); } catch (eSP) {}
} catch (e) {}
});
var va = document.getElementById("voiceAudioBtn");
if (va) va.addEventListener("click", function () {
try { hideVoicePop(); } catch (e) {}
try { if (typeof customAudioInput !== "undefined" && customAudioInput) customAudioInput.click(); } catch (e2) {}
});
var vl = document.getElementById("voicePopLoad");
if (vl) vl.addEventListener("click", function () {
try { hideVoicePop(); } catch (e) {}
try { if (typeof customAudioInput !== "undefined" && customAudioInput) customAudioInput.click(); } catch (e2) {}
});
var vpp = document.getElementById("voicePopPlay");
if (vpp) vpp.addEventListener("click", function () {
try {
if (vpp.disabled) return;
try { hideVoicePop(); } catch (e) {}
if (typeof song !== "undefined" && song && song.paused && typeof playSong === "function") playSong();
} catch (e) {}
});
var vx = document.getElementById("voicePopX");
if (vx) vx.addEventListener("click", function () { try { hideVoicePop(); } catch (e) {} });
})();
function showVoicePop() {
try {
var p = document.getElementById("voicePop");
if (!p) return;
var hasTrack = false;
try { hasTrack = (typeof trackHasAir === "function") ? trackHasAir() : !!((typeof song !== "undefined" && song && song.getAttribute("src"))); } catch (eH) {}
var pp = document.getElementById("voicePopPlay");
if (pp) { pp.disabled = !hasTrack; pp.title = hasTrack ? "Play the current track" : "Play is unavailable until a track is loaded"; }
p.hidden = false;
} catch (e) {}
}
function hideVoicePop() {
try { var p = document.getElementById("voicePop"); if (p) p.hidden = true; } catch (e) {}
}
document.getElementById("aiPicToggleBtn").addEventListener("click", function () {
var p = document.getElementById("aiPicPanel");
if (!p.hidden) {
try { if (typeof goBack === "function") { goBack(); return; } } catch (e) {}
if (typeof panelsHome === "function") { panelsHome(); return; }
}
if (typeof showPanel === "function") { showPanel("aiPic"); parkOnPanel(p); return; }
p.hidden = !p.hidden;
if (!p.hidden) p.scrollIntoView({ block: "start" });
});

document.getElementById("aiScriptBtn").addEventListener("click", async function () {
var btn = this;
if (btn.disabled) return;
if (typeof root === "undefined" || !root.generateText) { aiVoiceNote("⚠ Script writer isn't loaded (ai-text-plugin import missing). You can still type your own words above."); return; }
var topic = (document.getElementById("aiTopicInput").value || "saying hello to the audience").trim().slice(0, 500);
var box = document.getElementById("aiScriptEl");
btn.disabled = true;
var old = btn.textContent;
btn.textContent = "✍️ writing…";
box.value = "";
try {
var res = await root.generateText({
instruction: "You write short spoken lines for a lip-sync avatar. Plain words only — they will be read aloud by a speech synthesizer.\nTASK (do exactly this, nothing else): Write exactly 4 short spoken lines about: " + topic + ". One line per line, no numbering, no quotes, no stage directions, no emojis.",
onChunk: function (d) { box.value = String(d.fullTextSoFar).trim(); }
});
var __sw = String(res).trim();
try { if (typeof sanitizePrompt === "function") { var __swr = sanitizePrompt(__sw, { attire: false }); __sw = __swr.text; if (__swr.changed) aiVoiceNote("⚠️ Auto-corrected unsafe terms to meet safety guidelines."); } } catch (eSW) {}
box.value = __sw;
} catch (e) { aiVoiceNote("⚠ Script failed: " + ((e && e.message) || e)); }
btn.disabled = false;
btn.textContent = old;
});

function cleanSpeech(t, max) {
var lim = (+max > 0) ? Math.floor(+max) : 1200;
return String(t || "").split("\n").map(function (ln) {
return ln.replace(/^\s*(?:[\d]+[.)\]]|[-*#>•–—])\s+/, "").replace(/[*_`#]/g, "").replace(/https?:\S+/g, "").trim();
}).filter(Boolean).join("\n").slice(0, lim);
}
function ensureParadee() {
if (!paradeePromise) {
paradeePromise = import(PARADEE_URL).then(function (m) { return m.createParadee({ urls: { lame: PARADEE_LAME_URL } }); })
.catch(function (e) { paradeePromise = null; throw e; });
}
return paradeePromise;
}
var aiVoiceExt = "mp3";
var VOICE_TAIL_SEC = 3;
function voiceTailWavBlob(samples, sr) {
try {
var n = samples.length;
var wav = new ArrayBuffer(44 + n * 2);
var dv = new DataView(wav);
var ws4 = function (o, s) { for (var q = 0; q < 4; q++) dv.setUint8(o + q, s.charCodeAt(q)); };
ws4(0, "RIFF"); dv.setUint32(4, 36 + n * 2, true); ws4(8, "WAVE"); ws4(12, "fmt ");
dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
dv.setUint32(24, sr, true); dv.setUint32(28, sr * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true);
ws4(36, "data"); dv.setUint32(40, n * 2, true);
for (var j = 0; j < n; j++) { var v = Math.round(samples[j] * 32767); if (v > 32767) v = 32767; else if (v < -32768) v = -32768; dv.setInt16(44 + j * 2, v, true); }
return new Blob([wav], { type: "audio/wav" });
} catch (e) { return null; }
}
function padVoiceBlobTail(blob, extHint) {
return new Promise(function (resolve) {
try {
if (!blob || blob._tailPadded) { resolve(null); return; }
var TAIL = (typeof VOICE_TAIL_SEC === "number" && VOICE_TAIL_SEC > 0) ? VOICE_TAIL_SEC : 3;
var done = function (out) { resolve(out || null); };
var abP = null;
try { abP = blob.arrayBuffer(); } catch (eA) { resolve(null); return; }
if (abP && abP.then) abP.then(function (ab) { decode(ab); }, function () { resolve(null); });
else decode(abP);
function decode(ab) {
try {
if (!ab || !ab.byteLength) { resolve(null); return; }
var AC = window.AudioContext || window.webkitAudioContext;
if (!AC) { resolve(null); return; }
var tmp = null;
try { tmp = new AC(); } catch (eN) { resolve(null); return; }
var finishTmp = function () { try { if (tmp && tmp.close) { var _p = null; try { _p = tmp.close(); } catch (eCC) { return; } if (_p && _p.catch) _p.catch(function () {}); } } catch (eC) {} };
var bufDone = false;
var onBuf = function (buf) {
try {
if (bufDone) return; bufDone = true;
if (!buf || !(buf.length > 0)) { finishTmp(); resolve(null); return; }
var sr = buf.sampleRate || 24000;
var chs = buf.numberOfChannels || 1;
var len = buf.length;
var mono = new Float32Array(len);
try {
if (chs === 1) { mono.set(buf.getChannelData(0)); }
else { for (var c = 0; c < chs; c++) { var d = buf.getChannelData(c); for (var i = 0; i < len; i++) mono[i] += d[i] / chs; } }
} catch (eM) { try { mono.set(buf.getChannelData(0)); } catch (eM2) { finishTmp(); resolve(null); return; } }
var tailN = Math.floor(sr * TAIL);
var out = new Float32Array(len + tailN);
out.set(mono, 0);
finishTmp();
var wantMp3 = (String(extHint || "").toLowerCase() === "mp3");
if (!wantMp3) { var w = null; try { w = voiceTailWavBlob(out, sr); } catch (eW) { w = null; } if (w) { try { w._tailPadded = true; } catch (eF) {} } done(w); return; }
var wav = null;
try { wav = voiceTailWavBlob(out, sr); } catch (eW2) { wav = null; }
if (!wav) { done(null); return; }
try {
if (typeof geminiWavToMp3Blob === "function") {
geminiWavToMp3Blob(wav).then(function (mp3) {
if (mp3 && mp3.size > 1000) { try { mp3._tailPadded = true; } catch (eF2) {} done(mp3); }
else { try { wav._tailPadded = true; } catch (eF3) {} done(wav); }
}, function () { try { wav._tailPadded = true; } catch (eF4) {} done(wav); });
} else { try { wav._tailPadded = true; } catch (eF5) {} done(wav); }
} catch (eE) { try { wav._tailPadded = true; } catch (eF6) {} done(wav); }
} catch (eB) { try { finishTmp(); } catch (eC2) {} resolve(null); }
};
try {
var pr = tmp.decodeAudioData(ab.slice(0), onBuf, function () { try { finishTmp(); } catch (eC3) {} resolve(null); });
if (pr && pr.then) pr.then(onBuf, function () { try { finishTmp(); } catch (eC4) {} resolve(null); });
} catch (eD) { try { finishTmp(); } catch (eC5) {} resolve(null); }
} catch (eDec) { resolve(null); }
}
} catch (e) { resolve(null); }
});
}
var samPromise = null;
function ensureSam() {
if (samPromise) return samPromise;
samPromise = import("https://cdn.jsdelivr.net/npm/sam-js@0.3.1/dist/samjs.esm.min.js").then(function (m) { return m.default || m.SamJs || m; }).catch(function (e1) {
return import("https://esm.sh/sam-js@0.3.1").then(function (m2) { return m2.default || m2.SamJs || m2; }).catch(function (e2) { samPromise = null; throw e2; });
});
return samPromise;
}
function samWavBlob(samples, sr) {
var n = samples.length, peak = 0, i;
for (i = 0; i < n; i++) { var a = samples[i] < 0 ? -samples[i] : samples[i]; if (a > peak) peak = a; }
var g = (peak > 0.01) ? (0.89 / peak) : 1;
var fade = Math.min(n >> 2, Math.floor(sr * 0.005));
for (i = 0; i < fade; i++) { var k = i / fade; samples[i] *= k; samples[n - 1 - i] *= k; }
var wav = new ArrayBuffer(44 + n * 2);
var dv = new DataView(wav);
var ws4 = function (o, s) { for (var q = 0; q < 4; q++) dv.setUint8(o + q, s.charCodeAt(q)); };
ws4(0, "RIFF"); dv.setUint32(4, 36 + n * 2, true); ws4(8, "WAVE"); ws4(12, "fmt ");
dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
dv.setUint32(24, sr, true); dv.setUint32(28, sr * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true);
ws4(36, "data"); dv.setUint32(40, n * 2, true);
for (var j = 0; j < n; j++) { var v = Math.round(samples[j] * g * 32767); if (v > 32767) v = 32767; else if (v < -32768) v = -32768; dv.setInt16(44 + j * 2, v, true); }
return new Blob([wav], { type: "audio/wav" });
}
var SAM_PRESETS = {
  termretro: { pitch: 48, speed: 72, mouth: 150, throat: 150 },
  termretrohi: { pitch: 42, speed: 74, mouth: 150, throat: 155 },
  retro82: { pitch: 36, speed: 76, mouth: 145, throat: 145 }
};
function synthRetroVoice(text, mode) {
var clean = String(text || "").replace(/\s+/g, " ").trim().slice(0, 4000);
if (!clean) clean = "Hello.";
if (mode === "robolow") { try { aiVoiceExt = "wav"; } catch (eW) {} }
else { try { aiVoiceExt = "wav"; } catch (eW2) {} }
var opts = SAM_PRESETS[mode] || ((mode === "robolow") ? { pitch: 48, speed: 72, mouth: 120, throat: 145 } : { pitch: 114, speed: 72, mouth: 150, throat: 110 });
return ensureSam().then(function (Sam) {
var words = clean.split(" ").filter(Boolean), chunks = [], cur = "";
for (var w = 0; w < words.length; w++) {
var add = words[w].replace(/[^A-Za-z0-9.,?'!\-]/g, "");
if (!add) add = words[w].replace(/[^\x20-\x7E]/g, "");
if (!add) continue;
var trial = cur ? (cur + " " + add) : add;
if (trial.length > 150) { if (cur) chunks.push(cur); cur = add; }
else cur = trial;
}
if (cur) chunks.push(cur);
if (!chunks.length) chunks.push("Hello.");
var sr = 22050, gap = Math.floor(sr * 0.12), parts = [], total = 0, c;
var realLog = null;
try { realLog = console.log; console.log = function () {}; } catch (eL) {}
try {
var voice = null;
try { voice = new Sam(opts); } catch (eI) { voice = null; }
for (c = 0; c < chunks.length; c++) {
var out = null;
try { out = voice ? voice.buf32(chunks[c]) : null; } catch (eS) { out = null; }
if (!out || out === false || !out.length) continue;
var cp = new Float32Array(out.length);
cp.set(out);
parts.push(cp);
total += cp.length + gap;
}
} finally { try { if (realLog) console.log = realLog; } catch (eR) {} }
if (!parts.length) throw new Error("sam_empty");
var flat = new Float32Array(Math.max(1, total - gap));
var pos = 0, p;
for (p = 0; p < parts.length; p++) { flat.set(parts[p], pos); pos += parts[p].length; if (p < parts.length - 1) pos += gap; }
try { aiVoiceExt = "wav"; } catch (eW3) {}
return samWavBlob(flat, sr);
}).catch(function (e) {
return ensureParadee().then(function (tts) {
try { aiVoiceExt = "mp3"; } catch (eX) {}
return tts.say(clean, { voice: "heart" });
});
});
}
var meSpeakPromise = null;
function ensureMeSpeak() {
if (meSpeakPromise) return meSpeakPromise;
meSpeakPromise = import("https://esm.sh/mespeak@2.0.2/src/index.js").then(function (m) {
var ms = m.default || m;
var J = "https://cdn.jsdelivr.net/npm/mespeak@2.0.2";
return new Promise(function (resolve, reject) {
var to = setTimeout(function () { reject(new Error("mespeak_timeout")); }, 30000);
try {
var goVoice = function () {
try {
if (typeof ms.isVoiceLoaded === "function" && ms.isVoiceLoaded("en-us")) { clearTimeout(to); resolve(ms); return; }
} catch (eI) {}
try {
ms.loadVoice(J + "/voices/en/en-us.json", function (ok) {
if (ok) { clearTimeout(to); resolve(ms); }
else { clearTimeout(to); reject(new Error("voice")); }
});
} catch (eV) { clearTimeout(to); reject(eV); return; }
setTimeout(function () { try { clearTimeout(to); reject(new Error("voice_timeout")); } catch (eT) {} }, 20000);
};
var needCfg = true;
try { needCfg = !(typeof ms.isConfigLoaded === "function" && ms.isConfigLoaded()); } catch (eC) { needCfg = true; }
if (!needCfg) goVoice();
else {
try { ms.loadConfig(J + "/src/mespeak_config.json"); } catch (eL) { clearTimeout(to); reject(eL); return; }
var n = 0, iv = setInterval(function () {
var ok = false;
try { ok = !!(typeof ms.isConfigLoaded === "function" && ms.isConfigLoaded()); } catch (eQ) {}
if (ok) { clearInterval(iv); goVoice(); }
else if (++n > 200) { clearInterval(iv); clearTimeout(to); reject(new Error("config_timeout")); }
}, 100);
}
} catch (e) { clearTimeout(to); reject(e); }
});
}).catch(function (e) { meSpeakPromise = null; throw e; });
return meSpeakPromise;
}
function synthLibrarianVoice(text) {
var clean = String(text || "").replace(/\s+/g, " ").trim().slice(0, 4000);
if (!clean) clean = "Hello.";
return ensureMeSpeak().then(function (ms) {
var words = clean.split(" ").filter(Boolean), chunks = [], cur = "", w;
for (w = 0; w < words.length; w++) {
var add = words[w].replace(/[^A-Za-z0-9.,?'!\-]/g, "");
if (!add) add = words[w].replace(/[^\x20-\x7E]/g, "");
if (!add) continue;
var trial = cur ? (cur + " " + add) : add;
if (trial.length > 150) { if (cur) chunks.push(cur); cur = add; }
else cur = trial;
}
if (cur) chunks.push(cur);
if (!chunks.length) chunks.push("Hello.");
var OC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
var dc = null;
try { dc = new OC(1, 44100, 44100); } catch (eO) { dc = null; }
return (async function () {
var parts = [], sr = 22050, c;
for (c = 0; c < chunks.length; c++) {
var wavArr = null;
try { wavArr = ms.speak(chunks[c], { variant: "f2", pitch: 60, speed: 160, wordgap: 1, rawdata: "array" }); } catch (eS) { wavArr = null; }
if (!wavArr || !wavArr.length) continue;
var bytes = null;
try { bytes = new Uint8Array(wavArr); } catch (eB) { continue; }
var audio = null;
try {
if (dc && dc.decodeAudioData) audio = await dc.decodeAudioData(bytes.buffer);
} catch (eD) { audio = null; }
if (!audio) continue;
try { sr = audio.sampleRate || sr; } catch (eR) {}
var ch0 = null;
try { ch0 = audio.getChannelData(0); } catch (eG) { continue; }
var mono = new Float32Array(ch0.length), i;
if (audio.numberOfChannels > 1) { try { var ch1 = audio.getChannelData(1); for (i = 0; i < ch0.length; i++) mono[i] = (ch0[i] + ch1[i]) * 0.5; } catch (eM) { mono.set(ch0); } }
else mono.set(ch0);
parts.push(mono);
}
if (!parts.length) throw new Error("mespeak_empty");
var gap = Math.floor(sr * 0.12), total = 0, p;
for (p = 0; p < parts.length; p++) total += parts[p].length + gap;
var flat = new Float32Array(Math.max(1, total - gap));
var pos = 0;
for (p = 0; p < parts.length; p++) { flat.set(parts[p], pos); pos += parts[p].length; if (p < parts.length - 1) pos += gap; }
try { aiVoiceExt = "wav"; } catch (eW) {}
return samWavBlob(flat, sr);
})();
}).catch(function (e) {
return ensureParadee().then(function (tts) {
try { aiVoiceExt = "mp3"; } catch (eX) {}
return tts.say(clean, { voice: "heart" });
});
});
}
function sayWithVoice(text, voice) {
if (voice === "robolow") voice = "robohigh";
if (voice === "robohigh" || SAM_PRESETS[voice]) return synthRetroVoice(text, voice);
if (voice === "librarian") return synthLibrarianVoice(text);
return ensureParadee().then(function (tts) {
try { aiVoiceExt = "mp3"; } catch (eX) {}
return tts.say(text, { voice: voice || "heart" });
});
}
var SYS_VOICE_NAMES = {
"sys-fred": "Fred",
"sys-sam": "Microsoft Sam",
"sys-david": "Microsoft David",
"sys-victoria": "Victoria",
"sys-agnes": "Agnes",
"sys-zira": "Microsoft Zira",
"sys-anna": "Microsoft Anna",
"sys-mary": "Microsoft Mary",
"sys-google-us": "Google US English"
};
function isSystemVoice(v) {
return !!SYS_VOICE_NAMES[String(v || "")];
}
function sysVoiceName(v) {
return SYS_VOICE_NAMES[String(v || "")] || null;
}
function findSystemVoice(want) {
try {
var ss = (window.speechSynthesis) ? speechSynthesis.getVoices() : [];
if (!ss || !ss.length) return null;
var w = String(want || "").toLowerCase();
var i;
for (i = 0; i < ss.length; i++) { try { if (String(ss[i].name).toLowerCase() === w) return ss[i]; } catch (e1) {} }
for (i = 0; i < ss.length; i++) { try { if (String(ss[i].name).toLowerCase().indexOf(w) >= 0) return ss[i]; } catch (e2) {} }
} catch (e) {}
return null;
}
function ensureSystemVoices() {
return new Promise(function (resolve) {
try {
var ss = (window.speechSynthesis) ? speechSynthesis.getVoices() : [];
if (ss && ss.length) { resolve(ss); return; }
} catch (e) { resolve([]); return; }
var done = false;
var fin = function () { if (!done) { done = true; try { resolve((window.speechSynthesis) ? speechSynthesis.getVoices() : []); } catch (e2) { resolve([]); } } };
try {
var to = setTimeout(fin, 2500);
try {
try { var __prevOC = window.speechSynthesis.onvoiceschanged; } catch (eP0) { var __prevOC = null; }
window.speechSynthesis.onvoiceschanged = function () { try { clearTimeout(to); } catch (eC) {} try { if (typeof __prevOC === "function") __prevOC(); } catch (eP) {} fin(); try { if (typeof populateVoices === "function") populateVoices(); else if (typeof ensureGeminiOptions === "function") ensureGeminiOptions(); } catch (eG) {} };
} catch (eV) {}
setTimeout(function () { try { if (window.speechSynthesis) speechSynthesis.getVoices(); } catch (eG) {} }, 50);
} catch (e) { fin(); }
});
}
function syncMissingVoices() {
try {
var ids = ["chatVoiceEl", "aiVoiceEl"];
var foundNames = [], missingNames = [];
for (var k = 0; k < ids.length; k++) {
var sel = document.getElementById(ids[k]);
if (!sel) continue;
for (var i = 0; i < sel.options.length; i++) {
var o = sel.options[i];
if (!isSystemVoice(o.value)) continue;
if (!o.dataset.base) o.dataset.base = o.textContent;
var want = sysVoiceName(o.value);
var found = want ? findSystemVoice(want) : null;
o.disabled = false;
o.textContent = found ? o.dataset.base : (o.dataset.base + " · ✕ not on this device");
if (k === 0) { if (found) foundNames.push(o.dataset.base); else missingNames.push(o.dataset.base); }
}
}
var line = foundNames.length ? ("On this device right now: " + foundNames.join(", ") + ". Still missing: " + (missingNames.length ? missingNames.join(", ") : "none") + ".") : "None of the 9 named voices are installed on this device — they all play your default voice until you install them (steps below).";
var els = document.querySelectorAll("[data-voice-found]");
for (var j = 0; j < els.length; j++) els[j].textContent = line;
} catch (e) {}
}
function populateVoicesLocal() { try { if (typeof populateVoices === "function") { populateVoices(); return; } } catch (eP) {} try { if (typeof ensureGeminiOptions === "function") ensureGeminiOptions(); } catch (eG) {} try { syncMissingVoices(); } catch (eS) {} try { if (typeof buildDevicePads === "function") buildDevicePads(); } catch (eDP) {} try { if (typeof syncGeminiMenu === "function") syncGeminiMenu(); } catch (eM) {} try { if (typeof geminiWireMenus === "function") geminiWireMenus(); } catch (eW) {} }
ensureSystemVoices().then(function () { populateVoicesLocal(); });
try {
if (window.speechSynthesis && window.speechSynthesis.addEventListener) {
window.speechSynthesis.addEventListener("voiceschanged", function () { populateVoicesLocal(); });
}
} catch (eV) {}
try { populateVoicesLocal(); } catch (eI) {}
function popVoiceGuide(sel) {
try {
var panel = null;
try { panel = sel.closest("#chatPanel") || sel.closest("#aiVoicePanel"); } catch (eC) { panel = null; }
var det = panel ? panel.querySelector("details.voiceHelp") : document.querySelector("details.voiceHelp");
if (det) { det.open = true; try { det.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (eS) {} }
var inChat = !!(panel && panel.id === "chatPanel");
if (inChat) { try { if (typeof setFlip === "function") setFlip("chatVoiceFlip", true); } catch (eF) {} try { var cf = document.getElementById("chatVoiceFlip"); if (cf) cf.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (eS2) {} try { if (typeof chatNote === "function") chatNote("That voice isn't installed on this device — the install steps are open right below 👇"); } catch (eN) {} }
else { aiVoiceNote("That voice isn't installed on this device — the install steps are open right below 👇"); }
} catch (e) {}
}
function guardMissingVoice(selId) {
var sel = document.getElementById(selId);
if (!sel || sel.dataset.guarded) return;
sel.dataset.guarded = "1";
sel.addEventListener("change", function (ev) {
var v = sel.value;
if (typeof isSystemVoice === "function" && isSystemVoice(v)) {
var want = null;
try { want = sysVoiceName(v); } catch (eW) {}
var found = null;
try { found = want ? findSystemVoice(want) : null; } catch (eF) {}
if (!found) {
try {
var other = document.getElementById(selId === "chatVoiceEl" ? "aiVoiceEl" : "chatVoiceEl");
if (other && other.value) sel.value = other.value;
else sel.value = "heart";
} catch (eR) {}
try { if (ev && ev.stopImmediatePropagation) ev.stopImmediatePropagation(); } catch (eS) {}
popVoiceGuide(sel);
}
}
});
}
guardMissingVoice("chatVoiceEl");
guardMissingVoice("aiVoiceEl");
function sysChunks(text) {
var bits = String(text || "").split(/([.!?]\s+)/);
var sens = [], cur = "";
for (var i = 0; i < bits.length; i++) {
var add = bits[i] || "";
if (!add) continue;
if ((cur + add).length > 200 && /[.!?]\s*$/.test(cur) && cur) { sens.push(cur); cur = add.replace(/^\s+/, ""); }
else cur += add;
}
if (cur) sens.push(cur);
var out = [], pack = "";
for (var s = 0; s < sens.length; s++) {
var trial = pack ? (pack + " " + sens[s]) : sens[s];
if (trial.length > 200) { if (pack) out.push(pack); pack = sens[s]; }
else pack = trial;
}
if (pack) out.push(pack);
if (!out.length) out.push(String(text || "Hello.").slice(0, 200));
return out;
}
var sysSpeechToken = 0;
function cancelSystemVoice() {
sysSpeechToken++;
try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
}
function speakSystemVoice(text, voiceVal) {
var my = ++sysSpeechToken;
try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (eC) {}
return ensureSystemVoices().then(function () {
if (my !== sysSpeechToken) return { ok: false, cancelled: true, missing: false };
var want = sysVoiceName(voiceVal);
var v = want ? findSystemVoice(want) : null;
var chunks = sysChunks(text);
var idx = 0;
return new Promise(function (resolve) {
var finish = function (r) { try { resolve(r); } catch (eR) {} };
var step = function () {
if (my !== sysSpeechToken) { finish({ ok: false, cancelled: true, missing: !v }); return; }
if (idx >= chunks.length) { finish({ ok: true, cancelled: false, missing: !v }); return; }
var piece = chunks[idx++];
var done = false;
var next = function (cont) { if (done) return; done = true; try { clearTimeout(timer); } catch (eT) {} if (my !== sysSpeechToken) { finish({ ok: false, cancelled: true, missing: !v }); return; } step(); };
var timer = setTimeout(function () { next(true); }, Math.min(20000, 4000 + piece.length * 160));
var u = null;
try {
if (!window.speechSynthesis) { next(true); return; }
u = new SpeechSynthesisUtterance(piece);
if (v) { try { u.voice = v; } catch (eV) {} }
u.rate = 1; u.pitch = 1;
u.onend = function () { next(true); };
u.onerror = function () { next(true); };
speechSynthesis.speak(u);
} catch (eS) { next(true); return; }
};
step();
});
});
}
document.getElementById("aiVoiceBtn").addEventListener("click", async function () {
var btn = this;
if (btn.disabled) return;
var text = cleanSpeech(document.getElementById("aiScriptEl").value);
try { if (typeof sanitizePrompt === "function") { var __svr = sanitizePrompt(text, { attire: false }); if (__svr.changed) { text = __svr.text; aiVoiceNote("⚠️ Auto-corrected unsafe terms to meet safety guidelines."); } } } catch (eSV) {}
if (!text) { aiVoiceNote("Type your words above first — or tap ✍️ Write it for me."); return; }
var voice = document.getElementById("aiVoiceEl").value || "heart";
if (typeof isSystemVoice === "function" && isSystemVoice(voice)) { aiVoiceNote("Device voices play live in chat only — they can't be saved as files. Pick Heart, Robot, a Terminal retro preset or Librarian for downloads."); return; }
btn.disabled = true;
try { var _mv = (typeof geminiMenuVoice === "function") ? geminiMenuVoice(voice) : null; if (_mv) { if ((typeof geminiHasKey === "function") && geminiHasKey()) { try { if (typeof geminiSetLiveOn === "function") geminiSetLiveOn(true); } catch (eL) {} } else { try { if (typeof geminiPickFromMenu === "function") geminiPickFromMenu(voice); } catch (eP2) {} aiVoiceNote("Paste your free Gemini key in the box below, tap Save key, then Make voice again."); btn.disabled = false; return; } } } catch (eG2) {}
try {
try { if (typeof geminiShouldUse === "function" && typeof geminiSynthBlob === "function" && geminiShouldUse()) { aiVoiceNote("Speaking it… (Gemini Live, BYOK)"); var gvoice = "Aoede"; try { var _mv0 = (typeof geminiMenuVoice === "function") ? geminiMenuVoice(voice) : null; gvoice = _mv0 || (((typeof geminiGetVoice === "function") ? geminiGetVoice() : (voice || "Aoede"))); } catch (eGV) {} try { aiVoiceSlug = (typeof getActiveVoiceSlug === "function") ? getActiveVoiceSlug("gemini-" + String(gvoice).toLowerCase()) : ("gemini-" + String(gvoice).toLowerCase()); } catch (eAS) {} var gblob = await geminiSynthBlob(text, gvoice); if (gblob) { var useBlob = gblob; try { aiVoiceExt = "wav"; } catch (eX) {} try { if (typeof geminiWavToMp3Blob === "function") { var mp3b = await geminiWavToMp3Blob(gblob); if (mp3b && mp3b.size > 1000) { useBlob = mp3b; try { aiVoiceExt = "mp3"; } catch (eX2) {} } } } catch (eM) {} try { if (typeof padVoiceBlobTail === "function" && useBlob && !useBlob._tailPadded) { aiVoiceNote("Adding 3s tail padding…"); var _padG = await padVoiceBlobTail(useBlob, aiVoiceExt); if (_padG) { useBlob = _padG; try { if (String(_padG.type||"").indexOf("wav")>=0) aiVoiceExt = "wav"; } catch(eX3) {} } } } catch(ePG) {} if (aiVoiceUrl) URL.revokeObjectURL(aiVoiceUrl); aiVoiceBlob = useBlob; aiVoiceUrl = URL.createObjectURL(useBlob); try { var dlbG = document.getElementById("aiDlBtn"); if (dlbG) dlbG.textContent = (aiVoiceExt === "mp3") ? "⬇ Download MP3" : "⬇ Download WAV"; } catch (eDLG) {} var ag = document.getElementById("aiVoiceAudio"); ag.src = aiVoiceUrl; ag.hidden = false; document.getElementById("aiDlBtn").hidden = false; document.getElementById("aiTrackBtn").hidden = false; try { document.getElementById("aiPlaylistBtn").hidden = false; } catch (ePL) {} try { if (useBlob) useBlob.voiceName = aiVoiceSlug || ""; } catch (eBV) {} aiVoiceNote("Gemini voice ready — 🎵 Use as my track loads it straight in, no download needed."); try { if (typeof syncAiVoiceTrimBtn === "function") syncAiVoiceTrimBtn(); } catch (eST) {} var nxg = document.getElementById("aiVoiceNext"); if (nxg) nxg.hidden = false; aiVoiceUnsaved = true; btn.disabled = false; return; } } } catch (eG) {}
aiVoiceNote("Loading neural voice (first run downloads ~20MB, then it's offline)…");
aiVoiceNote("Speaking it… (local, no upload)");
var blob = await sayWithVoice(text, voice); try { if (typeof padVoiceBlobTail === "function" && blob && !blob._tailPadded) { aiVoiceNote("Adding 3s tail padding…"); var _padL = await padVoiceBlobTail(blob, aiVoiceExt); if (_padL) { blob = _padL; try { if (String(_padL.type||"").indexOf("wav")>=0 && aiVoiceExt === "mp3") aiVoiceExt = "wav"; } catch(eX4) {} } } } catch(ePL) {}
try { aiVoiceSlug = (typeof getActiveVoiceSlug === "function") ? getActiveVoiceSlug(voice) : String(voice || "heart").toLowerCase(); } catch (eAS2) {}
try { if (blob) blob.voiceName = aiVoiceSlug || ""; } catch (eBV2) {}
if (aiVoiceUrl) URL.revokeObjectURL(aiVoiceUrl);
aiVoiceBlob = blob;
aiVoiceUrl = URL.createObjectURL(blob);
try { var dlb2 = document.getElementById("aiDlBtn"); if (dlb2) dlb2.textContent = (aiVoiceExt === "wav") ? "⬇ Download WAV" : "⬇ Download MP3"; } catch (eDL) {}
var a = document.getElementById("aiVoiceAudio");
a.src = aiVoiceUrl;
a.hidden = false;
document.getElementById("aiDlBtn").hidden = false;
document.getElementById("aiTrackBtn").hidden = false;
try { document.getElementById("aiPlaylistBtn").hidden = false; } catch (ePL2) {}
aiVoiceNote("Voice ready — 🎵 Use as my track loads it straight in, no download needed.");
try { if (typeof syncAiVoiceTrimBtn === "function") syncAiVoiceTrimBtn(); } catch (eST) {}
var nx = document.getElementById("aiVoiceNext");
if (nx) nx.hidden = false;
aiVoiceUnsaved = true;
} catch (e) { aiVoiceNote("⚠ Voice failed: " + ((e && e.message) || e)); }
btn.disabled = false;
});
document.getElementById("aiDlBtn").addEventListener("click", async function () {
if (!aiVoiceBlob) return;
try {
if (typeof padVoiceBlobTail === "function" && aiVoiceBlob && !aiVoiceBlob._tailPadded) {
try { aiVoiceNote("Adding 3s tail padding…"); } catch(eN) {}
try {
var _padD = await padVoiceBlobTail(aiVoiceBlob, aiVoiceExt);
if (_padD) {
aiVoiceBlob = _padD;
try { if (String(_padD.type||"").indexOf("wav")>=0) aiVoiceExt = "wav"; } catch(eXD) {}
try { if (aiVoiceUrl) URL.revokeObjectURL(aiVoiceUrl); } catch(eR) {}
try { aiVoiceUrl = URL.createObjectURL(aiVoiceBlob); } catch(eU) {}
try { var _dlbD = document.getElementById("aiDlBtn"); if (_dlbD) _dlbD.textContent = (aiVoiceExt === "wav") ? "⬇ Download WAV" : "⬇ Download MP3"; } catch(eDLD) {}
}
} catch(ePD) {}
}
} catch(ePP) {}
aiVoiceUnsaved = false;
var a = document.createElement("a");
a.href = aiVoiceUrl;
var vstamp = "";
try { vstamp = (typeof takeStamp === "function") ? takeStamp() : ""; } catch (eS) { vstamp = ""; }
if (!vstamp) { try { var vd = new Date(), vp = function (n) { return ("0" + n).slice(-2); }; vstamp = vd.getFullYear() + vp(vd.getMonth() + 1) + vp(vd.getDate()) + "-" + vp(vd.getHours()) + vp(vd.getMinutes()) + vp(vd.getSeconds()); } catch (eD) { vstamp = "voice"; } }
var _dslug = "";
try { _dslug = aiVoiceSlug || ((aiVoiceBlob && aiVoiceBlob.voiceName) || ""); } catch (eDS) { _dslug = ""; }
if (!_dslug) { try { _dslug = (typeof getActiveVoiceSlug === "function") ? getActiveVoiceSlug() : "heart"; } catch (eGS) { _dslug = "heart"; } }
if (!_dslug) _dslug = "heart";
a.download = "youmake_si_voice_" + _dslug + "_" + vstamp + "." + ((typeof aiVoiceExt === "string" && aiVoiceExt) ? aiVoiceExt : "mp3");
document.body.appendChild(a);
a.click();
a.remove();
});
function syncAiVoiceTrimBtn() {
try {
var b = document.getElementById("aiVoiceTrimBtn");
if (!b) return false;
var ready = false;
try { ready = !!(typeof aiVoiceBlob !== "undefined" && aiVoiceBlob && typeof aiVoiceUrl !== "undefined" && aiVoiceUrl); } catch (eR) { ready = false; }
b.hidden = !ready;
return ready;
} catch (e) { return false; }
}
(function () {
try {
var b = document.getElementById("aiVoiceTrimBtn");
if (!b || b._wired) return;
b._wired = true;
b.addEventListener("click", function (ev) {
try { if (ev && ev.stopPropagation) ev.stopPropagation(); } catch (eS) {}
try {
if (typeof aiVoiceBlob === "undefined" || !aiVoiceBlob || typeof aiVoiceUrl === "undefined" || !aiVoiceUrl) return;
var label = "AI voice";
try { label = "AI voice — " + ((typeof aiVoiceSlug === "string" && aiVoiceSlug) ? aiVoiceSlug : "clip"); } catch (eL) {}
if (typeof openClipTrimmerFor === "function") openClipTrimmerFor(aiVoiceUrl, label);
else if (typeof openClipTrimmer === "function") { try { song.src = aiVoiceUrl; song.load(); } catch (eG) {} openClipTrimmer("global"); }
} catch (e) {}
});
try { if (typeof syncAiVoiceTrimBtn === "function") syncAiVoiceTrimBtn(); } catch (eS2) {}
} catch (e) {}
})();
document.getElementById("aiTrackBtn").addEventListener("click", function () {
if (!aiVoiceBlob) return;
try {
var aext = ((typeof aiVoiceExt === "string" && aiVoiceExt) ? aiVoiceExt : "mp3");
var file = new File([aiVoiceBlob], "youmake_si_voice." + aext, { type: (aext === "wav") ? "audio/wav" : "audio/mpeg" });
var dt = new DataTransfer();
dt.items.add(file);
if (typeof customAudioInput !== "undefined" && customAudioInput) {
customAudioInput.files = dt.files;
customAudioInput.dispatchEvent(new Event("change"));
}
aiVoiceUnsaved = false;
aiVoiceNote("Track loaded — playing it now.");
} catch (e) { aiVoiceNote("⚠ Couldn't load the track: " + ((e && e.message) || e)); }
});
try {
var aiPlBtn = document.getElementById("aiPlaylistBtn");
if (aiPlBtn && !aiPlBtn._wired) {
aiPlBtn._wired = true;
aiPlBtn.addEventListener("click", function () {
try {
if (typeof aiVoiceBlob === "undefined" || !aiVoiceBlob) { try { aiVoiceNote("Make a voice first, then add it."); } catch (eN) {} return; }
var aext = ((typeof aiVoiceExt === "string" && aiVoiceExt) ? aiVoiceExt : "mp3");
var nn = 1;
try {
if (typeof BUNDLED_PLAYLIST !== "undefined") {
for (var i = 0; i < BUNDLED_PLAYLIST.length; i++) {
try { var mt = BUNDLED_PLAYLIST[i] && BUNDLED_PLAYLIST[i].title && String(BUNDLED_PLAYLIST[i].title).match(/^AI Voice (\d+)$/); if (mt) nn = Math.max(nn, parseInt(mt[1], 10) + 1); } catch (eM) {}
}
}
} catch (eS) {}
var vtitle = "AI Voice " + (nn < 10 ? "0" : "") + nn;
var vfile = null;
try { vfile = new File([aiVoiceBlob], vtitle + "." + aext, { type: (aext === "wav") ? "audio/wav" : "audio/mpeg" }); } catch (eF) { try { aiVoiceNote("⚠ Couldn't package the voice: " + ((eF && eF.message) || eF)); } catch (eN2) {} return; }
var vkey = "";
try { vkey = "t" + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36); } catch (eK) { vkey = "t" + Date.now(); }
var saveIt = function (d) {
try {
if (typeof idbUserTrackPut !== "function" || typeof appendUserTrackRecord !== "function") { try { aiVoiceNote("⚠ Playlist store isn't ready — try again in a moment."); } catch (eN3) {} return; }
idbUserTrackPut({ key: vkey, title: vtitle, type: vfile.type || "audio/mpeg", dur: d || 0, blob: vfile, created: Date.now() }).then(function () {
try {
var ix = appendUserTrackRecord({ key: vkey, title: vtitle, blob: vfile, dur: d || 0 });
if (ix < 0) { try { aiVoiceNote("⚠ Couldn't add it — try again."); } catch (eN4) {} return; }
try { if (typeof renderTrackPopList === "function") renderTrackPopList(); } catch (eR) {}
try { if (typeof note === "function") note("Added to Playlist — " + vtitle + "."); } catch (eN5) {}
} catch (eA) { try { aiVoiceNote("⚠ Couldn't add it — try again."); } catch (eN6) {} }
}).catch(function () { try { aiVoiceNote("⚠ Couldn't save it on this device — try again."); } catch (eN7) {} });
} catch (eS2) { try { aiVoiceNote("⚠ Couldn't save it — try again."); } catch (eN8) {} }
};
try {
if (typeof probeAudioDurP === "function") probeAudioDurP(vfile).then(function (dd) { saveIt(dd || 0); }).catch(function () { saveIt(0); });
else saveIt(0);
} catch (eP) { saveIt(0); }
} catch (e) { try { aiVoiceNote("⚠ Couldn't add it: " + ((e && e.message) || e)); } catch (eN9) {} }
});
}
} catch (eW) {}

if (document.getElementById("agcBtn")) document.getElementById("agcBtn").addEventListener("click", function () {
openSiChatPopup();
});
var siChatBtnEl = document.getElementById("siChatBtn");
if (siChatBtnEl) siChatBtnEl.addEventListener("click", function () {
openSiChatPopup();
});
function openSiChatPopup() {
var url = "https://perchance.org/anime-gold-si";
var win = null;
try { win = window.open(url, "agcChat", "width=480,height=800,menubar=no,toolbar=no,location=no,status=no"); } catch (e) { win = null; }
if (!win) {
try {
var a = document.createElement("a");
a.href = url; a.target = "_blank"; a.rel = "noopener";
document.body.appendChild(a); a.click(); a.remove();
} catch (e2) { try { window.location.href = url; } catch (e3) {} }
} else { try { win.focus(); } catch (e4) {} }
}
document.getElementById("aiUsePicBtn").addEventListener("click", async function () {
if (!aiPicDataUrl) return;
var stopMode = false;
try { stopMode = !!aiPicFromStop || (((typeof customPoseUrls !== "undefined" && customPoseUrls) ? customPoseUrls.length : 0) > 0); } catch (eD) {}
if (stopMode) { try { await installAiFrame(); } catch (eF) { aiPicNote("⚠ Couldn't save the frame: " + ((eF && eF.message) || eF)); } return; }
try { if (typeof disarmPicRemake === "function") disarmPicRemake(); } catch (eDR) {}
aiPicFresh = false;
try { aiPicPending = true; } catch (e) {}
try {
try { var __fcb = document.getElementById("picFrameChoice"); if (__fcb) __fcb.hidden = true; } catch (eH) {}
var blob = await (await fetch(aiPicDataUrl)).blob();
var file = new File([blob], "ai-picture.png", { type: blob.type || "image/png" });
var dt = new DataTransfer();
dt.items.add(file);
var inp = document.getElementById("customImageInput");
inp.files = dt.files;
inp.dispatchEvent(new Event("change"));
try {
var curB = false;
try { curB = (typeof usesBundledTrack === "function") ? usesBundledTrack() : (playlistIdxFor(song.getAttribute("src") || song.src || "") >= 0); } catch (eB) { curB = false; }
if (curB && song.paused) {
try { song.pause(); } catch (e) {}
if (typeof customAudioUrl !== "undefined" && customAudioUrl) customAudioUrl = releaseUrl(customAudioUrl);
song.removeAttribute("src");
song.load();
customAudioInput.value = "";
}
if (typeof syncTrackUI !== "undefined") syncTrackUI();
} catch (e) {}
note("🖼️ AI picture loaded — effects are ON, drag the boxes onto the face. No music yet: use the Track row up top (🎵 Upload Audio) and ▶ plays it. ✏️ Edit photo in calibrator to tune orbs / glow, 👤/🤖 switches the suite right here.");
try { sessSet("imgUsed", "1"); } catch (e) {}
} catch (e) { aiPicNote("⚠ Couldn't load photo: " + ((e && e.message) || e)); }
});

function picCurrentFrameIdx() {
try {
var n = (typeof customPoseUrls !== "undefined" && customPoseUrls) ? customPoseUrls.length : 0;
if (!n) return -1;
var i = (typeof customPoseIdx === "number") ? customPoseIdx : (n - 1);
if (i < 0 || i >= n) i = n - 1;
return i;
} catch (e) { return -1; }
}
function disarmPicRemake() {
try { aiRemakeFrameIdx = -1; } catch (e) {}
try { var u = document.getElementById("aiUsePicBtn"); if (u) u.textContent = "📷 Use Picture"; } catch (eU) {}
try { if (typeof syncPicRemakeRow === "function") syncPicRemakeRow(); } catch (eS) {}
}
function syncPicRemakeRow() {
try {
var row = document.getElementById("picRemakeRow");
var btn = document.getElementById("picRemakeFrameBtn");
if (!row || !btn) return;
var n = (typeof customPoseUrls !== "undefined" && customPoseUrls) ? customPoseUrls.length : 0;
if (!n) { row.hidden = true; return; }
var i = picCurrentFrameIdx();
if (i < 0) i = n - 1;
var armed = (typeof aiRemakeFrameIdx === "number" && aiRemakeFrameIdx === i);
btn.textContent = armed ? ("⏳ Remaking Frame " + (i + 1) + " — tap again to cancel") : ("🔁 Remake Frame " + (i + 1));
row.hidden = false;
} catch (e) {}
}
function showFrameChoice(count) {
try {
var box = document.getElementById("picFrameChoice");
var txt = document.getElementById("picFrameChoiceText");
var entry = document.getElementById("picNextEntryBtn");
if (!box || !txt) return;
var max = (typeof MAX_POSES === "number" && MAX_POSES > 0) ? MAX_POSES : 12;
var full = count >= max;
txt.textContent = "🖼️ Frame " + count + " of " + max + " saved" + (full ? " — all frames are full." : ". Add music to this clip, dream the next frame (📷 Use Picture saves frame " + (count + 1) + "), or pick the next frame entry.");
if (entry) entry.disabled = !!full;
try { if (typeof aiRemakeFrameIdx === "number" && aiRemakeFrameIdx >= count) disarmPicRemake(); } catch (eD) {}
try { if (typeof syncPicRemakeRow === "function") syncPicRemakeRow(); } catch (eR) {}
box.hidden = false;
} catch (e) {}
}
async function installAiFrame() {
var btn = document.getElementById("aiUsePicBtn");
if (!aiPicDataUrl) { aiPicNote("Dream up a picture first."); return; }
var n = (typeof customPoseUrls !== "undefined" && customPoseUrls) ? customPoseUrls.length : 0;
var max = (typeof MAX_POSES === "number" && MAX_POSES > 0) ? MAX_POSES : 12;
if (n >= max && !((typeof aiRemakeFrameIdx === "number") && aiRemakeFrameIdx >= 0 && aiRemakeFrameIdx < n)) { showFrameChoice(n); aiPicNote("All " + max + " frames are full — tap 🎞️ Back to Stop Motion Card to park points."); return; }
aiPicFresh = false;
try {
var __ri = (typeof aiRemakeFrameIdx === "number") ? aiRemakeFrameIdx : -1;
if (__ri >= 0 && __ri < n) {
if (typeof poseLockedAt === "function" && poseLockedAt(__ri)) { aiPicNote("🔒 Frame " + (__ri + 1) + " is locked — unlock it to remake it."); try { if (typeof syncPicRemakeRow === "function") syncPicRemakeRow(); } catch (eRL) {} return; }
var __rold = btn ? btn.textContent : "";
try {
if (btn) { btn.disabled = true; btn.textContent = "⏳ Remaking frame…"; }
var __rblob = await (await fetch(aiPicDataUrl)).blob();
var __rfile = new File([__rblob], "ai-frame-" + (__ri + 1) + "-remake.png", { type: __rblob.type || "image/png" });
var __rurl = null;
try { __rurl = holdUrl(URL.createObjectURL(__rfile)); } catch (eRU) { __rurl = URL.createObjectURL(__rfile); }
try { var __prev = customPoseUrls[__ri]; if (__prev && __prev.indexOf("blob:") === 0 && typeof releaseUrl === "function") releaseUrl(__prev); } catch (eRP) {}
try { customPoseUrls[__ri] = __rurl; } catch (ePU) {}
try { customPoseNames[__ri] = __rfile.name; } catch (ePN2) {}
var __rh = null;
try { __rh = (typeof photoHash === "function") ? await photoHash(__rfile) : null; } catch (eRH) { __rh = null; }
if (!__rh) __rh = "ai-frame-" + Date.now() + "-r" + __ri;
try { customPoseHashes[__ri] = __rh; } catch (eRH2) {}
try { customPoseMorphs[__ri] = null; } catch (eRM) {}
try { customPoseGlow[__ri] = null; } catch (eRG) {}
try { customPoseIdx = __ri; } catch (eRI) {}
if (customPoseUrls.length >= 2) {
try { if (typeof showPose === "function") showPose(__ri); } catch (eRS) {}
} else {
try { robot.src = __rurl; } catch (eRR) {}
try { if (typeof renderStopGrid === "function") renderStopGrid(true); } catch (eRG2) {}
try { if (typeof syncStopMode === "function") syncStopMode(); } catch (eSM2) {}
try { if (typeof saveStopProgress === "function") saveStopProgress(); } catch (eSP2) {}
}
try {
var __rst = (typeof readSessionStash === "function") ? readSessionStash() : null;
if (__rst && __rst.photos && __rst.photos.length > __ri) __rst.photos[__ri] = aiPicDataUrl;
if (__rst && __rst.hashes && __rst.hashes.length > __ri) __rst.hashes[__ri] = __rh;
if (__rst && __rst.names && __rst.names.length > __ri) __rst.names[__ri] = __rfile.name;
if (__rst) { __rst.savedAt = Date.now(); if (typeof writeSessionStashBestEffort === "function") writeSessionStashBestEffort(__rst); }
} catch (eRSt) {}
try { aiPicFromStop = false; } catch (eFF) {}
try { aiRemakeFrameIdx = -1; } catch (eRF) {}
try { if (btn) { btn.disabled = false; btn.textContent = "📷 Use Picture"; } } catch (eRB) {}
showFrameChoice(customPoseUrls.length);
try { if (typeof markStopDirty === "function") markStopDirty(); } catch (eRD) {}
aiPicNote("🖼️ Frame " + (__ri + 1) + " remade — dream another to replace it again, or 📷 Use Picture to save frame " + (customPoseUrls.length + 1) + ".");
try { if (typeof aiPicJumpToBottom === "function") aiPicJumpToBottom(true); } catch (eRJ) {}
} catch (eRR2) { aiPicNote("⚠ Couldn't remake the frame: " + ((eRR2 && eRR2.message) || eRR2)); try { if (btn) { btn.disabled = false; btn.textContent = __rold; } } catch (eRB2) {} }
return;
}
} catch (eRCHK) {}
var old = btn ? btn.textContent : "";
try {
if (btn) { btn.disabled = true; btn.textContent = "⏳ Saving frame…"; }
var blob = await (await fetch(aiPicDataUrl)).blob();
var file = new File([blob], "ai-frame-" + (n + 1) + ".png", { type: blob.type || "image/png" });
var newUrl = null;
try { newUrl = holdUrl(URL.createObjectURL(file)); } catch (eU) { newUrl = URL.createObjectURL(file); }
try { customPoseUrls.push(newUrl); } catch (eP) { customPoseUrls[customPoseUrls.length] = newUrl; }
try { customPoseNames.push(file.name); } catch (eN) {}
var h = null;
try { h = (typeof photoHash === "function") ? await photoHash(file) : null; } catch (eH) { h = null; }
if (!h) h = "ai-frame-" + Date.now() + "-" + n;
try { customPoseHashes.push(h); } catch (eH2) {}
try { customPoseMorphs.push(null); } catch (eM) {}
try { customPoseGlow.push(null); } catch (eG) {}
try { customPoseLocked.push(false); } catch (eL) {}
try { if (typeof ensurePoseLockLen === "function") ensurePoseLockLen(); } catch (eEL) {}
try { if (typeof ensurePoseAlign === "function") ensurePoseAlign(customPoseUrls.length); } catch (eA) {}
try { if (typeof ensureFrameAudioLen === "function") ensureFrameAudioLen(); } catch (eEA) {}
try { customMode = true; } catch (eCM) {}
try { if (typeof ensurePoseSuiteLen === "function") ensurePoseSuiteLen(); } catch (eSL) {}
try { var __csq = "mascot"; try { __csq = (typeof isAvatar === "function" && isAvatar()) ? "avatar" : "mascot"; } catch (eQ) {} customPoseSuite[customPoseUrls.length - 1] = __csq; } catch (eSQ) {}
if (customPoseUrls.length >= 2) {
try { if (typeof showPose === "function") showPose(n); } catch (eS) {}
} else {
try { customPoseIdx = 0; } catch (eI) {}
try { robot.src = newUrl; } catch (eR) {}
try { if (typeof renderStopGrid === "function") renderStopGrid(true); } catch (eG2) {}
try { if (typeof syncStopMode === "function") syncStopMode(); } catch (eSM) {}
try { if (typeof saveStopProgress === "function") saveStopProgress(); } catch (eSP) {}
}
try {
var st = (typeof readSessionStash === "function") ? readSessionStash() : null;
if (st && st.photos && st.photos.length === n) {
st.photos.push(aiPicDataUrl);
if (st.hashes && st.hashes.length === n) st.hashes.push(h);
if (st.names && st.names.length === n) st.names.push(file.name);
st.savedAt = Date.now();
if (typeof writeSessionStashBestEffort === "function") writeSessionStashBestEffort(st);
}
} catch (eSt) {}
try { aiPicFromStop = false; } catch (eF) {}
try { aiRemakeFrameIdx = -1; } catch (eRF2) {}
try { if (btn) { btn.disabled = false; btn.textContent = "📷 Use Picture"; } } catch (eB0) {}
showFrameChoice(customPoseUrls.length);
try { if (typeof markStopDirty === "function") markStopDirty(); } catch (eD) {}
try { if (typeof aiPicJumpToBottom === "function") aiPicJumpToBottom(true); } catch (eJ) {}
} catch (e) { aiPicNote("⚠ Couldn't save the frame: " + ((e && e.message) || e)); }
try { if (btn) { btn.disabled = false; btn.textContent = "📷 Use Picture"; } } catch (eB) {}
}
var picRemakeFrameBtn = document.getElementById("picRemakeFrameBtn");
if (picRemakeFrameBtn) picRemakeFrameBtn.addEventListener("click", function () {
try {
var n = (typeof customPoseUrls !== "undefined" && customPoseUrls) ? customPoseUrls.length : 0;
if (!n) { aiPicNote("Save a frame first — tap 📷 Use Picture."); return; }
var i = (typeof picCurrentFrameIdx === "function") ? picCurrentFrameIdx() : (n - 1);
if (i < 0 || i >= n) i = n - 1;
if ((typeof aiRemakeFrameIdx === "number") && aiRemakeFrameIdx === i) {
try { if (typeof disarmPicRemake === "function") disarmPicRemake(); } catch (eD) {}
aiPicNote("Remake cancelled — tap 📷 Use Picture to save frame " + (n + 1) + ".");
return;
}
try { aiRemakeFrameIdx = i; } catch (eA) {}
try {
var u = document.getElementById("aiUsePicBtn");
if (u) u.textContent = "📷 Replace Frame " + (i + 1);
} catch (eU) {}
try { if (typeof syncPicRemakeRow === "function") syncPicRemakeRow(); } catch (eR) {}
aiPicNote("Dream up a fresh take for frame " + (i + 1) + " — tap 🖼️ Make image, then 📷 Replace Frame " + (i + 1) + ".");
} catch (e) {}
});
var picGoStopBtn = document.getElementById("picGoStopBtn");
if (picGoStopBtn) picGoStopBtn.addEventListener("click", function () {
try { if (typeof disarmPicRemake === "function") disarmPicRemake(); } catch (eD) {}
try { var box = document.getElementById("picFrameChoice"); if (box) box.hidden = true; } catch (e) {}
try { if (typeof renderStopGrid === "function") renderStopGrid(true); } catch (eG) {}
try { if (typeof showPanel === "function") showPanel("stop"); } catch (eS) {}
try { var sp = document.getElementById("stopPanel"); if (sp && typeof parkOnPanel === "function") parkOnPanel(sp); } catch (e2) {}
});
var picClipTarget = -1;
var picAddMusicBtn = document.getElementById("picAddMusicBtn");
if (picAddMusicBtn) picAddMusicBtn.addEventListener("click", function () {
try {
var n = (typeof customPoseUrls !== "undefined" && customPoseUrls) ? customPoseUrls.length : 0;
if (!n) { aiPicNote("Save a frame first — tap 📷 Use Picture, then add its music."); return; }
picClipTarget = n - 1;
var fi = document.getElementById("picFrameClipInput");
if (fi) fi.click();
} catch (e) {}
});
var picFrameClipInput = document.getElementById("picFrameClipInput");
if (picFrameClipInput && !picFrameClipInput._wired) { picFrameClipInput._wired = true; picFrameClipInput.addEventListener("change", function (e) {
try {
var f = e.target && e.target.files && e.target.files[0];
if (!f) return;
var n = (typeof customPoseUrls !== "undefined" && customPoseUrls) ? customPoseUrls.length : 0;
var i = (typeof picClipTarget === "number" && picClipTarget >= 0 && picClipTarget < n) ? picClipTarget : (n - 1);
if (i < 0 || i >= n) { aiPicNote("Save a frame first — tap 📷 Use Picture, then add its music."); return; }
try { if (typeof poseLockedAt === "function" && poseLockedAt(i)) { aiPicNote("🔒 Frame " + (i + 1) + " is locked — unlock it to score it."); try { picFrameClipInput.value = ""; } catch (eV) {} return; } } catch (eL) {}
try { if (typeof ensureFrameAudioLen === "function") ensureFrameAudioLen(); } catch (eE) {}
try { if (typeof customPoseAudio !== "undefined" && customPoseAudio && customPoseAudio[i] && customPoseAudio[i].indexOf("blob:") === 0 && typeof releaseUrl === "function") releaseUrl(customPoseAudio[i]); } catch (eR) {}
var url = null;
try { url = holdUrl(URL.createObjectURL(f)); } catch (eU) { url = null; }
if (!url) { aiPicNote("Couldn't load that audio — try another file."); return; }
try { customPoseAudio[i] = url; } catch (eA) {}
try { customPoseAudioNames[i] = f.name || ("clip " + (i + 1)); } catch (eN2) {}
try { picFrameClipInput.value = ""; } catch (eV2) {}
try { picClipTarget = -1; } catch (eT) {}
try { if (typeof saveStopProgress === "function") saveStopProgress(); } catch (eP) {}
try { if (typeof markStopDirty === "function") markStopDirty(); } catch (eD3) {}
try { if (typeof renderStopGrid === "function") renderStopGrid(true); } catch (eG) {}
try {
if (n >= 2 && typeof playFrameAudioFor === "function") playFrameAudioFor(i);
else {
var a = document.getElementById("frameAudioEl");
if (a) { try { if (a.src !== url) a.src = url; a.currentTime = 0; var p = a.play(); if (p && p.catch) p.catch(function () {}); } catch (eP2) {} }
try { frameAudioIdx = i; } catch (eR2) {}
try { if (typeof song !== "undefined" && song && !song.paused) song.pause(); } catch (eM) {}
}
} catch (eP3) {}
try { if (typeof syncFrameAudioUI === "function") syncFrameAudioUI(); } catch (eU) {}
aiPicNote("🔊 Clip on frame " + (i + 1) + " — " + ((f && f.name) || "clip") + (n >= 2 ? ". Empty frames after it keep playing it until a new clip." : ". It rides frame 1 once a second frame lands."));
try { if (typeof aiPicJumpToBottom === "function") aiPicJumpToBottom(true); } catch (eJ) {}
} catch (err) { try { aiPicNote("⚠ Couldn't score that frame: " + ((err && err.message) || err)); } catch (eN3) {} }
}); }
var picNextEntryBtn = document.getElementById("picNextEntryBtn");
if (picNextEntryBtn) picNextEntryBtn.addEventListener("click", function () {
try { if (typeof disarmPicRemake === "function") disarmPicRemake(); } catch (eD) {}
try { var box = document.getElementById("picFrameChoice"); if (box) box.hidden = true; } catch (e) {}
try { if (typeof renderStopGrid === "function") renderStopGrid(true); } catch (eG) {}
try { if (typeof showPanel === "function") showPanel("stop"); } catch (eS) {}
try { var sp = document.getElementById("stopPanel"); if (sp && typeof parkOnPanel === "function") parkOnPanel(sp); } catch (e2) {}
try { if (typeof showStopEntryChoice === "function") showStopEntryChoice(); } catch (e3) {}
});
function editCurrentFrameInCal() {
try { if (typeof snapshotPoseFrame === "function") snapshotPoseFrame(); } catch (eF) {}
try {
var n = (typeof customPoseUrls !== "undefined" && customPoseUrls) ? customPoseUrls.length : 0;
if (n >= 2 && typeof showPose === "function") showPose((typeof customPoseIdx === "number") ? customPoseIdx : 0);
else if (n === 1 && customPoseUrls[0]) { try { robot.src = customPoseUrls[0]; } catch (eR) {} }
} catch (eS) {}
try { if (typeof showPanel === "function") showPanel("cal"); else { var c0 = document.getElementById("calPanel"); if (c0) c0.hidden = false; } } catch (eC) {}
try {
var n2 = (typeof customPoseUrls !== "undefined" && customPoseUrls) ? customPoseUrls.length : 0;
var cp = document.getElementById("calPanel");
if (cp && typeof parkOnPanel === "function") parkOnPanel(cp);
if (n2 > 0) {
var fi = ((typeof customPoseIdx === "number") ? customPoseIdx : 0) + 1;
var backWhere = n2 > 1 ? "the Stop Motion card" : "the AI picture card";
try { if (typeof note === "function") note("Editing frame " + fi + " of " + n2 + " — menu 🔙 walks straight back to " + backWhere + "."); } catch (eN) {}
}
} catch (eP) {}
}
var picFrameAvatarBtn = document.getElementById("picFrameAvatarBtn");
if (picFrameAvatarBtn) picFrameAvatarBtn.addEventListener("click", function () {
try { if (typeof picSetSuite === "function") picSetSuite(true); } catch (eS) {}
try {
var fi = ((typeof customPoseIdx === "number") ? customPoseIdx : 0) + 1;
aiPicNote("Frame " + fi + " now drives 👤 Avatar orbs — the frame remembers it: stepping back flips the suite on automatically.");
} catch (eN) {}
});
var picFrameMascotBtn = document.getElementById("picFrameMascotBtn");
if (picFrameMascotBtn) picFrameMascotBtn.addEventListener("click", function () {
try { if (typeof picSetSuite === "function") picSetSuite(false); } catch (eS) {}
try {
var fi = ((typeof customPoseIdx === "number") ? customPoseIdx : 0) + 1;
aiPicNote("Frame " + fi + " now drives 🤖 Mascot glow — the frame remembers it: stepping back flips the suite on automatically.");
} catch (eN) {}
});
var picFrameEditBtn = document.getElementById("picFrameEditBtn");
if (picFrameEditBtn) picFrameEditBtn.addEventListener("click", function () {
try { if (typeof editCurrentFrameInCal === "function") editCurrentFrameInCal(); } catch (e) {}
});

function approxTokens(s) {
var n = 0;
String(s || "").split(/\s+/).forEach(function (tok) {
if (!tok) return;
var digits = (tok.match(/[0-9]/g) || []).length;
var rest = tok.replace(/[0-9]/g, "");
n += digits;
if (rest) n += Math.max(1, Math.ceil(rest.length / 4));
});
return n;
}
function trimToTokens(s, max) {
s = String(s || "");
if (approxTokens(s) <= max) return { text: s, trimmed: false };
var parts = s.split(/\s+/).filter(Boolean);
var out = [], n = 0;
for (var i = 0; i < parts.length; i++) {
var t = parts[i];
var rest2 = t.replace(/[0-9]/g, "");
var c = ((t.match(/[0-9]/g) || []).length) + (rest2 ? Math.max(1, Math.ceil(rest2.length / 4)) : 0);
if (n + c > max) break;
out.push(t); n += c;
}
return { text: out.join(" "), trimmed: true };
}
var PIC_TOKEN_BUDGET = 420, PIC_TOKEN_TOTAL = 475;
var PIC_TOKEN_UNLOCKED = true; 
var FLUX_APPENDIX = "35mm film footage, HDR quality, cinematic, HD, 8K, SSS, SSLT, URE, IMAX, 1:1, concise, cohesive, coherent, modern, 1990s 85mm film grade";

var FLUX_PREFIX_RETIRED = "35mm film footage HDR quality Cinematic, HD, 8K, SSS, SSLT, URE, IMAX, 1:1, Concise, Cohesive, Coherent, Modern, 1990s 85mm film grade still of; ";
function isFluxBuilt(s) {
try { return String(s || "").trim().toLowerCase().lastIndexOf(FLUX_APPENDIX.toLowerCase()) === String(s || "").trim().toLowerCase().length - FLUX_APPENDIX.length; }
catch (e) { return false; }
}
function fluxStrip(s) {
s = String(s || "").trim().replace(/^["'`]+|["'`]+$/g, "").trim();

if (s.toLowerCase().lastIndexOf(FLUX_APPENDIX.toLowerCase()) === s.length - FLUX_APPENDIX.length) s = s.slice(0, s.length - FLUX_APPENDIX.length).trim();
if (s.toLowerCase().indexOf(FLUX_PREFIX_RETIRED.toLowerCase()) === 0) s = s.slice(FLUX_PREFIX_RETIRED.length).trim();
return s.replace(/\s+/g, " ").trim();
}
function fluxSplitMain(s) {
s = fluxStrip(s);

var m = s.match(/^(.*?)\s*\([^()]*\)\s*$/);
if (m && m[1].trim()) s = m[1].trim();
return s.replace(/[\s.;,]+$/g, "").trim();
}

function fluxLocalRehash(main) {
var pairs = [
["chopping block", "cutting block"], ["medium shot", "medium view"],
["low angle", "low tilt"], ["cinematic haze", "dramatic fog"],
["atmospheric haze", "dramatic fog"], ["golden hour", "gold hour"],
["ultra detailed", "ultra elaborate"], ["lumberjack", "woodsman"],
["flannel", "plaid"], ["sunlight", "daylight"], ["portrait", "likeness"],
["beautiful", "lovely"], ["forest", "woodland"], ["chips", "splinters"],
["flying", "soaring"], ["dappled", "mottled"], ["lens", "camera"],
["photorealistic", "detailed"], ["masterpiece", "gem"], ["heavy", "massive"],
["iron", "steel"], ["cedar", "oak"], ["dense", "thick"], ["pine", "timberland"],
["wood", "timber"], ["red", "crimson"], ["axe", "ax"], ["girl", "young woman"],
["neon", "glowing neon"], ["robot", "android"]
];
var esc = function (s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); };
var pattern = "\\b(" + pairs.map(function (p) { return esc(p[0]); }).join("|") + ")\\b";
var re = new RegExp(pattern, "gi");
var lookup = {};
pairs.forEach(function (p) { lookup[p[0].toLowerCase()] = p[1]; });
var out = String(" " + main + " ").replace(re, function (m) { return lookup[m.toLowerCase()] || m; });
return out.trim().replace(/\s+/g, " ").replace(/[\s.;]+$/g, "").trim() || fluxSplitMain(main);
}
function fluxBuild(main, rehash) {
main = fluxSplitMain(main);
rehash = fluxStrip(rehash).replace(/^\(|\)$/g, "").trim() || fluxLocalRehash(main);
if (!main) return "";
return main + " (" + rehash + ") " + FLUX_APPENDIX;
}
if (document.getElementById("aiPolishBtn")) document.getElementById("aiPolishBtn").addEventListener("click", async function () {
var btn = this;
if (btn.disabled) return;
var input = document.getElementById("aiPicInput");
var raw = fluxSplitMain(input.value || "");
if (!raw) { aiPicNote("Type a face idea above first — then Polish will rewrite it."); return; }

if (typeof root === "undefined" || !root.generateText) {
try { if (typeof sanitizePrompt === "function") { var __sfl = sanitizePrompt(fluxBuild(raw, fluxLocalRehash(raw)).slice(0, 2000)); input.value = __sfl.text; aiPicNote("Polished locally (AI writer unavailable)" + (__sfl.changed ? " — ⚠️ Auto-corrected unsafe terms to meet safety guidelines." : " — edit freely, then Make image.")); } else { input.value = fluxBuild(raw, fluxLocalRehash(raw)).slice(0, 2000); aiPicNote("Polished locally (AI writer unavailable) — edit freely, then Make image."); } } catch (eSFl) { try { input.value = fluxBuild(raw, fluxLocalRehash(raw)).slice(0, 2000); } catch (e) {} aiPicNote("Polished locally (AI writer unavailable) — edit freely, then Make image."); }
return;
}
btn.disabled = true;
var old = btn.textContent;
var picBtn = document.getElementById("aiPicBtn");
var picWas = picBtn ? picBtn.disabled : true;
if (picBtn) picBtn.disabled = true;
var savedValue = input.value || "";
try {
btn.textContent = "🪄…";
input.readOnly = true;
input.value = "🪄 Polishing… pass 1/2";
try { if (typeof syncAiPicTok === "function") syncAiPicTok(); } catch (eS) {}
aiPicNote("Polishing… pass 1/2 (main scene)");
var mainRes = await root.generateText({
instruction: "Rewrite the user's idea as ONE clear front-facing portrait/scene description for a text-to-image model. Comma-separated visual details only, no quotation marks, no prefix, no parentheses, no trailing period. Keep faces front-facing and centered when a person/character is present. USER IDEA: " + raw.slice(0, 500)
});
var main = fluxSplitMain(String(mainRes).trim());
if (!main) main = raw;
btn.textContent = "🪄…";
input.value = "🪄 Polishing… pass 2/2";
try { if (typeof syncAiPicTok === "function") syncAiPicTok(); } catch (eS2) {}
aiPicNote("Polishing… pass 2/2 (synonym rehash)");
var rehashRes = await root.generateText({
instruction: "Rephrase this image description using DIFFERENT synonyms with the SAME meaning, same comma-separated style, same subjects and details, no new objects, no quotation marks, no parentheses, no trailing period. DESCRIPTION: " + main.slice(0, 800)
});
var rehash = fluxStrip(String(rehashRes).trim()) || fluxLocalRehash(main);
try { if (typeof sanitizePrompt === "function") { var __sfp = sanitizePrompt(fluxBuild(main, rehash).slice(0, 2000)); input.value = __sfp.text; if (__sfp.changed) aiPicNote("⚠️ Auto-corrected unsafe terms to meet safety guidelines."); } else { input.value = fluxBuild(main, rehash).slice(0, 2000); } } catch (eSFp) { try { input.value = fluxBuild(main, rehash).slice(0, 2000); } catch (e) {} }
try { if (typeof syncAiPicTok === "function") syncAiPicTok(); } catch (eS3) {}
input.readOnly = false;
aiPicNote("");
} catch (e) { try { input.value = savedValue; } catch (eR) {} try { input.readOnly = false; } catch (eR2) {} try { if (typeof syncAiPicTok === "function") syncAiPicTok(); } catch (eS4) {} aiPicNote("⚠ Polish failed: " + ((e && e.message) || e) + " — kept your text as-is."); }
try { input.readOnly = false; } catch (eR3) {}
btn.disabled = false;
if (picBtn) picBtn.disabled = picWas;
btn.textContent = old;
});

document.getElementById("aiPicBtn").addEventListener("click", async function () {
var btn = this;
if (btn.disabled) return;
if (typeof root === "undefined" || !root.generateImage) { aiPicNote("⚠ Picture maker isn't loaded (text-to-image-plugin import missing)."); return; }
var rawPrompt = (document.getElementById("aiPicInput").value || "friendly robot portrait, front facing").trim().slice(0, 8000);
var fit = { text: rawPrompt, trimmed: false };
try { if (typeof PIC_TOKEN_UNLOCKED === "undefined" || !PIC_TOKEN_UNLOCKED) fit = trimToTokens(rawPrompt, PIC_TOKEN_BUDGET); } catch (eT) {}
rawPrompt = fit.text;
if (fit.trimmed) { try { document.getElementById("aiPicInput").value = rawPrompt; } catch (e) {} }
btn.disabled = true;
var old = btn.textContent;
var polishBtn = document.getElementById("aiPolishBtn");
var polishWas = polishBtn ? polishBtn.disabled : true;
if (polishBtn) polishBtn.disabled = true;
btn.textContent = "🖼️ dreaming…";
try { if (typeof aiPicCountStart === "function") aiPicCountStart(); } catch (eC) {}
aiPicNote(fit.trimmed ? "Trimmed to ~420 tokens to fit the model — dreaming…" : "Dreaming up your picture… (takes a few seconds)");
try { if (typeof syncAiPicTok === "function") syncAiPicTok(); } catch (e) {}
try { aiPicJumpToBottom(false); } catch (e) {}
try {
var isPolished = (typeof isFluxBuilt === "function") ? isFluxBuilt(rawPrompt) : false;
var fullPrompt = isPolished ? rawPrompt : ("front-facing portrait photo, centered face, plain background, " + rawPrompt);
var fitAll = { text: fullPrompt, trimmed: false };
try { if (typeof PIC_TOKEN_UNLOCKED === "undefined" || !PIC_TOKEN_UNLOCKED) fitAll = trimToTokens(fullPrompt, PIC_TOKEN_TOTAL); } catch (eT2) {}
fullPrompt = fitAll.text;
try { if (typeof sanitizePrompt === "function") { var __sfi = sanitizePrompt(fullPrompt); fullPrompt = __sfi.text; if (__sfi.changed) aiPicNote("⚠️ Auto-corrected unsafe terms to meet safety guidelines."); } } catch (eSFi) {}
var res = await root.generateImage({
prompt: fullPrompt,
resolution: "512x512",
guidanceScale: 30,
seed: -1,
negativePrompt: "blurry, text, watermark, scary, horror, deformed"
});
aiPicDataUrl = res.dataUrl;
aiPicFresh = true;
try { sessSet("img", aiPicDataUrl); sessSet("imgUsed", "0"); } catch (e) {}
var img = document.getElementById("aiPicEl");
img.src = aiPicDataUrl;
img.hidden = false;
document.getElementById("aiUsePicBtn").hidden = false;
try { if (typeof syncPicFrameRow === "function") syncPicFrameRow(false); } catch (eF) {}
try { if (typeof syncPicChatRow === "function") syncPicChatRow(); } catch (eC) {}
try {
var __pfN = (typeof customPoseUrls !== "undefined" && customPoseUrls) ? customPoseUrls.length : 0;
try { var __fcb2 = document.getElementById("picFrameChoice"); if (__fcb2) __fcb2.hidden = true; } catch (eHB) {}
try { if (typeof syncPicRemakeRow === "function") syncPicRemakeRow(); } catch (eRR) {}
var __rArmed = (typeof aiRemakeFrameIdx === "number" && aiRemakeFrameIdx >= 0 && aiRemakeFrameIdx < __pfN);
if (__rArmed) aiPicNote("Tap 📷 Replace Frame " + (aiRemakeFrameIdx + 1) + " to swap it in.");
else if (__pfN > 0 || aiPicFromStop) aiPicNote("Tap 📷 Use Picture to save it as frame " + (__pfN + 1) + " of 12.");
else aiPicNote("");
} catch (ePN) { aiPicNote(""); }

try { aiPicJumpToBottom(false); } catch (e) {}
try { if (img.decode) await img.decode().catch(function () {}); } catch (e) {}
try { aiPicJumpToBottom(true); } catch (e) {}
} catch (e) { aiPicNote("⚠ Picture failed: " + ((e && e.message) || e)); try { aiPicJumpToBottom(true); } catch (e2) {} }
try { if (typeof aiPicCountStop === "function") aiPicCountStop(); } catch (eC2) {}
btn.disabled = false;
if (polishBtn) polishBtn.disabled = polishWas;
btn.textContent = old;
});

var picPlayBtn = document.getElementById("picPlayBtn");
if (picPlayBtn) picPlayBtn.addEventListener("click", function () {
try {
if (typeof toggleTrackPlay === "function") { toggleTrackPlay({ anchor: picPlayBtn }); return; }
var hasTrack = (typeof customAudioUrl !== "undefined" && customAudioUrl) ||
(typeof song !== "undefined" && song && song.getAttribute("src"));
if (!hasTrack) { try { if (typeof customAudioInput !== "undefined" && customAudioInput) customAudioInput.click(); } catch (eN) {} return; }
if (song.paused) { if (typeof playSong === "function") playSong(); }
else song.pause();
} catch (e) {}
});
var picAudioBtn = document.getElementById("picAudioBtn");
if (picAudioBtn) picAudioBtn.addEventListener("click", function () {
try { if (typeof customAudioInput !== "undefined" && customAudioInput) customAudioInput.click(); } catch (e) {}
});
var picVoiceBtn = document.getElementById("picVoiceBtn");
if (picVoiceBtn) picVoiceBtn.addEventListener("click", function () {
try {
var p = document.getElementById("aiVoicePanel");
if (typeof showPanel === "function" && p) { showPanel("aiVoice"); if (typeof parkOnPanel === "function") parkOnPanel(p); }
else if (p) p.hidden = false;
} catch (e) {}
});

function syncPicSuite() {
try {
var av = false;
try { av = (typeof isAvatar === "function") ? !!isAvatar() : !!(typeof avatarMode !== "undefined" && avatarMode); } catch (e) {}
var a = document.getElementById("picAvatarBtn"), m = document.getElementById("picMascotBtn");
if (a) a.classList.toggle("picked", !!av);
if (m) m.classList.toggle("picked", !av);
var fa = document.getElementById("picFrameAvatarBtn"), fm = document.getElementById("picFrameMascotBtn");
if (fa) fa.classList.toggle("picked", !!av);
if (fm) fm.classList.toggle("picked", !av);
} catch (e) {}
}
function picSetSuite(toAvatar) {
try { if (typeof snapshotPoseFrame === "function") snapshotPoseFrame(); } catch (eF) {}
try { if (typeof touchMode === "function") touchMode(); } catch (e) {}
try {
if (typeof setAvatarMode === "function") setAvatarMode(!!toAvatar, { keepPanel: true });
else { try { avatarMode = !!toAvatar; } catch (e2) {} }
} catch (e) {}
try { if (typeof stampFrameSuite === "function") stampFrameSuite(); } catch (eST) {}
try {
var p = document.getElementById("aiPicPanel");
if (typeof showPanel === "function" && p && p.hidden) showPanel("aiPic");
else if (p) p.hidden = false;
} catch (e) {}
try { syncPicSuite(); } catch (e) {}
try { if (typeof syncChatWho === "function") syncChatWho(); } catch (e) {}
try { if (typeof syncModeToggle === "function") syncModeToggle(); } catch (e) {}
try { if (typeof parkOnPanel === "function") parkOnPanel(document.getElementById("aiPicPanel"), true); } catch (e) {}
}
var picAvatarBtn = document.getElementById("picAvatarBtn");
if (picAvatarBtn) picAvatarBtn.addEventListener("click", function () { picSetSuite(true); });
var picMascotBtn = document.getElementById("picMascotBtn");
if (picMascotBtn) picMascotBtn.addEventListener("click", function () { picSetSuite(false); });
var aiEditBtn = document.getElementById("aiEditBtn");
if (aiEditBtn) aiEditBtn.addEventListener("click", function () {
try { if (typeof editCurrentFrameInCal === "function") editCurrentFrameInCal(); } catch (e) {}
});
var aiPicEl = document.getElementById("aiPicEl");
if (aiPicEl) aiPicEl.addEventListener("click", function () {
try {
var use = document.getElementById("aiUsePicBtn");
if (use && !use.hidden) { use.click(); return; }
if (typeof showPanel === "function") { showPanel("cal"); if (typeof parkOnPanel === "function") parkOnPanel(document.getElementById("calPanel")); }
} catch (e) {}
});

function syncPicFrameRow(hint) {
try {
var row = document.getElementById("picFrameRow"), sel = document.getElementById("picFrameSel");
if (!row || !sel) return;
var brow = document.getElementById("picBackRow");
var n = (typeof customPoseUrls !== "undefined" && customPoseUrls) ? customPoseUrls.length : 0;
if (!aiPicDataUrl || n < 2) {
row.hidden = true;
try { if (brow) brow.hidden = !(n >= 2); } catch (eB) {}
if (hint) {
if (n < 2) aiPicNote("Upload a pose set in the 🎞️ Creator first — then its frames list here.");
else aiPicNote("Dream up a picture first — then pick its frame below.");
}
return;
}
var keep = -1;
try { keep = sel.selectedIndex; } catch (eK) {}
sel.innerHTML = "";
for (var i = 0; i < n; i++) {
var o = document.createElement("option");
var nm = "";
try { nm = (typeof customPoseNames !== "undefined" && customPoseNames[i]) || ""; } catch (eN) {}
o.value = String(i);
o.textContent = "Frame " + (i + 1) + (nm ? " · " + nm : "");
sel.appendChild(o);
}
try { sel.selectedIndex = (keep >= 0 && keep < n) ? keep : ((typeof customPoseIdx === "number" && customPoseIdx >= 0 && customPoseIdx < n) ? customPoseIdx : 0); } catch (eS) {}
row.hidden = false;
try { if (brow) brow.hidden = false; } catch (eB2) {}
if (hint) aiPicNote("Pick the frame, tap 📷 Use for frame — repeat up to 12, then 🎞️ Back to Creator to park points.");
} catch (e) {}
}

function syncPicChatRow() {
try {
var row = document.getElementById("picChatRow");
if (!row) return;
row.hidden = !((typeof aiPicChatReturn !== "undefined" && aiPicChatReturn) && (typeof aiPicDataUrl !== "undefined" && aiPicDataUrl));
} catch (e) {}
}
var picChatBtn = document.getElementById("picChatBtn");
if (picChatBtn) picChatBtn.addEventListener("click", function () {
if (typeof aiPicDataUrl === "undefined" || !aiPicDataUrl) { aiPicNote("Dream up a picture first."); return; }
try { if (typeof installChatPhoto === "function") installChatPhoto(aiPicDataUrl, true); } catch (e) {}
try { sessSet("img", aiPicDataUrl); sessSet("imgUsed", "1"); } catch (e) {}
try { aiPicFresh = false; aiPicPending = false; aiPicMode = false; } catch (e) {}
try { avatarMode = true; MODE = "avatar"; } catch (e) {}
try { if (typeof syncModeToggle === "function") syncModeToggle(); } catch (e) {}
try { if (typeof syncChatWho === "function") syncChatWho(); } catch (e) {}
try { aiPicChatReturn = false; } catch (e) {}
try { syncPicChatRow(); } catch (e) {}
try { if (typeof showPanel === "function") showPanel("chat"); } catch (e) {}
try { if (typeof parkOnPanel === "function") parkOnPanel(document.getElementById("chatPanel"), true); } catch (e) {}
try { if (typeof chatNote === "function") chatNote("New face on — it talks back with its own video download."); } catch (e) {}
});

function syncAiPicTok() {try {
var el = document.getElementById("aiPicInput"), out = document.getElementById("aiPicTokNote");
if (!el || !out) return;
var n = approxTokens(el.value || "");
out.textContent = "≈" + n + " tokens" + (n > 1024 ? " — past the model's ~1024 read" : " — the model reads at most ~1024");
} catch (e) {}
}
(function () {
try {
var el = document.getElementById("aiPicInput");
if (el) el.addEventListener("input", syncAiPicTok);
syncAiPicTok();
} catch (e) {}
})();

var SESS_KEY = "sinfinite.sess.";
function sessSet(k, v) {
try {
if (v === null || v === undefined) sessionStorage.removeItem(SESS_KEY + k);
else sessionStorage.setItem(SESS_KEY + k, v);
} catch (e) {}
}
function sessGet(k) {
try { return sessionStorage.getItem(SESS_KEY + k); } catch (e) { return null; }
}

["aiPicInput", "aiScriptEl", "aiTopicInput", "chatInput", "chatPicInput"].forEach(function (id) {
var el = document.getElementById(id);
if (!el) return;
try {
var saved = sessGet(id);
if (saved !== null && saved !== "" && !el.value) el.value = saved;
} catch (e) {}
el.addEventListener("input", function () { sessSet(id, el.value); });
});

function sessDirty() {
try {
try { if (typeof window !== "undefined" && window.__expectUnload) return false; } catch (eX) {}
var picPrompt = ((document.getElementById("aiPicInput") || {}).value || "").trim();
var faceIdea = ((document.getElementById("chatPicInput") || {}).value || "").trim();
var script = ((document.getElementById("aiScriptEl") || {}).value || "").trim();
var imgShown = !!(document.getElementById("aiPicEl") && !document.getElementById("aiPicEl").hidden);
var imgUnused = imgShown && sessGet("imgUsed") !== "1";
var stopUnsaved = false;
try { stopUnsaved = (typeof stopNeedsSave === "function") ? stopNeedsSave() : false; } catch (eSU) {}
return picPrompt !== "" || faceIdea !== "" || script !== "" || imgUnused || aiVoiceUnsaved || stopUnsaved;
} catch (e) { return false; }
}
window.addEventListener("beforeunload", function (e) {
if (!sessDirty()) return;
e.preventDefault();
e.returnValue = "";
});

(function restoreAiPic() {
var url = sessGet("img");
if (!url) return;
aiPicDataUrl = url;
try { aiPicFresh = sessGet("imgUsed") !== "1"; } catch (e) { aiPicFresh = true; }
var img = document.getElementById("aiPicEl");
if (img) { img.src = url; img.hidden = false; }
var use = document.getElementById("aiUsePicBtn");
if (use) use.hidden = false;
})();

