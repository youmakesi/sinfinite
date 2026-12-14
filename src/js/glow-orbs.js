var ORB_SYNC = false, orbClock = 0, orbLastT = 0;
function orbTick() {
var t = performance.now() / 1000;
if (!orbLastT) orbLastT = t;
var dt = Math.min(0.05, Math.max(0, t - orbLastT));
orbLastT = t;
var m = (typeof mids !== "undefined") ? mids : 0;
var spd = 1;
try { spd = (typeof speedFactor === "function") ? speedFactor() : ((typeof MORPH_SPEED === "number" && MORPH_SPEED > 0) ? MORPH_SPEED : 1); } catch (e) {}
orbClock += dt * (1.1 + m * 2.2) * Math.max(1, spd);
}
function orbPose(o, i) {

var nowMs = 0;
try { nowMs = performance.now(); } catch (e) {}
var previewing = !!(o.previewUntil && nowMs && nowMs < o.previewUntil);
var T = previewing ? (nowMs / 1000) * 3.0 : orbClock;
var ph = ORB_SYNC ? 0 : i * 1.7;
var groove = (typeof GROOVE !== "undefined") ? (0.4 + GROOVE * 0.6) : 1;
var b = (typeof bass !== "undefined") ? bass : 0;
var m = (typeof mids !== "undefined") ? mids : 0;
if (previewing) { b = 0.9; m = 0.9; }
var px = o.x, py = o.y, sx = 1, sy = 1, a = o.a, k = 1, rot = 0;

var spd = (o.spd === undefined) ? 1 : o.spd;
var dst = (o.dst === undefined) ? 1.8 : o.dst;
T *= spd;

if (o.bounce) py -= (0.5 - 0.5 * Math.cos(T * 3.1 + ph)) * 0.036 * (0.35 + b) * groove * dst;
if (o.swing) px += Math.sin(T * 1.7 + ph) * 0.025 * groove * dst;

if (o.thrust) {
var th = Math.pow(0.5 + 0.5 * Math.sin(T * 6.2 + ph), 3);
py -= th * (0.017 + b * 0.04 + m * 0.011) * groove * dst;
px += th * 0.010 * groove * dst * Math.sin(ph * 3.7 + 1.3);
k *= 1 + 0.17 * th * Math.min(dst, 2) * (0.3 + b);
}
if (o.pulse) { var p = Math.sin(T * 4.2 + ph) * (0.35 + b); k *= 1 + 0.20 * p * dst; a *= 1 + 0.35 * p * Math.min(dst, 1.5); }
if (o.squish) { var q = 1 + 0.28 * Math.sin(T * 5.3 + ph) * (0.3 + m) * dst; q = Math.min(2.5, Math.max(0.4, q)); sx *= q; sy /= q; }
if (o.wag) { var w = Math.sin(T * 6.5 + ph); px += w * 0.017 * groove * dst; rot += w * 0.36; }

try { 
var jmax = Math.max(3, o.r * W * 1.25) * 0.6;
var jdx = (px - o.x) * W, jdy = (py - o.y) * H;
var jmm = Math.hypot(jdx, jdy);
if (jmm > jmax && jmm > 0) { var jk2 = jmax / jmm; px = o.x + (jdx * jk2) / W; py = o.y + (jdy * jk2) / H; }
} catch (e) {}
try {
var str0 = (typeof MOTIONSTR !== "undefined") ? MOTIONSTR : 1;
str0 = Math.min(2.5, Math.max(0, str0));
if (str0 !== 1) {
var sdx = (px - o.x) * str0, sdy = (py - o.y) * str0;
var smagPx = Math.hypot(sdx * W, sdy * H), scap = (typeof jmax !== "undefined" ? jmax * 1.8 + 2 : 120);
if (smagPx > scap && smagPx > 0) { var sk = scap / smagPx; sdx *= sk; sdy *= sk; }
px = o.x + sdx; py = o.y + sdy;
k = 1 + (k - 1) * str0;
k = Math.min(1.9, Math.max(0.5, k));
sx = 1 + (sx - 1) * str0; sy = 1 + (sy - 1) * str0;
sx = Math.min(2.5, Math.max(0.4, sx)); sy = Math.min(2.5, Math.max(0.4, sy));
rot = Math.max(-0.8, Math.min(0.8, rot * str0));
}
} catch (e) {}
return { x: px, y: py, k: k, sx: (o.wd === undefined ? 1 : o.wd) * sx, sy: sy, rot: rot,
a: Math.max(0, Math.min(1, a)) };
}

function drawOrbJiggle(o, pose) {
if (!ready) return;
if (!(o.bounce || o.thrust || o.squish || o.swing || o.wag)) return;
var iw = robot.naturalWidth, ih = robot.naturalHeight;
if (!iw || !ih || !imgCover) return;
var bx = o.x * W + curDX * 0.4, by = o.y * H + curDY * 0.4;
var orad = Math.max(1, o.r * W * 1.25);
try { if ((typeof LMODE === "string") && LMODE !== "human") orad = Math.min(orad, 0.3 * W * 1.25); } catch (eOJ) {}

var jx = (pose.x - o.x) * W, jy = (pose.y - o.y) * H;
var jmag = Math.hypot(jx, jy), jmax = orad * 0.6;
if (jmag > jmax) { var jk = jmax / jmag; jx *= jk; jy *= jk; }
if (Math.hypot(jx, jy) < 0.5 && pose.k === 1 && pose.sx === (o.wd || 1) && pose.sy === 1) return;
var sax = bx + jx, say = by + jy;
var sx = (sax - orad - imgOX) / imgCover, sw = 2 * orad / imgCover;
var sy = (say - orad - imgOY) / imgCover, sh = 2 * orad / imgCover;
sx = Math.max(0, sx); sy = Math.max(0, sy);
sw = Math.min(iw - sx, sw); sh = Math.min(ih - sy, sh);
if (sw <= 0 || sh <= 0) return;
var S = Math.max(2, Math.ceil(orad * 2));
var tmp = drawOrbJiggle._tmp || (drawOrbJiggle._tmp = document.createElement("canvas"));
var msk = drawOrbJiggle._mask || (drawOrbJiggle._mask = document.createElement("canvas"));
if (tmp.width !== S || tmp.height !== S) { tmp.width = S; tmp.height = S; }
if (msk.width !== S || msk.height !== S) { msk.width = S; msk.height = S; }
var tc = tmp.getContext("2d");
tc.globalCompositeOperation = "source-over";
tc.clearRect(0, 0, S, S);
try { tc.drawImage(robot, sx, sy, sw, sh, 0, 0, S, S); } catch (e) { return; }
var mc = msk.getContext("2d");
mc.globalCompositeOperation = "source-over";
mc.clearRect(0, 0, S, S);
var R = S / 2;
var rg = mc.createRadialGradient(R, R, R * 0.15, R, R, R);
rg.addColorStop(0, "rgba(0,0,0,1)");
rg.addColorStop(0.30, "rgba(0,0,0,1)");
rg.addColorStop(0.62, "rgba(0,0,0,0.55)");
rg.addColorStop(1, "rgba(0,0,0,0)");
mc.fillStyle = rg;
mc.beginPath(); mc.arc(R, R, R, 0, Math.PI * 2); mc.fill();
tc.globalCompositeOperation = "destination-in";
tc.drawImage(msk, 0, 0);
tc.globalCompositeOperation = "source-over";
var dwx = orad * pose.sx * pose.k, dwy = orad * pose.sy * pose.k;
ctx.save();
ctx.translate(bx, by); ctx.rotate(pose.rot || 0);
ctx.drawImage(tmp, -dwx, -dwy, dwx * 2, dwy * 2);
ctx.restore();
}

var SMOOTH_F = 0.38;
function smoothOrbPose(o, pose) {
if (!o || !pose) return pose;
if (o._px === undefined) {
o._px = pose.x; o._py = pose.y; o._pk = pose.k;
o._psx = pose.sx; o._psy = pose.sy; o._pr = pose.rot || 0;
} else {
o._px += (pose.x - o._px) * SMOOTH_F;
o._py += (pose.y - o._py) * SMOOTH_F;
o._pk += (pose.k - o._pk) * SMOOTH_F;
o._psx += (pose.sx - o._psx) * SMOOTH_F;
o._psy += (pose.sy - o._psy) * SMOOTH_F;
o._pr += ((pose.rot || 0) - o._pr) * SMOOTH_F;
}
return { x: o._px, y: o._py, k: o._pk, sx: o._psx, sy: o._psy, rot: o._pr,
a: pose.a };
}
var orbFramePoses = [];
function drawOrbs() {
orbFramePoses = [];
if (!ORBS || !ORBS.length) return;
var i, o, pose, ox, oy, orad;
orbTick();
var hideAllOrbs = false;
try { hideAllOrbs = (typeof orbsHidden !== "undefined") && !!orbsHidden; } catch (eH) {}
if (hideAllOrbs) {
for (i = 0; i < ORBS.length; i++) {
o = ORBS[i];
if (!o || !o.on || o.r <= 0.002) { orbFramePoses[i] = null; continue; }
try { pose = smoothOrbPose(o, orbPose(o, i)); } catch (eP) { try { pose = orbPose(o, i); } catch (eP2) { pose = null; } }
orbFramePoses[i] = pose;
}
return;
}
ctx.save();
for (i = 0; i < ORBS.length; i++) {
o = ORBS[i];
if (!o || !o.on || o.r <= 0.002) { orbFramePoses[i] = null; continue; }
pose = smoothOrbPose(o, orbPose(o, i));
orbFramePoses[i] = pose;
drawOrbJiggle(o, pose);
}
ctx.restore();
ctx.save();
ctx.globalCompositeOperation = "lighter";
for (i = 0; i < ORBS.length; i++) {
o = ORBS[i];
if (!o || !o.on || o.a <= 0.005 || o.r <= 0.002) continue;
pose = orbFramePoses[i] || smoothOrbPose(o, orbPose(o, i));
ox = pose.x * W + curDX * 0.4; oy = pose.y * H + curDY * 0.4;
orad = Math.max(1, o.r * W * pose.k);
try { if ((typeof LMODE === "string") && LMODE !== "human") orad = Math.min(orad, 0.3 * W * pose.k); } catch (eOL) {}

ctx.save();
ctx.translate(ox, oy);
ctx.rotate(pose.rot || 0);
ctx.scale(pose.sx, pose.sy);
var g = ctx.createRadialGradient(0, 0, 1, 0, 0, orad);
g.addColorStop(0, orbRgba(o.color, pose.a));
g.addColorStop(0.55, orbRgba(o.color, pose.a * 0.45));
g.addColorStop(1, orbRgba(o.color, 0));
ctx.fillStyle = g;
ctx.beginPath(); ctx.arc(0, 0, orad, 0, Math.PI * 2); ctx.fill();

var core = ctx.createRadialGradient(0, 0, 1, 0, 0, Math.max(1, orad * 0.35));
core.addColorStop(0, "rgba(255,255,255," + (pose.a * 0.85).toFixed(2) + ")");
core.addColorStop(1, "rgba(255,255,255,0)");
ctx.fillStyle = core;
ctx.beginPath(); ctx.arc(0, 0, Math.max(1, orad * 0.35), 0, Math.PI * 2); ctx.fill();
ctx.restore();
}
ctx.restore();
}

