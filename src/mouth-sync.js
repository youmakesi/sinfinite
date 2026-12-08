function lipFineTuneIndex() {
try {
if (typeof MORPHS === "undefined" || !MORPHS) return -1;
for (var i = 0; i < MORPHS.length; i++) {
var m = MORPHS[i];
if (m && typeof m.label === "string" && /lip sync/i.test(m.label)) return i;
}
} catch (e) {}
return -1;
}

var lipArrowSeen = {};
function lipArrowKey() {
try { if (typeof robot !== "undefined" && robot && robot.src) return robot.src; } catch (e) {}
try { if (typeof currentPhotoHash === "string" && currentPhotoHash) return currentPhotoHash; } catch (e2) {}
return "avatar";
}
function positionLipArrow() {
try {
var b = document.getElementById("lipArrowBtn");
if (!b || b.hidden) return;
var st = document.getElementById("stage");
if (!st || typeof MORPHS === "undefined" || !MORPHS) return;
var ai = -1;
for (var i = 0; i < MORPHS.length; i++) {
var m = MORPHS[i];
if (m && m.on && (m.mode === "split" || m.mode === "flap")) { ai = i; break; }
}
if (ai < 0) ai = lipFineTuneIndex();
if (ai < 0 || !MORPHS[ai]) { b.hidden = true; return; }
var r = st.getBoundingClientRect();
var ax = 0.5, ay = 0.5, dx = 0, dy = 0;
try { ax = MORPHS[ai].x; ay = MORPHS[ai].y; } catch (e) {}
try { dx = (typeof curDX === "number") ? curDX * 0.4 : 0; dy = (typeof curDY === "number") ? curDY * 0.4 : 0; } catch (e2) {}
var sx = r.left + (ax * W + dx) / W * r.width;
var sy = r.top + (ay * H + dy) / H * r.height;
b.style.left = Math.min(window.innerWidth - 70, Math.max(70, sx)) + "px";
b.style.top = Math.max(64, sy - 86) + "px";
} catch (e) {}
}
function maybeShowLipArrow() {
try {
var b = document.getElementById("lipArrowBtn");
if (!b) return;
if (typeof isAvatar !== "function" || !isAvatar()) { b.hidden = true; return; }
try { if (typeof isGlowMode === "function" && isGlowMode()) { b.hidden = true; return; } } catch (e) {}
var cal = document.getElementById("calPanel");
if (!cal || cal.hidden) { b.hidden = true; return; }
try { if (typeof photoSource === "string" && photoSource === "creator-mascot") { b.hidden = true; return; } } catch (e) {}
try { if (typeof audioPlaying === "function" && audioPlaying()) return; } catch (e) {}
var k = lipArrowKey();
if (lipArrowSeen[k]) { b.hidden = true; return; }
lipArrowSeen[k] = true;
b.hidden = false;
positionLipArrow();
} catch (e) {}
}
function hideLipArrow() { try { var b = document.getElementById("lipArrowBtn"); if (b) b.hidden = true; } catch (e) {} }

(function () {
var b = document.getElementById("lipArrowBtn");
if (b) b.addEventListener("click", function () {
try { hideLipArrow(); } catch (e) {}
try {
var ft = (typeof lipFineTuneIndex === "function") ? lipFineTuneIndex() : -1;
if (ft >= 0 && typeof popToMorph === "function") popToMorph(ft);
} catch (e) {}
});

try { if (typeof song !== "undefined" && song && song.addEventListener) song.addEventListener("play", function () { try { hideLipArrow(); } catch (e) {} }); } catch (e) {}
try { if (typeof chatEl !== "undefined" && chatEl && chatEl.addEventListener) chatEl.addEventListener("play", function () { try { hideLipArrow(); } catch (e2) {} }); } catch (e) {}

try {
window.addEventListener("scroll", function () { try { positionLipArrow(); } catch (e) {} }, { passive: true });
window.addEventListener("resize", function () { try { positionLipArrow(); } catch (e) {} });
} catch (e) {}
})();

document.querySelectorAll("#calPanel .mod-head").forEach(function (h) {
h.addEventListener("click", function () {
var mod = h.parentElement;
var willOpen = mod.classList.contains("collapsed");
document.querySelectorAll("#calPanel .mod").forEach(function (m) { m.classList.add("collapsed"); });
if (willOpen) mod.classList.remove("collapsed");
});
});

var pointers = {};
var gesture = null;
var activeGestureIndex = -1;
var tapCandidate = null;

var cardSyncQueued = false;
function queueCardSync(mi) {
if (cardSyncQueued) return;
cardSyncQueued = true;
try {
requestAnimationFrame(function () {
cardSyncQueued = false;
try { if (typeof syncMasterCard === "function") syncMasterCard(mi); } catch (e) {}

try {
if (typeof cardIndexForMorph === "function" && typeof syncMorphRow === "function") {
var openCi = (typeof openCardCi === "number") ? openCardCi : -1;
var tapCi = cardIndexForMorph(mi);
if (openCi >= 0 && openCi !== tapCi) syncMorphRow(openCi);
}
} catch (e2) {}
});
} catch (e) { cardSyncQueued = false; }
}
function morphHitIndex(p2) {
if (!MORPHS || !MORPHS.length) return -1;
var bi = -1, bd = 1e9;
for (var k = 0; k < MORPHS.length; k++) {
var mp = MORPHS[k];
if (!mp || !mp.on) continue;
var rr2 = Math.max(48, mp.r * W);
var q = Math.hypot(p2.x - (mp.x * W + curDX * 0.4), p2.y - (mp.y * H + curDY * 0.4)) / rr2;
if (q < 1.4 && q < bd) { bd = q; bi = k; }
}
return bi;
}
function pdist(a2, b2) { return Math.hypot(a2.x - b2.x, a2.y - b2.y); }
function pang(a2, b2) { return Math.atan2(b2.y - a2.y, b2.x - a2.x) / DEG; }
function beginSingle(p2) {
var i = morphHitIndex(p2);
if (i < 0) return null;
try { if (typeof flashCollapseBar === "function") flashCollapseBar(); } catch (eF) {} try { if (typeof flashFlowBar === "function") flashFlowBar(); } catch (eF2) {}
var mp = MORPHS[i];

return { kind: "morph", i: i, offX: p2.x - (mp.x * W + curDX * 0.4), offY: p2.y - (mp.y * H + curDY * 0.4), gdx: curDX, gdy: curDY, sx: mp.x, sy: mp.y };
}
stage.addEventListener("pointerdown", function (e) {
try { if (typeof autoHandsOff === "function" && autoHandsOff()) return; } catch (eAH) {}
try { if (typeof hideLipArrow === "function") hideLipArrow(); } catch (errA) {}

try {
if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(false)) {
try {
var lp = stagePoint(e);
try { stage.setPointerCapture(e.pointerId); } catch (errC) {}
pointers[e.pointerId] = lp;
var lh = -1;
try { lh = morphHitIndex(lp); } catch (errH) {}
if (lh >= 0 && MORPHS[lh]) {
activeGestureIndex = lh;
gesture = null;
try { openMorphCard(lh); } catch (errO) {}
try { maybeTouchTip(lh); } catch (errT) {}
try { tapCandidate = { mi: lh, x: e.clientX, y: e.clientY, t: performance.now() }; } catch (errTC) { tapCandidate = null; }
} else { gesture = null; activeGestureIndex = -1; tapCandidate = null; }
} catch (errL) {}
try { if (typeof poseFrameEditNote === "function") poseFrameEditNote(); } catch (errN) {}
if (e.cancelable) e.preventDefault();
return;
}
} catch (errL0) {}

try {
if (typeof stopAlignMode !== "undefined" && stopAlignMode &&
typeof customPoseUrls !== "undefined" && customPoseUrls && customPoseUrls.length > 1 &&
typeof customMode !== "undefined" && customMode) {
var sp = document.getElementById("stopPanel");
if (sp && !sp.hidden) {
try { stage.setPointerCapture(e.pointerId); } catch (errC) {}
pointers[e.pointerId] = stagePoint(e);
try {
if (!gesture) { for (var ak in pointers) { if (+ak !== e.pointerId) delete pointers[ak]; } }
} catch (eHealA) {}
tapCandidate = null;
var aids = Object.keys(pointers);
if (aids.length === 1) {
var aa = (typeof customPoseAlign !== "undefined" && customPoseAlign) ? customPoseAlign[customPoseIdx] : null;
if (!aa) { try { ensurePoseAlign(customPoseUrls.length); aa = customPoseAlign[customPoseIdx]; } catch (eAA) {} }
gesture = { kind: "alignpan", i: customPoseIdx, sx: pointers[aids[0]].x, sy: pointers[aids[0]].y, x0: aa ? aa.x : 0, y0: aa ? aa.y : 0 };
} else if (aids.length === 2) {
var pAA = pointers[aids[0]], pAB = pointers[aids[1]];
var ab0 = (typeof customPoseAlign !== "undefined" && customPoseAlign) ? customPoseAlign[customPoseIdx] : null;
gesture = { kind: "alignpinch", i: customPoseIdx, d0: pdist(pAA, pAB), s0: ab0 ? ab0.s : 1 };
}
activeGestureIndex = -1;
if (gesture && e.cancelable) e.preventDefault();
return;
}
}
} catch (errA) {}

try { if (typeof isGlowMode === "function" && isGlowMode()) return; } catch (err0) {}

if (typeof isAvatar === "function" && !isAvatar()) {
try { stage.setPointerCapture(e.pointerId); } catch (err) {}
pointers[e.pointerId] = stagePoint(e);
gesture = null; activeGestureIndex = -1; tapCandidate = null;
return;
}

try {
if (typeof audioPlaying === "function" && audioPlaying()) {
if (typeof showGuidesBriefly === "function") showGuidesBriefly();
} else if (typeof GUIDES !== "undefined" && !GUIDES && (typeof guidesPref === "undefined" || guidesPref !== "remove")) {

if (typeof setGuidesPref === "function") setGuidesPref("keep");
else {
try { guidesHiddenForTake = false; } catch (e2) {}
if (typeof setGuidesBox === "function") setGuidesBox(true);
else GUIDES = true;
}
}
} catch (err) {}
try { stage.setPointerCapture(e.pointerId); } catch (err) {}
pointers[e.pointerId] = stagePoint(e);

try {
if (!gesture) {
for (var pk in pointers) { if (+pk !== e.pointerId) delete pointers[pk]; }
}
} catch (eHeal) {}

if (tapCandidate) {
try {
if (Math.hypot(e.clientX - tapCandidate.x, e.clientY - tapCandidate.y) > 12) tapCandidate = null;
} catch (e2) { tapCandidate = null; }
}
var ids = Object.keys(pointers);
if (ids.length === 1) {

var hit = morphHitIndex(pointers[ids[0]]);
if (hit < 0 || !MORPHS[hit]) { gesture = null; activeGestureIndex = -1; tapCandidate = null; }
else {
activeGestureIndex = hit;
gesture = beginSingle(pointers[ids[0]]);

if (gesture) {

openMorphCard(hit);
maybeTouchTip(hit);
try { tapCandidate = { mi: hit, x: e.clientX, y: e.clientY, t: performance.now() }; } catch (e2) { tapCandidate = null; }
}
}
} else if (ids.length === 2) {

if (activeGestureIndex >= 0 && MORPHS[activeGestureIndex]) {
tapCandidate = null;
var p0 = pointers[ids[0]], p1 = pointers[ids[1]];
gesture = { kind: "morphpinch", i: activeGestureIndex, d0: pdist(p0, p1), a0: pang(p0, p1), r0: MORPHS[activeGestureIndex].r, ang0: MORPHS[activeGestureIndex].ang || 0 };
} else {

var hit2 = morphHitIndex(pointers[e.pointerId]);
if (hit2 >= 0 && MORPHS[hit2]) {
activeGestureIndex = hit2;
var q0 = pointers[ids[0]], q1 = pointers[ids[1]];
gesture = { kind: "morphpinch", i: hit2, d0: pdist(q0, q1), a0: pang(q0, q1), r0: MORPHS[hit2].r, ang0: MORPHS[hit2].ang || 0 };
tapCandidate = null;
openMorphCard(hit2); maybeTouchTip(hit2);
} else { gesture = null; activeGestureIndex = -1; }
}
} else {

tapCandidate = null;
}
if (gesture && e.cancelable) e.preventDefault();
});
stage.addEventListener("pointermove", function (e) {
try { if (typeof autoHandsOff === "function" && autoHandsOff()) return; } catch (eAH) {}
var isAlignTouch = false;
try { isAlignTouch = !!(gesture && (gesture.kind === "alignpan" || gesture.kind === "alignpinch")); } catch (eAT) {}
if (!isAlignTouch) { try { if (typeof isGlowMode === "function" && isGlowMode()) return; } catch (err0) {} }
if (pointers[e.pointerId] === undefined) {
try { stage.style.cursor = (typeof isAvatar === "function" && isAvatar() && morphHitIndex(stagePoint(e)) >= 0) ? "move" : ""; } catch (err) {}
return;
}
pointers[e.pointerId] = stagePoint(e);

try {
if (gesture && typeof audioPlaying === "function" && audioPlaying() && !guidesHiddenForTake && typeof showGuidesBriefly === "function") showGuidesBriefly();
} catch (e2) {}
var ids = Object.keys(pointers);
if (gesture && gesture.kind === "alignpan" && ids.length === 1) {

try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(false)) return; } catch (ePL) {}
var pA1 = pointers[ids[0]];
try {
var al1 = (typeof customPoseAlign !== "undefined" && customPoseAlign) ? customPoseAlign[gesture.i] : null;
if (al1 && typeof W !== "undefined" && W > 0 && typeof H !== "undefined" && H > 0) {
al1.x = Math.min(0.45, Math.max(-0.45, gesture.x0 + (pA1.x - gesture.sx) / W));
al1.y = Math.min(0.45, Math.max(-0.45, gesture.y0 + (pA1.y - gesture.sy) / H));
try { if (typeof syncAlignOut === "function") syncAlignOut(); } catch (eAO) {}
}
} catch (eAM) {}
return;
}
if (gesture && gesture.kind === "alignpinch" && ids.length >= 2) {

try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(false)) return; } catch (ePL) {}
try {
var A2 = pointers[ids[0]], B2 = pointers[ids[1]];
var al2 = (typeof customPoseAlign !== "undefined" && customPoseAlign) ? customPoseAlign[gesture.i] : null;
if (al2) {
al2.s = Math.min(2.5, Math.max(0.5, gesture.s0 * pdist(A2, B2) / Math.max(1, gesture.d0)));
try { if (typeof syncAlignOut === "function") syncAlignOut(); } catch (eAO2) {}
}
} catch (eAM2) {}
return;
}
if (gesture && gesture.kind === "morphpinch" && ids.length >= 2) {

try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(false)) return; } catch (ePL) {}
var masterPinch = masterOf(gesture.i);
var mp = MORPHS[masterPinch];
if (!mp) return;
var A = pointers[ids[0]], B = pointers[ids[1]];
var s = pdist(A, B) / Math.max(1, gesture.d0);
mp.r = clampNum(gesture.r0 * s, 0.04, 0.15);
var da = pang(A, B) - gesture.a0;
if (da > 180) da -= 360; if (da < -180) da += 360;

mp.ang = gesture.ang0 - da;
try { pushMirrorParams(masterPinch); } catch (e) {}
try { if (typeof queueCardSync === "function") queueCardSync(gesture.i); } catch (e) {}
return;
}
if (!gesture || ids.length !== 1) return;
try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(false)) return; } catch (ePL) {}
var p2 = pointers[ids[0]];
if (gesture.kind === "morph") {
var mp2 = MORPHS[gesture.i];
if (mp2) {

var ax = (gesture.gdx !== undefined) ? gesture.gdx : curDX;
var ay = (gesture.gdy !== undefined) ? gesture.gdy : curDY;
mp2.x = clampNum((p2.x - gesture.offX - ax * 0.4) / W, 0, 1);
mp2.y = clampNum((p2.y - gesture.offY - ay * 0.4) / H, 0, 1);

}
}
});
function endPointer(e) {

var wasTap = null;
try { if (tapCandidate && (performance.now() - tapCandidate.t) < 800) wasTap = tapCandidate; } catch (e2) {}
tapCandidate = null;
delete pointers[e.pointerId];
var left = Object.keys(pointers);

if (left.length === 0) {
try { if (gesture && (gesture.kind === "alignpan" || gesture.kind === "alignpinch") && typeof saveStopProgress === "function") saveStopProgress(); } catch (eAS0) {}
gesture = null; activeGestureIndex = -1;
if (wasTap) { try { parkMorphCard(wasTap.mi); } catch (e3) {} }
return;
}

if (gesture && (gesture.kind === "alignpan" || gesture.kind === "alignpinch")) {
try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(false)) { gesture = null; activeGestureIndex = -1; return; } } catch (ePL) {}
try { if (typeof saveStopProgress === "function") saveStopProgress(); } catch (eAS) {}
try {
if (left.length === 1) {
var ap = pointers[left[0]];
var aal = (typeof customPoseAlign !== "undefined" && customPoseAlign) ? customPoseAlign[customPoseIdx] : null;
gesture = { kind: "alignpan", i: customPoseIdx, sx: ap.x, sy: ap.y, x0: aal ? aal.x : 0, y0: aal ? aal.y : 0 };
} else {
var aA = pointers[left[0]], aB = pointers[left[1]];
var aal2 = (typeof customPoseAlign !== "undefined" && customPoseAlign) ? customPoseAlign[customPoseIdx] : null;
gesture = { kind: "alignpinch", i: customPoseIdx, d0: pdist(aA, aB), s0: aal2 ? aal2.s : 1 };
}
} catch (errA2) { gesture = null; activeGestureIndex = -1; }
return;
}
if (activeGestureIndex < 0 || !MORPHS[activeGestureIndex]) { gesture = null; activeGestureIndex = -1; return; }
try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(false)) { gesture = null; activeGestureIndex = -1; return; } } catch (ePL2) {}
try {
var mp = MORPHS[activeGestureIndex];
if (left.length === 1) {
var p = pointers[left[0]];
gesture = { kind: "morph", i: activeGestureIndex, offX: p.x - (mp.x * W + curDX * 0.4), offY: p.y - (mp.y * H + curDY * 0.4), gdx: curDX, gdy: curDY, sx: (gesture && gesture.sx !== undefined) ? gesture.sx : mp.x, sy: (gesture && gesture.sy !== undefined) ? gesture.sy : mp.y, seenOutside: (gesture && gesture.seenOutside) ? true : false };
} else {
var A = pointers[left[0]], B = pointers[left[1]];
gesture = { kind: "morphpinch", i: activeGestureIndex, d0: pdist(A, B), a0: pang(A, B), r0: mp.r, ang0: mp.ang || 0 };
}
} catch (err) { gesture = null; activeGestureIndex = -1; }
}
stage.addEventListener("pointerup", function (e) {
try { if (typeof autoHandsOff === "function" && autoHandsOff()) return; } catch (eAH) {}
var isAlignUp = false;
try { isAlignUp = !!(gesture && (gesture.kind === "alignpan" || gesture.kind === "alignpinch")); } catch (eAU) {}
if (!isAlignUp) { try { if (typeof isGlowMode === "function" && isGlowMode()) return; } catch (err0) {} }
try { endPointer(e); } catch (err1) {}
});
stage.addEventListener("pointercancel", function (e) {
try { if (typeof autoHandsOff === "function" && autoHandsOff()) return; } catch (eAH) {}
var isAlignCx = false;
try { isAlignCx = !!(gesture && (gesture.kind === "alignpan" || gesture.kind === "alignpinch")); } catch (eAC) {}
if (!isAlignCx) { try { if (typeof isGlowMode === "function" && isGlowMode()) return; } catch (err0) {} }
try { endPointer(e); } catch (err1) {}
});
