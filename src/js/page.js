var customImgUrl = null, customAudioUrl = null, customAudioName = "";

try { if (window.visualViewport) window.visualViewport.addEventListener("resize", function () { try { syncCalDock(); } catch (e) {} try { clearTimeout(calReparkT); calReparkT = setTimeout(reparkOpenCard, 300); } catch (e) {} }); } catch (e) {}
(function () {
var st = document.getElementById("stage");
if (!st) return;
st.addEventListener("click", function () {
try { if (typeof autoHandsOff === "function" && autoHandsOff()) return; } catch (eAH) {}
try {
if (document.body.classList.contains("calibrating")) return;
var open = !document.getElementById("chatPanel").hidden ? document.getElementById("chatPanel")
: !document.getElementById("aiVoicePanel").hidden ? document.getElementById("aiVoicePanel")
: !document.getElementById("aiPicPanel").hidden ? document.getElementById("aiPicPanel")
: null;
if (open && typeof parkOnPanel === "function") parkOnPanel(open);
} catch (e) {}
});
})();
sweepSessionKeys();
window.addEventListener("pagehide", function () {
try { if (typeof saveWorkProgress === "function") saveWorkProgress(); } catch (eW) {}
try { if (typeof saveStopProgress === "function") saveStopProgress(); } catch (eS) {}
sessionBlobUrls.slice().forEach(releaseUrl);
try { if (typeof lastTakeUrl !== "undefined" && lastTakeUrl) URL.revokeObjectURL(lastTakeUrl); } catch (e) {}
try { if (typeof aiVoiceUrl !== "undefined" && aiVoiceUrl) URL.revokeObjectURL(aiVoiceUrl); } catch (e) {}
try {
var mp = document.getElementById("mp4Preview");
if (mp && mp.src && mp.src.indexOf("blob:") === 0) URL.revokeObjectURL(mp.src);
} catch (e) {}
sweepSessionKeys();
});
singBtn.addEventListener("click", function () {



var aiTake = false;
try { aiTake = (typeof aiPicMode !== "undefined" && aiPicMode) && (typeof customMode !== "undefined" && customMode); } catch (eT) {}
if (aiTake) {
var pp = document.getElementById("aiPicPanel");
if (typeof showPanel === "function") showPanel("aiPic");
else if (pp) pp.hidden = false;
if (pp && typeof parkOnPanel === "function") parkOnPanel(pp);
return;
}
try { if (typeof toggleTrackPlay === "function") { toggleTrackPlay({ anchor: singBtn }); return; } } catch (eT2) {}
var hasTrack2 = (typeof customAudioUrl !== "undefined" && customAudioUrl) ||
song.getAttribute("src");
if (!hasTrack2) { note("🎵 No music loaded — tap 🎵 Use Audio and pick a file from your device."); return; }
if (song.paused) { try { if (typeof playSong === "function") playSong(); } catch (eP) {} }
else { try { song.pause(); } catch (eS) {} }
});

function openHowto() {
var m = document.getElementById("howtoModal");
if (!m) return;
m.hidden = false;
try { if (typeof positionScaleTabs === "function") positionScaleTabs(); } catch (e) {}
}
function closeHowto() {
var m = document.getElementById("howtoModal");
if (!m) return;
m.hidden = true;
try { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); } catch (e) {}
try { if (typeof positionScaleTabs === "function") positionScaleTabs(); } catch (e2) {}
}
document.getElementById("howtoBtn").addEventListener("click", function () { openHowto(); });
document.getElementById("howtoXBtn").addEventListener("click", function () { closeHowto(); });
document.getElementById("howtoModal").addEventListener("click", function (e) {
if (e.target && e.target.id === "howtoModal") closeHowto();
});
window.addEventListener("keydown", function (e) {
try {
if ((e.key === "Escape" || e.keyCode === 27) && !document.getElementById("howtoModal").hidden) closeHowto();
} catch (err) {}
});

(function () {

try {
document.querySelectorAll(".panelBackBtn").forEach(function (b) {
b.addEventListener("click", function () { try { if (typeof goBack === "function") goBack(); } catch (e) {} });
});
var fb = document.getElementById("finishBtn");
if (fb) fb.addEventListener("click", function () { try { if (typeof finishProject === "function") finishProject(); } catch (e) {} });
var sfb = document.getElementById("stopFinishBtn");
if (sfb) sfb.addEventListener("click", function () { try { if (typeof finishProject === "function") finishProject(); } catch (e) {} });
} catch (eW) {}
})();
window.addEventListener("keydown", function (e) {
try {
if ((e.key === "Escape" || e.keyCode === 27) && document.getElementById("uploadChoiceModal") && !document.getElementById("uploadChoiceModal").hidden) closeUploadChoice();
try { var __ssm = document.getElementById("stopSaveModal"); if (__ssm && !__ssm.hidden && typeof hideStopSaveModal === "function") hideStopSaveModal(); } catch (eSS) {}
} catch (err) {}
});

try { resetMorphs(); } catch (e) {}
try { selectedMorph = -1; markSelectedMorph(); setOpenMorph(-1); } catch (e) {}

try { avatarMode = false; MODE = "mascot"; stage.style.touchAction = "none"; } catch (e) {}





function armGoldClub() {
try {
try { if (localStorage.getItem("sinfinite.goldClub.v1")) return; } catch (eS) { return; }
var b = null;
try { b = document.getElementById("singBtn"); } catch (eB) { return; }
if (!b) return;
try { b.classList.add("gold-club"); } catch (eC) { return; }
var done = function () {
try { b.classList.remove("gold-club"); } catch (eR) {}
try { localStorage.setItem("sinfinite.goldClub.v1", "1"); } catch (eS2) {}
};
try { b.addEventListener("click", done, { once: true }); } catch (eL) {}
try { setTimeout(done, 12000); } catch (eT) {}
} catch (e) {}
}
function bootMascotDefault(tries) {
try {
if (typeof customMode !== "undefined" && customMode) return;
if (typeof aiPicMode !== "undefined" && aiPicMode) return;
if (typeof customPoseUrls !== "undefined" && customPoseUrls && customPoseUrls.length) return;
if (typeof showMascot !== "function" || typeof setAvatarMode !== "function") {
try { if (typeof tries !== "number") tries = 0; } catch (eT0) { tries = 0; }
if (tries < 50) setTimeout(function () { try { bootMascotDefault(tries + 1); } catch (eR) {} }, 200);
return;
}
try {
var __src = "";
try { __src = String((typeof robot !== "undefined" && robot && robot.src) ? robot.src : ""); } catch (eS) {}
var __isM = __src.indexOf("mascot-") >= 0 || __src.indexOf("mascot") >= 0;
if (!__isM) {
try { var __mid = (typeof mascotIdx === "number" && mascotIdx >= 0) ? mascotIdx : 0; showMascot(__mid); } catch (eM) {}
}
} catch (e) {}
try { if (typeof setPhotoSource === "function") setPhotoSource("creator-mascot"); } catch (eP) {}
try { setAvatarMode(false, { keepPanel: true }); } catch (eA) { try { avatarMode = false; MODE = "mascot"; } catch (e2) {} }
} catch (e) {}
}
try { setTimeout(function () { try { bootMascotDefault(); } catch (eB) {} try { if (typeof syncModeToggle === "function") syncModeToggle(); } catch (eS) {} }, 0); } catch (eT) {}
try { if (typeof syncGuidesBtn === "function") syncGuidesBtn(); } catch (eG) {}
try { syncModeToggle(); } catch (e) {}
try { if (typeof pulseAvatarBoot === "function") pulseAvatarBoot(); } catch (eB) {}
try { if (typeof armGoldClub === "function") armGoldClub(); } catch (eGC) {}
(function () {
var pairs = [["mascotBtn", false], ["avatarBtn", true], ["mascotMainBtn", false], ["avatarMainBtn", true]];
pairs.forEach(function (pr) {
var el = null;
try { el = document.getElementById(pr[0]); } catch (e) { el = null; }
if (!el) return;
el.addEventListener("click", function () {
try { if (typeof touchMode === "function") touchMode(); } catch (e) {}
try { modeToggleTouched = true; } catch (eT) {}
try { setAvatarMode(pr[1]); } catch (e) {}
});
});
})();

