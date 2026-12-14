var PANEL_IDS = { chat: "chatPanel", aiVoice: "aiVoicePanel", aiPic: "aiPicPanel", cal: "calPanel", stop: "stopPanel" };
var panelHistory = [];
var currentPanelName = null;
function showPanel(name, opts) {  var map = PANEL_IDS;
var fromBack = !!(opts && opts.fromBack);
if (!fromBack) {
if (name && name !== currentPanelName) {
var backTo = currentPanelName;
try {
var seenOpen = null;
for (var bhK in map) { try { var bhEl = document.getElementById(map[bhK]); if (bhEl && !bhEl.hidden) { seenOpen = bhK; break; } } catch (eHE) {} }
if (seenOpen && seenOpen !== name) backTo = seenOpen;
else if (seenOpen === name) backTo = null;
} catch (eRH) {}
if (backTo && map[backTo]) {
panelHistory.push(backTo);
if (panelHistory.length > 12) panelHistory.shift();
}
}
}
currentPanelName = name || null;
try { if (typeof closeMenuDrop === "function") closeMenuDrop(); } catch (eM) {}

if (!fromBack && name) { try { if (typeof saveWorkProgress === "function") saveWorkProgress(); } catch (eS) {} }


try { if (currentPanelName === "stop" && name !== "stop" && typeof snapshotPoseFrame === "function") snapshotPoseFrame(); } catch (eF) {}
for (var k in map) {
var el = document.getElementById(map[k]);
if (el) el.hidden = (k !== name);
}



try { var __ucm = document.getElementById("uploadChoiceModal"); if (__ucm) __ucm.hidden = true; } catch (eU) {}
try { var __htm = document.getElementById("howtoModal"); if (__htm) __htm.hidden = true; } catch (eH) {}
try { document.body.classList.toggle("chatting", name === "chat"); } catch (e) {}
try { document.body.classList.toggle("calibrating", name === "cal"); } catch (e) {}

try { document.body.classList.toggle("module-open", !!name); } catch (e) {}

try { document.body.classList.toggle("mini-pin", name === "aiVoice" || name === "aiPic" || name === "stop"); } catch (e) {}

try { if (typeof syncTitleH === "function") syncTitleH(); } catch (eT) {}
try { if (typeof refreshCanvasScale === "function") refreshCanvasScale(); } catch (eR) {}
try { if (typeof syncCalDock === "function") { requestAnimationFrame(syncCalDock); setTimeout(syncCalDock, 200); } } catch (e) {}
try { if (typeof syncHint === "function" && typeof hintOff !== "undefined") syncHint(); } catch (e2) {}
try { if (typeof syncSpeedBtn === "function") syncSpeedBtn(); } catch (eS) {}
try { if (typeof syncGuidesBtn === "function") syncGuidesBtn(); } catch (eG) {}
try { if (typeof syncTrackBtn === "function") syncTrackBtn(); } catch (eT) {}
try { if (typeof syncChatCorner === "function") syncChatCorner(); } catch (eCC) {}
try { if (typeof syncApplyBtn === "function") syncApplyBtn(); } catch (e3) {}
try { if (typeof syncMenuContext === "function") syncMenuContext(); } catch (eM) {}
try { if (typeof syncAutoBtn === "function") syncAutoBtn(); } catch (eA) {}
try { if (typeof syncRetroBtn === "function") syncRetroBtn(); } catch (eR) {}
try { if (typeof repinCanvasUI === "function") repinCanvasUI(); } catch (eRP) {}
try { if (typeof refreshCanvasScale === "function") refreshCanvasScale(); } catch (eCS) {}
if (name === "cal") { try { if (typeof maybeShowLipArrow === "function") maybeShowLipArrow(); } catch (e4) {} }
else { try { if (typeof hideLipArrow === "function") hideLipArrow(); } catch (e4) {} }

if (name === "cal" || name === "stop") { try { if (typeof collapseFlow === "function") collapseFlow(); } catch (eC2) {} try { if (typeof flashFlowBar === "function") flashFlowBar(); } catch (eF2) {} }
if (name === "cal" || name === "stop" || name === "aiPic" || name === "aiVoice" || name === "chat") { try { if (typeof collapseButtons === "function") collapseButtons(); } catch (eC) {} try { if (typeof flashCollapseBar === "function") flashCollapseBar(); } catch (eF) {} }





if (name === "chat" || name === "aiPic" || name === "aiVoice" || name === "stop") { try { if (typeof maybeAvatarDefaultOffMain === "function") maybeAvatarDefaultOffMain(); } catch (eAv) {} }
if (name === "stop") { try { if (typeof renderStopGrid === "function") renderStopGrid(true); } catch (e5) {} try { if (typeof syncStopMode === "function") syncStopMode(); } catch (e6) {} try { if (typeof syncStopBeat === "function") syncStopBeat(); } catch (e7) {} try { if (typeof refreshStopHistory === "function") refreshStopHistory(); } catch (e8) {} }
if (name === "aiPic") { try { if (typeof syncPicSuite === "function") syncPicSuite(); } catch (eP) {} try { if (typeof syncPicFrameRow === "function") syncPicFrameRow(false); } catch (eF) {} try { if (typeof syncPicChatRow === "function") syncPicChatRow(); } catch (eC) {} }
else { try { if (typeof aiPicChatReturn !== "undefined" && aiPicChatReturn) { aiPicChatReturn = false; var __pcr = document.getElementById("picChatRow"); if (__pcr) __pcr.hidden = true; } } catch (eC2) {} }
if (name !== "aiVoice") { try { var __vp = document.getElementById("voicePop"); if (__vp) __vp.hidden = true; } catch (eVP) {} }
if (name === "chat") { try { geminiReturnChat = false; } catch (eRC6) {} try { if (typeof syncChatPads === "function") syncChatPads(); } catch (eCP) {} try { if (typeof buildDevicePads === "function") buildDevicePads(); } catch (eDP2) {} }
if (name === "aiVoice") { try { if (typeof geminiDemoOrder === "function") geminiDemoOrder(); } catch (eDO) {} try { if (typeof geminiSampleLabel === "function") geminiSampleLabel(); } catch (eSLA) {} }
return name ? document.getElementById(map[name]) : null;
}
function doHomeReload() { try { window.location.reload(); } catch (e) {} }

function closeMenuDrop() {
try {
var b = document.getElementById("menuDropBody"), t = document.getElementById("menuDropToggle");
if (b && !b.hidden) {
b.hidden = true;
try { syncMenuContext(); } catch (eS) {}
}
if (t) {
try { t.setAttribute("aria-expanded", "false"); } catch (eA) {}
t.textContent = "☰ Menu ▾";
}
} catch (e) {}
}



function parkMenuBar(panel) {
try {
var md = document.getElementById("menuDrop");
if (!md) return;
var sfw = null;
try { if (panel && panel.querySelector) sfw = panel.querySelector("[data-sfw-btn]"); } catch (eS) {}
if (!sfw) {
var off = 12;
try { var st = document.getElementById("stage"); if (st && window.getComputedStyle(st).position === "sticky") off = st.getBoundingClientRect().height + 12; } catch (eS2) {}
var top = md.getBoundingClientRect().top + window.scrollY;
window.scrollTo({ top: Math.max(0, top - off), behavior: "auto" });
return;
}
var gap = 8;
try {
var mdB = md.getBoundingClientRect().bottom;
var sfT = sfw.getBoundingClientRect().top;
window.scrollBy({ top: sfT - (mdB + gap), behavior: "auto" });
} catch (eG) {}
} catch (e) {}
}
document.addEventListener("focusin", function (e) {
try {
var t = e.target;
if (!t || (t.tagName !== "TEXTAREA" && !(t.tagName === "INPUT" && (t.type === "text" || t.type === "")))) return;
var panel = null;
try { panel = t.closest("#chatPanel,#aiPicPanel,#aiVoicePanel,#calPanel,#stopPanel"); } catch (eC) {}
if (!panel) return;
try { if (panel.id === "chatPanel") return; } catch (eCC) {}
var b = document.getElementById("menuDropBody");
if (b && !b.hidden) closeMenuDrop();
setTimeout(function () { try { parkMenuBar(panel); } catch (eP) {} }, 300);
} catch (e2) {}
});
function goBack(opts) {


try { if (currentPanelName === "stop" && typeof snapshotPoseFrame === "function") snapshotPoseFrame(); } catch (eF) {}
try { if (typeof saveWorkProgress === "function") saveWorkProgress(); } catch (eS) {}
try { if (typeof saveStopProgress === "function") saveStopProgress(); } catch (eS2) {}





try {
if (currentPanelName === "cal" && typeof customPoseUrls !== "undefined" && customPoseUrls && customPoseUrls.length) {
try { if (typeof snapshotPoseFrame === "function") snapshotPoseFrame(); } catch (eF2) {}
try { if (typeof saveWorkProgress === "function") saveWorkProgress(); } catch (eS3) {}
try { if (typeof saveStopProgress === "function") saveStopProgress(); } catch (eS4) {}
var __bt = customPoseUrls.length > 1 ? "stop" : "aiPic";
var __bel = showPanel(__bt);
try { parkOnPanel(document.getElementById(PANEL_IDS[__bt])); } catch (eP2) {}
return __bel;
}
} catch (eB) {}


try {
var skip = !!(opts && opts.skipSavePrompt);
if (!skip && currentPanelName === "stop" && typeof stopNeedsSave === "function" && stopNeedsSave() && typeof showStopSaveModal === "function") {
showStopSaveModal(function () { try { goBack({ skipSavePrompt: true }); } catch (eG) {} });
return null;
}
} catch (eP) {}
try { if (currentPanelName === "chat" && typeof stopChatAudio === "function") stopChatAudio(); } catch (eA) {}
var prev = null;
try {
while (panelHistory.length) {
var c = panelHistory.pop();
if (c && c !== currentPanelName && PANEL_IDS[c] && document.getElementById(PANEL_IDS[c])) { prev = c; break; }
}
} catch (e) { prev = null; }
if (prev) {
try {
var el = showPanel(prev, { fromBack: true });
try { parkOnPanel(document.getElementById(PANEL_IDS[prev])); } catch (e2) {}
return el;
} catch (e3) {}
}
try { return panelsHome(opts); } catch (e4) { return null; }
}
function homeReset() {

var msg = "Back to Main? The page reloads — but nothing is lost: photo, track, tweaks and Creator progress are held for this session and come back via ↩ Restore.";
var ok = false;
try { ok = window.confirm(msg); } catch (e) { ok = false; }
if (!ok) return false;
try { window.__expectUnload = true; } catch (eX) {}
try {

var st = readSessionStash();
if (st) {
try { st.mode = (typeof isAvatar === "function" && isAvatar()) ? "avatar" : "mascot"; } catch (e2) {}
writeSessionStashBestEffort(st);
}
} catch (e) {}
try { if (typeof doHomeReload === "function") doHomeReload(); else window.location.reload(); } catch (e) {}
return true;
}
var stopSaveSkipOnce = false; 
function panelsHome(opts) {


try { if (currentPanelName === "stop" && typeof snapshotPoseFrame === "function") snapshotPoseFrame(); } catch (eF) {}
try { if (typeof saveWorkProgress === "function") saveWorkProgress(); } catch (eS) {}
try { if (typeof saveStopProgress === "function") saveStopProgress(); } catch (eS2) {}
try {
var skipH = !!(opts && opts.skipSavePrompt);
if (!skipH && currentPanelName === "stop" && typeof stopNeedsSave === "function" && stopNeedsSave() && typeof showStopSaveModal === "function") {
showStopSaveModal(function () { try { panelsHome({ skipSavePrompt: true }); } catch (eH2) {} });
return null;
}
} catch (eP) {}
try { panelHistory = []; } catch (eH) {}
try { if (typeof collapseAllMods === "function") collapseAllMods(); } catch (e) {}
try { if (typeof setOpenMorph === "function") setOpenMorph(-1); } catch (e) {}
var p = null;
try { p = showPanel(null); } catch (e) {}
try {
var park = function () {
try {
if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
var st2 = document.getElementById("stage");
var t2 = st2.getBoundingClientRect().top + window.scrollY - 8;
window.scrollTo({ top: Math.max(0, t2), behavior: "auto" });
} catch (e2) {}
};
requestAnimationFrame(park);
setTimeout(park, 200);
} catch (e) {}
return p;
}

function isAvatar() { try { return !!(typeof avatarMode !== "undefined" && avatarMode); } catch (e) { return false; } }
function setFlip(id, back) { try { var c = document.getElementById(id); if (!c) return false; if (back) c.classList.add("is-flipped"); else c.classList.remove("is-flipped"); try { var ht = document.getElementById("helpTip"); if (ht) ht.hidden = true; } catch (eH) {} return true; } catch (e) { return false; } }
function syncModeToggle() {
var av = isAvatar();
["mascotBtn", "mascotMainBtn"].forEach(function (id) { try { var rb = document.getElementById(id); if (rb) rb.classList.toggle("active", !av); } catch (e) {} });
["avatarBtn", "avatarMainBtn"].forEach(function (id) { try { var ob = document.getElementById(id); if (ob) ob.classList.toggle("active", av); } catch (e) {} });
try { if (typeof syncMenuContext === "function") syncMenuContext(); } catch (eS) {}
}






function isFreshMascotDefault() {
try {
if (typeof customMode !== "undefined" && customMode) return false;
if (typeof aiPicMode !== "undefined" && aiPicMode) return false;
if (typeof customPoseUrls !== "undefined" && customPoseUrls && customPoseUrls.length) return false;
if (typeof avatarMode !== "undefined" && avatarMode) return false;
var src = "";
try { src = String((typeof robot !== "undefined" && robot && robot.src) ? robot.src : ""); } catch (eS) { src = ""; }
if (!src) return true;
if (src.indexOf("avatar.jpg") >= 0) return false;
var hash = "";
try { hash = String(typeof currentPhotoHash !== "undefined" ? currentPhotoHash : ""); } catch (eH) { hash = ""; }
if (hash === "mascot-default" || hash.indexOf("mascot") === 0) return true;
if (src.indexOf("mascot-") >= 0 || src.indexOf("mascot") >= 0) return true;
return false;
} catch (e) { return false; }
}
function maybeAvatarDefaultOffMain() {
try {
if (!isFreshMascotDefault()) return;
if (typeof enterAvatarDefault !== "function") return;
enterAvatarDefault();
try { if (typeof setAvatarMode === "function") setAvatarMode(true, { keepPanel: true }); else { avatarMode = true; try { MODE = "avatar"; } catch (eM) {} } } catch (eA) {}
try { if (typeof syncModeToggle === "function") syncModeToggle(); } catch (eS) {}
} catch (e) {}
}
function setAvatarMode(on, opts) {
opts = opts || {};

var keepSession = false;
try { keepSession = !!(on && typeof avatarMode !== "undefined" && avatarMode && typeof MORPHS !== "undefined" && MORPHS && MORPHS.length); } catch (e) {}
try { avatarMode = !!on; } catch (e) {}
try { MODE = on ? "avatar" : "mascot"; } catch (e) {}
if (on) {
try { if (typeof setGuidesPref === "function") setGuidesPref("keep"); else GUIDES = true; } catch (e) { try { GUIDES = true; } catch (e2) {} }
try { stage.style.touchAction = "none"; } catch (e) {}

try { if (typeof setPhotoStyle === "function" && typeof photoStyle !== "undefined" && photoStyle !== "orbs") setPhotoStyle("orbs", true); } catch (e) {}

try {






var __fromMain = false;
try { __fromMain = !currentPanelName; } catch (eFM) {}
var __noUserPhoto = false;
try { __noUserPhoto = !customMode && (typeof aiPicMode === "undefined" || !aiPicMode) && (!(typeof customPoseUrls !== "undefined" && customPoseUrls && customPoseUrls.length)); } catch (eNP) { __noUserPhoto = false; }
var __showingAvatar = false;
try { var __avSrc = String((typeof robot !== "undefined" && robot && robot.src) ? robot.src : ""); __showingAvatar = __avSrc.indexOf("avatar.jpg") >= 0; } catch (eSA) { __showingAvatar = false; }
if (__noUserPhoto && typeof enterAvatarDefault === "function" && (__fromMain || !__showingAvatar)) { if (!keepSession) enterAvatarDefault(); }
else if (!MORPHS || !MORPHS.length) resetMorphs();
else renderMorphs();
} catch (e) { try { if (!MORPHS || !MORPHS.length) resetMorphs(); else renderMorphs(); } catch (e2) {} }
if (!opts.keepPanel) { try { showPanel("cal"); } catch (e) {} }
if (!keepSession) { try { selectedMorph = -1; markSelectedMorph(); setOpenMorph(-1); } catch (e) {} }
try { syncCalDock(); } catch (e) {}
setTimeout(function () { try { syncCalDock(); } catch (e2) {} }, 250);
} else {

try { if (typeof hideLipArrow === "function") hideLipArrow(); } catch (e) {}
try { if (typeof setPhotoStyle === "function" && typeof photoStyle !== "undefined" && photoStyle !== "glow") setPhotoStyle("glow", true); } catch (e) {}




try {
var __mFromMain = false;
try { __mFromMain = !currentPanelName; } catch (eMM) {}
var __mCustom = false;
try { __mCustom = !!customMode; } catch (eMC) {}
if (__mFromMain && !__mCustom && typeof MASCOT_IMAGES !== "undefined" && MASCOT_IMAGES && MASCOT_IMAGES.length) {
var __cur = "";
try { __cur = String((typeof robot !== "undefined" && robot && robot.src) ? robot.src : ""); } catch (eCS) {}
var __isM = false;
try { for (var __mi = 0; __mi < MASCOT_IMAGES.length; __mi++) { if (__cur.indexOf(MASCOT_IMAGES[__mi]) >= 0) { __isM = true; break; } } } catch (eIM) {}
if (!__isM && typeof showMascot === "function") {
var __mid = 0;
try { __mid = (typeof mascotIdx === "number" && mascotIdx >= 0) ? mascotIdx : 0; } catch (eMI) {}
try { showMascot(__mid); } catch (eSM) {}
}
}
} catch (eMX) {}
if (!opts.keepPanel) {
try { if (typeof setGuidesPref === "function") setGuidesPref("keep"); else { GUIDES = true; } } catch (e) { try { GUIDES = true; } catch (e2) {} }
} else {
try { if (typeof setGuidesPref === "function") setGuidesPref("remove"); else { GUIDES = false; guidesHiddenForTake = false; } } catch (e) { try { GUIDES = false; } catch (e2) {} try { guidesHiddenForTake = false; } catch (e3) {} }
}
try { stage.style.touchAction = "none"; } catch (e) {}
try { selectedMorph = -1; markSelectedMorph(); setOpenMorph(-1); } catch (e) {}
if (!opts.keepPanel) {
try { showPanel("cal"); } catch (e) {}
try { syncCalDock(); } catch (e2) {}
setTimeout(function () { try { syncCalDock(); } catch (e3) {} }, 250);
}
}
try { if (typeof geminiDemoOrder === "function") geminiDemoOrder(); } catch (eDO) {}
try { syncModeToggle(); } catch (e) {}
}

function parkOffset() {
var off = 12;
try {
var st = document.getElementById("stage");
if (st && window.getComputedStyle(st).position === "sticky") off = st.getBoundingClientRect().height + 12;
try {
var dockedMini = false;
try { dockedMini = window.matchMedia("(max-width:899px)").matches && (document.body.classList.contains("calibrating") || document.body.classList.contains("mini-pin") || document.body.classList.contains("chatting")); } catch (eDM) {}
if (dockedMini) {
try { var tH = parseFloat(getComputedStyle(document.body).getPropertyValue("--titleH")) || 0; if (tH > 0) off += tH; } catch (eTH) {}
}
} catch (eDO) {}
if ((document.body.classList.contains("calibrating") || document.body.classList.contains("mini-pin") || document.body.classList.contains("chatting")) && window.matchMedia("(max-width:899px)").matches) {
var ba = document.getElementById("btnArray");
if (ba) off += ba.getBoundingClientRect().height + 12;
}
} catch (e) {}
return off;
}

function parkOnPanel(el, keepFocus) {
if (!el) return;
var park = function () {
try {
if (!keepFocus && document.activeElement && document.activeElement.blur) document.activeElement.blur();
var off = 12;
try { off = parkOffset(); } catch (eO) {}
var top = el.getBoundingClientRect().top + window.scrollY;
window.scrollTo({ top: Math.max(0, top - off), behavior: "auto" });
} catch (e) {}
};
try { requestAnimationFrame(park); } catch (e) { park(); }
setTimeout(park, 200);
}

function syncCalDock() {
try {
var st = document.getElementById("stage"), panel = document.getElementById("calPanel");
if (!st) return;
var h = st.getBoundingClientRect().height;
try {
var ba0 = document.getElementById("btnArray");
if (h > 0 && ba0) {
document.body.style.setProperty("--stageH", Math.round(h) + "px");
try { var bh0 = ba0.getBoundingClientRect().height; if (bh0 > 0) document.body.style.setProperty("--btnH", Math.round(bh0) + "px"); } catch (eB0) {}
}
} catch (e2) {}
if (!panel || panel.hidden) return;
if (h > 0) panel.style.setProperty("--calDockTop", Math.round(h + 10) + "px");
try { if (typeof positionLipArrow === "function") positionLipArrow(); } catch (e3) {}
} catch (e) {}
}
function healParkedPanel() {
try {
if (!currentPanelName || !PANEL_IDS[currentPanelName]) return;
var panel = document.getElementById(PANEL_IDS[currentPanelName]);
if (!panel || panel.hidden) return;
try { if (typeof syncTitleH === "function") syncTitleH(); } catch (eT) {}
try { if (typeof refreshCanvasScale === "function") refreshCanvasScale(); } catch (eR) {}
try { if (typeof syncCalDock === "function") syncCalDock(); } catch (eC) {}
var st = document.getElementById("stage");
if (!st || window.getComputedStyle(st).position !== "sticky") return;
var mobile = false;
try { mobile = window.matchMedia("(max-width:899px)").matches; } catch (eM) { mobile = true; }
if (!mobile) return;
var sr = st.getBoundingClientRect();
if (!sr || sr.width < 10) return;
var hr = panel.getBoundingClientRect();
var dockBottom = sr.bottom + 8;
try {
var btnBar = document.getElementById("btnArray");
if (btnBar) { var br = btnBar.getBoundingClientRect(); if (br.height > 0 && br.top < sr.bottom + 400) dockBottom = Math.max(sr.bottom, br.bottom) + 8; }
} catch (eB) {}
if (hr.top < dockBottom - 4) { try { if (typeof parkOnPanel === "function") parkOnPanel(panel, true); } catch (eP) {} }
} catch (e) {}
}
try { window.addEventListener("load", function () { try { healParkedPanel(); } catch (e) {} }); } catch (e) {}
try { if (document.fonts && document.fonts.ready && document.fonts.ready.then) document.fonts.ready.then(function () { try { healParkedPanel(); } catch (e) {} }).catch(function () {}); } catch (e) {}
var calReparkT = 0;

function reparkOpenCard() {
try {
if (document.getElementById("calPanel").hidden) return;
if (typeof pointers !== "undefined" && pointers && Object.keys(pointers).length) return;
if (typeof previewUntil !== "undefined" && performance.now() < previewUntil) return;
if (typeof selectedMorph !== "number" || selectedMorph < 0) return;
var ci = cardIndexForMorph(selectedMorph);
if (ci < 0) return;
var card = document.getElementById("morphList").children[ci];
if (!card || card.classList.contains("closed")) return;
parkMorphCard(selectedMorph);
} catch (e) {}
}
window.addEventListener("resize", function () { syncCalDock(); try { clearTimeout(calReparkT); calReparkT = setTimeout(reparkOpenCard, 250); } catch (e) {} });
window.addEventListener("orientationchange", function () { setTimeout(syncCalDock, 150); try { clearTimeout(calReparkT); calReparkT = setTimeout(reparkOpenCard, 350); } catch (e) {} });

function collapseButtons() {
try {
document.body.classList.add("btns-collapsed");
try { var c0 = document.getElementById("btnCollapseBtn"); if (c0) c0.textContent = "▴ Show Editor Buttons"; } catch (e0) {}
} catch (e) {}
try { if (typeof syncCalDock === "function") syncCalDock(); } catch (e2) {}
try { clearTimeout(calReparkT); calReparkT = setTimeout(function () { try { if (typeof reparkOpenCard === "function") reparkOpenCard(); } catch (e3) {} }, 250); } catch (e4) {}
}
function collapseFlow() {
try {
document.body.classList.add("flow-collapsed");
try { var c0 = document.getElementById("flowCollapseBtn"); if (c0) c0.textContent = "▴ Show Flow Buttons"; } catch (e0) {}
} catch (e) {}
try { if (typeof syncCalDock === "function") syncCalDock(); } catch (e2) {}
try { clearTimeout(calReparkT); calReparkT = setTimeout(function () { try { if (typeof reparkOpenCard === "function") reparkOpenCard(); } catch (e3) {} }, 250); } catch (e4) {}
}
function flashCollapseBar() {
try {
if (!document.body.classList.contains("calibrating") && !document.body.classList.contains("mini-pin")) return;
var c = document.getElementById("btnCollapseBtn");
if (!c) return;
c.classList.remove("glow-white"); void c.offsetWidth; c.classList.add("glow-white");
setTimeout(function () { try { c.classList.remove("glow-white"); } catch (e) {} }, 2600);
} catch (e) {}
}
function flashFlowBar() {
try {
if (!document.body.classList.contains("calibrating")) return;
var c = document.getElementById("flowCollapseBtn");
if (!c) return;
c.classList.remove("glow-white"); void c.offsetWidth; c.classList.add("glow-white");
setTimeout(function () { try { c.classList.remove("glow-white"); } catch (e) {} }, 2600);
} catch (e) {}
}

(function () {
var c = document.getElementById("btnCollapseBtn");
if (!c) return;
c.addEventListener("click", function () {
var collapsed = false;
try { collapsed = document.body.classList.toggle("btns-collapsed"); } catch (e) {}
try { c.textContent = collapsed ? "▴ Show Editor Buttons" : "▾ Hide Editor Buttons"; } catch (e2) {}
try { if (typeof syncCalDock === "function") syncCalDock(); } catch (e3) {}
});
})();
(function () {
var t = document.getElementById("menuDropToggle"), b = document.getElementById("menuDropBody");
function syncMenu(open) {
try {
if (b) { if (typeof open === "undefined") open = !!b.hidden; b.hidden = !open; }
if (t) {
var isOpen = !b || !b.hidden;
try { t.setAttribute("aria-expanded", isOpen ? "true" : "false"); } catch (eA) {}
t.textContent = isOpen ? "☰ Menu ▴" : "☰ Menu ▾";
}
} catch (e) {}
}
if (t) t.addEventListener("click", function () { try { syncMenu(); } catch (e) {} });
var bk = document.getElementById("menuBackBtn");
if (bk) bk.addEventListener("click", function () { try { if (typeof goBack === "function") goBack(); else if (typeof panelsHome === "function") panelsHome(); } catch (e) {} });
try { syncMenuContext(); } catch (eC) {}
})();

[["chatMenuBtn", "chatToggleBtn"], ["singMenuBtn", "singBtn"], ["aiPicMenuBtn", "aiPicToggleBtn"], ["uploadMenuBtn", "uploadCustomBtn"]].forEach(function (pr) {
var mm = null;
try { mm = document.getElementById(pr[0]); } catch (e) { mm = null; }
if (!mm) return;
mm.addEventListener("click", function () { try { var t = document.getElementById(pr[1]); if (t) t.click(); } catch (e2) {} });
});

(function () {
var s = document.getElementById("singBtn"), sm = document.getElementById("singMenuBtn");
if (!s || !sm) return;
var syncS = function () { try {
var t = s.textContent;
if (menuTileLabel(sm) !== t) setMenuTileLabel(sm, t);
} catch (e) {} };
try { new MutationObserver(syncS).observe(s, { childList: true, characterData: true, subtree: true }); } catch (e) {}
try { syncS(); } catch (e) {}
})();



var MENU_TILE_IDS = ["avatarBtn", "mascotBtn", "chatMenuBtn", "singMenuBtn", "aiPicMenuBtn", "uploadMenuBtn", "downloadBtn", "aiVoiceToggleBtn"];




var MENU_ORDER_KEY = "menuTileOrderV1";
function loadMenuOrder() {
try {
var raw = null;
try { raw = window.localStorage.getItem(MENU_ORDER_KEY); } catch (eS) { raw = null; }
if (!raw) return MENU_TILE_IDS.slice();
var arr = JSON.parse(raw);
if (!arr || !arr.length || arr.length !== MENU_TILE_IDS.length) return MENU_TILE_IDS.slice();
for (var i = 0; i < MENU_TILE_IDS.length; i++) { if (arr.indexOf(MENU_TILE_IDS[i]) < 0) return MENU_TILE_IDS.slice(); }
return arr.slice();
} catch (e) { return MENU_TILE_IDS.slice(); }
}
function applyMenuOrder(order) {
try {
var body = document.getElementById("menuDropBody");
if (!body) return;
(order || MENU_TILE_IDS).forEach(function (id) {
var el = document.getElementById(id);
if (el && el.parentElement === body) body.appendChild(el);
});
var f = document.getElementById("finishBtn");
if (f && f.parentElement === body) body.appendChild(f);
} catch (e) {}
}
function saveMenuOrder() {
try {
var body = document.getElementById("menuDropBody");
if (!body) return;
var order = [];
var kids = body.children;
for (var i = 0; i < kids.length; i++) {
var k = kids[i];
if (k && k.id && MENU_TILE_IDS.indexOf(k.id) >= 0) order.push(k.id);
}
if (order.length === MENU_TILE_IDS.length) {
try { window.localStorage.setItem(MENU_ORDER_KEY, JSON.stringify(order)); } catch (eS) {}
}
} catch (e) {}
}
function startMenuDrag(e, tile) {
if (e.pointerType === "mouse" && e.button !== undefined && e.button !== 0) return;
if (e.cancelable) { try { e.preventDefault(); } catch (err) {} }
try { e.stopPropagation(); } catch (err2) {}
window._menuDrag = {
tile: tile, grid: tile.parentElement,
startX: e.clientX, startY: e.clientY,
active: false, placeholder: null, offX: 0, offY: 0
};
var move = function (ev) { menuDragMove(ev); };
var up = function (ev) {
try { window.removeEventListener("pointermove", move); } catch (eR) {}
try { window.removeEventListener("pointerup", up); } catch (eR2) {}
try { window.removeEventListener("pointercancel", up); } catch (eR3) {}
menuDragEnd(ev);
};
try {
window.addEventListener("pointermove", move);
window.addEventListener("pointerup", up);
window.addEventListener("pointercancel", up);
} catch (eA) {}
}
function menuDragMove(e) {
var st = window._menuDrag;
if (!st || !st.tile.isConnected) return;
if (!st.active) {
if (Math.hypot(e.clientX - st.startX, e.clientY - st.startY) < 8) return;
var r = st.tile.getBoundingClientRect();
st.offX = st.startX - r.left; st.offY = st.startY - r.top;
st.placeholder = document.createElement("div");
st.placeholder.className = "menu-drop-placeholder";
st.placeholder.style.minHeight = r.height + "px";
try { st.grid.insertBefore(st.placeholder, st.tile); } catch (eI) { return; }
st.tile.classList.add("menu-dragging");
st.tile.style.position = "fixed";
st.tile.style.left = (e.clientX - st.offX) + "px";
st.tile.style.top = (e.clientY - st.offY) + "px";
st.tile.style.width = r.width + "px";
st.tile.style.height = r.height + "px";
st.tile.style.margin = "0";
st.tile.style.pointerEvents = "none";
try { document.body.classList.add("menu-dragging"); } catch (eB) {}
st.active = true;
}
if (e.cancelable) { try { e.preventDefault(); } catch (err) {} }
st.tile.style.left = (e.clientX - st.offX) + "px";
st.tile.style.top = (e.clientY - st.offY) + "px";
var el = null;
try { el = document.elementFromPoint(e.clientX, e.clientY); } catch (eF) { el = null; }
var over = el && el.closest ? el.closest("#menuDropBody > button:not(.menu-dragging):not(#finishBtn)") : null;
if (over && st.grid.contains(over)) {
var r2 = over.getBoundingClientRect();
var after = e.clientX >= (r2.left + r2.width / 2);
try { st.grid.insertBefore(st.placeholder, after ? over.nextSibling : over); } catch (eM) {}
if (st.placeholder.nextSibling && st.placeholder.nextSibling.id === "finishBtn") {

}
} else {
var f = document.getElementById("finishBtn");
try { st.grid.insertBefore(st.placeholder, (f && f.parentElement === st.grid) ? f : null); } catch (eE) {}
}
}
function menuDragEnd() {
var st = window._menuDrag;
window._menuDrag = null;
try { document.body.classList.remove("menu-dragging"); } catch (eB) {}
if (!st || !st.active) return;
try {
if (st.placeholder && st.placeholder.parentElement === st.grid) st.grid.insertBefore(st.tile, st.placeholder);
} catch (eI) {}
try { st.tile.classList.remove("menu-dragging"); } catch (eC) {}
try { st.tile.style.cssText = ""; } catch (eS) {}
try { if (st.placeholder && st.placeholder.parentElement) st.placeholder.parentElement.removeChild(st.placeholder); } catch (eP) {}
try { st.tile.dataset.menuSuppressed = "1"; } catch (eD) {}
try { saveMenuOrder(); } catch (eSV) {}
}





function escTileHtml(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function titleTileWord(w) {
try {
if (w.length > 1 && w === w.toUpperCase()) return w;
return w.charAt(0).toUpperCase() + w.slice(1);
} catch (e) { return w; }
}
function formatTileLines(text) {
var t = String(text == null ? "" : text).replace(/⠿/g, "");
var m = null;
try { m = t.match(/^\s*([\u2190-\u2BFF\u2600-\u27BF\uFE00-\uFE0F\u{1F000}-\u{1FAFF}]+)\s*/u); } catch (e) { m = null; }
var lead = m ? m[1] : "";
var rest = m ? t.slice(m[0].length) : t;
var words = rest.trim().split(/\s+/).filter(Boolean).slice(0, 3);
if (!words.length) return [lead || "✨"];
return words.map(function (w, i) {
var c = titleTileWord(w);
return (i === 0 && lead ? lead + " " : "") + c;
});
}
function menuTileLabel(el) {
try { if (el.dataset && el.dataset.plainLabel) return el.dataset.plainLabel; } catch (e) {}
try { var lab = el.querySelector(".menu-label"); if (lab) return lab.textContent; } catch (e2) {}
try { return el.textContent; } catch (e3) { return ""; }
}
function setMenuTileLabel(idOrEl, text) {
try {
var el = typeof idOrEl === "string" ? document.getElementById(idOrEl) : idOrEl;
if (!el) return;
var lab = el.querySelector ? el.querySelector(".menu-label") : null;
if (!lab) {
lab = document.createElement("span");
lab.className = "menu-label";
while (el.firstChild) lab.appendChild(el.firstChild);
el.appendChild(lab);
}
var lines = formatTileLines(text);
lab.innerHTML = lines.map(escTileHtml).join("<br>");
try { el.dataset.plainLabel = String(text == null ? "" : text).trim().replace(/\s+/g, " "); } catch (eD) {}
} catch (e) {}
}
(function () {
try { applyMenuOrder(loadMenuOrder()); } catch (e) {}
var body = document.getElementById("menuDropBody");
if (!body) return;
body.addEventListener("click", function (ev) {
try {
var b = ev.target && ev.target.closest ? ev.target.closest("#menuDropBody > button") : null;
if (b && b.dataset && b.dataset.menuSuppressed) {
b.dataset.menuSuppressed = "";
ev.preventDefault();
ev.stopImmediatePropagation();
} else if (b && b.classList && b.classList.contains("selfHere")) {

ev.preventDefault();
ev.stopImmediatePropagation();
}
} catch (e) {}
}, true);
MENU_TILE_IDS.forEach(function (id) {
var tile = document.getElementById(id);
if (!tile) return;
try {
var ex = tile.querySelector(".menu-label");
var raw = (tile.dataset && tile.dataset.plainLabel) || (ex ? ex.textContent : tile.textContent);
raw = String(raw == null ? "" : raw).replace(/⠿/g, "");
setMenuTileLabel(tile, raw);
} catch (eW) {}
if (tile.querySelector(".menu-grip")) return;
var grip = document.createElement("span");
grip.className = "menu-grip";
grip.textContent = "⠿";
grip.title = "Drag to reorder";
grip.setAttribute("aria-hidden", "true");
grip.addEventListener("pointerdown", function (ev) { startMenuDrag(ev, tile); });
tile.appendChild(grip);
});
})();
function syncMenuContext() {
try {
var cur = "main";
try { if (typeof currentPanelName !== "undefined" && currentPanelName) cur = currentPanelName; } catch (eC) {}
var items = document.querySelectorAll("#menuDropBody [data-panels]");
for (var i = 0; i < items.length; i++) {
var list = (items[i].getAttribute("data-panels") || "").split(/\s+/);
items[i].hidden = list.indexOf(cur) < 0;
}
var bk = document.getElementById("menuBackBtn");
if (bk) bk.hidden = false;
try {
var nameEl = document.getElementById("menuCardName");
if (nameEl) {



var nm = "MENU";
try {
if (cur === "chat") {
var ce = document.getElementById("chatTitle");
nm = (ce && ce.textContent && ce.textContent.trim()) ? ce.textContent.trim().toUpperCase() : "CHAT";
} else if (cur === "cal") nm = "CALIBRATE PHOTO";
else if (cur === "aiPic") nm = "MAKE IMAGES";
else if (cur === "aiVoice") nm = "MAKE AI VOICE";
else if (cur === "stop") nm = "STOP MOTION";
else if (cur && cur !== "main") nm = String(cur).toUpperCase();
} catch (eH) {}
if (nameEl.textContent !== nm) nameEl.textContent = nm;
}
} catch (eN) {}
try {
var cmap = { chat: "chatMenuBtn", aiPic: "aiPicMenuBtn", aiVoice: "aiVoiceToggleBtn" };
for (var ck in cmap) { var ce = document.getElementById(cmap[ck]); if (ce) ce.classList.toggle("onCard", cur === ck); }
} catch (eA) {}
try {




var avDef = false, av = false;
try { avDef = (typeof avatarMode !== "undefined"); av = isAvatar(); } catch (eS) {}
var selfMap = { chat: "chatMenuBtn", aiPic: "aiPicMenuBtn", aiVoice: "aiVoiceToggleBtn" };
for (var sk in selfMap) {
var se = document.getElementById(selfMap[sk]);
if (!se) continue;
var self = (cur === sk);
try { se.classList.toggle("selfHere", self); se.setAttribute("aria-disabled", self ? "true" : "false"); } catch (eT) {}
}
var ab = document.getElementById("avatarBtn"), mb = document.getElementById("mascotBtn");
var abSelf = (cur === "cal" && avDef && av === true), mbSelf = (cur === "cal" && avDef && av === false);
if (ab) { try { ab.classList.toggle("selfHere", abSelf); ab.setAttribute("aria-disabled", abSelf ? "true" : "false"); } catch (eA2) {} }
if (mb) { try { mb.classList.toggle("selfHere", mbSelf); mb.setAttribute("aria-disabled", mbSelf ? "true" : "false"); } catch (eM2) {} }
} catch (eD) {}
} catch (e) {}
}
(function () {
var f = document.getElementById("flowCollapseBtn");
if (!f) return;
f.addEventListener("click", function () {
var collapsed = false;
try { collapsed = document.body.classList.toggle("flow-collapsed"); } catch (e) {}
try { f.textContent = collapsed ? "▴ Show Flow Buttons" : "▾ Hide Flow Buttons"; } catch (e2) {}
try { if (typeof syncCalDock === "function") syncCalDock(); } catch (e3) {}
});
})();

var aiPicMode = false, aiPicPending = false;

var photoNeedsPlay = false;

var modeTouched = false;
var modeBtnIds = ["mascotBtn", "avatarBtn", "mascotMainBtn", "avatarMainBtn"];
function touchMode() {
modeTouched = true;
modeBtnIds.forEach(function (id) { try { var el = document.getElementById(id); if (el) { el.classList.remove("nudge"); el.classList.remove("bootpulse"); } } catch (e) {} });
}
function pulseModeBoot() {
var ab = null, mb = null;
try { ab = document.getElementById("avatarMainBtn") || document.getElementById("avatarBtn"); mb = document.getElementById("mascotMainBtn") || document.getElementById("mascotBtn"); } catch (e) { return; }
var calm = false;
try { calm = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (e2) {}
if (ab) pulseOneBoot(ab);
if (mb && !calm) pulseOneBoot(mb);
}
function pulseOneBoot(ob) {
if (!ob) return;
try { ob.classList.remove("nudge"); } catch (e3) {}
try { ob.classList.remove("bootpulse"); void ob.offsetWidth; } catch (e4) {}
try { ob.classList.add("bootpulse"); } catch (e5) { return; }
var done = false;
var fin = function () { if (done) return; done = true; try { ob.classList.remove("bootpulse"); } catch (e6) {} };
try { ob.addEventListener("animationend", fin, { once: true }); } catch (e7) { try { ob.addEventListener("animationend", fin); } catch (e8) {} }
try { setTimeout(fin, 2600); } catch (e9) {}
}
function pulseAvatarBoot() { try { pulseModeBoot(); } catch (e) {} }
function nudgeModeSwitch() {
if (modeTouched) return;
modeBtnIds.forEach(function (id) { try { var el = document.getElementById(id); if (el) el.classList.add("nudge"); } catch (e) {} });
}
function syncTransportUI() {
var rb = document.getElementById("resetBtn"), sg = document.getElementById("singBtn");
if (!rb || !sg) return;
if (aiPicMode && typeof customMode !== "undefined" && customMode) {
rb.hidden = false;
rb.textContent = "🎤 Make AI Voice";
sg.textContent = "🖼️ New AI Image";
} else {

try {
var hasCustom = false;
try { hasCustom = !!((typeof customMode !== "undefined" && customMode) || (typeof customAudioUrl !== "undefined" && customAudioUrl)); } catch (eH) {}
rb.hidden = !hasCustom;
if (hasCustom && rb.textContent.indexOf("Back to Main") < 0) rb.textContent = "🤖 Back to Main";
} catch (e) { try { rb.hidden = true; } catch (e2) {} }
try { sg.textContent = "📻 Playlist Builder"; }
catch (e) { sg.textContent = "📻 Playlist Builder"; }
}
try { if (typeof syncCalDock === "function") syncCalDock(); } catch (e2) {}
try { if (typeof syncHint === "function" && typeof hintOff !== "undefined") syncHint(); } catch (e3) {}
}
function syncTrackUI() {

var btn = document.getElementById("addMusicBtn"), tn = document.getElementById("trackNote");
var markAudio = function () { try { var ba = document.getElementById("btnArray"); if (ba && btn) ba.classList.toggle("noAudio", !!btn.hidden); } catch (e0) {} };
if (!customMode) { if (btn) { btn.hidden = true; btn.classList.remove("nudge"); } if (tn) tn.hidden = true; markAudio(); return; }
var hasDevice = !!(customAudioUrl && song.getAttribute("src"));
if (btn) { btn.hidden = false; btn.textContent = hasDevice ? "🎵 Reupload Audio" : "🎵 Use Audio"; btn.classList.toggle("nudge", !!photoNeedsPlay); }
try {
var sab = document.getElementById("stopAudioBtn"), sao = document.getElementById("stopAudioOut");
if (sab) sab.textContent = hasDevice ? "🎵 Reupload Audio" : "🎵 Load Your Audio";
if (sao) sao.textContent = hasDevice ? customAudioName : ((typeof song !== "undefined" && song && song.getAttribute("src")) ? (typeof currentBundledLabel === "function" ? currentBundledLabel() : "bundled track") : "no track");
try {
var stp = document.getElementById("stopTrackPick");
if (stp && typeof BUNDLED_PLAYLIST !== "undefined") {
if (!stp.options.length || stp.options.length !== BUNDLED_PLAYLIST.length) {
stp.innerHTML = "";
for (var spi = 0; spi < BUNDLED_PLAYLIST.length; spi++) {
var sop = document.createElement("option");
sop.value = String(spi);
sop.textContent = (spi + 1) + ". " + BUNDLED_PLAYLIST[spi].title;
stp.appendChild(sop);
}
}
try {
var sci = -1;
try { sci = playlistIdxFor(currentBundledKind()); } catch (eK) { sci = -1; }
if (sci < 0) { try { sci = playlistIdxFor(song.getAttribute("src") || song.src || ""); } catch (eK2) {} }
if (sci < 0 && typeof playlistPos === "number") sci = playlistPos;
if (sci >= 0) stp.value = String(sci);
} catch (eSV) {}
if (!stp._wired) {
stp._wired = true;
stp.addEventListener("change", function () {
try {
var ci2 = parseInt(stp.value, 10);
if (isFinite(ci2) && typeof loadBundledTrackGlobal === "function") loadBundledTrackGlobal(ci2, true);
} catch (e) {}
try { if (typeof syncTrackBtn === "function") syncTrackBtn(); } catch (e3) {}
});
}
}
} catch (eSP) {}
} catch (eS) {}
try {
var pto = document.getElementById("picTrackOut");
if (pto) {
var hasAny = false;
try { hasAny = !!(customAudioUrl || (typeof song !== "undefined" && song && song.getAttribute("src"))); } catch (eH) {}
var nm = "";
try { nm = hasDevice ? customAudioName : ((typeof song !== "undefined" && song && song.getAttribute("src")) ? (typeof currentBundledLabel === "function" ? currentBundledLabel() : "bundled track") : "no track loaded yet — tap 🎵 Upload Audio"); } catch (eN) { nm = "no track loaded yet"; }
pto.textContent = nm;
}
} catch (eP) {}
try {
var vto = document.getElementById("voiceTrackOut");
if (vto) {
var vHasAny = false;
try { vHasAny = !!(customAudioUrl || (typeof song !== "undefined" && song && song.getAttribute("src"))); } catch (eVH) {}
var vnm = "";
try { vnm = hasDevice ? customAudioName : ((typeof song !== "undefined" && song && song.getAttribute("src")) ? (typeof currentBundledLabel === "function" ? currentBundledLabel() : "bundled track") : "no track loaded yet — tap 🎵 Upload Audio"); } catch (eVN) { vnm = "no track loaded yet"; }
vto.textContent = vnm;
}
} catch (eVP) {}
try { if (typeof hideVoicePop === "function") hideVoicePop(); } catch (eVPH) {}
if (tn) {
if (hasDevice || song.getAttribute("src")) tn.hidden = true;
else {
tn.hidden = false;
tn.textContent = "🎵 No music loaded — tap 🎵 Use Audio and pick a file from your device.";
}
}
try { if (typeof syncCalDock === "function") syncCalDock(); } catch (e2) {}
try { if (typeof syncHint === "function" && typeof hintOff !== "undefined") syncHint(); } catch (e3) {}
try { if (typeof syncTrackBtn === "function") syncTrackBtn(); } catch (eT) {}
markAudio();
}
syncTrackUI();

var lastPlayAttemptT = 0;
function playSong() {
try { lastPlayAttemptT = Date.now(); } catch (eT) {}
try { if (typeof ensureGraph === "function") ensureGraph(); } catch (eG) {}
try { if (typeof actx !== "undefined" && actx && actx.state === "suspended") { var rPx = actx.resume(); if (rPx && rPx.catch) rPx.catch(function () {}); } } catch (eAR) {}
if (typeof actx === "undefined" || !actx) { try { note("🔇 The audio engine wouldn't start here — try another browser."); } catch (eN) {} return false; }
try { if (actx.state === "suspended") actx.resume(); } catch (eR) {}
var pr = null;
try { pr = song.play(); }
catch (err) { try { if (typeof notePlayFailure === "function") notePlayFailure(err); } catch (e2) {} return false; }
try { if (pr && pr.catch) pr.catch(function (err) { try { if (typeof notePlayFailure === "function") notePlayFailure(err); } catch (e3) {} }); } catch (e4) {}
return true;
}
function trackHasAir() {
try {
if (typeof customAudioUrl !== "undefined" && customAudioUrl) return true;
if (typeof bundledFallbackUrl !== "undefined" && bundledFallbackUrl) return true;
if (typeof song !== "undefined" && song) {
try { if (song.getAttribute("src")) return true; } catch (eA) {}



try { if (song.currentSrc && song.networkState !== 0) return true; } catch (eC) {}
}
} catch (e) {}
return false;
}
function isTrackHidden(e) {
try {
if (!e || e.user || e.isTrimmedClip) return false;
if (typeof showBuiltIns !== "undefined" && showBuiltIns) return false;
return true;
} catch (e2) {}
return false;
}
function nextVisibleIdx(from) {
try {
if (typeof BUNDLED_PLAYLIST === "undefined" || !BUNDLED_PLAYLIST.length) return -1;
for (var k = 1; k <= BUNDLED_PLAYLIST.length; k++) {
var j = (from + k) % BUNDLED_PLAYLIST.length;
try { if (!isTrackHidden(BUNDLED_PLAYLIST[j])) return j; } catch (eJ) {}
}
} catch (e) {}
return -1;
}
var trackDisplayOrder = null;
function freshShuffleIdents() {
try {
if (typeof BUNDLED_PLAYLIST === "undefined" || !BUNDLED_PLAYLIST.length) return [];
var ids = [];
for (var i = 0; i < BUNDLED_PLAYLIST.length; i++) {
var id = "";
try { id = (typeof trackStableIdFor === "function") ? trackStableIdFor(BUNDLED_PLAYLIST[i]) : ""; } catch (eI) { id = ""; }
if (!id) id = "#" + i;
ids.push(id);
}
for (var j = ids.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)); var t = ids[j]; ids[j] = ids[r]; ids[r] = t; }
return ids;
} catch (e) { return []; }
}
function displayOrderIndices() {
try {
if (typeof BUNDLED_PLAYLIST === "undefined" || !BUNDLED_PLAYLIST.length) return [];
var n = BUNDLED_PLAYLIST.length, i, id;
var shOn = false;
try { shOn = (typeof isShuffleEnabled !== "undefined") && !!isShuffleEnabled; } catch (eS) { shOn = false; }
if (shOn && !trackDisplayOrder) trackDisplayOrder = freshShuffleIdents();
if (!trackDisplayOrder) { var c = []; for (i = 0; i < n; i++) c.push(i); return c; }
var buckets = {};
for (i = 0; i < n; i++) {
try { id = (typeof trackStableIdFor === "function") ? trackStableIdFor(BUNDLED_PLAYLIST[i]) : ""; } catch (eI2) { id = ""; }
if (!id) id = "#" + i;
if (!buckets[id]) buckets[id] = [];
buckets[id].push(i);
}
var out = [], seen = {};
for (var k = 0; k < trackDisplayOrder.length; k++) {
var q = buckets[trackDisplayOrder[k]];
if (q && q.length) { var ix = q.shift(); if (!seen[ix]) { seen[ix] = true; out.push(ix); } }
}
for (i = 0; i < n; i++) { if (!seen[i]) out.push(i); }
return out;
} catch (e) { try { var f = []; for (var m = 0; m < BUNDLED_PLAYLIST.length; m++) f.push(m); return f; } catch (e2) { return []; } }
}
function displayVisibleIndices() {
try {
var all = displayOrderIndices(), out = [];
for (var i = 0; i < all.length; i++) {
var skip = false;
try { if (typeof isTrackHidden === "function" && BUNDLED_PLAYLIST[all[i]] && isTrackHidden(BUNDLED_PLAYLIST[all[i]])) skip = true; } catch (eH) {}
if (!skip) out.push(all[i]);
}
return out;
} catch (e) { return []; }
}
function applyShuffleOrder(on) {
try { trackDisplayOrder = on ? freshShuffleIdents() : null; } catch (e) {}
try { if (typeof renderTrackPopList === "function") renderTrackPopList(); } catch (eR) {}
}




function toggleTrackPlay(opts) {
try {
var anchor = (opts && opts.anchor) || null;
try { if (typeof hideVoicePop === "function") hideVoicePop(); } catch (eV) {}


try {
if (typeof song !== "undefined" && song && !song.paused) { try { song.pause(); } catch (eS) {} }
} catch (eP) {}
try { showTrackPop(anchor); } catch (eSP) {}
return "ask";
} catch (e) { return "error"; }
}
function positionTrackBtn() {
try {
var b = document.getElementById("trackToggleBtn"), st = document.getElementById("stage");
if (!b || b.hidden || !st) return;
var r = st.getBoundingClientRect();
if (!r || r.width < 10) return;
var s = 44, m = 10;
var x = r.right - s - m, y = r.top + m;
x = Math.min(window.innerWidth - s - 4, Math.max(4, x));
y = Math.min(window.innerHeight - s - 4, Math.max(4, y));
b.style.left = Math.round(x) + "px";
b.style.top = Math.round(y) + "px";
} catch (e) {}
}
function syncTrackBtn() {
try {
var b = document.getElementById("trackToggleBtn");
if (!b) return;
b.hidden = false;
var hasAir = false, playing = false;
try { hasAir = trackHasAir(); playing = hasAir && typeof song !== "undefined" && song && !song.paused; } catch (eP) {}

b.textContent = playing ? "⏸" : (hasAir ? "▶" : "⏏");
b.classList.toggle("playing", playing);
b.title = !hasAir ? "No track — tap to choose music" : (playing ? "Tap to choose: pause or upload new" : "Tap to choose: play current or upload new");
try { b.setAttribute("aria-label", b.title); } catch (eA) {}
positionTrackBtn();
} catch (e) {}
}
var trackPopTimer = 0;
var trackPopAnchor = null;



function positionTrackPop(anchor) {
try {
var p = document.getElementById("trackPop");
if (!p || p.hidden) return;
try { p.style.top = ""; p.style.right = ""; p.style.left = ""; p.style.bottom = ""; } catch (eC) {}
} catch (e) {}
}


var pickedTrackIdx = 0;
function fmtTrackDur(d) {
try {
d = +d;
if (!isFinite(d) || d <= 0) return "–:–";
var tot = Math.ceil(d), m = Math.floor(tot / 60), s = tot - m * 60;
return m + ":" + (s < 10 ? "0" : "") + s;
} catch (e) { return "–:–"; }
}
function currentTrackIdx() {
try {
var ci = -1;
try { ci = playlistIdxFor(currentBundledKind()); } catch (eK) { ci = -1; }
if (ci < 0) { try { ci = playlistIdxFor(song.getAttribute("src") || song.src || ""); } catch (eK2) {} }
if (ci < 0 && typeof playlistPos === "number") ci = playlistPos;
try {
if (typeof playlistPos === "number" && typeof BUNDLED_PLAYLIST !== "undefined" && BUNDLED_PLAYLIST[playlistPos] && BUNDLED_PLAYLIST[playlistPos].src) {
var pc = "";
try { pc = song.getAttribute("src") || song.src || ""; } catch (ePC) { pc = ""; }
if (pc && pc === BUNDLED_PLAYLIST[playlistPos].src) ci = playlistPos;
}
} catch (ePP) {}
return ci;
} catch (e) { return -1; }
}
function trackEntryDur(i) {
try {
var e = BUNDLED_PLAYLIST[i];
if (e && e.dur && isFinite(+e.dur) && +e.dur > 0) return +e.dur;
if (typeof song !== "undefined" && song && song.duration && isFinite(song.duration) && song.duration > 0) {
var cur = "";
try { cur = song.getAttribute("src") || song.src || ""; } catch (eC) {}
try { if (e && e.src && cur === e.src) return song.duration; } catch (eM) {}
}
} catch (e) {}
return 0;
}
function trackExplicitOn(e) {
try {
if (e && e.user) {
if (e.key) { try { var m = JSON.parse(localStorage.getItem("sinfinite.explicit.v1") || "{}") || {}; if (m && m[e.key]) return true; } catch (eJ) {} }
return !!e.explicit;
}
} catch (e2) {}
return true;
}
function toggleTrackExplicit(key) {
try {
if (!key) return;
var map = {};
try { map = JSON.parse(localStorage.getItem("sinfinite.explicit.v1") || "{}") || {}; } catch (eJ) {}
try { map[key] = !map[key]; } catch (eM) { return; }
try { localStorage.setItem("sinfinite.explicit.v1", JSON.stringify(map)); } catch (eS) {}
try { if (typeof userEntryForKey === "function" && typeof BUNDLED_PLAYLIST !== "undefined") { var i = userEntryForKey(key); if (i >= 0 && BUNDLED_PLAYLIST[i]) BUNDLED_PLAYLIST[i].explicit = !!map[key]; } } catch (eE) {}
try { if (typeof renderTrackPopList === "function") renderTrackPopList(); } catch (eR) {}
} catch (e) {}
}
function renderTrackPopList() {
try {
var list = document.getElementById("trackPopList");
if (!list || typeof BUNDLED_PLAYLIST === "undefined") return false;
if (list.hidden) return false;
var ci = currentTrackIdx();
list.innerHTML = "";
var dispOrder = [];
try { dispOrder = (typeof displayOrderIndices === "function") ? displayOrderIndices() : []; } catch (eDO) { dispOrder = []; }
if (!dispOrder.length) { try { for (var di = 0; di < BUNDLED_PLAYLIST.length; di++) dispOrder.push(di); } catch (eDI) {} }
for (var oi = 0; oi < dispOrder.length; oi++) {
(function (idx) {
var e = BUNDLED_PLAYLIST[idx];
try { if (typeof isTrackHidden === "function" && isTrackHidden(e)) return; } catch (eH) {}
var row = document.createElement("div");
row.className = "trow" + (idx === ci ? " active" : "") + (e && e.user ? " custom" : "");
row.setAttribute("role", "option");
try { row.setAttribute("aria-selected", idx === ci ? "true" : "false"); } catch (eA) {}
var num = document.createElement("span");
num.className = "tnum";
num.textContent = ((idx + 1) < 10 ? "0" : "") + (idx + 1);
row.appendChild(num);
if (e && e.user) {
var pill = document.createElement("span");
pill.className = "tuser";
pill.textContent = "USER";
row.appendChild(pill);
}
if (e && e.isTrimmedClip) {
var cutp = document.createElement("span");
cutp.className = "tuser";
cutp.textContent = "CUT";
row.appendChild(cutp);
}
var eq = document.createElement("span");
eq.className = "eq";
eq.setAttribute("aria-hidden", "true");
for (var b = 0; b < 3; b++) { var bar = document.createElement("i"); eq.appendChild(bar); }
row.appendChild(eq);
var title = document.createElement("span");
title.className = "ttitle";
title.textContent = (e && e.title) || ("Track " + (idx + 1));
try { title.title = title.textContent; } catch (eT) {}
row.appendChild(title);
var exIsUser = !!(e && e.user && e.key);
var ex = document.createElement(exIsUser ? "button" : "span");
if (exIsUser) {
ex.type = "button";
var exOn = false;
try { exOn = (typeof trackExplicitOn === "function") ? trackExplicitOn(e) : false; } catch (eEO) {}
ex.className = "texplicit can-toggle" + (exOn ? "" : " off");
try { ex.setAttribute("aria-pressed", exOn ? "true" : "false"); } catch (eAP) {}
(function (k) { try { ex.addEventListener("click", function (ev) { try { ev.stopPropagation(); } catch (eS) {} try { if (typeof toggleTrackExplicit === "function") toggleTrackExplicit(k); } catch (eT) {} }); } catch (eL) {} })(e.key);
} else {
ex.className = "texplicit";
}
ex.textContent = "E";
try { ex.title = exIsUser ? "Toggle explicit tag" : "Explicit"; } catch (eX) {}
row.appendChild(ex);
var dur = document.createElement("span");
dur.className = "tdur";
dur.textContent = fmtTrackDur(trackEntryDur(idx));
row.appendChild(dur);
var qbtn = document.createElement("button");
qbtn.className = "tqueue";
qbtn.type = "button";
qbtn.textContent = "+ Queue";
qbtn.title = "Queue this track to play next";
try { qbtn.setAttribute("aria-label", "Queue " + ((e && e.title) || ("track " + (idx + 1)))); } catch (eA3) {}
qbtn.addEventListener("click", function (ev) { try { ev.stopPropagation(); } catch (eS) {} try { if (typeof trackQueue !== "undefined" && idx >= 0 && idx < BUNDLED_PLAYLIST.length) { trackQueue.push(idx); if (trackQueue.length > 24) trackQueue = trackQueue.slice(-24); try { if (typeof savePlaylistState === "function") savePlaylistState(); } catch (eSV) {} try { note("Queued #" + (idx + 1) + " " + BUNDLED_PLAYLIST[idx].title + " — plays next."); } catch (eN) {} } } catch (eQ) {} });
row.appendChild(qbtn);
var trim = document.createElement("button");
trim.className = "track-trim-pip";
trim.type = "button";
trim.textContent = "✂️ Trim";
trim.title = "Trim this track in the waveform trimmer";
try { trim.setAttribute("aria-label", "Trim " + ((e && e.title) || ("track " + (idx + 1)))); } catch (eA2) {}
trim.addEventListener("click", function (ev) { try { ev.stopPropagation(); } catch (eS) {} try { if (typeof unlockPreviewAudio === "function") unlockPreviewAudio(song); } catch (eUA) {} try { if (typeof song !== "undefined" && song) song._seekEpoch = ((+song._seekEpoch) || 0) + 1; } catch (eEP) {} try { if (typeof loadBundledTrackGlobal === "function") loadBundledTrackGlobal(idx, false); } catch (eL) {} try { if (typeof openClipTrimmerFor === "function") openClipTrimmerFor(BUNDLED_PLAYLIST[idx].src, (BUNDLED_PLAYLIST[idx] && BUNDLED_PLAYLIST[idx].title) || ("Track " + (idx + 1))); else if (typeof openClipTrimmer === "function") openClipTrimmer("global"); } catch (eO) {} });
row.appendChild(trim);
if (e && e.isTrimmedClip) {
var xc = document.createElement("button");
xc.className = "tx";
xc.type = "button";
xc.textContent = "×";
xc.title = "Remove this trimmed cut";
try { xc.setAttribute("aria-label", "Remove " + ((e && e.title) || "trimmed cut")); } catch (eAC) {}
xc.addEventListener("click", function (ev) { try { ev.stopPropagation(); } catch (eS) {} try { if (typeof removeTrimClipEntry === "function") removeTrimClipEntry(e.key); } catch (eD) {} });
row.appendChild(xc);
} else if (e && e.user) {
var x = document.createElement("button");
x.className = "tx";
x.type = "button";
x.textContent = "×";
x.title = "Remove this track from this device";
x.setAttribute("aria-label", "Remove " + ((e && e.title) || "track"));
x.addEventListener("click", function (ev) {
try { ev.stopPropagation(); } catch (eS) {}
try {
if (e.isTempUpload && typeof clearTempUploadTrack === "function") {
var wasCur = false;
try { wasCur = !!((typeof song !== "undefined" && song) && (song.getAttribute("src") === e.src || song.src === e.src || (typeof customAudioUrl !== "undefined" && customAudioUrl === e.src))); } catch (eW) {}
if (clearTempUploadTrack()) {
try { if (typeof savePlaylistState === "function") savePlaylistState(); } catch (eP) {}
if (wasCur) { try { if (typeof loadBundledTrackGlobal === "function") loadBundledTrackGlobal(playlistPos || 0, false); } catch (eL) {} }
else { try { if (typeof syncTrackUI === "function") syncTrackUI(); } catch (eU) {} }
try { if (typeof renderTrackPopList === "function") renderTrackPopList(); } catch (eR) {}
try { note("Removed the upload."); } catch (eN) {}
}
} else if (typeof deleteUserTrack === "function") deleteUserTrack(e.key);
} catch (eD) {}
});
row.appendChild(x);
}
row.addEventListener("click", function () {
try { pickedTrackIdx = idx; } catch (eP) {}
try { if (typeof loadBundledTrackGlobal === "function") loadBundledTrackGlobal(idx, true); } catch (eL) {}
try { renderTrackPopList(); } catch (eR) {}
try { if (typeof syncTrackBtn === "function") syncTrackBtn(); } catch (eB) {}
});
list.appendChild(row);
})(dispOrder[oi]);
}
try { list.classList.toggle("paused", !!(typeof song !== "undefined" && song && song.paused)); } catch (eP2) {}
return true;
} catch (e) { return false; }
}
var bundledProbeRunning = false;
function probeBundledDurs() {
try {
if (bundledProbeRunning) return false;
if (typeof BUNDLED_PLAYLIST === "undefined") return false;
var pending = [];
for (var i = 0; i < BUNDLED_PLAYLIST.length; i++) { try { var en = BUNDLED_PLAYLIST[i]; if (en && !en.user && !(+en.dur > 0) && en.src) pending.push(i); } catch (eP) {} }
if (!pending.length) return true;
bundledProbeRunning = true;
var step = function () {
try {
if (!pending.length) { bundledProbeRunning = false; return; }
var ix = pending.shift(), src = "";
try { src = BUNDLED_PLAYLIST[ix].src; } catch (eS) { src = ""; }
if (!src) { step(); return; }
var a = new Audio(), done = false;
var fin = function () { if (done) return; done = true; try { a.src = ""; } catch (eX) {} try { step(); } catch (eN) {} };
var blobTried = false;
var probeSrcViaBlob = function () {
try {
if (blobTried) { fin(); return; }
blobTried = true;
if (typeof fetch !== "function") { fin(); return; }
fetch(src).then(function (r) { return r.blob(); }).then(function (bl) {
try {
if (done) return;
var u = "";
try { u = URL.createObjectURL(bl); } catch (eU) { fin(); return; }
var b2 = new Audio(), d2 = false;
var fin2 = function () { if (d2) return; d2 = true; try { URL.revokeObjectURL(u); } catch (eR) {} fin(); };
try { b2.preload = "metadata"; } catch (eM2) {}
b2.onloadedmetadata = function () { try { if (!done && b2.duration && isFinite(b2.duration) && b2.duration > 0 && BUNDLED_PLAYLIST[ix] && !(+BUNDLED_PLAYLIST[ix].dur > 0)) { BUNDLED_PLAYLIST[ix].dur = b2.duration; try { var l = document.getElementById("trackPopList"); if (l && !l.hidden && !document.getElementById("trackPop").hidden) renderTrackPopList(); } catch (eR) {} } } catch (eD2) {} fin2(); };
b2.onerror = function () { fin2(); };
try { setTimeout(fin2, 10000); } catch (eT2) {}
try { b2.src = u; } catch (eS3) { fin2(); }
} catch (eB2) { fin(); }
}).catch(function () { fin(); });
} catch (eB) { fin(); }
};
try { a.preload = "metadata"; } catch (eM) {}
try {
a.onloadedmetadata = function () { try { if (a.duration && isFinite(a.duration) && a.duration > 0 && BUNDLED_PLAYLIST[ix] && !(+BUNDLED_PLAYLIST[ix].dur > 0)) { BUNDLED_PLAYLIST[ix].dur = a.duration; try { var l = document.getElementById("trackPopList"); if (l && !l.hidden && !document.getElementById("trackPop").hidden) renderTrackPopList(); } catch (eR) {} } } catch (eD) {} fin(); };
a.onerror = function () { fin(); };
} catch (eW) {}
try { setTimeout(fin, 10000); } catch (eT) {}
try { a.src = src; } catch (eS2) { fin(); }
} catch (e) { try { bundledProbeRunning = false; } catch (e2) {} }
};
step();
return true;
} catch (e) { return false; }
}
function showTrackPop(anchor) {
try {
var p = document.getElementById("trackPop");
if (!p) return;
var playing = false, has = false;
try { playing = (typeof song !== "undefined" && song && !song.paused); } catch (eP) {}
try { has = trackHasAir(); } catch (eH) {}
try {
var playB = document.getElementById("trackPopPlay");
try {
var ci0 = currentTrackIdx();
if (ci0 >= 0) { try { pickedTrackIdx = ci0; } catch (eP0) {} }
try { renderTrackPopList(); } catch (eR0) {}
try { if (typeof probeBundledDurs === "function") probeBundledDurs(); } catch (ePB) {}
var ab = document.getElementById("trackPopAuto");
if (ab) { try { ab.checked = !!trackAutoAdvance; } catch (eA) {} }
var bbi = document.getElementById("builtInToggle");
if (bbi) { try { bbi.checked = (typeof showBuiltIns === "undefined") ? true : !!showBuiltIns; } catch (eB2) {} }
} catch (eAlt) {}
if (playB) { playB.textContent = playing ? "⏸ Pause" : "▶ Preview"; playB.disabled = false; }
} catch (eL) {}
try { trackPopAnchor = anchor || null; } catch (eA) {}
p.hidden = false;
positionTrackPop(anchor);
try { if (trackPopTimer) clearTimeout(trackPopTimer); } catch (e) {}
try { trackPopTimer = 0; } catch (e2) {}
} catch (e3) {}
}
function hideTrackPop() {
try { var p = document.getElementById("trackPop"); if (p) p.hidden = true; } catch (e) {}
try { if (trackPopTimer) clearTimeout(trackPopTimer); } catch (e2) {}
try { trackPopTimer = 0; } catch (e3) {}
}
(function () {
var b = document.getElementById("trackToggleBtn");
if (b) b.addEventListener("click", function (e) {
try { e.stopPropagation(); } catch (e2) {}
try { if (typeof toggleTrackPlay === "function") toggleTrackPlay({ anchor: b }); } catch (e3) {}
try { syncTrackBtn(); } catch (e4) {}
});

var p = document.getElementById("trackPop");
if (p) {
function loadBundledTrack(which, autoplay) {
try { if (typeof loadBundledTrackGlobal === "function") return loadBundledTrackGlobal(which, autoplay); } catch (eG) {}
try {
try { if (typeof customAudioUrl !== "undefined" && customAudioUrl) customAudioUrl = releaseUrl(customAudioUrl); } catch (eU) {}
try { customAudioName = ""; } catch (eN) {}
try { bundledFallbackTried = false; } catch (eF) {}
try { bundledFallbackKind = null; } catch (eFK) {}
var src = BUNDLED_PRIMARY_SRC;
try {
if (typeof which === "number" && isFinite(which) && typeof BUNDLED_PLAYLIST !== "undefined" && BUNDLED_PLAYLIST[which]) src = BUNDLED_PLAYLIST[which].src;
else if (which === "crazy" && typeof BUNDLED_ALT_SRC !== "undefined") src = BUNDLED_ALT_SRC;
} catch (eS) {}
try { if (typeof BUNDLED_PRIMARY_SRC === "undefined") src = ((window.SINFINITE_BASE||"")+"src/assets/audio/fill_in_the_blank_Mastered.mp3"); } catch (eS2) {}
song.src = src;
try { song.load(); } catch (eL) {}
try { if (typeof syncTrackUI === "function") syncTrackUI(); } catch (eT) {}
try { if (typeof syncTransportUI === "function") syncTransportUI(); } catch (eT2) {}
try { if (typeof syncTrackBtn === "function") syncTrackBtn(); } catch (eT3) {}
if (autoplay !== false) { try { if (typeof playSong === "function") playSong(); } catch (eP) {} }
} catch (e) {}
}
function loadHostedTrack(autoplay) {
try {
var a = autoplay;
var w = "primary";
if (typeof autoplay === "string") { w = autoplay; a = true; }
if (typeof loadBundledTrack === "function") loadBundledTrack(w, a === undefined ? true : a);
} catch (e) {}
}
var tpp = document.getElementById("trackPopPlay");
if (tpp) tpp.addEventListener("click", function (ev) {
try { ev.stopPropagation(); } catch (e) {}
var playing = false, has = false;
try { playing = (typeof song !== "undefined" && song && !song.paused); } catch (eP2) {}
try { has = (typeof trackHasAir === "function") ? trackHasAir() : false; } catch (eH2) {}
if (playing) { try { song.pause(); } catch (eS) {} }
else if (has) { try { if (typeof playSong === "function") playSong(); } catch (eP) {} }
else { try { if (typeof showBuiltIns !== "undefined" && !showBuiltIns && typeof displayVisibleIndices === "function") { var dv0 = displayVisibleIndices(); var vi0 = dv0.length ? dv0[0] : -1; if (vi0 >= 0) { try { if (typeof loadBundledTrackGlobal === "function") loadBundledTrackGlobal(vi0, true); } catch (eL0) {} } else { try { if (typeof note === "function") note("Built-ins are off and no uploaded tracks yet — tap + Add Audio first."); } catch (eN0) {} } } else loadHostedTrack(true); } catch (e3) {} }
try { if (typeof syncTrackBtn === "function") syncTrackBtn(); } catch (e4) {}
});
var tmu = document.getElementById("trackPopUp");
if (tmu) tmu.addEventListener("click", function (ev) { try { ev.stopPropagation(); } catch (e) {} try { if (typeof customAudioInput !== "undefined" && customAudioInput) customAudioInput.click(); } catch (e3) {} });
try {
var dzCard = document.getElementById("trackPop"), dzList2 = document.getElementById("trackPopList");
[dzCard, dzList2].forEach(function (dz) {
try {
if (!dz || dz._dzWired) return;
dz._dzWired = true;
dz._dzDepth = 0;
var dzGlow = function () { try { var l = document.getElementById("trackPopList"); if (l) l.classList.add("drag-over"); } catch (e) {} };
var dzDim = function () { try { dz._dzDepth--; if (dz._dzDepth <= 0) { dz._dzDepth = 0; var l2 = document.getElementById("trackPopList"); if (l2) l2.classList.remove("drag-over"); } } catch (e) {} };
dz.addEventListener("dragenter", function (ev) { try { ev.preventDefault(); ev.stopPropagation(); } catch (e) {} try { dz._dzDepth++; dzGlow(); } catch (e2) {} });
dz.addEventListener("dragover", function (ev) { try { ev.preventDefault(); ev.stopPropagation(); } catch (e) {} try { dzGlow(); } catch (e2) {} });
dz.addEventListener("dragleave", function (ev) { try { ev.preventDefault(); ev.stopPropagation(); } catch (e) {} dzDim(); });
dz.addEventListener("drop", function (ev) { try { ev.preventDefault(); ev.stopPropagation(); } catch (e) {} try { dz._dzDepth = 0; var l3 = document.getElementById("trackPopList"); if (l3) l3.classList.remove("drag-over"); } catch (e2) {} try { var fs = ev.dataTransfer && ev.dataTransfer.files; if (fs && fs.length && typeof importAudioFiles === "function") importAudioFiles(fs); } catch (e3) {} });
} catch (e) {}
});
} catch (e) {}
var tdl = document.getElementById("trackPopDl");
if (tdl) tdl.addEventListener("click", function (ev) { try { ev.stopPropagation(); } catch (e) {} try { hideTrackPop(); } catch (e2) {} try { var d = document.getElementById("downloadBtn"); if (d) d.click(); } catch (e3) {} });
var tai = document.getElementById("trackPopAi");
if (tai) tai.addEventListener("click", function (ev) {
try { ev.stopPropagation(); } catch (e) {}
try { hideTrackPop(); } catch (e2) {}
try {
var p = document.getElementById("aiVoicePanel");
if (typeof showPanel === "function") { showPanel("aiVoice"); try { if (typeof parkOnPanel === "function" && p) parkOnPanel(p); } catch (eP) {} return; }
if (p) { p.hidden = false; try { p.scrollIntoView({ block: "start" }); } catch (eS) {} }
} catch (e3) {}
});
var x = document.getElementById("trackPopX");
if (x) x.addEventListener("click", function (ev) { try { ev.stopPropagation(); } catch (e) {} try { hideTrackPop(); } catch (e2) {} });
var tsv = document.getElementById("trackPopSave");
if (tsv && !tsv._wired) {
tsv._wired = true;
tsv.addEventListener("click", function (ev) { try { ev.stopPropagation(); } catch (e) {} try { if (typeof showTrackSaveModal === "function") showTrackSaveModal(); } catch (e2) {} });
}
try { if (typeof song !== "undefined" && song && song.addEventListener) { song.addEventListener("play", function () { try { var pb = document.getElementById("trackPopPlay"); if (pb) pb.textContent = "⏸ Pause"; } catch (e) {} }); song.addEventListener("pause", function () { try { var pb2 = document.getElementById("trackPopPlay"); if (pb2) pb2.textContent = "▶ Preview"; } catch (e2) {} }); song.addEventListener("ended", function () { try { var pb3 = document.getElementById("trackPopPlay"); if (pb3) pb3.textContent = "▶ Preview"; } catch (e3) {} }); } } catch (e) {}
var tAu = document.getElementById("trackPopAuto");
if (tAu && !tAu._wired) {
tAu._wired = true;
tAu.addEventListener("change", function () {
try { trackAutoAdvance = !!tAu.checked; } catch (e) {}
try { savePlaylistState(); } catch (eS) {}
try { note(trackAutoAdvance ? ("Auto-advance on — tracks play through 1–" + (typeof BUNDLED_PLAYLIST !== "undefined" ? BUNDLED_PLAYLIST.length : 10) + ".") : "Auto-advance off — queue only."); } catch (eN) {}
});
}
var tBi = document.getElementById("builtInToggle");
if (tBi && !tBi._wired) {
tBi._wired = true;
tBi.addEventListener("change", function () {
try { showBuiltIns = !!tBi.checked; } catch (e) {}
try { if (typeof renderTrackPopList === "function") renderTrackPopList(); } catch (eR) {}
try {
if (!showBuiltIns) {
var cur = -1;
try { cur = currentTrackIdx(); } catch (eC) {}
var ce = (cur >= 0 && typeof BUNDLED_PLAYLIST !== "undefined") ? BUNDLED_PLAYLIST[cur] : null;
if (ce && typeof isTrackHidden === "function" && isTrackHidden(ce)) {
var playing = false;
try { playing = (typeof song !== "undefined" && song && !song.paused); } catch (eP) {}
var vi = -1;
try { var dvc = (typeof displayVisibleIndices === "function") ? displayVisibleIndices() : []; var atc = dvc.indexOf(cur); vi = atc >= 0 ? dvc[(atc + 1) % dvc.length] : (dvc.length ? dvc[0] : -1); } catch (eV) {}
if (vi >= 0) { try { if (typeof loadBundledTrackGlobal === "function") loadBundledTrackGlobal(vi, playing); } catch (eL) {} }
else { try { if (typeof song !== "undefined" && song) song.pause(); } catch (eS2) {} try { if (typeof note === "function") note("Built-ins off — no uploaded tracks to play. Tap + Add Audio."); } catch (eN2) {} }
} else { try { if (typeof note === "function") note("Built-ins hidden for this session — your tracks only."); } catch (eN3) {} }
} else { try { if (typeof note === "function") note("Built-in tracks back in rotation."); } catch (eN4) {} }
} catch (eX) {}
});
}
}
try {
window.addEventListener("scroll", function () { try { positionTrackBtn(); } catch (e) {} try { positionTrackPop(trackPopAnchor); } catch (e2) {} }, { passive: true });
window.addEventListener("resize", function () { try { positionTrackBtn(); } catch (e) {} try { positionTrackPop(trackPopAnchor); } catch (e2) {} });
if (window.visualViewport) window.visualViewport.addEventListener("resize", function () { try { positionTrackBtn(); } catch (e) {} try { positionTrackPop(trackPopAnchor); } catch (e2) {} });
} catch (e) {}
try { if (typeof hydrateUserTracks === "function") { hydrateUserTracks().then(function () { try { if (typeof applyPlaylistState === "function") applyPlaylistState(false); } catch (eA) {} try { var ciB = currentTrackIdx(); if (ciB >= 0) pickedTrackIdx = ciB; } catch (eP) {} try { if (typeof syncTrackUI === "function") syncTrackUI(); } catch (eS) {} try { if (typeof syncTrackBtn === "function") syncTrackBtn(); } catch (eB) {} }).catch(function () { try { if (typeof applyPlaylistState === "function") applyPlaylistState(false); } catch (eA2) {} }); } else if (typeof applyPlaylistState === "function") applyPlaylistState(false); } catch (e) {}
try { syncTrackBtn(); } catch (e) {}
})();

try { document.getElementById("singBtn").classList.add("nudge"); } catch (e) {}

var hintOff = false;
function syncHint() {
try {
var bar = document.getElementById("hintBar"), tx = document.getElementById("hintText");
if (!bar || !tx) return;
var msg = "";
if (!hintOff) {
var singing = false;
try { singing = (typeof song !== "undefined" && song && !song.paused); } catch (e) {}
if (!singing) {
var freshPhoto = false;
try { freshPhoto = (typeof customMode !== "undefined" && customMode && typeof photoNeedsPlay !== "undefined" && photoNeedsPlay); } catch (e) {}
var calibrating = false;
try { calibrating = document.body.classList.contains("calibrating"); } catch (e) {}
var neverPlayed = false;
try { neverPlayed = !!(document.getElementById("singBtn") && document.getElementById("singBtn").classList.contains("nudge")); } catch (e) {}
if (freshPhoto) msg = "Drag the orbs where they belong, then open Playlist Builder.";
else if (calibrating) msg = "Tap an orb to tune it, then open Playlist Builder.";
else if (typeof customMode !== "undefined" && !customMode && neverPlayed) msg = "🖼️ Upload Pic/s — or open Playlist Builder.";
}
}
if (msg) { tx.textContent = msg; bar.hidden = false; }
else bar.hidden = true;
try { if (typeof syncCalDock === "function") syncCalDock(); } catch (e2) {}
} catch (e) {}
}
try {
var hxb = document.getElementById("hintXBtn");
if (hxb) hxb.addEventListener("click", function () { hintOff = true; try { syncHint(); } catch (e) {} });
} catch (e) {}
try { syncHint(); } catch (e) {}

function songSrcKind() {
try {
var s = song.getAttribute("src") || "";
if (!s) return "empty";
if (s.indexOf("blob:") === 0) return "blob";
return "hosted";
} catch (e) { return "unknown"; }
}
function songLoadBroken() {
try {
if (song.error) return true;
if (song.networkState === 3) return true;
} catch (e) {}
return false;
}
function notePlayFailure(err) {
try { if (typeof takeDoneAt !== "undefined" && takeDoneAt && Date.now() - takeDoneAt < 8000) return; } catch (eD) {}
var name = "";
try { name = (err && err.name) || ""; } catch (e) {}
var code = 0;
try { code = (song.error && song.error.code) || (err && err.code) || 0; } catch (e) {}
var kind = "hosted";
try { kind = songSrcKind(); } catch (e) {}
if (songLoadBroken() || code === 2 || code === 4) {
if (kind === "blob") { note("🎵 That audio file is gone from memory — tap 🎵 Use Audio and pick it again."); return; }
if (code === 3) { note("🎵 That audio file couldn't be decoded — it may be corrupt. Try another file."); return; }

note("🎵 The hosted track wouldn't load here — this browser may be blocking it. Your own upload (🎵 Use Audio) plays locally and always works."); return;
}
if (name === "NotAllowedError") { note("🔇 The song wouldn't start — allow audio autoplay for this page, then tap again."); return; }
if (name === "NotSupportedError") { note("🎵 This browser can't play that audio encoding — try another file."); return; }
note("🎵 Couldn't start the song (" + (name || "playback blocked") + ") — tap again to retry.");
}
var bundledFallbackTried = false, bundledFallbackUrl = null, bundledFallbackKind = null;
var bundledFallbackGen = 0;
var bundledWarmBuf = null, bundledWarmRunning = false;
var bundledWarmUrl = "";
var playlistPos = 0, trackQueue = [], trackAutoAdvance = true, showBuiltIns = true;
var BUILTIN_DEV_IDS = ["fill", "crazy", "dont-look-back", "50-blunts-of-smoke", "black-ice"];
var PLAYLIST_STASH_KEY = "sinfinite.playlist.v1";
function tempUploadOffset() {
try {
if (typeof BUNDLED_PLAYLIST === "undefined") return 0;
var n = 0;
for (var i = 0; i < BUNDLED_PLAYLIST.length; i++) {
try { if (BUNDLED_PLAYLIST[i] && (BUNDLED_PLAYLIST[i].isTempUpload || BUNDLED_PLAYLIST[i].isTrimmedClip)) n++; else break; } catch (eB) { break; }
}
return n;
} catch (e) {}
return 0;
}
var cutLocalCache = {};
var cutLocalPending = {};
function cutLocalKey(src, s, e) {
try {
var a = String(src || "");
var b = Math.max(0, +s || 0).toFixed(3);
var c = (+e || 0).toFixed(3);
return a + "|" + b + "-" + c;
} catch (err) { return String(src || ""); }
}
function wavEncodeAudioBuffer(buf) {
try {
var nCh = buf.numberOfChannels || 1;
var sr = Math.floor(buf.sampleRate || 44100);
var len = buf.length || 0;
if (!(len > 0) || !(nCh > 0)) return null;
var dataLen = len * nCh * 2;
var ab = new ArrayBuffer(44 + dataLen);
var dv = new DataView(ab);
var wstr = function (o, st) { for (var i = 0; i < st.length; i++) dv.setUint8(o + i, st.charCodeAt(i)); };
wstr(0, "RIFF");
dv.setUint32(4, 36 + dataLen, true);
wstr(8, "WAVE");
wstr(12, "fmt ");
dv.setUint32(16, 16, true);
dv.setUint16(20, 1, true);
dv.setUint16(22, nCh, true);
dv.setUint32(24, sr, true);
dv.setUint32(28, sr * nCh * 2, true);
dv.setUint16(32, nCh * 2, true);
dv.setUint16(34, 16, true);
wstr(36, "data");
dv.setUint32(40, dataLen, true);
var off = 44;
var chs = [];
for (var c = 0; c < nCh; c++) { try { chs.push(buf.getChannelData(c)); } catch (eC) { chs.push(null); } }
for (var i = 0; i < len; i++) {
for (var c2 = 0; c2 < nCh; c2++) {
var v = chs[c2] ? chs[c2][i] : 0;
if (v > 1) v = 1;
if (v < -1) v = -1;
var s16 = Math.round(v * 32767);
if (s16 > 32767) s16 = 32767;
if (s16 < -32768) s16 = -32768;
dv.setInt16(off, s16, true);
off += 2;
}
}
return new Blob([ab], { type: "audio/wav" });
} catch (e) { return null; }
}
function sliceAudioBufferSync(full, s, e) {
try {
var sr = full.sampleRate || 44100;
var nCh = full.numberOfChannels || 1;
var s0 = Math.max(0, Math.floor(s * sr));
var e1 = Math.min(full.length, Math.ceil(e * sr));
if (!(e1 > s0)) return null;
var ctx = null;
try { ctx = (typeof actx !== "undefined" && actx) ? actx : null; } catch (eA) { ctx = null; }
var out = null;
try {
if (ctx && ctx.createBuffer) out = ctx.createBuffer(nCh, e1 - s0, sr);
else {
var AC2 = null;
try { AC2 = window.AudioContext || window.webkitAudioContext; } catch (eC2) { AC2 = null; }
if (!AC2) return null;
var tmp2 = null;
try { tmp2 = new AC2(); } catch (eN) { return null; }
try { out = tmp2.createBuffer(nCh, e1 - s0, sr); } catch (eCB) { out = null; }
try { if (tmp2.close) tmp2.close(); } catch (eCL) {}
}
} catch (eCB2) { out = null; }
if (!out) return null;
for (var c = 0; c < nCh; c++) {
try {
var srcCh = full.getChannelData(c);
var dstCh = out.getChannelData(c);
dstCh.set(srcCh.subarray(s0, e1));
} catch (eCH) {}
}
return out;
} catch (e) { return null; }
}
function decodeCutBytes(ab) {
try {
try { if (typeof decodeClipBuffer === "function") return decodeClipBuffer(ab.slice(0)); } catch (eD) {}
var AC = null;
try { AC = window.AudioContext || window.webkitAudioContext; } catch (eC) { AC = null; }
if (!AC) return Promise.reject(new Error("noac"));
var tmp = null;
try { tmp = new AC(); } catch (eN) { return Promise.reject(eN); }
return new Promise(function (res, rej) {
try {
var done = false;
var ok = function (b) { if (done) return; done = true; try { res(b); } catch (eR) {} try { if (tmp.close) tmp.close(); } catch (eC2) {} };
var fail = function (er) { if (done) return; done = true; try { rej(er || new Error("decode")); } catch (eJ) {} try { if (tmp.close) tmp.close(); } catch (eC3) {} };
try {
var p = tmp.decodeAudioData(ab.slice(0), ok, fail);
if (p && p.then) p.then(ok, fail);
} catch (eD2) { fail(eD2); }
} catch (e) { try { rej(e); } catch (eJ2) {} }
});
} catch (e) { return Promise.reject(e); }
}
function renderCutSliceOffline(full, s, e) {
try {
var sr = full.sampleRate || 44100;
var s0 = Math.max(0, Math.floor(s * sr));
var e1 = Math.min(full.length, Math.ceil(e * sr));
if (!(e1 > s0)) return Promise.reject(new Error("empty"));
var dur = (e1 - s0) / sr;
var OC = null;
try { OC = window.OfflineAudioContext || window.webkitOfflineAudioContext; } catch (eO) { OC = null; }
if (!OC) {
var sync = null;
try { sync = sliceAudioBufferSync(full, s, e); } catch (eS) { sync = null; }
if (sync) return Promise.resolve(sync);
return Promise.reject(new Error("nooc"));
}
var oc = null;
try { oc = new OC(Math.max(1, full.numberOfChannels || 1), e1 - s0, sr); } catch (eC) { oc = null; }
if (!oc) {
var sync2 = null;
try { sync2 = sliceAudioBufferSync(full, s, e); } catch (eS2) { sync2 = null; }
if (sync2) return Promise.resolve(sync2);
return Promise.reject(new Error("nooc2"));
}
try {
var srcN = oc.createBufferSource();
srcN.buffer = full;
try { srcN.connect(oc.destination); } catch (eCN) {}
try { srcN.start(0, s, dur); } catch (eST) { try { srcN.start(0, s); } catch (eST2) {} }
} catch (eSN) {
var sync3 = null;
try { sync3 = sliceAudioBufferSync(full, s, e); } catch (eS3) { sync3 = null; }
if (sync3) return Promise.resolve(sync3);
return Promise.reject(eSN);
}
return oc.startRendering().then(function (rb) {
if (rb) return rb;
var fb = null;
try { fb = sliceAudioBufferSync(full, s, e); } catch (eF) { fb = null; }
if (fb) return fb;
throw new Error("render");
}, function () {
var fb2 = null;
try { fb2 = sliceAudioBufferSync(full, s, e); } catch (eF2) { fb2 = null; }
if (fb2) return fb2;
throw new Error("render2");
});
} catch (e) { return Promise.reject(e); }
}
function buildCutLocalUrl(src, s, e) {
try {
var key = "";
try { key = cutLocalKey(src, s, e); } catch (eK) { key = String(src || ""); }
var hit = null;
try { hit = cutLocalCache[key]; } catch (eH) { hit = null; }
if (hit && hit.url) return Promise.resolve(hit);
var pend = null;
try { pend = cutLocalPending[key]; } catch (eP) { pend = null; }
if (pend) return pend;
var job = fetch(src).then(function (r) {
if (!r || !r.ok) throw new Error("http " + (r && r.status));
return r.arrayBuffer();
}).then(function (ab) {
if (!ab || !ab.byteLength) throw new Error("empty");
return decodeCutBytes(ab);
}).then(function (full) {
if (!full) throw new Error("decode");
return renderCutSliceOffline(full, s, e);
}).then(function (sliced) {
if (!sliced) throw new Error("slice");
var wav = null;
try { wav = wavEncodeAudioBuffer(sliced); } catch (eW) { wav = null; }
if (!wav) throw new Error("wav");
var url = "";
try { url = URL.createObjectURL(wav); } catch (eU) { url = ""; }
if (!url) throw new Error("url");
try { if (typeof holdUrl === "function") holdUrl(url); } catch (eH2) {}
var rec = { url: url, dur: 0, src: src, s: s, e: e };
try { rec.dur = sliced.duration || Math.max(0.1, e - s); } catch (eD) {}
try { cutLocalCache[key] = rec; } catch (eC) {}
try {
if (typeof BUNDLED_PLAYLIST !== "undefined") {
for (var i = 0; i < BUNDLED_PLAYLIST.length; i++) {
try {
var en = BUNDLED_PLAYLIST[i];
if (en && en.isTrimmedClip && en.src === src && Math.abs(+en.trimStart - s) < 0.011 && Math.abs(+en.trimEnd - e) < 0.011) { en.cutUrl = url; en.cutDur = rec.dur; }
} catch (eM) {}
}
}
} catch (eS) {}
try { delete cutLocalPending[key]; } catch (eD2) {}
return rec;
}).catch(function (err) {
try { delete cutLocalPending[key]; } catch (eD3) {}
throw err;
});
try { cutLocalPending[key] = job; } catch (eS2) {}
return job;
} catch (e) { return Promise.reject(e); }
}
function cutLocalPlayEntry(idx) {
try {
var le = null;
try { le = BUNDLED_PLAYLIST[idx]; } catch (eL) { le = null; }
if (!le || !le.isTrimmedClip) return false;
var s = Math.max(0, +le.trimStart || 0), e = +le.trimEnd;
if (!(e > s)) return false;
var key = "";
try { key = cutLocalKey(le.src, s, e); } catch (eK) { key = ""; }
var hit = null;
try { hit = cutLocalCache[key]; } catch (eH) { hit = null; }
if (hit && hit.url) {
try { le.cutUrl = hit.url; le.cutDur = hit.dur; } catch (eSU) {}
try { song._rowSeekTo = 0; } catch (eR) {}
try { song._cutFetchSrc = ""; } catch (eC) {}
var cur = "";
try { cur = song.getAttribute("src") || song.src || ""; } catch (eCU) { cur = ""; }
if (cur !== hit.url) { try { song.src = hit.url; song.load(); } catch (eB) { return false; } }
try { if (typeof syncTrackUI === "function") syncTrackUI(); } catch (eT) {}
try { if (typeof syncTransportUI === "function") syncTransportUI(); } catch (eT2) {}
try { if (typeof syncTrackBtn === "function") syncTrackBtn(); } catch (eT3) {}
try { if (typeof savePlaylistState === "function") savePlaylistState(); } catch (eSV) {}
try { song.currentTime = 0; } catch (eT0) {}
try { if (typeof playSong === "function") playSong(); } catch (eP) {}
return true;
}
try { if (!song.paused) song.pause(); } catch (eP2) {}
try { song._rowSeekTo = 0; } catch (eR2) {}
try { song.currentTime = 0; } catch (eT4) {}
try { if (typeof syncTrackUI === "function") syncTrackUI(); } catch (eU) {}
try { if (typeof syncTransportUI === "function") syncTransportUI(); } catch (eU2) {}
try { if (typeof syncTrackBtn === "function") syncTrackBtn(); } catch (eU3) {}
try { if (typeof savePlaylistState === "function") savePlaylistState(); } catch (eS2) {}
try { note("Preparing cut…"); } catch (eN) {}
try {
buildCutLocalUrl(le.src, s, e).then(function (rec) {
try {
var still = null;
try { still = BUNDLED_PLAYLIST[playlistPos]; } catch (eSP) { still = null; }
if (still !== le) return;
try { le.cutUrl = rec.url; le.cutDur = rec.dur; } catch (eCU2) {}
try { song._rowSeekTo = 0; } catch (eR3) {}
try { song.src = rec.url; song.load(); } catch (eSL) { return; }
try { if (typeof syncTrackUI === "function") syncTrackUI(); } catch (eV) {}
try { if (typeof syncTransportUI === "function") syncTransportUI(); } catch (eV2) {}
try { if (typeof syncTrackBtn === "function") syncTrackBtn(); } catch (eV3) {}
try { song.currentTime = 0; } catch (eZ) {}
try { if (typeof playSong === "function") playSong(); } catch (ePL) {}
} catch (eI) {}
}).catch(function () {
try { note("Couldn't cut that audio — check your connection and try again."); } catch (eN2) {}
});
} catch (eB2) {}
return true;
} catch (e) { return false; }
}

function saveTrimCutToPlaylist(src, s, e) {
try {
if (typeof BUNDLED_PLAYLIST === "undefined") return -1;
if (!src) return -1;
s = Math.max(0, +s || 0); e = +e;
if (!(e > s)) return -1;
var key = "trim" + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
var base = "track", parentUser = false, parentTake = "", dur = 0;
try {
for (var i = 0; i < BUNDLED_PLAYLIST.length; i++) {
var c = BUNDLED_PLAYLIST[i];
if (c && c.src === src && !c.isTrimmedClip) {
base = String(c.title || base);
parentUser = !!c.user;
parentTake = c.take || "";
if (+c.dur > 0) dur = +c.dur;
break;
}
}
} catch (eP) {}
try { base = base.replace(/\s*\([^)]*\)\s*$/, ""); } catch (eB) {}
var fmt = function (t) {
try {
t = Math.max(0, +t || 0);
var m = Math.floor(t / 60), r = t - m * 60, ss = Math.floor(r), cc = Math.floor((r - ss) * 100 + 0.001);
if (cc > 99) cc = 99;
return ((m < 10 ? "0" : "") + m) + ":" + ((ss < 10 ? "0" : "") + ss) + "." + ((cc < 10 ? "0" : "") + cc);
} catch (eF) { return "00:00.00"; }
};
var title = base + " (" + fmt(s) + "–" + fmt(e) + ")";
try { if (title.length > 80) title = title.slice(0, 80); } catch (eT) {}
try {
BUNDLED_PLAYLIST.unshift({ id: "cut-" + key, key: key, title: title, src: src, dur: dur, user: parentUser, isTrimmedClip: true, trimOf: base, trimStart: s, trimEnd: e, cutUrl: null, cutDur: 0, enabled: true, checked: true, take: parentTake || "UserAudio" });
} catch (eI) { return -1; }
try { if (typeof playlistPos === "number") playlistPos = playlistPos + 1; } catch (eP2) {}
try { if (typeof trackQueue !== "undefined" && trackQueue) trackQueue = trackQueue.map(function (x) { return x + 1; }); } catch (eQ) {}
try { var stp = document.getElementById("stopTrackPick"); if (stp) stp.innerHTML = ""; } catch (eS) {}
try { if (typeof renderTrackPopList === "function") renderTrackPopList(); } catch (eR) {}
try { if (typeof loadBundledTrackGlobal === "function") loadBundledTrackGlobal(0, true); } catch (eL) {}
return 0;
} catch (e) { return -1; }
}
function removeTrimClipEntry(key) {
try {
if (typeof BUNDLED_PLAYLIST === "undefined" || !key) return false;
var i = -1;
try { for (var k = 0; k < BUNDLED_PLAYLIST.length; k++) { var c = BUNDLED_PLAYLIST[k]; if (c && c.key === key && c.isTrimmedClip) { i = k; break; } } } catch (eF) {}
if (i < 0) return false;
var wasCurrent = false;
try { wasCurrent = (typeof playlistPos === "number" && playlistPos === i); } catch (eW) {}
var cutGone = null;
try { cutGone = BUNDLED_PLAYLIST[i]; } catch (eCG) { cutGone = null; }
try {
try {
if (cutGone && cutGone.cutUrl) { try { if (typeof releaseUrl === "function") releaseUrl(cutGone.cutUrl); else URL.revokeObjectURL(cutGone.cutUrl); } catch (eRU) {} }
} catch (eRU2) {}
try {
if (cutGone && cutGone.isTrimmedClip) {
var gk = "";
try { gk = cutLocalKey(cutGone.src, +cutGone.trimStart || 0, +cutGone.trimEnd); } catch (eGK) { gk = ""; }
try { delete cutLocalCache[gk]; } catch (eDC) {}
try { delete cutLocalPending[gk]; } catch (eDP) {}
}
} catch (eGC) {}
} catch (eCG2) {}
try { BUNDLED_PLAYLIST.splice(i, 1); } catch (eS) { return false; }
try {
if (typeof playlistPos === "number") { if (playlistPos === i) playlistPos = 0; else if (playlistPos > i) playlistPos--; }
if (typeof trackQueue !== "undefined" && trackQueue) trackQueue = trackQueue.map(function (x) { return (x === i) ? -1 : ((x > i) ? (x - 1) : x); }).filter(function (x) { return x >= 0; });
} catch (eQ) {}
try { if (typeof savePlaylistState === "function") savePlaylistState(); } catch (eP) {}
if (wasCurrent) { try { if (typeof loadBundledTrackGlobal === "function") loadBundledTrackGlobal(playlistPos || 0, false); } catch (eL) {} }
else { try { if (typeof syncTrackUI === "function") syncTrackUI(); } catch (eU) {} }
try { if (typeof renderTrackPopList === "function") renderTrackPopList(); } catch (eR2) {}
try { if (typeof syncTrackBtn === "function") syncTrackBtn(); } catch (eB) {}
try { note("Removed that trimmed cut."); } catch (eN) {}
return true;
} catch (e) { return false; }
}
function applyRowTrim(idx) {
try {
if (typeof BUNDLED_PLAYLIST === "undefined") return false;
var le = null;
try { le = BUNDLED_PLAYLIST[idx] || null; } catch (eL) { le = null; }
if (le && le.isTrimmedClip && (+le.trimEnd > +le.trimStart)) {
var s = Math.max(0, +le.trimStart || 0), e2 = +le.trimEnd;
try { trackClipGlobal = { s: s, e: e2, loop: false }; } catch (eG) {}
try { if (typeof clipTrim !== "undefined" && clipTrim && !clipTrim.open) { clipTrim.selS = s; clipTrim.selE = e2; } } catch (eW) {}
try { if (typeof syncClipOut === "function") syncClipOut(); } catch (eO) {}
return true;
}
try { trackClipGlobal = null; } catch (eG2) {}
try { if (typeof syncClipOut === "function") syncClipOut(); } catch (eO2) {}
return false;
} catch (e) { return false; }
}
function savePlaylistState() {
try {
if (!window.sessionStorage) return false;
var off = 0;
try { off = (typeof tempUploadOffset === "function") ? tempUploadOffset() : 0; } catch (eO) { off = 0; }
var q = [];
try { q = (trackQueue || []).map(function (x) { return playlistIdxFor(x) - off; }).filter(function (x) { return x >= 0; }).slice(0, 24); } catch (eQ) { q = []; }
var pos = 0;
try { pos = Math.max(0, ((typeof playlistPos === "number") ? playlistPos : 0) - off); } catch (eP) { pos = 0; }
sessionStorage.setItem(PLAYLIST_STASH_KEY, JSON.stringify({ v: 1, pos: pos, queue: q, auto: !!trackAutoAdvance }));
return true;
} catch (e) { return false; }
}
function readPlaylistState() {
try {
if (!window.sessionStorage) return null;
var raw = sessionStorage.getItem(PLAYLIST_STASH_KEY);
if (!raw) return null;
var s = JSON.parse(raw);
if (!s || typeof s !== "object") return null;
return s;
} catch (e) { return null; }
}
function applyPlaylistState(autoplay) {
try {
var s = readPlaylistState();
if (!s) return false;
var changed = false;
try {
if (typeof s.pos === "number" && s.pos >= 0 && s.pos < BUNDLED_PLAYLIST.length) { playlistPos = Math.floor(s.pos); changed = true; }
} catch (eP) {}
try {
if (s.queue && s.queue.length && typeof playlistIdxFor === "function") {
trackQueue = s.queue.map(function (x) { return playlistIdxFor(x); }).filter(function (x) { return x >= 0; }).slice(0, 24);
} else trackQueue = [];
} catch (eQ) { try { trackQueue = []; } catch (eQ2) {} }
try { trackAutoAdvance = (s.auto === undefined) ? true : !!s.auto; } catch (eA) {}
if (typeof customAudioUrl !== "undefined" && customAudioUrl) return changed;
try {
var cur = "";
try { cur = song.getAttribute("src") || song.src || ""; } catch (eC) {}
if (playlistIdxFor(cur) < 0 && typeof loadBundledTrackGlobal === "function") { loadBundledTrackGlobal(playlistPos, autoplay === true); return true; }
} catch (eL) {}
return changed;
} catch (e) { return false; }
}
function trackStableIdFor(e) {
try {
if (!e) return "";
if (e.isTrimmedClip) return "cut:" + (e.key || e.id || "");
if (e.user) return "user:" + (e.key || e.id || "");
return "b:" + (e.id || "");
} catch (e2) { return ""; }
}
function trackBaseName(s) {
try {
var p = String(s || "").split("?")[0].split("#")[0];
var b = p.split("/").pop() || "";
return b;
} catch (e) { return ""; }
}
function buildPlaylistManifest() {
try {
if (typeof BUNDLED_PLAYLIST === "undefined") return null;
var order = [];
for (var i = 0; i < BUNDLED_PLAYLIST.length; i++) {
var e = BUNDLED_PLAYLIST[i];
if (!e) continue;
if (e.isTrimmedClip) order.push({ sid: trackStableIdFor(e), kind: "cut", key: e.key || "", title: e.title || "", file: trackBaseName(e.src), trimOf: e.trimOf || "", trimStart: +e.trimStart || 0, trimEnd: +e.trimEnd || 0 });
else if (e.user) order.push({ sid: trackStableIdFor(e), kind: "user", key: e.key || "", title: e.title || "", file: e.title || "" });
else order.push({ sid: trackStableIdFor(e), kind: "bundled", id: e.id || "", title: e.title || "", file: trackBaseName(e.src) });
}
var q = [];
try {
q = (trackQueue || []).map(function (x) { try { var en = BUNDLED_PLAYLIST[playlistIdxFor(x)]; return trackStableIdFor(en); } catch (eQ2) { return ""; } }).filter(function (s) { return !!s; });
} catch (eQ) { q = []; }
var cur = "";
try { cur = trackStableIdFor(BUNDLED_PLAYLIST[playlistIdxFor(currentTrackIdx())] || BUNDLED_PLAYLIST[playlistPos]); } catch (eC) { cur = ""; }
return { app: "sinfinite-playlist", v: 1, exportedAt: new Date().toISOString(), auto: !!trackAutoAdvance, builtIn: (typeof showBuiltIns === "undefined") ? true : !!showBuiltIns, current: cur, queue: q, order: order };
} catch (e) { return null; }
}
function downloadPlaylistManifest() {
try {
var m = buildPlaylistManifest();
if (!m || !m.order || !m.order.length) { try { note("Nothing to save yet — the playlist is empty."); } catch (eN) {} return false; }
var txt = JSON.stringify(m, null, 2);
var blob = new Blob([txt], { type: "application/json" });
var a = document.createElement("a");
var url = URL.createObjectURL(blob);
var stamp = "";
try { stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-"); } catch (eS) { stamp = String(Date.now()); }
a.href = url; a.download = "sinfinite-playlist-" + stamp + ".json";
document.body.appendChild(a); a.click(); a.remove();
setTimeout(function () { try { URL.revokeObjectURL(url); } catch (eR) {} }, 10000);
try { note("Playlist saved (" + m.order.length + " tracks) — audio files stay on your device."); } catch (eN2) {}
return true;
} catch (e) { try { note("Couldn't save the playlist: " + ((e && e.message) || e)); } catch (eN3) {} return false; }
}
function resolvePlaylistEntry(ref) {
try {
if (!ref || typeof BUNDLED_PLAYLIST === "undefined") return -1;
if (ref.kind === "bundled" || (ref.sid && ref.sid.indexOf("b:") === 0)) {
var bid = ref.id || String(ref.sid || "").slice(2);
for (var i = 0; i < BUNDLED_PLAYLIST.length; i++) { try { var eb = BUNDLED_PLAYLIST[i]; if (eb && !eb.user && !eb.isTrimmedClip && eb.id === bid) return i; } catch (eB) {} }
if (ref.file) for (var j = 0; j < BUNDLED_PLAYLIST.length; j++) { try { var fb = BUNDLED_PLAYLIST[j]; if (fb && !fb.user && !fb.isTrimmedClip && trackBaseName(fb.src) === ref.file) return j; } catch (eF) {} }
return -1;
}
if (ref.kind === "user" || (ref.sid && ref.sid.indexOf("user:") === 0)) {
var uk = ref.key || String(ref.sid || "").slice(5);
try { if (typeof userEntryForKey === "function" && uk && userEntryForKey(uk) >= 0) return userEntryForKey(uk); } catch (eK) {}
if (ref.title) for (var k = 0; k < BUNDLED_PLAYLIST.length; k++) { try { var eu = BUNDLED_PLAYLIST[k]; if (eu && eu.user && !eu.isTrimmedClip && String(eu.title || "") === String(ref.title)) return k; } catch (eT) {} }
return -1;
}
if (ref.kind === "cut" || (ref.sid && ref.sid.indexOf("cut:") === 0)) {
var ck = ref.key || String(ref.sid || "").slice(4);
for (var c = 0; c < BUNDLED_PLAYLIST.length; c++) { try { var ec = BUNDLED_PLAYLIST[c]; if (ec && ec.isTrimmedClip && (ec.key === ck || trackStableIdFor(ec) === ref.sid)) return c; } catch (eC2) {} }
var base = -1;
if (ref.trimOf) for (var d = 0; d < BUNDLED_PLAYLIST.length; d++) { try { var ed = BUNDLED_PLAYLIST[d]; if (ed && !ed.isTrimmedClip && (ed.id === ref.trimOf || String(ed.title || "") === String(ref.trimOf))) { base = d; break; } } catch (eD) {} }
if (base < 0 && ref.file) for (var f = 0; f < BUNDLED_PLAYLIST.length; f++) { try { var ef = BUNDLED_PLAYLIST[f]; if (ef && !ef.isTrimmedClip && trackBaseName(ef.src) === ref.file) { base = f; break; } } catch (eF2) {} }
if (base < 0) return -1;
try {
var bb = BUNDLED_PLAYLIST[base];
var nk = ck || ("trim" + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36));
BUNDLED_PLAYLIST.push({ id: "cut-" + nk, key: nk, title: ref.title || ((bb.title || "Track") + " (cut)"), src: bb.src, dur: bb.dur || 0, user: !!bb.user, isTrimmedClip: true, trimOf: ref.trimOf || bb.title || "", trimStart: +ref.trimStart || 0, trimEnd: +ref.trimEnd || 0, cutUrl: null, cutDur: 0, enabled: true, checked: true, take: bb.take || "UserAudio" });
return BUNDLED_PLAYLIST.length - 1;
} catch (eI) { return -1; }
}
return -1;
} catch (e) { return -1; }
}
function restorePlaylistManifest(m) {
try {
if (!m || typeof m !== "object" || !m.order || !m.order.length) { try { note("That file isn't a playlist — no track list inside."); } catch (eN) {} return false; }
if (typeof BUNDLED_PLAYLIST === "undefined") return false;
var matched = [], missing = [], seen = {};
for (var i = 0; i < m.order.length; i++) {
var ref = m.order[i], ix = -1;
try { ix = resolvePlaylistEntry(ref); } catch (eR) { ix = -1; }
if (ix >= 0 && !seen[ix]) { seen[ix] = true; matched.push(ix); }
else { try { missing.push(ref.title || ref.file || ref.sid || ("track " + (i + 1))); } catch (eM) {} }
}
var leftovers = [];
for (var j = 0; j < BUNDLED_PLAYLIST.length; j++) { try { if (!seen[j]) leftovers.push(BUNDLED_PLAYLIST[j]); } catch (eL) {} }
var next = [];
for (var k = 0; k < matched.length; k++) { try { next.push(BUNDLED_PLAYLIST[matched[k]]); } catch (eP) {} }
for (var l = 0; l < leftovers.length; l++) { try { next.push(leftovers[l]); } catch (eL2) {} }
try { BUNDLED_PLAYLIST.length = 0; for (var n = 0; n < next.length; n++) BUNDLED_PLAYLIST.push(next[n]); } catch (eS) { return false; }
try { if (m.auto !== undefined) trackAutoAdvance = !!m.auto; } catch (eA) {}
try {
if (m.builtIn !== undefined && typeof showBuiltIns !== "undefined") {
showBuiltIns = !!m.builtIn;
try { var bb2 = document.getElementById("builtInToggle"); if (bb2) bb2.checked = !!showBuiltIns; } catch (eB) {}
}
} catch (eB2) {}
try { var ab = document.getElementById("trackPopAuto"); if (ab) ab.checked = !!trackAutoAdvance; } catch (eA2) {}
try {
if (m.current) {
var ci = -1;
try { ci = resolvePlaylistEntry({ sid: m.current, kind: String(m.current).split(":")[0] === "b" ? "bundled" : (String(m.current).split(":")[0] === "cut" ? "cut" : "user"), id: String(m.current).slice(2), key: String(m.current).slice(5), title: "", file: "" }); } catch (eC) { ci = -1; }
if (ci < 0) { try { for (var q0 = 0; q0 < BUNDLED_PLAYLIST.length; q0++) { if (trackStableIdFor(BUNDLED_PLAYLIST[q0]) === m.current) { ci = q0; break; } } } catch (eC2) {} }
if (ci >= 0) playlistPos = ci; else playlistPos = 0;
} else playlistPos = 0;
} catch (eP2) { try { playlistPos = 0; } catch (eP3) {} }
try {
trackQueue = [];
if (m.queue && m.queue.length) for (var q = 0; q < m.queue.length; q++) {
var qx = -1;
try { for (var r = 0; r < BUNDLED_PLAYLIST.length; r++) { if (trackStableIdFor(BUNDLED_PLAYLIST[r]) === m.queue[q]) { qx = r; break; } } } catch (eQ) { qx = -1; }
if (qx >= 0) { try { if (typeof isTrackHidden !== "function" || !isTrackHidden(BUNDLED_PLAYLIST[qx])) trackQueue.push(qx); } catch (eH) { trackQueue.push(qx); } }
}
if (trackQueue.length > 24) trackQueue = trackQueue.slice(0, 24);
} catch (eQ2) { try { trackQueue = []; } catch (eQ3) {} }
try { if (typeof savePlaylistState === "function") savePlaylistState(); } catch (eS2) {}
try { if (typeof renderTrackPopList === "function") renderTrackPopList(); } catch (eR2) {}
try { if (typeof syncTrackUI === "function") syncTrackUI(); } catch (eU) {}
try { if (typeof syncTrackBtn === "function") syncTrackBtn(); } catch (eB3) {}
try {
if (missing.length) note("Playlist restored: " + matched.length + " of " + m.order.length + " matched — missing from this device (skipped): " + missing.slice(0, 6).join(", ") + (missing.length > 6 ? " (+" + (missing.length - 6) + " more)" : "") + ". Re-add those files, then restore again.");
else note("Playlist restored: " + matched.length + " tracks, order + trims + queue applied.");
} catch (eN2) {}
return true;
} catch (e) { try { note("Couldn't restore that playlist: " + ((e && e.message) || e)); } catch (eN3) {} return false; }
}
function showTrackSaveModal() {
try { var m = document.getElementById("trackSaveModal"); if (m) m.hidden = false; } catch (e) {}
}
function hideTrackSaveModal() {
try { var m = document.getElementById("trackSaveModal"); if (m) m.hidden = true; } catch (e) {}
try { var f = document.getElementById("trackSaveFileInput"); if (f) f.value = ""; } catch (e2) {}
}
(function () {
try {
var dl = document.getElementById("trackSaveDlBtn");
if (dl && !dl._wired) { dl._wired = true; dl.addEventListener("click", function () { try { if (typeof downloadPlaylistManifest === "function") downloadPlaylistManifest(); } catch (e) {} }); }
var ld = document.getElementById("trackSaveLoadBtn");
if (ld && !ld._wired) { ld._wired = true; ld.addEventListener("click", function () { try { var f = document.getElementById("trackSaveFileInput"); if (f) f.click(); } catch (e) {} }); }
var fi = document.getElementById("trackSaveFileInput");
if (fi && !fi._wired) {
fi._wired = true;
fi.addEventListener("change", function () {
try {
var f = fi.files && fi.files[0];
if (!f) return;
var rd = new FileReader();
rd.onload = function () {
try {
var m = JSON.parse(rd.result);
try { if (typeof restorePlaylistManifest === "function") restorePlaylistManifest(m); } catch (eR) {}
try { if (typeof hideTrackSaveModal === "function") hideTrackSaveModal(); } catch (eH) {}
} catch (eP) { try { note("That file isn't a valid playlist .json — pick the file you downloaded."); } catch (eN) {} }
try { fi.value = ""; } catch (eC) {}
};
rd.onerror = function () { try { note("Couldn't read that file — try again."); } catch (eN2) {} try { fi.value = ""; } catch (eC2) {} };
rd.readAsText(f);
} catch (e) {}
});
}
var xb = document.getElementById("trackSaveXBtn");
if (xb && !xb._wired) { xb._wired = true; xb.addEventListener("click", function () { try { hideTrackSaveModal(); } catch (e) {} }); }
var cb = document.getElementById("trackSaveBackBtn");
if (cb && !cb._wired) { cb._wired = true; cb.addEventListener("click", function () { try { hideTrackSaveModal(); } catch (e) {} }); }
var mm = document.getElementById("trackSaveModal");
if (mm && !mm._wired) { mm._wired = true; mm.addEventListener("click", function (e) { try { if (e.target && e.target.id === "trackSaveModal") hideTrackSaveModal(); } catch (e2) {} }); }
} catch (e) {}
})();
function bindCutBlobThenPlay(fetchSrc, targetSec) {
try {
if (!fetchSrc || String(fetchSrc).indexOf("blob:") === 0) return false;
try { if (song._cutFetchSrc === fetchSrc) return true; } catch (eIF) {}
try { song._cutFetchSrc = fetchSrc; } catch (eFS) {}
try { song._rowSeekTo = targetSec; } catch (eR) {}
try { if (typeof armRowSeekWatch === "function") armRowSeekWatch(); } catch (eW) {}
try { note("Loading cut…"); } catch (eN) {}
fetch(fetchSrc).then(function (r) {
if (!r || !r.ok) throw new Error("http " + (r && r.status));
return r.arrayBuffer();
}).then(function (buf) {
try {
try { song._cutFetchSrc = ""; } catch (eCF) {}
if (!buf || !buf.byteLength) throw new Error("empty");
var still = null;
try { still = BUNDLED_PLAYLIST[playlistPos] || null; } catch (eS) {}
if (!still || !still.isTrimmedClip || still.src !== fetchSrc) return true;
var mime = "audio/mpeg";
try { if (String(fetchSrc).indexOf(".m4a") >= 0) mime = "audio/mp4"; } catch (eM) {}
var url = URL.createObjectURL(new Blob([buf], { type: mime }));
try { if (typeof holdUrl === "function") holdUrl(url); } catch (eH) {}
try {
if (typeof bundledFallbackUrl !== "undefined") {
try { if (bundledFallbackUrl && typeof releaseUrl === "function") releaseUrl(bundledFallbackUrl); } catch (eR2) {}
bundledFallbackUrl = url;
try { bundledFallbackKind = (typeof bundledKindFor === "function") ? bundledKindFor(fetchSrc) : "fill"; } catch (eK) {}
}
} catch (eF) {}
try { song.src = url; song.load(); } catch (eL) {}
try { song._rowSeekTo = targetSec; } catch (eR3) {}
try { if (typeof armRowSeekWatch === "function") armRowSeekWatch(); } catch (eW2) {}
} catch (eB) { return false; }
return true;
}).catch(function () {
try { song._cutFetchSrc = ""; } catch (eCF2) {}
try { note("Couldn't load that cut — check your connection and try again."); } catch (eN2) {}
try { song._rowSeekTo = 0; } catch (eR4) {}
});
return true;
} catch (e) { return false; }
}
function armRowSeekWatch() {
try {
if (typeof song === "undefined" || !song) return;
if (song._rowSeekWatch) return;
song._rowSeekWatch = true;
var rowSeekGo = function () {
try {
var t2 = 0;
try { t2 = +song._rowSeekTo || 0; } catch (eT) { t2 = 0; }
if (!(t2 > 0)) return;
if (song.seeking) return;
var hR3 = false, cv3 = 0;
try { if (song.seekable && song.seekable.length) { hR3 = true; cv3 = +song.seekable.end(song.seekable.length - 1) || 0; } } catch (eSB3) {}
var iB3 = false;
try { var cS3 = song.currentSrc || song.src || ""; iB3 = String(cS3).indexOf("blob:") === 0; } catch (eB4) {}
var rD3 = 0;
try { rD3 = song.readyState || 0; } catch (eR4) {}
if ((hR3 && cv3 >= t2 - 0.25) || (iB3 && rD3 >= 1) || rD3 >= 3) {
try { song.currentTime = t2; } catch (eST3) {}
try { song._rowSeekTo = 0; } catch (eR5) {}
try { if (song.paused) { var pr3 = song.play(); if (pr3 && pr3.catch) pr3.catch(function () {}); } } catch (eP4) {}
}
} catch (e) {}
};
try { song.addEventListener("canplay", rowSeekGo); } catch (eC) {}
try { song.addEventListener("progress", rowSeekGo); } catch (eP5) {}
try { setInterval(rowSeekGo, 300); } catch (eI) {}
} catch (e) {}
}
function loadBundledTrackGlobal(which, autoplay) {
try {
var idx = -1;
try { idx = playlistIdxFor(which); } catch (eR) { idx = -1; }
if (idx < 0) {
try {
if (which === "crazy" || which === "alt" || which === "secondary") { try { idx = playlistIdxFor("crazy"); } catch (eC0) { idx = -1; } if (!(idx >= 0)) idx = 1; }
else if (which === "primary" || which === "fill" || which === "default") { try { idx = playlistIdxFor("fill"); } catch (eF0) { idx = -1; } if (!(idx >= 0)) idx = 0; }
} catch (eW) {}
}
if (idx < 0) idx = 0;
try { if (idx < 0 || idx >= BUNDLED_PLAYLIST.length) idx = 0; } catch (eC) { idx = 0; }
var le = null;
try { le = BUNDLED_PLAYLIST[idx] || null; } catch (eLE) { le = null; }
/* output sync: element mute follows the deck toggle (graph has no gain stage;
   song -> analyser -> destination), wake a suspended AudioContext */
try { if (typeof ensureGraph === "function") ensureGraph(); } catch (eG0) {}
try { if (typeof actx !== "undefined" && actx && actx.state === "suspended") { var rAx = actx.resume(); if (rAx && rAx.catch) rAx.catch(function () {}); } } catch (eR0) {}
try { if (typeof song !== "undefined" && song && typeof window !== "undefined" && typeof window.isMuted !== "undefined") song.muted = !!window.isMuted; } catch (eM0) {}
if (le && le.user && !le._rehydrating && le.key && le.key !== "temp-upload" && typeof idbUserTrackGet === "function") {
var srcOk = true;
try {
var su0 = String(le.src || "");
if (!su0) srcOk = false;
else if (su0.indexOf("blob:") === 0 && typeof sessionBlobUrls !== "undefined" && sessionBlobUrls.indexOf(su0) < 0) srcOk = false;
} catch (eV0) { srcOk = true; }
if (!srcOk) {
try { le._rehydrating = true; } catch (eF0) {}
try {
idbUserTrackGet(le.key).then(function (rec) {
try { le._rehydrating = false; } catch (eF1) {}
try {
if (rec && rec.blob) {
var nu = null;
try { nu = holdUrl(URL.createObjectURL(rec.blob)); } catch (eU0) { try { nu = URL.createObjectURL(rec.blob); } catch (eU1) {} }
if (nu) {
try { le.src = nu; } catch (eS0) {}
try { if (rec.dur && !(+le.dur > 0)) le.dur = +rec.dur; } catch (eD0) {}
}
}
} catch (eR00) {}
try { if (typeof renderTrackPopList === "function") renderTrackPopList(); } catch (eRR0) {}
try { if (typeof loadBundledTrackGlobal === "function") loadBundledTrackGlobal(idx, autoplay); } catch (eL0) {}
}).catch(function () {
try { le._rehydrating = false; } catch (eF2) {}
try { if (typeof loadBundledTrackGlobal === "function") loadBundledTrackGlobal(idx, autoplay); } catch (eL1) {}
});
} catch (eP0) { try { le._rehydrating = false; } catch (eF3) {} }
return true;
}
}
if (le && le.user) {
try { if (typeof customAudioUrl !== "undefined" && customAudioUrl && customAudioUrl !== le.src) customAudioUrl = (typeof releaseOrphanUrl === "function") ? releaseOrphanUrl(customAudioUrl) : customAudioUrl; } catch (eU) {}
try { customAudioUrl = holdUrl(le.src); } catch (eH) { try { customAudioUrl = le.src; } catch (eH2) {} }
try { customAudioName = le.title || "My track"; } catch (eN) {}
} else {
try { if (typeof customAudioUrl !== "undefined" && customAudioUrl) customAudioUrl = (typeof releaseOrphanUrl === "function") ? releaseOrphanUrl(customAudioUrl) : customAudioUrl; } catch (eU2) {}
try { customAudioName = ""; } catch (eN2) {}
}
try { bundledFallbackTried = false; } catch (eF) {}
try { bundledFallbackKind = null; } catch (eFK) {}
try { if (typeof bundledFallbackGen === "number") bundledFallbackGen++; else bundledFallbackGen = 1; } catch (eFG) {}
try { if (typeof stallTimer !== "undefined" && stallTimer) clearTimeout(stallTimer); } catch (eST0) {}
try { if (typeof stallNotedFor !== "undefined") stallNotedFor = ""; } catch (eSN0) {}
try { bundledWarmBuf = null; } catch (eW2) {}
try { if (typeof bundledWarmUrl !== "undefined") bundledWarmUrl = ""; } catch (eWU3) {}
playlistPos = idx;
try { if (typeof applyRowTrim === "function") applyRowTrim(idx); } catch (eA) {}
try {
if (le && le.isTrimmedClip && (+le.trimEnd > +le.trimStart)) {
if (typeof cutLocalPlayEntry === "function" && cutLocalPlayEntry(idx)) return true;
}
} catch (eCL) {}
try {
var curS2 = "";
try { curS2 = song.getAttribute("src") || song.src || ""; } catch (eCS2) { curS2 = ""; }
if (autoplay === false && le && le.src && curS2 === le.src) {
try { if (typeof syncTrackUI === "function") syncTrackUI(); } catch (eT) {}
try { if (typeof syncTransportUI === "function") syncTransportUI(); } catch (eT2) {}
try { if (typeof syncTrackBtn === "function") syncTrackBtn(); } catch (eT3) {}
try { savePlaylistState(); } catch (eSV) {}
return true;
}
} catch (eSK) {}
var wantS = "";
try { wantS = (le && le.src) || ""; } catch (eWS) { wantS = ""; }
var cutBlob = null;
try {
if (typeof clipPeakCache !== "undefined" && clipPeakCache && wantS) {
var ckc = null;
try { ckc = clipPeakCache[wantS]; } catch (eCK) { ckc = null; }
if (!ckc) {
try {
var wbn = String(wantS).split("/").pop() || "";
if (wbn) { for (var ckk in clipPeakCache) { try { if (ckk && String(ckk).split("/").pop() === wbn && clipPeakCache[ckk] && clipPeakCache[ckk].blobUrl) { ckc = clipPeakCache[ckk]; break; } } catch (eCK2) {} } }
} catch (eCK3) {}
}
try { if (ckc && ckc.blobUrl && String(ckc.blobUrl).indexOf("blob:") === 0) cutBlob = ckc.blobUrl; } catch (eCB) {}
}
} catch (eCCB) { cutBlob = null; }
var sameSrc = false;
try {
var curS = "";
try { curS = song.getAttribute("src") || song.src || ""; } catch (eCS3) { curS = ""; }
try {
if (wantS && curS && (curS === wantS || curS.indexOf(wantS) >= 0 || wantS.indexOf(curS) >= 0)) sameSrc = true;
if (!sameSrc && cutBlob && curS === cutBlob) sameSrc = true;
if (!sameSrc && typeof bundledFallbackUrl === "string" && bundledFallbackUrl && curS === bundledFallbackUrl) {
var wk = "", fk = "";
try { wk = (typeof bundledKindFor === "function") ? bundledKindFor(wantS) : ""; } catch (eWK) {}
try { fk = (typeof bundledFallbackKind === "string") ? bundledFallbackKind : ""; } catch (eFK) {}
if (wk && fk && wk === fk) sameSrc = true;
}
} catch (eSS) {}
try { if (song.error) sameSrc = false; } catch (eSE) {}
} catch (eCS4) { sameSrc = false; }
if (!sameSrc) {
try { song.src = cutBlob || BUNDLED_PLAYLIST[idx].src; } catch (eS) { return false; }
try { song.load(); } catch (eL) {}
}
try { if (typeof syncTrackUI === "function") syncTrackUI(); } catch (eT) {}
try { if (typeof syncTransportUI === "function") syncTransportUI(); } catch (eT2) {}
try { if (typeof syncTrackBtn === "function") syncTrackBtn(); } catch (eT3) {}
try { savePlaylistState(); } catch (eSV) {}
if (autoplay !== false) {
var cutPlayed = false;
try {
var rb2 = null;
try { rb2 = (typeof clipBoundsForEl === "function") ? clipBoundsForEl(song, false) : null; } catch (eRB) { rb2 = null; }
if (rb2 && rb2.e > rb2.s && rb2.s > 0.5) {
var landed2 = false;
try {
var hR2 = false, cv2 = 0;
try { if (song.seekable && song.seekable.length) { hR2 = true; cv2 = +song.seekable.end(song.seekable.length - 1) || 0; } } catch (eSB2) { hR2 = false; }
var iB2 = false;
try { var cS2 = song.currentSrc || song.src || ""; iB2 = String(cS2).indexOf("blob:") === 0; } catch (eB3) { iB2 = false; }
var rD2 = 0;
try { rD2 = song.readyState || 0; } catch (eR3) { rD2 = 0; }
if ((hR2 && cv2 >= rb2.s - 0.25) || (iB2 && rD2 >= 1) || rD2 >= 3) { try { song.currentTime = rb2.s; } catch (eST2) {} landed2 = true; }
} catch (eL3) { landed2 = false; }
if (landed2) { try { if (typeof playSong === "function") playSong(); } catch (eP2) {} }
else {
try { song._rowSeekTo = rb2.s; } catch (eRS2) {}
try { if (typeof armRowSeekWatch === "function") armRowSeekWatch(); } catch (eAW) {}
try { if (!song.paused) song.pause(); } catch (eHP2) {}
try {
var alreadyBlob = false;
try { var cSb = song.currentSrc || song.src || ""; alreadyBlob = String(cSb).indexOf("blob:") === 0; } catch (eAB) {}
if (!alreadyBlob && typeof bindCutBlobThenPlay === "function") bindCutBlobThenPlay(wantS, rb2.s);
} catch (eBB) {}
}
cutPlayed = true;
}
} catch (eRB2) { cutPlayed = false; }
if (!cutPlayed) { try { if (typeof playSong === "function") playSong(); } catch (eP) {} }
}
return true;
} catch (e) { return false; }
}
function playlistNext(autoplay) {
try {
if (typeof customAudioUrl !== "undefined" && customAudioUrl) { try { if (typeof userEntryForUrl === "function" && userEntryForUrl(customAudioUrl) >= 0) {} else return false; } catch (eCU) { return false; } }
try {
while (trackQueue.length) {
var nx = trackQueue.shift();
try {
var qx = -1;
try { qx = playlistIdxFor(nx); } catch (eQI) {}
if (qx >= 0 && !(typeof isTrackHidden === "function" && BUNDLED_PLAYLIST[qx] && isTrackHidden(BUNDLED_PLAYLIST[qx]))) {
try { savePlaylistState(); } catch (eS) {}
try { if (typeof loadBundledTrackGlobal === "function") loadBundledTrackGlobal(nx, autoplay !== false); } catch (eL) {}
return true;
}
} catch (eQ2) {}
}
} catch (eQ) {}
if (!trackAutoAdvance) { try { savePlaylistState(); } catch (eS2) {} return false; }
var ni = 0;
try {
var ck = -1;
try { ck = playlistIdxFor(currentBundledKind()); } catch (eK) { ck = -1; }
if (ck < 0) { try { ck = playlistIdxFor(song.getAttribute("src") || song.src || ""); } catch (eK2) {} }
ni = (ck >= 0) ? ((ck + 1) % BUNDLED_PLAYLIST.length) : ((playlistPos + 1) % BUNDLED_PLAYLIST.length);
} catch (eN) { ni = 0; }
try { if (typeof isTrackHidden === "function" && typeof nextVisibleIdx === "function" && BUNDLED_PLAYLIST[ni] && isTrackHidden(BUNDLED_PLAYLIST[ni])) { ni = nextVisibleIdx(ni); if (ni < 0) return false; } } catch (eH2) {}
try { if (typeof loadBundledTrackGlobal === "function") loadBundledTrackGlobal(ni, autoplay !== false); } catch (eL2) {}
return true;
} catch (e) { return false; }
}
function isBundledSrc(s) { try { return playlistIdxFor(s) >= 0; } catch (e) { return false; } }
function tryBundledBlobFallback() {
try {
if (bundledFallbackTried) return false;
if (typeof customAudioUrl !== "undefined" && customAudioUrl) return false;
var cur = "";
try { cur = song.getAttribute("src") || song.src || ""; } catch (e) {}
if (!isBundledSrc(cur)) return false;
bundledFallbackTried = true;
var wantCur = cur;
var wantGen = 0;
try { wantGen = (typeof bundledFallbackGen === "number") ? bundledFallbackGen : 0; } catch (eG) {}
var fetchUrl = ((window.SINFINITE_BASE||"")+"src/assets/audio/fill_in_the_blank_Mastered.mp3");
try { var fi0 = playlistIdxFor(cur); if (fi0 >= 0) fetchUrl = BUNDLED_PLAYLIST[fi0].src; } catch (eFI0) {}
var getBuf = function () {
try { if (bundledWarmBuf && bundledWarmBuf.byteLength && typeof bundledWarmUrl === "string" && bundledWarmUrl === fetchUrl) return Promise.resolve(bundledWarmBuf); } catch (eW) {}
return fetch(fetchUrl).then(function (r) {
if (!r || !r.ok) throw new Error("http " + (r && r.status));
return r.arrayBuffer();
}).then(function (buf) {
try { if (buf && buf.byteLength) bundledWarmBuf = buf; } catch (eC) {}
try { bundledWarmUrl = fetchUrl; } catch (eWU) {}
return buf;
});
};
getBuf().then(function (buf) {
if (!buf || !buf.byteLength) throw new Error("empty");
try { if (typeof bundledFallbackGen === "number" && bundledFallbackGen !== wantGen) return true; } catch (eG2) {}
try { var still = ""; try { still = song.getAttribute("src") || song.src || ""; } catch (eS2) { still = ""; } if (still !== wantCur) return true; } catch (eStale) {}
try { if (bundledFallbackUrl && typeof releaseUrl === "function") releaseUrl(bundledFallbackUrl); } catch (e) {}
var mime = "audio/mpeg";
try { if (String(fetchUrl).indexOf(".m4a") >= 0) mime = "audio/mp4"; } catch (eM) {}
var blob = new Blob([buf], { type: mime });
var url = URL.createObjectURL(blob);
try { if (typeof holdUrl === "function") holdUrl(url); } catch (e) {}
bundledFallbackUrl = url;
try { bundledFallbackKind = (typeof bundledKindFor === "function") ? bundledKindFor(fetchUrl) : "fill"; } catch (eK) { try { bundledFallbackKind = "fill"; } catch (eK2) {} }
try { song.src = url; song.load(); } catch (e) {}
try { if (typeof syncTrackUI === "function") syncTrackUI(); } catch (eT) {}
try { if (typeof syncTrackBtn === "function") syncTrackBtn(); } catch (eT2) {}


try {
var recent = false;
try { recent = (Date.now() - lastPlayAttemptT) < 8000; } catch (eRT) {}
if (recent && typeof playSong === "function") {
try { playSong(); } catch (eAP) {}
try {
var autoTries = 0;
var iv = setInterval(function () {
try {
autoTries++;
if (!song.paused || autoTries > 10) { clearInterval(iv); return; }
if (song.readyState >= 2 && typeof playSong === "function") playSong();
} catch (eIV) { try { clearInterval(iv); } catch (eC2) {} }
}, 700);
} catch (eIV2) {}
}
} catch (eAP2) {}
}).catch(function () {
try { notePlayFailure(song.error || { name: "UnknownError" }); } catch (e) {}
});
return true;
} catch (e) { return false; }
}



function warmBundledTrack() {
try {
if (typeof customAudioUrl !== "undefined" && customAudioUrl) return;
if (typeof bundledFallbackUrl !== "undefined" && bundledFallbackUrl) return;
if (bundledWarmBuf && bundledWarmBuf.byteLength) return;
if (bundledWarmRunning) return;
bundledWarmRunning = true;
fetch(((window.SINFINITE_BASE||"")+"src/assets/audio/fill_in_the_blank_Mastered.mp3")).then(function (r) {
if (!r || !r.ok) throw new Error("http " + (r && r.status));
return r.arrayBuffer();
}).then(function (buf) {
try { if (buf && buf.byteLength) bundledWarmBuf = buf; } catch (e) {}
try { bundledWarmUrl = ((window.SINFINITE_BASE||"")+"src/assets/audio/fill_in_the_blank_Mastered.mp3"); } catch (eWU2) {}
}).catch(function () {}).then(function () { try { bundledWarmRunning = false; } catch (e) {} });
} catch (e) { try { bundledWarmRunning = false; } catch (e2) {} }
}
try {
var bundledWarmedOnce = false;
var bundledWarmOnce = function () {
if (bundledWarmedOnce) return; bundledWarmedOnce = true;
try { warmBundledTrack(); } catch (e) {}
};
window.addEventListener("pointerdown", bundledWarmOnce, { capture: true });
window.addEventListener("keydown", bundledWarmOnce, { capture: true });
if ("requestIdleCallback" in window) requestIdleCallback(function () { bundledWarmOnce(); }, { timeout: 12000 });
else setTimeout(bundledWarmOnce, 8000);
} catch (e) {}
song.addEventListener("error", function () {

try { if (!song.getAttribute("src")) return; } catch (e) { return; }
try { if (typeof tryBundledBlobFallback === "function" && tryBundledBlobFallback()) return; } catch (eF) {}
try { notePlayFailure(song.error || { name: "UnknownError" }); } catch (e) {}
});

var stallTimer = 0, stallNotedFor = "";
song.addEventListener("stalled", function () {
try {
if (songSrcKind() !== "hosted") return;
var key = "";
try { key = song.currentSrc || song.getAttribute("src") || ""; } catch (e) {}
if (key && key === stallNotedFor) return;
try { clearTimeout(stallTimer); } catch (e) {}
stallTimer = setTimeout(function () {
try {
var gaveUp = (song.networkState === 1 && song.readyState < 2) || song.networkState === 3;
if (song.error || gaveUp) {
if (key) stallNotedFor = key;
notePlayFailure(song.error || { name: "StalledError" });
}
} catch (e) {}
}, 5000);
} catch (e) {}
});
song.addEventListener("playing", function () { try { clearTimeout(stallTimer); stallNotedFor = ""; } catch (e) {} });
song.addEventListener("loadstart", function () { try { stallNotedFor = ""; } catch (e) {} });
song.addEventListener("play", function () { try { singBtn.textContent = (typeof aiPicMode !== "undefined" && aiPicMode) ? "🖼️ New AI Image" : "📻 Playlist Builder"; } catch (eS) {} try { var cb = document.getElementById("chatPlayBtn"); if (cb) cb.textContent = "⏸ Pause current"; } catch (eC) {} try { var pb = document.getElementById("picPlayBtn"); if (pb) pb.textContent = "⏸ Pause current"; } catch (eP) {} try { var vb0 = document.getElementById("voicePlayBtn"); if (vb0) vb0.textContent = "⏸ Pause current"; } catch (eV0) {} try { if (typeof syncApplyBtn === "function") syncApplyBtn(); } catch (e) {} });

song.addEventListener("play", function () {
try { if (typeof photoNeedsPlay !== "undefined" && photoNeedsPlay) { photoNeedsPlay = false; if (typeof syncTrackUI === "function") syncTrackUI(); } } catch (e) {}
try { document.getElementById("singBtn").classList.remove("nudge"); } catch (e) {}
try { if (typeof syncHint === "function") syncHint(); } catch (e2) {}
});
song.addEventListener("pause", function () { try { singBtn.textContent = (typeof aiPicMode !== "undefined" && aiPicMode) ? "🖼️ New AI Image" : "📻 Playlist Builder"; } catch (eS) {} try { var cb = document.getElementById("chatPlayBtn"); if (cb) cb.textContent = "▶ Play current"; } catch (eC) {} try { var pb = document.getElementById("picPlayBtn"); if (pb) pb.textContent = "▶ Play current"; } catch (eP) {} try { var vb1 = document.getElementById("voicePlayBtn"); if (vb1) vb1.textContent = "▶ Play current"; } catch (eV1) {} try { if (typeof syncHint === "function") syncHint(); } catch (e) {} try { if (typeof syncApplyBtn === "function") syncApplyBtn(); } catch (e2) {} try { if (typeof syncTrackBtn === "function") syncTrackBtn(); } catch (e3) {} });
song.addEventListener("ended", function () { try { singBtn.textContent = (typeof aiPicMode !== "undefined" && aiPicMode) ? "🖼️ New AI Image" : "📻 Playlist Builder"; } catch (eS) {} try { var cb = document.getElementById("chatPlayBtn"); if (cb) cb.textContent = "▶ Play current"; } catch (eC) {} try { var pb = document.getElementById("picPlayBtn"); if (pb) pb.textContent = "▶ Play current"; } catch (eP) {} try { var vb1 = document.getElementById("voicePlayBtn"); if (vb1) vb1.textContent = "▶ Play current"; } catch (eV1) {} try { if (typeof syncHint === "function") syncHint(); } catch (e) {} try { if (typeof syncApplyBtn === "function") syncApplyBtn(); } catch (e2) {} });

song.addEventListener("play", function () {
try { if (typeof hideGuidesForTake === "function") hideGuidesForTake(); } catch (e) {}
try { if (typeof syncTrackBtn === "function") syncTrackBtn(); } catch (e2) {}
});
function restoreBoxesAfterSong() {

try { if (typeof previewUntil !== "undefined" && performance.now() < previewUntil) return; } catch (e) {}
try { if (typeof restoreGuidesAfterTake === "function") restoreGuidesAfterTake(); } catch (e) {}
try { if (typeof syncTrackBtn === "function") syncTrackBtn(); } catch (e2) {}
}
song.addEventListener("pause", restoreBoxesAfterSong);
song.addEventListener("ended", function () {
try {
if (typeof creating !== "undefined" && creating) return;
if (typeof customAudioUrl !== "undefined" && customAudioUrl) { try { if (typeof userEntryForUrl === "function" && userEntryForUrl(customAudioUrl) >= 0) {} else return; } catch (eCU) { return; } }
if (typeof playlistNext === "function") playlistNext(true);
} catch (e) {}
});
song.addEventListener("ended", restoreBoxesAfterSong);
try { song.addEventListener("loadedmetadata", function () { try { if (typeof song !== "undefined" && song && song.duration && isFinite(song.duration) && song.duration > 0) { try { var ci = playlistIdxFor(song.getAttribute("src") || song.src || ""); if (ci >= 0 && BUNDLED_PLAYLIST[ci] && !(+BUNDLED_PLAYLIST[ci].dur > 0)) BUNDLED_PLAYLIST[ci].dur = song.duration; } catch (eK) {} } } catch (eD) {} try { var l = document.getElementById("trackPopList"); if (l && !l.hidden) renderTrackPopList(); } catch (e) {} }); } catch (e) {}
try { song.addEventListener("durationchange", function () { try { var l2 = document.getElementById("trackPopList"); if (l2 && !l2.hidden) renderTrackPopList(); } catch (e) {} }); } catch (e2) {}

var guidesHiddenForTake = false;
var previewUntil = 0;
var touchShowT = 0;
function audioPlaying() {
try {
if (typeof song !== "undefined" && song && !song.paused) return true;
if (typeof chatEl !== "undefined" && chatEl && !chatEl.paused) return true;
} catch (e) {}
return false;
}

function showGuidesBriefly() {
try { if (typeof setGuidesBox === "function") setGuidesBox(true); else GUIDES = true; } catch (e) {}
try {
clearTimeout(touchShowT);
touchShowT = setTimeout(function () {
try { if (audioPlaying()) { if (typeof setGuidesBox === "function") setGuidesBox(false); else GUIDES = false; } } catch (e2) {}
}, 10000);
} catch (e) {}
}
function setGuidesBox(on) {
GUIDES = on;

try { stage.style.touchAction = "none"; } catch (e) {}
try { if (typeof syncGuidesBtn === "function") syncGuidesBtn(); } catch (e2) {}
}

var guidesPref = "keep";
function syncGuidesPrefUI() {
try {
document.querySelectorAll('input[name="guidePref"]').forEach(function (r) { r.checked = (r.value === guidesPref); });
} catch (e) {}
try { var g = document.getElementById("guidesEl"); if (g) g.checked = (typeof GUIDES !== "undefined" && !!GUIDES); } catch (e2) {}
try { if (typeof syncGuidesBtn === "function") syncGuidesBtn(); } catch (e4) {}
}
function setGuidesPref(p) {
guidesPref = (p === "remove") ? "remove" : "keep";
try { if (typeof guidesHiddenForTake !== "undefined") guidesHiddenForTake = false; } catch (e) {}
try {
if (typeof setGuidesBox === "function") setGuidesBox(guidesPref === "keep");
else GUIDES = (guidesPref === "keep");
} catch (e2) {}
syncGuidesPrefUI();
}
function hideGuidesForTake() {
if (!GUIDES) return;
setGuidesBox(false);
guidesHiddenForTake = true;
}
function restoreGuidesAfterTake() {
if (!guidesHiddenForTake) return;
guidesHiddenForTake = false;

if (typeof guidesPref !== "undefined" && guidesPref === "remove") return;
setGuidesBox(true);
}
function syncOrbHideBtns() {
var hidden = false;
try { hidden = (typeof orbsHidden !== "undefined") && !!orbsHidden; } catch (e) {}
var label = hidden ? "Show Orbs" : "Hide Orbs";
var tip = hidden ? "Bring back every calibrated glow orb at its saved spot" : "Hide every glow orb at once — positions stay saved";
["orbHideBtn", "stopOrbHideBtn"].forEach(function (id) {
try {
var b = document.getElementById(id);
if (!b) return;
b.textContent = label;
try { b.setAttribute("title", tip); } catch (eT) {}
if (hidden) { try { b.classList.add("on"); } catch (eA) {} }
else { try { b.classList.remove("on"); } catch (eR) {} }
} catch (eB) {}
});
}
function setOrbsHidden(on) {
try { orbsHidden = !!on; } catch (e) {}
try { if (typeof saveOrbsHiddenState === "function") saveOrbsHiddenState(); } catch (e2) {}
try { if (typeof saveStopProgress === "function") saveStopProgress(); } catch (e3) {}
try { if (typeof saveWorkProgress === "function") saveWorkProgress(); } catch (e4) {}
try { if (typeof syncOrbHideBtns === "function") syncOrbHideBtns(); } catch (e5) {}
}
(function () {
var wireOrbHide = function () {
["orbHideBtn", "stopOrbHideBtn"].forEach(function (id) {
try {
var b = document.getElementById(id);
if (!b || b._orbHideWired) return;
b._orbHideWired = true;
b.addEventListener("click", function () {
var cur = false;
try { cur = (typeof orbsHidden !== "undefined") && !!orbsHidden; } catch (eC) {}
try { setOrbsHidden(!cur); } catch (eS) {}
});
} catch (eW) {}
});
try { if (typeof syncOrbHideBtns === "function") syncOrbHideBtns(); } catch (eS2) {}
};
try { if (document.readyState !== "loading") wireOrbHide(); else document.addEventListener("DOMContentLoaded", wireOrbHide); } catch (eD) { try { wireOrbHide(); } catch (eD2) {} }
})();

try {
var guidesElBox = document.getElementById("guidesEl");
if (guidesElBox) guidesElBox.addEventListener("change", function () { try { setGuidesPref(guidesElBox.checked ? "keep" : "remove"); } catch (e) {} });
syncGuidesPrefUI();
} catch (e) {}

function positionGuidesBtn() {
try {
var b = document.getElementById("guidesToggleBtn"), st = document.getElementById("stage");
if (!b || b.hidden || !st) return;
var r = st.getBoundingClientRect();
if (!r || r.width < 10) return;
var s = 44, m = 10;
var x = r.left + m, y = r.top + m;
x = Math.min(window.innerWidth - s - 4, Math.max(4, x));
y = Math.min(window.innerHeight - s - 4, Math.max(4, y));
b.style.left = Math.round(x) + "px";
b.style.top = Math.round(y) + "px";
} catch (e) {}
}



var modeToggleTouched = false;
function mainScreenPhotoNag() {
try {
if (typeof currentPanelName !== "undefined" && currentPanelName) return false;
if (typeof customMode !== "undefined" && customMode) return false;
return true;
} catch (e) { return false; }
}
function positionPhotoNag() {
try {
var b = document.getElementById("photoNagBtn"), st = document.getElementById("stage");
if (!b || b.hidden || !st) return;
var r = st.getBoundingClientRect();
if (!r || r.width < 10) return;
var s = 44, m = 10;
var x = r.left + m, y = r.top + m;
x = Math.min(window.innerWidth - s - 4, Math.max(4, x));
y = Math.min(window.innerHeight - s - 4, Math.max(4, y));
b.style.left = Math.round(x) + "px";
b.style.top = Math.round(y) + "px";
} catch (e) {}
}
function syncGuidesBtn() {
try {
var b = document.getElementById("guidesToggleBtn");
if (!b) return;
try {
if (typeof mainScreenPhotoNag === "function" && mainScreenPhotoNag()) {
b.hidden = true;
var nb = document.getElementById("photoNagBtn");
if (nb) { nb.hidden = false; try { positionPhotoNag(); } catch (eP) {} }
return;
}
var nb2 = document.getElementById("photoNagBtn");
if (nb2) nb2.hidden = true;
} catch (eN) {}
b.hidden = false;
var on = (typeof GUIDES !== "undefined" && GUIDES);
b.classList.toggle("off", !on);
try { var __ic = on ? "📍" : "🫆"; if (b.textContent !== __ic) b.textContent = __ic; } catch (eT) {}
b.title = on ? "Hide the blob + orb indicators" : "Show the blob + orb indicators";
try { b.setAttribute("aria-pressed", on ? "true" : "false"); } catch (eA) {}
positionGuidesBtn();
} catch (e) {}
}




function pinCornerDials() {
try { if (typeof syncGuidesBtn === "function") syncGuidesBtn(); } catch (eS) {}
try { if (typeof positionGuidesBtn === "function") positionGuidesBtn(); } catch (eG) {}
try { if (typeof positionPhotoNag === "function") positionPhotoNag(); } catch (eN) {}
}
(function () {
var b = document.getElementById("guidesToggleBtn");
if (b) b.addEventListener("click", function (e) {
try { e.stopPropagation(); } catch (e2) {}
try {
var on = (typeof GUIDES !== "undefined" && GUIDES);
if (typeof setGuidesPref === "function") setGuidesPref(on ? "remove" : "keep");
else {
try { if (typeof guidesHiddenForTake !== "undefined") guidesHiddenForTake = false; } catch (eM) {}
if (typeof setGuidesBox === "function") setGuidesBox(!on);
else if (typeof GUIDES !== "undefined") GUIDES = !on;
}
} catch (e3) {}
try { syncGuidesBtn(); } catch (e5) {}
});
try {
window.addEventListener("scroll", function () { try { pinCornerDials(); } catch (e) {} }, { passive: true });
window.addEventListener("resize", function () { try { pinCornerDials(); } catch (e) {} });
if (window.visualViewport) window.visualViewport.addEventListener("resize", function () { try { pinCornerDials(); } catch (e) {} });
} catch (e) {}
try { syncGuidesBtn(); } catch (e) {}
})();
(function () {
var n = document.getElementById("photoNagBtn");
if (n) n.addEventListener("click", function (e) {
try { e.stopPropagation(); } catch (e2) {}
try { if (typeof openUploadChoice === "function") { openUploadChoice(); return; } } catch (e3) {}
try { if (typeof customImageInput !== "undefined" && customImageInput) customImageInput.click(); } catch (e4) {}
});
})();

