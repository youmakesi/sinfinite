var mediaRecorder = null;
var recordedChunks = [];
var lastTakeUrl = null;
var lastTakeBlob = null;
var recorderError = "";

function note(t, ms) {
var el = document.getElementById("assetNote");
if (!el) return;
try {
var tx = document.getElementById("assetNoteText");
if (tx) tx.textContent = t; else el.textContent = t;
} catch (e) { el.textContent = t; }
el.hidden = false;
try {
if (typeof noteTimer !== "undefined" && noteTimer) clearTimeout(noteTimer);
noteTimer = 0;
} catch (e) {}
var sticky = false;
try { sticky = (typeof creating !== "undefined" && !!creating); } catch (eS) {}
try { if (sticky) el.classList.add("rec"); else el.classList.remove("rec"); } catch (eC) {}
try { var nx0 = document.getElementById("assetNoteX"); if (nx0) nx0.textContent = sticky ? "⏹ Stop & Save" : "✕"; } catch (eX) {}
if (sticky) return;
try {
var wait = (+ms > 0) ? (+ms) : 6000;
noteTimer = setTimeout(function () { try { el.hidden = true; } catch (e2) {} }, wait);
} catch (e) {}
}
var takeMb = 0;
var takeTotalSec = 0;
var takeDoneAt = 0;
var takeNoteIv = null;
function takeFmtSec(s) {
try {
s = Math.max(0, Math.floor(+s || 0));
var m = Math.floor(s / 60), r = s % 60;
return m + ":" + (r < 10 ? "0" + r : "" + r);
} catch (e) { return "0:00"; }
}
function takeProgressText() {
var tag = "WebM", el = 0, mb = 0, tot = 0;
try { tag = takeTag(); } catch (e) {}
try { if (typeof takeDurationMs === "function") el = (takeDurationMs() || 0) / 1000; } catch (e2) {}
try { mb = +takeMb || 0; } catch (e3) {}
try { tot = +takeTotalSec || 0; } catch (e4) {}
var pos = takeFmtSec(el) + (tot > 0 ? " / " + takeFmtSec(tot) : "");
if (!(tot > 0)) {
try {
var d = 0, tE2 = -1;
try { d = +song.duration || 0; } catch (eD) {}
try { tE2 = +song._exportTrimEnd || -1; } catch (eT) {}
var end2 = (tE2 > 0 ? tE2 : d);
if (end2 > 0) pos = takeFmtSec(el) + " / ~" + takeFmtSec(end2);
} catch (eF) {}
}
return "🔴 RECORDING " + pos + " — " + mb.toFixed(1) + " MB so far. The song is playing because your " + tag + " is being recorded right now — keep this tab open. It downloads by itself at the end. Tap ⏹ Stop & Save Take to finish early.";
}
function takeNoteWrite(t) {
try {
var el = document.getElementById("assetNote");
if (!el) return;
var tx = document.getElementById("assetNoteText");
if (tx) tx.textContent = t; else el.textContent = t;
el.hidden = false;
el.classList.add("rec");
} catch (e) {}
}
function takeNoteStart() {
try { if (takeNoteIv) { clearInterval(takeNoteIv); } } catch (e) {}
takeNoteIv = null;
try {
takeNoteIv = setInterval(function () {
try {
var still = false;
try { still = (typeof creating !== "undefined" && !!creating); } catch (eS) {}
if (!still) { takeNoteStop(); return; }
takeNoteWrite(takeProgressText());
} catch (e) {}
}, 500);
} catch (e) {}
}
function takeNoteStop() {
try { if (takeNoteIv) clearInterval(takeNoteIv); } catch (e) {}
takeNoteIv = null;
try {
var el = document.getElementById("assetNote");
if (el && !(typeof creating !== "undefined" && !!creating)) el.classList.remove("rec");
} catch (e2) {}
try {
var nx2 = document.getElementById("assetNoteX");
if (nx2 && !(typeof creating !== "undefined" && !!creating)) nx2.textContent = "✕";
} catch (e3) {}
}
var noteTimer = 0;
try {
var _noteX = document.getElementById("assetNoteX");
if (_noteX) _noteX.addEventListener("click", function () {
try { if (typeof creating !== "undefined" && !!creating) { try { var d = document.getElementById("downloadBtn"); if (d) d.click(); } catch (eD) {} return; } } catch (eC) {}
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

var TAKE_HIGH_MP4 = "video/mp4;codecs=avc1,mp4a.40.2";
function pickMp4Mime() {
var cands = [TAKE_HIGH_MP4, "video/mp4"];
for (var i = 0; i < cands.length; i++) {
try { if (window.MediaRecorder && MediaRecorder.isTypeSupported(cands[i])) return cands[i]; } catch (e) {}
}
return "";
}




function pickTakeMime(stream) {
var cands = [TAKE_HIGH_MP4, "video/mp4", "video/webm;codecs=vp9,opus", "video/webm"];
for (var i = 0; i < cands.length; i++) {
try { if (window.MediaRecorder && MediaRecorder.isTypeSupported(cands[i])) return cands[i]; } catch (e) {}
}
return "";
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
if (bundled) {
try { return "DroidShane_" + playlistTakeToken(currentBundledKind()) + "_" + stamp; } catch (e) {}
return "DroidShane_Fill_In_The_Blank_" + stamp;
}
return "userfiles_" + stamp + "_useraudio";
}
function syncTakeBtn() {
try {
var db = document.getElementById("downloadBtn");
if (db && typeof creating !== "undefined" && !creating) {
if (typeof setMenuTileLabel === "function") setMenuTileLabel(db, "📥 Save Vid");
else db.textContent = "📥 Save Vid";
}
} catch (e) {}
}


(function () {
var d = document.getElementById("downloadBtn"), m = document.getElementById("downloadMainBtn");
if (!d || !m) return;
m.addEventListener("click", function () { try { d.click(); } catch (e) {} });
var sync = function () { try { var dt = (typeof menuTileLabel === "function") ? menuTileLabel(d) : d.textContent; try { dt = String(dt).replace(/Save Vid$/, "Save Video"); } catch (eR) {} if (m.textContent !== dt) m.textContent = dt; m.disabled = !!d.disabled; } catch (e) {} };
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
try { takeMb = recordedChunks.reduce(function (a, c) { return a + c.size; }, 0) / 1048576; } catch (eM) {}
try {
var still = false;
try { still = (typeof creating !== "undefined" && !!creating); } catch (eS) {}
if (still) takeNoteWrite(takeProgressText());
} catch (eN) {}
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
try { takeNoteStop(); } catch (e) {}
try { EXPORT_BLEND = false; } catch (e) {}
try { EXPORT_SONG_TAKE = false; } catch (e) {}
if (typeof restoreGuidesAfterTake === "function") restoreGuidesAfterTake();
try { var an = document.getElementById("assetNote"); if (an) an.classList.remove("rec"); } catch (eR) {}
var dlb = document.getElementById("downloadBtn");
if (dlb) { dlb.disabled = false; try { if (typeof setMenuTileLabel === "function") setMenuTileLabel(dlb, "📥 Save Vid"); else dlb.textContent = "📥 Save Vid"; } catch (e) { try { dlb.textContent = "📥 Save Vid"; } catch (e2) {} } }
if (!wasCreating) {
recordedChunks = [];
try { if (typeof takeDoneAt !== "undefined" && takeDoneAt && Date.now() - takeDoneAt < 8000) note("⏹ Take stopped."); } catch (eS) {}
return;
}
try { takeDoneAt = Date.now(); } catch (eD) {}
if (!recordedChunks.length) { note("Nothing was recorded — try the download again."); return; }
var tag = takeTag(), ext = (tag === "MP4") ? "mp4" : "webm";
var takeBase = songTakeBase();
try { if (typeof takeMarkStop === "function") takeMarkStop(); } catch (eMS) {}
var dur = 0;
try { if (typeof takeDurationMs === "function") dur = takeDurationMs(); } catch (eDM) {}
var raw = null;
try { raw = new Blob(recordedChunks, { type: (tag === "MP4") ? "video/mp4" : "video/webm" }); } catch (eB) { raw = null; }
try { recordedChunks = []; } catch (eRC) {}
if (!raw) { note("Nothing was recorded — try the download again."); return; }
var finishDl = function (finalBlob) {
try {
var fb = finalBlob || raw;
var url = URL.createObjectURL(fb);
if (lastTakeUrl) { try { URL.revokeObjectURL(lastTakeUrl); } catch (e) {} }
lastTakeUrl = url;
lastTakeBlob = fb;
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
if (/avc1/i.test(gotMime)) fmtNote = " High-profile MP4 — uploads straight to YouTube, no conversion needed.";
else if (tag === "MP4") fmtNote = " MP4 ready — uploads straight to YouTube, no conversion needed.";
else fmtNote = " WebM uploads straight to YouTube as-is.";
} catch (eFN) { fmtNote = ((tag === "MP4") ? " No conversion needed." : ""); }
note("✅ Recording finished — your " + tag + " is downloading — " + takeBase + "." + ext + " (" + (fb.size / 1048576).toFixed(1) + " MB)." + (stoppedEarly ? " Stopped early — that's your clip so far." : " Thanks for listening all the way through!") + fmtNote, 12000);
} catch (eDL) {}
};
if (tag !== "MP4" && dur > 0 && typeof takeWebmPatch === "function") { try { takeWebmPatch(raw, dur).then(function (pb) { finishDl(pb || raw); }, function () { finishDl(raw); }); } catch (eWP) { finishDl(raw); } return; }
finishDl(raw);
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

try { if (song._awaitExportSeek) return; } catch (eAW) {}
if (typeof tailT !== "undefined" && tailT) { try { clearTimeout(tailT); } catch (e) {} tailT = null; }
try { if (typeof tailIv !== "undefined" && tailIv) { clearInterval(tailIv); tailIv = null; } } catch (eIv) {}
if (creating && mediaRecorder && mediaRecorder.state === "inactive") {
recordedChunks = [];
try { if (typeof ensureGraph === "function") ensureGraph(); } catch (eG0) {}
try { if (typeof actx !== "undefined" && actx && actx.state === "suspended") actx.resume(); } catch (eR0) {}
try { if (typeof takeMarkStart === "function") takeMarkStart(); } catch (eM) {}
try { takeNoteStart(); } catch (eNS0) {}
try { mediaRecorder.start(); } catch (e) {}
}
});

var tailT = null;
var tailIv = null;
function stopTakeSoon(hardEnd) {
if (!mediaRecorder || mediaRecorder.state !== "recording") return;
if (tailT) return;
var hard = (hardEnd === true);
var t0s = 0;
try { t0s = performance.now(); } catch (eT0s) {}
 tailIv = setInterval(function () {
 try {
  var intended = false;
  try { var fa = document.getElementById("frameAudioEl"); if (fa && !fa.paused && !fa.ended) intended = true; } catch (eFa) {}
  if (intended && !hard) t0s = performance.now();
 } catch (ePs) {}
 var els = 0;
 try { els = performance.now() - t0s; } catch (eEs) {}
 // ~1s flush after the intended audio stops (or after a trim end) so the encoder tail survives, but unrelated audio afterwards is not captured or allowed to extend the take
 if (els > 1200) {
 try { clearInterval(tailIv); } catch (eCis) {}
 tailIv = null;
 try { clearTimeout(tailT); } catch (eCts) {}
 tailT = null;
 try { try { mediaRecorder.requestData(); } catch (eRq) {} } catch (eRq2) {}
 try { if (mediaRecorder && mediaRecorder.state === "recording") mediaRecorder.stop(); } catch (eSt) {}
 }
 }, 150);
 // Safety cap only - the rule above normally ends the take. Audio can legitimately keep playing long past a song pause (frame clips when a pose step pauses the song, long yell tails), so this must never cut a take that is still audibly playing.
 tailT = setTimeout(function () {
 tailT = null;
 try { if (tailIv) clearInterval(tailIv); } catch (eCi2) {}
 tailIv = null;
 try { try { mediaRecorder.requestData(); } catch (eRq3) {} } catch (eRq4) {}
 try { if (mediaRecorder && mediaRecorder.state === "recording") mediaRecorder.stop(); } catch (e) {}
 }, 120000);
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
try { takeNoteStop(); } catch (eT) {}
try { takeDoneAt = Date.now(); } catch (eD) {}
note("⏹ Stopping — finishing your clip so it can download…");
try { mediaRecorder.stop(); } catch (e) {}
try { if (typeof song !== "undefined" && song && !song.paused) song.pause(); } catch (e) {}
return;
}

creating = false;
try { takeNoteStop(); } catch (eT2) {}
try { var an0 = document.getElementById("assetNote"); if (an0) an0.classList.remove("rec"); } catch (eR0) {}
try { takeMb = 0; takeTotalSec = 0; } catch (eM0) {}
try { EXPORT_BLEND = false; } catch (e) {}
try { EXPORT_SONG_TAKE = false; } catch (e) {}
if (typeof restoreGuidesAfterTake === "function") restoreGuidesAfterTake();
var btn0 = document.getElementById("downloadBtn");
if (btn0) { btn0.disabled = false; try { if (typeof setMenuTileLabel === "function") setMenuTileLabel(btn0, "📥 Save Vid"); else btn0.textContent = "📥 Save Vid"; } catch (e) {} }
recordedChunks = [];
try { if (typeof song !== "undefined" && song && !song.paused) song.pause(); } catch (e) {}
note("⏹ Take stopped — nothing recorded yet. Tap 📥 Download Video to try again.");
return;
}
ensureGraph();
try { if (typeof actx !== "undefined" && actx && actx.state === "suspended") actx.resume(); } catch (eR0) {}
try { if (mediaRecorder && mediaRecorder.state === "inactive") mediaRecorder = null; } catch (eFR) {}
ensureRecorder();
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
try { takeMb = 0; takeTotalSec = 0; } catch (eM) {}
try { EXPORT_BLEND = true; } catch (e) {}
try { EXPORT_SONG_TAKE = true; } catch (e) {}
if (typeof hideGuidesForTake === "function") hideGuidesForTake();
var btn = document.getElementById("downloadBtn");
btn.disabled = false;
var tag0 = "WebM";
try { tag0 = takeTag(); } catch (e) {}
try { if (typeof setMenuTileLabel === "function") setMenuTileLabel(btn, "⏹ Stop & Save Take"); else btn.textContent = "⏹ Stop & Save Take"; } catch (eT) { try { btn.textContent = "⏹ Stop & Save Take"; } catch (eT2) {} }
note("🔴 Recording started — your " + tag0 + " is being made right now, so the song has to play while we capture it. Keep this tab open; the file downloads by itself at the end. Tap ⏹ Stop & Save Take to finish early.");
try { takeNoteStart(); } catch (eNS) {}
try {
var nx = document.getElementById("assetNoteX");
if (nx) nx.textContent = "⏹ Stop & Save";
} catch (eNX) {}
try { if (actx.state === "suspended") actx.resume(); } catch (e) {}



try {
if (typeof song !== "undefined" && song) {
try { if (!song.paused) song.pause(); } catch (ePP) {}
try { song._seekEpoch = ((+song._seekEpoch) || 0) + 1; } catch (eEP) {}
try { song.loop = false; } catch (eLP) {}
try { if (typeof tailT !== "undefined" && tailT) { clearTimeout(tailT); } } catch (eCT0) {}
try { tailT = null; } catch (eTT0) {}
try { if (typeof tailIv !== "undefined" && tailIv) { clearInterval(tailIv); } } catch (eCI0) {}
try { tailIv = null; } catch (eTI0) {}
var exDur = 0;
try { exDur = song.duration || 0; } catch (eD) {}
var exS = 0, exE = -1;
try {
var xt = null;
try { if (typeof exportTrimForSong === "function") xt = exportTrimForSong(); } catch (eXT) {}
if (xt && xt.e > xt.s) {
exS = Math.max(0, +xt.s || 0);
exE = +xt.e;
if (exDur > 0) { if (exS > exDur) exS = exDur; if (exE > exDur) exE = exDur; }
} else { exS = 0; exE = -1; }
} catch (eXS) { exS = 0; exE = -1; }
if (!(exS >= 0)) exS = 0;
try { song._exportTrimEnd = exE; } catch (eTE) {}
try { takeTotalSec = (exE > exS ? exE - exS : Math.max(0, (exDur || 0) - exS)) || 0; } catch (eTT) {}
try { song._awaitExportSeek = true; } catch (eAW2) {}
var startRecOnce = function () {
try {
if (!creating) return;
if (typeof mediaRecorder === "undefined" || !mediaRecorder) return;
if (mediaRecorder.state !== "inactive") return;
try { if (typeof song !== "undefined" && song && song.paused) return; } catch (ePZ) {}
recordedChunks = [];
try { if (typeof ensureGraph === "function") ensureGraph(); } catch (eG1) {}
try { if (typeof actx !== "undefined" && actx && actx.state === "suspended") actx.resume(); } catch (eR1) {}
try { if (typeof takeMarkStart === "function") takeMarkStart(); } catch (eM2) {}
try { takeNoteStart(); } catch (eNS2) {}
try { takeNoteWrite(takeProgressText()); } catch (eNW) {}
try { mediaRecorder.start(); } catch (e) {}
} catch (eSR) {}
};
var playStarted = false;
var doPlay = function () {
if (playStarted) return; playStarted = true;
try { song._awaitExportSeek = false; } catch (eAW3) {}
var pr = null;
try { pr = song.play(); } catch (errS) { pr = null; }
if (pr && pr.then) {
pr.then(function () { try { startRecOnce(); } catch (eSRO) {} }, function (err) {
creating = false;
try { takeNoteStop(); } catch (eTS) {}
try { var anf = document.getElementById("assetNote"); if (anf) anf.classList.remove("rec"); } catch (eRF) {}
try { if (typeof mediaRecorder !== "undefined" && mediaRecorder && mediaRecorder.state === "recording") mediaRecorder.stop(); } catch (eS) {}
btn.disabled = false; try { if (typeof setMenuTileLabel === "function") setMenuTileLabel(btn, "📥 Save Vid"); else btn.textContent = "📥 Save Vid"; } catch (e) { try { btn.textContent = "📥 Save Vid"; } catch (e2) {} }
try { EXPORT_SONG_TAKE = false; } catch (e) {}
if (typeof restoreGuidesAfterTake === "function") restoreGuidesAfterTake();
try { if (typeof takeDoneAt !== "undefined" && takeDoneAt && Date.now() - takeDoneAt < 8000) return; } catch (eD2) {}
try {
if (typeof notePlayFailure === "function") notePlayFailure(err);
else note("🔇 The song wouldn't play — allow audio autoplay for this page, then tap 📥 Download Video again.");
} catch (e) {}
});
} else {
try { startRecOnce(); } catch (eSRO2) {}
}
};
var seekDone = false;
var finishSeek = function () {
if (seekDone) return; seekDone = true;
try { song.removeEventListener("seeked", finishSeek); } catch (eR3) {}
try { if (typeof ensureGraph === "function") ensureGraph(); } catch (eG2) {}
try { if (typeof actx !== "undefined" && actx && actx.state === "suspended") actx.resume(); } catch (eR2) {}
doPlay();
};
try { song.addEventListener("seeked", finishSeek); } catch (eAL) {}
try { setTimeout(finishSeek, 1500); } catch (eTOF) {}
var rdy = 0;
try { rdy = song.readyState || 0; } catch (eR) {}
if (rdy >= 1) {
try { song.currentTime = exS; } catch (eCS) {}
} else {
var waitCan = function () {
try { song.removeEventListener("canplay", waitCan); } catch (eRC) {}
try { song.currentTime = exS; } catch (eCS2) {}
};
try { song.addEventListener("canplay", waitCan); } catch (eAL2) {}
try { song.currentTime = exS; } catch (eCS3) {}
try { setTimeout(function () { try { if (!seekDone) song.currentTime = exS; } catch (eRCS) {} }, 800); } catch (eTO2) {}
}
try {
if (!song._exportTrimWatch) {
song._exportTrimWatch = true;
var trimWatch = function () {
try {
if (typeof EXPORT_SONG_TAKE === "undefined" || !EXPORT_SONG_TAKE) return;
if (typeof creating === "undefined" || !creating) return;
var tE = -1;
try { tE = +song._exportTrimEnd; } catch (eWE) { tE = -1; }
if (!(tE > 0)) return;
if (song.paused || song.seeking) return;
var t = 0;
try { t = song.currentTime || 0; } catch (eCT) { return; }
 if (t >= tE - 0.03) {
 try { song.pause(); } catch (ePX) {}
 // 3s tail padding on trimmed takes too — let the recorder run on
 // silence so encoder latency can't eat the last word.
 try { if (typeof stopTakeSoon === "function") stopTakeSoon(true); else if (typeof mediaRecorder !== "undefined" && mediaRecorder && mediaRecorder.state === "recording") { var _padT = null; try { _padT = setTimeout(function () { try { try { mediaRecorder.requestData(); } catch (eRQW2) {} } catch (e2) {} try { if (mediaRecorder && mediaRecorder.state === "recording") mediaRecorder.stop(); } catch (eSTW2) {} }, 3000); } catch (ePT) { try { mediaRecorder.requestData(); } catch (eRQW) {} try { mediaRecorder.stop(); } catch (eSTW) {} } } } catch (eMRW) {}
 }
} catch (eWW) {}
};
try { song.addEventListener("timeupdate", trimWatch); } catch (eAWX) {}
try { setInterval(trimWatch, 120); } catch (eIVW) {}
}
} catch (eWX) {}
}
} catch (eP1) {}
});

