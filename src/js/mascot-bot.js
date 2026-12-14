var robot = new Image();
try { robot.crossOrigin = "anonymous"; } catch (eCO) {}
var ready = false;
robot.onload = function () { ready = true; try { buildRobotDark(); } catch (eBDH) {} };

var MASCOT_IMAGES = [((window.SINFINITE_BASE||"")+"src/assets/mascot/mascot-1.jpg"), ((window.SINFINITE_BASE||"")+"src/assets/mascot/mascot-2.jpg"), ((window.SINFINITE_BASE||"")+"src/assets/mascot/mascot-3.jpg"), ((window.SINFINITE_BASE||"")+"src/assets/mascot/mascot-4.jpg"), ((window.SINFINITE_BASE||"")+"src/assets/mascot/mascot-5.jpg"), ((window.SINFINITE_BASE||"")+"src/assets/mascot/mascot-6.jpg"), ((window.SINFINITE_BASE||"")+"src/assets/mascot/mascot-7.jpg"), ((window.SINFINITE_BASE||"")+"src/assets/mascot/mascot-8.jpg"), ((window.SINFINITE_BASE||"")+"src/assets/mascot/mascot-9.jpg"), ((window.SINFINITE_BASE||"")+"src/assets/mascot/mascot-10.jpg")];
var MASCOT_LS_KEY = "mascotPoseIdx";
function mascotStoredIdx() {
try {
var v = window.localStorage.getItem(MASCOT_LS_KEY);
var n = parseInt(v, 10);
if (isFinite(n) && n >= 0 && n < MASCOT_IMAGES.length) return n;
} catch (e) {}
return -1;
}
function mascotStoreIdx(n) { try { window.localStorage.setItem(MASCOT_LS_KEY, String(n)); } catch (e) {} }
var mascotIdx = mascotStoredIdx();
if (mascotIdx < 0) mascotIdx = Math.floor(Math.random() * MASCOT_IMAGES.length);
else mascotIdx = (mascotIdx + 1) % MASCOT_IMAGES.length;
var mascotSrc = MASCOT_IMAGES[mascotIdx];
mascotStoreIdx(mascotIdx);
function resetMascotPhoto() {
try { if (typeof showMascot === "function") { showMascot((typeof mascotIdx === "number" ? mascotIdx : -1) + 1); return; } } catch (eS) {}
mascotIdx = (mascotIdx + 1) % MASCOT_IMAGES.length;
mascotSrc = MASCOT_IMAGES[mascotIdx];
mascotStoreIdx(mascotIdx);
try { mascotPlayT = 0; } catch (e) {}
try { ready = false; } catch (e) {}
robot.src = mascotSrc;
}
robot.src = mascotSrc;

function preloadHeavyMedia() {
try {
MASCOT_IMAGES.forEach(function (s) { try { if (s === mascotSrc) return; var im = new Image(); try { im.crossOrigin = "anonymous"; } catch (eCO) {} im.src = s; } catch (e) {} });
} catch (e) {}
try { if (typeof watermarkDecal !== "undefined" && watermarkDecal && !watermarkDecal.src) watermarkDecal.src = ((window.SINFINITE_BASE||"")+"src/assets/branding/watermark.png"); } catch (e) {}
}
try {
if ("requestIdleCallback" in window) requestIdleCallback(function () { preloadHeavyMedia(); }, { timeout: 9000 });
else setTimeout(preloadHeavyMedia, 2500);
} catch (e) { try { setTimeout(preloadHeavyMedia, 2500); } catch (e2) {} }
var mascotPlayT = 0;
function maybeRotateMascot() {
try {
try { if (typeof motionPaused !== "undefined" && motionPaused) return; } catch (eP) {}
if (typeof avatarMode !== "undefined" && avatarMode) return;
if (typeof customMode !== "undefined" && customMode) return;
if (typeof song === "undefined" || !song || song.paused || song.ended) return;
mascotPlayT += 1;
if (mascotPlayT < 15) return;
mascotPlayT = 0;
try { if (typeof showMascot === "function") { showMascot((typeof mascotIdx === "number" ? mascotIdx : 0) + 1); return; } } catch (eS) {}
mascotIdx = (typeof mascotIdx === "number" ? mascotIdx + 1 : 1) % MASCOT_IMAGES.length;
mascotSrc = MASCOT_IMAGES[mascotIdx];
try { if (typeof mascotStoreIdx === "function") mascotStoreIdx(mascotIdx); } catch (e) {}
try { ready = false; } catch (e) {}
robot.src = mascotSrc;
} catch (e) {}
}
setInterval(maybeRotateMascot, 1000);
try { song.addEventListener("ended", function () { try { mascotPlayT = 0; } catch (e) {} }); } catch (e) {}

function drawMascotFx(dx, dy, dw, dh, paX, paY, bb, winking) {

 var _bmx = 0.4955, _bmy = 0.5083;
 try { if (typeof MX === "number" && isFinite(MX)) _bmx = MX; } catch (eBX) {}
 try { if (typeof MY === "number" && isFinite(MY)) _bmy = MY; } catch (eBY) {}
 var cx = _bmx * W + dx * 0.4, cy = _bmy * H + dy * 0.4 + 50;
 var mw = 0.1484 * W;
 var exL = 0.436 * W + dx * 0.4, exR = 0.562 * W + dx * 0.4;
 var eyL = 0.458 * H + dy * 0.4, eyR = 0.456 * H + dy * 0.4, er = 0.028 * W;
ctx.globalCompositeOperation = "lighter";
 var ax = (W - dw) / 2 + dx + paX + ((typeof pinkFracX === "function") ? pinkFracX() : 0.506) * dw;
 var ay = (H - dh) / 2 + dy + paY + ((typeof pinkFracY === "function") ? pinkFracY(0.165) : 0.165) * dh;
try { PINKPX = ax; PINKPY = ay; PINKOX = (W - dw) / 2 + dx + paX; PINKOY = (H - dh) / 2 + dy + paY; PINKDW = dw; PINKDH = dh; } catch (eP) {}
if (PINKORB && !((typeof orbsHidden !== "undefined") && orbsHidden)) {
glow(ax, ay, (34 + bass * 44) * (0.5 + GLOWB * 0.5), "rgba(216,112,255,A)", Math.min(1, (0.30 + bass * 0.5) * GLOWB));
glow(ax, ay, (14 + bass * 16) * (0.5 + GLOWB * 0.5), "rgba(240,220,255,A)", Math.min(1, (0.5 + bass * 0.5) * GLOWB));
}
glow(exL, eyL, er * (0.9 + bass * 1.0) * (0.5 + GLOWB * 0.5), "rgba(60,230,255,A)", Math.min(1, (0.15 + bass * 0.4) * GLOWB));
if (!winking) glow(exR, eyR, er * (0.9 + bass * 1.0) * (0.5 + GLOWB * 0.5), "rgba(60,230,255,A)", Math.min(1, (0.15 + bass * 0.4) * GLOWB));
ctx.globalCompositeOperation = "source-over";
if (winking) {
ctx.save();
ctx.fillStyle = "#05070c";
ctx.beginPath(); ctx.ellipse(exR, eyR, er * 1.15, er * 1.35, 0, 0, Math.PI * 2); ctx.fill();
ctx.strokeStyle = "rgba(120,240,255,.95)"; ctx.lineWidth = Math.max(5, er * 0.12); ctx.lineCap = "round";
ctx.beginPath(); ctx.moveTo(exR - er * 0.85, eyR); ctx.lineTo(exR + er * 0.85, eyR); ctx.stroke();
ctx.restore();
}
var mhBase2 = Math.max(10, 14 + mids * 95);

var rdrv2 = null;
try { if (typeof robotMouthDrive === "function") rdrv2 = robotMouthDrive(mw, mhBase2); } catch (eDrv2) {}
if (!rdrv2) rdrv2 = { mw: mw, mh: mhBase2, corner: 0, cross: 0, inner: 0.7, feather: 2, press: 0, rain: 0 };
var rmw2 = Math.max(6, rdrv2.mw), rmh2 = Math.max(4, rdrv2.mh);
if (typeof lipArtOn === "function" && lipArtOn()) { try { drawLipArt(cx, cy, rmw2, mids); } catch (eLA2) {} } else {
ctx.save();
ctx.shadowBlur = (10 + mids * 30) * (1 + rdrv2.feather / 12 * 1.5);
try { ctx.shadowColor = hexToRgba((typeof MEDGE !== "undefined") ? MEDGE : "#78f0ff", 1); } catch (eSh2) { ctx.shadowColor = "rgba(120,240,255,1)"; }
try { ctx.fillStyle = hexToRgba((typeof MFILL !== "undefined") ? MFILL : "#063c48", 0.55 + 0.35 * rdrv2.inner); } catch (eF2) { ctx.fillStyle = "rgba(6,60,72,.82)"; }
try { ctx.strokeStyle = hexToRgba((typeof MEDGE !== "undefined") ? MEDGE : "#78f0ff", Math.min(1, 0.45 + mids * 0.55)); } catch (eS2) { ctx.strokeStyle = "rgba(120,240,255," + Math.min(1, 0.45 + mids * 0.55).toFixed(2) + ")"; }
ctx.lineWidth = 4;

var rainP2 = ((typeof rdrv2.rain === "number") ? rdrv2.rain : 0);
if (rainP2) {
var Dp2 = rainP2 * (rmh2 * 0.5 + 7), hwP2 = rmw2 / 2, hhP2 = rmh2 / 2;
ctx.beginPath();
ctx.moveTo(cx - hwP2, cy - hhP2);
ctx.quadraticCurveTo(cx, cy - hhP2 + Dp2 * 2, cx + hwP2, cy - hhP2);
ctx.quadraticCurveTo(cx + hwP2 + hhP2 * 0.8, cy, cx + hwP2, cy + hhP2);
ctx.quadraticCurveTo(cx, cy + hhP2 + Dp2 * 2, cx - hwP2, cy + hhP2);
ctx.quadraticCurveTo(cx - hwP2 - hhP2 * 0.8, cy, cx - hwP2, cy - hhP2);
ctx.closePath();
} else rr(cx - rmw2 / 2, cy - rmh2 / 2, rmw2, rmh2, rmh2 / 2);
ctx.fill(); ctx.stroke();
ctx.shadowBlur = 0;
try { ctx.fillStyle = hexToRgba((typeof MBAR !== "undefined") ? MBAR : "#a0faff", Math.min(1, 0.25 + mids * 0.75)); } catch (eB2) { ctx.fillStyle = "rgba(160,250,255," + Math.min(1, 0.25 + mids * 0.75).toFixed(2) + ")"; }
for (var i = 0; i < 9; i++) {
var v = Math.max(0.08, Math.min(1.2, bars[i]));
var bh = Math.max(2, v * (rmh2 * 0.72));
var edgeF2 = Math.abs(i - 4) / 4;
var bx = cx - rmw2 / 2 + (rmw2 / 10) * (i + 1);

var ryn2 = Math.max(-1, Math.min(1, (bx - cx) / Math.max(1, rmw2 / 2)));
var bcy2 = cy + rdrv2.corner * edgeF2 * rmh2 * 0.18 + rdrv2.cross * rmh2 * 0.10 + ((typeof rdrv2.rain === "number") ? rdrv2.rain : 0) * (1 - ryn2 * ryn2) * (rmh2 * 0.55 + 7);
var topH2 = (bh / 2) * (1 + rdrv2.cross * 0.5), botH2 = (bh / 2) * (1 - rdrv2.cross * 0.5);
rr(bx - 3, bcy2 - topH2, 6, Math.max(2, topH2 + botH2), 3); ctx.fill();
}
ctx.restore();
}
}
requestAnimationFrame(frame);

