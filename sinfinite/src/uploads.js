var customImageInput = document.getElementById("customImageInput");
var customAudioInput = document.getElementById("customAudioInput");

var customPosesInput = document.getElementById("customPosesInput");
function hasUserPhoto() {
try { if (typeof customMode !== "undefined" && customMode) return true; } catch (e) {}
try { if (typeof customImgUrl !== "undefined" && customImgUrl) return true; } catch (e) {}
try { if (typeof customPoseUrls !== "undefined" && customPoseUrls && customPoseUrls.length) return true; } catch (e) {}
return false;
}
function openUploadChoice() {
var m = document.getElementById("uploadChoiceModal");
if (m) {
try {
var rr = document.getElementById("removePhotoRow");
if (rr) rr.hidden = !(typeof customMode !== "undefined" && customMode);
if (typeof syncRestoreRow === "function") syncRestoreRow();
} catch (e) {}
m.hidden = false;
try { if (typeof positionScaleTabs === "function") positionScaleTabs(); } catch (e) {}
}
else try { customImageInput.click(); } catch (e2) {}
}
document.getElementById("uploadCustomBtn").addEventListener("click", function () { openUploadChoice(); });
function closeUploadChoice() {
var m = document.getElementById("uploadChoiceModal");
if (m) m.hidden = true;
try { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); } catch (e) {}
try { if (typeof positionScaleTabs === "function") positionScaleTabs(); } catch (e2) {}
}
(function () {
var x = document.getElementById("uploadChoiceXBtn");
if (x) x.addEventListener("click", function () { closeUploadChoice(); });
var m = document.getElementById("uploadChoiceModal");
if (m) m.addEventListener("click", function (e) {
if (e.target && e.target.id === "uploadChoiceModal") closeUploadChoice();
});
var s = document.getElementById("soloUploadBtn");
if (s) s.addEventListener("click", function () { closeUploadChoice(); customImageInput.click(); });
var a = document.getElementById("arrayUploadBtn");
if (a) a.addEventListener("click", function () { closeUploadChoice(); customPosesInput.click(); });
var r = document.getElementById("removePhotoBtn");
if (r) r.addEventListener("click", function () {

closeUploadChoice();
try {




if (typeof stopNeedsSave === "function" && stopNeedsSave() && typeof showStopSaveModal === "function") {
showStopSaveModal(function () { try { resetToMainDefault(); } catch (eR) {} });
return;
}
} catch (eP) {}
try { if (!confirm("Remove your photo and go Back to Main?")) return; } catch (eC) { return; }
try { resetToMainDefault(); } catch (e) {}
});
var rs = document.getElementById("restoreSessionBtn");
if (rs) rs.addEventListener("click", function () { restoreSessionStash(); });

var dsArmed = false, dsTimer = null;
var ds = document.getElementById("deleteSessionBtn");
if (ds) ds.addEventListener("click", function () {
if (!dsArmed) {
dsArmed = true;
ds.textContent = "Tap again to delete it";
try { if (dsTimer) clearTimeout(dsTimer); } catch (e) {}
dsTimer = setTimeout(function () { dsArmed = false; try { ds.textContent = "🗑 Delete last session"; } catch (e2) {} }, 4000);
return;
}
dsArmed = false;
try { if (dsTimer) clearTimeout(dsTimer); } catch (e3) {}
try { if (typeof clearSessionStash === "function") clearSessionStash(); } catch (e4) {}
try { if (typeof clearStopProgress === "function") clearStopProgress(); } catch (e5) {}
try { if (typeof clearWorkProgress === "function") clearWorkProgress(); } catch (e6) {}
try { ds.textContent = "🗑 Delete last session"; } catch (e7) {}
try { if (typeof syncRestoreRow === "function") syncRestoreRow(); } catch (e8) {}
try { note("🗑 Last session deleted — fresh uploads only now."); } catch (e9) {}
});
try { syncRestoreRow(); } catch (e) {}

})();
function shouldQuietAiSwap() {
try {
var fromAi = false;
try { fromAi = !!(typeof aiPicPending !== "undefined" && aiPicPending); } catch (eA) { return false; }
if (!fromAi) return false;
try { if (typeof audioPlaying === "function") return !!audioPlaying(); } catch (eP) {}
try { if (typeof song !== "undefined" && song && !song.paused) return true; } catch (eS) {}
return false;
} catch (e) { return false; }
}
customImageInput.addEventListener("change", function (e) {
var file = e.target.files && e.target.files[0];
if (!file) return;
try { if (typeof snapshotMascotPool === "function") snapshotMascotPool(); } catch (ePool) {}

var __quietAi = false;
try { __quietAi = (typeof shouldQuietAiSwap === "function") ? !!shouldQuietAiSwap() : false; } catch (eQ) { __quietAi = false; }

try { aiPicMode = aiPicPending; aiPicPending = false; } catch (err) {}
var __fromAi = false;
try { __fromAi = !!aiPicMode; } catch (eA) { __fromAi = false; }

if (customImgUrl) customImgUrl = releaseUrl(customImgUrl);
try { if (typeof releasePoseSet === "function") releasePoseSet(); } catch (err2) {}
customImgUrl = holdUrl(URL.createObjectURL(file));
robot.src = customImgUrl;
customMode = true;
try { if (typeof clearStopProgress === "function") clearStopProgress(); } catch (errP) {}
try { if (typeof clearWorkProgress === "function") clearWorkProgress(); } catch (errW) {}
try { if (typeof stashPhotoFiles === "function") stashPhotoFiles([file]); } catch (errS) {}
try { if (typeof setPhotoSource === "function") setPhotoSource("user"); } catch (e) {}
if (__quietAi) {
try { photoNeedsPlay = false; } catch (e) {}
syncTrackUI();
try { if (typeof syncTransportUI === "function") syncTransportUI(); } catch (e) {}
try { if (typeof syncHint === "function") syncHint(); } catch (e) {}
try { if (typeof syncCalDock === "function") syncCalDock(); } catch (e) {}
try { if (typeof showPanel === "function") showPanel("aiPic"); } catch (e) {}
note("New AI picture loaded — kept your parked orbs + track, staying here. ▶ Sing whenever ready.");
try { if (typeof parkOnPanel === "function") parkOnPanel(document.getElementById("aiPicPanel"), true); } catch (e) {}
return;
}
try { photoNeedsPlay = true; } catch (e) {}

syncTrackUI();

var wantAvatar = true;
try { wantAvatar = isAvatar(); } catch (e) { wantAvatar = true; }
try { setAvatarMode(wantAvatar, { keepPanel: true }); } catch (e) { try { avatarMode = wantAvatar; } catch (e2) {} }

var wasChat = false;
try { wasChat = !!document.getElementById("chatPanel") && !document.getElementById("chatPanel").hidden; } catch (e) {}
if (wasChat) { try { showPanel("chat"); } catch (e) {} }
else { showPanel("cal"); }
try { syncCalDock(); } catch (e) {}
stage.style.touchAction = "none";
if (wantAvatar) {
try { if (typeof setPhotoStyle === "function") setPhotoStyle("orbs", true); } catch (e) {}
try { if (typeof setGuidesPref === "function") setGuidesPref("keep"); else GUIDES = true; } catch (e2) { try { GUIDES = true; } catch (e3) {} }
try {
var __sl = (typeof collectMorphs === "function") ? collectMorphs() : null;
var __sp = false;
try { __sp = (typeof isPristineDefaultLayout === "function") ? isPristineDefaultLayout(__sl) : false; } catch (eP) {}
if (__fromAi && typeof applyFreshAvatarMorphs === "function") applyFreshAvatarMorphs();
else if (__sl && __sl.length && !__sp && typeof applyMorphs === "function") applyMorphs(__sl);
else if (typeof applyFreshAvatarMorphs === "function") applyFreshAvatarMorphs();
else resetMorphs();
} catch (eR0) { try { resetMorphs(); } catch (eR1) {} }

try { if (typeof maybeRestorePhotoLayout === "function") maybeRestorePhotoLayout(file); } catch (e) {}
try {
if (!wasChat && (typeof autoHandsOff !== "function" || !autoHandsOff()) && typeof flashSavePointsUI === "function" && typeof loadSlots === "function") {
try {
loadSlots().then(function (sl) {
var n = 0;
try {
if (sl) {
Object.keys(sl).forEach(function (k) { if (k !== "__hist" && sl[k] && sl[k].morphs && sl[k].morphs.length) n++; });
if (Array.isArray(sl.__hist)) n += sl.__hist.length;
}
} catch (eN) {}
try { flashSavePointsUI(n > 0); } catch (eF2) {}
}).catch(function () {});
} catch (eL) {}
}
} catch (eF) {}
selectedMorph = -1;
try { markSelectedMorph(); setOpenMorph(-1); } catch (e) {}
note("Pic loaded — drag the orbs where they belong, tap one to pick its motion. The wide oval Split is the mouth: park it flat across the lips and it talks.");
} else {
try { if (typeof setPhotoStyle === "function") setPhotoStyle("glow", true); } catch (e) {}

try { if (typeof legacyFreshPhoto === "function") legacyFreshPhoto(); } catch (e) { try { GUIDES = true; } catch (e2) {} }

try { if (typeof maybeRestoreGlowLayout === "function") maybeRestoreGlowLayout(file); } catch (e2) {}
note("Pic loaded on the Mascot — drag the visor boxes where they belong, tune the sliders live, then Sing.");
}

try { if (typeof nudgeModeSwitch === "function") nudgeModeSwitch(); } catch (e) {}
try { if (typeof syncTransportUI === "function") syncTransportUI(); } catch (e) {}
try { if (wasChat) { if (typeof syncChatWho === "function") syncChatWho(); parkOnPanel(document.getElementById("chatPanel"), true); } else parkOnPanel(document.getElementById("calPanel")); } catch (e) {}
});
document.getElementById("addMusicBtn").addEventListener("click", function () {
customAudioInput.click();
});

document.getElementById("posePrevBtn").addEventListener("click", function () { showPose(customPoseIdx - 1); });
document.getElementById("poseNextBtn").addEventListener("click", function () { showPose(customPoseIdx + 1); });
customPosesInput.addEventListener("change", function (e) {
var files = [];
try { files = Array.prototype.slice.call(e.target.files || []); } catch (err) {}
files = files.filter(function (f) { try { return f && (!f.type || f.type.indexOf("image/") === 0); } catch (e2) { return false; } });
if (!files.length) return;
try { if (typeof snapshotMascotPool === "function") snapshotMascotPool(); } catch (ePool) {}
if (files.length > MAX_POSES) { files = files.slice(0, MAX_POSES); note("Kept the first " + MAX_POSES + " photos — that is the pose limit."); }
var __uploadLiveRef = null;
if (customImgUrl) customImgUrl = releaseUrl(customImgUrl);
releasePoseSet();
try { aiPicMode = false; aiPicPending = false; } catch (err) {}
try {
var __live = (typeof collectMorphs === "function") ? collectMorphs() : null;
var __prist = false;
try { __prist = (typeof isPristineDefaultLayout === "function") ? isPristineDefaultLayout(__live) : false; } catch (eP) {}
poseSeedMorphs = (__live && __live.length && !__prist) ? __live : null;
} catch (eS) { try { poseSeedMorphs = null; } catch (eS2) {} }
try {
var __liveG = (typeof collectGlowLayout === "function") ? collectGlowLayout() : null;
var __parkedG = false;
try { __parkedG = (typeof isLiveGlowParked === "function") ? isLiveGlowParked() : !!__liveG; } catch (ePG) {}
poseSeedGlow = (__liveG && __parkedG) ? __liveG : null;
} catch (eSG) { try { poseSeedGlow = null; } catch (eSG2) {} }
customPoseUrls = files.map(function (f) { return holdUrl(URL.createObjectURL(f)); });
customPoseIdx = 0; customPoseT = 0;
try { if (typeof stopFrameAudio === "function") stopFrameAudio(); } catch (eFA) {}
try { customPoseAudio = new Array(customPoseUrls.length).fill(null); } catch (eA) {}
try { customPoseAudioNames = new Array(customPoseUrls.length).fill(""); } catch (eAN) {}
try { frameAudioIdx = -1; } catch (eAI) {}
try { if (typeof ensurePoseAlign === "function") ensurePoseAlign(customPoseUrls.length); } catch (eA) {}
customPoseMorphs = new Array(customPoseUrls.length).fill(null);
try { customPoseGlow = new Array(customPoseUrls.length).fill(null); } catch (eG) {}
try { customPoseLocked = new Array(customPoseUrls.length).fill(false); } catch (eL) {}
customPoseNames = files.map(function (f, ix) { try { return (f && f.name) || ("Frame " + (ix + 1)); } catch (eN) { return "Frame " + (ix + 1); } });
customPoseHashes = [];
try { if (typeof markStopDirty === "function") markStopDirty(); } catch (eSD) {}
try { if (typeof customPoseSuite !== "undefined") customPoseSuite = new Array(customPoseUrls.length).fill(null); } catch (eSU2) {}try {
var filesCopy = files.slice();
var hashJobs = filesCopy.map(function (f) { try { return photoHash(f); } catch (eH) { return Promise.resolve(null); } });
Promise.all(hashJobs).then(function (hs) {
try {
customPoseHashes = hs.map(function (h, ix) { return h || ("pose-" + ix + "-" + (customPoseNames[ix] || "x")); });
if (customPoseHashes.length !== customPoseUrls.length) return;
try {
currentPhotoHash = customPoseHashes[0];
currentPhotoName = customPoseNames[0] || "Frame 1";
currentPhotoHashPending = Promise.resolve(customPoseHashes[0]);
} catch (eC) {}
if (typeof loadSlots !== "function") return;
loadSlots().then(function (slots) {
try {
for (var ix = 0; ix < customPoseUrls.length; ix++) {
if (customPoseMorphs[ix] && customPoseMorphs[ix].length) continue;
var h = customPoseHashes[ix], s = slots ? slots[h] : null;
if (s && s.morphs && s.morphs.length) {
var live = s.morphs; 
var clean = (typeof sanitizeMorphs === "function") ? sanitizeMorphs(live) : null;
if (clean && clean.length) { customPoseMorphs[ix] = clean; continue; }
}
if (ix === 0 && !customPoseMorphs[0]) {
try { if (typeof collectMorphs === "function") { var m0 = collectMorphs(); if (m0 && m0.length) customPoseMorphs[0] = m0; } } catch (eC0) {}
}
}
try {
if (typeof loadGlowSlots === "function") loadGlowSlots().then(function (gs) {
try {
if (!gs) return;
for (var gx = 0; gx < customPoseUrls.length; gx++) {
try {
if (customPoseGlow[gx]) continue;
var gh = (customPoseHashes && customPoseHashes[gx]) || null;
if (gh && gs[gh] && gs[gh].layout) customPoseGlow[gx] = gs[gh].layout;
} catch (eGX) {}
}
} catch (e) {}
}).catch(function () {});
} catch (eQ2) {}
try {
var fm0 = customPoseMorphs[customPoseIdx];
if (fm0 && fm0.length && typeof applyMorphs === "function") {
var liveNow = null, liveRef = null;
try { liveNow = JSON.stringify((typeof collectMorphs === "function") ? collectMorphs() : null); } catch (eLN) { liveNow = null; }
try { liveRef = (typeof __uploadLiveRef !== "undefined") ? __uploadLiveRef : null; } catch (eLR) { liveRef = null; }
if (liveRef === null || liveNow === null || liveNow === liveRef) applyMorphs(fm0);
}
} catch (eA2) {}
try { if (typeof renderSlots === "function") renderSlots(); } catch (eR) {}
} catch (eF) {}
}).catch(function () {});
} catch (eT) {}
}).catch(function () {});
} catch (eQ) {}
robot.src = customPoseUrls[0];
customMode = true;
try { if (typeof saveStopProgress === "function") saveStopProgress(); } catch (errP) {}
try { if (typeof clearWorkProgress === "function") clearWorkProgress(); } catch (errW) {}
try { if (typeof stashPhotoFiles === "function") stashPhotoFiles(files); } catch (errS) {}
try { if (typeof setPhotoSource === "function") setPhotoSource("user"); } catch (e) {}
try { photoNeedsPlay = true; } catch (e) {}
syncTrackUI();

var wantAvatar2 = true;
try { wantAvatar2 = isAvatar(); } catch (e2) { wantAvatar2 = true; }
try { setAvatarMode(wantAvatar2, { keepPanel: true }); } catch (e2) { try { avatarMode = wantAvatar2; } catch (e3) {} }
var wasChat2 = false;
try { wasChat2 = !!document.getElementById("chatPanel") && !document.getElementById("chatPanel").hidden; } catch (e2) {}
if (wasChat2) { try { showPanel("chat"); } catch (e2) {} }
else { showPanel("cal"); }
try { syncCalDock(); } catch (e2) {}
stage.style.touchAction = "none";
if (wantAvatar2) {
try { if (typeof setPhotoStyle === "function") setPhotoStyle("orbs", true); } catch (e2) {}
try { if (typeof setGuidesPref === "function") setGuidesPref("keep"); else GUIDES = true; } catch (e3) { try { GUIDES = true; } catch (e4) {} }
try {
if (typeof poseSeedMorphs !== "undefined" && poseSeedMorphs && poseSeedMorphs.length && typeof applyMorphs === "function") applyMorphs(poseSeedMorphs);
else if (typeof applyFreshAvatarMorphs === "function") applyFreshAvatarMorphs();
else resetMorphs();
} catch (eR) { try { resetMorphs(); } catch (eR2) {} }
try { if (typeof maybeRestorePhotoLayout === "function") maybeRestorePhotoLayout(files[0]); } catch (e2) {}
selectedMorph = -1;
try { markSelectedMorph(); setOpenMorph(-1); } catch (e2) {}
note("Pose set loaded (" + customPoseUrls.length + " photos) — they step every 15s of the song, or ◀ ▶ by hand. Frames open on your parked orb set (or the default-start set when there's no history yet): park them on this one, step to the next, park those.");
} else {
try { if (typeof setPhotoStyle === "function") setPhotoStyle("glow", true); } catch (e2) {}
try { if (typeof legacyFreshPhoto === "function") legacyFreshPhoto(); } catch (e) { try { GUIDES = true; } catch (e3) {} }
try { if (typeof maybeRestoreGlowLayout === "function") maybeRestoreGlowLayout(files[0]); } catch (e3) {}
note("Pose set loaded (" + customPoseUrls.length + " photos) on the Mascot — they step every 15s of the song, or ◀ ▶ by hand. Park the visor boxes on this one; the layout rides the rest.");
}
try { try { __uploadLiveRef = JSON.stringify((typeof collectMorphs === "function") ? collectMorphs() : null); } catch (eUR) { try { __uploadLiveRef = null; } catch (eUR2) {} } } catch (eU) {}
try { if (typeof syncPoseUI === "function") syncPoseUI(); } catch (e2) {}

try { if (typeof nudgeModeSwitch === "function") nudgeModeSwitch(); } catch (e2) {}
try { if (typeof syncTransportUI === "function") syncTransportUI(); } catch (e2) {}
try { if (wasChat2) { if (typeof syncChatWho === "function") syncChatWho(); parkOnPanel(document.getElementById("chatPanel"), true); } else parkOnPanel(document.getElementById("calPanel")); } catch (e2) {}
});

customAudioInput.addEventListener("change", function (e) {
var file = e.target.files && e.target.files[0];
if (!file) return;
try { aiPicMode = false; aiPicPending = false; } catch (eM) {}
ensureGraph();
customAudioName = file.name || "your file";
if (customAudioUrl) customAudioUrl = releaseUrl(customAudioUrl);
customAudioUrl = holdUrl(URL.createObjectURL(file));
song.src = customAudioUrl;
song.load();
try { if (typeof playSong === "function") playSong(); } catch (eP) {}
try { if (typeof stashTrackFile === "function") stashTrackFile(file); } catch (errS) {}
syncTrackUI();
try { if (typeof syncTransportUI === "function") syncTransportUI(); } catch (e) {}
});
robot.onerror = function () {
note("Could not load that image — try another file.");
};

function resetToMainDefault() {
try { aiPicMode = false; } catch (e) {}
try { photoNeedsPlay = false; } catch (e) {}

try { if (typeof clearSessionStash === "function") clearSessionStash(); } catch (e) {}
try { if (typeof clearStopProgress === "function") clearStopProgress(); } catch (e2) {}
try { if (typeof clearWorkProgress === "function") clearWorkProgress(); } catch (eW) {}
try { if (typeof syncRestoreRow === "function") syncRestoreRow(); } catch (e) {}

if (customImgUrl) customImgUrl = releaseUrl(customImgUrl);
if (customAudioUrl) customAudioUrl = releaseUrl(customAudioUrl);
try { if (typeof releasePoseSet === "function") releasePoseSet(); } catch (e) {}
customAudioName = "";
try {



try {
var __rMid = 0;
try { __rMid = (typeof mascotIdx === "number" && mascotIdx >= 0) ? mascotIdx : 0; } catch (eMI) {}
if (typeof showMascot === "function" && typeof MASCOT_IMAGES !== "undefined" && MASCOT_IMAGES && MASCOT_IMAGES.length) { showMascot(__rMid); }
else if (typeof resetMascotPhoto === "function") { resetMascotPhoto(); }
else { try { robot.src = "src/1strun_assets/mascot-1.jpg"; } catch (eM2) {} }
} catch (eM) { try { robot.src = "src/1strun_assets/mascot-1.jpg"; } catch (eM2) {} }
try { if (typeof setPhotoSource === "function") setPhotoSource("creator-mascot"); } catch (eS) {}
} catch (e) { try { robot.src = "src/1strun_assets/mascot-1.jpg"; } catch (e2) {} }
customMode = false;

try { setAvatarMode(false, { keepPanel: true }); } catch (e) { try { avatarMode = false; try { MODE = "mascot"; } catch (eM) {} } catch (e2) {} }
ensureGraph();
song.src = "src/1strun_assets/track.m4a";
try { bundledFallbackTried = false; } catch (eFB) {}
song.load();
customImageInput.value = "";
customAudioInput.value = "";
try { customPosesInput.value = ""; } catch (e) {}
syncTrackUI();
try { if (typeof syncTransportUI === "function") syncTransportUI(); } catch (e) {}
document.getElementById("resetBtn").hidden = true;
showPanel(null);
try { syncModeToggle(); } catch (e) {}
try { if (typeof photoTrackReset === "function") photoTrackReset(); } catch (e) {}
resetCal();
try { if (typeof resetLegacyCal === "function") resetLegacyCal(); } catch (e) {}
try { if (typeof setPhotoStyle === "function") setPhotoStyle("glow", true); } catch (e) {}
}
document.getElementById("resetBtn").addEventListener("click", function () {

if (typeof aiPicMode !== "undefined" && aiPicMode) {
var pv = document.getElementById("aiVoicePanel");
if (typeof showPanel === "function") showPanel("aiVoice");
else if (pv) pv.hidden = false;
if (pv && typeof parkOnPanel === "function") parkOnPanel(pv);
return;
}
try { if (!confirm("Clear your photo and points setup and go Back to Main?")) return; } catch (e) {}
try { resetToMainDefault(); } catch (eR) {}
});
