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
try { a.currentTime = 0; } catch (eT) {}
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
} catch (e) {}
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
try { im.title = "Frame " + (idx + 1) + (poseLockedAt(idx) ? " (locked)" : "") + (hasClip ? " (🔊 " + (clipName || "clip") + ")" : ""); } catch (eT) {}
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
man.frames.push({ frame: m2 + 1, file: frameFiles[m2], originalName: nm, clip: an || null, suite: fsu || "follow" });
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
y = Math.min(window.innerHeight - s - 4, Math.max(4, y));
b.style.left = Math.round(x) + "px";
b.style.top = Math.round(y) + "px";
try {
var pb = document.getElementById("poseBackBtn");
if (pb && !pb.hidden) {
var x2 = Math.min(window.innerWidth - s - 4, Math.max(4, x - s - gap));
pb.style.left = Math.round(x2) + "px";
pb.style.top = Math.round(y) + "px";
}
} catch (eB) {}
try {
var ps = document.getElementById("pauseBtn");
if (ps && !ps.hidden) {
ps.style.left = Math.round(x) + "px";
ps.style.top = Math.round(Math.min(window.innerHeight - s - 4, Math.max(4, y - s - gap))) + "px";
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
y = Math.min(window.innerHeight - bh - 4, Math.max(4, y));
b.style.left = Math.round(x) + "px";
b.style.top = Math.round(y) + "px";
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
if (pb && !pb.hidden && pb.style.left) px = parseFloat(pb.style.left) || px;
} catch (eP) {}
x = px - bw - gap;
} else {
x = r.right - bw - m;
}
x = Math.min(window.innerWidth - bw - 4, Math.max(4, x));
y = Math.min(window.innerHeight - bh - 4, Math.max(4, y));
b.style.left = Math.round(x) + "px";
b.style.top = Math.round(y) + "px";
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
y = Math.min(window.innerHeight - s - 4, Math.max(4, y));
b.style.left = Math.round(x) + "px";
b.style.top = Math.round(y) + "px";
try {
var sb = document.getElementById("speedBackBtn");
if (sb && !sb.hidden) {
var x2 = Math.min(window.innerWidth - s - 4, Math.max(4, x + s + gap));
sb.style.left = Math.round(x2) + "px";
sb.style.top = Math.round(y) + "px";
}
} catch (eB) {}
try {
var sw = document.getElementById("swayBtn");
if (sw && !sw.hidden) {
sw.style.left = Math.round(x) + "px";
sw.style.top = Math.round(Math.min(window.innerHeight - s - 4, Math.max(4, y - s - gap))) + "px";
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
