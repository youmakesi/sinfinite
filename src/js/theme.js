var RETRO_THEME_KEY = "sinfinite.retroTheme.v2";
var RETRO_THEME_OLD_KEY = "sinfinite.retroTheme.v1";
var RETRO_STATES = ["default", "light", "dark"];
var RETRO_LABELS = { "default": "◐ Retro", "light": "◑ Invert", "dark": "◯ Original" };
function retroThemeState() {
try {
if (document.body.classList.contains("retro-dark")) return "dark";
if (document.body.classList.contains("retro-light")) return "light";
return "default";
} catch (e) { return "default"; }
}
function retroThemeOn() {
try { return retroThemeState() !== "default"; } catch (e) { return false; }
}
function paintRetroBtn() {
try {
var b = document.getElementById("retroThemeBtn");
if (!b) return "default";
var s = retroThemeState(), on = (s !== "default");
try { b.textContent = RETRO_LABELS[s] || RETRO_LABELS["default"]; } catch (eT) {}
try { b.setAttribute("aria-pressed", on ? "true" : "false"); } catch (eA) {}
try { b.title = (s === "dark") ? "Retro Theme: inverted monochrome on — tap to reset to cosmic purple" : (s === "light") ? "Retro Theme: light monochrome on — tap for inverted" : "Retro Theme: plain white background with solid black buttons"; } catch (eTi) {}
return s;
} catch (e) { return "default"; }
}
function applyRetroThemeState(s) {
try {
if (RETRO_STATES.indexOf(s) < 0) s = "default";
try {
document.body.classList.toggle("retro-light", s === "light");
document.body.classList.toggle("retro-dark", s === "dark");
document.body.dataset.theme = (s === "default") ? "default" : ("retro-" + s);
} catch (eC) {}
try { if (window.localStorage) localStorage.setItem(RETRO_THEME_KEY, s); } catch (eS) {}
try { paintRetroBtn(); } catch (eP) {}
try { positionRetroBtn(); } catch (ePos) {}
} catch (e) {}
return retroThemeState();
}
function applyRetroTheme(on) {
try { return applyRetroThemeState(on ? "light" : "default"); } catch (e) { return "default"; }
}
function toggleRetroTheme() {
try {
var cur = retroThemeState();
var nx = (cur === "default") ? "light" : (cur === "light") ? "dark" : "default";
return applyRetroThemeState(nx);
} catch (e) { return retroThemeState(); }
}
function restoreRetroTheme() {
try {
var s = "default";
try {
if (window.localStorage) {
s = localStorage.getItem(RETRO_THEME_KEY) || "";
if (RETRO_STATES.indexOf(s) < 0) {
if (localStorage.getItem(RETRO_THEME_OLD_KEY) === "1") s = "light";
else s = "default";
}
}
} catch (eG) { s = "default"; }
try {
document.body.classList.toggle("retro-light", s === "light");
document.body.classList.toggle("retro-dark", s === "dark");
document.body.dataset.theme = (s === "default") ? "default" : ("retro-" + s);
} catch (eC2) {}
try { paintRetroBtn(); } catch (eA2) {}
} catch (e) {}
return retroThemeState();
}
function positionRetroBtn() {
try {
var b = document.getElementById("retroThemeBtn"), st = document.getElementById("stage");
if (!b || b.hidden || !st) return;
var r = st.getBoundingClientRect();
if (!r || r.width < 10) return;
var bh = 34;
try { bh = Math.max(30, b.offsetHeight || 34); } catch (eH) {}
var gy = r.bottom - 14;
var y = gy - 2 - bh;
y = Math.min(window.innerHeight - bh - 4, Math.max(4, y));
/* center on the stage's real horizontal center (the viewport center only matches it
   when the stage sits in the middle of the viewport) */
var scx = r.left + r.width / 2;
try {
var cbEl = b.offsetParent;
if (cbEl && cbEl !== document.body && cbEl !== document.documentElement) {
var cbr = cbEl.getBoundingClientRect();
scx -= cbr.left + (cbEl.clientLeft || 0);
}
} catch (eCB) {}
b.style.left = (Math.round(scx * 10) / 10) + "px";
b.style.top = Math.round(y) + "px";
b.style.transform = "translateX(-50%)";
try { b.style.whiteSpace = "nowrap"; } catch (eW) {}
} catch (e) {}
}
function repinCanvasUI() {
try {
try { if (typeof positionScaleTabs === "function") positionScaleTabs(); } catch (e1) {}
try { if (typeof positionSpeedBtn === "function") positionSpeedBtn(); } catch (e2) {}
try { if (typeof positionPoseSkip === "function") positionPoseSkip(); } catch (e3) {}
try { if (typeof positionPhotoUploadBtn === "function") positionPhotoUploadBtn(); } catch (e4) {}
try { if (typeof positionChatCorner === "function") positionChatCorner(); } catch (e5) {}
try { if (typeof positionAutoBtn === "function") positionAutoBtn(); } catch (e6) {}
try { if (typeof positionRetroBtn === "function") positionRetroBtn(); } catch (e7) {}
try { if (typeof positionTrackBtn === "function") positionTrackBtn(); } catch (e8) {}
try { if (typeof positionAutoProg === "function") positionAutoProg(); } catch (e9) {}
} catch (e) {}
}
function syncRetroBtn() {
try {
var b = document.getElementById("retroThemeBtn");
if (!b) return;
var onMain = true;
try { onMain = (typeof currentPanelName === "undefined" || !currentPanelName); } catch (eM) { onMain = true; }
var running = false;
try { running = (typeof autoRunning !== "undefined" && !!autoRunning); } catch (eR) {}
b.hidden = !(onMain || running);
if (b.hidden) return;
try { paintRetroBtn(); } catch (eP2) {}
try { positionRetroBtn(); } catch (eP) {}
} catch (e) {}
}
(function () {
try {
var b = document.getElementById("retroThemeBtn");
if (b && !b._wired) { b._wired = true; b.addEventListener("click", function () { try { toggleRetroTheme(); } catch (e) {} }); }
} catch (eW) {}
try { restoreRetroTheme(); } catch (eR2) {}
try { syncRetroBtn(); } catch (eS) {}
try { repinCanvasUI(); } catch (eRP0) {}
try {
window.addEventListener("scroll", function () { try { positionRetroBtn(); } catch (e) {} }, { passive: true });
window.addEventListener("resize", function () { try { positionRetroBtn(); syncRetroBtn(); } catch (e) {} });
if (window.visualViewport) window.visualViewport.addEventListener("resize", function () { try { positionRetroBtn(); } catch (e) {} });
} catch (eL) {}
try { setInterval(function () { try { positionRetroBtn(); } catch (e) {} }, 1500); } catch (eI) {}
try {
if (typeof ResizeObserver === "function") {
var retroRO = new ResizeObserver(function () { try { positionRetroBtn(); } catch (eRO) {} });
var retroStage = document.getElementById("stage");
if (retroStage) retroRO.observe(retroStage);
retroRO.observe(document.documentElement);
if (document.body) retroRO.observe(document.body);
}
window.addEventListener("orientationchange", function () { try { positionRetroBtn(); } catch (eOC) {} });
window.addEventListener("load", function () { try { positionRetroBtn(); } catch (eLD) {} });
} catch (eRO2) {}
try {
if (document.readyState === "complete") { try { repinCanvasUI(); } catch (eRL) {} }
else window.addEventListener("load", function () { try { repinCanvasUI(); } catch (eRL2) {} });
setTimeout(function () { try { repinCanvasUI(); } catch (eRT) {} }, 800);
} catch (eL2) {}
})();

