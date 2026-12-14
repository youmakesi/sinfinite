/* Keeps every stage-anchored overlay control (Retro, Auto Make, track/guides icons, scale tabs, transport and
   speed buttons, splash) attached to the canvas. Re-pins on layout changes, including the switch between a
   scrolling stage (controls position:absolute in document coordinates) and a sticky stage (position:fixed). */
(function () {
var raf = 0;
function repinAll() {
raf = 0;
var fns = ["positionSplash", "positionScaleTabs", "positionSpeedBtn", "positionPoseSkip", "positionPhotoUploadBtn", "positionChatCorner",
"positionAutoBtn", "positionRetroBtn", "positionTrackBtn", "positionGuidesBtn", "positionPhotoNag", "positionLipArrow"];
for (var i = 0; i < fns.length; i++) {
try { var f = window[fns[i]]; if (typeof f === "function") { if (fns[i] === "positionSplash" && typeof splashDone !== "undefined" && splashDone) continue; f(); } } catch (e) {}
}
}
function schedule() { if (!raf) raf = requestAnimationFrame(repinAll); }
window.sfRepinOverlays = repinAll;
try {
var st = document.getElementById("stage");
if (st && typeof ResizeObserver === "function") new ResizeObserver(schedule).observe(st);
if (typeof ResizeObserver === "function") { var ro = new ResizeObserver(schedule); ro.observe(document.documentElement); if (document.body) ro.observe(document.body); }
if (typeof MutationObserver === "function" && document.body) new MutationObserver(schedule).observe(document.body, { attributes: true, attributeFilter: ["class"] });
} catch (e) {}
window.addEventListener("resize", schedule);
window.addEventListener("orientationchange", schedule);
window.addEventListener("load", function () { schedule(); setTimeout(schedule, 400); });
try { if (window.visualViewport) window.visualViewport.addEventListener("resize", schedule); } catch (e2) {}
schedule();
})();
