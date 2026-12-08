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
if (t.indexOf("Sing loaded audio") >= 0) t = t.replace("Sing loaded audio", "Sing my song");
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
rb.textContent = "🎙️ Download AI Voice";
sg.textContent = "🖼️ New AI Image";
} else {

try {
var hasCustom = false;
try { hasCustom = !!((typeof customMode !== "undefined" && customMode) || (typeof customAudioUrl !== "undefined" && customAudioUrl)); } catch (eH) {}
rb.hidden = !hasCustom;
if (hasCustom && rb.textContent.indexOf("Back to Main") < 0) rb.textContent = "🤖 Back to Main";
} catch (e) { try { rb.hidden = true; } catch (e2) {} }
try { sg.textContent = (typeof song !== "undefined" && song && !song.paused) ? "⏸ Stop" : "▶ Sing loaded audio"; }
catch (e) { sg.textContent = "▶ Sing loaded audio"; }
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
if (sao) sao.textContent = hasDevice ? customAudioName : ((typeof song !== "undefined" && song && song.getAttribute("src")) ? "bundled track" : "no track");
} catch (eS) {}
try {
var pto = document.getElementById("picTrackOut");
if (pto) {
var hasAny = false;
try { hasAny = !!(customAudioUrl || (typeof song !== "undefined" && song && song.getAttribute("src"))); } catch (eH) {}
var nm = "";
try { nm = hasDevice ? customAudioName : ((typeof song !== "undefined" && song && song.getAttribute("src")) ? "bundled track" : "no track loaded yet — tap 🎵 Upload Audio"); } catch (eN) { nm = "no track loaded yet"; }
pto.textContent = nm;
}
} catch (eP) {}
try {
var vto = document.getElementById("voiceTrackOut");
if (vto) {
var vHasAny = false;
try { vHasAny = !!(customAudioUrl || (typeof song !== "undefined" && song && song.getAttribute("src"))); } catch (eVH) {}
var vnm = "";
try { vnm = hasDevice ? customAudioName : ((typeof song !== "undefined" && song && song.getAttribute("src")) ? "bundled track" : "no track loaded yet — tap 🎵 Upload Audio"); } catch (eVN) { vnm = "no track loaded yet"; }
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


function showTrackPop(anchor) {
try {
var p = document.getElementById("trackPop");
if (!p) return;
var playing = false, has = false;
try { playing = (typeof song !== "undefined" && song && !song.paused); } catch (eP) {}
try { has = trackHasAir(); } catch (eH) {}
try {
var t = document.getElementById("trackPopText");
var playB = document.getElementById("trackPopPlay");
var upB = document.getElementById("trackPopUp");
var dlB = document.getElementById("trackPopDl");
var aiB = document.getElementById("trackPopAi");
if (dlB) dlB.textContent = "📥 Download Video";
if (aiB) {
aiB.textContent = "🎙️ AI voice";
}
if (playing) {
if (t) t.textContent = "Playing — pause it or switch tracks?";
if (playB) { playB.textContent = "⏸ Pause current"; playB.disabled = false; }
if (upB) upB.textContent = "🎵 Upload Audio";
} else if (has) {
if (t) t.textContent = "Play the loaded track, or upload a different one?";
if (playB) { playB.textContent = "▶ Play current"; playB.disabled = false; }
if (upB) upB.textContent = "🎵 Upload Audio";
} else {
if (t) t.textContent = "No audio loaded — pick one:";
if (playB) { playB.textContent = "🎵 Hosted MP3"; playB.disabled = false; }
if (upB) upB.textContent = "📤 My own";
}
} catch (eL) {}
try { trackPopAnchor = anchor || null; } catch (eA) {}
p.hidden = false;
positionTrackPop(anchor);
try { if (trackPopTimer) clearTimeout(trackPopTimer); } catch (e) {}
try { trackPopTimer = setTimeout(hideTrackPop, 12000); } catch (e2) {}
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
function loadHostedTrack(autoplay) {
try {
try { if (typeof customAudioUrl !== "undefined" && customAudioUrl) customAudioUrl = releaseUrl(customAudioUrl); } catch (eU) {}
try { customAudioName = ""; } catch (eN) {}
try { bundledFallbackTried = false; } catch (eF) {}
song.src = "src/1strun_assets/track.m4a";
try { song.load(); } catch (eL) {}
try { if (typeof syncTrackUI === "function") syncTrackUI(); } catch (eT) {}
try { if (typeof syncTransportUI === "function") syncTransportUI(); } catch (eT2) {}
try { if (typeof syncTrackBtn === "function") syncTrackBtn(); } catch (eT3) {}
if (autoplay !== false) { try { if (typeof playSong === "function") playSong(); } catch (eP) {} }
} catch (e) {}
}
var tpp = document.getElementById("trackPopPlay");
if (tpp) tpp.addEventListener("click", function (ev) {
try { ev.stopPropagation(); } catch (e) {}
var playing = false, has = false;
try { playing = (typeof song !== "undefined" && song && !song.paused); } catch (eP2) {}
try { has = (typeof trackHasAir === "function") ? trackHasAir() : false; } catch (eH2) {}
try { hideTrackPop(); } catch (e2) {}
if (playing) { try { song.pause(); } catch (eS) {} }
else if (has) { try { if (typeof playSong === "function") playSong(); } catch (eP) {} }
else { try { loadHostedTrack(true); } catch (e3) {} }
try { if (typeof syncTrackBtn === "function") syncTrackBtn(); } catch (e4) {}
});
var tmu = document.getElementById("trackPopUp");
if (tmu) tmu.addEventListener("click", function (ev) { try { ev.stopPropagation(); } catch (e) {} try { hideTrackPop(); } catch (e2) {} try { if (typeof customAudioInput !== "undefined" && customAudioInput) customAudioInput.click(); } catch (e3) {} });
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
}
try {
window.addEventListener("scroll", function () { try { positionTrackBtn(); } catch (e) {} try { positionTrackPop(trackPopAnchor); } catch (e2) {} }, { passive: true });
window.addEventListener("resize", function () { try { positionTrackBtn(); } catch (e) {} try { positionTrackPop(trackPopAnchor); } catch (e2) {} });
if (window.visualViewport) window.visualViewport.addEventListener("resize", function () { try { positionTrackBtn(); } catch (e) {} try { positionTrackPop(trackPopAnchor); } catch (e2) {} });
} catch (e) {}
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
if (freshPhoto) msg = "Drag the orbs where they belong, then press ▶ Sing.";
else if (calibrating) msg = "Tap an orb to tune it, then press ▶ Sing.";
else if (typeof customMode !== "undefined" && !customMode && neverPlayed) msg = "🖼️ Upload Pic/s — or press ▶ Sing.";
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
var bundledFallbackTried = false, bundledFallbackUrl = null;
var bundledWarmBuf = null, bundledWarmRunning = false;
function isBundledSrc(s) { try { return String(s || "").indexOf("track.m4a") >= 0; } catch (e) { return false; } }
function tryBundledBlobFallback() {
try {
if (bundledFallbackTried) return false;
if (typeof customAudioUrl !== "undefined" && customAudioUrl) return false;
var cur = "";
try { cur = song.getAttribute("src") || song.src || ""; } catch (e) {}
if (!isBundledSrc(cur)) return false;
bundledFallbackTried = true;
var getBuf = function () {
try { if (bundledWarmBuf && bundledWarmBuf.byteLength) return Promise.resolve(bundledWarmBuf); } catch (eW) {}
return fetch("src/1strun_assets/track.m4a").then(function (r) {
if (!r || !r.ok) throw new Error("http " + (r && r.status));
return r.arrayBuffer();
}).then(function (buf) {
try { if (buf && buf.byteLength) bundledWarmBuf = buf; } catch (eC) {}
return buf;
});
};
getBuf().then(function (buf) {
if (!buf || !buf.byteLength) throw new Error("empty");
try { if (bundledFallbackUrl && typeof releaseUrl === "function") releaseUrl(bundledFallbackUrl); } catch (e) {}
var blob = new Blob([buf], { type: "audio/mp4" });
var url = URL.createObjectURL(blob);
try { if (typeof holdUrl === "function") holdUrl(url); } catch (e) {}
bundledFallbackUrl = url;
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
fetch("src/1strun_assets/track.m4a").then(function (r) {
if (!r || !r.ok) throw new Error("http " + (r && r.status));
return r.arrayBuffer();
}).then(function (buf) {
try { if (buf && buf.byteLength) bundledWarmBuf = buf; } catch (e) {}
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
song.addEventListener("play", function () { try { singBtn.textContent = (typeof aiPicMode !== "undefined" && aiPicMode) ? "🖼️ New AI Image" : "⏸ Stop"; } catch (eS) {} try { var cb = document.getElementById("chatPlayBtn"); if (cb) cb.textContent = "⏸ Pause current"; } catch (eC) {} try { var pb = document.getElementById("picPlayBtn"); if (pb) pb.textContent = "⏸ Pause current"; } catch (eP) {} try { var vb0 = document.getElementById("voicePlayBtn"); if (vb0) vb0.textContent = "⏸ Pause current"; } catch (eV0) {} try { if (typeof syncApplyBtn === "function") syncApplyBtn(); } catch (e) {} });

song.addEventListener("play", function () {
try { if (typeof photoNeedsPlay !== "undefined" && photoNeedsPlay) { photoNeedsPlay = false; if (typeof syncTrackUI === "function") syncTrackUI(); } } catch (e) {}
try { document.getElementById("singBtn").classList.remove("nudge"); } catch (e) {}
try { if (typeof syncHint === "function") syncHint(); } catch (e2) {}
});
song.addEventListener("pause", function () { try { singBtn.textContent = (typeof aiPicMode !== "undefined" && aiPicMode) ? "🖼️ New AI Image" : "▶ Sing loaded audio"; } catch (eS) {} try { var cb = document.getElementById("chatPlayBtn"); if (cb) cb.textContent = "▶ Play current"; } catch (eC) {} try { var pb = document.getElementById("picPlayBtn"); if (pb) pb.textContent = "▶ Play current"; } catch (eP) {} try { var vb1 = document.getElementById("voicePlayBtn"); if (vb1) vb1.textContent = "▶ Play current"; } catch (eV1) {} try { if (typeof syncHint === "function") syncHint(); } catch (e) {} try { if (typeof syncApplyBtn === "function") syncApplyBtn(); } catch (e2) {} try { if (typeof syncTrackBtn === "function") syncTrackBtn(); } catch (e3) {} });
song.addEventListener("ended", function () { try { singBtn.textContent = (typeof aiPicMode !== "undefined" && aiPicMode) ? "🖼️ New AI Image" : "▶ Sing loaded audio"; } catch (eS) {} try { var cb = document.getElementById("chatPlayBtn"); if (cb) cb.textContent = "▶ Play current"; } catch (eC) {} try { var pb = document.getElementById("picPlayBtn"); if (pb) pb.textContent = "▶ Play current"; } catch (eP) {} try { var vb1 = document.getElementById("voicePlayBtn"); if (vb1) vb1.textContent = "▶ Play current"; } catch (eV1) {} try { if (typeof syncHint === "function") syncHint(); } catch (e) {} try { if (typeof syncApplyBtn === "function") syncApplyBtn(); } catch (e2) {} });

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
song.addEventListener("ended", restoreBoxesAfterSong);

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
