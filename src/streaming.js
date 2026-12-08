var mediaRecorder = null;
var recordedChunks = [];
var lastTakeUrl = null;
var lastTakeBlob = null;
var recorderError = "";

function note(t) {
var el = document.getElementById("assetNote");
if (!el) return;

try {
var tx = document.getElementById("assetNoteText");
if (tx) tx.textContent = t; else el.textContent = t;
} catch (e) { el.textContent = t; }
el.hidden = false;
try {
if (typeof noteTimer !== "undefined" && noteTimer) clearTimeout(noteTimer);
} catch (e) {}
try {
noteTimer = setTimeout(function () { try { el.hidden = true; } catch (e2) {} }, 6000);
} catch (e) {}
}
var noteTimer = 0;
try {
var _noteX = document.getElementById("assetNoteX");
if (_noteX) _noteX.addEventListener("click", function () {
try { document.getElementById("assetNote").hidden = true; } catch (e) {}
try { if (typeof noteTimer !== "undefined" && noteTimer) clearTimeout(noteTimer); } catch (e2) {}
});
} catch (e) {}

function pickMime() {
var cands = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm"];
for (var i = 0; i < cands.length; i++) {
try { if (window.MediaRecorder && MediaRecorder.isTypeSupported(cands[i])) return cands[i]; } catch (e) {}
}
return "";
}

var TAKE_HIGH_MP4 = "video/mp4;codecs=avc1.640028,mp4a.40.2";
function pickMp4Mime() {
var cands = [TAKE_HIGH_MP4, "video/mp4"];
for (var i = 0; i < cands.length; i++) {
try { if (window.MediaRecorder && MediaRecorder.isTypeSupported(cands[i])) return cands[i]; } catch (e) {}
}
return "";
}




function pickTakeMime(stream) {
try {
if (window.MediaRecorder && typeof MediaRecorder.isTypeSupported === "function" && stream) {
if (MediaRecorder.isTypeSupported(TAKE_HIGH_MP4)) {
try {
var probe = new MediaRecorder(stream, { mimeType: TAKE_HIGH_MP4 });
if (/avc1\.64/i.test(probe.mimeType || "")) return TAKE_HIGH_MP4;
} catch (eP) {}
}
}
} catch (e) {}
try { var w = pickMime(); if (w) return w; } catch (e2) {}
return "video/mp4";
}

function takeTag() {
try { if (typeof mediaRecorder !== "undefined" && mediaRecorder && /mp4/i.test(mediaRecorder.mimeType || "")) return "MP4"; } catch (e) {}
return "WebM";
}
function takeStamp() {
var d = new Date(), p2 = function (n) { return ("0" + n).slice(-2); };
return d.getFullYear() + p2(d.getMonth() + 1) + p2(d.getDate()) + "-" + p2(d.getHours()) + p2(d.getMinutes()) + p2(d.getSeconds());
}
function songTakeBase() {
var stamp = takeStamp(), bundled = true;
try { bundled = !(typeof usesBundledTrack === "function" && !usesBundledTrack()); } catch (e) { bundled = true; }
if (bundled) return "DroidShane_Crazy_Remix_" + stamp;
return "userfiles_" + stamp + "_useraudio";
}
function syncTakeBtn() {
try {
var db = document.getElementById("downloadBtn");
if (db && typeof creating !== "undefined" && !creating) {
if (typeof setMenuTileLabel === "function") setMenuTileLabel(db, "📥 Download the video");
else db.textContent = "📥 Download the video";
}
} catch (e) {}
}


(function () {
var d = document.getElementById("downloadBtn"), m = document.getElementById("downloadMainBtn");
if (!d || !m) return;
m.addEventListener("click", function () { try { d.click(); } catch (e) {} });
var sync = function () { try { var dt = (typeof menuTileLabel === "function") ? menuTileLabel(d) : d.textContent; if (m.textContent !== dt) m.textContent = dt; m.disabled = !!d.disabled; } catch (e) {} };
try { new MutationObserver(sync).observe(d, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ["disabled"] }); } catch (e) {}
try { sync(); } catch (e) {}
})();

function ensureRecorder() {
recorderError = "";
if (mediaRecorder || !window.MediaRecorder) {
try { syncTakeBtn(); } catch (e) {}
if (!mediaRecorder && !window.MediaRecorder) recorderError = "this browser has no MediaRecorder";
return;
}
var tracks = [];
var canCapture = false;
try { canCapture = !!(typeof stage !== "undefined" && stage && stage.captureStream); } catch (e) {}
try { if (canCapture) tracks = tracks.concat(stage.captureStream(30).getVideoTracks()); } catch (e) {}
if (typeof mediaDest !== "undefined" && mediaDest) tracks = tracks.concat(mediaDest.stream.getAudioTracks());
if (!tracks.length) {
recorderError = !canCapture ? "this browser can't capture canvas video" : "no audio/video tracks yet — press ▶ Sing once first";
return;
}
var mime = "";
try { mime = pickTakeMime(new MediaStream(tracks)) || pickMp4Mime() || pickMime(); } catch (e) { try { mime = pickMp4Mime() || pickMime(); } catch (e2) {} }
try {

var opts = { videoBitsPerSecond: 8000000, audioBitsPerSecond: 128000 };
if (mime) opts.mimeType = mime;
mediaRecorder = new MediaRecorder(new MediaStream(tracks), opts);
} catch (e) { mediaRecorder = null; recorderError = "the recorder wouldn't start (" + ((e && e.name) || "blocked") + ")"; return; }
mediaRecorder.onerror = function () {

try { takeStoppedEarly = true; } catch (e) {}
try { if (mediaRecorder && mediaRecorder.state === "recording") mediaRecorder.stop(); } catch (e) {}
};
mediaRecorder.ondataavailable = function (e) {
if (e.data && e.data.size) {
recordedChunks.push(e.data);
if (creating) {
var mb = recordedChunks.reduce(function (a, c) { return a + c.size; }, 0) / 1048576;
note("⏳ Creating your " + takeTag() + " — " + mb.toFixed(1) + " MB so far. Keep this tab open; it downloads automatically at the end (⏹ Stop Take ends early + downloads).");
}
}
};
mediaRecorder.onstop = saveTake;
try { syncTakeBtn(); } catch (e) {}
}

function saveTake() {
var wasCreating = creating;
var stoppedEarly = false;
try { stoppedEarly = !!takeStoppedEarly; takeStoppedEarly = false; } catch (e) {}
creating = false;
try { EXPORT_BLEND = false; } catch (e) {}
try { EXPORT_SONG_TAKE = false; } catch (e) {}
if (typeof restoreGuidesAfterTake === "function") restoreGuidesAfterTake();
var dlb = document.getElementById("downloadBtn");
if (dlb) { dlb.disabled = false; try { if (typeof setMenuTileLabel === "function") setMenuTileLabel(dlb, "📥 Download the video"); else dlb.textContent = "📥 Download the video"; } catch (e) { try { dlb.textContent = "📥 Download the video"; } catch (e2) {} } }
if (!wasCreating) { recordedChunks = []; return; }
if (!recordedChunks.length) { note("Nothing was recorded — try the download again."); return; }
var tag = takeTag(), ext = (tag === "MP4") ? "mp4" : "webm";
var takeBase = songTakeBase();
var blob = new Blob(recordedChunks, { type: (tag === "MP4") ? "video/mp4" : "video/webm" });
var url = URL.createObjectURL(blob);
if (lastTakeUrl) { try { URL.revokeObjectURL(lastTakeUrl); } catch (e) {} }
lastTakeUrl = url;
lastTakeBlob = blob;
var mp4b = document.getElementById("mp4Btn");

if (mp4b) { mp4b.hidden = (tag === "MP4"); }
var a = document.createElement("a");
a.href = url;
a.download = takeBase + "." + ext;
document.body.appendChild(a); a.click(); a.remove();
setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) {} }, 60000);
var fmtNote = "";
try {
var gotMime = (mediaRecorder && mediaRecorder.mimeType) || "";
if (/avc1\.64/i.test(gotMime)) fmtNote = " High-profile MP4 — uploads straight to YouTube, no conversion needed.";
else if (tag === "MP4") fmtNote = " Heads-up: this browser couldn't write the High-profile MP4, so YouTube may reject this file — the WebM fallback (or a YouCut pass) fixes it.";
else fmtNote = " WebM uploads straight to YouTube as-is.";
} catch (eFN) { fmtNote = ((tag === "MP4") ? " No conversion needed." : ""); }
note("Your " + tag + " is downloading — " + takeBase + "." + ext + " (" + (blob.size / 1048576).toFixed(1) + " MB)." + (stoppedEarly ? " Stopped early — that's your clip so far." : " Thanks for listening all the way through!") + fmtNote);
}

singBtn.addEventListener("click", function () {
ensureGraph();

try {
if (mediaRecorder && mediaRecorder.state === "inactive" && mediaDest) {
var hasAudio = false;
try {
var s = mediaRecorder.stream;
if (s && s.getAudioTracks && s.getAudioTracks().length) hasAudio = true;
} catch (e) {}
if (!hasAudio) mediaRecorder = null;
}
} catch (e) {}
ensureRecorder();
});

song.addEventListener("play", function () {

if (typeof tailT !== "undefined" && tailT) { try { clearTimeout(tailT); } catch (e) {} tailT = null; }
try { if (typeof tailIv !== "undefined" && tailIv) { clearInterval(tailIv); tailIv = null; } } catch (eIv) {}
if (creating && mediaRecorder && mediaRecorder.state === "inactive") {
recordedChunks = [];
try { mediaRecorder.start(1000); } catch (e) {}
}
});

var tailT = null;
var tailIv = null;
function stopTakeSoon() {
if (!mediaRecorder || mediaRecorder.state !== "recording") return;
if (tailT) return;
var t0s = 0;
try { t0s = performance.now(); } catch (eT0s) {}
tailIv = setInterval(function () {
try {
if (typeof analyser !== "undefined" && analyser && typeof td !== "undefined" && td) {
analyser.getByteTimeDomainData(td);
var pks = 0;
for (var qs = 0; qs < td.length; qs += 9) { var vs2 = Math.abs(td[qs] - 128) / 128; if (vs2 > pks) pks = vs2; }
if (pks > 0.03) t0s = performance.now();
}
} catch (ePs) {}
var els = 0;
try { els = performance.now() - t0s; } catch (eEs) {}
if (els > 800) {
try { clearInterval(tailIv); } catch (eCis) {}
tailIv = null;
try { clearTimeout(tailT); } catch (eCts) {}
tailT = null;
try { try { mediaRecorder.requestData(); } catch (eRq) {} } catch (eRq2) {}
try { if (mediaRecorder && mediaRecorder.state === "recording") mediaRecorder.stop(); } catch (eSt) {}
}
}, 150);
tailT = setTimeout(function () {
tailT = null;
try { if (tailIv) clearInterval(tailIv); } catch (eCi2) {}
tailIv = null;
try { try { mediaRecorder.requestData(); } catch (eRq3) {} } catch (eRq4) {}
try { if (mediaRecorder && mediaRecorder.state === "recording") mediaRecorder.stop(); } catch (e) {}
}, 3500);
}
song.addEventListener("pause", stopTakeSoon);
song.addEventListener("ended", stopTakeSoon);

var creating = false;
var takeStoppedEarly = false;
document.getElementById("downloadBtn").addEventListener("click", function () {
if (creating) {

try { if (typeof tailT !== "undefined" && tailT) { clearTimeout(tailT); } } catch (e) {}
try { tailT = null; } catch (e2) {}
try { if (typeof tailIv !== "undefined" && tailIv) { clearInterval(tailIv); } } catch (eI2) {}
try { tailIv = null; } catch (e3) {}
var wasLive = false;
try { wasLive = !!(mediaRecorder && mediaRecorder.state === "recording"); } catch (e) {}
if (wasLive) {
try { takeStoppedEarly = true; } catch (e) {}
note("⏹ Stopping — your clip so far is downloading…");
try { mediaRecorder.stop(); } catch (e) {}
try { if (typeof song !== "undefined" && song && !song.paused) song.pause(); } catch (e) {}
return;
}

creating = false;
try { EXPORT_BLEND = false; } catch (e) {}
try { EXPORT_SONG_TAKE = false; } catch (e) {}
if (typeof restoreGuidesAfterTake === "function") restoreGuidesAfterTake();
var btn0 = document.getElementById("downloadBtn");
if (btn0) { btn0.disabled = false; try { if (typeof setMenuTileLabel === "function") setMenuTileLabel(btn0, "📥 Download the video"); else btn0.textContent = "📥 Download the video"; } catch (e) {} }
recordedChunks = [];
try { if (typeof song !== "undefined" && song && !song.paused) song.pause(); } catch (e) {}
note("⏹ Take stopped — nothing recorded yet. Tap 📥 Download Video to try again.");
return;
}
ensureGraph(); ensureRecorder();



try {
if (mediaRecorder && mediaRecorder.state === "inactive" && (typeof mediaDest !== "undefined") && mediaDest) {
var hasAudio0 = false;
try { var s0 = mediaRecorder.stream; if (s0 && s0.getAudioTracks && s0.getAudioTracks().length) hasAudio0 = true; } catch (e) {}
if (!hasAudio0) mediaRecorder = null;
}
} catch (eB) {}
ensureRecorder();
if (!mediaRecorder) { note("📵 Can't record video here" + (recorderError ? " — " + recorderError + "." : ".") + " Desktop Chrome/Edge catch the full song."); return; }
recordedChunks = [];
creating = true;
try { EXPORT_BLEND = true; } catch (e) {}
try { EXPORT_SONG_TAKE = true; } catch (e) {}
if (typeof hideGuidesForTake === "function") hideGuidesForTake();
var btn = document.getElementById("downloadBtn");
btn.disabled = false;
var tag0 = "WebM";
try { tag0 = takeTag(); } catch (e) {}
try { if (typeof setMenuTileLabel === "function") setMenuTileLabel(btn, "⏹ Stop Take"); else btn.textContent = "⏹ Stop Take"; } catch (eT) { try { btn.textContent = "⏹ Stop Take"; } catch (eT2) {} }
note("⏳ Recording your " + tag0 + " from here — keep this tab open; it downloads automatically at the end. Tap ⏹ Stop Take to end early — what you've got so far still downloads.");
try { if (actx.state === "suspended") actx.resume(); } catch (e) {}



try {
var dur = 0, pos = 0, ended = false;
try { dur = song.duration || 0; } catch (eD) {}
try { pos = song.currentTime || 0; } catch (eP0) {}
try { ended = !!song.ended; } catch (eE) {}
if (ended || (dur > 0 && pos >= dur - 0.25)) { try { song.currentTime = 0; } catch (eR) {} }
} catch (eP1) {}
song.play().catch(function (err) {
creating = false;


try { if (typeof mediaRecorder !== "undefined" && mediaRecorder && mediaRecorder.state === "recording") mediaRecorder.stop(); } catch (eS) {}
btn.disabled = false; try { if (typeof setMenuTileLabel === "function") setMenuTileLabel(btn, "📥 Download the video"); else btn.textContent = "📥 Download the video"; } catch (e) { try { btn.textContent = "📥 Download the video"; } catch (e2) {} }
try { EXPORT_SONG_TAKE = false; } catch (e) {}
if (typeof restoreGuidesAfterTake === "function") restoreGuidesAfterTake();
try {
if (typeof notePlayFailure === "function") notePlayFailure(err);
else note("🔇 The song wouldn't play — allow audio autoplay for this page, then tap 📥 Download Video again.");
} catch (e) {}
});

setTimeout(function () {
if (creating && mediaRecorder && mediaRecorder.state === "inactive" && !song.paused) {
recordedChunks = [];
try { mediaRecorder.start(1000); } catch (e) {}
}
}, 400);
});
