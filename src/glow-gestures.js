var legTipShown = { mouth: false, eye: false, orb: false };
var LEG_TIP_TEXT = {
mouth: "💡 Tip: The mouth box splits the lips as it sings — park it right on the lip line.",
eye: "💡 Tip: Eyes can be dragged onto each eye — drop them where they belong.",
orb: "💡 Tip: Pick one dance, then drag the glow where you want it. Only one dance at a time — Still means glow only."
};
function legTouchTip(kind) {
var key = (kind === "mouth" || kind === "mwidth" || kind === "pinch") ? "mouth" : (kind === "eye" ? "eye" : "orb");
if (legTipShown[key]) return;
legTipShown[key] = true;
note(LEG_TIP_TEXT[key]);
}

function mouthGeom() {
var cx = MX * W + curDX * 0.4, cy = MY * H + curDY * 0.4 + 50;
var w = MW * W;
var h = LMODE === "human" ? 0.16 * H * MSIZE : Math.max(24, (14 + mids * 95) * MSIZE);
return { cx: cx, cy: cy, w: w, h: h, rot: MROT * DEG };
}

function toLocalFrame(p, cx, cy, rot) {
var dx = p.x - cx, dy = p.y - cy;
var c = Math.cos(-rot), s = Math.sin(-rot);
return { x: dx * c - dy * s, y: dx * s + dy * c };
}
function handlePos(g) {
var c = Math.cos(g.rot), s = Math.sin(g.rot);
return { x: g.cx + (g.w / 2) * c - (g.h / 2) * s, y: g.cy + (g.w / 2) * s + (g.h / 2) * c };
}

function orbHitIndex(p) {
if (!ORBS || !ORBS.length) return -1;
var bi = -1, bd = 1e9;
for (var k = 0; k < ORBS.length; k++) {
var oo = ORBS[k];
if (!oo || !oo.on) continue;

var rx = Math.max(40, oo.r * W * ((oo.wd === undefined) ? 1 : oo.wd));
var ry = Math.max(40, oo.r * W);
var nx = (p.x - (oo.x * W + curDX * 0.4)) / rx, ny = (p.y - (oo.y * H + curDY * 0.4)) / ry;
var q = nx * nx + ny * ny;
if (q < 1 && q < bd) { bd = q; bi = k; }
}
return bi;
}

function syncPosUI() {
var map = { mxEl: MX, myEl: MY, mwEl: MW, mrotEl: MROT, mheightEl: ((typeof MHEIGHT === "undefined") ? 1 : MHEIGHT), exxEl: EXX, elyEl: ELY, eryEl: ERY, elxEl: ELX, erxEl: ERX, esEl: ES, lipfEl: LIPF, eshEl: ESH, ebobEl: EBOB, mhzEl: MHZ, energyEl: (typeof MOTIONSTR !== "undefined" ? MOTIONSTR : 1) };
for (var id in map) {
var el = document.getElementById(id);
if (!el) continue;
el.value = map[id];
var out = document.getElementById(id.replace("El", "Val"));
if (out) out.textContent = (id === "mrotEl") ? (+map[id]).toFixed(1) + "°" : (+map[id]).toFixed(2);
}
var mc = document.getElementById("mcolEl");
if (mc && typeof MCOL !== "undefined") mc.value = MCOL;
var lt = document.getElementById("lipTypeEl");
if (lt && typeof LIPTYPE !== "undefined") lt.value = LIPTYPE;
var pk2 = document.getElementById("pinkOrbEl");
if (pk2 && typeof PINKORB !== "undefined") pk2.checked = PINKORB;
var hz2 = document.getElementById("hazeOnEl");
if (hz2 && typeof HAZEON !== "undefined") hz2.checked = HAZEON;
var eo3 = document.getElementById("eyeOnEl");
if (eo3 && typeof EYEON !== "undefined") eo3.checked = EYEON;
var mo3 = document.getElementById("mouthOnEl");
if (mo3 && typeof MOUTHON !== "undefined") mo3.checked = MOUTHON;
}

function canGesture() {
try {
if (typeof isGlowMode === "function" ? !isGlowMode() : (typeof photoStyle !== "undefined" && photoStyle !== "glow")) return false;
} catch (e) { return false; }
if (!GUIDES) return false;
var lock = document.getElementById("lockEl");
return !(lock && lock.checked);
}

function legBeginSingle(p) {
var h = legHitTest(p);
if (!h) return null;
if (h.kind === "mouth") {
h.offX = p.x - (MX * W + curDX * 0.4);
h.offY = p.y - (MY * H + curDY * 0.4 + 50);
} else if (h.kind === "eye") {
var shx = (typeof EXX !== "undefined") ? EXX : 0;
var exx = (h.side < 0) ? (ELX + shx) * W + curDX * 0.4 : (ERX + shx) * W + curDX * 0.4;
var eyy = ((h.side < 0) ? ELY : ERY) * H + curDY * 0.4;
h.offX = p.x - exx;
h.offY = p.y - eyy;
} else if (h.kind === "mwidth") {
var g = mouthGeom();
h.lx0 = toLocalFrame(p, g.cx, g.cy, g.rot).x;
h.w0 = MW;
} else if (h.kind === "orb") {
var oo2 = ORBS[h.i];
h.offX = p.x - (oo2.x * W + curDX * 0.4);
h.offY = p.y - (oo2.y * H + curDY * 0.4);
} else if (h.kind === "pink") {
h.offX = p.x - ((typeof PINKPX === "number") ? PINKPX : p.x);
h.offY = p.y - ((typeof PINKPY === "number") ? PINKPY : p.y);
}
return h;
}

function legHitTest(p) {
var g = mouthGeom();
var hp = handlePos(g);
var mouthOn = (typeof MOUTHON === "undefined") || MOUTHON;
var eyeOn = (typeof EYEON === "undefined") || EYEON;

var oi = orbHitIndex(p);
if (oi >= 0) return { kind: "orb", i: oi };

if ((typeof PINKORB === "undefined") || PINKORB) {
try {
var pkx = (typeof PINKPX === "number") ? PINKPX : -9999, pky = (typeof PINKPY === "number") ? PINKPY : -9999;
if (Math.hypot(p.x - pkx, p.y - pky) < 52) return { kind: "pink" };
} catch (eP) {}
}
if (mouthOn) {
var l0 = toLocalFrame(p, g.cx, g.cy, g.rot);
var inBox = Math.abs(l0.x) < g.w / 2 + 34 && Math.abs(l0.y) < g.h / 2 + 34;
var deepIn = Math.abs(l0.x) < g.w / 2 - 6 && Math.abs(l0.y) < g.h / 2 - 6;
if (!deepIn && Math.hypot(p.x - hp.x, p.y - hp.y) < 44) return { kind: "mwidth", cx: g.cx, cy: g.cy, rot: g.rot, w: g.w };
if (inBox) return { kind: "mouth" };
} else return null;
if (!eyeOn) return null;
var eyL = ELY * H + curDY * 0.4, eyR = ERY * H + curDY * 0.4, er = Math.max(54, ES * W * 1.4 * 1.15);
var shx2 = (typeof EXX !== "undefined") ? EXX : 0;
var exL = (ELX + shx2) * W + curDX * 0.4, exR = (ERX + shx2) * W + curDX * 0.4;

var dL = Math.hypot(p.x - exL, p.y - eyL), dR = Math.hypot(p.x - exR, p.y - eyR);
if (dL < er && dL <= dR) return { kind: "eye", side: -1 };
if (dR < er && dR < dL) return { kind: "eye", side: 1 };
return null;
}

var Lpointers = {};
var Lgesture = null;

stage.addEventListener("pointerdown", function (e) {
try { if (typeof autoHandsOff === "function" && autoHandsOff()) return; } catch (eAH) {}
var lock0 = document.getElementById("lockEl");
if (!GUIDES && !(lock0 && lock0.checked)) {

var probe = null;
try { probe = legHitTest(stagePoint(e)); } catch (err) { probe = null; }
if (probe && probe.kind) {
try { guidesHiddenForTake = false; } catch (err2) {}
setGuidesBox(true);
} else return;
}
if (!canGesture()) return;
try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(false)) { try { if (typeof poseFrameEditNote === "function") poseFrameEditNote(); } catch (ePN) {} return; } } catch (errPL) {}
try { stage.setPointerCapture(e.pointerId); } catch (err) {}
Lpointers[e.pointerId] = stagePoint(e);
var ids = Object.keys(Lpointers);
if (ids.length === 2) {
var p0 = Lpointers[ids[0]], p1 = Lpointers[ids[1]];

var oi0 = (Lgesture && Lgesture.kind === "orb") ? Lgesture.i : -1;
if (oi0 < 0) oi0 = orbHitIndex(p0);
if (oi0 < 0) oi0 = orbHitIndex(p1);
if (oi0 >= 0 && ORBS[oi0]) {
Lgesture = { kind: "orbpinch", i: oi0, d0: pdist(p0, p1), r0: ORBS[oi0].r };
} else if ((typeof MOUTHON === "undefined") || MOUTHON) {
Lgesture = { kind: "pinch", d0: pdist(p0, p1), a0: pang(p0, p1), mw0: MW, ms0: MSIZE, rot0: MROT };
} else {

Lgesture = null;
}
} else if (ids.length === 1) {
Lgesture = legBeginSingle(Lpointers[ids[0]]);
}

if (Lgesture && Lgesture.kind) {
popToMod(Lgesture.kind === "mouth" || Lgesture.kind === "mwidth" || Lgesture.kind === "pinch" ? "mouth" : (Lgesture.kind === "eye" ? "eyes" : "orbs"));
legTouchTip(Lgesture.kind);
if ((Lgesture.kind === "orb" || Lgesture.kind === "orbpinch") && ORBS[Lgesture.i]) {
selectedOrb = Lgesture.i;
markSelectedOrb();
}
}
if (Lgesture && e.cancelable) e.preventDefault();
});
stage.addEventListener("pointermove", function (e) {
try { if (typeof autoHandsOff === "function" && autoHandsOff()) return; } catch (eAH) {}
if (Lpointers[e.pointerId] === undefined) {
if (canGesture()) stage.style.cursor = legHitTest(stagePoint(e)) ? "move" : "";
return;
}
Lpointers[e.pointerId] = stagePoint(e);
var ids = Object.keys(Lpointers);
if (Lgesture && Lgesture.kind === "pinch" && ids.length >= 2) {
try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(false)) return; } catch (ePL) {}
if ((typeof MOUTHON !== "undefined") && !MOUTHON) return;
var a = Lpointers[ids[0]], b = Lpointers[ids[1]];
var s = pdist(a, b) / Math.max(1, Lgesture.d0);
MW = clampNum(Lgesture.mw0 * s, 0.05, 0.5);
MSIZE = clampNum(Lgesture.ms0 * s, 0.3, 2.5);
var da = pang(a, b) - Lgesture.a0;
if (da > 180) da -= 360; if (da < -180) da += 360;
MROT = clampNum(Lgesture.rot0 + da, -45, 45);
mouthSet = true;
syncPosUI();
return;
}
if (Lgesture && Lgesture.kind === "orbpinch" && ids.length >= 2) {
try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(false)) return; } catch (ePL) {}
var a2 = Lpointers[ids[0]], b2 = Lpointers[ids[1]];
var s2 = pdist(a2, b2) / Math.max(1, Lgesture.d0);
ORBS[Lgesture.i].r = clampNum(Lgesture.r0 * s2, 0.01, 0.3);
syncOrbRow(Lgesture.i);
return;
}
if (!Lgesture || ids.length !== 1) return;
try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(false)) return; } catch (ePL) {}
var p = Lpointers[ids[0]];
if (Lgesture.kind === "mouth") {
if ((typeof MOUTHON !== "undefined") && !MOUTHON) return;
MX = clampNum((p.x - Lgesture.offX - curDX * 0.4) / W, 0, 1);
MY = clampNum((p.y - Lgesture.offY - curDY * 0.4 - 50) / H, 0, 1);
mouthSet = true;
syncPosUI();
} else if (Lgesture.kind === "orb") {
var oo = ORBS[Lgesture.i];
if (oo) {
oo.x = clampNum((p.x - Lgesture.offX - curDX * 0.4) / W, 0, 1);
oo.y = clampNum((p.y - Lgesture.offY - curDY * 0.4) / H, 0, 1);
syncOrbRow(Lgesture.i);
}
} else if (Lgesture.kind === "pink") {
try {
var fdw = (typeof PINKDW === "number" && PINKDW > 0) ? PINKDW : W;
var fdh = (typeof PINKDH === "number" && PINKDH > 0) ? PINKDH : H;
var fox = (typeof PINKOX === "number") ? PINKOX : 0, foy = (typeof PINKOY === "number") ? PINKOY : 0;
PINKX = clampNum((p.x - Lgesture.offX - fox) / fdw, -0.5, 1.5);
PINKY = clampNum((p.y - Lgesture.offY - foy) / fdh, -0.5, 1.5);
PINKSET = true;
} catch (eP) {}
} else if (Lgesture.kind === "eye") {
if ((typeof EYEON !== "undefined") && !EYEON) return;
eyeSet = true;
var eyNew = clampNum((p.y - Lgesture.offY - curDY * 0.4) / H, 0, 1);
if (Lgesture.side < 0) ELY = eyNew; else ERY = eyNew;

var shx3 = (typeof EXX !== "undefined") ? EXX : 0;
var exx = clampNum((p.x - Lgesture.offX - curDX * 0.4) / W - shx3, -0.2, 1.2);
if (Lgesture.side < 0) ELX = clampNum(exx, 0, 1); else ERX = clampNum(exx, 0, 1);
syncPosUI();
} else if (Lgesture.kind === "mwidth") {
if ((typeof MOUTHON !== "undefined") && !MOUTHON) return;
var l = toLocalFrame(p, Lgesture.cx, Lgesture.cy, Lgesture.rot);
MW = clampNum(Lgesture.w0 + (l.x - Lgesture.lx0) / W, 0.05, 0.5);
mouthSet = true;
syncPosUI();
}
});
function legEndPointer(e) {
try { if (typeof autoHandsOff === "function" && autoHandsOff()) return; } catch (eAH) {}
delete Lpointers[e.pointerId];
var left = Object.keys(Lpointers);

try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(false)) { Lgesture = null; return; } } catch (errPL) {}
Lgesture = (left.length === 1 && canGesture()) ? legBeginSingle(Lpointers[left[0]]) : null;
}
stage.addEventListener("pointerup", legEndPointer);
stage.addEventListener("pointercancel", legEndPointer);

function popToMod(name) {
var mod = document.querySelector('#calPanel .mod[data-mod="' + name + '"]');
if (!mod) return;
document.querySelectorAll("#calPanel .mod").forEach(function (m) { if (m !== mod) m.classList.add("collapsed"); });
mod.classList.remove("collapsed");
try { mod.scrollIntoView({ block: "nearest" }); } catch (e) {}
mod.classList.remove("flash");
void mod.offsetWidth;
mod.classList.add("flash");
}
