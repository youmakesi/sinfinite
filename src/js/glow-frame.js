var t = performance.now() / 1000;
var dx = Math.cos(t * 0.8) * 6 * GROOVE;
var dy = Math.sin(t * 0.8) * 8 * GROOVE - bass * 8 * GROOVE;
curDX = dx; curDY = dy;
ctx.clearRect(0, 0, W, H);
var iw = 0, ih = 0, cover = 1, dw = W, dh = H;
var paX = 0, paY = 0, paS = 1;
if (!ready) {
ctx.fillStyle = "#07030f"; ctx.fillRect(0, 0, W, H);
} else {
iw = robot.naturalWidth; ih = robot.naturalHeight;
if (!iw || !ih) { cover = 1; dw = W; dh = H; }
else {
cover = Math.max(W / iw, H / ih) * (1.07 + bass * 0.012 * GROOVE);
try { if (typeof poseDrawAdjust === "function") { var pa = poseDrawAdjust(); paX = pa.ox; paY = pa.oy; paS = pa.s; } } catch (ePA) {}
dw = iw * cover * paS; dh = ih * cover * paS;
ctx.drawImage(robot, (W - dw) / 2 + dx + paX, (H - dh) / 2 + dy + paY, dw, dh);
}
}
imgCover = cover * paS; imgOX = (W - dw) / 2 + dx + paX; imgOY = (H - dh) / 2 + dy + paY;
var cx = MX * W + dx * 0.4, cy = MY * H + dy * 0.4 + 50;
var mw = MW * W, eyL = ELY * H + dy * 0.4, eyR = ERY * H + dy * 0.4, er = ES * W;
try { if ((typeof LMODE === "string") && LMODE !== "human") er = Math.min(er, 0.15 * W); } catch (eER) {}
var exL = (ELX + EXX) * W + dx * 0.4, exR = (ERX + EXX) * W + dx * 0.4;

if (fxActive()) {
var winking = performance.now() < winkUntil;
if (LMODE === "human" && ready) {

if (EYEON && eyeSet) {
drawEyeHuman(exL, eyL, ES * W * 1.4, mids);
if (!winking) { drawEyeHuman(exR, eyR, ES * W * 1.4, mids); }
else {
ctx.save();
ctx.strokeStyle = "rgba(20,10,10,.9)"; ctx.lineWidth = Math.max(4, er * 0.28); ctx.lineCap = "round";
ctx.beginPath(); ctx.moveTo(exR - er * 0.9, eyR); ctx.lineTo(exR + er * 0.9, eyR); ctx.stroke();
ctx.restore();
}
}
if (MOUTHON && mouthSet) drawJawHuman(cx, cy, mw, mids);
drawOrbs();
} else {
ctx.globalCompositeOperation = "lighter";

var ax = (W - dw) / 2 + dx + paX + pinkFracX() * dw;
 var ay = (H - dh) / 2 + dy + paY + pinkFracY(0.165) * dh + 50;
try { PINKPX = ax; PINKPY = ay; PINKOX = (W - dw) / 2 + dx + paX; PINKOY = (H - dh) / 2 + dy + paY + 50; PINKDW = dw; PINKDH = dh; } catch (eP) {}

if (PINKORB && !((typeof orbsHidden !== "undefined") && orbsHidden)) {
glow(ax, ay, (34 + bass * 44) * (0.5 + GLOWB * 0.5), "rgba(216,112,255,A)", Math.min(1, (0.30 + bass * 0.5) * GLOWB));
glow(ax, ay, (14 + bass * 16) * (0.5 + GLOWB * 0.5), "rgba(240,220,255,A)", Math.min(1, (0.5 + bass * 0.5) * GLOWB));
}

if (EYEON) {
glow(exL, eyL, er * (0.9 + bass * 1.0) * (0.5 + GLOWB * 0.5), "rgba(60,230,255,A)", Math.min(1, (0.15 + bass * 0.4) * GLOWB));
if (!winking) glow(exR, eyR, er * (0.9 + bass * 1.0) * (0.5 + GLOWB * 0.5), "rgba(60,230,255,A)", Math.min(1, (0.15 + bass * 0.4) * GLOWB));
}
drawOrbs();
ctx.globalCompositeOperation = "source-over";
if (EYEON && winking) {

ctx.save();
ctx.fillStyle = "#05070c";
ctx.beginPath(); ctx.ellipse(exR, eyR, er * 1.15, er * 1.35, 0, 0, Math.PI * 2); ctx.fill();
ctx.strokeStyle = "rgba(120,240,255,.95)"; ctx.lineWidth = Math.max(5, er * 0.12); ctx.lineCap = "round";
ctx.beginPath(); ctx.moveTo(exR - er * 0.85, eyR); ctx.lineTo(exR + er * 0.85, eyR); ctx.stroke();
ctx.restore();
}

if (MOUTHON) {
var mhBase = Math.max(10, (14 + mids * 95) * MSIZE);
try { var mstr2 = (typeof MOTIONSTR !== "undefined") ? MOTIONSTR : 1; mstr2 = Math.min(2.5, Math.max(0, mstr2)); mhBase = Math.max(10, Math.min(mhBase * mstr2, 220 * MSIZE)); } catch (e) {}

var rdrv = { mw: mw, mh: mhBase, corner: 0, cross: 0, inner: 0.7, feather: 2, press: 0, rain: 0 };
try { if (typeof robotMouthDrive === "function") rdrv = robotMouthDrive(mw, mhBase); } catch (eDrv) {}
var rmw = Math.max(6, rdrv.mw), rmh = Math.max(4, rdrv.mh);
var rEdge = [120, 240, 255], rBar = [160, 250, 255], rFill = [6, 60, 72];
try { rEdge = hexToRgb(MEDGE); } catch (eC) {}
try { rBar = hexToRgb(MBAR); } catch (eC2) {}
try { rFill = hexToRgb(MFILL); } catch (eC3) {}
if (typeof lipArtOn === "function" && lipArtOn()) { try { drawLipArt(cx, cy, rmw, mids); } catch (eLA) {} } else {
ctx.save();
ctx.translate(cx, cy); ctx.rotate(MROT * Math.PI / 180); ctx.translate(-cx, -cy);
ctx.save();
ctx.shadowBlur = (26 + mids * 70) * Math.min(2, GLOWB) * (1 + rdrv.feather / 12 * 1.5);
ctx.shadowColor = "rgba(" + rEdge[0] + "," + rEdge[1] + "," + rEdge[2] + ",1)";
ctx.fillStyle = "rgba(" + rFill[0] + "," + rFill[1] + "," + rFill[2] + "," + (0.55 + 0.35 * rdrv.inner).toFixed(2) + ")";
ctx.strokeStyle = "rgba(" + rEdge[0] + "," + rEdge[1] + "," + rEdge[2] + "," + Math.min(1, 0.45 + mids * 0.55).toFixed(2) + ")";
ctx.lineWidth = 4;

var rainP = ((typeof rdrv.rain === "number") ? rdrv.rain : 0);
if (rainP) {
var Dp = rainP * (rmh * 0.5 + 7), hwP = rmw / 2, hhP = rmh / 2;
ctx.beginPath();
ctx.moveTo(cx - hwP, cy - hhP);
ctx.quadraticCurveTo(cx, cy - hhP + Dp * 2, cx + hwP, cy - hhP);
ctx.quadraticCurveTo(cx + hwP + hhP * 0.8, cy, cx + hwP, cy + hhP);
ctx.quadraticCurveTo(cx, cy + hhP + Dp * 2, cx - hwP, cy + hhP);
ctx.quadraticCurveTo(cx - hwP - hhP * 0.8, cy, cx - hwP, cy - hhP);
ctx.closePath();
} else rr(cx - rmw / 2, cy - rmh / 2, rmw, rmh, rmh / 2);
ctx.fill(); ctx.stroke();
ctx.shadowBlur = 0;
ctx.fillStyle = "rgba(" + rBar[0] + "," + rBar[1] + "," + rBar[2] + "," + Math.min(1, 0.25 + mids * 0.75).toFixed(2) + ")";
for (var i = 0; i < 9; i++) {
var v = Math.max(0.08, Math.min(1.2, bars[i]));
var bh = Math.max(2, v * (rmh * 0.72));

var edgeF = Math.abs(i - 4) / 4;
var bx = cx - rmw / 2 + (rmw / 10) * (i + 1);

var ryn = Math.max(-1, Math.min(1, (bx - cx) / Math.max(1, rmw / 2)));
var bcy = cy + rdrv.corner * edgeF * rmh * 0.18 + rdrv.cross * rmh * 0.10 + ((typeof rdrv.rain === "number") ? rdrv.rain : 0) * (1 - ryn * ryn) * (rmh * 0.55 + 7);
var topH = (bh / 2) * (1 + rdrv.cross * 0.5), botH = (bh / 2) * (1 - rdrv.cross * 0.5);
rr(bx - 3, bcy - topH, 6, Math.max(2, topH + botH), 3); ctx.fill();
}
ctx.restore();
ctx.restore();
}
}
}
}

if (typeof EXPORT_BLEND !== "undefined" && EXPORT_BLEND) { try { softBlendLegacyTake(); } catch (e) {} }
if (GUIDES) {
var gh = LMODE === "human" ? 0.16 * H * MSIZE : Math.max(24, (14 + mids * 95) * MSIZE);
drawGuides(cx, cy, mw, gh);
}

function syncPhotoStyleUI() {
var glow = (typeof photoStyle !== "undefined" && photoStyle === "glow");
var om = document.getElementById("orbMods"), lm = document.getElementById("legacyMods");
if (om) om.hidden = glow;
if (lm) lm.hidden = !glow;

var st = document.getElementById("suiteToggleBtn");
if (st) {
st.classList.toggle("avatar", !glow);
st.classList.toggle("glow", !!glow);
try {
var segs = st.querySelectorAll(".seg");
for (var si = 0; si < segs.length; si++) {
var isGlowSeg = segs[si].getAttribute("data-suite") === "glow";
segs[si].classList.toggle("on", isGlowSeg === !!glow);
}
} catch (eS) {}
}
}
function setPhotoStyle(s, silent) {
photoStyle = (s === "glow") ? "glow" : "orbs";

if (!silent && photoStyle === "orbs") {
try { if (typeof setAvatarMode === "function") setAvatarMode(true, { keepPanel: true }); } catch (e) {}
}
try {
if (photoStyle === "glow") {
LMODE = "robot";
try { if (typeof hideLipArrow === "function") hideLipArrow(); } catch (e) {}
var m = document.getElementById("modeEl"); if (m) m.value = "robot";
mouthSet = false; eyeSet = false;
if (!ORBS.length) ORBS.push({ color: "#ffd166", x: 0.84, y: 0.2, r: 0.06, wd: 1, a: 0.8, on: true, spd: 1, dst: 1.8, bounce: true, thrust: false, squish: false, pulse: false, swing: false, wag: false });
selectedOrb = 0;
try { GUIDES = true; } catch (e) {}
try { if (typeof syncGuidesBtn === "function") syncGuidesBtn(); } catch (eG3) {}
try { if (typeof collapseAllMods === "function") collapseAllMods(); } catch (e) {}
try { if (typeof renderOrbs === "function") renderOrbs(); } catch (e) {}
try { if (typeof markSelectedOrb === "function") markSelectedOrb(); } catch (e) {}
try { if (typeof syncPartUI === "function") syncPartUI(); } catch (e) {}
try { if (typeof syncPosUI === "function") syncPosUI(); } catch (e) {}
} else {
try { if (typeof collapseAllMods === "function") collapseAllMods(); } catch (e) {}
try { if (typeof renderMorphs === "function") renderMorphs(); } catch (e) {}
}
} catch (e) {}
syncPhotoStyleUI();
if (!silent) { try { note(photoStyle === "glow" ? "\uD83E\uDD16 Robot-glow suite on — visor, colors and sliders live under this panel. Tap \uD83D\uDC64 Avatar orbs to go back." : "\uD83D\uDC64 Avatar orb modules on."); } catch (e2) {} }
try { if (typeof parkOnPanel === "function") { var p = document.getElementById("calPanel"); if (p && !p.hidden) parkOnPanel(p); } } catch (e) {}
}
function legacyFreshPhoto() {
try { mouthSet = false; eyeSet = false; } catch (e) {}
try { ORBS.length = 0; } catch (e) {}
try { ORBS.push({ color: "#ffd166", x: 0.84, y: 0.2, r: 0.06, wd: 1, a: 0.8, on: true, spd: 1, dst: 1.8, bounce: true, thrust: false, squish: false, pulse: false, swing: false, wag: false }); } catch (e) {}
try { selectedOrb = 0; } catch (e) {}
LMODE = "robot";
try { var m = document.getElementById("modeEl"); if (m) m.value = "robot"; } catch (e) {}
try { if (typeof renderOrbs === "function") renderOrbs(); } catch (e) {}
try { if (typeof markSelectedOrb === "function") markSelectedOrb(); } catch (e) {}
try { if (typeof syncPartUI === "function") syncPartUI(); } catch (e) {}
try { if (typeof syncPosUI === "function") syncPosUI(); } catch (e) {}
try { if (typeof collapseAllMods === "function") collapseAllMods(); } catch (e) {}
}
function legacyDrawFrame() {

try { if (typeof photoStyle === "undefined" || photoStyle !== "glow") return false; } catch (e) { return false; }
var t = performance.now() / 1000;

var spd = 1;
try { spd = (typeof speedFactor === "function") ? speedFactor() : ((typeof MORPH_SPEED === "number" && MORPH_SPEED >= 0) ? MORPH_SPEED : 1); } catch (e) {}
var pausedG = false;
try { pausedG = !!motionPaused; } catch (ePG) {}
var sIdxG = 3;
try { if (typeof swayIdx === "number") sIdxG = swayIdx; } catch (eSG) {}
try {
var stillK = Math.min(1, spd), flowK = pausedG ? 0 : Math.min(spd, 3);
var bbG = 0;
try { bbG = pausedG ? 0 : bass; } catch (eBG) {}
if (typeof swayClock !== "undefined" && typeof swayLastT !== "undefined") {
if (!swayLastT) swayLastT = t;
if (!pausedG) swayClock += Math.min(0.05, Math.max(0, t - swayLastT)) * spd;
swayLastT = t;
var swG = [Math.cos(swayClock * 0.8) * 6, Math.sin(swayClock * 0.8) * 8];
try { if (typeof swayShape === "function") swG = swayShape(swayClock * 0.8, sIdxG); } catch (eWG) {}
var dx = swG[0] * GROOVE * stillK;
var dy = (swG[1] * GROOVE - bbG * 8 * GROOVE * flowK) * stillK;
} else {
var swG2 = [Math.cos(t * spd * 0.8) * 6, Math.sin(t * spd * 0.8) * 8];
try { if (typeof swayShape === "function") swG2 = swayShape(t * spd * 0.8, sIdxG); } catch (eWG2) {}
var dx = swG2[0] * GROOVE * stillK;
var dy = (swG2[1] * GROOVE - bbG * 8 * GROOVE * flowK) * stillK;
}
} catch (e2) {
var dx = Math.cos(t * 0.8) * 6 * GROOVE;
var dy = Math.sin(t * 0.8) * 8 * GROOVE - bass * 8 * GROOVE;
var spd = 1;
}
curDX = dx; curDY = dy;
ctx.clearRect(0, 0, W, H);
var iw = 0, ih = 0, cover = 1, dw = W, dh = H;
var paX = 0, paY = 0, paS = 1;
if (!ready) {
ctx.fillStyle = "#07030f"; ctx.fillRect(0, 0, W, H);
} else {
iw = robot.naturalWidth; ih = robot.naturalHeight;
if (!iw || !ih) { cover = 1; dw = W; dh = H; }
else {
cover = Math.max(W / iw, H / ih) * (1.07 + bbG * 0.012 * GROOVE * flowK);
try { if (typeof poseDrawAdjust === "function") { var pa = poseDrawAdjust(); paX = pa.ox; paY = pa.oy; paS = pa.s; } } catch (ePA) {}
dw = iw * cover * paS; dh = ih * cover * paS;
ctx.drawImage(robot, (W - dw) / 2 + dx + paX, (H - dh) / 2 + dy + paY, dw, dh);
}
}
imgCover = cover * paS; imgOX = (W - dw) / 2 + dx + paX; imgOY = (H - dh) / 2 + dy + paY;
var cx = MX * W + dx * 0.4, cy = MY * H + dy * 0.4 + 50;
var mw = MW * W, eyL = ELY * H + dy * 0.4, eyR = ERY * H + dy * 0.4, er = ES * W;
try { if ((typeof LMODE === "string") && LMODE !== "human") er = Math.min(er, 0.15 * W); } catch (eER) {}
var exL = (ELX + EXX) * W + dx * 0.4, exR = (ERX + EXX) * W + dx * 0.4;

if (fxActive()) {
var winking = performance.now() < winkUntil;
if (LMODE === "human" && ready) {

if (EYEON && eyeSet) {
drawEyeHuman(exL, eyL, ES * W * 1.4, mids);
if (!winking) { drawEyeHuman(exR, eyR, ES * W * 1.4, mids); }
else {
ctx.save();
ctx.strokeStyle = "rgba(20,10,10,.9)"; ctx.lineWidth = Math.max(4, er * 0.28); ctx.lineCap = "round";
ctx.beginPath(); ctx.moveTo(exR - er * 0.9, eyR); ctx.lineTo(exR + er * 0.9, eyR); ctx.stroke();
ctx.restore();
}
}
if (MOUTHON && mouthSet) drawJawHuman(cx, cy, mw, mids);
drawOrbs();
} else {
ctx.globalCompositeOperation = "lighter";

var ax = (W - dw) / 2 + dx + paX + pinkFracX() * dw;
var ay = (H - dh) / 2 + dy + paY + pinkFracY(0.165) * dh + 50;
try { PINKPX = ax; PINKPY = ay; PINKOX = (W - dw) / 2 + dx + paX; PINKOY = (H - dh) / 2 + dy + paY + 50; PINKDW = dw; PINKDH = dh; } catch (eP) {}

if (PINKORB && !((typeof orbsHidden !== "undefined") && orbsHidden)) {
glow(ax, ay, (34 + bass * 44) * (0.5 + GLOWB * 0.5), "rgba(216,112,255,A)", Math.min(1, (0.30 + bass * 0.5) * GLOWB));
glow(ax, ay, (14 + bass * 16) * (0.5 + GLOWB * 0.5), "rgba(240,220,255,A)", Math.min(1, (0.5 + bass * 0.5) * GLOWB));
}

if (EYEON) {
glow(exL, eyL, er * (0.9 + bass * 1.0) * (0.5 + GLOWB * 0.5), "rgba(60,230,255,A)", Math.min(1, (0.15 + bass * 0.4) * GLOWB));
if (!winking) glow(exR, eyR, er * (0.9 + bass * 1.0) * (0.5 + GLOWB * 0.5), "rgba(60,230,255,A)", Math.min(1, (0.15 + bass * 0.4) * GLOWB));
}
drawOrbs();
ctx.globalCompositeOperation = "source-over";
if (EYEON && winking) {

ctx.save();
ctx.fillStyle = "#05070c";
ctx.beginPath(); ctx.ellipse(exR, eyR, er * 1.15, er * 1.35, 0, 0, Math.PI * 2); ctx.fill();
ctx.strokeStyle = "rgba(120,240,255,.95)"; ctx.lineWidth = Math.max(5, er * 0.12); ctx.lineCap = "round";
ctx.beginPath(); ctx.moveTo(exR - er * 0.85, eyR); ctx.lineTo(exR + er * 0.85, eyR); ctx.stroke();
ctx.restore();
}

if (MOUTHON) {
var mhBase = Math.max(10, (14 + mids * 95) * MSIZE);
try { var mstr2 = (typeof MOTIONSTR !== "undefined") ? MOTIONSTR : 1; mstr2 = Math.min(2.5, Math.max(0, mstr2)); mhBase = Math.max(10, Math.min(mhBase * mstr2, 220 * MSIZE)); } catch (e) {}

var rdrv = { mw: mw, mh: mhBase, corner: 0, cross: 0, inner: 0.7, feather: 2, press: 0, rain: 0 };
try { if (typeof robotMouthDrive === "function") rdrv = robotMouthDrive(mw, mhBase); } catch (eDrv) {}
var rmw = Math.max(6, rdrv.mw), rmh = Math.max(4, rdrv.mh);
var rEdge = [120, 240, 255], rBar = [160, 250, 255], rFill = [6, 60, 72];
try { rEdge = hexToRgb(MEDGE); } catch (eC) {}
try { rBar = hexToRgb(MBAR); } catch (eC2) {}
try { rFill = hexToRgb(MFILL); } catch (eC3) {}
if (typeof lipArtOn === "function" && lipArtOn()) { try { drawLipArt(cx, cy, rmw, mids); } catch (eLA) {} } else {
ctx.save();
ctx.translate(cx, cy); ctx.rotate(MROT * Math.PI / 180); ctx.translate(-cx, -cy);
ctx.save();
ctx.shadowBlur = (26 + mids * 70) * Math.min(2, GLOWB) * (1 + rdrv.feather / 12 * 1.5);
ctx.shadowColor = "rgba(" + rEdge[0] + "," + rEdge[1] + "," + rEdge[2] + ",1)";
ctx.fillStyle = "rgba(" + rFill[0] + "," + rFill[1] + "," + rFill[2] + "," + (0.55 + 0.35 * rdrv.inner).toFixed(2) + ")";
ctx.strokeStyle = "rgba(" + rEdge[0] + "," + rEdge[1] + "," + rEdge[2] + "," + Math.min(1, 0.45 + mids * 0.55).toFixed(2) + ")";
ctx.lineWidth = 4;

var rainP = ((typeof rdrv.rain === "number") ? rdrv.rain : 0);
if (rainP) {
var Dp = rainP * (rmh * 0.5 + 7), hwP = rmw / 2, hhP = rmh / 2;
ctx.beginPath();
ctx.moveTo(cx - hwP, cy - hhP);
ctx.quadraticCurveTo(cx, cy - hhP + Dp * 2, cx + hwP, cy - hhP);
ctx.quadraticCurveTo(cx + hwP + hhP * 0.8, cy, cx + hwP, cy + hhP);
ctx.quadraticCurveTo(cx, cy + hhP + Dp * 2, cx - hwP, cy + hhP);
ctx.quadraticCurveTo(cx - hwP - hhP * 0.8, cy, cx - hwP, cy - hhP);
ctx.closePath();
} else rr(cx - rmw / 2, cy - rmh / 2, rmw, rmh, rmh / 2);
ctx.fill(); ctx.stroke();
ctx.shadowBlur = 0;
ctx.fillStyle = "rgba(" + rBar[0] + "," + rBar[1] + "," + rBar[2] + "," + Math.min(1, 0.25 + mids * 0.75).toFixed(2) + ")";
for (var i = 0; i < 9; i++) {
var v = Math.max(0.08, Math.min(1.2, bars[i]));
var bh = Math.max(2, v * (rmh * 0.72));

var edgeF = Math.abs(i - 4) / 4;
var bx = cx - rmw / 2 + (rmw / 10) * (i + 1);

var ryn = Math.max(-1, Math.min(1, (bx - cx) / Math.max(1, rmw / 2)));
var bcy = cy + rdrv.corner * edgeF * rmh * 0.18 + rdrv.cross * rmh * 0.10 + ((typeof rdrv.rain === "number") ? rdrv.rain : 0) * (1 - ryn * ryn) * (rmh * 0.55 + 7);
var topH = (bh / 2) * (1 + rdrv.cross * 0.5), botH = (bh / 2) * (1 - rdrv.cross * 0.5);
rr(bx - 3, bcy - topH, 6, Math.max(2, topH + botH), 3); ctx.fill();
}
ctx.restore();
ctx.restore();
}
}
}
}

if (typeof EXPORT_BLEND !== "undefined" && EXPORT_BLEND) { try { softBlendLegacyTake(); } catch (e) {} }
if (GUIDES) {
var gh = LMODE === "human" ? 0.16 * H * MSIZE : Math.max(24, (14 + mids * 95) * MSIZE);
drawGuides(cx, cy, mw, gh);
}
try { if (typeof drawExportWatermark === "function") drawExportWatermark(); } catch (e) {}
return true;
}
(function () {
var st = document.getElementById("suiteToggleBtn");
if (st) st.addEventListener("click", function () {
try {
var glow = (typeof photoStyle !== "undefined" && photoStyle === "glow");
if (typeof setAvatarMode === "function") setAvatarMode(glow, { keepPanel: true });
} catch (e) {}
});
try { syncPhotoStyleUI(); } catch (e) {}
})();

