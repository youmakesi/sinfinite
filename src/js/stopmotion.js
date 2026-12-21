var MAX_POSES = 12;

var customPoseUrls = [], customPoseIdx = 0, customPoseT = 0;

var customPoseMorphs = [], customPoseHashes = [], customPoseNames = [];

var poseSeedMorphs = null;

var poseSeedGlow = null;
function isLiveGlowParked() {
try { if (typeof isLiveGlowPristine === "function") return !isLiveGlowPristine(); } catch (e) {}
try {
try { if (typeof mouthSet !== "undefined" && mouthSet) return true; } catch (eM) {}
try { if (typeof eyeSet !== "undefined" && eyeSet) return true; } catch (eE) {}
try { if (typeof PINKSET !== "undefined" && PINKSET) return true; } catch (eP) {}
try { if (typeof ORBS !== "undefined" && ORBS && ORBS.length > 1) return true; } catch (eO) {}
} catch (e2) {}
return false;
}

var customPoseGlow = [], customPoseLocked = [];
var customPoseAudio = [], customPoseAudioNames = [], frameAudioIdx = -1;
var customPoseClip = [], trackClipGlobal = null, clipPeakCache = {};
var clipTrim = { open: false, mode: "frame", idx: -1, src: "", label: "", dur: 0, peaks: null, selS: 0, selE: 0, loop: true, previewing: false, drag: null, scrubT: 0, tick: 0, srcIsFrame: false };
var clipTrimForced = null;



var customPoseSuite = [];
function ensurePoseSuiteLen() {
try {
var n = (typeof customPoseUrls !== "undefined" && customPoseUrls) ? customPoseUrls.length : 0;
if (!Array.isArray(customPoseSuite)) { try { customPoseSuite = []; } catch (e) {} }
while (customPoseSuite.length < n) customPoseSuite.push(null);
if (customPoseSuite.length > n) customPoseSuite.length = n;
} catch (e) {}
}
function frameSuiteAt(i) {
try {
if (typeof customPoseSuite === "undefined" || !customPoseSuite) return null;
var s = customPoseSuite[i];
return (s === "avatar" || s === "mascot") ? s : null;
} catch (e) { return null; }
}
function stampFrameSuite() {
try {
if (typeof customPoseUrls === "undefined" || !customPoseUrls || !customPoseUrls.length) return false;
if (typeof ensurePoseSuiteLen === "function") ensurePoseSuiteLen();
var i = (typeof customPoseIdx === "number") ? customPoseIdx : 0;
if (i < 0 || i >= customPoseSuite.length) return false;
var cur = "mascot";
try { cur = (typeof isAvatar === "function" && isAvatar()) ? "avatar" : "mascot"; } catch (e) {}
if (customPoseSuite[i] === cur) return false;
customPoseSuite[i] = cur;
try { if (typeof markStopDirty === "function") markStopDirty(); } catch (eD) {}
try { if (typeof saveStopProgress === "function") saveStopProgress(); } catch (eS) {}
try { if (typeof renderStopGrid === "function") renderStopGrid(true); } catch (eG) {}
return true;
} catch (e) { return false; }
}


var stopSaveDirty = false;
function markStopDirty() { try { stopSaveDirty = true; } catch (e) {} }
function clearStopDirty() { try { stopSaveDirty = false; } catch (e) {} }
function stopNeedsSave() {
try {
if (!stopSaveDirty) return false;
if (typeof customPoseUrls === "undefined" || !customPoseUrls || !customPoseUrls.length) return false;
return true;
} catch (e) { return false; }
}
function ensureFrameAudioLen() {
try {
var n = (typeof customPoseUrls !== "undefined" && customPoseUrls) ? customPoseUrls.length : 0;
if (!Array.isArray(customPoseAudio)) customPoseAudio = [];
if (!Array.isArray(customPoseAudioNames)) customPoseAudioNames = [];
while (customPoseAudio.length < n) customPoseAudio.push(null);
if (customPoseAudio.length > n) customPoseAudio.length = n;
while (customPoseAudioNames.length < n) customPoseAudioNames.push("");
if (customPoseAudioNames.length > n) customPoseAudioNames.length = n;
try { if (!Array.isArray(customPoseClip)) customPoseClip = []; } catch (eCL) {}
try { while (customPoseClip.length < n) customPoseClip.push(null); if (customPoseClip.length > n) customPoseClip.length = n; } catch (eCL2) {}
if (typeof frameAudioIdx !== "number" || frameAudioIdx >= n) { try { frameAudioIdx = -1; } catch (eR) {} }
} catch (e) {}
}
function frameAudioCount() {
try {
var c = 0;
if (Array.isArray(customPoseAudio)) for (var i = 0; i < customPoseAudio.length; i++) { if (customPoseAudio[i]) c++; }
return c;
} catch (e) { return 0; }
}
function resolveFrameAudioIdx(i) {
try {
if (typeof customPoseUrls === "undefined" || !customPoseUrls || customPoseUrls.length < 2) return -1;
if (!Array.isArray(customPoseAudio) || !customPoseAudio.length) return -1;
var n = customPoseUrls.length;
i = ((Math.floor(i) % n) + n) % n;
for (var k = 0; k < n; k++) {
var j = (((i - k) % n) + n) % n;
try { if (customPoseAudio[j]) return j; } catch (eN) {}
}
} catch (e) {}
return -1;
}
function stopFrameAudio() {
try { var a = document.getElementById("frameAudioEl"); if (a && !a.paused) { try { a.pause(); } catch (eP) {} } } catch (e) {}
try { frameAudioIdx = -1; } catch (eR) {}
}
function playFrameAudioFor(i) {
try {
try { if (typeof ensureFrameAudioLen === "function") ensureFrameAudioLen(); } catch (eE) {}
var r = (typeof resolveFrameAudioIdx === "function") ? resolveFrameAudioIdx(i) : -1;
var a = document.getElementById("frameAudioEl");
if (r < 0 || !a) {
if (r < 0) { try { stopFrameAudio(); } catch (eS) {} }
return false;
}
if (r === frameAudioIdx && !a.paused) return true;
var clip = null;
try { clip = customPoseAudio[r]; } catch (eC) { clip = null; }
if (!clip) return false;
try {
if (a.src !== clip) a.src = clip;
try { if (typeof bridgeFrameAudioGraph === "function") bridgeFrameAudioGraph(); } catch (eB) {}
var cb = null;
try { cb = (typeof frameClipAt === "function") ? frameClipAt(r) : null; } catch (eCB) { cb = null; }
var st = (cb && isFinite(cb.s)) ? Math.max(0, +cb.s) : 0;
try { a._clipStart = st; } catch (eCS) {}
try {
if (a.readyState >= 1) { try { a.currentTime = st; } catch (eT) {} }
else { try { a.currentTime = st; } catch (eT2) {} }
} catch (eRS) {}
var p = a.play();
if (p && p.catch) p.catch(function () {});
} catch (eP2) { return false; }
try { frameAudioIdx = r; } catch (eR) {}
try { if (typeof song !== "undefined" && song && !song.paused) song.pause(); } catch (eM) {}
try { if (typeof syncFrameAudioUI === "function") syncFrameAudioUI(); } catch (eU) {}
return true;
} catch (e) { return false; }
}
function syncFrameAudioUI() {
try { if (typeof ensureFrameAudioLen === "function") ensureFrameAudioLen(); } catch (eE) {}
try {
var out = document.getElementById("stopFrameAudioOut");
if (!out) return;
var n = (typeof customPoseUrls !== "undefined" && customPoseUrls) ? customPoseUrls.length : 0;
var c = (typeof frameAudioCount === "function") ? frameAudioCount() : 0;
if (n < 2) { out.textContent = "needs a pose set"; return; }
if (!c) { out.textContent = "no frame clips"; return; }
var i = (typeof customPoseIdx === "number") ? customPoseIdx : 0;
var nm = "";
try { nm = (customPoseAudioNames && customPoseAudioNames[i]) || ""; } catch (eN) { nm = ""; }
var r = (typeof resolveFrameAudioIdx === "function") ? resolveFrameAudioIdx(i) : -1;
if (customPoseAudio && customPoseAudio[i]) out.textContent = "F" + (i + 1) + " · " + (nm || "clip");
else if (r >= 0) {
var rn = "";
try { rn = (customPoseAudioNames && customPoseAudioNames[r]) || ""; } catch (eN2) { rn = ""; }
out.textContent = "F" + (i + 1) + " plays F" + (r + 1) + (rn ? " · " + rn : "");
} else out.textContent = c + " clip" + (c === 1 ? "" : "s");
try {
var ri = (customPoseAudio && customPoseAudio[i]) ? i : r;
var rc = null;
try { rc = (typeof frameClipAt === "function") ? frameClipAt(ri) : null; } catch (eRC) { rc = null; }
if (rc && typeof clipFmt === "function") out.textContent += " · " + clipFmt(rc.s) + "-" + clipFmt(rc.e);
} catch (eRG) {}
} catch (e) {}
try { if (typeof syncClipOut === "function") syncClipOut(); } catch (eSO) {}
}

function poseLockedAt(i) {
try {
if (typeof customPoseLocked === "undefined" || !customPoseLocked) return false;
if (!isFinite(i) || i < 0 || i >= customPoseLocked.length) return false;
return !!customPoseLocked[i];
} catch (e) { return false; }
}
var poseLockNoteAt = 0;
function poseFrameEditNote() {
try {
var now = 0;
try { now = performance.now(); } catch (eT) { try { now = Date.now(); } catch (eT2) { now = 0; } }
if (now - poseLockNoteAt < 2500) return;
poseLockNoteAt = now;
try { note("🔒 Frame " + (((typeof customPoseIdx === "number") ? customPoseIdx : 0) + 1) + " is locked — unlock it to edit."); } catch (e) {}
} catch (e) {}
}
function poseFrameEditBlocked(loud) {
try {
if (typeof customPoseUrls === "undefined" || !customPoseUrls || customPoseUrls.length < 2) return false;
if (typeof poseLockedAt !== "function" || !poseLockedAt((typeof customPoseIdx === "number") ? customPoseIdx : -1)) return false;
if (loud === undefined || loud) { try { poseFrameEditNote(); } catch (e) {} }
return true;
} catch (e) { return false; }
}
function ensurePoseLockLen() {
try {
var n = (typeof customPoseUrls !== "undefined" && customPoseUrls) ? customPoseUrls.length : 0;
if (typeof customPoseGlow === "undefined" || !Array.isArray(customPoseGlow)) { try { customPoseGlow = []; } catch (e) {} }
if (typeof customPoseLocked === "undefined" || !Array.isArray(customPoseLocked)) { try { customPoseLocked = []; } catch (e) {} }
try { while (customPoseGlow.length < n) customPoseGlow.push(null); if (customPoseGlow.length > n) customPoseGlow.length = n; } catch (e) {}
try { while (customPoseLocked.length < n) customPoseLocked.push(false); if (customPoseLocked.length > n) customPoseLocked.length = n; } catch (e) {}
} catch (e) {}
}

var customPoseAlign = [];
function defaultPoseAlign() { return { x: 0, y: 0, s: 1 }; }
function sanitizePoseAlign(a) {
try {
var x = (a && isFinite(+a.x)) ? +a.x : 0, y = (a && isFinite(+a.y)) ? +a.y : 0, s = (a && isFinite(+a.s)) ? +a.s : 1;
return { x: Math.min(0.45, Math.max(-0.45, x)), y: Math.min(0.45, Math.max(-0.45, y)), s: Math.min(2.5, Math.max(0.5, s)) };
} catch (e) { return defaultPoseAlign(); }
}
function ensurePoseAlign(n) {

try {
if (!Array.isArray(customPoseAlign)) customPoseAlign = [];
n = Math.max(0, Math.min(MAX_POSES, n | 0));
while (customPoseAlign.length < n) customPoseAlign.push(defaultPoseAlign());
if (customPoseAlign.length > n) customPoseAlign.length = n;
} catch (e) {}
}
function poseAlignAt(i) {
try {
if (typeof customMode !== "undefined" && !customMode) return null;
if (typeof customPoseUrls === "undefined" || !customPoseUrls || customPoseUrls.length < 2) return null;
var a = (typeof customPoseAlign !== "undefined" && customPoseAlign) ? customPoseAlign[i] : null;
if (a && isFinite(a.x) && isFinite(a.y) && isFinite(a.s)) return a;
} catch (e) {}
return null;
}
function poseDrawAdjust() {

var o = { ox: 0, oy: 0, s: 1 };
try {
var a = (typeof poseAlignAt === "function" && typeof customPoseIdx === "number") ? poseAlignAt(customPoseIdx) : null;
if (a && typeof W !== "undefined" && W > 0) {
var al = sanitizePoseAlign(a);
o.ox = al.x * W; o.oy = al.y * W; o.s = al.s;
}
} catch (e) {}
return o;
}

var stopAlignMode = false;

var customPoseStep = 15, stopBeatSnap = false, lastBeatStepT = 0;
function stopStepSecs() {
var s = (typeof customPoseStep === "number") ? customPoseStep : 15;
if (!isFinite(s) || s < 0.2) s = 0.2;
if (s > 120) s = 120;
return s;
}

function maybeStopBeatStep() {
try {
if (!stopBeatSnap) return;
if (typeof customPoseUrls === "undefined" || customPoseUrls.length < 2) return;
if (typeof customMode === "undefined" || !customMode) return;
if (typeof song === "undefined" || !song || song.paused || song.ended) return;
var b = 0;
try { b = (typeof bass === "number") ? bass : 0; } catch (e) { return; }
if (b < 0.55) return;
var now = performance.now();
if (now - lastBeatStepT < 450) return;
lastBeatStepT = now;
if (typeof showPose === "function") showPose(customPoseIdx + 1);
} catch (e) {}
}
function syncPoseUI() {
try { if (typeof ensurePoseLockLen === "function") ensurePoseLockLen(); } catch (eE) {}
try { if (typeof ensureFrameAudioLen === "function") ensureFrameAudioLen(); } catch (eA) {}
var row = document.getElementById("poseStepRow"), cnt = document.getElementById("poseCountOut"), ix = document.getElementById("poseIdxOut");
var mod = document.querySelector('#calPanel .mod[data-mod="poses"]');
var n = customPoseUrls.length;
if (mod) { mod.hidden = !(n > 1); if (n > 1) mod.classList.remove("collapsed"); }
if (cnt) cnt.textContent = n > 1 ? (n + " photos") : "";
if (row) row.hidden = !(n > 1);
if (ix) ix.textContent = n > 1 ? ((customPoseIdx + 1) + "/" + n) : "";
try { if (typeof renderStopGrid === "function") renderStopGrid(); } catch (e) {}
}
function releasePoseSet() {
customPoseUrls.forEach(releaseUrl);
customPoseUrls = []; customPoseIdx = 0; customPoseT = 0;
customPoseMorphs = []; customPoseHashes = []; customPoseNames = [];
try { poseSeedMorphs = null; } catch (e) {}
try { poseSeedGlow = null; } catch (eG) {}
customPoseGlow = []; customPoseLocked = [];
try { if (typeof customPoseSuite !== "undefined") customPoseSuite = []; } catch (eSU) {}
try { if (typeof stopFrameAudio === "function") stopFrameAudio(); } catch (eA) {}
try {
if (Array.isArray(customPoseAudio)) customPoseAudio.forEach(function (u) { try { if (u && u.indexOf("blob:") === 0) releaseUrl(u); } catch (eU) {} });
} catch (eA2) {}
customPoseAudio = []; customPoseAudioNames = [];
try { customPoseClip = []; } catch (eCL) {}
try { frameAudioIdx = -1; } catch (eFAI2) {}
try { aiRemakeFrameIdx = -1; } catch (eRM) {}
try { var __rmr = document.getElementById("picRemakeRow"); if (__rmr) __rmr.hidden = true; } catch (eRM2) {}
try { var __rmu = document.getElementById("aiUsePicBtn"); if (__rmu) __rmu.textContent = "📷 Use Picture"; } catch (eRM3) {}
try { if (typeof clearStopDirty === "function") clearStopDirty(); } catch (eSD) {}
try { if (typeof syncFrameAudioUI === "function") syncFrameAudioUI(); } catch (eA3) {}
try { if (typeof ensurePoseAlign === "function") ensurePoseAlign(0); } catch (e) {}
try { syncPoseUI(); } catch (e) {}
}
function snapshotPoseFrame() {
try { if ((typeof autoWritesBlocked === "function" && autoWritesBlocked()) || (typeof autoWriteLock !== "undefined" && autoWriteLock)) return false; } catch (eALB) {}
try {
try { if (typeof ensurePoseLockLen === "function") ensurePoseLockLen(); } catch (eE) {}
if (typeof customPoseUrls === "undefined" || !customPoseUrls || customPoseUrls.length < 2) return false;
if (poseLockedAt(customPoseIdx)) {
try {
var av = true;
try { av = (typeof isAvatar === "function") ? isAvatar() : true; } catch (eA) {}
var cur = av ? customPoseMorphs[customPoseIdx] : customPoseGlow[customPoseIdx];
var live = null;
try { live = av ? ((typeof collectMorphs === "function") ? collectMorphs() : null) : ((typeof collectGlowLayout === "function") ? collectGlowLayout() : null); } catch (eL) {}
var same = false;
try { same = !!cur && !!live && JSON.stringify(cur) === JSON.stringify(live); } catch (eJ) { same = !!cur && !!live; }
if (cur && live && !same) { try { note("🔒 Frame " + (customPoseIdx + 1) + " stayed locked — unlock to keep the new positions."); } catch (eN) {} }
} catch (eC) {}
return false;
}
var did = false;
try {
if (typeof collectMorphs === "function") {
var m = collectMorphs();
if (m && m.length) { customPoseMorphs[customPoseIdx] = m; did = true; }
}
} catch (eM) {}
try {
if (typeof collectGlowLayout === "function") {
var g = collectGlowLayout();
if (g) { customPoseGlow[customPoseIdx] = g; did = true; }
}
} catch (eG) {}
return did;
} catch (e) { return false; }
}
function showPose(i) {
try { if (typeof ensurePoseLockLen === "function") ensurePoseLockLen(); } catch (eE) {}
if (customPoseUrls.length < 2) return;
try { snapshotPoseFrame(); } catch (eS) {}
customPoseIdx = ((i % customPoseUrls.length) + customPoseUrls.length) % customPoseUrls.length;
customPoseT = 0;
try { ready = false; } catch (e) {}


try { if (typeof ensurePoseSuiteLen === "function") ensurePoseSuiteLen(); } catch (eSL) {}
try {
var wantSuite = (typeof frameSuiteAt === "function") ? frameSuiteAt(customPoseIdx) : null;
if ((wantSuite === "avatar" || wantSuite === "mascot") && typeof setAvatarMode === "function") {
var isAv = true;
try { isAv = (typeof isAvatar === "function") ? isAvatar() : true; } catch (eA2) {}
if ((wantSuite === "avatar") !== isAv) setAvatarMode(wantSuite === "avatar", { keepPanel: true });
try { if (typeof syncPicSuite === "function") syncPicSuite(); } catch (ePS) {}
}
} catch (eSF) {}
robot.src = customPoseUrls[customPoseIdx];

try {
var av = true;
try { av = (typeof isAvatar === "function") ? isAvatar() : true; } catch (eA) {}
if (av) {
var fm = (typeof customPoseMorphs !== "undefined" && customPoseMorphs) ? customPoseMorphs[customPoseIdx] : null;
var fHash = (typeof customPoseHashes !== "undefined" && customPoseHashes) ? customPoseHashes[customPoseIdx] : null;
var pristine = false;
try { pristine = (typeof isPristineDefaultLayout === "function") ? isPristineDefaultLayout(fm) : false; } catch (eP2) { pristine = false; }
if (fm && fm.length && !pristine && typeof applyMorphs === "function") applyMorphs(fm);
else {
var pasted = false;
try {
if (typeof poseSeedMorphs !== "undefined" && poseSeedMorphs && poseSeedMorphs.length && typeof applyMorphs === "function") pasted = applyMorphs(poseSeedMorphs);
} catch (eP3) { pasted = false; }
if (!pasted) {
try {
if (typeof applyFreshAvatarMorphs === "function") applyFreshAvatarMorphs();
else if (typeof resetMorphs === "function") resetMorphs();
} catch (eR) {}
}
try { if (typeof backfillFrameMorphs === "function") backfillFrameMorphs(fHash, customPoseIdx); } catch (eB) {}
}
} else {
var fg = (typeof customPoseGlow !== "undefined" && customPoseGlow) ? customPoseGlow[customPoseIdx] : null;
if (fg && typeof applyGlowLayout === "function") applyGlowLayout(fg);
else {
var pastedG = false;
try {
if (typeof poseSeedGlow !== "undefined" && poseSeedGlow && typeof applyGlowLayout === "function") pastedG = applyGlowLayout(poseSeedGlow);
} catch (eP3G) { pastedG = false; }
if (!pastedG) {
try {
var g0 = (typeof customPoseGlow !== "undefined" && customPoseGlow && customPoseGlow.length > 1) ? customPoseGlow[0] : null;
if (g0 && customPoseIdx !== 0 && typeof applyGlowLayout === "function") pastedG = applyGlowLayout(g0);
} catch (eF0G) { pastedG = false; }
}
if (!pastedG) {
try { if (typeof legacyFreshPhoto === "function") legacyFreshPhoto(); } catch (eR) {}
}
try { if (typeof backfillFrameGlow === "function") backfillFrameGlow((typeof customPoseHashes !== "undefined" && customPoseHashes) ? customPoseHashes[customPoseIdx] : null, customPoseIdx); } catch (eB) {}
}
}
} catch (eM) {}

try {
var fh = (typeof customPoseHashes !== "undefined" && customPoseHashes) ? customPoseHashes[customPoseIdx] : null;
if (fh) {
currentPhotoHash = fh;
try { currentPhotoName = (typeof customPoseNames !== "undefined" && customPoseNames[customPoseIdx]) || ("Frame " + (customPoseIdx + 1)); } catch (eN) {}
try { currentPhotoHashPending = Promise.resolve(fh); } catch (eP) {}
try { if (typeof renderSlots === "function") renderSlots(); } catch (eR) {}
}
} catch (eH) {}
try { syncPoseUI(); } catch (e) {}
try { if (typeof playFrameAudioFor === "function") playFrameAudioFor(customPoseIdx); } catch (eA) {}
try {
var r2 = (typeof resolveFrameAudioIdx === "function") ? resolveFrameAudioIdx(customPoseIdx) : -1;
if (r2 < 0) {
var sc = (typeof effectiveSongClipForFrame === "function") ? effectiveSongClipForFrame(customPoseIdx) : null;
if (sc && typeof song !== "undefined" && song && song.getAttribute && song.getAttribute("src")) {
var sd = 0;
try { sd = song.duration || 0; } catch (eD) {}
var ss = Math.max(0, +sc.s || 0);
if (!(sd > 0) || ss < sd) { try { if (Math.abs((song.currentTime || 0) - ss) > 0.35) song.currentTime = ss; } catch (eS) {} }
}
}
} catch (eSC) {}
try { if (typeof syncPicRemakeRow === "function") syncPicRemakeRow(); } catch (eSR) {}
try { if (typeof saveStopProgress === "function") saveStopProgress(); } catch (e2) {}
}
var poseEnterToken = 0;
function backfillFrameMorphs(hash, idx) {
try { if ((typeof autoWritesBlocked === "function" && autoWritesBlocked()) || (typeof autoWriteLock !== "undefined" && autoWriteLock)) return; } catch (eALB2) {}
try {
if (!hash || typeof loadSlots !== "function") return;
var tk = ++poseEnterToken, ref = null;
try { ref = (typeof collectMorphs === "function") ? JSON.stringify(collectMorphs()) : null; } catch (eR) { ref = null; }
loadSlots().then(function (slots) {
try {
if (tk !== poseEnterToken) return;
if (idx !== customPoseIdx) return;
try { if ((typeof isAvatar === "function") ? !isAvatar() : false) return; } catch (eA) { return; }
if (!slots || !slots[hash] || !slots[hash].morphs || !slots[hash].morphs.length) return;
if (customPoseMorphs[idx] && customPoseMorphs[idx].length) return;
var now = null;
try { now = (typeof collectMorphs === "function") ? JSON.stringify(collectMorphs()) : null; } catch (eN) { now = null; }
if (ref !== null && now !== ref) return;
customPoseMorphs[idx] = slots[hash].morphs;
try { if (typeof applyMorphs === "function") applyMorphs(slots[hash].morphs); } catch (eA2) {}
} catch (e) {}
}).catch(function () {});
} catch (e) {}
}
function backfillFrameGlow(hash, idx) {
try { if ((typeof autoWritesBlocked === "function" && autoWritesBlocked()) || (typeof autoWriteLock !== "undefined" && autoWriteLock)) return; } catch (eALB3) {}
try {
if (!hash || typeof loadGlowSlots !== "function") return;
var tk = ++poseEnterToken, ref = null;
try { ref = (typeof collectGlowLayout === "function") ? JSON.stringify(collectGlowLayout()) : null; } catch (eR) { ref = null; }
loadGlowSlots().then(function (slots) {
try {
if (tk !== poseEnterToken) return;
if (idx !== customPoseIdx) return;
try { if ((typeof isAvatar === "function") ? isAvatar() : true) return; } catch (eA) { return; }
if (!slots || !slots[hash] || !slots[hash].layout) return;
if (customPoseGlow[idx]) return;
var now = null;
try { now = (typeof collectGlowLayout === "function") ? JSON.stringify(collectGlowLayout()) : null; } catch (eN) { now = null; }
if (ref !== null && now !== ref) return;
customPoseGlow[idx] = slots[hash].layout;
try { if (typeof applyGlowLayout === "function") applyGlowLayout(slots[hash].layout); } catch (eA2) {}
} catch (e) {}
}).catch(function () {});
} catch (e) {}
}
function persistFrameSlot(i) {
try { if ((typeof autoWritesBlocked === "function" && autoWritesBlocked()) || (typeof autoWriteLock !== "undefined" && autoWriteLock)) return; } catch (eALP) {}
try {
var h = null, nm = "Frame " + (i + 1);
try { h = (typeof customPoseHashes !== "undefined" && customPoseHashes) ? customPoseHashes[i] : null; } catch (eH) { h = null; }
try { nm = ((typeof customPoseNames !== "undefined" && customPoseNames) ? customPoseNames[i] : null) || nm; } catch (eN) {}
if (!h) return;
var av = true;
try { av = (typeof isAvatar === "function") ? isAvatar() : true; } catch (eA) {}
if (av) {
var m = null;
try { m = (typeof collectMorphs === "function") ? collectMorphs() : null; } catch (eM) {}
if (!m || !m.length || typeof loadSlots !== "function") return;
try {
loadSlots().then(function (slots) {
if (!slots) return;
try {
slots[h] = { name: nm, savedAt: Date.now(), morphs: m, v: (typeof DEMO_MOTIONS_V !== "undefined") ? DEMO_MOTIONS_V : 1 };
storeSlots(slots).then(function () { try { if (typeof renderSlots === "function") renderSlots(); } catch (e) {} }).catch(function () {});
} catch (e) {}
}).catch(function () {});
} catch (e) {}
} else {
var g = null;
try { g = (typeof collectGlowLayout === "function") ? collectGlowLayout() : null; } catch (eG) {}
if (!g || typeof loadGlowSlots !== "function") return;
try {
loadGlowSlots().then(function (slots) {
if (!slots) return;
try {
slots[h] = { name: nm, savedAt: Date.now(), layout: g, v: (typeof GLOW_LAYOUT_V !== "undefined") ? GLOW_LAYOUT_V : 1 };
storeGlowSlots(slots).then(function () { try { if (typeof renderGlowSlots === "function") renderGlowSlots(); } catch (e) {} }).catch(function () {});
} catch (e) {}
}).catch(function () {});
} catch (e) {}
}
} catch (e) {}
}
function togglePoseLock() {
try {
try { if (typeof ensurePoseLockLen === "function") ensurePoseLockLen(); } catch (eE) {}
if (typeof customPoseUrls === "undefined" || !customPoseUrls || customPoseUrls.length < 2) return;
var i = (typeof customPoseIdx === "number") ? customPoseIdx : 0;
if (i < 0 || i >= customPoseUrls.length) return;
if (poseLockedAt(i)) {
try { customPoseLocked[i] = false; } catch (e) {}
try { snapshotPoseFrame(); } catch (eS) {}
try { persistFrameSlot(i); } catch (eP) {}
try { syncStopMode(); } catch (eM) {}
try { if (typeof renderStopGrid === "function") renderStopGrid(true); } catch (eG) {}
try { note("🔓 Frame " + (i + 1) + " unlocked — park its guides, 🔒 lock again to pin them."); } catch (eN) {}
} else {
try { snapshotPoseFrame(); } catch (eS) {}
try { customPoseLocked[i] = true; } catch (e) {}
try { persistFrameSlot(i); } catch (eP) {}
try { syncStopMode(); } catch (eM) {}
try { if (typeof renderStopGrid === "function") renderStopGrid(true); } catch (eG) {}
try { note("🔒 Frame " + (i + 1) + " locked in place — its guides stay put on every visit."); } catch (eN) {}
}
} catch (e) {}
}
function sortedStopHistEntries(slots, need) {
try {
if (!slots || typeof slots !== "object") return [];
var keys = Object.keys(slots);
keys.sort(function (a, b) { return ((slots[b] && slots[b].savedAt) || 0) - ((slots[a] && slots[a].savedAt) || 0); });
return keys.filter(function (k) { try { return !!(slots[k] && slots[k][need]); } catch (e) { return false; } });
} catch (e) { return []; }
}
function refreshStopHistory() {
try {
var avEl = document.getElementById("stopAvatarHistList"), glEl = document.getElementById("stopGlowHistList");
var avOut = document.getElementById("stopAvatarHistOut"), glOut = document.getElementById("stopMascotHistOut");
var esc = function (s) { try { return (typeof escSlot === "function") ? escSlot(s) : String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); } catch (e) { return ""; } };
var dt = function (t) { try { return (typeof slotDate === "function") ? slotDate(t) : ""; } catch (e) { return ""; } };
try {
if (typeof loadSlots === "function") loadSlots().then(function (slots) {
try {
var keys = sortedStopHistEntries(slots, "morphs");
if (avOut) avOut.textContent = keys.length ? (keys.length + " saved") : "";
if (!avEl) return;
if (!keys.length) { avEl.innerHTML = ""; return; }
avEl.innerHTML = keys.slice(0, 12).map(function (k) {
var s = slots[k] || {}, img = "";
try { img = (typeof orbDiagram === "function") ? orbDiagram(s.morphs) : ""; } catch (e) {}
return '<div class="slot" data-slot="' + esc(k) + '">' + img + '<span class="slotName">' + esc(s.name || "Photo") + ' · ' + esc(dt(s.savedAt)) + '</span><button type="button" data-use title="Use these Avatar settings on this frame">↩</button></div>';
}).join("");
avEl.querySelectorAll(".slot").forEach(function (row) {
var k = row.getAttribute("data-slot"), b = row.querySelector("[data-use]");
if (b) b.addEventListener("click", function () { try { useStopAvatarLayout(k); } catch (e) {} });
});
} catch (e) {}
}).catch(function () {});
} catch (e) {}
try {
if (typeof loadGlowSlots === "function") loadGlowSlots().then(function (slots) {
try {
var keys = sortedStopHistEntries(slots, "layout");
if (glOut) glOut.textContent = keys.length ? (keys.length + " saved") : "";
if (!glEl) return;
if (!keys.length) { glEl.innerHTML = ""; return; }
var gd = function (L) { try { return (typeof glowDiagram === "function") ? glowDiagram(L || {}) : ""; } catch (e) { return ""; } };
glEl.innerHTML = keys.slice(0, 12).map(function (k) {
var s = slots[k] || {};
return '<div class="slot" data-slot="' + esc(k) + '">' + gd(s.layout) + '<span class="slotName">' + esc(s.name || "Photo") + ' · ' + esc(dt(s.savedAt)) + '</span><button type="button" data-use title="Use these Mascot settings on this frame">↩</button></div>';
}).join("");
glEl.querySelectorAll(".slot").forEach(function (row) {
var k = row.getAttribute("data-slot"), b = row.querySelector("[data-use]");
if (b) b.addEventListener("click", function () { try { useStopMascotLayout(k); } catch (e) {} });
});
} catch (e) {}
}).catch(function () {});
} catch (e) {}
} catch (e) {}
}
function stopHistFrameIndex() {
try {
if (typeof customPoseUrls === "undefined" || !customPoseUrls || customPoseUrls.length < 2) return -1;
var i = (typeof customPoseIdx === "number") ? customPoseIdx : 0;
if (i < 0 || i >= customPoseUrls.length) return -1;
return i;
} catch (e) { return -1; }
}
function useStopAvatarLayout(hash) {
try { if ((typeof autoWritesBlocked === "function" && autoWritesBlocked())) return; } catch (eAL4) {}
try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) return; } catch (e) {}
try {
if (typeof loadSlots !== "function" || typeof applyMorphs !== "function") { try { note("Avatar history isn't ready yet."); } catch (e2) {} return; }
loadSlots().then(function (slots) {
try {
if (!slots) { try { note("Avatar history isn't ready yet."); } catch (e) {} return; }
var keys = sortedStopHistEntries(slots, "morphs");
if (!keys.length) { try { note("No saved Avatar settings yet — park orbs, then 💾 Save points."); } catch (e) {} return; }
var key = (hash && slots[hash] && slots[hash].morphs) ? hash : keys[0];
var s = slots[key];
if (!s || !s.morphs) { try { note("That saved Avatar layout is gone."); } catch (e) {} return; }
try { if (typeof setAvatarMode === "function") setAvatarMode(true, { keepPanel: true }); } catch (eM) {}
try { if (typeof showPanel === "function") showPanel("stop"); } catch (eP) {}
var liveMorphs = s.morphs; 
if (!applyMorphs(liveMorphs)) { try { note("Couldn't use those Avatar settings."); } catch (e) {} return; }
try {
var i = stopHistFrameIndex();
if (i >= 0) {
try { if (typeof ensurePoseLockLen === "function") ensurePoseLockLen(); } catch (eL) {}
try { customPoseMorphs[i] = ((typeof collectMorphs === "function") ? collectMorphs() : liveMorphs); } catch (eC) {}
}
} catch (eF) {}
try { if (typeof saveStopProgress === "function") saveStopProgress(); } catch (eS) {}
try { if (typeof stampFrameSuite === "function") stampFrameSuite(); } catch (eST) {}
try { note("👤 Avatar settings on frame " + (stopHistFrameIndex() >= 0 ? (stopHistFrameIndex() + 1) : "photo") + " — " + (s.name || "saved") + "."); } catch (e) {}
} catch (e) {}
}).catch(function () { try { note("Couldn't load Avatar history."); } catch (e) {} });
} catch (e) {}
}
function useStopMascotLayout(hash) {
try { if ((typeof autoWritesBlocked === "function" && autoWritesBlocked())) return; } catch (eAL5) {}
try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) return; } catch (e) {}
try {
if (typeof loadGlowSlots !== "function" || typeof applyGlowLayout !== "function") { try { note("Mascot history isn't ready yet."); } catch (e2) {} return; }
loadGlowSlots().then(function (slots) {
try {
if (!slots) { try { note("Mascot history isn't ready yet."); } catch (e) {} return; }
var keys = sortedStopHistEntries(slots, "layout");
if (!keys.length) { try { note("No saved Mascot settings yet — park the visor, then 💾 Save spots."); } catch (e) {} return; }
var key = (hash && slots[hash] && slots[hash].layout) ? hash : keys[0];
var s = slots[key];
if (!s || !s.layout) { try { note("That saved Mascot layout is gone."); } catch (e) {} return; }
try { if (typeof setAvatarMode === "function") setAvatarMode(false, { keepPanel: true }); } catch (eM) {}
try { if (typeof showPanel === "function") showPanel("stop"); } catch (eP) {}
if (!applyGlowLayout(s.layout)) { try { note("Couldn't use those Mascot settings."); } catch (e) {} return; }
try {
var i = stopHistFrameIndex();
if (i >= 0) {
try { if (typeof ensurePoseLockLen === "function") ensurePoseLockLen(); } catch (eL) {}
try { customPoseGlow[i] = ((typeof collectGlowLayout === "function") ? collectGlowLayout() : s.layout); } catch (eC) {}
}
} catch (eF) {}
try { if (typeof saveStopProgress === "function") saveStopProgress(); } catch (eS) {}
try { if (typeof stampFrameSuite === "function") stampFrameSuite(); } catch (eST) {}
try { note("🤖 Mascot settings on frame " + (stopHistFrameIndex() >= 0 ? (stopHistFrameIndex() + 1) : "photo") + " — " + (s.name || "saved") + "."); } catch (e) {}
} catch (e) {}
}).catch(function () { try { note("Couldn't load Mascot history."); } catch (e) {} });
} catch (e) {}
}
function maybeRotateCustomPoses() {
try {
try { if (typeof motionPaused !== "undefined" && motionPaused) return; } catch (eP) {}
if (customPoseUrls.length < 2) return;
if (typeof customMode === "undefined" || !customMode) return;
if (typeof song === "undefined" || !song || song.paused || song.ended) return;
if (typeof stopBeatSnap !== "undefined" && stopBeatSnap) return;
customPoseT += 1;
if (customPoseT < stopStepSecs()) return;
customPoseT = 0;
try { if (typeof showPose === "function") showPose(customPoseIdx + 1); } catch (eS) {}
} catch (e) {}
}
setInterval(maybeRotateCustomPoses, 1000);

function syncStopBeat() {
try {
var b = document.getElementById("stopBeatBtn");
if (b) b.textContent = "Snap: " + ((typeof stopBeatSnap !== "undefined" && stopBeatSnap) ? "on" : "off");
} catch (e) {}
}
function syncStopMode() {
try { if (typeof ensurePoseLockLen === "function") ensurePoseLockLen(); } catch (eE) {}
try {
var av = (typeof isAvatar === "function") ? isAvatar() : false;
var a = document.getElementById("stopAvatarBtn"), m = document.getElementById("stopMascotBtn");
if (a) a.classList.toggle("picked", !!av);
if (m) m.classList.toggle("picked", !av);
var o = document.getElementById("stopStepOut");
if (o) o.textContent = stopStepSecs().toFixed(2) + "s";
var io = document.getElementById("stopIdxOut");
if (io) io.textContent = (typeof customPoseUrls !== "undefined" && customPoseUrls.length > 1) ? ((customPoseIdx + 1) + "/" + customPoseUrls.length + (poseLockedAt(customPoseIdx) ? " · 🔒" : "")) : "";
var lb = document.getElementById("stopLockBtn");
if (lb) {
var lk = poseLockedAt((typeof customPoseIdx === "number") ? customPoseIdx : -1);
lb.textContent = lk ? "🔓 Locked" : "🔒 Lock";
try { lb.classList.toggle("on", !!lk); } catch (eC) {}
}
var co = document.getElementById("stopCountOut");
if (co) co.textContent = (typeof customPoseUrls !== "undefined" && customPoseUrls.length > 1) ? (customPoseUrls.length + " photos") : "";
} catch (e) {}
try { if (typeof syncAlignOut === "function") syncAlignOut(); } catch (e2) {}
}
function syncAlignOut() {

try {
var t = document.getElementById("stopAlignBtn");
if (t) {
t.textContent = "Align photo: " + ((typeof stopAlignMode !== "undefined" && stopAlignMode) ? "on" : "off");
try { t.classList.toggle("on", !!(typeof stopAlignMode !== "undefined" && stopAlignMode)); } catch (eC) {}
}
var o = document.getElementById("stopAlignOut");
if (o) {
var a = (typeof poseAlignAt === "function" && typeof customPoseIdx === "number") ? poseAlignAt(customPoseIdx) : null;
if (a && typeof customPoseUrls !== "undefined" && customPoseUrls.length > 1) {
var fx = (a.x >= 0 ? "+" : "") + a.x.toFixed(2), fy = (a.y >= 0 ? "+" : "") + a.y.toFixed(2);
o.textContent = fx + ", " + fy + " · " + (+a.s).toFixed(2) + "×";
} else o.textContent = "";
}
} catch (e) {}
}
var stopGridCount = -1;
function renderStopGrid(force) {
try {
try { if (typeof ensurePoseLockLen === "function") ensurePoseLockLen(); } catch (eE) {}
try { if (typeof ensureFrameAudioLen === "function") ensureFrameAudioLen(); } catch (eA) {}
var g = document.getElementById("stopGrid");
if (!g) return;
var n = (typeof customPoseUrls !== "undefined") ? customPoseUrls.length : 0;
if (!force && n === stopGridCount && g.children.length) {
for (var k = 0; k < g.children.length; k++) {
try {
var w = g.children[k];
w.classList.toggle("now", k === customPoseIdx);
var inner = w.querySelector ? w.querySelector("img") : null;
if (inner) inner.classList.toggle("now", k === customPoseIdx);
} catch (e) {}
}
try { syncStopMode(); } catch (e2) {}
try { if (typeof syncFrameAudioUI === "function") syncFrameAudioUI(); } catch (e3) {}
return;
}
stopGridCount = n;
g.innerHTML = "";
if (n < 2) {
var d = document.createElement("div");
d.className = "stopEmpty";
d.textContent = "No pose set loaded — Upload a pose set (Array) and its frames land here, one tap apart.";
g.appendChild(d);
} else {
for (var i = 0; i < n; i++) {
(function (idx) {
var wrap = document.createElement("div");
wrap.className = "frameWrap" + (idx === customPoseIdx ? " now" : "");
var im = document.createElement("img");
im.src = customPoseUrls[idx];
im.alt = "Frame " + (idx + 1);
var hasClip = false, clipName = "";
try { hasClip = !!(typeof customPoseAudio !== "undefined" && customPoseAudio && customPoseAudio[idx]); } catch (eC) { hasClip = false; }
try { clipName = (typeof customPoseAudioNames !== "undefined" && customPoseAudioNames && customPoseAudioNames[idx]) || ""; } catch (eN) { clipName = ""; }
try { var crg = ""; try { var ccx = (typeof frameClipAt === "function") ? frameClipAt(idx) : null; if (ccx && typeof clipFmt === "function") crg = " " + clipFmt(ccx.s) + "-" + clipFmt(ccx.e); } catch (eR2) {} im.title = "Frame " + (idx + 1) + (poseLockedAt(idx) ? " (locked)" : "") + (hasClip ? " (🔊 " + (clipName || "clip") + crg + ")" : (crg ? " (✂️" + crg + ")" : "")); } catch (eT) {}
if (idx === customPoseIdx) im.className = "now";
im.addEventListener("click", function () { try { showPose(idx); } catch (e) {} try { renderStopGrid(); } catch (e2) {} });
wrap.appendChild(im);
if (hasClip) {
try {
var b = document.createElement("span");
b.className = "audBadge";
b.textContent = "🔊";
try { b.title = clipName || "frame clip"; } catch (eBT) {}
wrap.appendChild(b);
} catch (eB) {}
}
try {
var fSuite = (typeof frameSuiteAt === "function") ? frameSuiteAt(idx) : null;
if (fSuite) {
var sb = document.createElement("span");
sb.className = "suiteBadge";
sb.textContent = (fSuite === "avatar") ? "👤" : "🤖";
try { sb.title = "Frame " + (idx + 1) + " drives " + ((fSuite === "avatar") ? "Avatar orbs" : "Mascot glow"); } catch (eST) {}
wrap.appendChild(sb);
}
} catch (eSB) {}
g.appendChild(wrap);
})(i);
}
try { if (typeof syncFrameAudioUI === "function") syncFrameAudioUI(); } catch (eFA) {}
}
try { syncStopMode(); } catch (e) {}
} catch (e) {}
}
(function () {
var sm = document.getElementById("stopMotionBtn");
if (sm) sm.addEventListener("click", function () {
try { closeUploadChoice(); } catch (e) {}
try { showPanel("stop"); } catch (e2) {}
});
var up = document.getElementById("stopUploadBtn");
if (up) up.addEventListener("click", function () { try { if (typeof hideStopEntryChoice === "function") hideStopEntryChoice(); } catch (eH) {} try { customPosesInput.click(); } catch (e) {} });
var spb = document.getElementById("stopPicBtn");
if (spb) spb.addEventListener("click", function () {
try { aiPicFromStop = true; } catch (eF) {}
try { if (typeof hideStopEntryChoice === "function") hideStopEntryChoice(); } catch (eH) {}
try {
var p = document.getElementById("aiPicPanel");
if (typeof showPanel === "function" && p) { showPanel("aiPic"); if (typeof parkOnPanel === "function") parkOnPanel(p); }
else if (p) p.hidden = false;
} catch (e) {}
try { if (typeof syncPicFrameRow === "function") syncPicFrameRow(true); } catch (e2) {}
try { if (typeof syncPicRemakeRow === "function") syncPicRemakeRow(); } catch (e2R) {}
try { if (typeof showFrameChoice === "function" && typeof customPoseUrls !== "undefined" && customPoseUrls && customPoseUrls.length) showFrameChoice(customPoseUrls.length); } catch (e3) {}
});
var stopEntryOwnBtn = document.getElementById("stopEntryOwnBtn");
if (stopEntryOwnBtn) stopEntryOwnBtn.addEventListener("click", function () {
try { var fi = document.getElementById("stopSingleFrameInput"); if (fi) fi.click(); } catch (e) {}
});
var stopEntryAiBtn = document.getElementById("stopEntryAiBtn");
if (stopEntryAiBtn) stopEntryAiBtn.addEventListener("click", function () {
try { var spb2 = document.getElementById("stopPicBtn"); if (spb2) spb2.click(); } catch (e) {}
});
var stopSingleFrameInput = document.getElementById("stopSingleFrameInput");
if (stopSingleFrameInput && !stopSingleFrameInput._wired) { stopSingleFrameInput._wired = true; stopSingleFrameInput.addEventListener("change", function (e) {
try {
var f = e.target && e.target.files && e.target.files[0];
try { stopSingleFrameInput.value = ""; } catch (eV) {}
if (!f) return;
if (f.type && f.type.indexOf("image/") !== 0) { try { note("That's not a photo — pick an image file."); } catch (eN) {} return; }
if (typeof appendOwnFrameFile === "function") appendOwnFrameFile(f);
} catch (err) { try { note("⚠ Couldn't add that photo: " + ((err && err.message) || err)); } catch (eN2) {} }
}); }
var sa2 = document.getElementById("stopAudioBtn");
if (sa2) sa2.addEventListener("click", function () { try { customAudioInput.click(); } catch (e) {} });
var fab = document.getElementById("stopFrameAudioBtn");
if (fab) fab.addEventListener("click", function () {
try {
if (typeof customPoseUrls === "undefined" || !customPoseUrls || customPoseUrls.length < 2) { try { note("Upload a pose set (Array) first — frame clips need frames."); } catch (eN) {} return; }
if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) return;
var fi = document.getElementById("customFrameAudioInput");
if (fi) fi.click();
} catch (e) {}
});
var fcb = document.getElementById("stopFrameAudioClearBtn");
if (fcb) fcb.addEventListener("click", function () {
try {
if (typeof customPoseUrls === "undefined" || !customPoseUrls || customPoseUrls.length < 2) return;
var i = (typeof customPoseIdx === "number") ? customPoseIdx : -1;
if (i < 0 || !customPoseAudio || !customPoseAudio[i]) { try { note("Frame " + (i + 1) + " has no clip to clear."); } catch (eN) {} return; }
if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) return;
try { if (customPoseAudio[i] && customPoseAudio[i].indexOf("blob:") === 0 && typeof releaseUrl === "function") releaseUrl(customPoseAudio[i]); } catch (eR) {}
try { customPoseAudio[i] = null; } catch (eA) {}
try { customPoseAudioNames[i] = ""; } catch (eN2) {}
try { if (typeof stopFrameAudio === "function" && frameAudioIdx === i) stopFrameAudio(); } catch (eS) {}
try { if (typeof saveStopProgress === "function") saveStopProgress(); } catch (eP) {}
try { if (typeof markStopDirty === "function") markStopDirty(); } catch (eD2) {}
try { renderStopGrid(true); } catch (eG) {}
try { note("Cleared the clip on frame " + (i + 1) + "."); } catch (eN3) {}
} catch (e) {}
});
var fai = document.getElementById("customFrameAudioInput");
if (fai && !fai._wired) { fai._wired = true; fai.addEventListener("change", function (e) {
try {
var f = e.target && e.target.files && e.target.files[0];
if (!f) return;
if (typeof customPoseUrls === "undefined" || !customPoseUrls || customPoseUrls.length < 2) { try { note("Upload a pose set (Array) first — frame clips need frames."); } catch (eN) {} return; }
var i = (typeof customPoseIdx === "number") ? customPoseIdx : -1;
if (i < 0 || i >= customPoseUrls.length) return;
if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) { try { fai.value = ""; } catch (eV) {} return; }
try { if (typeof ensureFrameAudioLen === "function") ensureFrameAudioLen(); } catch (eE) {}
try { if (customPoseAudio[i] && customPoseAudio[i].indexOf("blob:") === 0 && typeof releaseUrl === "function") releaseUrl(customPoseAudio[i]); } catch (eR) {}
var url = null;
try { url = holdUrl(URL.createObjectURL(f)); } catch (eU) { url = null; }
if (!url) { try { note("Couldn't load that audio — try another file."); } catch (eN2) {} return; }
try { customPoseAudio[i] = url; } catch (eA) {}
try { customPoseAudioNames[i] = f.name || ("clip " + (i + 1)); } catch (eN3) {}
try { fai.value = ""; } catch (eV2) {}
try { if (typeof saveStopProgress === "function") saveStopProgress(); } catch (eP) {}
try { if (typeof markStopDirty === "function") markStopDirty(); } catch (eD) {}
try { renderStopGrid(true); } catch (eG) {}
try { if (typeof playFrameAudioFor === "function") playFrameAudioFor(i); } catch (eP2) {}
try { note("🔊 Clip on frame " + (i + 1) + " — " + ((f && f.name) || "clip") + ". Empty frames after it keep playing it until a new clip."); } catch (eN4) {}
} catch (err) {}
}); }
var pv = document.getElementById("stopPrevBtn");
if (pv) pv.addEventListener("click", function () { try { showPose(customPoseIdx - 1); } catch (e) {} try { renderStopGrid(); } catch (e2) {} });
var nx = document.getElementById("stopNextBtn");
if (nx) nx.addEventListener("click", function () { try { showPose(customPoseIdx + 1); } catch (e) {} try { renderStopGrid(); } catch (e2) {} });
var lk = document.getElementById("stopLockBtn");
if (lk) lk.addEventListener("click", function () { try { togglePoseLock(); } catch (e) {} });
var bb = document.getElementById("stopBeatBtn");
if (bb) bb.addEventListener("click", function () {
try { stopBeatSnap = !stopBeatSnap; lastBeatStepT = 0; } catch (e) {}
try { syncStopBeat(); } catch (e2) {}
try { if (typeof saveStopProgress === "function") saveStopProgress(); } catch (e3) {}
});
var si = document.getElementById("stopStepInput");
if (si) {
var apply = function () {
var v = parseFloat(String(si.value).replace(",", "."));
if (!isFinite(v)) return;
v = Math.min(120, Math.max(0.2, v));
try { customPoseStep = v; } catch (e) {}
si.value = v.toFixed(2);
try { syncStopMode(); } catch (e2) {}
try { if (typeof saveStopProgress === "function") saveStopProgress(); } catch (e3) {}
};
si.addEventListener("change", apply);
}
var sa = document.getElementById("stopAvatarBtn");
if (sa) sa.addEventListener("click", function () {
try { if (typeof snapshotPoseFrame === "function") snapshotPoseFrame(); } catch (e0) {}
try { setAvatarMode(true, { keepPanel: true }); } catch (e) {}
try { if (typeof stampFrameSuite === "function") stampFrameSuite(); } catch (eST) {}
try { showPanel("stop"); } catch (e2) {}
try { syncStopMode(); } catch (e3) {}
try { if (typeof saveStopProgress === "function") saveStopProgress(); } catch (e4) {}
});
var ms = document.getElementById("stopMascotBtn");
if (ms) ms.addEventListener("click", function () {
try { if (typeof snapshotPoseFrame === "function") snapshotPoseFrame(); } catch (e0) {}
try { setAvatarMode(false, { keepPanel: true }); } catch (e) {}
try { if (typeof stampFrameSuite === "function") stampFrameSuite(); } catch (eST) {}
try { showPanel("stop"); } catch (e2) {}
try { syncStopMode(); } catch (e3) {}
try { if (typeof saveStopProgress === "function") saveStopProgress(); } catch (e4) {}
});
var ab = document.getElementById("stopAlignBtn");
if (ab) ab.addEventListener("click", function () {

try { stopAlignMode = !stopAlignMode; } catch (e) {}
try { ab.classList.toggle("on", !!stopAlignMode); } catch (eC) {}
try { syncAlignOut(); } catch (e2) {}
try { if (typeof saveStopProgress === "function") saveStopProgress(); } catch (e3) {}
});
var ar = document.getElementById("stopAlignResetBtn");
if (ar) ar.addEventListener("click", function () {
try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) return; } catch (eL) {}
try {
if (typeof customPoseAlign !== "undefined" && customPoseAlign && typeof customPoseIdx === "number" && customPoseAlign[customPoseIdx]) {
customPoseAlign[customPoseIdx] = defaultPoseAlign();
}
} catch (e) {}
try { syncAlignOut(); } catch (e2) {}
try { if (typeof saveStopProgress === "function") saveStopProgress(); } catch (e3) {}
});
var ua = document.getElementById("stopUseAvatarBtn");
if (ua) ua.addEventListener("click", function () { try { useStopAvatarLayout(); } catch (e) {} });
var um = document.getElementById("stopUseMascotBtn");
if (um) um.addEventListener("click", function () { try { useStopMascotLayout(); } catch (e) {} });
})();

function showStopEntryChoice() {
try {
var box = document.getElementById("stopEntryChoice");
var txt = document.getElementById("stopEntryChoiceText");
if (!box || !txt) return;
var n = (typeof customPoseUrls !== "undefined" && customPoseUrls) ? customPoseUrls.length : 0;
var max = (typeof MAX_POSES === "number" && MAX_POSES > 0) ? MAX_POSES : 12;
if (n >= max) txt.textContent = "All " + max + " frames are full — tap 🎵 Frame audio… to score any frame.";
else txt.textContent = "Frame " + (n + 1) + " — do you want to use your own image here, or another AI draw?";
box.hidden = false;
} catch (e) {}
}
function hideStopEntryChoice() {
try { var box = document.getElementById("stopEntryChoice"); if (box) box.hidden = true; } catch (e) {}
}
async function appendOwnFrameFile(file) {
if (!file) return;
try {
var n = (typeof customPoseUrls !== "undefined" && customPoseUrls) ? customPoseUrls.length : 0;
var max = (typeof MAX_POSES === "number" && MAX_POSES > 0) ? MAX_POSES : 12;
if (n >= max) { try { note("All " + max + " frames are full."); } catch (eF) {} return; }
var newUrl = null;
try { newUrl = holdUrl(URL.createObjectURL(file)); } catch (eU) { newUrl = URL.createObjectURL(file); }
try { customPoseUrls.push(newUrl); } catch (eP) { customPoseUrls[customPoseUrls.length] = newUrl; }
try { customPoseNames.push(file.name || ("frame-" + (n + 1) + ".png")); } catch (eN) {}
var h = null;
try { h = (typeof photoHash === "function") ? await photoHash(file) : null; } catch (eH) { h = null; }
if (!h) h = "own-frame-" + Date.now() + "-" + n;
try { customPoseHashes.push(h); } catch (eH2) {}
try { customPoseMorphs.push(null); } catch (eM) {}
try { customPoseGlow.push(null); } catch (eG) {}
try { customPoseLocked.push(false); } catch (eL) {}
try { if (typeof ensurePoseLockLen === "function") ensurePoseLockLen(); } catch (eEL) {}
try { if (typeof ensurePoseAlign === "function") ensurePoseAlign(customPoseUrls.length); } catch (eA) {}
try { if (typeof ensureFrameAudioLen === "function") ensureFrameAudioLen(); } catch (eEA) {}
try { customMode = true; } catch (eCM) {}
try { if (typeof ensurePoseSuiteLen === "function") ensurePoseSuiteLen(); } catch (eSL2) {}
try { var __csq2 = "mascot"; try { __csq2 = (typeof isAvatar === "function" && isAvatar()) ? "avatar" : "mascot"; } catch (eQ2) {} customPoseSuite[customPoseUrls.length - 1] = __csq2; } catch (eSQ2) {}
if (customPoseUrls.length >= 2) {
try { if (typeof showPose === "function") showPose(n); } catch (eS) {}
} else {
try { customPoseIdx = 0; } catch (eI) {}
try { robot.src = newUrl; } catch (eR) {}
try { if (typeof syncStopMode === "function") syncStopMode(); } catch (eSM) {}
try { if (typeof saveStopProgress === "function") saveStopProgress(); } catch (eSP) {}
}
try {
var st = (typeof readSessionStash === "function") ? readSessionStash() : null;
if (st && st.photos && st.photos.length === n) {
var du = null;
try { du = await new Promise(function (res, rej) { var r = new FileReader(); r.onload = function () { res(r.result); }; r.onerror = rej; r.readAsDataURL(file); }); } catch (eD) { du = null; }
if (du) {
st.photos.push(du);
if (st.hashes && st.hashes.length === n) st.hashes.push(h);
if (st.names && st.names.length === n) st.names.push(file.name || ("frame-" + (n + 1)));
st.savedAt = Date.now();
if (typeof writeSessionStashBestEffort === "function") writeSessionStashBestEffort(st);
}
}
} catch (eSt) {}
try { if (typeof renderStopGrid === "function") renderStopGrid(true); } catch (eG2) {}
try { if (typeof markStopDirty === "function") markStopDirty(); } catch (eD) {}
try { if (typeof syncPicRemakeRow === "function") syncPicRemakeRow(); } catch (eRS) {}
try {
var box = document.getElementById("stopEntryChoice");
var txt = document.getElementById("stopEntryChoiceText");
var len = customPoseUrls.length;
if (box && txt) {
if (len >= max) txt.textContent = "All " + max + " frames are full — tap 🎵 Frame audio… to score any frame.";
else txt.textContent = "🖼️ Frame " + len + " of " + max + " saved — add its music with 🎵 Frame audio… below, or keep going: your own image again, or another AI draw.";
box.hidden = false;
}
} catch (eT) {}
try { note("🖼️ Frame " + customPoseUrls.length + " is your photo — score it with 🎵 Frame audio…, or pick own / AI for the next frame."); } catch (eN2) {}
} catch (e) { try { note("⚠ Couldn't add that photo: " + ((e && e.message) || e)); } catch (eN3) {} }
}


var stopSavePendingNav = null;
function showStopSaveModal(pendingNav) {
try {
try { stopSavePendingNav = (typeof pendingNav === "function") ? pendingNav : null; } catch (eP) { stopSavePendingNav = null; }
var m = document.getElementById("stopSaveModal");
if (!m) { try { if (stopSavePendingNav) stopSavePendingNav(); } catch (eF) {} return; }
var t = document.getElementById("stopSaveText");
if (t) {
var n = (typeof customPoseUrls !== "undefined" && customPoseUrls) ? customPoseUrls.length : 0;
var c = (typeof frameAudioCount === "function") ? frameAudioCount() : 0;
t.textContent = "Your " + n + " frame" + (n === 1 ? "" : "s") + (c ? (" + " + c + " clip" + (c === 1 ? "" : "s")) : "") + " only live in this page — going back strands them here. Download the whole queue as one .zip, or archive it to history first.";
}
m.hidden = false;
} catch (e) {}
}
function hideStopSaveModal() {
try { var m = document.getElementById("stopSaveModal"); if (m) m.hidden = true; } catch (e) {}
try { stopSavePendingNav = null; } catch (eP) {}
}
function stopSaveContinue() {
try {
var nav = stopSavePendingNav;
hideStopSaveModal();
if (nav) nav();
} catch (e) {}
}
function crc32Bytes(u8) {
var table = crc32Bytes._t;
if (!table) {
table = new Uint32Array(256);
for (var i = 0; i < 256; i++) {
var c = i;
for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
table[i] = c >>> 0;
}
crc32Bytes._t = table;
}
var crc = 0xFFFFFFFF;
for (var j = 0; j < u8.length; j++) crc = table[(crc ^ u8[j]) & 0xFF] ^ (crc >>> 8);
return (crc ^ 0xFFFFFFFF) >>> 0;
}
function zipExtFor(mime, kind) {
try {
mime = String(mime || "").toLowerCase();
if (mime.indexOf("image/png") === 0) return "png";
if (mime.indexOf("image/jpeg") === 0) return "jpg";
if (mime.indexOf("image/webp") === 0) return "webp";
if (mime.indexOf("image/gif") === 0) return "gif";
if (mime.indexOf("audio/mpeg") === 0) return "mp3";
if (mime.indexOf("audio/wav") === 0 || mime.indexOf("audio/x-wav") === 0) return "wav";
if (mime.indexOf("audio/mp4") === 0 || mime.indexOf("audio/aac") === 0) return "m4a";
if (mime.indexOf("audio/ogg") === 0) return "ogg";
if (mime.indexOf("audio/webm") === 0) return "webm";
} catch (e) {}
return (kind === "audio") ? "bin" : "png";
}
function zipPad2(n) { return (n < 10 ? "0" : "") + n; }
async function buildStopMotionZip() {
var n = (typeof customPoseUrls !== "undefined" && customPoseUrls) ? customPoseUrls.length : 0;
if (!n) throw new Error("empty");
var files = [];
var frameFiles = [];
var pad = String(n).length;
var num = function (i) { var s = String(i + 1); while (s.length < pad) s = "0" + s; return s; };
for (var i = 0; i < n; i++) {
var resp = await fetch(customPoseUrls[i]);
if (!resp || !resp.ok) throw new Error("unreadable frame");
var fb = await resp.blob();
var buf = await fb.arrayBuffer();
var ext = zipExtFor(fb.type || "", "image");
var fname = "frame-" + num(i) + "." + ext;
files.push({ name: fname, data: new Uint8Array(buf) });
frameFiles.push(fname);
try {
var clip = (typeof customPoseAudio !== "undefined" && customPoseAudio) ? customPoseAudio[i] : null;
if (clip) {
var cresp = await fetch(clip);
if (!cresp || !cresp.ok) throw new Error("unreadable clip");
var cb = await cresp.blob();
var cbuf = await cb.arrayBuffer();
files.push({ name: "frame-" + num(i) + "-clip." + zipExtFor(cb.type || "", "audio"), data: new Uint8Array(cbuf) });
}
} catch (eC) {}
}
var man = { generator: "stop-motion frame queue", exportedAt: new Date().toISOString(), frames: [] };
for (var m2 = 0; m2 < n; m2++) {
var nm = "";
try { nm = (typeof customPoseNames !== "undefined" && customPoseNames[m2]) || ("frame-" + num(m2)); } catch (eN) {}
var an = "";
try { an = (typeof customPoseAudioNames !== "undefined" && customPoseAudioNames[m2]) || ""; } catch (eAN) {}
var fsu = null;
try { fsu = (typeof frameSuiteAt === "function") ? frameSuiteAt(m2) : null; } catch (eFSU) {}
var ccs = null, cce = null;
try { var ccm = (typeof frameClipAt === "function") ? frameClipAt(m2) : null; if (ccm) { ccs = +ccm.s; cce = +ccm.e; } } catch (eCC) {}
man.frames.push({ frame: m2 + 1, file: frameFiles[m2], originalName: nm, clip: an || null, suite: fsu || "follow", clipStart: ccs, clipEnd: cce });
}
try { man.stepSeconds = (typeof customPoseStep !== "undefined") ? customPoseStep : null; } catch (eS) {}
try { man.beatSnap = (typeof stopBeatSnap !== "undefined") ? !!stopBeatSnap : null; } catch (eB) {}
var manBytes = new TextEncoder().encode(JSON.stringify(man, null, 2));
files.push({ name: "manifest.json", data: manBytes });

var enc = new TextEncoder();
var chunks = [], central = [], offset = 0;
var d = new Date();
var dosTime = ((d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1)) & 0xFFFF;
var dosDate = ((((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate())) & 0xFFFF;
for (var f2 = 0; f2 < files.length; f2++) {
var f = files[f2], nameB = enc.encode(f.name), crc = crc32Bytes(f.data);
var lh = new DataView(new ArrayBuffer(30));
lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true);
lh.setUint16(8, 0, true); lh.setUint16(10, dosTime, true); lh.setUint16(12, dosDate, true);
lh.setUint32(14, crc, true); lh.setUint32(18, f.data.length, true); lh.setUint32(22, f.data.length, true);
lh.setUint16(26, nameB.length, true); lh.setUint16(28, 0, true);
chunks.push(new Uint8Array(lh.buffer), nameB, f.data);
var ch = new DataView(new ArrayBuffer(46));
ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true);
ch.setUint16(8, 0x0800, true); ch.setUint16(10, 0, true); ch.setUint16(12, dosTime, true); ch.setUint16(14, dosDate, true);
ch.setUint32(16, crc, true); ch.setUint32(20, f.data.length, true); ch.setUint32(24, f.data.length, true);
ch.setUint16(28, nameB.length, true); ch.setUint16(30, 0, true); ch.setUint16(32, 0, true);
ch.setUint16(34, 0, true); ch.setUint16(36, 0, true); ch.setUint32(38, 0, true); ch.setUint32(42, offset, true);
central.push(new Uint8Array(ch.buffer), nameB);
offset += 30 + nameB.length + f.data.length;
}
var centralSize = 0, j;
for (j = 0; j < central.length; j++) centralSize += central[j].length;
var end = new DataView(new ArrayBuffer(22));
end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true);
end.setUint32(12, centralSize, true); end.setUint32(16, offset, true); end.setUint16(20, 0, true);
var total = offset + centralSize + 22;
var out = new Uint8Array(total), p = 0;
var push = function (a) { out.set(a, p); p += a.length; };
var arr;
for (j = 0; j < chunks.length; j++) push(chunks[j]);
for (j = 0; j < central.length; j++) push(central[j]);
arr = new Uint8Array(end.buffer); push(arr);
return { blob: new Blob([out], { type: "application/zip" }), files: files.map(function (x) { return { name: x.name, bytes: x.data.length }; }) };
}
async function downloadStopMotionZip() {
var btn = document.getElementById("stopSaveDlBtn");
var old = btn ? btn.textContent : "";
try {
if (btn) { btn.disabled = true; btn.textContent = "⏳ Packing…"; }
var res = await buildStopMotionZip();
var a = document.createElement("a");
var url = URL.createObjectURL(res.blob);
a.href = url; a.download = "stopmotion-frames-" + Date.now() + ".zip";
document.body.appendChild(a); a.click(); a.remove();
setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) {} }, 10000);
try { if (typeof clearStopDirty === "function") clearStopDirty(); } catch (eC) {}
try { if (typeof note === "function") note("⬇ Frame queue downloaded (" + res.files.length + " files) — backed-out safely anytime."); } catch (eN) {}
try { stopSaveContinue(); } catch (eS) {}
return true;
} catch (e) {
try { if (typeof note === "function") note("⚠ Couldn't pack the queue: " + ((e && e.message) || e)); } catch (eN2) {}
return false;
} finally {
try { if (btn) { btn.disabled = false; btn.textContent = old; } } catch (eB) {}
}
}
(function () {
var dl = document.getElementById("stopSaveDlBtn");
if (dl) dl.addEventListener("click", function () { try { downloadStopMotionZip(); } catch (e) {} });
var ar = document.getElementById("stopSaveArchiveBtn");
if (ar) ar.addEventListener("click", function () {
try {
try { if (typeof finishProject === "function") finishProject({ stay: true }); } catch (eF) {}
try { stopSaveContinue(); } catch (eS) {}
} catch (e) {}
});
var cb = document.getElementById("stopSaveBackBtn");
if (cb) cb.addEventListener("click", function () { try { stopSaveContinue(); } catch (e) {} });
var xb = document.getElementById("stopSaveXBtn");
if (xb) xb.addEventListener("click", function () { try { hideStopSaveModal(); } catch (e) {} });
var m = document.getElementById("stopSaveModal");
if (m) m.addEventListener("click", function (e) { try { if (e.target && e.target.id === "stopSaveModal") hideStopSaveModal(); } catch (e2) {} });
})();

function poseSkipAvailable() {
try {
if (typeof customPoseUrls !== "undefined" && customPoseUrls.length > 1 &&
typeof customMode !== "undefined" && customMode) return true;
} catch (e) {}
try {
if (typeof avatarMode !== "undefined" && !avatarMode &&
typeof customMode !== "undefined" && !customMode) return true;
} catch (e) {}
return false;
}
function positionPoseSkip() {
try {
var b = document.getElementById("poseSkipBtn"), st = document.getElementById("stage");
if (!b || b.hidden || !st) return;
var r = st.getBoundingClientRect();
if (!r || r.width < 10) return;
var s = 33, m = 10, gap = 6;
var x = r.right - s - m, y = r.bottom - s - m;
x = Math.min(window.innerWidth - s - 4, Math.max(4, x));
sfPlace(b, x, y);
try {
var pb = document.getElementById("poseBackBtn");
if (pb && !pb.hidden) {
var x2 = Math.min(window.innerWidth - s - 4, Math.max(4, x - s - gap));
sfPlace(pb, x2, y);
}
} catch (eB) {}
try {
var ps = document.getElementById("pauseBtn");
if (ps && !ps.hidden) {
sfPlace(ps, x, y - s - gap);
}
} catch (eP) {}
try { if (typeof positionChatCorner === "function") positionChatCorner(); } catch (eC) {}
} catch (e) {}
}
function syncPoseSkip() {
try {
var b = document.getElementById("poseSkipBtn");
if (!b) return;
b.hidden = !poseSkipAvailable();
try { var pb = document.getElementById("poseBackBtn"); if (pb) pb.hidden = b.hidden; } catch (eB) {}
try { var ps = document.getElementById("pauseBtn"); if (ps) ps.hidden = b.hidden; } catch (eP) {}
if (!b.hidden) positionPoseSkip();
} catch (e) {}
try { if (typeof syncPhotoUploadBtn === "function") syncPhotoUploadBtn(); } catch (e2) {}
try { if (typeof syncChatCorner === "function") syncChatCorner(); } catch (e3) {}
}
function photoUploadAvailable() {
try {
if (typeof avatarMode !== "undefined" && avatarMode &&
typeof hasUserPhoto === "function" && typeof openUploadChoice === "function" && !hasUserPhoto()) return true;
} catch (e) {}
return false;
}
function positionPhotoUploadBtn() {
try {
var b = document.getElementById("photoUploadBtn"), st = document.getElementById("stage");
if (!b || b.hidden || !st) return;
var r = st.getBoundingClientRect();
if (!r || r.width < 10) return;
var m = 10, bw = 46, bh = 58;
try { if (b.offsetWidth > 4) bw = b.offsetWidth; if (b.offsetHeight > 4) bh = b.offsetHeight; } catch (eM) {}
var x = r.right - bw - m, y = r.bottom - bh - m;
x = Math.min(window.innerWidth - bw - 4, Math.max(4, x));
sfPlace(b, x, y);
} catch (e) {}
}
function syncPhotoUploadBtn() {
try {
var b = document.getElementById("photoUploadBtn");
if (!b) return;
b.hidden = !photoUploadAvailable();
if (!b.hidden) positionPhotoUploadBtn();
} catch (e) {}
try {
var s = document.getElementById("poseSkipBtn");
if (s && !s.hidden && b && !b.hidden) { try { b.hidden = true; } catch (e) {} }
} catch (e2) {}
}
function chatCornerAvailable() {
try {
var cp = document.getElementById("chatPanel");
if (cp && !cp.hidden) return false;
var bd = document.body;
if (!bd) return false;
if (!(bd.classList.contains("calibrating") || bd.classList.contains("mini-pin"))) return false;
var up = document.getElementById("photoUploadBtn");
if (up && !up.hidden) return false;
return true;
} catch (e) { return false; }
}
function positionChatCorner() {
try {
var b = document.getElementById("chatCornerBtn"), st = document.getElementById("stage");
if (!b || b.hidden || !st) return;
var r = st.getBoundingClientRect();
if (!r || r.width < 10) return;
var m = 10, gap = 6, bh = 33;
var compact = false;
try { compact = b.classList.contains("compact"); } catch (eC) {}
var bw = 90;
try { bw = compact ? 33 : Math.max(33, b.offsetWidth || 90); } catch (eM) {}
var skip = document.getElementById("poseSkipBtn");
var multi = !!(skip && !skip.hidden);
var x, y = r.bottom - bh - m;
if (multi) {
var px = r.right - 33 - m - 33 - gap;
try {
var pb = document.getElementById("poseBackBtn");
if (pb && !pb.hidden) { var pbr = pb.getBoundingClientRect(); if (pbr && pbr.width > 0) px = pbr.left; }
} catch (eP) {}
x = px - bw - gap;
} else {
x = r.right - bw - m;
}
x = Math.min(window.innerWidth - bw - 4, Math.max(4, x));
sfPlace(b, x, y);
} catch (e) {}
}
function syncChatCorner() {
try {
var b = document.getElementById("chatCornerBtn");
if (!b) return;
if (!chatCornerAvailable()) { b.hidden = true; return; }
var skip = document.getElementById("poseSkipBtn");
var multi = !!(skip && !skip.hidden);
try { b.classList.toggle("compact", multi); } catch (eC) {}
try { b.textContent = multi ? "🗣️" : "🗣️ Chat"; } catch (eT) {}
b.hidden = false;
try { positionChatCorner(); } catch (eP) {}
} catch (e) {}
}
try {
var ccb0 = document.getElementById("chatCornerBtn");
if (ccb0 && !ccb0._wired) { ccb0._wired = true; ccb0.addEventListener("click", function () { try { var t = document.getElementById("chatToggleBtn"); if (t) t.click(); } catch (e) {} }); }
} catch (e) {}
function isLiveGlowPristine() {
try {
try { if (typeof mouthSet !== "undefined" && mouthSet) return false; } catch (eM) {}
try { if (typeof eyeSet !== "undefined" && eyeSet) return false; } catch (eE) {}
try { if (typeof PINKSET !== "undefined" && PINKSET) return false; } catch (eP) {}
try { if (typeof ORBS !== "undefined" && ORBS && ORBS.length > 1) return false; } catch (eO) {}
} catch (e) { return false; }
return true;
}
var mascotPoolGlow = null;
function mascotPoolArr() {
try {
var n = 10;
try { if (typeof MASCOT_IMAGES !== "undefined" && MASCOT_IMAGES && MASCOT_IMAGES.length) n = MASCOT_IMAGES.length; } catch (eN) {}
if (!Array.isArray(mascotPoolGlow) || mascotPoolGlow.length !== n) {
var keep = Array.isArray(mascotPoolGlow) ? mascotPoolGlow : [];
mascotPoolGlow = new Array(n).fill(null);
for (var k = 0; k < Math.min(n, keep.length); k++) { try { if (keep[k]) mascotPoolGlow[k] = keep[k]; } catch (eK) {} }
}
} catch (e) { try { mascotPoolGlow = new Array(10).fill(null); } catch (e2) {} }
return mascotPoolGlow;
}
function mascotPoolKey(i) { try { return "mascot-pool-" + (i + 1); } catch (e) { return "mascot-pool"; } }
function snapshotMascotPool() {
try {
try { if (typeof avatarMode !== "undefined" && avatarMode) return false; } catch (eA) { return false; }
try { if (typeof customMode !== "undefined" && customMode) return false; } catch (eC) { return false; }
if (typeof MASCOT_IMAGES === "undefined" || !MASCOT_IMAGES || !MASCOT_IMAGES.length) return false;
var i = (typeof mascotIdx === "number") ? mascotIdx : -1;
if (i < 0 || i >= MASCOT_IMAGES.length) return false;
var arr = mascotPoolArr();
var g = null;
try { g = (typeof collectGlowLayout === "function") ? collectGlowLayout() : null; } catch (eG) {}
if (!g) return false;
try { if (arr[i] && (typeof isLiveGlowPristine === "function") && isLiveGlowPristine()) return false; } catch (eP2) {}
arr[i] = g;
return true;
} catch (e) { return false; }
}
var mascotPoolToken = 0;
function backfillMascotPool(i) {
try {
if (typeof loadGlowSlots !== "function") return;
var tk = ++mascotPoolToken;
loadGlowSlots().then(function (slots) {
try {
if (tk !== mascotPoolToken) return;
if (i !== (typeof mascotIdx === "number" ? mascotIdx : -999)) return;
try { if (typeof avatarMode !== "undefined" && avatarMode) return; } catch (eA) { return; }
try { if (typeof customMode !== "undefined" && customMode) return; } catch (eC) { return; }
if (!slots) return;
var s = slots[mascotPoolKey(i)];
if (!s || !s.layout) return;
var arr = mascotPoolArr();
if (arr[i]) return;
arr[i] = s.layout;
try { if (typeof applyGlowLayout === "function") applyGlowLayout(s.layout); } catch (eA2) {}
} catch (e) {}
}).catch(function () {});
} catch (e) {}
}
function clearMascotPoolSlot(i) {
try {
var arr = mascotPoolArr();
if (arr && isFinite(i) && i >= 0 && i < arr.length) arr[i] = null;
} catch (e) {}
}
function showMascot(i) {
try {
if (typeof MASCOT_IMAGES === "undefined" || !MASCOT_IMAGES || !MASCOT_IMAGES.length) return false;
try { snapshotMascotPool(); } catch (eS) {}
var n = MASCOT_IMAGES.length;
mascotIdx = ((i % n) + n) % n;
mascotSrc = MASCOT_IMAGES[mascotIdx];
try { if (typeof mascotStoreIdx === "function") mascotStoreIdx(mascotIdx); } catch (e2) {}
try { mascotPlayT = 0; } catch (e3) {}
try { ready = false; } catch (e4) {}
try { robot.src = mascotSrc; } catch (e5) {}
try {
var poolOK = false;
try { poolOK = (typeof avatarMode === "undefined" || !avatarMode) && (typeof customMode === "undefined" || !customMode); } catch (eG0) { poolOK = false; }
if (poolOK) {
var arr = mascotPoolArr();
var g = arr ? arr[mascotIdx] : null;
if (g && typeof applyGlowLayout === "function") applyGlowLayout(g);
else {
try { var baked = (typeof MASCOT_POOL_DEFAULTS !== "undefined" && MASCOT_POOL_DEFAULTS) ? MASCOT_POOL_DEFAULTS[mascotIdx] : null; if (baked && typeof applyGlowLayout === "function") applyGlowLayout(baked); } catch (eBaked) {}
try { backfillMascotPool(mascotIdx); } catch (eB) {}
}
}
} catch (eM) {}
try { currentPhotoHash = mascotPoolKey(mascotIdx); } catch (eH) {}
try { currentPhotoName = "Mascot " + (mascotIdx + 1); } catch (eN) {}
try { currentPhotoHashPending = Promise.resolve(currentPhotoHash); } catch (eP) {}
try { if (typeof renderGlowSlots === "function") renderGlowSlots(); } catch (eR) {}
return true;
} catch (e) { return false; }
}
function skipPoseNow() {

try {
if (typeof customPoseUrls !== "undefined" && customPoseUrls.length > 1 &&
typeof customMode !== "undefined" && customMode &&
typeof showPose === "function") { showPose(customPoseIdx + 1); return true; }
} catch (e) {}

try {
if (typeof MASCOT_IMAGES !== "undefined" && MASCOT_IMAGES.length &&
typeof avatarMode !== "undefined" && !avatarMode &&
typeof customMode !== "undefined" && !customMode) {
if (typeof showMascot === "function") { showMascot(((typeof mascotIdx === "number" ? mascotIdx : -1) + 1)); return true; }
mascotIdx = ((typeof mascotIdx === "number" ? mascotIdx : -1) + 1) % MASCOT_IMAGES.length;
mascotSrc = MASCOT_IMAGES[mascotIdx];
try { if (typeof mascotStoreIdx === "function") mascotStoreIdx(mascotIdx); } catch (e2) {}
try { mascotPlayT = 0; } catch (e3) {}
try { ready = false; } catch (e4) {}
robot.src = mascotSrc;
return true;
}
} catch (e) {}
return false;
}
function prevPoseNow() {
try {
if (typeof customPoseUrls !== "undefined" && customPoseUrls.length > 1 &&
typeof customMode !== "undefined" && customMode &&
typeof showPose === "function") { showPose(customPoseIdx - 1); return true; }
} catch (e) {}
try {
if (typeof MASCOT_IMAGES !== "undefined" && MASCOT_IMAGES.length &&
typeof avatarMode !== "undefined" && !avatarMode &&
typeof customMode !== "undefined" && !customMode) {
if (typeof showMascot === "function") { showMascot(((typeof mascotIdx === "number" ? mascotIdx : 0) - 1)); return true; }
mascotIdx = (((typeof mascotIdx === "number" ? mascotIdx : 0) - 1) % MASCOT_IMAGES.length + MASCOT_IMAGES.length) % MASCOT_IMAGES.length;
mascotSrc = MASCOT_IMAGES[mascotIdx];
try { if (typeof mascotStoreIdx === "function") mascotStoreIdx(mascotIdx); } catch (e2) {}
try { mascotPlayT = 0; } catch (e3) {}
try { ready = false; } catch (e4) {}
robot.src = mascotSrc;
return true;
}
} catch (e) {}
return false;
}
(function () {
var b = document.getElementById("poseSkipBtn");
if (b) b.addEventListener("click", function (e) {
try { e.stopPropagation(); } catch (e2) {}
try { skipPoseNow(); } catch (e3) {}
try { positionPoseSkip(); } catch (e4) {}
});
try {
var pb = document.getElementById("poseBackBtn");
if (pb) pb.addEventListener("click", function (e) {
try { e.stopPropagation(); } catch (e2) {}
try { prevPoseNow(); } catch (e3) {}
try { positionPoseSkip(); } catch (e4) {}
});
} catch (eP) {}
try {
var psb = document.getElementById("pauseBtn");
if (psb) psb.addEventListener("click", function (e) {
try { e.stopPropagation(); } catch (e2) {}
try { motionPaused = !motionPaused; } catch (e3) {}
try { psb.textContent = "⏯"; } catch (e4) {}
try { psb.classList.toggle("active", !!motionPaused); } catch (eC) {}
try { psb.title = motionPaused ? "Resume: sway + auto-stepping" : "Pause: sway + auto-stepping (music keeps playing)"; } catch (e5) {}
});
} catch (ePP) {}
var pub = document.getElementById("photoUploadBtn");
if (pub) pub.addEventListener("click", function (e) {
try { e.stopPropagation(); } catch (e2) {}
try { if (typeof openUploadChoice === "function") openUploadChoice(); } catch (e3) {}
try { positionPhotoUploadBtn(); } catch (e4) {}
});
try {
window.addEventListener("scroll", function () { try { positionPoseSkip(); } catch (e) {} try { positionPhotoUploadBtn(); } catch (e2) {} }, { passive: true });
window.addEventListener("resize", function () { try { positionPoseSkip(); } catch (e) {} try { positionPhotoUploadBtn(); } catch (e2) {} });
if (window.visualViewport) window.visualViewport.addEventListener("resize", function () { try { positionPoseSkip(); } catch (e) {} try { positionPhotoUploadBtn(); } catch (e2) {} });
} catch (e) {}

try { setInterval(function () { try { syncPoseSkip(); } catch (e) {} try { if (typeof pinCornerDials === "function") pinCornerDials(); else if (typeof positionGuidesBtn === "function") positionGuidesBtn(); } catch (eG) {} }, 1000); } catch (e) {}
try { if (typeof song !== "undefined" && song && song.addEventListener) { song.addEventListener("play", function () { try { syncPoseSkip(); } catch (e) {} }); song.addEventListener("pause", function () { try { syncPoseSkip(); } catch (e) {} }); } } catch (e) {}
})();

var speedCycleIdx = 1;
var SPEED_STEPS = [0, 1.1390625, 1.51875, 2.025, 2.7, 3.6, 4.8, 6.4, 8.5333333, 11.3777778];
function applySpeedCycle() {
try { MORPH_SPEED = SPEED_STEPS[speedCycleIdx]; } catch (e) {}
try {
var b = document.getElementById("speedCycleBtn");
if (b) b.textContent = speedCycleIdx + "M";
} catch (e2) {}
try {
document.querySelectorAll('#menuDropBody [data-speed]').forEach(function (x) {
x.classList.toggle("picked", parseFloat(x.getAttribute("data-speed")) === SPEED_STEPS[speedCycleIdx]);
});
} catch (e3) {}
}
function positionSpeedBtn() {
try {
var b = document.getElementById("speedCycleBtn"), st = document.getElementById("stage");
if (!b || b.hidden || !st) return;
var r = st.getBoundingClientRect();
if (!r || r.width < 10) return;
var s = 33, m = 10, gap = 6;
var x = r.left + m, y = r.bottom - s - m;
x = Math.min(window.innerWidth - s - 4, Math.max(4, x));
sfPlace(b, x, y);
try {
var sb = document.getElementById("speedBackBtn");
if (sb && !sb.hidden) {
var x2 = Math.min(window.innerWidth - s - 4, Math.max(4, x + s + gap));
sfPlace(sb, x2, y);
}
} catch (eB) {}
try {
var sw = document.getElementById("swayBtn");
if (sw && !sw.hidden) {
sfPlace(sw, x, y - s - gap);
}
} catch (eS) {}
} catch (e) {}
}
function stepSpeedDown() {
try {
speedCycleIdx = (speedCycleIdx - 1 + SPEED_STEPS.length) % SPEED_STEPS.length;
} catch (e3) {}
try { applySpeedCycle(); } catch (e4) {}
try { positionSpeedBtn(); } catch (e5) {}
}
function syncSpeedBtn() {
try {
var b = document.getElementById("speedCycleBtn");
if (!b) return;
b.hidden = false;
try { var sb = document.getElementById("speedBackBtn"); if (sb) sb.hidden = false; } catch (eB) {}
try { var sw = document.getElementById("swayBtn"); if (sw) sw.hidden = false; } catch (eS) {}
positionSpeedBtn(); applySpeedCycle();
} catch (e) {}
}
(function () {
var b = document.getElementById("speedCycleBtn");
if (b) b.addEventListener("click", function (e) {
try { e.stopPropagation(); } catch (e2) {}
try { speedCycleIdx = (speedCycleIdx + 1) % SPEED_STEPS.length; } catch (e3) {}
try { applySpeedCycle(); } catch (e4) {}
try { positionSpeedBtn(); } catch (e5) {}
});
try {
var sb = document.getElementById("speedBackBtn");
if (sb) sb.addEventListener("click", function (e) {
try { e.stopPropagation(); } catch (e2) {}
try { stepSpeedDown(); } catch (e3) {}
});
} catch (eB) {}
try {
var swb = document.getElementById("swayBtn");
if (swb) swb.addEventListener("click", function (e) {
try { e.stopPropagation(); } catch (e2) {}
try { swayIdx = (((typeof swayIdx === "number" ? swayIdx : 3) + 1) % 10); } catch (e3) {}
try { swb.textContent = "S" + swayIdx; } catch (e4) {}
});
} catch (eS) {}
try {
window.addEventListener("scroll", function () { try { positionSpeedBtn(); } catch (e) {} }, { passive: true });
window.addEventListener("resize", function () { try { positionSpeedBtn(); } catch (e) {} });
if (window.visualViewport) window.visualViewport.addEventListener("resize", function () { try { positionSpeedBtn(); } catch (e) {} });
} catch (e) {}
try { syncSpeedBtn(); } catch (e) {}
})();
function ensureFrameClipLen() {
try {
var n = (typeof customPoseUrls !== "undefined" && customPoseUrls) ? customPoseUrls.length : 0;
if (!Array.isArray(customPoseClip)) customPoseClip = [];
while (customPoseClip.length < n) customPoseClip.push(null);
if (customPoseClip.length > n) customPoseClip.length = n;
} catch (e) {}
}
function clipNum(v, fb) {
try { var x = +v; if (isFinite(x) && x >= 0) return x; } catch (e) {}
return fb;
}
function frameClipAt(i) {
try {
if (typeof customPoseUrls === "undefined" || !customPoseUrls || !customPoseUrls.length) return null;
if (!Array.isArray(customPoseClip)) return null;
i = Math.floor(+i || 0);
if (!(i >= 0) || i >= customPoseClip.length) return null;
var c = customPoseClip[i];
if (!c) return null;
var s = clipNum(c.s, 0), e = clipNum(c.e, 0);
if (!(e > s)) return null;
return { s: s, e: e, loop: c.loop !== false };
} catch (e) { return null; }
}
function trackClipAt() {
try {
if (!trackClipGlobal) return null;
var s = clipNum(trackClipGlobal.s, 0), e = clipNum(trackClipGlobal.e, 0);
if (!(e > s)) return null;
return { s: s, e: e, loop: trackClipGlobal.loop !== false };
} catch (e) { return null; }
}
function effectiveSongClipForFrame(i) {
try {
var c = null;
try { c = (typeof frameClipAt === "function") ? frameClipAt(i) : null; } catch (eC) { c = null; }
if (c) return c;
try { c = (typeof trackClipAt === "function") ? trackClipAt() : null; } catch (eG) { c = null; }
return c;
} catch (e) { return null; }
}
function resetTrimForUpload() {
try {
try { if (typeof clipTrim !== "undefined" && clipTrim && clipTrim.open && typeof closeClipTrimmer === "function") closeClipTrimmer(true); } catch (eC) {}
try { trackClipGlobal = null; } catch (eG) {}
try { if (typeof clipTrim !== "undefined" && clipTrim) { clipTrim.selS = 0; clipTrim.selE = 0; } } catch (eS) {}
try { if (typeof syncClipOut === "function") syncClipOut(); } catch (eO) {}
} catch (e) {}
return true;
}
function exportTrimForSong() {
try {
try {
if (typeof clipTrim === "undefined" || !clipTrim.open) {
var ri = -1;
try { if (typeof playlistPos === "number") ri = playlistPos; } catch (eP) {}
var re = null;
try { re = (typeof BUNDLED_PLAYLIST !== "undefined" && ri >= 0) ? BUNDLED_PLAYLIST[ri] : null; } catch (eR) {}
if (re && re.isTrimmedClip && (+re.trimEnd > +re.trimStart)) return null;
}
} catch (eRR) {}
var live = null;
try {
if (typeof clipTrim !== "undefined" && clipTrim && !clipTrim.srcIsFrame && clipTrim.selE > clipTrim.selS) {
var ls = Math.max(0, +clipTrim.selS || 0), le = +clipTrim.selE;
if (le > ls) {
var useLive = false;
try { if (clipTrim.open) useLive = true; } catch (eO) {}
if (!useLive) {
try {
var openLive = false;
try { openLive = !!clipTrim.open; } catch (eOL) {}
if (openLive) {
var cur = "";
try { if (typeof song !== "undefined" && song) cur = song.getAttribute("src") || song.src || song.currentSrc || ""; } catch (eC) { cur = ""; }
var tsrc = "";
try { tsrc = clipTrim.src || ""; } catch (eS) { tsrc = ""; }
if (tsrc && cur && (cur === tsrc || cur.indexOf(tsrc) >= 0 || tsrc.indexOf(cur) >= 0)) useLive = true;
else {
var g = null;
try { if (typeof trackClipAt === "function") g = trackClipAt(); } catch (eG) { g = null; }
if (!g) useLive = true;
}
} else useLive = false;
} catch (eM) { useLive = false; }
}
if (useLive) live = { s: ls, e: le };
}
}
} catch (eL) {}
if (live) return live;
try {
var ceX = null;
try { ceX = (typeof BUNDLED_PLAYLIST !== "undefined" && typeof playlistPos === "number") ? BUNDLED_PLAYLIST[playlistPos] : null; } catch (eCX) { ceX = null; }
if (ceX && ceX.isTrimmedClip) return null;
} catch (eCX2) {}
try {
if (typeof trackClipAt === "function") {
var g2 = trackClipAt();
if (g2 && g2.e > g2.s) return { s: Math.max(0, +g2.s || 0), e: +g2.e };
}
} catch (eG2) {}
} catch (e) {}
return null;
}
function clipFmt(t) {
try {
t = Math.max(0, +t || 0);
var m = Math.floor(t / 60), s = t - m * 60, sec = Math.floor(s), cs = Math.floor((s - sec) * 100 + 0.001);
if (cs > 99) cs = 99;
var ms = (m < 10 ? "0" : "") + m, ss = (sec < 10 ? "0" : "") + sec, cc = (cs < 10 ? "0" : "") + cs;
return ms + ":" + ss + "." + cc;
} catch (e) { return "00:00.00"; }
}
function syncClipOut() {
try {
var out = document.getElementById("stopClipOut");
if (!out) return;
var n = (typeof customPoseUrls !== "undefined" && customPoseUrls) ? customPoseUrls.length : 0;
if (!n) {
var g = null;
try { g = (typeof trackClipAt === "function") ? trackClipAt() : null; } catch (eG) { g = null; }
out.textContent = (g && typeof clipFmt === "function") ? (clipFmt(g.s) + "-" + clipFmt(g.e) + (g.loop ? " loop" : "")) : "full track";
return;
}
var i = (typeof customPoseIdx === "number") ? customPoseIdx : 0;
if (i < 0 || i >= n) i = 0;
var c = null;
try { c = (typeof frameClipAt === "function") ? frameClipAt(i) : null; } catch (eC) { c = null; }
if (!c) { try { c = (typeof trackClipAt === "function") ? trackClipAt() : null; } catch (eG2) { c = null; } }
out.textContent = (c && typeof clipFmt === "function") ? ("F" + (i + 1) + " " + clipFmt(c.s) + "-" + clipFmt(c.e) + (c.loop ? " loop" : "")) : ("F" + (i + 1) + " full");
} catch (e) {}
}
function previewElForTrim() {
try {
if (clipTrim.srcIsFrame) {
var a = document.getElementById("frameAudioEl");
if (!a) return null;
try { if (a.src !== clipTrim.src) a.src = clipTrim.src; } catch (eS) {}
return a;
}
if (typeof song !== "undefined" && song) {
try {
var cur = "";
try { cur = song.getAttribute("src") || song.src || ""; } catch (eC) { cur = ""; }
if (clipTrim.src && cur !== clipTrim.src && clipTrim.src.indexOf("blob:") === 0) { try { song.src = clipTrim.src; song.load(); } catch (eL) {} }
} catch (e2) {}
return song;
}
} catch (e) {}
return null;
}
function clipTrimResolveSrc() {
var out = { src: "", label: "", dur: 0, srcIsFrame: false };
try {
try { if (typeof clipTrimForced !== "undefined" && clipTrimForced && clipTrimForced.src) { out.src = clipTrimForced.src; out.label = clipTrimForced.label || "clip"; out.srcIsFrame = false; } } catch (eF0) {}
if (!out.src && clipTrim.mode !== "global" && typeof customPoseUrls !== "undefined" && customPoseUrls && customPoseUrls.length) {
var i = (typeof customPoseIdx === "number") ? customPoseIdx : 0;
if (!(i >= 0) || i >= customPoseUrls.length) i = 0;
var fc = null;
try { fc = customPoseAudio[i]; } catch (eF) { fc = null; }
if (fc) {
out.src = fc;
out.srcIsFrame = true;
try { out.label = "F" + (i + 1) + " " + ((customPoseAudioNames && customPoseAudioNames[i]) || "clip"); } catch (eL) { out.label = "F" + (i + 1); }
}
}
} catch (e) {}
if (!out.src) {
try {
var s = "";
try { s = (typeof song !== "undefined" && song) ? (song.getAttribute("src") || song.src || song.currentSrc || "") : ""; } catch (eS) { s = ""; }
out.src = s;
out.srcIsFrame = false;
try { out.label = (typeof currentBundledLabel === "function") ? currentBundledLabel() : "bundled track"; } catch (eL2) { out.label = "track"; }
try { if (typeof customAudioName !== "undefined" && customAudioName) out.label = customAudioName; } catch (eN) {}
} catch (e2) {}
}
try {
var d = 0;
if (out.srcIsFrame) { try { var fa = document.getElementById("frameAudioEl"); if (fa && fa.duration && isFinite(fa.duration)) d = fa.duration; } catch (eD) {} }
else { try { if (typeof song !== "undefined" && song && song.duration && isFinite(song.duration)) d = song.duration; } catch (eD2) {} }
out.dur = d;
} catch (e3) {}
return out;
}
function decodeClipBuffer(ab) {
return new Promise(function (res, rej) {
try {
var done = function (buf) { try { res(buf); } catch (eR) { rej(eR); } };
var fail = function (er) { try { rej(er || new Error("decode")); } catch (eJ) {} };
var ax = null;
try { ax = (typeof actx !== "undefined" && actx) ? actx : null; } catch (eA) { ax = null; }
if (ax && ax.decodeAudioData) {
try {
var pr = ax.decodeAudioData(ab.slice(0), done, fail);
try { if (pr && pr.then) pr.then(done, fail); } catch (eP) {}
} catch (eD) { fail(eD); }
return;
}
var AC = null;
try { AC = window.AudioContext || window.webkitAudioContext; } catch (eC) { AC = null; }
if (!AC) { fail(new Error("noac")); return; }
var tx = null;
try { tx = new AC(); } catch (eN) { fail(eN); return; }
try {
var pr2 = tx.decodeAudioData(ab, function (b) { try { res(b); } catch (eR2) {} try { if (tx.close) tx.close(); } catch (eC2) {} }, function (er) { try { rej(er); } catch (eJ2) {} try { if (tx.close) tx.close(); } catch (eC3) {} });
try { if (pr2 && pr2.then) pr2.then(function (b) { try { res(b); } catch (eR3) {} try { if (tx.close) tx.close(); } catch (eC4) {} }, function (er) { try { rej(er); } catch (eJ3) {} }); } catch (eP2) {}
} catch (eD2) { fail(eD2); }
} catch (e) { try { rej(e); } catch (eJ4) {} }
});
}
var clipBufLoading = false;
function setClipBufLoading(on, frac, decoding) {
try {
clipBufLoading = !!on;
try { var dr = document.getElementById("clipTrimDrawer"); if (dr) dr.classList.toggle("loading", !!on); } catch (eD) {}
try { var ov = document.getElementById("clipBufOverlay"); if (ov) ov.hidden = !on; } catch (eH) {}
if (on) {
try {
var tx = document.getElementById("clipBufText");
if (tx) {
var s = "Loading & decoding audio…";
if (!decoding && typeof frac === "number" && frac >= 0) s += " " + Math.round(Math.min(1, frac) * 100) + "%";
tx.textContent = s;
}
} catch (eT) {}
}
return clipBufLoading;
} catch (e) { return false; }
}
function readWithProgress(r, onP) {
return new Promise(function (res, rej) {
try {
if (!r.body || !r.body.getReader) { r.arrayBuffer().then(res, rej); return; }
var total = 0;
try { total = parseInt(r.headers.get("Content-Length") || "0", 10) || 0; } catch (eH) { total = 0; }
var rd = r.body.getReader(), chunks = [], loaded = 0;
var step = function () {
rd.read().then(function (it) {
try {
if (it.done) {
var len = 0, i;
for (i = 0; i < chunks.length; i++) len += chunks[i].length;
var out = new Uint8Array(len), off = 0;
for (i = 0; i < chunks.length; i++) { out.set(chunks[i], off); off += chunks[i].length; }
res(out.buffer);
return;
}
try { chunks.push(it.value); loaded += it.value.length; } catch (eP) {}
try { onP(loaded, total); } catch (eO) {}
step();
} catch (e) { rej(e); }
}, rej);
};
step();
} catch (e) { rej(e); }
});
}
function loadClipPeaks(src) {
try {
var key = String(src || "");
if (!key) return Promise.reject(new Error("empty"));
try { if (clipPeakCache[key] && clipPeakCache[key].peaks) { var h = clipPeakCache[key]; return Promise.resolve({ src: key, peaks: h.peaks, dur: h.dur, blobUrl: h.blobUrl || null }); } } catch (eC) {}
try { if (typeof setClipBufLoading === "function") setClipBufLoading(true, 0); } catch (eB) {}
return fetch(key).then(function (r) {
if (!r || !r.ok) throw new Error("http " + (r && r.status));
return readWithProgress(r, function (ld, tt) { try { if (typeof setClipBufLoading === "function") setClipBufLoading(true, (tt > 0) ? (ld / tt) : -1); } catch (eP2) {} });
}).then(function (ab) {
if (!ab || !ab.byteLength) throw new Error("empty");
try { if (typeof setClipBufLoading === "function") setClipBufLoading(true, -1, true); } catch (eD) {}
var blobUrl = null;
try {
if (key.indexOf("blob:") === 0) blobUrl = key;
else {
var mime = "audio/mpeg";
try { var lk = key.toLowerCase(); if (lk.slice(-4) === ".m4a") mime = "audio/mp4"; else if (lk.slice(-4) === ".ogg" || lk.slice(-5) === ".opus") mime = "audio/ogg"; else if (lk.slice(-4) === ".wav") mime = "audio/wav"; } catch (eM) {}
blobUrl = URL.createObjectURL(new Blob([ab], { type: mime }));
}
} catch (eU) { blobUrl = null; }
return decodeClipBuffer(ab).then(function (buf) {
var n = 180, ch = null;
try { ch = buf.getChannelData(0); } catch (eG) { ch = null; }
var dur = 0;
try { dur = buf.duration || 0; } catch (eD2) { dur = 0; }
var peaks = new Array(n).fill(0.05);
try {
if (ch && ch.length) {
var blk = Math.max(1, Math.floor(ch.length / n)), mx = 0.001;
for (var b = 0; b < n; b++) {
var p = 0.001, st0 = b * blk, en = Math.min(ch.length, st0 + blk);
for (var j = st0; j < en; j += 7) { var v = ch[j]; if (v < 0) v = -v; if (v > p) p = v; }
peaks[b] = p;
if (p > mx) mx = p;
}
for (var k = 0; k < n; k++) peaks[k] = Math.max(0.04, Math.min(1, peaks[k] / mx));
}
} catch (eP) {}
try { clipPeakCache[key] = { peaks: peaks, dur: dur, blobUrl: blobUrl }; } catch (eS) {}
try { if (typeof setClipBufLoading === "function") setClipBufLoading(false); } catch (eB2) {}
return { src: key, peaks: peaks, dur: dur, blobUrl: blobUrl };
}, function (err) {
try { if (blobUrl && blobUrl !== key && blobUrl.indexOf("blob:") === 0) URL.revokeObjectURL(blobUrl); } catch (eR) {}
try { if (typeof setClipBufLoading === "function") setClipBufLoading(false); } catch (eB3) {}
throw err;
});
});
} catch (e) { try { if (typeof setClipBufLoading === "function") setClipBufLoading(false); } catch (eB4) {} return Promise.reject(e); }
}
function drawClipWave() {
try {
var cv = document.getElementById("clipWaveCanvas");
if (!cv) return;
var g = cv.getContext("2d");
var W2 = cv.width, H2 = cv.height;
g.clearRect(0, 0, W2, H2);
try { g.fillStyle = "#0d0916"; g.fillRect(0, 0, W2, H2); } catch (eB) {}
var n = 180, pk = clipTrim.peaks, dur = (clipTrim.dur > 0) ? clipTrim.dur : 0;
var s = clipTrim.selS, e = clipTrim.selE;
for (var b = 0; b < n; b++) {
var v = 0.12;
try { v = (pk && pk.length === n) ? pk[b] : 0.12; } catch (eV) { v = 0.12; }
if (!(v > 0.03)) v = 0.03;
var bt = (dur > 0) ? (dur * b / n) : 0;
var on = (dur <= 0) ? (b % 2 === 0) : (bt >= s && bt <= e);
try { g.fillStyle = on ? "#c4b5fd" : "#4c3a86"; } catch (eC) {}
var bh = Math.max(2, v * (H2 - 10));
var x = (b / n) * W2, w = Math.max(1, W2 / n - 1);
try { g.fillRect(x, (H2 - bh) / 2, w, bh); } catch (eR) {}
}
} catch (e) {}
}
function positionClipWin() {
try {
var win = document.getElementById("clipWin");
var dur = (clipTrim.dur > 0) ? clipTrim.dur : Math.max(0.001, clipTrim.selE);
var l = Math.max(0, Math.min(100, clipTrim.selS / dur * 100));
var w = Math.max(0.5, Math.min(100 - l, (clipTrim.selE - clipTrim.selS) / dur * 100));
if (win) { win.style.left = l + "%"; win.style.width = w + "%"; }
var so = document.getElementById("clipStartOut"), eo = document.getElementById("clipEndOut"), doo = document.getElementById("clipDurOut");
if (so && typeof clipFmt === "function") so.textContent = clipFmt(clipTrim.selS);
if (eo && typeof clipFmt === "function") eo.textContent = clipFmt(clipTrim.selE);
if (doo && typeof clipFmt === "function") doo.textContent = "of " + clipFmt(clipTrim.dur);
} catch (e) {}
}
function clipTrimSaveLive() {
try {
var s = Math.max(0, +clipTrim.selS || 0), e = +clipTrim.selE;
if (!(e > s)) return false;
var d = clipTrim.dur;
try {
var el = previewElForTrim();
if (el && el.duration && isFinite(el.duration) && el.duration > 0) d = el.duration;
} catch (eD) {}
try {
var ww = 0;
try { var wr = document.getElementById("clipWaveWrap"); if (wr) ww = wr.getBoundingClientRect().width || 0; } catch (eW) { ww = 0; }
var ml = 0.25;
try { ml = clipMinLenSec(d || 0, ww || 0); } catch (eM) { ml = 0.25; }
if (e - s < ml) {
e = Math.min(d > 0 ? d : s + ml, s + ml);
if (e - s < ml) s = Math.max(0, e - ml);
clipTrim.selS = s;
clipTrim.selE = e;
try { positionClipWin(); } catch (eP) {}
try { drawClipWave(); } catch (eW2) {}
}
} catch (eC) {}
var full = (s <= 0.051 && d > 0 && e >= d - 0.06) || (d <= 0 && s <= 0.051);
var lp = true;
try { var lc = document.getElementById("clipLoopChk"); if (lc) lp = !!lc.checked; } catch (eL) {}
clipTrim.loop = lp;
var val = full ? null : { s: s, e: e, loop: lp };
if (clipTrim.mode === "frame" && clipTrim.idx >= 0) {
try { if (typeof ensureFrameClipLen === "function") ensureFrameClipLen(); } catch (eE) {}
try { customPoseClip[clipTrim.idx] = val; } catch (eW) { return false; }
} else {
try { trackClipGlobal = val; } catch (eW2) { return false; }
}
try { if (typeof markStopDirty === "function") markStopDirty(); } catch (eM) {}
try { if (typeof saveStopProgress === "function") saveStopProgress(); } catch (eSP) {}
try { if (typeof syncClipOut === "function") syncClipOut(); } catch (eSO) {}
try { if (typeof syncFrameAudioUI === "function") syncFrameAudioUI(); } catch (eSF) {}
try { if (typeof renderStopGrid === "function") renderStopGrid(); } catch (eRG) {}
return true;
} catch (e) { return false; }
}
function clipTrimApplyPreset(len) {
try {
try { if (typeof clipBufLoading !== "undefined" && clipBufLoading) return false; } catch (eG) {}
var d = clipTrim.dur;
try { var el = previewElForTrim(); if (el && el.duration && isFinite(el.duration) && el.duration > 0) d = el.duration; } catch (eD) {}
if (!(d > 0)) d = Math.max(len, clipTrim.selE || len);
clipTrim.dur = d;
if (!(len > 0)) { clipTrim.selS = 0; clipTrim.selE = d; }
else {
var keep = Math.min(len, d);
var ns = Math.max(0, Math.min(clipTrim.selS || 0, d - keep));
clipTrim.selS = ns;
clipTrim.selE = Math.min(d, ns + keep);
}
try { positionClipWin(); } catch (eP) {}
try { drawClipWave(); } catch (eW) {}
try { clipTrimSaveLive(); } catch (eS) {}
try {
var p2 = previewElForTrim();
if (p2) { try { if (typeof seekPreviewTo === "function") seekPreviewTo(p2, clipTrim.selS); else p2.currentTime = clipTrim.selS; } catch (eSC) {} }
} catch (e3) {}
return true;
} catch (e) { return false; }
}
function syncClipPreviewBtn() {
try {
var b = document.getElementById("clipPreviewBtn");
if (!b) return;
b.textContent = clipTrim.previewing ? "Pause preview" : "Preview trim";
} catch (e) {}
}
function clipTick() {
try {
var el = previewElForTrim();
var ph = document.getElementById("clipPlayhead");
if (!el || !ph) return;
var d = clipTrim.dur;
try { if (el.duration && isFinite(el.duration) && el.duration > 0) d = el.duration; } catch (eD) {}
if (!(d > 0)) { ph.hidden = true; return; }
var t = 0;
try { t = el.currentTime || 0; } catch (eT) { ph.hidden = true; return; }
if (el.paused) { ph.hidden = true; return; }
ph.hidden = false;
var p = Math.max(0, Math.min(100, t / d * 100));
ph.style.left = p + "%";
} catch (e) {}
}
function clipPreviewToggle() {
try {
var el = previewElForTrim();
if (!el) return false;
try { if (typeof unlockPreviewAudio === "function") unlockPreviewAudio(el); } catch (eU) {}
if (clipTrim.previewing && !el.paused) { try { el.pause(); } catch (eP) {} clipTrim.previewing = false; syncClipPreviewBtn(); return true; }
try { if (typeof bridgeFrameAudioGraph === "function" && clipTrim.srcIsFrame) bridgeFrameAudioGraph(); } catch (eB) {}
try { if (typeof ensureGraph === "function" && !clipTrim.srcIsFrame) ensureGraph(); } catch (eG) {}
try { el.currentTime = Math.max(0, clipTrim.selS || 0); } catch (eS) {}
var pr = null;
try { pr = el.play(); } catch (eP2) { return false; }
clipTrim.previewing = true;
try { if (pr && pr.catch) pr.catch(function () { try { clipTrim.previewing = false; syncClipPreviewBtn(); } catch (eC) {} }); } catch (eC2) {}
syncClipPreviewBtn();
return true;
} catch (e) { return false; }
}
function clipStopPreview() {
try {
try {
var was = clipTrim.previewing;
var el = previewElForTrim();
if (was && el && !el.paused) { try { el.pause(); } catch (eP) {} }
} catch (e2) {}
try { clipTrim.previewing = false; } catch (eF) {}
try { if (typeof syncClipPreviewBtn === "function") syncClipPreviewBtn(); } catch (e3) {}
try { var ph = document.getElementById("clipPlayhead"); if (ph) ph.hidden = true; } catch (e4) {}
} catch (e) {}
}
function clipWaveT(e) {
try {
var wrap = document.getElementById("clipWaveWrap");
if (!wrap) return null;
var b = wrap.getBoundingClientRect();
var x = e.clientX - b.left;
if (x < 0) x = 0;
if (x > b.width) x = b.width;
var d = clipTrim.dur;
try { var el = previewElForTrim(); if (el && el.duration && isFinite(el.duration) && el.duration > 0) d = el.duration; } catch (eD) {}
if (!(d > 0)) return null;
return { t: x / Math.max(1, b.width) * d, w: Math.max(1, b.width), d: d, edge: 26 / Math.max(1, b.width) * d, x: x };
} catch (er) { return null; }
}
function clipMinLenSec(d, w) {
try {
var px = 0.25;
try { if (d > 0 && w > 0) px = 28 / w * d; } catch (eP) { px = 0.25; }
var m = Math.max(0.25, Math.min(px, 1)); /* cap at 1s: long tracks used to force a ~15s minimum window */
if (d > 0 && m > d) m = Math.max(0.1, d);
return m;
} catch (e) { return 0.25; }
}
function clipScrubLive(t) {
try {
var now = 0;
try { now = performance.now(); } catch (eN) { now = Date.now(); }
if (now - clipTrim.scrubT < 120) return;
clipTrim.scrubT = now;
var el = previewElForTrim();
if (!el) return;
try { if (typeof seekPreviewTo === "function") seekPreviewTo(el, t); else if (Math.abs((el.currentTime || 0) - t) > 0.12) el.currentTime = t; } catch (eS) {}
} catch (e) {}
}
function openClipTrimmerFor(src, label) {
try {
try { clipTrimForced = { src: src, label: label || "clip" }; } catch (eF) {}
var ok = false;
try { if (typeof openClipTrimmer === "function") ok = openClipTrimmer("global"); } catch (eO) { ok = false; }
try { clipTrimForced = null; } catch (eC) {}
return ok;
} catch (e) { try { clipTrimForced = null; } catch (e2) {} return false; }
}
function openClipTrimmer(mode) {
try {
clipTrim.mode = (mode === "global") ? "global" : "frame";
clipTrim.open = true;
clipTrim.previewing = false;
clipTrim.drag = null;
clipTrim.peaks = null;
try { if (typeof wireClipTrimmer === "function") wireClipTrimmer(); } catch (eW) {}
try { if (typeof ensureFrameClipLen === "function") ensureFrameClipLen(); } catch (eE) {}
var r = null;
try { r = clipTrimResolveSrc(); } catch (eR) { r = null; }
if (!r || !r.src) { try { note("Load a track first — then trim it."); } catch (eN) {} clipTrim.open = false; return false; }
clipTrim.src = r.src;
clipTrim.label = r.label || "track";
clipTrim.srcIsFrame = !!r.srcIsFrame;
clipTrim.dur = (r.dur > 0) ? r.dur : 0;
clipTrim.idx = (typeof customPoseIdx === "number") ? customPoseIdx : 0;
if (clipTrim.mode === "global") clipTrim.idx = -1;
var saved = null;
try {
if (clipTrim.mode === "frame" && clipTrim.idx >= 0 && typeof frameClipAt === "function") saved = frameClipAt(clipTrim.idx);
else if (typeof trackClipAt === "function") saved = trackClipAt();
} catch (eS) { saved = null; }
var stepLen = 15;
try { stepLen = (typeof stopStepSecs === "function") ? stopStepSecs() : 15; } catch (eSL) {}
if (!(stepLen > 0.2)) stepLen = 15;
if (saved && saved.e > saved.s) { clipTrim.selS = Math.max(0, +saved.s || 0); clipTrim.selE = +saved.e; clipTrim.loop = saved.loop !== false; }
else {
clipTrim.selS = 0;
clipTrim.selE = (clipTrim.dur > 0) ? Math.min(clipTrim.dur, stepLen) : stepLen;
if (!(clipTrim.selE > clipTrim.selS)) clipTrim.selE = clipTrim.selS + stepLen;
clipTrim.loop = true;
}
try {
var _ml0 = 0.25;
try { var _ww0 = 0; try { var _wr0 = document.getElementById("clipWaveWrap"); if (_wr0) _ww0 = _wr0.getBoundingClientRect().width || 360; } catch (eW0) { _ww0 = 360; } _ml0 = clipMinLenSec(clipTrim.dur || 0, _ww0 || 360); } catch (eM0) { _ml0 = 0.25; }
if (clipTrim.selE - clipTrim.selS < _ml0) {
clipTrim.selE = Math.min(clipTrim.dur > 0 ? clipTrim.dur : clipTrim.selS + _ml0, clipTrim.selS + _ml0);
if (clipTrim.selE - clipTrim.selS < _ml0) clipTrim.selS = Math.max(0, clipTrim.selE - _ml0);
}
if (!(clipTrim.selE > clipTrim.selS)) clipTrim.selE = clipTrim.selS + _ml0;
} catch (eC0) {}
try {
var t = document.getElementById("clipTrimTitle");
if (t) t.textContent = "Trim " + String(clipTrim.label || "clip").slice(0, 42);
} catch (eT) {}
try {
var so = document.getElementById("clipTrimSrcOut");
if (so) so.textContent = (clipTrim.label || "track") + (clipTrim.mode === "frame" ? " — frame window" : " — track window");
} catch (eSO) {}
try { var lc = document.getElementById("clipLoopChk"); if (lc) lc.checked = !!clipTrim.loop; } catch (eL) {}
try { syncClipPreviewBtn(); } catch (eP) {}
try { if (typeof trimState !== "undefined") trimState.pendingSeekSec = Math.max(0, +clipTrim.selS || 0); } catch (ePS) {}
try { var dr = document.getElementById("clipTrimDrawer"); if (dr) dr.hidden = false; } catch (eD) {}
try { if (typeof unlockPreviewAudio === "function") unlockPreviewAudio(previewElForTrim()); } catch (eU) {}
try { positionClipWin(); } catch (eP2) {}
try { drawClipWave(); } catch (eW2) {}
try {
var cv = document.getElementById("clipWaveCanvas");
if (cv) { try { cv.style.opacity = "0.55"; } catch (eO) {} }
} catch (eC) {}
try {
loadClipPeaks(clipTrim.src).then(function (res) {
try {
if (!clipTrim.open || res.src !== clipTrim.src) return;
clipTrim.peaks = res.peaks;
if (res.dur > 0) {
clipTrim.dur = res.dur;
if (!(clipTrim.selE > clipTrim.selS) || clipTrim.selS >= res.dur) {
clipTrim.selS = 0;
var sl = 15;
try { sl = (typeof stopStepSecs === "function") ? stopStepSecs() : 15; } catch (eSL2) {}
if (saved && saved.e > saved.s) {
clipTrim.selS = Math.max(0, Math.min(saved.s, res.dur - 0.1));
clipTrim.selE = Math.min(res.dur, saved.e);
} else clipTrim.selE = Math.min(res.dur, sl);
}
if (clipTrim.selE > res.dur) clipTrim.selE = res.dur;
}
try { positionClipWin(); } catch (eP3) {}
try { drawClipWave(); } catch (eW3) {}
try { var cv2 = document.getElementById("clipWaveCanvas"); if (cv2) cv2.style.opacity = "1"; } catch (eO2) {}
try {
if (res.blobUrl && clipTrim.open && res.src === clipTrim.src) {
var be = previewElForTrim();
if (be) {
var bc = "";
try { bc = be.getAttribute("src") || be.src || ""; } catch (eBC) { bc = ""; }
if (bc !== res.blobUrl) { try { be.src = res.blobUrl; } catch (eBS) {} }
try { if (typeof seekPreviewTo === "function") seekPreviewTo(be, (typeof trimState !== "undefined" && isFinite(+trimState.pendingSeekSec)) ? +trimState.pendingSeekSec : clipTrim.selS); } catch (eAS) {}
}
}
} catch (eBB) {}
} catch (eI) {}
}).catch(function () {
try {
if (!clipTrim.open) return;
try {
var el = previewElForTrim();
if (el && el.duration && isFinite(el.duration) && el.duration > 0) {
clipTrim.dur = el.duration;
if (clipTrim.selE > el.duration) clipTrim.selE = el.duration;
if (!(clipTrim.selE > clipTrim.selS)) clipTrim.selE = Math.min(el.duration, clipTrim.selS + 15);
}
} catch (eD2) {}
try { positionClipWin(); } catch (eP4) {}
try { drawClipWave(); } catch (eW4) {}
try { var cv3 = document.getElementById("clipWaveCanvas"); if (cv3) cv3.style.opacity = "1"; } catch (eO3) {}
} catch (eC2) {}
});
} catch (eL2) {}
try {
if (clipTrim.tick) { try { clearInterval(clipTrim.tick); } catch (eT2) {} clipTrim.tick = 0; }
clipTrim.tick = setInterval(function () { try { clipTick(); } catch (eT3) {} }, 120);
} catch (eT4) {}
return true;
} catch (e) { return false; }
}
function closeClipTrimmer(silent) {
try {
try { if (typeof clipStopPreview === "function") clipStopPreview(); } catch (eP) {}
try { if (clipTrim.tick) { clearInterval(clipTrim.tick); clipTrim.tick = 0; } } catch (eT) {}
clipTrim.open = false;
clipTrim.drag = null;
try { var d = document.getElementById("clipTrimDrawer"); if (d) d.hidden = true; } catch (eD) {}
try { if (typeof syncClipOut === "function") syncClipOut(); } catch (eS) {}
try { if (typeof syncFrameAudioUI === "function") syncFrameAudioUI(); } catch (eS2) {}
} catch (e) {}
return true;
}
function wireClipTrimmer() {
try {
var sb = document.getElementById("stopClipTrimBtn");
if (sb && !sb._wired) { sb._wired = true; sb.addEventListener("click", function () {
try {
if (typeof customPoseUrls === "undefined" || !customPoseUrls || !customPoseUrls.length) {
try {
if (typeof song === "undefined" || !song || !song.getAttribute || !song.getAttribute("src")) { try { note("Load a track first — then trim it."); } catch (eN) {} return; }
} catch (eG) {}
openClipTrimmer("global");
return;
}
openClipTrimmer("frame");
} catch (e) {}
}); }
var dr = document.getElementById("clipTrimDrawer");
if (dr && !dr._wired) { dr._wired = true; dr.addEventListener("click", function (ev) { try { if (ev.target === dr) closeClipTrimmer(); } catch (e) {} }); }
var x = document.getElementById("clipTrimXBtn");
if (x && !x._wired) { x._wired = true; x.addEventListener("click", function () { try { closeClipTrimmer(); } catch (e) {} }); }
var pv = document.getElementById("clipPreviewBtn");
if (pv && !pv._wired) { pv._wired = true; pv.addEventListener("click", function () { try { clipPreviewToggle(); } catch (e) {} }); }
var ub = document.getElementById("clipUseBtn");
if (ub && !ub._wired) { ub._wired = true; ub.addEventListener("click", function () {
try {
var msg = "";
try { msg = clipFmt(clipTrim.selS) + "-" + clipFmt(clipTrim.selE); } catch (eM) { msg = ""; }
try { clipTrimSaveLive(); } catch (eS) {}
var cs = 0, ce = 0, csrc = "", cfr = false, cglob = false, cdur = 0;
try { cs = Math.max(0, +clipTrim.selS || 0); ce = +clipTrim.selE; csrc = clipTrim.src || ""; cfr = !!clipTrim.srcIsFrame; cglob = (clipTrim.mode === "global"); cdur = +clipTrim.dur || 0; } catch (eG) {}
try {
var pel = null;
try { if (typeof previewElForTrim === "function") pel = previewElForTrim(); } catch (eP) {}
if (pel && pel.duration && isFinite(pel.duration) && pel.duration > 0) cdur = pel.duration;
} catch (eD) {}
try { closeClipTrimmer(); } catch (eC) {}
var cut = -1;
try {
var isFull = (cs <= 0.051 && cdur > 0 && ce >= cdur - 0.06) || (cdur <= 0 && cs <= 0.051);
if (!cfr && cglob && csrc && ce > cs && !isFull && typeof saveTrimCutToPlaylist === "function") cut = saveTrimCutToPlaylist(csrc, cs, ce);
} catch (eP2) { cut = -1; }
try {
if (cut >= 0) {
var cn = msg;
try { cn = (typeof BUNDLED_PLAYLIST !== "undefined" && BUNDLED_PLAYLIST[cut]) ? BUNDLED_PLAYLIST[cut].title : msg; } catch (eN2) { cn = msg; }
note("Trim cut saved as #" + (cut + 1) + " " + cn + " — playing it now.");
} else note("Trim kept — " + msg + ".");
} catch (eN) {}
} catch (e) {}
}); }
var cb = document.getElementById("clipClearBtn");
if (cb && !cb._wired) { cb._wired = true; cb.addEventListener("click", function () {
try {
var d = clipTrim.dur;
try { var el = previewElForTrim(); if (el && el.duration && isFinite(el.duration) && el.duration > 0) d = el.duration; } catch (eD) {}
clipTrim.selS = 0;
clipTrim.selE = (d > 0) ? d : 0;
try { positionClipWin(); } catch (eP) {}
try { drawClipWave(); } catch (eW) {}
try { clipTrimSaveLive(); } catch (eS) {}
try { note("Trim reset — full track."); } catch (eN) {}
} catch (e) {}
}); }
var f1 = document.getElementById("clipLenFrame"), f2 = document.getElementById("clipLen15"), f3 = document.getElementById("clipLen30"), f4 = document.getElementById("clipLenFull");
if (f1 && !f1._wired) { f1._wired = true; f1.addEventListener("click", function () { try { var L = 15; try { L = stopStepSecs(); } catch (eL) {} clipTrimApplyPreset(L); } catch (e) {} }); }
if (f2 && !f2._wired) { f2._wired = true; f2.addEventListener("click", function () { try { clipTrimApplyPreset(15); } catch (e) {} }); }
if (f3 && !f3._wired) { f3._wired = true; f3.addEventListener("click", function () { try { clipTrimApplyPreset(30); } catch (e) {} }); }
if (f4 && !f4._wired) { f4._wired = true; f4.addEventListener("click", function () { try { clipTrimApplyPreset(0); } catch (e) {} }); }
var lc = document.getElementById("clipLoopChk");
if (lc && !lc._wired) { lc._wired = true; lc.addEventListener("change", function () { try { clipTrim.loop = !!lc.checked; } catch (e) {} try { clipTrimSaveLive(); } catch (eS) {} }); }
var wrap = document.getElementById("clipWaveWrap");
if (wrap && !wrap._wired) {
wrap._wired = true;
try { wrap.style.touchAction = "none"; } catch (eTa) {}
var pinchMap = {}, pinchStart = null;
wrap.addEventListener("pointerdown", function (e) {
try {
if (!clipTrim.open || clipBufLoading) return;
try {
if (e && e.pointerId !== undefined) {
pinchMap[e.pointerId] = { x: e.clientX || 0, y: e.clientY || 0 };
var pkIds = Object.keys(pinchMap);
if (pkIds.length >= 2 && !pinchStart) {
var pa = pinchMap[pkIds[0]], pb = pinchMap[pkIds[1]];
var pd0 = Math.hypot((pa.x||0)-(pb.x||0), (pa.y||0)-(pb.y||0));
if (pd0 > 8) {
pinchStart = { d0: pd0, len0: Math.max(0.05, clipTrim.selE - clipTrim.selS), c0: (clipTrim.selS + clipTrim.selE) / 2 };
try { clipTrim.drag = null; } catch (ePd) {}
if (e.cancelable) e.preventDefault();
return;
}
}
}
} catch (ePk) {}
var q = clipWaveT(e);
if (!q) return;
var s = clipTrim.selS, en = clipTrim.selE, d = q.d;
var Wpx = Math.max(1, q.w);
var minLen = 0.25;
try { minLen = clipMinLenSec(d, Wpx); } catch (eM) { minLen = 0.25; }
if (en - s < minLen) {
en = Math.min(d, s + minLen);
if (en - s < minLen) s = Math.max(0, en - minLen);
clipTrim.selS = s;
clipTrim.selE = en;
try { positionClipWin(); } catch (eP0) {}
try { drawClipWave(); } catch (eW0) {}
}
var rx = null;
try { rx = wrap.getBoundingClientRect(); } catch (eR0) { rx = null; }
var x = (q.x !== undefined) ? q.x : 0;
try { if (rx) { x = e.clientX - rx.left; if (x < 0) x = 0; if (x > rx.width) x = rx.width; Wpx = Math.max(1, rx.width); } } catch (eX) {}
var sx = s / d * Wpx, ex = en / d * Wpx;
var kind = "move", off = 0;
try {
if (x > sx && x < ex) { kind = "move"; off = q.t - s; if (off < 0) off = 0; if (off > en - s) off = en - s; }
else if (x >= sx - 18 && x <= sx + 6) kind = "L";
else if (x >= ex - 6 && x <= ex + 18) kind = "R";
else {
var dL = Math.abs(x - sx), dR = Math.abs(x - ex);
if (dL > 20 && dR > 20) {
var len = Math.max(minLen, en - s);
if (len > d) len = d;
var ns = Math.max(0, Math.min(d - len, q.t - len / 2));
clipTrim.selS = ns;
clipTrim.selE = Math.min(d, ns + len);
try { positionClipWin(); } catch (eP) {}
try { drawClipWave(); } catch (eW) {}
kind = "move";
off = q.t - clipTrim.selS;
if (off < 0) off = 0;
if (off > len) off = len;
} else return;
}
} catch (eK) { kind = "move"; }
clipTrim.drag = { kind: kind, x0: e.clientX, s0: clipTrim.selS, e0: clipTrim.selE, off: off, d: d };
try { wrap.setPointerCapture(e.pointerId); } catch (eC) {}
try {
var el = previewElForTrim();
if (el) {
try {
if (typeof seekPreviewTo === "function") seekPreviewTo(el, (kind === "R") ? clipTrim.selE : clipTrim.selS);
else {
try { el.currentTime = (kind === "R") ? clipTrim.selE : clipTrim.selS; } catch (eF) {}
try { var pr0 = el.play(); if (pr0 && pr0.catch) pr0.catch(function () {}); } catch (eP0) {}
}
} catch (eS0) {}
try { clipTrim.previewing = true; } catch (ePV) {}
try { syncClipPreviewBtn(); } catch (eB2) {}
}
} catch (eA) {}
if (e.cancelable) e.preventDefault();
} catch (er) {}
});
wrap.addEventListener("pointermove", function (e) {
try {
try {
if (pinchStart && e && e.pointerId !== undefined && pinchMap[e.pointerId]) {
pinchMap[e.pointerId] = { x: e.clientX || 0, y: e.clientY || 0 };
var pmIds = Object.keys(pinchMap);
if (pmIds.length >= 2) {
var qa = pinchMap[pmIds[0]], qb = pinchMap[pmIds[1]];
var pd1 = Math.hypot((qa.x||0)-(qb.x||0), (qa.y||0)-(qb.y||0));
var ddur = clipTrim.dur;
try { var pel2 = previewElForTrim(); if (pel2 && pel2.duration && isFinite(pel2.duration) && pel2.duration > 0) ddur = pel2.duration; } catch (eD2) {}
if (ddur > 0 && pinchStart.d0 > 8) {
var rrect = null;
try { rrect = wrap.getBoundingClientRect(); } catch (eR2) {}
var pMin = 0.25;
try { pMin = clipMinLenSec(ddur, rrect ? rrect.width : 0); } catch (eM2) { pMin = 0.25; }
var nLen = pinchStart.len0 * (pd1 / pinchStart.d0);
if (nLen < pMin) nLen = pMin;
if (nLen > ddur) nLen = ddur;
var ns3 = pinchStart.c0 - nLen / 2;
if (ns3 < 0) ns3 = 0;
if (ns3 + nLen > ddur) ns3 = Math.max(0, ddur - nLen);
clipTrim.selS = ns3;
clipTrim.selE = Math.min(ddur, ns3 + nLen);
try { positionClipWin(); } catch (eP3) {}
try { drawClipWave(); } catch (eW3) {}
}
}
if (e.cancelable) e.preventDefault();
return;
}
} catch (ePk2) {}
if (!clipTrim.open || !clipTrim.drag) return;
var drg = clipTrim.drag, d = clipTrim.dur;
try { var elx = previewElForTrim(); if (elx && elx.duration && isFinite(elx.duration) && elx.duration > 0) d = elx.duration; } catch (eD) {}
if (!(d > 0)) return;
var r = null;
try { r = wrap.getBoundingClientRect(); } catch (eR) { return; }
if (!r || !(r.width > 0)) return;
var minL = 0.25;
try { minL = clipMinLenSec(d, r.width); } catch (eML) { minL = 0.25; }
if (drg.kind === "L") {
var s = Math.max(0, Math.min(drg.s0 + (e.clientX - drg.x0) / r.width * d, drg.e0 - minL));
clipTrim.selS = s;
clipScrubLive(s);
} else if (drg.kind === "R") {
var en = Math.min(d, Math.max(drg.s0 + minL, drg.e0 + (e.clientX - drg.x0) / r.width * d));
clipTrim.selE = en;
clipScrubLive(Math.max(clipTrim.selS, en - 0.05));
} else {
var len = Math.max(minL, drg.e0 - drg.s0);
if (len > d) len = d;
var px = e.clientX - r.left;
if (px < 0) px = 0;
if (px > r.width) px = r.width;
var pt = px / r.width * d;
var ns2 = pt - (drg.off || 0);
if (ns2 < 0) ns2 = 0;
if (ns2 + len > d) ns2 = d - len;
clipTrim.selS = ns2;
clipTrim.selE = ns2 + len;
clipScrubLive(ns2);
}
try { positionClipWin(); } catch (eP) {}
try { drawClipWave(); } catch (eW) {}
if (e.cancelable) e.preventDefault();
} catch (er) {}
});
var endD = function (e) {
try {
var wasPinch = false;
try {
if (e && e.pointerId !== undefined && pinchMap[e.pointerId]) delete pinchMap[e.pointerId];
if (pinchStart && Object.keys(pinchMap).length < 2) { pinchStart = null; wasPinch = true; }
} catch (ePe) {}
if (wasPinch) { try { clipTrimSaveLive(); } catch (eSv) {} try { positionClipWin(); } catch (ePp) {} try { drawClipWave(); } catch (eWp) {} return; }
if (!clipTrim.open || !clipTrim.drag) return;
clipTrim.drag = null;
try { var rel = previewElForTrim(); if (rel && typeof seekPreviewTo === "function") seekPreviewTo(rel, clipTrim.selS); } catch (eRS) {}
try { clipTrimSaveLive(); } catch (eS) {}
try { positionClipWin(); } catch (eP) {}
try { drawClipWave(); } catch (eW) {}
} catch (er) {}
};
wrap.addEventListener("pointerup", endD);
wrap.addEventListener("pointercancel", endD);
}
var fa = document.getElementById("frameAudioEl");
if (fa && !fa._clipWired) {
fa._clipWired = true;
fa.addEventListener("loadedmetadata", function () {
try {
if (typeof fa._clipStart === "number" && isFinite(fa._clipStart)) { try { fa.currentTime = Math.max(0, fa._clipStart); } catch (eS) {} try { fa._clipStart = null; } catch (eN) {} }
if (clipTrim.open && clipTrim.srcIsFrame && fa.duration && isFinite(fa.duration) && fa.duration > 0) {
if (!(clipTrim.dur > 0)) { clipTrim.dur = fa.duration; try { positionClipWin(); } catch (eP) {} try { drawClipWave(); } catch (eW) {} }
}
} catch (e) {}
});
fa.addEventListener("pause", function () {
try { if (clipTrim.open && clipTrim.previewing && clipTrim.srcIsFrame) { clipTrim.previewing = false; syncClipPreviewBtn(); } } catch (e) {}
});
}
if (typeof song !== "undefined" && song && !song._clipWired) {
song._clipWired = true;
song.addEventListener("loadedmetadata", function () {
try {
if (clipTrim.open && !clipTrim.srcIsFrame && song.duration && isFinite(song.duration) && song.duration > 0) {
clipTrim.dur = song.duration;
if (clipTrim.selE > song.duration) clipTrim.selE = song.duration;
try { positionClipWin(); } catch (eP) {}
try { drawClipWave(); } catch (eW) {}
}
} catch (e) {}
});
song.addEventListener("pause", function () {
try { if (clipTrim.open && clipTrim.previewing && !clipTrim.srcIsFrame) { clipTrim.previewing = false; syncClipPreviewBtn(); } } catch (e) {}
});
}
} catch (e) {}
}
try { if (typeof wireClipTrimmer === "function") wireClipTrimmer(); } catch (eW0) {}
try { if (typeof syncClipOut === "function") syncClipOut(); } catch (eS0) {}

