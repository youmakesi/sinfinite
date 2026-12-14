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

function probeAudioDur(file, cb) {
try {
var url = null;
try { url = URL.createObjectURL(file); } catch (eU) { try { cb(0); } catch (eC) {} return; }
var done = false;
var fin = function (d) { if (done) return; done = true; try { URL.revokeObjectURL(url); } catch (e) {} try { cb(d); } catch (e2) {} };
try {
var a = new Audio();
a.preload = "metadata";
a.onloadedmetadata = function () { var d = 0; try { d = a.duration || 0; } catch (e) {} fin(isFinite(d) && d > 0 ? d : 0); };
a.onerror = function () { fin(0); };
setTimeout(function () { fin(0); }, 8000);
a.src = url;
} catch (e) { fin(0); }
} catch (e) { try { cb(0); } catch (e2) {} }
}
function saveUploadAsUserTrack(file, autoplay) {
if (!file) return;
var key = "t" + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
var title = file.name || "My track";
try {
probeAudioDur(file, function (dur) {
try {
idbUserTrackPut({ key: key, title: title, type: file.type || "audio/mpeg", dur: dur || 0, blob: file, created: Date.now() }).then(function () {
try {
var idx = appendUserTrackRecord({ key: key, title: title, blob: file, dur: dur || 0 });
if (idx < 0) { try { note("Couldn't save that audio — try another file."); } catch (eN) {} return; }
try { if (typeof stashUserTrackKey === "function") stashUserTrackKey(key); } catch (eS) {}
try { if (typeof loadBundledTrackGlobal === "function") loadBundledTrackGlobal(idx, autoplay !== false); } catch (eL) {}
try { note("Saved on this device as #" + (idx + 1) + " " + title + " — it survives reloads. Tap × on its row to remove it."); } catch (eN2) {}
} catch (e) {}
}).catch(function () { try { note("Couldn't save that audio on this device — playing it for now."); } catch (eN3) {} try { loadDeviceFileOnly(file, autoplay); } catch (eF) {} });
} catch (e) {}
});
} catch (e) {}
}
function audioFileOk(f) {
try {
if (!f) return false;
try { if (f.type && f.type.indexOf("audio/") === 0) return true; } catch (eT) {}
var n = "";
try { n = String(f.name || "").toLowerCase(); } catch (eN) { n = ""; }
if (!n) return false;
return n.slice(-4) === ".mp3" || n.slice(-4) === ".m4a" || n.slice(-4) === ".wav" || n.slice(-4) === ".ogg" || n.slice(-4) === ".oga" || n.slice(-5) === ".wave" || n.slice(-5) === ".opus";
} catch (e) { return false; }
}
function probeAudioDurP(file) {
return new Promise(function (res) { try { probeAudioDur(file, function (d) { try { res(d || 0); } catch (e) { res(0); } }); } catch (e) { try { res(0); } catch (e2) {} } });
}
function clearTempUploadTrack() {
try {
if (typeof BUNDLED_PLAYLIST === "undefined" || !BUNDLED_PLAYLIST.length) return false;
var t = BUNDLED_PLAYLIST[0];
if (!t || !t.isTempUpload) return false;
try { if (t.src && t.src.indexOf("blob:") === 0 && typeof releaseUrl === "function") releaseUrl(t.src); } catch (eR) {}
try { BUNDLED_PLAYLIST.splice(0, 1); } catch (eS) { return false; }
try { if (typeof customAudioUrl !== "undefined" && customAudioUrl === t.src) { try { customAudioUrl = releaseUrl(customAudioUrl); } catch (eU) { try { customAudioUrl = null; } catch (eU2) {} } } } catch (eC) {}
try { if (typeof playlistPos === "number") playlistPos = Math.max(0, playlistPos - 1); } catch (eP) {}
try { if (typeof trackQueue !== "undefined" && trackQueue) trackQueue = trackQueue.map(function (x) { return (x === 0) ? -1 : ((x > 0) ? (x - 1) : x); }).filter(function (x) { return x >= 0; }); } catch (eQ) {}
return true;
} catch (e) { return false; }
}
function setTempUploadTrack(file, autoplay) {
try {
if (!file) return false;
try { if (typeof audioFileOk === "function" && !audioFileOk(file)) { try { note("That file isn't audio — pick an .mp3, .m4a, .wav or .ogg file."); } catch (eN) {} return false; } } catch (eV) {}
try { if (typeof ensureGraph === "function") ensureGraph(); } catch (eG) {}
try { if (typeof clearTempUploadTrack === "function") clearTempUploadTrack(); } catch (eC) {}
var title = "My upload";
try { title = String((file && file.name) || "My upload").replace(/\.[a-z0-9]{2,5}$/i, "") || "My upload"; } catch (eT) { title = "My upload"; }
var url = null;
try { url = holdUrl(URL.createObjectURL(file)); } catch (eU) { try { url = URL.createObjectURL(file); } catch (eU2) { return false; } }
if (!url) return false;
try {
BUNDLED_PLAYLIST.unshift({ id: "temp-upload", key: "temp-upload", title: title, src: url, dur: 0, user: true, isTempUpload: true, enabled: true, checked: true, take: "UserAudio" });
} catch (eI) { return false; }
try { if (typeof playlistPos === "number") playlistPos = playlistPos + 1; } catch (eP) {}
try { if (typeof trackQueue !== "undefined" && trackQueue) trackQueue = trackQueue.map(function (x) { return x + 1; }); } catch (eQ) {}
try { if (typeof customAudioUrl !== "undefined" && customAudioUrl && customAudioUrl !== url) customAudioUrl = (typeof releaseOrphanUrl === "function") ? releaseOrphanUrl(customAudioUrl) : customAudioUrl; } catch (eR) {}
try { customAudioName = title; } catch (eN2) {}
try { customAudioUrl = url; } catch (eU3) {}
try { if (typeof resetTrimForUpload === "function") resetTrimForUpload(); } catch (eR2) {}
try { song.src = url; song.load(); } catch (eS) {}
try {
var tag = function () {
try { song.removeEventListener("loadedmetadata", tag); } catch (eR3) {}
try {
var d = 0;
try { d = song.duration || 0; } catch (eD) {}
try { if (!(d > 0) && typeof BUNDLED_PLAYLIST !== "undefined" && BUNDLED_PLAYLIST[0]) d = BUNDLED_PLAYLIST[0].dur || 0; } catch (eD2) {}
try { if (d > 0 && BUNDLED_PLAYLIST[0] && BUNDLED_PLAYLIST[0].isTempUpload) BUNDLED_PLAYLIST[0].dur = d; } catch (eD3) {}
try { if (typeof clipTrim !== "undefined" && clipTrim) { clipTrim.selS = 0; try { clipTrim.selE = (d > 0) ? d : 0; } catch (eE) {} } } catch (eW) {}
try { if (typeof renderTrackPopList === "function") renderTrackPopList(); } catch (eR4) {}
} catch (eI2) {}
};
try { song.addEventListener("loadedmetadata", tag); } catch (eL) {}
} catch (eM) {}
try { var stp = document.getElementById("stopTrackPick"); if (stp) stp.innerHTML = ""; } catch (eD4) {}
try { if (typeof renderTrackPopList === "function") renderTrackPopList(); } catch (eR5) {}
try { if (typeof syncTrackUI === "function") syncTrackUI(); } catch (eT2) {}
try { if (typeof syncTransportUI === "function") syncTransportUI(); } catch (eT3) {}
try { if (typeof syncTrackBtn === "function") syncTrackBtn(); } catch (eB) {}
try { if (typeof loadBundledTrackGlobal === "function") loadBundledTrackGlobal(0, autoplay !== false); } catch (eL2) {}
try { note("Your upload is #1 — " + title + ". Play, Trim and Download all use it now."); } catch (eN3) {}
return true;
} catch (e) { return false; }
}
function importAudioFiles(list, noLoad) {
try {
var files = [];
try { files = Array.prototype.slice.call(list || []); } catch (eS) { files = []; }
files = files.filter(audioFileOk);
if (!files.length) { try { note("No audio files there — drop .mp3, .m4a, .wav or .ogg, or tap to pick them."); } catch (eN) {} return false; }
if (typeof idbUserTrackPut !== "function" || typeof appendUserTrackRecord !== "function") { try { if (typeof loadDeviceFileOnly === "function") loadDeviceFileOnly(files[0], true); } catch (eF) {} return false; }
var chain = Promise.resolve(), added = [];
files.forEach(function (f, fi) {
chain = chain.then(function () {
var key = "t" + Date.now().toString(36) + fi.toString(36) + Math.floor(Math.random() * 1296).toString(36);
var title = (f && f.name) || "My track";
return probeAudioDurP(f).then(function (dur) {
return idbUserTrackPut({ key: key, title: title, type: (f && f.type) || "audio/mpeg", dur: dur || 0, blob: f, created: Date.now() }).then(function () {
try {
var idx = appendUserTrackRecord({ key: key, title: title, blob: f, dur: dur || 0 });
if (idx >= 0) added.push({ key: key, idx: idx, title: title });
} catch (eA) {}
}).catch(function () {});
});
});
});
chain.then(function () {
try {
if (!added.length) { try { note("Couldn't save that audio on this device — try another file."); } catch (eN2) {} return; }
try { if (typeof stashUserTrackKey === "function") stashUserTrackKey(added[0].key); } catch (eS2) {}
try { if (typeof renderTrackPopList === "function") renderTrackPopList(); } catch (eR) {}
try { if (typeof loadBundledTrackGlobal === "function" && !noLoad) loadBundledTrackGlobal(added[0].idx, true); } catch (eL) {}
try {
if (added.length === 1) note("Saved on this device as #" + (added[0].idx + 1) + " " + added[0].title + " — it survives reloads. Tap × on its row to remove it, E to tag it explicit.");
else {
var names = added.slice(0, 3).map(function (a) { return "#" + (a.idx + 1) + " " + a.title; }).join(", ");
if (added.length > 3) names += ", +" + (added.length - 3) + " more";
note("Saved " + added.length + " tracks on this device (" + names + ") — playing #" + (added[0].idx + 1) + ". Tap × on a row to remove it.");
}
} catch (eN3) {}
} catch (e) {}
});
return true;
} catch (e) { return false; }
}
function loadDeviceFileOnly(file, autoplay) {
try {
if (!file) return false;
try { if (typeof ensureGraph === "function") ensureGraph(); } catch (eG) {}
try { if (typeof customAudioUrl !== "undefined" && customAudioUrl) customAudioUrl = (typeof releaseOrphanUrl === "function") ? releaseOrphanUrl(customAudioUrl) : customAudioUrl; } catch (eU) {}
try { customAudioName = file.name || "your file"; } catch (eN) {}
try { customAudioUrl = holdUrl(URL.createObjectURL(file)); } catch (eC) { return false; }
try { song.src = customAudioUrl; song.load(); } catch (eS) {}
try { if (typeof playSong === "function" && autoplay !== false) playSong(); } catch (eP) {}
try { if (typeof stashTrackFile === "function") stashTrackFile(file); } catch (eT) {}
try { if (typeof syncTrackUI === "function") syncTrackUI(); } catch (eI) {}
try { if (typeof syncTransportUI === "function") syncTransportUI(); } catch (eR) {}
return true;
} catch (e) { return false; }
}
function loadUserTrackByKey(key, autoplay) {
try {
var i = (typeof userEntryForKey === "function") ? userEntryForKey(key) : -1;
if (i < 0) {
try {
idbUserTrackAll().then(function (recs) {
try {
var hit = null;
(recs || []).forEach(function (r) { if (!hit && r && r.key === key) hit = r; });
if (!hit) return;
var idx = appendUserTrackRecord(hit);
if (idx >= 0 && typeof loadBundledTrackGlobal === "function") loadBundledTrackGlobal(idx, autoplay !== false);
} catch (e) {}
}).catch(function () {});
} catch (e) {}
return false;
}
if (typeof loadBundledTrackGlobal === "function") loadBundledTrackGlobal(i, autoplay !== false);
return true;
} catch (e) { return false; }
}
function deleteUserTrack(key) {
try {
if (typeof BUNDLED_PLAYLIST === "undefined") return false;
var i = (typeof userEntryForKey === "function") ? userEntryForKey(key) : -1;
if (i < 10 || i >= BUNDLED_PLAYLIST.length) return false;
var entry = BUNDLED_PLAYLIST[i], title = (entry && entry.title) || ("track " + (i + 1));
var wasCurrent = false;
try { wasCurrent = !!((typeof song !== "undefined" && song) && (song.getAttribute("src") === entry.src || song.src === entry.src || (typeof customAudioUrl !== "undefined" && customAudioUrl === entry.src))); } catch (eW) {}
try { if (typeof idbUserTrackDel === "function") idbUserTrackDel(key).catch(function () {}); } catch (eD) {}
try { if (entry.src && entry.src.indexOf("blob:") === 0 && typeof releaseUrl === "function") releaseUrl(entry.src); } catch (eR) {}
try { BUNDLED_PLAYLIST.splice(i, 1); } catch (eS) { return false; }
try { if (typeof customAudioUrl !== "undefined" && customAudioUrl === entry.src) customAudioUrl = null; } catch (eC2) {}
try { if (typeof clipTrim !== "undefined" && clipTrim && clipTrim.open && !clipTrim.srcIsFrame && clipTrim.src === entry.src && typeof closeClipTrimmer === "function") closeClipTrimmer(true); } catch (eT) {}
try {
if (typeof playlistPos === "number") { if (playlistPos === i) playlistPos = 0; else if (playlistPos > i) playlistPos--; }
if (typeof trackQueue !== "undefined" && trackQueue) trackQueue = trackQueue.map(function (x) { return (x === i) ? -1 : ((x > i) ? (x - 1) : x); }).filter(function (x) { return x >= 0; });
} catch (eQ) {}
try { if (typeof savePlaylistState === "function") savePlaylistState(); } catch (eP) {}
if (wasCurrent) { try { if (typeof loadBundledTrackGlobal === "function") loadBundledTrackGlobal(playlistPos || 0, false); } catch (eL) {} }
else { try { if (typeof syncTrackUI === "function") syncTrackUI(); } catch (eU) {} }
try { if (typeof renderTrackPopList === "function") renderTrackPopList(); } catch (eR2) {}
try { if (typeof syncTrackBtn === "function") syncTrackBtn(); } catch (eB) {}
try { note("Removed #" + (i + 1) + " " + title + " from this device."); } catch (eN) {}
return true;
} catch (e) { return false; }
}
customAudioInput.addEventListener("change", function (e) {
var files = null;
try { files = Array.prototype.slice.call(e.target.files || []); } catch (eF0) { files = null; }
if (!files || !files.length) return;
try { aiPicMode = false; aiPicPending = false; } catch (eM) {}
try { if (typeof ensureGraph === "function") ensureGraph(); } catch (eG) {}
try { customAudioInput.value = ""; } catch (eV) {}
try { e.target.value = ""; } catch (eV2) {}
try {
var first = files[0];
if (first && typeof setTempUploadTrack === "function" && (typeof audioFileOk === "undefined" || audioFileOk(first))) {
try { setTempUploadTrack(first, true); } catch (eT) {}
try {
if (files.length > 1 && typeof importAudioFiles === "function") {
var rest = Array.prototype.slice.call(files, 1);
if (rest.length) importAudioFiles(rest, true);
}
} catch (eR) {}
} else if (typeof importAudioFiles === "function") importAudioFiles(files);
else if (files[0]) loadDeviceFileOnly(files[0], true);
} catch (errS) { try { if (files[0]) loadDeviceFileOnly(files[0], true); } catch (eF) {} }
try { if (typeof syncTransportUI === "function") syncTransportUI(); } catch (eT) {}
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
try { if (typeof clearTempUploadTrack === "function") clearTempUploadTrack(); } catch (eT) {}
try { if (typeof releasePoseSet === "function") releasePoseSet(); } catch (e) {}
customAudioName = "";
try {



try {
var __rMid = 0;
try { __rMid = (typeof mascotIdx === "number" && mascotIdx >= 0) ? mascotIdx : 0; } catch (eMI) {}
if (typeof showMascot === "function" && typeof MASCOT_IMAGES !== "undefined" && MASCOT_IMAGES && MASCOT_IMAGES.length) { showMascot(__rMid); }
else if (typeof resetMascotPhoto === "function") { resetMascotPhoto(); }
else { try { robot.src = ((window.SINFINITE_BASE||"")+"src/assets/mascot/mascot-1.jpg"); } catch (eM2) {} }
} catch (eM) { try { robot.src = ((window.SINFINITE_BASE||"")+"src/assets/mascot/mascot-1.jpg"); } catch (eM2) {} }
try { if (typeof setPhotoSource === "function") setPhotoSource("creator-mascot"); } catch (eS) {}
} catch (e) { try { robot.src = ((window.SINFINITE_BASE||"")+"src/assets/mascot/mascot-1.jpg"); } catch (e2) {} }
customMode = false;

try { setAvatarMode(false, { keepPanel: true }); } catch (e) { try { avatarMode = false; try { MODE = "mascot"; } catch (eM) {} } catch (e2) {} }
ensureGraph();
try { song.src = (typeof BUNDLED_PRIMARY_SRC !== "undefined") ? BUNDLED_PRIMARY_SRC : ((window.SINFINITE_BASE||"")+"src/assets/audio/fill_in_the_blank_Mastered.mp3"); } catch (eS) { song.src = ((window.SINFINITE_BASE||"")+"src/assets/audio/fill_in_the_blank_Mastered.mp3"); }
try { var pidx = 0; try { if (typeof playlistIdxFor === "function" && typeof BUNDLED_PRIMARY_SRC !== "undefined") pidx = playlistIdxFor(BUNDLED_PRIMARY_SRC); } catch (ePI) {} playlistPos = (pidx >= 0) ? pidx : 0; trackQueue = []; } catch (ePQ) {}
try { if (typeof savePlaylistState === "function") savePlaylistState(); } catch (ePS) {}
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

