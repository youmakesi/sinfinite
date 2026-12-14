var CANVAS_STEPS = [1, 0.8, 0.6, 0.45];
var CANVAS_MIN = 0.45, CANVAS_MAX = 2;
var canvasScale = 1;
var canvasNaturalW = 0;
function measureCanvasNatural() {
try {
var st = document.getElementById("stage");
if (!st) return canvasNaturalW;
var ow = st.style.width, om = st.style.maxWidth, ol = st.style.marginLeft, orr = st.style.marginRight;
st.style.width = "";
st.style.maxWidth = "";
st.style.marginLeft = "";
st.style.marginRight = "";
var r = st.getBoundingClientRect();
var w = (r && r.width) || 0;
st.style.width = ow;
st.style.maxWidth = om;
st.style.marginLeft = ol;
st.style.marginRight = orr;
if (w > 40) canvasNaturalW = w;
return canvasNaturalW;
} catch (e) { return canvasNaturalW; }
}
function nearestCanvasStep(s) {
var best = CANVAS_STEPS[0], bd = 99;
for (var i = 0; i < CANVAS_STEPS.length; i++) {
var d = Math.abs(CANVAS_STEPS[i] - s);
if (d < bd) { bd = d; best = CANVAS_STEPS[i]; }
}
return best;
}
function applyCanvasScale(s, snap) {
try {
s = +s || CANVAS_MIN;
s = Math.min(CANVAS_MAX, Math.max(CANVAS_MIN, s));
canvasScale = snap ? (s > 1.02 ? Math.round(s * 10) / 10 : nearestCanvasStep(s)) : s;
var st = document.getElementById("stage");
if (st) {
var nat = canvasNaturalW > 40 ? canvasNaturalW : ((st.getBoundingClientRect() || {}).width || 300);
if (canvasScale <= 1) {
st.style.maxWidth = "";
st.style.width = Math.max(120, Math.round(nat * canvasScale)) + "px";
st.style.marginLeft = "";
st.style.marginRight = "";
st.style.justifySelf = "";
try { document.body.classList.remove("canvasZoomed"); } catch (eB3) {}
} else {
var zw = Math.round(nat * canvasScale);
var gridMode = false;
try { gridMode = window.matchMedia && window.matchMedia("(min-width:900px)").matches; } catch (eG) {}
st.style.maxWidth = "none";
st.style.width = zw + "px";
if (gridMode) {
st.style.marginLeft = "auto";
st.style.marginRight = "auto";
st.style.justifySelf = "";
try { document.body.classList.add("canvasZoomed"); } catch (eB) {}
} else {
var pw = (st.parentElement && st.parentElement.clientWidth) || nat;
var mg = Math.round((pw - zw) / 2);
st.style.marginLeft = mg + "px";
st.style.marginRight = mg + "px";
st.style.justifySelf = "";
try { document.body.classList.remove("canvasZoomed"); } catch (eB2) {}
}
}
}
} catch (e) {}
repositionAfterScale();
}
function scaleStepDown() {
try {
if (canvasScale > 1.02) { applyCanvasScale(1, true); return; }
var cur = nearestCanvasStep(canvasScale);
var i = CANVAS_STEPS.indexOf(cur);
applyCanvasScale(CANVAS_STEPS[(i + 1) % CANVAS_STEPS.length], true);
} catch (e) {}
}
function repositionAfterScale() {
try { if (typeof syncTitleH === "function") syncTitleH(); } catch (eT) {}
try { if (typeof positionScaleTabs === "function") positionScaleTabs(); } catch (e) {}
try { if (typeof positionSpeedBtn === "function") positionSpeedBtn(); } catch (e2) {}
try { if (typeof positionTrackBtn === "function") positionTrackBtn(); } catch (e3) {}
try { if (typeof positionPhotoUploadBtn === "function") positionPhotoUploadBtn(); } catch (e4) {}
try { if (typeof syncPoseSkip === "function") syncPoseSkip(); } catch (e5) {}
try { if (typeof positionLipArrow === "function") positionLipArrow(); } catch (e6) {}
try {
if (typeof pinCornerDials === "function") pinCornerDials();
else {
try { if (typeof positionGuidesBtn === "function") positionGuidesBtn(); } catch (eG) {}
try { if (typeof positionPhotoNag === "function") positionPhotoNag(); } catch (eN) {}
}
} catch (e7) {}
try { if (typeof syncCalDock === "function") syncCalDock(); } catch (e8) {}
}
function refreshCanvasScale() {
try { measureCanvasNatural(); } catch (e) {}
try { applyCanvasScale(canvasScale, true); } catch (e2) {}
}
function syncTitleH() {
try {
var h = 26;
try { var h1 = document.querySelector("body > h1"); if (h1) h = Math.round(h1.getBoundingClientRect().height) || 26; } catch (eH) {}
try { document.body.style.setProperty("--titleH", (h + 22) + "px"); } catch (eS) {}
} catch (e) {}
}
function tabsModalOpen() {
try {
var a = document.getElementById("howtoModal");
if (a && !a.hidden) return true;
var b = document.getElementById("uploadChoiceModal");
if (b && !b.hidden) return true;
} catch (eM) {}
return false;
}
function positionScaleTabs() {
try {
var st = document.getElementById("stage");
if (!st) return;
var r = st.getBoundingClientRect();
var L = document.getElementById("scaleLeftBtn"), R = document.getElementById("scaleRightBtn"), B = document.getElementById("scaleBottomBtn");
if (!L && !R && !B) return;
function hideAll() { try { if (L) L.hidden = true; } catch (eH1) {} try { if (R) R.hidden = true; } catch (eH2) {} try { if (B) B.hidden = true; } catch (eH3) {} }
if (!r || r.width < 10) { hideAll(); return; }
if (tabsModalOpen()) { hideAll(); return; }
var vh = 500;
try { vh = window.innerHeight || 500; } catch (eV) {}
if (r.bottom < 80 || r.top > vh - 80) { hideAll(); return; }
var showSides = true;
try { if (typeof canvasScale === "number" && canvasScale > 1.02) showSides = false; } catch (eZ) {}
if (r.height < 150) showSides = false;
try { if (r.height > vh - 32) showSides = false; } catch (eH) {}
try { if (L) L.hidden = !showSides; } catch (eS1) {}
try { if (R) R.hidden = !showSides; } catch (eS2) {}
try { if (B) B.hidden = false; } catch (eS3) {}
var my = r.top + r.height / 2, mx = r.left + r.width / 2;
var tuck = 0;
try { tuck = (typeof canvasScale === "number" && canvasScale > 1.02) ? 18 : 0; } catch (eT) {}
function pin(el, x, y) {
try {
x = Math.min(window.innerWidth - 20, Math.max(20, x));
y = Math.min(window.innerHeight - 16, Math.max(16, y));
el.style.left = Math.round(x) + "px";
el.style.top = Math.round(y) + "px";
} catch (e) {}
}
if (L) pin(L, r.left + tuck, my);
if (R) pin(R, r.right - tuck, my);
if (B) pin(B, mx, r.bottom);
} catch (e) {}
}
function wireScaleTab(id, dir, vertical) {
try {
var el = document.getElementById(id);
if (!el || el._scaleWired) return;
el._scaleWired = true;
var sx = 0, sy = 0, s0 = 1, t0 = 0, dragging = false, lastTap = 0, lastDragEnd = 0;
el.addEventListener("pointerdown", function (e) {
try { if (typeof autoHandsOff === "function" && autoHandsOff()) return; } catch (eAH) {}
try {
sx = e.clientX; sy = e.clientY; s0 = canvasScale; t0 = performance.now(); dragging = false;
try { el.setPointerCapture(e.pointerId); } catch (eC) {}
e.preventDefault();
} catch (err) {}
});
el.addEventListener("pointermove", function (e) {
try {
if (t0 <= 0) return;
var dx = e.clientX - sx, dy = e.clientY - sy;
if (!dragging && Math.hypot(dx, dy) < 8) return;
dragging = true;
var d = vertical ? dy : dx * dir;
applyCanvasScale(s0 + d / 350, false);
} catch (err) {}
});
function end(e) {
try {
if (t0 <= 0) return;
var wasDrag = dragging;
var quick = performance.now() - t0 < 400;
t0 = 0; dragging = false;
if (!wasDrag && quick) { lastTap = performance.now(); scaleStepDown(); }
else { if (wasDrag) lastDragEnd = performance.now(); applyCanvasScale(canvasScale, true); }
} catch (err) {}
}
el.addEventListener("pointerup", end);
el.addEventListener("click", function () {
try {
if (performance.now() - lastDragEnd < 800) return;
if (performance.now() - lastTap > 600) scaleStepDown();
} catch (e) {}
});
el.addEventListener("pointercancel", function () { try { t0 = 0; dragging = false; applyCanvasScale(canvasScale, true); } catch (e) {} });
} catch (e) {}
}
(function () {
function bootScaleTabs() {
try { syncTitleH(); } catch (eT) {}
try { measureCanvasNatural(); } catch (e) {}
try { applyCanvasScale(1, true); } catch (e2) {}
try { wireScaleTab("scaleLeftBtn", -1, false); } catch (e3) {}
try { wireScaleTab("scaleRightBtn", 1, false); } catch (e4) {}
try { wireScaleTab("scaleBottomBtn", 1, true); } catch (e5) {}
try { positionScaleTabs(); } catch (e6) {}
}
try {
if (document.readyState !== "loading") bootScaleTabs();
else document.addEventListener("DOMContentLoaded", bootScaleTabs);
} catch (e) {}
try { window.addEventListener("scroll", function () { try { positionScaleTabs(); } catch (eS) {} }, { passive: true }); } catch (e) {}
try { window.addEventListener("resize", function () { try { syncTitleH(); } catch (eT) {} try { refreshCanvasScale(); } catch (eR) {} }); } catch (e) {}
try { if (window.visualViewport) window.visualViewport.addEventListener("resize", function () { try { syncTitleH(); } catch (eT2) {} try { refreshCanvasScale(); } catch (eV) {} }); } catch (e) {}
})();

