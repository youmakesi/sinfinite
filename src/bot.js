var stage = document.getElementById("stage");
var ctx = stage.getContext("2d");
var song = document.getElementById("songEl");
var singBtn = document.getElementById("singBtn");
var W = 1080, H = 1080;

var customMode = false;
var avatarMode = false;

var photoSource = "creator-mascot";
function setPhotoSource(s) {
try { photoSource = s; } catch (e) {}
try { document.body.dataset.photoSource = s; } catch (e2) {}
}
try { document.body.dataset.photoSource = photoSource; } catch (e) {}
var SENS = 1.6, SMOOTH = 0.55, GROOVE = 1, GLOWB = 1;
var GUIDES = true, MODE = "mascot", fxOn = true;
function fxActive() { return true; }
var PINKORB = true;
var MORPHS = [];
var MORPH_MODES = ["pull", "shrink", "stretch", "bounce", "split"];
var MORPH_SHAPES = ["circle", "oval", "tubulous", "saucer", "pyramid"];
var MORPH_SHAPE_INFO = {
circle:   { label: "Circle",   emoji: "⭕" },
oval:     { label: "Oval",     emoji: "⬯" },
tubulous: { label: "Tubulous", emoji: "🧪" },
saucer:   { label: "Saucer",   emoji: "🛸" },
pyramid:  { label: "Pyramid",  emoji: "🔺" }
};
var MORPH_INFO = {
pull:    { label: "Pull",    emoji: "👉", desc: "Tugs the photo back and forth along its arrow." },
shrink:  { label: "Shrink",  emoji: "🫧", desc: "Pinches the photo smaller on each beat." },
stretch: { label: "Stretch", emoji: "↔️", desc: "Pulls the photo longer along its arrow." },
bounce:  { label: "Bounce",  emoji: "🥁", desc: "Short punch on each beat, photo jabs with the drums." },
split:   { label: "Split",   emoji: "👄", desc: "Parts the photo open along its arrow, like lips. Park it on a mouth." }
};
function defaultMorphs() {

return [
{ x: 0.42, y: 0.52, r: 0.050, on: true, mode: "pull", dir: "v", ph: 0, str: 0.20, shape: "circle" },
{ x: 0.58, y: 0.52, r: 0.050, on: true, mode: "pull", dir: "v", ph: 0, str: 0.20, shape: "circle", mirrorOf: 0 },
{ x: 0.50, y: 0.30, r: 0.050, on: true, mode: "pull", dir: "v", ph: 0, str: 0.20, shape: "tubulous" },
 { x: 0.50, y: 0.65, r: 0.10, on: true, mode: "split", dir: "v", ph: 0, str: 1.50, shape: "oval", layFlat: true, corner: 0, cross: 0, inner: 0.7, feather: 2, saturn: 0, purse: 0, press: 0 },
{ x: 0.50, y: 0.575, r: 0.050, on: true, mode: "pull", dir: "v", ph: 0, str: 0.20, shape: "pyramid" },
 { x: 0.50, y: 0.78, r: 0.055, on: true, mode: "split", dir: "v", ph: 0, str: 1.00, shape: "oval", layFlat: true, label: "Lip Sync Fine-Tune", corner: 0, cross: 0, inner: 0.7, feather: 2, saturn: 0, purse: 0, press: 0 }
];
}

function herDemoMorphs() {
return [
{ x: 0.3853, y: 0.3622, r: 0.028, on: true, mode: "pull", dir: "h", ph: 0, str: 0.20, shape: "circle" },
{ x: 0.464, y: 0.2689, r: 0.066, on: true, mode: "pull", dir: "v", ph: 0, str: 0.30, shape: "tubulous" },
{ x: 0.5129, y: 0.085, r: 0.05, on: true, mode: "pull", dir: "v", ph: 0, str: 0.20, shape: "circle" },
{ x: 0.51, y: 0.479, r: 0.075, on: true, mode: "shrink", dir: "v", ang: 180, ph: 0, str: 0.20, shape: "pyramid" },
{ x: 0.5073, y: 0.8737, r: 0.066, on: true, mode: "bounce", dir: "v", ph: 0, str: 0.25, shape: "saucer" },
{ x: 0.6416, y: 0.3596, r: 0.028, on: true, mode: "pull", dir: "h", ph: 0, str: 0.20, shape: "circle", mirrorOf: 0 },
{ x: 0.5654, y: 0.2715, r: 0.066, on: true, mode: "pull", dir: "v", ph: 0, str: 0.30, shape: "tubulous", mirrorOf: 1 },
 { x: 0.5107, y: 0.6277, r: 0.082, on: true, mode: "split", dir: "v", ph: 0, str: 2.5, shape: "oval", layFlat: true, label: "Lip Sync Fine-Tune", corner: -1, cross: 0.8, inner: 0.7, feather: 12, saturn: -0.4, purse: 0, press: 0, master: 1 }
];
}
function resetMorphs() {
MORPHS = defaultMorphs();
for (var i = 0; i < MORPHS.length; i++) MORPHS[i]._px = undefined;
if (typeof renderMorphs === "function") renderMorphs();
if (typeof markSelectedMorph === "function") markSelectedMorph();
}

var morphClock = 0, morphLastT = 0;

var MORPH_SPEED = 1;
var swayClock = 0, swayLastT = 0;
var motionPaused = false;
var swayIdx = 8;
function swayShape(c, i) {
var k = ((i % 10) + 10) % 10;
switch (k) {
case 0: return [0, 0];
case 1: return [Math.cos(c) * 6, 0];
case 2: return [0, Math.sin(c) * 8];
case 3: return [Math.cos(c) * 6, Math.sin(c) * 8];
case 4: return [Math.cos(c) * 5, Math.cos(c) * 5];
case 5: return [Math.cos(c) * 8, Math.sin(c) * 4];
case 6: return [0, -Math.abs(Math.sin(c)) * 8];
case 7: return [Math.sin(c) * 5 + Math.sin(c * 2.7) * 2, Math.cos(c * 1.3) * 6];
case 8: return [Math.sin(c) * 6, Math.sin(2 * c) * 4];
default: return [Math.cos(c * 0.5) * 7, Math.sin(c * 0.5) * 7];
}
}
function speedFactor() {
try { return (typeof MORPH_SPEED === "number" && MORPH_SPEED >= 0) ? MORPH_SPEED : 1; } catch (e) { return 1; }
}
function morphTick() {
var t = performance.now() / 1000;
if (!morphLastT) morphLastT = t;
var dt = Math.min(0.05, Math.max(0, t - morphLastT));
morphLastT = t;
var m = (typeof mids !== "undefined") ? mids : 0;
morphClock += dt * (1.1 + m * 2.2) * Math.max(1, speedFactor());
}
function morphAxis(mp) {

var a = ((mp.ang || 0) * Math.PI / 180) + ((mp.dir === "h") ? Math.PI / 2 : 0);
return { x: Math.sin(a), y: Math.cos(a) };
}
function sliderCurve(v, minOut, midOut, maxOut) {
try {
var vv = Math.min(10, Math.max(1, +v || 5));
if (vv <= 5) {
var t = (vv - 1) / 4;
var e = Math.pow(t, 1.12);
return minOut + (midOut - minOut) * e;
} else {
var t2 = (vv - 5) / 5;
var e2 = Math.pow(t2, 1.18);
return midOut + (maxOut - midOut) * e2;
}
} catch (e) { try { return midOut; } catch (e2) { return 0; } }
}
function splitGaugeOf(key, phys, fb) {
try {
try { if (typeof lipPhysToGauge === "function") { return lipPhysToGauge(key, phys); } } catch (eG) {}
var n = +fb || 5;
if (n < 1) n = 1;
if (n > 10) n = 10;
return n;
} catch (e) { return 5; }
}
var VISEMES = {
rest:   { mul: 0,    wide: 1.0 },
open:   { mul: 1.0,  wide: 1.05 },
spread: { mul: 0.35, wide: 1.25 },
round:  { mul: 0.6,  wide: 0.85 },
purse:  { mul: 0.3,  wide: 0.70 },
closed: { mul: 0,    wide: 1.0 }
};
var visemeSchedule = null;
var visemeStart = 0;
var sysTalking = false;
var pendingVisemeSchedule = null;
var pendingVisemeText = null;
function getVisemeTarget() {
try {
if (!visemeSchedule || !visemeSchedule.length) return null;
var sysT = false;
try { sysT = (typeof sysTalking !== "undefined") && !!sysTalking; } catch (eST) {}
if ((typeof chatEl === "undefined" || !chatEl || chatEl.paused) && !sysT) return null;
try { if (typeof song !== "undefined" && song && !song.paused) return null; } catch (e) {}
var t = (performance.now() - visemeStart) / 1000;
if (t < 0) return null;
var segs = visemeSchedule, k = 0;
while (k < segs.length - 1 && t >= segs[k + 1].t) k++;
var cur = segs[k];

if (cur.viseme === "closed") {
if (t - cur.t < 0.12) return { mul: 0, wide: 1, shut: true };
return { mul: 0, wide: 1, shut: false };
}
var curV = VISEMES[cur.viseme] || VISEMES.rest;
var prev = (k > 0) ? segs[k - 1] : null;
var prevV = prev ? (VISEMES[prev.viseme] || VISEMES.rest) : curV;
var a = Math.min(1, Math.max(0, (t - cur.t) / 0.08));
return {
mul: prevV.mul + (curV.mul - prevV.mul) * a,
wide: prevV.wide + (curV.wide - prevV.wide) * a,
shut: false
};
} catch (e) { return null; }
}

var voiceCent = 1200;
function spectralMouthShape() {
try {
var ce = ((typeof bass === "number") ? bass : 0) * 0.15, cw = ce * 85, le = (typeof lipEnv === "number") ? lipEnv : 0;
for (var cb = 0; cb < 9; cb++) { var bv = (typeof bars !== "undefined" && bars[cb]) ? bars[cb] : 0; ce += bv; cw += bv * (450 + cb * 300); }
if (!(ce > 0.05) || !(le > 0.05)) return null;
var c = (cw / ce - 500) / 1700;
if (!(c >= 0)) c = 0; else if (c > 1) c = 1;
if (c > 0.55) c = Math.min(1, c * 1.15);
return { wide: 0.55 + c * 1.1, gapMul: 0.65 + 0.45 * Math.min(1, c * 1.8) };
} catch (eSMS) { return null; }
}
function morphPose(mp, i) {
var T = morphClock;
var ph = (mp.ph !== undefined) ? mp.ph : i * 1.7;
var b = (typeof bass !== "undefined") ? bass : 0;
var m = (typeof mids !== "undefined") ? mids : 0;
try { if (mp.boostUntil && performance.now() < mp.boostUntil) { b = 0.9; m = 0.9; } } catch (e) {}
var str = Math.min(5, Math.max(0, (mp.str === undefined) ? 1 : mp.str));
var ax = morphAxis(mp);
var gro = (typeof GROOVE !== "undefined") ? (0.4 + GROOVE * 0.6) : 1;
var dx = 0, dy = 0, k = 1, kx = 1, ky = 1, gap = 0, wide = 1, vtUsed = false, openness = 0;
if (mp.mode === "pull") {
var s = Math.sin(T * 1.7 + ph) * 0.025 * gro;
dx = ax.x * s; dy = ax.y * s;
} else if (mp.mode === "bounce") {
var e = Math.pow(0.5 + 0.5 * Math.sin(T * 6.2 + ph), 3);
var d = e * (0.017 + b * 0.04 + m * 0.011) * gro;
dx = ax.x * d; dy = ax.y * d;
k = 1 + 0.17 * e * (0.3 + b);
} else if (mp.mode === "shrink") {
var q = 0.5 + 0.5 * Math.sin(T * 4.2 + ph);
k = 1 - 0.22 * q * (0.35 + b);
} else if (mp.mode === "stretch") {
var p = 1 + 0.28 * Math.sin(T * 5.3 + ph) * (0.3 + m);
p = Math.min(2.5, Math.max(0.4, p));
kx = 1 / Math.sqrt(p); ky = p;
} else if (mp.mode === "split") {
var gStrM = 5;
try { try { if (typeof lipPhysToGauge === "function") { gStrM = lipPhysToGauge("str", (mp.str === undefined) ? 2.5 : +mp.str); } } catch (eGM) {} } catch (e) {}
var driveCap = 1.4;
try { if (typeof sliderCurve === "function") { driveCap = sliderCurve(gStrM, 0.9, 1.4, 1.9); } else { driveCap = 1.0 + str * 0.15; } } catch (e) {}
var openG = 0;
try { var _lc = (typeof lipCeil === "number" && lipCeil > 0) ? lipCeil : 0.25; var _nr = lipEnv / Math.max(0.06, _lc); if (!(_nr > 0)) _nr = 0; else if (_nr > 1) _nr = 1; var _ro = (_nr - 0.025) / 0.975; if (!(_ro > 0)) _ro = 0; else if (_ro > 1) _ro = 1; openG = Math.pow(_ro, 0.72); } catch (eRO) { openG = 0; }
try { if (mp._openGs === undefined) mp._openGs = openG; else mp._openGs += (openG - mp._openGs) * 0.4; openG = mp._openGs; } catch (eOGs) {}
var drive = Math.min(driveCap, Math.pow(openG, 0.75));
try { if (mp.boostUntil && performance.now() < mp.boostUntil) drive = 0.95; } catch (e) {}
openness = openG;
var tMul = 1;
var tShut = false;
try {
var vt = (typeof getVisemeTarget === "function") ? getVisemeTarget() : null;
if (vt) { vtUsed = true;
if (vt.shut) { tShut = true; openness = 0; }
else tMul = vt.mul;
wide = vt.wide || 1;
}
} catch (e) {}
var Rg0 = Math.max(3, (mp.r || 0) * W);
var maxGap0 = Rg0 * 0.62 * (str / 2.5);
var hard0 = Rg0 * 0.90;
if (!(maxGap0 > 0)) maxGap0 = 0;
if (maxGap0 > hard0) maxGap0 = hard0;
var targetOpen0 = 0;
try { targetOpen0 = tShut ? 0 : drive * (tMul === undefined ? 1 : tMul); if (!(targetOpen0 > 0)) targetOpen0 = 0; } catch (eTO) { targetOpen0 = 0; }
gap = targetOpen0 * maxGap0;
} else if (mp.mode === "flap") {
var gStrF = 5;
try { try { if (typeof lipPhysToGauge === "function") { gStrF = lipPhysToGauge("str", (mp.str === undefined) ? 2.5 : +mp.str); } } catch (eGF) {} } catch (e) {}
var driveCapF = 1.35;
try { if (typeof sliderCurve === "function") { driveCapF = sliderCurve(gStrF, 0.9, 1.35, 1.9); } else { driveCapF = 1.0 + str * 0.15; } } catch (e) {}
var openG = lipEnv / Math.max(0.08, lipCeil);
if (!(openG > 0)) openG = 0; else if (openG > 1) openG = 1;
openG = Math.pow(openG, 1.45);
try { if (mp._openGf === undefined) mp._openGf = openG; else mp._openGf += (openG - mp._openGf) * 0.4; openG = mp._openGf; } catch (eOGf) {}
var drive = Math.min(driveCapF, Math.pow(openG, 0.75));
try { if (mp.boostUntil && performance.now() < mp.boostUntil) drive = 0.95; } catch (e) {}
gap = mp.r * W * (0.05 + drive * 0.55);
}

if (!vtUsed && (mp.mode === "split" || mp.mode === "flap")) {
try {
var sms = (typeof spectralMouthShape === "function") ? spectralMouthShape() : null;
if (mp._swide === undefined) { mp._swide = 1; mp._sgap = 1; }
if (sms) {
mp._swide += (sms.wide - mp._swide) * (sms.wide > mp._swide ? 0.5 : 0.18);
mp._sgap += (sms.gapMul - mp._sgap) * (sms.gapMul > mp._sgap ? 0.5 : 0.18);
}
if (mp.mode === "split") wide = mp._swide;
gap *= mp._sgap;
} catch (eShape) {}
}
dx *= str; dy *= str;
var jmax = Math.max(3, mp.r * W * 1.25) * 0.6;
var mag = Math.hypot(dx * W, dy * H), cap = jmax * 1.8 + 2;
if (mag > cap && mag > 0) { var sk = cap / mag; dx *= sk; dy *= sk; }
k = 1 + (k - 1) * str; k = Math.min(1.9, Math.max(0.5, k));
kx = 1 + (kx - 1) * str; ky = 1 + (ky - 1) * str;
kx = Math.min(2.5, Math.max(0.4, kx)); ky = Math.min(2.5, Math.max(0.4, ky));

try {
var chatTalk = (typeof chatEl !== "undefined" && chatEl && !chatEl.paused) &&
(typeof song === "undefined" || !song || song.paused);
if (chatTalk && mp.mode !== "split" && mp.mode !== "flap") {
dx *= 0.15; dy *= 0.15;
k = 1 + (k - 1) * 0.15; kx = 1 + (kx - 1) * 0.15; ky = 1 + (ky - 1) * 0.15;
}
} catch (e) {}
var strGapB = str;
try {
var gStrG = 5;
try { try { if (typeof lipPhysToGauge === "function") { gStrG = lipPhysToGauge("str", (mp.str === undefined) ? 2.5 : +mp.str); } } catch (eGG) {} } catch (e) {}
try { if (typeof sliderCurve === "function") { strGapB = sliderCurve(gStrG, 0.3, 2.5, 5.5); } else { strGapB = str * (1 + Math.max(0, str - 2.5) * 0.12); } } catch (e) {}
} catch (e) {}
if (mp.mode === "split") { try { var Rg1 = Math.max(3, (mp.r || 0) * W); var hard1 = Rg1 * 0.90; if (gap > hard1) gap = hard1; if (!(gap > 0)) gap = 0; } catch (eSpl) {} }
else { gap = Math.min(gap * strGapB, mp.r * W * 6.5); }
var ySplit = 0.5;
var top = 0, bot = 0;
if (mp.mode === "split") { top = gap * 0.60; bot = gap * 0.40; if (!(gap > 0)) { top = 0; bot = 0; openness = 0; } } else if (mp.mode === "flap") { top = gap * 0.5; bot = gap * 0.5; if (!(gap > 0)) { top = 0; bot = 0; openness = 0; } }
var cres = 5;
try { cres = (mp.crescent === undefined || mp.crescent === null) ? 5 : +mp.crescent; } catch (eCr) {}
if (!(cres >= 1)) cres = 1; else if (cres > 10) cres = 10;
var kap = (cres - 5) / 5;
if (kap < -0.8) kap = -0.8; else if (kap > 1) kap = 1;
var cornersRaw = 1;
try { if (mp.corner !== undefined && mp.corner !== null && isFinite(+mp.corner)) cornersRaw = +mp.corner; } catch (eCRr) {}
var cornerScale = 1 + (cornersRaw - 1) * 0.18;
if (!(cornerScale >= 0.65)) cornerScale = 0.65; else if (cornerScale > 1.35) cornerScale = 1.35;
var effMouthHalf = Math.max(4, Math.max(3, (mp.r || 0) * W) * 1.15 * cornerScale);
if (!(openness > 0)) { if (gap <= 0) openness = 0; }
var closeAmt = 0;
try { var _ca = 1 - openness * 3.5; if (!(_ca > 0)) _ca = 0; else if (_ca > 1) _ca = 1; closeAmt = _ca; } catch (eCA) { closeAmt = 0; }
try {
var _isP = false;
try { _isP = (typeof playbackActive === "function") ? !!playbackActive() : false; } catch (eIP) {}
var _cT = false;
try { _cT = (typeof chatEl !== "undefined" && chatEl && !chatEl.paused) && (typeof song === "undefined" || !song || song.paused); } catch (eCT) {}
var _sT = false;
try { _sT = (typeof sysTalking !== "undefined") && !!sysTalking; } catch (eST2) {}
if (!(_isP || _cT || _sT)) {
var _prA = 0;
try { _prA = (mp.press === undefined) ? 0 : Math.abs(+mp.press || 0); } catch (ePRA) {}
if (!(_prA > 0.001)) closeAmt = 0;
}
} catch (eAct) {}
return { dx: dx, dy: dy, k: k, kx: kx, ky: ky, gap: gap, top: top, bot: bot, ySplit: ySplit, openness: openness, closeAmt: closeAmt, rot: Math.atan2(ax.x, ax.y), wide: wide, cres: cres, kap: kap, crescent: cres, cornerScale: cornerScale, effMouthHalf: effMouthHalf };
}
function smoothMorph(mp, pose) {
if (!mp || !pose) return pose;
if (mp._mx === undefined) {
mp._mx = pose.dx; mp._my = pose.dy; mp._mk = pose.k;
mp._mkx = pose.kx; mp._mky = pose.ky; mp._mg = pose.gap;
} else {
mp._mx += (pose.dx - mp._mx) * 0.38; mp._my += (pose.dy - mp._my) * 0.38;
mp._mk += (pose.k - mp._mk) * 0.38;
mp._mkx += (pose.kx - mp._mkx) * 0.38; mp._mky += (pose.ky - mp._mky) * 0.38;
mp._mg += (pose.gap - mp._mg) * 0.52;
}
return { dx: mp._mx, dy: mp._my, k: mp._mk, kx: mp._mkx, ky: mp._mky, gap: mp._mg, rot: pose.rot };
}
var _morphTmp = null, _morphMsk = null;
var _softTmp = null, _softMsk = null;
var _blurTmp = null, _blurTmpS = null;
var _blT = null, _blB = null, _blTA = null, _blBA = null;
var _satTmp = null, _satMsk = null;
var _morphSharp = null;
var _robotDark = null, _robotDarkSrc = null, _robotDarkW = 0, _robotDarkH = 0;
var _almondMask = null;
var _passA = null;
function almondMask() {
try {
if (_almondMask) return _almondMask;
var N = 128;
var cv = document.createElement("canvas"); cv.width = N; cv.height = N;
var g = cv.getContext("2d");
var im = g.createImageData(N, N);
var px = im.data;
for (var y = 0; y < N; y++) {
var ny = (y + 0.5) / N * 2 - 1;
for (var x = 0; x < N; x++) {
var nx = (x + 0.5) / N * 2 - 1;
var rr = Math.sqrt(nx * nx + ny * ny);
var a = 0;
if (rr < 1) { var cc = Math.cos(rr * Math.PI / 2); a = cc * cc; }
var o = (y * N + x) * 4;
px[o] = 255; px[o + 1] = 255; px[o + 2] = 255; px[o + 3] = Math.round(a * 255);
}
}
g.putImageData(im, 0, 0);
_almondMask = cv;
return cv;
} catch (eAM) { return null; }
}
function buildRobotDark() {
try {
var w = robot.naturalWidth | 0, h = robot.naturalHeight | 0;
if (!w || !h) return false;
if (!_robotDark) _robotDark = document.createElement("canvas");
if (_robotDark.width !== w || _robotDark.height !== h) { _robotDark.width = w; _robotDark.height = h; }
var c = _robotDark.getContext("2d");
c.globalCompositeOperation = "source-over"; c.globalAlpha = 1;
try { c.filter = "none"; } catch (eRF) {}
c.clearRect(0, 0, w, h);
var okF = false;
try { okF = (typeof c.filter === "string"); } catch (eFF) {}
try { if (okF) c.filter = "blur(4px) brightness(0.10) contrast(1.4)"; } catch (eSF) { okF = false; }
try { c.drawImage(robot, 0, 0, w, h); } catch (eD) { try { c.filter = "none"; } catch (eFN) {} return false; }
try { c.filter = "none"; } catch (eFN2) {}
if (!okF) { try { c.globalCompositeOperation = "multiply"; c.fillStyle = "rgb(26,16,18)"; c.fillRect(0, 0, w, h); c.globalCompositeOperation = "source-over"; } catch (eM) {} }
_robotDarkSrc = String(robot.src || ""); _robotDarkW = w; _robotDarkH = h;
return true;
} catch (eBD) { return false; }
}
var SATURN_K = 1.55;
function drawMorph(mp, pose) {
if (!ready) return;
try { if (mp && (mp.mode === "split" || mp.mode === "flap") && pose && !(pose.gap >= 1.5)) { var _caE = 0; try { _caE = +pose.closeAmt || 0; } catch (eCAE) {} if (!(_caE > 0.001)) return; } } catch (eShut) {}
try { if (mp && (mp.mode === "split" || mp.mode === "flap") && pose && isFinite(+pose.openness) && (+pose.openness) <= 0.01) { var _caE2 = 0; try { _caE2 = +pose.closeAmt || 0; } catch (eCAE2) {} if (!(_caE2 > 0.001)) return; } } catch (eOpen) {}
var iw = robot.naturalWidth, ih = robot.naturalHeight;
if (!iw || !ih || !imgCover) return;
var bx = mp.x * W + curDX * 0.4, by = mp.y * H + curDY * 0.4;
var R = Math.max(3, mp.r * W);
var S = Math.max(2, Math.ceil(R * 2));
var SW = S;
var yTopPad = 1.0;
var yBotPad = 1.0;
var SH = S;
if (!_morphTmp) { _morphTmp = document.createElement("canvas"); _morphMsk = document.createElement("canvas"); if (!_morphSharp) { _morphSharp = document.createElement("canvas"); } }
if (_morphTmp.width !== S) { _morphTmp.width = S; _morphTmp.height = S; }
if (_morphSharp.width !== SW || _morphSharp.height !== SH) { _morphSharp.width = SW; _morphSharp.height = SH; }
if (_morphMsk.width !== S) { _morphMsk.width = S; _morphMsk.height = S; }
var jx = pose.dx * W, jy = pose.dy * H;
if (mp.mode === "split") { jx = 0; jy = 0; }
var sax = bx + jx, say = by + jy;
var sx = (sax - R - imgOX) / imgCover, sw = 2 * R / imgCover;
var sy = (say - yTopPad * R - imgOY) / imgCover, sh = (yTopPad + yBotPad) * R / imgCover;
sx = Math.max(0, sx); sy = Math.max(0, sy);
sw = Math.min(iw - sx, sw); sh = Math.min(ih - sy, sh);
if (sw <= 0 || sh <= 0) return;
var tc = _morphTmp.getContext("2d");
if (mp.mode === "split") {
try {
var sctx = _morphSharp.getContext("2d");
sctx.globalCompositeOperation = "source-over"; sctx.globalAlpha = 1;
try { sctx.imageSmoothingEnabled = true; } catch (eSM2) {}
sctx.clearRect(0, 0, SW, SH);
try { sctx.drawImage(robot, sx, sy, sw, sh, 0, 0, SW, SH); } catch (eSD) { return; }
try { if (typeof paintOpaqueSkinRim === "function") { var pRotS = (pose && pose.rot) || 0; var pLayS = !!mp.layFlat; var pOvS = false; try { pOvS = (mp.shape === "oval"); } catch (ePO2) {} paintOpaqueSkinRim(sctx, S, 15, null, pRotS, pLayS, pOvS); } } catch (eRimS) {}
sctx.globalCompositeOperation = "source-over"; sctx.globalAlpha = 1;
} catch (eSharp) { return; }
} else {
tc.globalCompositeOperation = "source-over"; tc.clearRect(0, 0, S, S);
try { tc.drawImage(robot, sx, sy, sw, sh, 0, 0, S, S); } catch (e) { return; }
var fNorm = 0;
try {
var _featherG = 5;
try { _featherG = (typeof lipPhysToGauge === "function") ? lipPhysToGauge("feather", (mp.feather === undefined) ? 12 : +mp.feather) : Math.max(1, Math.min(10, (mp.feather === undefined) ? 5 : +mp.feather)); } catch (eFG) {}
fNorm = Math.max(0, Math.min(1, (_featherG - 1) / 9));
} catch (eFN) {}
if (fNorm > 0.05) {
var smBlurPx = 0;
try { smBlurPx = fNorm * (R * 0.14); } catch (eBP) {}
if (smBlurPx > 0.25) {
try {
var smNative = false;
try { smNative = (typeof tc.filter === "string"); } catch (eDT) {}
if (smNative) {
tc.filter = "blur(" + smBlurPx.toFixed(2) + "px)";
tc.drawImage(_morphTmp, 0, 0);
tc.filter = "none";
} else {
if (!_blurTmp) { _blurTmp = document.createElement("canvas"); _blurTmpS = document.createElement("canvas"); }
var smSmall = Math.max(1, Math.floor(S / (1 + smBlurPx * 0.35)));
if (_blurTmp.width !== smSmall) { _blurTmp.width = smSmall; _blurTmp.height = smSmall; }
if (_blurTmpS.width !== S) { _blurTmpS.width = S; _blurTmpS.height = S; }
var smCtx = _blurTmp.getContext("2d");
smCtx.globalCompositeOperation = "source-over"; smCtx.clearRect(0, 0, smSmall, smSmall);
smCtx.drawImage(_morphTmp, 0, 0, S, S, 0, 0, smSmall, smSmall);
var smCtx2 = _blurTmpS.getContext("2d");
smCtx2.globalCompositeOperation = "source-over"; smCtx2.clearRect(0, 0, S, S);
try { smCtx2.imageSmoothingEnabled = true; } catch (eSm) {}
try { smCtx2.imageSmoothingQuality = "high"; } catch (eSmQ) {}
smCtx2.drawImage(_blurTmp, 0, 0, smSmall, smSmall, 0, 0, S, S);
tc.globalCompositeOperation = "source-over"; tc.clearRect(0, 0, S, S);
tc.drawImage(_blurTmpS, 0, 0);
}
} catch (eBlur) { try { tc.filter = "none"; } catch (eFR) {} }
}
}
try { var fPct = fNorm * 100; var pRot = (pose && pose.rot) || 0; var pLay = !!mp.layFlat; var pOval = false; try { pOval = (mp.shape === "oval"); } catch (ePO) {} if (typeof paintOpaqueSkinRim === "function") paintOpaqueSkinRim(tc, S, fPct, null, pRot, pLay, pOval); } catch (eRim) {}
tc.globalCompositeOperation = "source-over";
}
ctx.save();
ctx.translate(bx, by);
var flowT = 0, vK = 0, implK = 0;
try { flowT = performance.now() / 1000; } catch (eFT) {}
try { vK = Math.min(1, Math.max(0, lipEnv / Math.max(0.12, lipCeil))); } catch (eVK) {}
try { var s0 = (mp.str === undefined) ? 1 : +mp.str || 0; if (s0 < 2.5) implK = Math.min(1, (2.5 - s0) / 2.5); } catch (eImpl) {}
if (mp.mode === "split") {
var rotW = 0;
try { rotW = Math.sin(flowT * 2.3 + (mp.ph || 0)) * 0.05 * vK; } catch (eRW) {}
ctx.rotate(pose.rot + rotW);
var g2 = pose.gap / 2;

var wS = Math.min(2.0, Math.max(0.4, pose.wide || 1));
var RW = R * wS;

var cornerScaleD = 1;
try {
if (pose && isFinite(+pose.cornerScale)) cornerScaleD = +pose.cornerScale;
else { var lcF = 1; try { if (mp.corner !== undefined && mp.corner !== null && isFinite(+mp.corner)) lcF = +mp.corner; } catch (eLCF) {} cornerScaleD = 1 + (lcF - 1) * 0.18; }
if (!(cornerScaleD >= 0.65)) cornerScaleD = 0.65; else if (cornerScaleD > 1.35) cornerScaleD = 1.35;
} catch (eCSD) { cornerScaleD = 1; }
try { RW = Math.max(6, RW * cornerScaleD); } catch (eRW2) {}

var pu = 0;
var sealK = 0;
try { pu = (mp.purse === undefined) ? 0 : Math.min(1, Math.max(-1, +mp.purse || 0)); } catch (ePu) {}
if (pu > 0.001 || pu < -0.001) {
g2 *= (1 - 0.35 * pu);
RW = Math.max(6, RW * (1 - 0.65 * pu));
if (pu > 0.8) sealK = Math.min(1, (pu - 0.8) / 0.2);
if (sealK > 0) g2 *= (1 - sealK);
}
if (implK > 0.001) {
g2 *= (1 - implK);
RW = Math.max(6, RW * (1 - 0.5 * implK));
}

try { var gS0 = (mp.saturn === undefined) ? 0 : Math.min(1, Math.max(-1, +mp.saturn || 0)); if (gS0 > 0.001 || gS0 < -0.001) { g2 = Math.max(0, g2 * (1 - gS0 * 0.12)); RW = Math.max(6, RW * (1 - gS0 * 0.14)); } } catch (eSL) {}
var prF = 0, prA = 0;
try { prF = (mp.press === undefined) ? 0 : Math.min(1, Math.max(-1, +mp.press || 0)); prA = Math.abs(prF); } catch (ePr) {}

var snapF = 0, dragTop = 0, liftBot = 0, g2voice = g2;
if (prA > 0.001) {
var bNow = 0;
try { bNow = (typeof bass === "number") ? bass : 0; } catch (eBq) {}
var prevB = bNow, lastK = 0, kickV = 1;
try { prevB = (typeof mp._pkickB === "number") ? mp._pkickB : bNow; } catch (ePB) {}
try { lastK = (typeof mp._pkickT === "number") ? mp._pkickT : 0; } catch (eLK) {}
var nowMs = 0;
try { nowMs = performance.now(); } catch (eNQ) {}

var refr = 450 - prA * 250;
var atk = bNow - prevB;
if (atk > 0.10 + (1 - prA) * 0.10 && bNow > 0.25 && (nowMs - lastK) > refr) {
lastK = nowMs;
kickV = bNow;
try { mp._pkickT = nowMs; mp._pkickV = bNow; } catch (eKT) {}
} else {
try { kickV = (typeof mp._pkickV === "number") ? mp._pkickV : 1; } catch (eKV) { kickV = 1; }
}
try { mp._pkickB = bNow; } catch (eKB) {}
if (lastK > 0) {
var dtK = Math.max(0, nowMs - lastK) / 1000;
var relK = 0.18 + (1 - prA) * 0.40;
var depK = 0.55 + prA * 0.45;
snapF = Math.exp(-dtK / Math.max(0.05, relK)) * depK * Math.min(1.2, kickV + 0.3);
if (snapF > 1) snapF = 1;
else if (snapF < 0) snapF = 0;
}

g2 = (prF >= 0) ? (1 - snapF) * (g2 + prF * R * 0.35 * (1 - sealK)) : g2 + snapF * prA * R * 0.2;
dragTop = (prF >= 0) ? snapF * prF * R * 0.4 : 0;
liftBot = (prF >= 0) ? snapF * prF * R * 0.15 : 0;
}
try { var gNc = Math.min(1.2, g2 / Math.max(1, R)); if (gNc > 0.01) RW = Math.max(6, RW * (1 + gNc * 0.45)); } catch (eWC) {}
 var topG = g2, botG = g2, cxA = 0, cxK = 0;
try {
var cx0 = (mp.cross === undefined) ? 0 : Math.max(-1, Math.min(1, +mp.cross || 0));
topG = Math.max(0, g2 * (1 + cx0));
botG = Math.max(0, g2 * (1 - cx0)); cxA = Math.abs(cx0); cxK = Math.min(1, g2 / Math.max(1, R * 0.5));
} catch (e) {}
try {
var openJaw = topG + botG;
var jawTopK = 0.60, jawBotK = 0.40;
try { if (pose && isFinite(+pose.top) && isFinite(+pose.bot) && ((+pose.top) + (+pose.bot)) > 0) { jawTopK = (+pose.top) / ((+pose.top) + (+pose.bot)); jawBotK = (+pose.bot) / ((+pose.top) + (+pose.bot)); } } catch (eJK) {}
topG = openJaw * jawTopK;
botG = openJaw * jawBotK;
} catch (eJD) {}
var ySplit = (botG - topG) * 0.5;
try { if (pose && isFinite(+pose.ySplit)) ySplit = (+pose.ySplit - 0.5) * 2 * R + (botG - topG) * 0.5; } catch (eYS) {}
var cres = 5;
try { if (pose && isFinite(+pose.cres)) cres = +pose.cres; else if (pose && isFinite(+pose.crescent)) cres = +pose.crescent; else if (mp && mp.crescent !== undefined && mp.crescent !== null) cres = +mp.crescent; } catch (eCr) {}
if (!(cres >= 1)) cres = 1; else if (cres > 10) cres = 10;
var kap = (cres - 5) / 5;
if (kap < -0.8) kap = -0.8; else if (kap > 1) kap = 1;
try { if (pose && isFinite(+pose.kap)) { var pk2 = +pose.kap; if (pk2 < -0.8) pk2 = -0.8; else if (pk2 > 1) pk2 = 1; kap = pk2; } } catch (eKap2) {}
var yBase = ySplit;

var mouthHalf = Math.max(4, RW * 0.9);
var featherPx = 1.5 + Math.min(1, R / 100);
var openPx = topG + botG;
var openA = 0;
try { openA = (pose && isFinite(+pose.openness)) ? +pose.openness : Math.min(1, openPx / Math.max(1, R)); } catch (eOA) {}
if (openA < 0) openA = 0; else if (openA > 1) openA = 1;
var closeAmt = 0;
try { closeAmt = (pose && isFinite(+pose.closeAmt)) ? +pose.closeAmt : 0; } catch (eCAM) { closeAmt = 0; }
if (!(closeAmt > 0)) { try { var _ca2 = 1 - openA * 3.5; if (!(_ca2 > 0)) _ca2 = 0; else if (_ca2 > 1) _ca2 = 1; closeAmt = _ca2; } catch (eCA2) {} }
try {
var _aP = false;
try { _aP = (typeof playbackActive === "function") ? !!playbackActive() : false; } catch (eAP) {}
var _aC = false;
try { _aC = (typeof chatEl !== "undefined" && chatEl && !chatEl.paused) && (typeof song === "undefined" || !song || song.paused); } catch (eAC) {}
var _aS = false;
try { _aS = (typeof sysTalking !== "undefined") && !!sysTalking; } catch (eAS) {}
if (!(_aP || _aC || _aS)) {
var _aPr = 0;
try { _aPr = (mp.press === undefined) ? 0 : Math.abs(+mp.press || 0); } catch (eAPR) {}
if (!(_aPr > 0.001)) closeAmt = 0;
}
} catch (eAA) {}
if (!(closeAmt >= 0)) closeAmt = 0; else if (closeAmt > 1) closeAmt = 1;
var closePx = closeAmt * R * 0.22;
var effCavPx = openPx - 4;
if (!(effCavPx > 0)) effCavPx = 0;
var effMouthHalf = mouthHalf;
try { if (pose && isFinite(+pose.effMouthHalf) && (+pose.effMouthHalf) > 0) effMouthHalf = +pose.effMouthHalf; } catch (eEMH) {}
if (!(effMouthHalf > 0)) effMouthHalf = mouthHalf;
var cresGate = Math.min(1, openA * 2.5 + 0.25);
if (!(cresGate === cresGate)) cresGate = 0;
if (cresGate < 0) cresGate = 0; else if (cresGate > 1) cresGate = 1;
var cresAmp = kap * (0.28 * R) * cresGate;
if ((openPx > 0.5 && openA > 0.01) || closeAmt > 0.001) {
var crA = 0.88 + 0.07 * openA;
var pxK = SH / Math.max(1, (yTopPad + yBotPad) * R);
var srcScale = SW / Math.max(1, R * 2);
try { if (!_robotDark || _robotDarkSrc !== String(robot.src || "") || _robotDarkW !== iw || _robotDarkH !== ih) { try { buildRobotDark(); } catch (eRB) {} } } catch (eRC) {}
try { ctx.imageSmoothingEnabled = true; } catch (eSMH1) {}
try { ctx.imageSmoothingQuality = "high"; } catch (eSMH2) {}
if (_robotDark && _robotDarkW > 0 && effCavPx > 0) {
var pctxA = null;
try {
var mskA = null;
try { mskA = almondMask(); } catch (eM0) {}
if (!_passA) _passA = document.createElement("canvas");
var PAW = 768;
if (_passA.width !== PAW || _passA.height !== PAW) { _passA.width = PAW; _passA.height = PAW; }
pctxA = _passA.getContext("2d");
var dwA = Math.max(2, Math.round(0.72 * effMouthHalf * 2));
var dhA = Math.max(2, Math.round(effCavPx * 1.15));
var dxA0 = -dwA / 2, dyA0 = yBase - dhA / 2;
var rsxA = sx + ((dxA0 + R) / (2 * R)) * sw;
var rsyA = sy + ((dyA0 + yTopPad * R) / ((yTopPad + yBotPad) * R)) * sh;
var rswA = (dwA / (2 * R)) * sw, rshA = (dhA / ((yTopPad + yBotPad) * R)) * sh;
if (rsxA < 0) rsxA = 0; if (rsyA < 0) rsyA = 0;
if (rsxA + rswA > iw) rswA = iw - rsxA; if (rsyA + rshA > ih) rshA = ih - rsyA;
if (rswA > 0 && rshA > 0) {
pctxA.globalCompositeOperation = "source-over"; pctxA.globalAlpha = 1;
pctxA.clearRect(0, 0, dwA, dhA);
pctxA.drawImage(_robotDark, rsxA, rsyA, rswA, rshA, 0, 0, dwA, dhA);
if (mskA) { pctxA.globalCompositeOperation = "destination-in"; pctxA.drawImage(mskA, 0, 0, dwA, dhA); pctxA.globalCompositeOperation = "source-over"; }
ctx.globalAlpha = 1;
var stripA = 96;
var colWA = dwA / stripA;
for (var ai0 = 0; ai0 < stripA; ai0++) {
var ax0 = -dwA / 2 + ai0 * colWA;
var axC = ax0 + colWA / 2;
var uA = axC / Math.max(1, effMouthHalf);
var uuA = uA * uA;
if (uuA > 1) uuA = 1;
var wA = Math.sqrt(Math.max(0, 1 - uuA));
var dYA = cresAmp * (1 - uuA);
var shUpA = (-openPx * 0.60 + closePx) * wA + dYA * wA;
var shLoA = (openPx * 0.40 - closePx) * wA + dYA * wA;
var yMidA = yBase + 0.5 * (shLoA + shUpA);
var cavA = (shLoA - shUpA) - 3;
if (!(cavA > 0)) continue;
var ahH = cavA;
var ay0 = yMidA - ahH / 2;
var adw = colWA + 0.65;
var adx = axC - adw / 2;
var taperA = Math.pow(Math.cos(Math.min(1, Math.abs(axC) / Math.max(1, 0.72 * effMouthHalf)) * Math.PI / 2), 3);
ctx.globalAlpha = crA * taperA;
try { ctx.drawImage(_passA, ai0 * colWA, 0, colWA, dhA, adx, ay0, adw, ahH); } catch (ePAc) {}
}
ctx.globalAlpha = 1;
}
} catch (ePA) { try { ctx.globalAlpha = 1; if (pctxA) pctxA.globalCompositeOperation = "source-over"; } catch (ePG) {} }
}
var stripX = 96;
var colW0 = (effMouthHalf * 2) / stripX;
var srcScaleX = srcScale;
var yTopReach = R;
try { ctx.imageSmoothingEnabled = true; } catch (eSM4) {}
try { ctx.imageSmoothingQuality = "high"; } catch (eSMQ) {}
for (var xi0 = 0; xi0 < stripX; xi0++) {
var dstX0 = -effMouthHalf + xi0 * colW0;
var dwB = colW0 + 0.65;
var xC0 = dstX0 + colW0 / 2;
var uX = xC0 / Math.max(1, effMouthHalf);
var uuX = uX * uX;
if (uuX > 1) uuX = 1;
var wX = Math.sqrt(Math.max(0, 1 - uuX));
var dYX = cresAmp * (1 - uuX);
var shUp = (-openPx * 0.60 + closePx) * wX + dYX * wX;
var shLo = (openPx * 0.40 - closePx) * wX + dYX * wX;
var dxB = xC0 - dwB / 2;
var srcX0 = (dstX0 + R) * srcScaleX;
var srcW0 = colW0 * srcScaleX;
if (srcX0 < 0) srcX0 = 0;
if (srcX0 + srcW0 > SW) srcW0 = SW - srcX0;
var pkD = Math.max(0.001, pxK);
var seamH = SW * 0.035;
var sMidY = (yTopPad * R + yBase) * pxK;
var seamHalf = (seamH / 2) / pkD;
var nBand = 6;
var bStep = (yTopReach - seamHalf) / nBand;
for (var bJ = 0; bJ < nBand; bJ++) {
var uD0 = seamHalf + bJ * bStep;
var uD1 = seamHalf + (bJ + 1) * bStep;
var sU0 = shUp * Math.cos(uD0 / R * Math.PI / 2);
var sU1 = shUp * Math.cos(uD1 / R * Math.PI / 2);
var srcYU0 = sMidY - uD1 * pxK;
var srcHU = (uD1 - uD0) * pxK;
if (srcYU0 < 0) srcYU0 = 0;
if (srcYU0 + srcHU > SH) srcHU = SH - srcYU0;
var dstUT = yBase - uD1 + sU1;
var dstUB = yBase - uD0 + sU0;
if (srcW0 > 0.5 && srcHU > 0.5 && (dstUB - dstUT) > 0.2) { try { ctx.drawImage(_morphSharp, srcX0, srcYU0, srcW0, srcHU, dxB, dstUT, dwB, dstUB - dstUT); } catch (e2T) {} }
var lD0 = seamHalf + bJ * bStep;
var lD1 = seamHalf + (bJ + 1) * bStep;
var sL0 = shLo * Math.cos(lD0 / R * Math.PI / 2);
var sL1 = shLo * Math.cos(lD1 / R * Math.PI / 2);
var srcYL0 = sMidY + lD0 * pxK;
var srcHL = (lD1 - lD0) * pxK;
if (srcYL0 < 0) srcYL0 = 0;
if (srcYL0 + srcHL > SH) srcHL = SH - srcYL0;
var dstLT = yBase + lD0 + sL0;
var dstLB = yBase + lD1 + sL1;
if (srcW0 > 0.5 && srcHL > 0.5 && (dstLB - dstLT) > 0.2) { try { ctx.drawImage(_morphSharp, srcX0, srcYL0, srcW0, srcHL, dxB, dstLT, dwB, dstLB - dstLT); } catch (e2B) {} }
}
}
}
try { var sealSkipped = 1; } catch (e) {}

try {
var gS = 0;

try { gS = (mp.saturn === undefined) ? 0 : Math.min(1, Math.max(-1, +mp.saturn || 0)); } catch (eGSH) {}
if (isOval && (gS > 0.01 || gS < -0.01)) {
var RS = R * SATURN_K;
var SS = Math.max(4, Math.ceil(RS * 2));
if (!_satTmp) { _satTmp = document.createElement("canvas"); _satMsk = document.createElement("canvas"); }
if (_satTmp.width !== SS) { _satTmp.width = SS; _satTmp.height = SS; }
if (_satMsk.width !== SS) { _satMsk.width = SS; _satMsk.height = SS; }
var iwS = robot.naturalWidth, ihS = robot.naturalHeight;
var ssx = (bx - RS - imgOX) / imgCover, ssw = 2 * RS / imgCover;
var ssy = (by - RS - imgOY) / imgCover, ssh = 2 * RS / imgCover;
ssx = Math.max(0, ssx); ssy = Math.max(0, ssy);
ssw = Math.min(iwS - ssx, ssw); ssh = Math.min(ihS - ssy, ssh);
if (ssw > 0 && ssh > 0) {
var stc = _satTmp.getContext("2d");
stc.globalCompositeOperation = "source-over"; stc.clearRect(0, 0, SS, SS);
try { stc.drawImage(robot, ssx, ssy, ssw, ssh, 0, 0, SS, SS); } catch (eSat) {}

var smc = _satMsk.getContext("2d");
smc.globalCompositeOperation = "source-over"; smc.clearRect(0, 0, SS, SS);
var SR2 = SS / 2, holeR = R / RS;
var mrotS = (pose && pose.rot) || 0;
var thS = -mrotS + (mp.layFlat ? Math.PI / 2 : 0);
var fpxS = (mp.feather === undefined) ? 2 : Math.min(18, Math.max(0, +mp.feather || 0));
var softS = Math.min(0.42, 0.14 + (2 + fpxS) / SS * 2);
smc.save(); smc.translate(SR2, SR2); smc.rotate(thS); smc.scale(0.62, 1);
var srg = smc.createRadialGradient(0, 0, SR2 * 0.1, 0, 0, SR2);
srg.addColorStop(0, "rgba(0,0,0,0)");
srg.addColorStop(Math.max(0, holeR - softS * 1.5), "rgba(0,0,0,0)");
srg.addColorStop(Math.min(1, holeR + softS * 0.5), "rgba(0,0,0,0.9)");
srg.addColorStop(Math.min(1, 1 - softS), "rgba(0,0,0,0.9)");
srg.addColorStop(1, "rgba(0,0,0,0)");
smc.fillStyle = srg; smc.beginPath(); smc.arc(0, 0, SR2, 0, Math.PI * 2); smc.fill();
smc.restore();
stc.globalCompositeOperation = "destination-in"; stc.drawImage(_satMsk, 0, 0);
stc.globalCompositeOperation = "source-over";

var RWsat = RS * wS;
try {
var lcS = Math.max(-2, Math.min(4, +mp.corner || 0));
RWsat = Math.max(6, RWsat * (1 + lcS * 0.25));
if (pu > 0.001 || pu < -0.001) RWsat = Math.max(6, RWsat * (1 - 0.6 * pu));
} catch (eRW) {}
ctx.save();
var clipHalfS = RWsat * (gS < -0.001 ? 1 - gS * 0.35 : 1) + 3;
ctx.beginPath(); ctx.rect(-clipHalfS, -RS - topG - 2, clipHalfS * 2, 2 * RS + topG + botG + 4); ctx.clip();
var srcHS = _satTmp.height, vKS = srcHS / (2 * RS);
var spanS = 2 * RS + topG + botG + 4;
var stripsS = Math.min(72, Math.max(20, Math.ceil(srcHS / 4)));
var ohS = spanS / stripsS;
for (var siS = 0; siS < stripsS; siS++) {
var oycS = -RS - topG - 2 + (siS + 0.5) * ohS;
var adS = Math.abs(oycS);
var dS = Math.max(0, Math.min(1, (adS - R) / Math.max(1, RS - R)));
var fallS = Math.cos(dS * Math.PI / 2);

var bT = topG, bB = botG;
try { var cxV = (typeof cx0 === "number") ? cx0 : 0; bT = Math.max(0, g2voice * (1 + cxV)); bB = Math.max(0, g2voice * (1 - cxV)); } catch (eBV) {}
var sideS = (oycS < 0 ? -bT : bB) * 0.5 * fallS + (oycS < 0 ? dragTop : 0) * (1 - dS);
var pressS = 0;

if (gS > 0.001 || gS < -0.001) pressS = (oycS < 0 ? -1 : 1) * gS * Math.sin(dS * Math.PI) * (RS - R) * 0.3;
var sTopS = srcHS / 2 + (oycS - ohS / 2 - sideS + pressS) * vKS;
var srcX0 = 0, srcW0 = _satTmp.width;


if (gS > 0.001 || gS < -0.001) { srcW0 = _satTmp.width * (1 - gS * 0.3); srcX0 = (_satTmp.width - srcW0) / 2; if (srcW0 >= _satTmp.width) { srcW0 = _satTmp.width; srcX0 = 0; } if (srcX0 < 0) srcX0 = 0; if (srcX0 + srcW0 > _satTmp.width) srcW0 = _satTmp.width - srcX0; }
try { var dwSq = RWsat * 2 * Math.max(0.4, 1 - gS * 0.25 * Math.max(0, 1 - Math.abs(oycS) / Math.max(1, RS))); ctx.drawImage(_satTmp, srcX0, sTopS, srcW0, ohS * vKS, -dwSq / 2, oycS - ohS / 2, dwSq, ohS); } catch (eDr) {}
}
ctx.restore();
}
}
} catch (eSaturn) {}
} else if (mp.mode === "flap") {

 var rotWF = 0, flxF = 0;
 try { var phFF = (mp.ph !== undefined && mp.ph !== null) ? mp.ph : 0; rotWF = Math.sin(flowT * 2.3 + phFF) * 0.04 * vK; flxF = Math.sin(flowT * 3.1 + phFF) * R * 0.05 * vK; } catch (eFlowF) {}
 ctx.rotate(pose.rot + rotWF);
 var gd = pose.gap || 0;
 var puF = 0;
 try { puF = (mp.purse === undefined) ? 0 : Math.min(1, Math.max(-1, +mp.purse || 0)); } catch (ePF) {}
 var sealKF = 0;
 if (puF > 0.8) sealKF = Math.min(1, (puF - 0.8) / 0.2);
 if (puF > 0.001 || puF < -0.001) {
 gd *= (1 - 0.35 * puF);
 if (sealKF > 0) gd *= (1 - sealKF);
 }
 if (implK > 0.001) gd *= (1 - implK);

 var prFF = 0, prAF = 0, snapFF = 0, dragFF = 0;
 try { prFF = (mp.press === undefined) ? 0 : Math.min(1, Math.max(-1, +mp.press || 0)); prAF = Math.abs(prFF); } catch (ePFF) {}
 if (prAF > 0.001) {
 var bNowF = 0;
 try { bNowF = (typeof bass === "number") ? bass : 0; } catch (eBqF) {}
 var prevBF = bNowF, lastKF = 0, kickVF = 1;
 try { prevBF = (typeof mp._pkickBF === "number") ? mp._pkickBF : bNowF; } catch (ePBF) {}
 try { lastKF = (typeof mp._pkickTF === "number") ? mp._pkickTF : 0; } catch (eLKF) {}
 var nowMsF = 0;
 try { nowMsF = performance.now(); } catch (eNQF) {}

 var refrF = 450 - prAF * 250;
 if (bNowF >= 0.5 && prevBF < 0.5 && (nowMsF - lastKF) > refrF) {
 lastKF = nowMsF;
 kickVF = bNowF;
 try { mp._pkickTF = nowMsF; mp._pkickVF = bNowF; } catch (eKTF) {}
 } else {
 try { kickVF = (typeof mp._pkickVF === "number") ? mp._pkickVF : 1; } catch (eKVF) { kickVF = 1; }
 }
 try { mp._pkickBF = bNowF; } catch (eKBF) {}
 if (lastKF > 0) {
 var dtKF = Math.max(0, nowMsF - lastKF) / 1000;
 var relKF = 0.25 + (1 - prAF) * 0.55;
 var depKF = 0.35 + prAF * 0.65;
 snapFF = Math.exp(-dtKF / Math.max(0.05, relKF)) * depKF * Math.min(1.2, kickVF + 0.3);
 if (snapFF > 1) snapFF = 1;
 else if (snapFF < 0) snapFF = 0;
 }
 gd = (prFF >= 0) ? (1 - snapFF) * (gd + prFF * R * 0.35 * (1 - sealKF)) : gd + snapFF * prAF * R * 0.2;
 dragFF = (prFF >= 0) ? snapFF * prFF * R * 0.5 : 0;
 }
 var scaleF = 1;
 if (puF > 0.001 || puF < -0.001) scaleF = Math.max(0.15, 1 - 0.7 * puF);
 ctx.save(); ctx.scale(scaleF, 1);
 ctx.save(); ctx.beginPath(); ctx.rect(-R, -R, R * 2, R + dragFF); ctx.clip();
 ctx.drawImage(_morphTmp, -R, -R + dragFF, R * 2, R * 2); ctx.restore();
 ctx.save(); ctx.beginPath(); ctx.rect(-R, dragFF, R * 2, R + gd); ctx.clip();
 ctx.drawImage(_morphTmp, -R + flxF, -R + gd + dragFF, R * 2, R * 2); ctx.restore();
 ctx.restore();
} else if (mp.mode === "stretch") {
ctx.rotate(pose.rot);
ctx.drawImage(_morphTmp, -R * pose.kx, -R * pose.ky, R * 2 * pose.kx, R * 2 * pose.ky);
} else {
var dwx = R * pose.k;
ctx.drawImage(_morphTmp, -dwx, -dwx, dwx * 2, dwx * 2);
}
ctx.restore();
}
var morphFramePoses = [];

function mouthOwnerIndex() {
if (!MORPHS || !MORPHS.length) return -1;
for (var i = 0; i < MORPHS.length; i++) {
var mp = MORPHS[i];
if (!mp || !mp.on || mp.r <= 0.002) continue;
if ((mp.mode !== "split" && mp.mode !== "flap") && (mp.str !== undefined && mp.str <= 0.001)) continue;
if (mp.mode === "split" || mp.mode === "flap") return i;
}
return -1;
}
function playbackActive() {
try { if (typeof audioPlaying === "function") return !!audioPlaying(); } catch (e) {}
return false;
}
function drawMorphs() {
morphFramePoses = [];

if (typeof avatarMode !== "undefined" && !avatarMode) return;

try { if (typeof isGlowMode === "function" && isGlowMode()) return; } catch (e) {}
if (!MORPHS || !MORPHS.length) return;
morphTick();
var playing = playbackActive();
var lipZones = [];
if (playing) {
for (var z = 0; z < MORPHS.length; z++) {
var lm = MORPHS[z];
if (!lm || !lm.on || lm.r <= 0.002) continue;
if ((lm.mode !== "split" && lm.mode !== "flap") && (lm.str !== undefined && lm.str <= 0.001)) continue;
if (lm.mode !== "split" && lm.mode !== "flap") continue;
lipZones.push({ x: lm.x * W + curDX * 0.4, y: lm.y * H + curDY * 0.4, rad: Math.max(4, lm.r * W) + 8 });
}
}
for (var i = 0; i < MORPHS.length; i++) {
var mp = MORPHS[i];
if (!mp || !mp.on || mp.r <= 0.002) { morphFramePoses[i] = null; continue; }
if ((mp.mode !== "split" && mp.mode !== "flap") && (mp.str !== undefined && mp.str <= 0.001)) { morphFramePoses[i] = null; continue; }
var isLip = (mp.mode === "split" || mp.mode === "flap");
var sizeKSaved = null;
var masterK = 1;
try { if (mp.master !== undefined) masterK = Math.min(2, Math.max(0, +mp.master || 0)); } catch (eM) {}
if (isLip && Math.abs(masterK - 1) > 1e-9) {
sizeKSaved = {};
["str", "corner", "cross", "feather", "saturn", "purse", "press"].forEach(function (sk) { if (mp[sk] !== undefined) { sizeKSaved[sk] = mp[sk]; mp[sk] = mp[sk] * masterK; } });
if (Object.keys(sizeKSaved).length === 0) sizeKSaved = null;
}
var pose = null;
try {
pose = (mp.mode === "flap" || mp.mode === "split") ? morphPose(mp, i) : smoothMorph(mp, morphPose(mp, i));
if (playing && !isLip && lipZones.length) {

var bx = mp.x * W + curDX * 0.4, by = mp.y * H + curDY * 0.4;
var rr = Math.max(3, mp.r * W);
for (var q = 0; q < lipZones.length; q++) {
if (Math.hypot(bx - lipZones[q].x, by - lipZones[q].y) < rr + lipZones[q].rad) {
pose = { dx: pose.dx * 0.15, dy: pose.dy * 0.15,
k: 1 + (pose.k - 1) * 0.15, kx: 1 + (pose.kx - 1) * 0.15, ky: 1 + (pose.ky - 1) * 0.15,
gap: pose.gap, rot: pose.rot, wide: pose.wide };
break;
}
}
}
morphFramePoses[i] = pose;
drawMorph(mp, pose);
} finally {
if (sizeKSaved) { for (var rk in sizeKSaved) mp[rk] = sizeKSaved[rk]; }
}
}
}
var robot = new Image();
var ready = false;
robot.onload = function () { ready = true; try { buildRobotDark(); } catch (eBDH) {} };

var MASCOT_IMAGES = ["src/1strun_assets/mascot-1.jpg", "src/1strun_assets/mascot-2.jpg", "src/1strun_assets/mascot-3.jpg", "src/1strun_assets/mascot-4.jpg", "src/1strun_assets/mascot-5.jpg", "src/1strun_assets/mascot-6.jpg", "src/1strun_assets/mascot-7.jpg", "src/1strun_assets/mascot-8.jpg", "src/1strun_assets/mascot-9.jpg", "src/1strun_assets/mascot-10.jpg"];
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
MASCOT_IMAGES.forEach(function (s) { try { if (s === mascotSrc) return; var im = new Image(); im.src = s; } catch (e) {} });
} catch (e) {}
try { if (typeof watermarkDecal !== "undefined" && watermarkDecal && !watermarkDecal.src) watermarkDecal.src = "src/1strun_assets/watermark.png"; } catch (e) {}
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

var actx = null, analyser = null, mediaDest = null, freq = null, td = null;
var analyserL = null, analyserR = null, freqL = null, freqR = null, splitNode = null;
var chatEl = document.getElementById("chatEl");
var chatSrc = null;
var geminiSampleEl = document.getElementById("geminiSampleAudio");
var geminiSampleSrc = null;

var winkUntil = 0;
function doWink(ms) { try { winkUntil = performance.now() + (ms || 700); } catch (e) {} }
var bass = 0, mids = 0, bars = new Array(9).fill(0);

var lipEnv = 0, lipCeil = 0.25;
var prevVoxT = 0;
var voxSmallN = 0;
var envFloor = 0, envPeak = 0, prevVocalEnergy = 0, gatePassN = 0, prevAirBurst = 0, prevHighBand = 0;
var vocalHist = new Array(24).fill(0), vocalHistIdx = 0;
var IDLE_LIP_DECAY = 0.7;
var curDX = 0, curDY = 0;
var imgCover = 1, imgOX = 0, imgOY = 0;

function ensureGraph() {
if (actx) return;
var AC = window.AudioContext || window.webkitAudioContext;
if (!AC) return;
actx = new AC();
var src = actx.createMediaElementSource(song);
analyser = actx.createAnalyser();
analyser.fftSize = 2048;
src.connect(analyser);
analyser.connect(actx.destination);
mediaDest = actx.createMediaStreamDestination();
analyser.connect(mediaDest);
freq = new Uint8Array(analyser.frequencyBinCount);
td = new Uint8Array(analyser.fftSize);
try {
splitNode = actx.createChannelSplitter(2);
src.connect(splitNode);
analyserL = actx.createAnalyser();
analyserL.fftSize = 2048;
try { analyserL.smoothingTimeConstant = 0.28; } catch (eSL) {}
analyserR = actx.createAnalyser();
analyserR.fftSize = 2048;
try { analyserR.smoothingTimeConstant = 0.28; } catch (eSR) {}
splitNode.connect(analyserL, 0);
splitNode.connect(analyserR, 1);
freqL = new Uint8Array(analyserL.frequencyBinCount);
freqR = new Uint8Array(analyserR.frequencyBinCount);
} catch (eSplit) { splitNode = null; analyserL = null; analyserR = null; }

try {
if (!chatEl) chatEl = document.getElementById("chatEl");
if (chatEl && !chatSrc) { chatSrc = actx.createMediaElementSource(chatEl); chatSrc.connect(analyser); try { if (splitNode) chatSrc.connect(splitNode); } catch (eCS) {} }
try {
if (!geminiSampleEl) { try { geminiSampleEl = document.getElementById("geminiSampleAudio"); } catch (eGE) {} }
if (geminiSampleEl && !geminiSampleSrc) { geminiSampleSrc = actx.createMediaElementSource(geminiSampleEl); geminiSampleSrc.connect(analyser); try { if (splitNode) geminiSampleSrc.connect(splitNode); } catch (eGS) {} }
} catch (eG2) {}
} catch (e) {}
}

var helloWhistled = false;
function playHelloWhistle() {
try {
if (typeof ensureGraph === "function") ensureGraph();
if (typeof actx === "undefined" || !actx) return false;
if (actx.state !== "running") return false;
var t0 = actx.currentTime + 0.03;
var notes = [[1600, 1200, 0, 0.24, 0.24, 1200], [1200, 1830, 0.24, 0.42, 0.56, 1830]];
notes.forEach(function (n) {
var o = actx.createOscillator(); o.type = "sine";
var holdPt = Math.max(n[3], n[4] - 0.2);
o.frequency.setValueAtTime(Math.max(40, n[0]), t0 + n[2]);
o.frequency.exponentialRampToValueAtTime(Math.max(40, n[1]), t0 + n[3]);
o.frequency.linearRampToValueAtTime(Math.max(40, n[1]), t0 + holdPt);
o.frequency.linearRampToValueAtTime(Math.max(40, n[5]), t0 + n[4]);
var g = actx.createGain();
g.gain.setValueAtTime(0.0001, t0 + n[2]);
g.gain.exponentialRampToValueAtTime(0.2, t0 + n[2] + 0.04);
g.gain.setValueAtTime(0.2, t0 + Math.max(n[2] + 0.04, n[4] - 0.25));
g.gain.exponentialRampToValueAtTime(0.0001, t0 + n[4]);
o.connect(g); g.connect(actx.destination);
o.start(t0 + n[2]); o.stop(t0 + n[4] + 0.05);
});
return true;
} catch (e) { return false; }
}
function armHelloWhistle() {
if (helloWhistled) return;
function cleanup() {
try { window.removeEventListener("pointerdown", tryPlay); } catch (e) {}
try { window.removeEventListener("keydown", tryPlay); } catch (e) {}
}
function tryPlay() {
if (helloWhistled) return;
try { if (typeof ensureGraph === "function") ensureGraph(); } catch (eG) {}
try { if (typeof actx !== "undefined" && actx && actx.state === "suspended") actx.resume(); } catch (eR) {}
try { if (playHelloWhistle()) { helloWhistled = true; cleanup(); } } catch (eP) {}
}
tryPlay();
if (!helloWhistled) {
try { window.addEventListener("pointerdown", tryPlay); } catch (eA) {}
try { window.addEventListener("keydown", tryPlay); } catch (eK) {}
try { setTimeout(cleanup, 30000); } catch (eT) {}
}
}
function band(loHz, hiHz) {var binHz = actx.sampleRate / analyser.fftSize;
var lo = Math.max(1, Math.floor(loHz / binHz));
var hi = Math.min(freq.length - 1, Math.ceil(hiHz / binHz));
var s = 0;
for (var i = lo; i <= hi; i++) s += freq[i];
return s / Math.max(1, hi - lo + 1) / 255;
}

function analyze() {
var songIdle = !song || song.paused;
var chatIdle = !chatEl || chatEl.paused;
var sampleIdle = true; try { sampleIdle = !geminiSampleEl || geminiSampleEl.paused; } catch (eSI) { sampleIdle = true; }
var sysT = false;
try { sysT = (typeof sysTalking !== "undefined") && !!sysTalking; } catch (eST) {}
if (!analyser || (songIdle && chatIdle && !sysT && sampleIdle)) {
var t = performance.now() / 1000;
var idle = 0.05 + 0.03 * Math.sin(t * 3.1);
bass += (0 - bass) * 0.08;
mids += (idle - mids) * 0.08;
for (var i = 0; i < bars.length; i++)
bars[i] += (idle * (0.5 + 0.5 * Math.sin(t * 4 + i)) - bars[i]) * 0.1;
lipEnv *= IDLE_LIP_DECAY;
return;
}
if (sysT && songIdle && chatIdle) {
var st = performance.now() / 1000;
lipEnv = 0.5 + 0.22 * Math.sin(st * 9.3) + 0.1 * Math.sin(st * 23.7);
if (!(lipEnv > 0.15)) lipEnv = 0.15;
lipCeil += (0.8 - lipCeil) * 0.1;
var sw = 0.12 + 0.05 * Math.sin(st * 2.3);
bass += (0.12 - bass) * 0.2;
mids += (sw - mids) * 0.2;
for (var bi = 0; bi < bars.length; bi++)
bars[bi] += (sw * (0.6 + 0.4 * Math.sin(st * 3 + bi)) - bars[bi]) * 0.2;
return;
}
analyser.getByteFrequencyData(freq);
analyser.smoothingTimeConstant = 0.28;

try {
var lowKick = band(40, 140);
var airBurst = band(4500, 8000);
var highJump = 0;
try { highJump = Math.max(0, airBurst - ((typeof prevHighBand === "number") ? prevHighBand : airBurst)); } catch (eHJ) {}
try { prevHighBand = airBurst; } catch (ePHB) {}
var hasStereo = !!(analyserL && analyserR && freqL && freqR);
var vocalEnergy = 0, vocalRatio = 0;
if (hasStereo) {
try {
analyserL.getByteFrequencyData(freqL);
analyserR.getByteFrequencyData(freqR);
var binHz2 = actx.sampleRate / analyserL.fftSize;
var lo2 = Math.max(0, Math.floor(160 / binHz2)), hi2 = Math.min(freqL.length - 1, Math.ceil(3000 / binHz2));
var mSum = 0, sSum = 0, eL = 0, eR = 0, n2 = 0;
for (var bi2 = lo2; bi2 <= hi2; bi2++) {
var lv = freqL[bi2] / 255, rv = freqR[bi2] / 255;
mSum += (lv + rv) * 0.5;
sSum += Math.abs(lv - rv) * 0.5;
eL += lv; eR += rv; n2++;
}
if (n2 > 0) { mSum /= n2; sSum /= n2; eL /= n2; eR /= n2; }
var vocalCenter = 0;
if (eL < 0.02 || eR < 0.02) vocalCenter = Math.max(eL, eR);
else vocalCenter = Math.max(0, mSum - sSum * 0.85);
try { if (highJump > 0.08) vocalCenter *= Math.max(0, 1 - highJump * 4.5); } catch (eSnr) {}
vocalEnergy = vocalCenter;
vocalRatio = vocalEnergy / (lowKick * 0.9 + airBurst * 0.6 + 0.0001);
try {
var prevAir = (typeof prevAirBurst === "number") ? prevAirBurst : airBurst;
var airFlux = Math.max(0, airBurst - prevAir) * 2.0;
prevAirBurst = airBurst;
if ((lowKick > vocalEnergy * 1.2 + 0.08 && vocalEnergy < 0.2) || (airFlux > 0.12 && vocalEnergy < 0.25)) vocalEnergy = Math.min(vocalEnergy, 0.05);
} catch (ePerc) {}
} catch (eMS) {
var chestBandF = band(160, 350);
var vocalBandF = band(350, 2800);
vocalEnergy = vocalBandF + chestBandF * 0.65;
var lowBandF = band(40, 250);
var airBandF = band(4000, 8000);
vocalRatio = vocalEnergy / (lowBandF * 0.65 + airBandF * 0.45 + 0.0001);
}
} else {
var chestBand = band(160, 350);
var vocalBand = band(350, 2800);
vocalEnergy = vocalBand + chestBand * 0.65;
var lowBand = band(40, 250);
var airBand = band(4000, 8000);
vocalRatio = vocalEnergy / (lowBand * 0.65 + airBand * 0.45 + 0.0001);
}
if (typeof envFloor !== "number") envFloor = vocalEnergy;
if (typeof envPeak !== "number") envPeak = vocalEnergy;
if (vocalEnergy < envFloor) envFloor += (vocalEnergy - envFloor) * 0.08; else envFloor += (vocalEnergy - envFloor) * 0.005;
if (vocalEnergy > envPeak) envPeak += (vocalEnergy - envPeak) * 0.25; else envPeak += (vocalEnergy - envPeak) * 0.012;
var normEnergy = (vocalEnergy - envFloor) / Math.max(0.08, envPeak - envFloor);
if (normEnergy < 0) normEnergy = 0; else if (normEnergy > 1) normEnergy = 1;
var prevVE = (typeof prevVocalEnergy === "number") ? prevVocalEnergy : vocalEnergy;
var flux = Math.max(0, vocalEnergy - prevVE) * 2.2;
prevVocalEnergy = vocalEnergy;
var targetOpen = normEnergy * 0.78 + flux;
if (targetOpen < 0) targetOpen = 0; else if (targetOpen > 1) targetOpen = 1;
targetOpen = Math.pow(targetOpen, 1.35);
if (normEnergy < 0.22 || vocalRatio < 0.4) { targetOpen = 0; gatePassN = 0; } else { gatePassN = (typeof gatePassN === "number" ? gatePassN : 0) + 1; if (gatePassN < 2) targetOpen = 0; }
try {
vocalHist[vocalHistIdx] = targetOpen;
vocalHistIdx = (vocalHistIdx + 1) % vocalHist.length;
var lat = 0;
try { lat = ((actx.outputLatency || 0) + (actx.baseLatency || 0)); } catch (eLat) { lat = 0; }
if (!(lat >= 0)) lat = 0;
if (lat > 0.18) lat = 0.18;
var dFrames = Math.round(lat * 60);
if (dFrames < 0) dFrames = 0;
if (dFrames > vocalHist.length - 1) dFrames = vocalHist.length - 1;
var rIdx = (vocalHistIdx - 1 - dFrames + vocalHist.length * 2) % vocalHist.length;
targetOpen = vocalHist[rIdx];
} catch (eRing) {}
if (targetOpen > lipEnv) lipEnv += (targetOpen - lipEnv) * 0.45; else lipEnv += (targetOpen - lipEnv) * 0.28;
lipCeil = Math.max(0.06, lipCeil * 0.992, targetOpen);
} catch (e) {}
var bT = Math.min(1.2, band(20, 150) * SENS);
var mT = Math.min(1.2, band(300, 3000) * SENS);
bass += (bT - bass) * (bT > bass ? 0.65 : 1 - SMOOTH * 0.88);
mids += (mT - mids) * (mT > mids ? 0.65 : 1 - SMOOTH * 0.88);
for (var b = 0; b < 9; b++) {
var v = Math.min(1.2, band(300 + b * 300, 600 + b * 300) * SENS);
bars[b] += (v - bars[b]) * (v > bars[b] ? 0.7 : 1 - SMOOTH * 0.8);
}

try {
var ce = bass * 0.6, cw = bass * 0.6 * 85;
for (var cb = 0; cb < 9; cb++) { ce += bars[cb]; cw += bars[cb] * (450 + cb * 300); }
if (ce > 0.05 && lipEnv > 0.05) {
var ct = cw / ce;
if (typeof voiceCent !== "number") voiceCent = ct;
else voiceCent += (ct - voiceCent) * (ct > voiceCent ? 0.45 : 0.2);
}
} catch (eCent) {}

try { if (typeof maybeStopBeatStep === "function") maybeStopBeatStep(); } catch (eBeat) {}
}

function rr(x, y, w, h, r) {
r = Math.min(r, w / 2, h / 2);
ctx.beginPath();
ctx.moveTo(x + r, y);
ctx.arcTo(x + w, y, x + w, y + h, r);
ctx.arcTo(x + w, y + h, x, y + h, r);
ctx.arcTo(x, y + h, x, y, r);
ctx.arcTo(x, y, x + w, y, r);
ctx.closePath();
}

function glow(x, y, r, color, a) {
if (r <= 0 || a <= 0.01) return;
var g = ctx.createRadialGradient(x, y, 1, x, y, r);
g.addColorStop(0, color.replace("A", a.toFixed(2)));
g.addColorStop(1, color.replace("A", "0"));
ctx.fillStyle = g;
ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}

function frame() {
analyze();

try { if (typeof legacyDrawFrame === "function" && legacyDrawFrame()) { requestAnimationFrame(frame); return; } } catch (e) {}
var t = performance.now() / 1000;

var spd = 1;
try { spd = speedFactor(); } catch (e) {}
var paused = false;
try { paused = !!motionPaused; } catch (eP) {}
var sIdx = 3;
try { if (typeof swayIdx === "number") sIdx = swayIdx; } catch (eS) {}
if (!swayLastT) swayLastT = t;
if (!paused) swayClock += Math.min(0.05, Math.max(0, t - swayLastT)) * spd;
swayLastT = t;
var stillK = Math.min(1, spd), flowK = paused ? 0 : Math.min(spd, 3);
var bb = 0;
try { bb = paused ? 0 : bass; } catch (eB) {}
var sw = [Math.cos(swayClock * 0.8) * 6, Math.sin(swayClock * 0.8) * 8];
try { if (typeof swayShape === "function") sw = swayShape(swayClock * 0.8, sIdx); } catch (eW) {}
var dx = sw[0] * GROOVE * stillK;

var dy = (sw[1] * GROOVE - bb * 8 * GROOVE * flowK) * stillK;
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
cover = Math.max(W / iw, H / ih) * (1.07 + bb * 0.012 * GROOVE * flowK);
try { if (typeof poseDrawAdjust === "function") { var pa = poseDrawAdjust(); paX = pa.ox; paY = pa.oy; paS = pa.s; } } catch (ePA) {}
dw = iw * cover * paS; dh = ih * cover * paS;
ctx.drawImage(robot, (W - dw) / 2 + dx + paX, (H - dh) / 2 + dy + paY, dw, dh);
}
}
imgCover = cover * paS; imgOX = (W - dw) / 2 + dx + paX; imgOY = (H - dh) / 2 + dy + paY;
if (fxActive()) {
var winking = performance.now() < winkUntil;
if (typeof avatarMode === "undefined" || !avatarMode) {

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
if (PINKORB) {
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
drawMorphs();
}

if (typeof EXPORT_BLEND !== "undefined" && EXPORT_BLEND) { try { softBlendTake(); } catch (e) {} }
drawMorphGuides();
try { if (typeof drawExportWatermark === "function") drawExportWatermark(); } catch (e) {}
requestAnimationFrame(frame);
}

function fadeBands(mc, W, H, o) {
mc.globalCompositeOperation = "source-over";
mc.fillStyle = "#fff"; mc.fillRect(0, 0, W, H);
mc.globalCompositeOperation = "destination-out";
var band = function (x, y, w, h, x0, y0, x1, y1) {
if (w <= 0 || h <= 0) return;
var gr = mc.createLinearGradient(x0, y0, x1, y1);
gr.addColorStop(0, "rgba(0,0,0,1)"); gr.addColorStop(1, "rgba(0,0,0,0)");
mc.fillStyle = gr; mc.fillRect(x, y, w, h);
};
if (o.bottom > 0) band(0, H - o.bottom, W, o.bottom, 0, H, 0, H - o.bottom);
if (o.top > 0) band(0, 0, W, o.top, 0, 0, 0, o.top);
if (o.left > 0) band(0, 0, o.left, H, 0, 0, o.left, 0);
if (o.right > 0) band(W - o.right, 0, o.right, H, W, 0, W - o.right, 0);
mc.globalCompositeOperation = "source-over";
}

var EXPORT_SONG_TAKE = false;
var watermarkDecal = new Image();
function usesBundledTrack() {
try {
if (typeof customAudioUrl !== "undefined" && customAudioUrl) return false;
if (typeof bundledFallbackUrl !== "undefined" && bundledFallbackUrl) { try { var bs = ""; try { bs = song.getAttribute("src") || song.src || ""; } catch (eB) {} if (bs && bs === bundledFallbackUrl) return true; } catch (e) {} }
var s = "";
try { s = song.getAttribute("src") || ""; } catch (e) { s = ""; }
if (!s) { try { s = song.src || ""; } catch (e2) {} }
return String(s).indexOf("track.m4a") >= 0;
} catch (e) { return false; }
}
function drawExportWatermark() {

try {
if (!EXPORT_SONG_TAKE) return;
if (typeof usesBundledTrack === "function" && !usesBundledTrack()) return;
} catch (e) { return; }
try {
var label = "Artist: DroidShane   Song: Crazy (Remix)";
ctx.save();
ctx.font = "700 30px system-ui, sans-serif";
ctx.textAlign = "left";
ctx.textBaseline = "middle";
var tw = 0;
try { tw = ctx.measureText(label).width; } catch (e3) { tw = 600; }

var dd = 120, gap = 16, padL = 28, padR = 18;
var pw = Math.ceil(padL + tw + gap + dd + padR), ph = 64;
var px = Math.round((W - pw) / 2), py = Math.round(H - 8 - dd / 2 - ph / 2);
ctx.fillStyle = "rgba(0,0,0,0.5)";
try {
if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(px, py, pw, ph, 14); ctx.fill(); }
else ctx.fillRect(px, py, pw, ph);
} catch (e4) { ctx.fillRect(px, py, pw, ph); }
ctx.fillStyle = "rgba(255,255,255,0.95)";
ctx.fillText(label, px + padL, py + ph / 2 + 1);

var dx0 = px + padL + tw + gap, dy0 = py + (ph - dd) / 2;
try {
if (watermarkDecal && watermarkDecal.naturalWidth) {
ctx.save();
ctx.globalAlpha = 0.5;
try {
ctx.beginPath();
ctx.arc(dx0 + dd / 2, dy0 + dd / 2, dd / 2, 0, Math.PI * 2);
ctx.clip();
} catch (e5) {}
ctx.drawImage(watermarkDecal, dx0, dy0, dd, dd);
ctx.restore();
}
} catch (e2) {}
ctx.restore();
} catch (e) {}
}
var EXPORT_BLEND = false;
var _blendCanBlur = null;
function softBlendRegion(x, y, w, h, rim, pxW) {
x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h);
if (w < 8 || h < 8) return;
x = Math.max(0, x); y = Math.max(0, y);
w = Math.min(W - x, w); h = Math.min(H - y, h);
if (w < 8 || h < 8) return;

var px = (pxW === undefined) ? 2 : Math.min(12, Math.max(0, +pxW || 0));
if (px <= 0.01) return;
var out = Math.min(w, h) / 2;
rim = Math.max(4, Math.min(out - 4, rim || 0));
var A = softBlendRegion._a || (softBlendRegion._a = document.createElement("canvas"));
var B = softBlendRegion._b || (softBlendRegion._b = document.createElement("canvas"));
var M = softBlendRegion._m || (softBlendRegion._m = document.createElement("canvas"));
if (A.width !== w || A.height !== h) { A.width = w; A.height = h; }
if (B.width !== w || B.height !== h) { B.width = w; B.height = h; }
if (M.width !== w || M.height !== h) { M.width = w; M.height = h; }
if (_blendCanBlur === null) { try { _blendCanBlur = ("filter" in A.getContext("2d")); } catch (e) { _blendCanBlur = false; } }
if (!_blendCanBlur) return;
var ac = A.getContext("2d");
ac.globalCompositeOperation = "source-over"; ac.globalAlpha = 1;
ac.clearRect(0, 0, w, h);
try { ac.drawImage(stage, x, y, w, h, 0, 0, w, h); } catch (e) { return; }
var bc = B.getContext("2d");
bc.globalCompositeOperation = "source-over"; bc.globalAlpha = 1;
bc.clearRect(0, 0, w, h);
try { bc.filter = "blur(" + Math.min(6, Math.max(1, px)) + "px)"; bc.drawImage(A, 0, 0); bc.filter = "none"; }
catch (e) { try { bc.filter = "none"; } catch (e2) {} return; }
var mc = M.getContext("2d");
mc.globalCompositeOperation = "source-over"; mc.clearRect(0, 0, w, h);

var rg = mc.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, out);
var stops = [
[0, 0],
[Math.max(0, (rim - px) / out), 0],
[Math.min(1, rim / out), 0.9],
[Math.min(1, (rim + px) / out), 0.9],
[Math.min(1, (rim + px * 2) / out), 0]
];
for (var s = 0; s < stops.length; s++) rg.addColorStop(stops[s][0], "rgba(0,0,0," + stops[s][1] + ")");
rg.addColorStop(1, "rgba(0,0,0,0)");
mc.fillStyle = rg; mc.fillRect(0, 0, w, h);
bc.globalCompositeOperation = "destination-in";
try { bc.drawImage(M, 0, 0); } catch (e) { bc.globalCompositeOperation = "source-over"; return; }
bc.globalCompositeOperation = "source-over";
ctx.save();
ctx.globalAlpha = 0.55;
try { ctx.drawImage(B, x, y, w, h); } catch (e) {}
ctx.restore();
}
function softBlendTake() {
if (!EXPORT_BLEND || !ready) return;
if (typeof avatarMode !== "undefined" && !avatarMode) return;
if (typeof morphFramePoses === "undefined" || !MORPHS || !MORPHS.length) return;
for (var i = 0; i < MORPHS.length; i++) {
var mp = MORPHS[i];
if (!mp || !mp.on) continue;
if (mp.mode !== "split" && mp.mode !== "flap") continue;

var ps = morphFramePoses[i];
var R0 = Math.max(4, mp.r * W);
var rim = R0, oy = 0;
if (ps) {
if (mp.mode === "stretch") rim = Math.max(4, mp.r * W * Math.max(ps.kx || 1, ps.ky || 1));
else if (mp.mode === "split") rim = Math.max(4, mp.r * W + (ps.gap || 0) / 2);
else if (mp.mode === "flap") { rim = R0 + (ps.gap || 0) / 2; oy = (ps.gap || 0) / 2; }
else rim = Math.max(4, mp.r * W * (ps.k || 1));
}
rim = Math.max(4, rim);
var half = Math.ceil(rim + 8);
var ccx = mp.x * W + curDX * 0.4, ccy = mp.y * H + curDY * 0.4 + oy;
var fth = (mp.feather === undefined) ? 2 : mp.feather;
softBlendRegion(ccx - half, ccy - half, half * 2, half * 2, rim, fth);
}
}

function drawMorphGuides() {

if (typeof avatarMode !== "undefined" && !avatarMode) return;

try { if (typeof isGlowMode === "function" && isGlowMode()) return; } catch (e) {}

if (typeof EXPORT_BLEND !== "undefined" && EXPORT_BLEND) return;
if (typeof GUIDES !== "undefined" && !GUIDES) return;
if (!MORPHS || !MORPHS.length) return;
ctx.save();
ctx.textAlign = "center";
for (var i = 0; i < MORPHS.length; i++) {
var mp = MORPHS[i];
if (!mp || !mp.on) continue;
var gx = mp.x * W + curDX * 0.4, gy = mp.y * H + curDY * 0.4;
var pose = (typeof morphFramePoses !== "undefined" && morphFramePoses[i]) || null;
var R = Math.max(30, mp.r * W * (pose ? pose.k : 1));

var sel = false;
try {
if (typeof selectedMorph !== "undefined" && MORPHS[selectedMorph]) {
if (typeof masterOf === "function") sel = (masterOf(selectedMorph) === masterOf(i));
else sel = (selectedMorph === i);
}
} catch (e0) { try { sel = (typeof selectedMorph !== "undefined" && selectedMorph === i); } catch (e1) {} }
var shape = (mp.shape && MORPH_SHAPE_INFO[mp.shape]) ? mp.shape : "circle";
var rot = (pose && pose.rot) || 0;
var ax2 = morphAxis(mp);

ctx.save();
ctx.shadowBlur = 0;
ctx.fillStyle = "rgba(255,255,255,0.10)";
ctx.strokeStyle = sel ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.65)";
ctx.lineWidth = sel ? 5 : 3;
ctx.setLineDash([8, 6]);
ctx.translate(gx, gy);
if (shape === "circle") {
ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
} else if (shape === "oval") {

ctx.rotate(-rot);
if (mp.layFlat) ctx.rotate(Math.PI / 2);
ctx.beginPath(); ctx.ellipse(0, 0, R * 0.62, R, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
if (mp.layFlat) ctx.rotate(-Math.PI / 2);
ctx.rotate(rot);

if (mp.mode === "split") {
try {
var sK = (typeof SATURN_K !== "undefined") ? SATURN_K : 1.55;

var gG = (mp.saturn === undefined) ? 0 : Math.min(1, Math.max(-1, +mp.saturn || 0));
var sR = R * sK * (1 - 0.12 * gG);
ctx.save();
ctx.strokeStyle = sel ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.50)";
ctx.lineWidth = sel ? 3 : 2;
ctx.setLineDash([5, 5]);
ctx.rotate(-rot);
if (mp.layFlat) ctx.rotate(Math.PI / 2);
ctx.beginPath(); ctx.ellipse(0, 0, sR * 0.62, sR, 0, 0, Math.PI * 2); ctx.stroke();

ctx.setLineDash([]);
ctx.lineWidth = sel ? 4 : 3;
for (var ti = 0; ti < 12; ti++) {
var ta = ti / 12 * Math.PI * 2;
var ex = Math.cos(ta) * sR * 0.62, ey = Math.sin(ta) * sR;
var il = 0.84, ol = 1.10;
ctx.beginPath();
ctx.moveTo(ex * il, ey * il);
ctx.lineTo(ex * ol, ey * ol);
ctx.stroke();
}
if (mp.layFlat) ctx.rotate(-Math.PI / 2);
ctx.rotate(rot);
ctx.restore();
ctx.setLineDash([8, 6]);
} catch (eSatG) {}
}
} else if (shape === "tubulous") {

ctx.rotate(-rot);
var w2 = R * 0.36;
ctx.beginPath();
if (ctx.roundRect) ctx.roundRect(-w2, -R, w2 * 2, R * 2, w2);
else { ctx.moveTo(-w2, -R + w2); ctx.arc(0, -R + w2, w2, Math.PI, 0); ctx.lineTo(w2, R - w2); ctx.arc(0, R - w2, w2, 0, Math.PI); ctx.closePath(); }
ctx.fill(); ctx.stroke();
ctx.rotate(rot);
} else if (shape === "saucer") {

ctx.rotate(-rot);
ctx.beginPath(); ctx.ellipse(0, 0, R, R * 0.38, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
ctx.setLineDash([]);
ctx.beginPath(); ctx.ellipse(0, -R * 0.30, R * 0.42, R * 0.30, 0, Math.PI, 0); ctx.stroke();
ctx.setLineDash([8, 6]);
ctx.rotate(rot);
} else if (shape === "pyramid") {

ctx.rotate(-rot);
ctx.beginPath();
ctx.moveTo(0, R); ctx.lineTo(-R * 0.8, -R * 0.7); ctx.lineTo(R * 0.8, -R * 0.7);
ctx.closePath(); ctx.fill(); ctx.stroke();
ctx.rotate(rot);
}
ctx.setLineDash([]);

var tx = ax2.x, ty = ax2.y;
if (mp.layFlat) { tx = ax2.y; ty = -ax2.x; }
ctx.beginPath();
ctx.moveTo(-tx * R, -ty * R);
ctx.lineTo(tx * R, ty * R);
ctx.stroke();
ctx.restore();
ctx.save();
ctx.shadowBlur = 0;
ctx.fillStyle = "rgba(255,255,255,0.92)";
ctx.beginPath(); ctx.arc(gx, gy, 13, 0, Math.PI * 2); ctx.fill();
ctx.fillStyle = "#100a20"; ctx.font = "bold 17px system-ui";

var orbNum = i + 1;
try { if (typeof cardIndexForMorph === "function") { var c0 = cardIndexForMorph(i); if (c0 >= 0) orbNum = c0 + 1; } } catch (e0) {}
ctx.fillText(String(orbNum), gx, gy + 6);
ctx.restore();
}
ctx.restore();
}

function hexToRgba(hex, a) {
try {
var h = String(hex).replace("#", "");
if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
var r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
if (isNaN(r) || isNaN(g) || isNaN(b)) return "rgba(255,255,255," + a + ")";
return "rgba(" + r + "," + g + "," + b + "," + a + ")";
} catch (e) { return "rgba(255,255,255," + a + ")"; }
}

requestAnimationFrame(frame);
var GEMINI_KEY_LS = "sinfinite_gemini_api_key";
var GEMINI_KEY_LS_OLD = "sinfinite_gemini_key";
var GEMINI_ON_LS = "sinfinite_gemini_live_on";
var GEMINI_VOICE_LS = "sinfinite_gemini_voice";
var GEMINI_VOICES = ["Aoede", "Leda", "Zephyr", "Kore", "Puck", "Charon", "Fenrir"];
var GEMINI_DEMO_VIDS = { Aoede: "src/1strun_assets/sinfinite-intro-female.mp4", Puck: "src/1strun_assets/sinfinite-intro-male.mp4" };
var GEMINI_DEMO_VOICE = "Aoede";
function geminiDemoVid(v) { try { var k = (v === "Puck") ? "Puck" : "Aoede"; return GEMINI_DEMO_VIDS[k]; } catch (e) { return "src/1strun_assets/sinfinite-intro-female.mp4"; } }
function geminiDemoVoice() { try { return (GEMINI_DEMO_VOICE === "Puck") ? "Puck" : "Aoede"; } catch (e) { return "Aoede"; } }
function geminiDemoSetVoice(v) { try { GEMINI_DEMO_VOICE = (v === "Puck") ? "Puck" : "Aoede"; } catch (e) {} }
function geminiDemoOrder() {
  try {
    var row = document.getElementById("geminiDemoRow");
    var bF = document.getElementById("geminiDemoF");
    var bM = document.getElementById("geminiDemoM");
    if (!row || !bF || !bM) return;
    var av = false;
    try { av = (typeof isAvatar === "function") ? !!isAvatar() : !!avatarMode; } catch (eA) {}
    var nF = bF, nM = bM;
    try { if (bF.parentNode && bF.parentNode !== row && bF.parentNode.classList && bF.parentNode.classList.contains("hasHelp")) nF = bF.parentNode; } catch (eW) {}
    try { if (bM.parentNode && bM.parentNode !== row && bM.parentNode.classList && bM.parentNode.classList.contains("hasHelp")) nM = bM.parentNode; } catch (eW2) {}
    if (av) { try { row.insertBefore(nF, nM); } catch (eO) {} }
    else { try { row.insertBefore(nM, nF); } catch (eO2) {} }
  } catch (e) {}
}
function geminiPadPick(name) { try { var vsel = document.getElementById("gemini-voice-select"); if (!vsel) return; var ok = false; try { for (var i = 0; i < vsel.options.length; i++) { if (String(vsel.options[i].value) === String(name)) { ok = true; break; } } } catch (eO) {} if (!ok) return; vsel.value = name; try { vsel.dispatchEvent(new Event("change", { bubbles: true })); } catch (eD) {} } catch (e) {} }
(function () { try { var grid = document.getElementById("geminiPadGrid"); if (!grid || grid.dataset.padWired) return; grid.dataset.padWired = "1"; grid.addEventListener("click", function (ev) { try { var b = ev.target && ev.target.closest ? ev.target.closest(".daw-pad") : null; if (!b || !grid.contains(b)) return; if (b.id === "gemini-try-voice") return; var n = b.getAttribute("data-gvoice"); if (!n) return; if (typeof geminiPadPick === "function") geminiPadPick(n); } catch (e) {} }); var un = document.getElementById("geminiUnlockBtn"); if (un && !un.dataset.flipWired) { un.dataset.flipWired = "1"; un.addEventListener("click", function () { try { if (typeof setFlip === "function") setFlip("geminiFlip", true); } catch (e) {} }); } var bk = document.getElementById("geminiDemoBackBtn"); if (bk && !bk.dataset.flipWired) { bk.dataset.flipWired = "1"; bk.addEventListener("click", function () { try { if (typeof setFlip === "function") setFlip("geminiFlip", false); } catch (e) {} }); } } catch (e) {} })();
var GEMINI_MODEL = "models/gemini-2.5-flash-preview-tts";
var GEMINI_SR = 24000;
var geminiLiveWS = null;
var geminiLiveAbort = false;
var geminiLiveSources = [];
function geminiNameObjGet() { try { var nm = window.name; if (!nm || typeof nm !== "string" || !nm) return {}; if (nm.charAt(0) !== "{") return {}; var o = JSON.parse(nm); if (o && typeof o === "object") return o; } catch (e) {} return {}; }
function geminiNameObjPatch(patch) { try { var cur = {}; try { if (window.name && typeof window.name === "string" && window.name.charAt(0) === "{") { cur = JSON.parse(window.name) || {}; } } catch (e2) { cur = {}; } if (!cur || typeof cur !== "object") cur = {}; for (var k in patch) { try { var v = patch[k]; if (v === null || v === undefined || v === "") delete cur[k]; else cur[k] = v; } catch (e3) {} } try { window.name = JSON.stringify(cur); } catch (e4) {} } catch (e) {} }
function geminiNameGetKey() { try { var o = geminiNameObjGet(); var k = o.sinfinite_gemini_api_key; if (typeof k === "string" && k.trim()) return k.trim(); } catch (e) {} return ""; }
function geminiGetKey() { try { var k = null; try { k = window.localStorage.getItem(GEMINI_KEY_LS); } catch (e1) {} if (typeof k === "string" && k.trim()) return k.trim(); try { k = window.localStorage.getItem(GEMINI_KEY_LS_OLD); } catch (e2) {} if (typeof k === "string" && k.trim()) { var kk = k.trim(); try { window.localStorage.setItem(GEMINI_KEY_LS, kk); } catch (eM) {} try { geminiNameObjPatch({ sinfinite_gemini_api_key: kk }); } catch (eM2) {} return kk; } var nk = ""; try { nk = geminiNameGetKey(); } catch (e3) {} if (nk) { try { window.localStorage.setItem(GEMINI_KEY_LS, nk); } catch (eM3) {} return nk; } } catch (e) {} return ""; }
function geminiSetKey(k) { try { k = String(k || "").trim(); if (!k) return false; var ok = false; try { window.localStorage.setItem(GEMINI_KEY_LS, k); ok = true; } catch (e1) {} try { window.localStorage.setItem(GEMINI_KEY_LS_OLD, k); } catch (e2) {} try { geminiNameObjPatch({ sinfinite_gemini_api_key: k }); ok = true; } catch (e3) {} return ok || !!k; } catch (e) { return false; } }
function geminiClearKey() { try { window.localStorage.removeItem(GEMINI_KEY_LS); } catch (e) {} try { window.localStorage.removeItem(GEMINI_KEY_LS_OLD); } catch (e0) {} try { geminiNameObjPatch({ sinfinite_gemini_api_key: "" }); } catch (eN) {} try { window.localStorage.setItem(GEMINI_ON_LS, "0"); } catch (e2) {} try { geminiNameObjPatch({ sinfinite_gemini_live_on: "0" }); } catch (e3) {} }
function geminiHasKey() { try { return !!geminiGetKey(); } catch (e) { return false; } }
function geminiGetVoice() { try { var v = null; try { v = window.localStorage.getItem(GEMINI_VOICE_LS); } catch (e1) {} if (typeof GEMINI_VOICES !== "undefined" && GEMINI_VOICES.indexOf(v) >= 0) return v; try { var o = geminiNameObjGet(); var nv = o.sinfinite_gemini_voice; if (typeof GEMINI_VOICES !== "undefined" && GEMINI_VOICES.indexOf(nv) >= 0) return nv; } catch (e2) {} } catch (e) {} return "Aoede"; }
function geminiSetVoice(v) { try { if (typeof GEMINI_VOICES !== "undefined" && GEMINI_VOICES.indexOf(v) >= 0) { try { window.localStorage.setItem(GEMINI_VOICE_LS, v); } catch (e1) {} try { geminiNameObjPatch({ sinfinite_gemini_voice: v }); } catch (e2) {} } } catch (e) {} }
function geminiLiveOn() { try { var vv = null; try { vv = window.localStorage.getItem(GEMINI_ON_LS); } catch (e1) {} if (vv === "1") return true; if (vv === "0") return false; try { var o3 = geminiNameObjGet(); if (o3.sinfinite_gemini_live_on === "1") return true; } catch (e2) {} return false; } catch (e) { return false; } }
function geminiSetLiveOn(b) { try { var v = b ? "1" : "0"; try { window.localStorage.setItem(GEMINI_ON_LS, v); } catch (e1) {} try { geminiNameObjPatch({ sinfinite_gemini_live_on: v }); } catch (e2) {} } catch (e) {} }
function geminiShouldUse() { try { if (!geminiLiveOn()) return false; return geminiHasKey(); } catch (e) { return false; } }
function geminiStatus(t) { try { var el = document.getElementById("gemini-key-status"); if (!el) return; if (!t) { el.textContent = ""; return; } el.textContent = t; } catch (e) {} }
function geminiLiveStop() { try { geminiLiveAbort = true; } catch (e) {} try { for (var i = 0; i < geminiLiveSources.length; i++) { try { geminiLiveSources[i].stop(); } catch (eS) {} } } catch (e2) {} try { geminiLiveSources = []; } catch (e3) {} try { if (geminiLiveWS) { var w = geminiLiveWS; geminiLiveWS = null; try { w.close(); } catch (e4) {} } } catch (e5) {} }
function geminiB64ToBytes(b64) { try { var s = String(b64 || "").replace(/\s+/g, ""); if (!s) return null; var bin = window.atob(s); var n = bin.length; var out = new Uint8Array(n); for (var i = 0; i < n; i++) out[i] = bin.charCodeAt(i) & 255; return out; } catch (e) { return null; } }
function geminiPcmBytesToFloat(bytes) { try { var n = Math.floor(bytes.length / 2); if (n <= 0) return null; var out = new Float32Array(n); for (var i = 0; i < n; i++) { var s = bytes[i * 2] | (bytes[i * 2 + 1] << 8); if (s >= 32768) s -= 65536; out[i] = s / 32768; } return out; } catch (e) { return null; } }
function geminiWsUrl(key) { try { return "wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent?key=" + encodeURIComponent(key); } catch (e) { return ""; } }
function geminiWavBlob(pieces, sr) { try { var total = 0, i; for (i = 0; i < pieces.length; i++) total += pieces[i].length; var flat = new Float32Array(Math.max(1, total)); var pos = 0; for (i = 0; i < pieces.length; i++) { flat.set(pieces[i], pos); pos += pieces[i].length; } var n = flat.length; var buf = new ArrayBuffer(44 + n * 2); var dv = new DataView(buf); var ws = function (o, s) { for (var q = 0; q < 4; q++) dv.setUint8(o + q, s.charCodeAt(q)); }; ws(0, "RIFF"); dv.setUint32(4, 36 + n * 2, true); ws(8, "WAVE"); ws(12, "fmt "); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true); dv.setUint32(24, sr, true); dv.setUint32(28, sr * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true); ws(36, "data"); dv.setUint32(40, n * 2, true); for (i = 0; i < n; i++) { var v = Math.round(flat[i] * 32767); if (v > 32767) v = 32767; else if (v < -32768) v = -32768; dv.setInt16(44 + i * 2, v, true); } return new Blob([buf], { type: "audio/wav" }); } catch (e) { return null; } }
function geminiRunSession(promptText, voice, onAudio) { return new Promise(function (resolve) { try { var key = ""; try { key = geminiGetKey(); } catch (eK) { key = ""; } if (!key) { resolve({ fallback: true, reason: "nokey" }); return; } var url = geminiWsUrl(key); if (!url) { resolve({ fallback: true, reason: "nourl" }); return; } var ws = null; try { ws = new WebSocket(url); } catch (eW) { resolve({ fallback: true, reason: "net" }); return; } try { geminiLiveAbort = false; geminiLiveWS = ws; } catch (eA) {} var done = false; var setupDone = false; var turnDone = false; var gotAudio = 0; var finishTimer = null; var firstTimer = null; var overallTimer = null; var finish = function (ok, reason) { if (done) return; done = true; try { if (finishTimer) clearTimeout(finishTimer); } catch (e1) {} try { if (firstTimer) clearTimeout(firstTimer); } catch (e2) {} try { if (overallTimer) clearTimeout(overallTimer); } catch (e3) {} try { if (geminiLiveWS === ws) geminiLiveWS = null; } catch (e4) {} try { ws.close(); } catch (e5) {} if (ok && gotAudio > 0) resolve({ ok: true, chunks: gotAudio }); else resolve({ fallback: true, reason: reason || "empty" }); }; try { overallTimer = setTimeout(function () { finish(false, "timeout"); }, 120000); firstTimer = setTimeout(function () { if (!gotAudio) finish(false, "noaudio"); }, 25000); } catch (eT) {} var sendSetup = function () { try { var m = GEMINI_MODEL; ws.send(JSON.stringify({ setup: { model: m, generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } } } } })); } catch (eS) { finish(false, "net"); } }; var sendPrompt = function () { try { ws.send(JSON.stringify({ clientContent: { turns: [{ role: "user", parts: [{ text: String(promptText).slice(0, 4000) }] }], turnComplete: true } })); } catch (eP) { finish(false, "net"); } }; ws.onopen = function () { try { sendSetup(); } catch (e) { finish(false, "net"); } }; ws.onerror = function () { try { if (geminiLiveAbort) { finish(false, "stopped"); return; } if (!gotAudio && !setupDone) { try { geminiStatus("WebSocket rejected key — use a standard AIza... Gemini API key (falling back to local voice)."); } catch (eS5) {} finish(false, "auth"); return; } if (!gotAudio && !turnDone) finish(false, "net"); } catch (e) {} }; ws.onclose = function (ev) { try { if (!done) { try { if (geminiLiveAbort) { finish(false, "stopped"); return; } } catch (eA2) {} var cc = 0; try { cc = ev && ev.code; } catch (eCC) { cc = 0; } if (gotAudio > 0 && turnDone) finish(true); else if (cc === 1008 || cc === 1007 || (!setupDone && !gotAudio)) { try { geminiStatus("WebSocket rejected key — use a standard AIza... Gemini API key (falling back to local voice)."); } catch (eS6) {} finish(false, "auth"); } else finish(false, "net"); } } catch (e) {} }; ws.onmessage = function (ev) { try { var raw = ev.data; var go = function (t) { try { var msg = null; try { msg = JSON.parse(t); } catch (eJ) { return; } if (!msg) return; if (msg.setupComplete) { try { setupDone = true; sendPrompt(); } catch (eS2) {} return; } var sc = msg.serverContent || null; if (sc) { var mt = sc.modelTurn || null; var parts = (mt && mt.parts) || null; if (parts && parts.length) { for (var i = 0; i < parts.length; i++) { var pid = null; try { pid = parts[i] && parts[i].inlineData; } catch (eI) { pid = null; } if (pid && pid.data) { var mm = ""; try { mm = String(pid.mimeType || "audio/pcm"); } catch (eM) { mm = "audio/pcm"; } if (mm.indexOf("audio") >= 0) { gotAudio++; try { if (firstTimer) { clearTimeout(firstTimer); firstTimer = null; } } catch (eF) {} try { onAudio(pid.data); } catch (eA3) {} } } } } if (sc.turnComplete === true || sc.generationComplete === true) { turnDone = true; try { if (finishTimer) clearTimeout(finishTimer); } catch (eF2) {} try { finishTimer = setTimeout(function () { finish(true); }, 600); } catch (eF3) { finish(true); } } } if (msg.error) { var code = 0; try { code = msg.error.code || 0; } catch (eC) {} if (code === 429) { try { geminiStatus("Gemini busy (429) — built-in voice used instead."); } catch (eS3) {} finish(false, "busy"); return; } if (code === 401 || code === 403 || code === 400) { try { geminiStatus("Gemini key rejected — built-in voice used. Check the key."); } catch (eS4) {} finish(false, "auth"); return; } } } catch (eGo) {} }; if (raw && typeof raw.text === "function") { try { raw.text().then(go, function () {}); } catch (eT) {} } else { try { var tt = ""; if (typeof raw === "string") tt = raw; else if (raw instanceof ArrayBuffer) { try { tt = new TextDecoder().decode(raw); } catch (eD) { tt = ""; } } else { try { tt = String(raw); } catch (eS9) { tt = ""; } } if (tt) go(tt); } catch (eG) {} } } catch (e) {} }; } catch (e) { try { resolve({ fallback: true, reason: "err" }); } catch (e2) {} } }); }
function speakWithGeminiLive(promptText, audioCtx, analyserNode, mediaStreamDest) { return new Promise(function (resolve) { try { var use = false; try { use = geminiShouldUse(); } catch (eU) { use = false; } if (!use) { resolve({ fallback: true, reason: "off" }); return; } var ctx = audioCtx || null; try { if (!ctx && typeof ensureGraph === "function") { ensureGraph(); } } catch (eG) {} try { if (!ctx && typeof actx !== "undefined" && actx) ctx = actx; } catch (eA) {} if (!ctx) { resolve({ fallback: true, reason: "noctx" }); return; } try { if (ctx.state === "suspended") ctx.resume(); } catch (eR) {} var an = analyserNode || null; try { if (!an && typeof analyser !== "undefined" && analyser) an = analyser; } catch (eN) {} var md = mediaStreamDest || null; try { if (!md && typeof mediaDest !== "undefined" && mediaDest) md = mediaDest; } catch (eM) {} var gain = null; try { gain = ctx.createGain(); gain.gain.value = 0.5; try { gain.channelCount = 2; gain.channelCountMode = "explicit"; gain.channelInterpretation = "speakers"; } catch (eUp) {} gain.connect(ctx.destination); if (an) { try { gain.connect(an); } catch (e1) {} } if (md) { try { gain.connect(md); } catch (e2) {} try { if (typeof splitNode !== "undefined" && splitNode) gain.connect(splitNode); } catch (eSp) {} } } catch (eC) { resolve({ fallback: true, reason: "graph" }); return; } var nextStart = 0; try { nextStart = ctx.currentTime + 0.06; } catch (eT) { nextStart = 0; } var started = 0; var voice = "Aoede"; try { voice = geminiGetVoice(); } catch (eV) {} var text = String(promptText || "").slice(0, 4000); if (!text) { resolve({ fallback: true, reason: "empty" }); return; } var playPieces = function (pieces, sr) { try { var rate = sr || GEMINI_SR; var i; for (i = 0; i < pieces.length; i++) { try { var fl = pieces[i]; if (!fl || !fl.length) continue; var buf = null; try { buf = ctx.createBuffer(1, fl.length, rate); } catch (eB) { continue; } try { buf.getChannelData(0).set(fl); } catch (eS) { continue; } var src = null; try { src = ctx.createBufferSource(); src.buffer = buf; src.connect(gain); } catch (eO) { continue; } try { if (nextStart < ctx.currentTime) nextStart = ctx.currentTime; } catch (eN2) {} try { src.start(nextStart); } catch (eSt) { try { src.start(); nextStart = ctx.currentTime; } catch (eSt2) { continue; } } try { nextStart += buf.duration; started++; } catch (eD) {} try { geminiLiveSources.push(src); src.onended = function () { try { var k = geminiLiveSources.indexOf(src); if (k >= 0) geminiLiveSources.splice(k, 1); } catch (eK2) {} }; } catch (eP2) {} } catch (eI) {} } if (!started) { try { gain.disconnect(); } catch (eD2) {} resolve({ fallback: true, reason: "empty" }); return; } try { geminiStatus("Gemini Voice (" + voice + ")"); } catch (eS6) {} var tail = 0; try { tail = Math.max(0, nextStart - ctx.currentTime); } catch (eTl) { tail = 0; } setTimeout(function () { try { try { gain.disconnect(); } catch (eD3) {} resolve({ ok: true, played: started }); } catch (eF) { try { resolve({ ok: true, played: started }); } catch (e2) {} } }, Math.min(120000, Math.max(300, tail * 1000 + 250))); } catch (e) { try { gain.disconnect(); } catch (eD4) {} resolve({ fallback: true, reason: "play" }); } }; var doLive = function () { try { geminiRunSession(text, voice, function (b64) { try { var bytes = geminiB64ToBytes(b64); if (!bytes || !bytes.length) return; var fl = geminiPcmBytesToFloat(bytes); if (!fl || !fl.length) return; var buf = null; try { buf = ctx.createBuffer(1, fl.length, GEMINI_SR); } catch (eB2) { return; } try { buf.getChannelData(0).set(fl); } catch (eS2) { return; } var src = null; try { src = ctx.createBufferSource(); src.buffer = buf; src.connect(gain); } catch (eO2) { return; } try { if (nextStart < ctx.currentTime) nextStart = ctx.currentTime; } catch (eN3) {} try { src.start(nextStart); } catch (eSt3) { try { src.start(); nextStart = ctx.currentTime; } catch (eSt4) { return; } } try { nextStart += buf.duration; started++; } catch (eD5) {} try { geminiLiveSources.push(src); src.onended = function () { try { var k = geminiLiveSources.indexOf(src); if (k >= 0) geminiLiveSources.splice(k, 1); } catch (eK3) {} }; } catch (eP3) {} } catch (eCb) {} }).then(function (r) { try { if (!r || r.fallback || !started) { try { gain.disconnect(); } catch (eD6) {} resolve({ fallback: true, reason: (r && r.reason) || "empty" }); return; } try { geminiStatus("Gemini Voice (" + voice + ")"); } catch (eS7) {} var tail2 = 0; try { tail2 = Math.max(0, nextStart - ctx.currentTime); } catch (eT2) { tail2 = 0; } setTimeout(function () { try { try { gain.disconnect(); } catch (eD7) {} resolve({ ok: true, played: started }); } catch (eF2) { try { resolve({ ok: true, played: started }); } catch (e22) {} } }, Math.min(120000, Math.max(300, tail2 * 1000 + 250))); } catch (eH) { try { gain.disconnect(); } catch (eD8) {} resolve({ fallback: true, reason: "done" }); } }, function (eJ) { try { gain.disconnect(); } catch (eD9) {} resolve({ fallback: true, reason: "net" }); }); } catch (eL) { try { gain.disconnect(); } catch (eDA) {} resolve({ fallback: true, reason: "live" }); } }; try { if (typeof geminiRestSynth === "function") { geminiRestSynth(text, voice).then(function (rr) { try { if (rr && rr.ok && rr.pieces && rr.pieces.length) { playPieces(rr.pieces, rr.sr || GEMINI_SR); return; } doLive(); } catch (eR2) { doLive(); } }, function () { doLive(); }); } else { doLive(); } } catch (eR3) { doLive(); } } catch (e) { try { resolve({ fallback: true, reason: "err" }); } catch (e2) {} } }); }

function geminiSynthBlob(promptText, voiceName) { return new Promise(function (resolve) { try { var use = false; try { use = geminiShouldUse(); } catch (eU) {} if (!use) { resolve(null); return; } var voice = voiceName || "Aoede"; try { if (GEMINI_VOICES.indexOf(voice) < 0) voice = geminiGetVoice(); } catch (eV) { voice = "Aoede"; } var txt = String(promptText || "").slice(0, 4000); var fromRest = function (next) { try { if (typeof geminiRestSynth !== "function") { next(); return; } geminiRestSynth(txt, voice).then(function (rr) { try { if (rr && rr.ok && rr.pieces && rr.pieces.length) { var blob = null; try { blob = geminiWavBlob(rr.pieces, rr.sr || GEMINI_SR); } catch (eW) { blob = null; } if (blob) { resolve(blob); return; } } next(); } catch (eN) { next(); } }, function () { next(); }); } catch (eF) { next(); } }; var fromLive = function () { try { var pieces = []; geminiRunSession(txt, voice, function (b64) { try { var bytes = geminiB64ToBytes(b64); if (!bytes) return; var fl = geminiPcmBytesToFloat(bytes); if (fl && fl.length) pieces.push(fl); } catch (e) {} }).then(function (r) { try { if (!r || r.fallback || !pieces.length) { resolve(null); return; } var blob = geminiWavBlob(pieces, GEMINI_SR); resolve(blob); } catch (e) { resolve(null); } }, function (e) { try { resolve(null); } catch (e2) {} }); } catch (e) { try { resolve(null); } catch (e2) {} } }; fromRest(fromLive); } catch (e) { try { resolve(null); } catch (e2) {} } }); }

function geminiChatSpeak(clean, entry, fileBase) { return new Promise(function (resolve) { try { var use = false; try { use = geminiShouldUse(); } catch (eU) {} if (!use) { resolve({ fallback: true }); return; } var text = String(clean || "").slice(0, 900); if (!text) { resolve({ fallback: true }); return; } try { if (typeof ensureGraph === "function") ensureGraph(); } catch (eG) {} try { if (typeof actx !== "undefined" && actx && actx.state === "suspended") actx.resume(); } catch (eR) {} var actxOk = false; try { actxOk = (typeof actx !== "undefined" && !!actx); } catch (eA) {} if (!actxOk) { resolve({ fallback: true }); return; } try { if (typeof song !== "undefined" && song && !song.paused) song.pause(); } catch (eP) {} try { lipEnv = 0; lipCeil = 0.25; } catch (eL) {} try { visemeSchedule = null; } catch (eV) {} try { pendingVisemeSchedule = null; } catch (eV2) {} try { pendingVisemeText = null; } catch (eV3) {} var voice = "Aoede"; try { voice = geminiGetVoice(); } catch (eV0) {} var base = String(fileBase || "youmake_si_voice").replace(/\.(webm|mp4)$/i, ""); var silURI = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA"; var startSilence = function () { try { if (typeof chatEl !== "undefined" && chatEl) { chatEl.loop = true; chatEl.src = silURI; chatEl.load(); var pp = chatEl.play(); if (pp && pp.catch) pp.catch(function () {}); } } catch (eS) {} }; var cleanupSilence = function () { try { if (typeof chatEl !== "undefined" && chatEl) { try { chatEl.pause(); } catch (e1) {} try { chatEl.loop = false; } catch (e2) {} try { chatEl.removeAttribute("src"); chatEl.load(); } catch (e3) {} } } catch (e) {} }; var take = null; var takeError = null; var finished = false; var stopTake = function (cb) { try { if (!take || !take.rec) { cb(null); return; } var rec = take.rec; if (rec.state !== "recording") { cb(take); return; } var to = setTimeout(function () { cb(take); }, 2500); try { rec.onstop = function () { try { clearTimeout(to); } catch (eC) {} cb(take); }; } catch (eO) {} try { rec.requestData(); } catch (eR3) {} try { rec.stop(); } catch (eS2) { try { clearTimeout(to); } catch (eC2) {} cb(take); } } catch (e) { try { cb(take); } catch (e2) {} } }; var finishTake = function () { if (finished) return; finished = true; try { cleanupSilence(); } catch (eC7) {} try { visemeSchedule = null; } catch (eV4) {} stopTake(function (tk) { try { var blob = null, ext = "webm"; if (tk && tk.chunks && tk.chunks.length) { try { var mt = (tk.rec && tk.rec.mimeType) || ""; ext = (/mp4/i.test(mt)) ? "mp4" : "webm"; blob = new Blob(tk.chunks, { type: (ext === "mp4") ? "video/mp4" : "video/webm" }); } catch (eB) { blob = null; } } try { if (tk && tk.vtracks) { for (var svi = 0; svi < tk.vtracks.length; svi++) { try { tk.vtracks[svi].stop(); } catch (eVs) {} } } } catch (eSv) {} var takes = null; try { var _gv = "gemini-" + String(voice || "Aoede").toLowerCase(); try { if (typeof getActiveVoiceSlug === "function") _gv = getActiveVoiceSlug(_gv); } catch (eGV2) {} takes = addReplyTakes(entry, base, _gv); } catch (eA3) {} var err0 = takeError; if (!blob && !err0) err0 = "the recorder captured nothing"; try { if (takes) takes.ready(blob, ext, err0); } catch (eR5) {} try { if (typeof EXPORT_BLEND !== "undefined") EXPORT_BLEND = false; } catch (eE) {} resolve({ ok: true, blob: blob, ext: ext, takeError: err0 }); } catch (e) { try { resolve({ fallback: true }); } catch (e2) {} } }); }; var liveTake = function () { try { take = null; takeError = null; try { if (typeof startChatTake === "function") { take = startChatTake(); if (take && take.error) { takeError = take.error; take = null; } } } catch (eT2) { take = null; } try { if (take && take.rec) take.rec.start(1000); } catch (eR22) { take = null; takeError = takeError || "the recorder would not start"; } startSilence(); var t0 = 0; try { t0 = performance.now(); } catch (eT0) {} var overallTo = setTimeout(function () { try { geminiLiveStop(); } catch (eS3) {} }, 120000); speakWithGeminiLive(text, actx, analyser, mediaDest).then(function (lr) { try { try { clearTimeout(overallTo); } catch (eC3) {} if (!lr || lr.fallback) { try { cleanupSilence(); } catch (eC4) {} stopTake(function () { try { resolve({ fallback: true }); } catch (eR4) {} }); return; } try { t0 = performance.now(); } catch (eT3) {} var tailIv = setInterval(function () { try { try { if (typeof analyser !== "undefined" && analyser && typeof td !== "undefined" && td) { analyser.getByteTimeDomainData(td); var pk = 0; for (var q = 0; q < td.length; q += 7) { var vv = Math.abs(td[q] - 128) / 128; if (vv > pk) pk = vv; } if (pk > 0.03) { try { t0 = performance.now(); } catch (eT2b) {} } } } catch (ePk) {} var el = 0; try { el = performance.now() - t0; } catch (eEl) { el = 9999; } if (el > 900) { try { clearInterval(tailIv); } catch (eC5) {} finishTake(); } } catch (e) {} }, 150); setTimeout(function () { try { clearInterval(tailIv); } catch (eC6) {} if (!finished) finishTake(); }, 60000); } catch (e) { try { cleanupSilence(); } catch (eC8) {} try { resolve({ fallback: true }); } catch (e2) {} } }, function (eJ) { try { clearTimeout(overallTo); } catch (eC9) {} try { cleanupSilence(); } catch (eC0) {} stopTake(function () { try { resolve({ fallback: true }); } catch (e2) {} }); }); } catch (e) { try { resolve({ fallback: true }); } catch (e2) {} } }; var restTake = function (pieces, sr) { try { var rate = sr || GEMINI_SR; var total = 0, i; for (i = 0; i < pieces.length; i++) total += pieces[i].length; if (!total) { liveTake(); return; } var buf = null; try { buf = actx.createBuffer(1, total, rate); } catch (eB0) { liveTake(); return; } try { var chd = buf.getChannelData(0); var pos = 0; for (i = 0; i < pieces.length; i++) { chd.set(pieces[i], pos); pos += pieces[i].length; } } catch (eCpy) { liveTake(); return; } var gain = null; try { gain = actx.createGain(); gain.gain.value = 0.5; try { gain.channelCount = 2; gain.channelCountMode = "explicit"; gain.channelInterpretation = "speakers"; } catch (eUp) {} gain.connect(actx.destination); try { gain.connect(analyser); } catch (eG1) {} try { gain.connect(mediaDest); } catch (eG2) {} try { if (typeof splitNode !== "undefined" && splitNode) gain.connect(splitNode); } catch (eSp2) {} } catch (eG0) { liveTake(); return; } var src = null; try { src = actx.createBufferSource(); src.buffer = buf; src.connect(gain); } catch (eO0) { liveTake(); return; } startSilence(); take = null; takeError = null; try { if (typeof startChatTake === "function") { take = startChatTake(); if (take && take.error) { takeError = take.error; take = null; } } } catch (eT) { take = null; } try { if (take && take.rec) take.rec.start(100); } catch (eR2) { take = null; takeError = takeError || "the recorder would not start"; } var safetyMs = 30000; try { safetyMs = Math.min(180000, Math.max(8000, (buf.duration + 2) * 1000)); } catch (eSf) {} var safety = setTimeout(function () { finishTake(); }, safetyMs); try { geminiLiveSources.push(src); } catch (ePu) {} try { src.onended = function () { try { var k = geminiLiveSources.indexOf(src); if (k >= 0) geminiLiveSources.splice(k, 1); } catch (eK2) {} setTimeout(function () { try { clearTimeout(safety); } catch (eCs) {} finishTake(); }, 400); }; } catch (eOe) {} setTimeout(function () { try { src.start(0); } catch (eSt) { try { clearTimeout(safety); } catch (eCt) {} finishTake(); } }, 150); try { geminiStatus("Gemini Voice (" + voice + ")"); } catch (eS6) {} } catch (e) { liveTake(); } }; try { if (typeof geminiRestSynth === "function") { geminiRestSynth(text, voice).then(function (rr) { try { if (rr && rr.ok && rr.pieces && rr.pieces.length) { restTake(rr.pieces, rr.sr || GEMINI_SR); return; } liveTake(); } catch (eR9) { liveTake(); } }, function () { liveTake(); }); } else { liveTake(); } } catch (eK) { liveTake(); } } catch (e) { try { resolve({ fallback: true }); } catch (e2) {} } }); }
function geminiRenderLiveState() { try { var el = document.getElementById("gemini-live-state"); if (!el) return; var active = false; try { active = (typeof geminiHasKey === "function") && geminiHasKey() && (typeof geminiLiveOn === "function") && geminiLiveOn(); } catch (eG) {} el.textContent = active ? "\uD83D\uDFE2 On" : "\u26AA Off"; try { el.setAttribute("aria-label", active ? "Gemini Live on" : "Gemini Live off"); } catch (eAL) {} } catch (e) {} }
var geminiReturnChat = false;
var geminiSaveBusy = false;
function geminiVerifySave(key) { try {
var k = ""; try { k = String(key || "").trim(); } catch (eK0) { k = ""; }
if (!k || /\s/.test(k)) { try { geminiStatus("Please paste a valid API key (no spaces)."); } catch (eF0) {} return; }
if (geminiSaveBusy) return; geminiSaveBusy = true;
var btn = null; try { btn = document.getElementById("save-gemini-key"); } catch (eB) {}
var oldT = "Save"; try { if (btn) { oldT = btn.textContent; btn.textContent = "Checking..."; btn.disabled = true; } } catch (eD) {}
var settle = function (ok) { try { geminiSaveBusy = false; } catch (eB2) {} try { if (btn) { btn.textContent = ok ? "Saved ✓" : oldT; btn.disabled = false; } } catch (eR) {} if (ok) { try { setTimeout(function () { try { if (btn && !geminiSaveBusy) btn.textContent = "Save"; } catch (eT2) {} }, 2500); } catch (eT) {} } };
var fail = function (m) { try { settle(false); } catch (eS0) {} try { geminiStatus(m); } catch (eF2) {} };
var ctrl = null; try { ctrl = new AbortController(); } catch (eA) { ctrl = null; }
var to = 0; try { to = setTimeout(function () { try { if (ctrl) ctrl.abort(); } catch (eX) {} }, 20000); } catch (eT3) {}
var opts = { headers: { "x-goog-api-key": k } }; try { if (ctrl) opts.signal = ctrl.signal; } catch (eS2) {}
fetch("https://generativelanguage.googleapis.com/v1beta/models", opts).then(function (res) { try { clearTimeout(to); } catch (eC) {} if (res && res.ok) {
try { if (geminiSetKey(k)) {
try { var ii = document.getElementById("gemini-key-input"); if (ii) ii.value = ""; } catch (eI2) {}
try { geminiSetLiveOn(true); } catch (eL) {}
try { if (typeof geminiRenderLiveState === "function") geminiRenderLiveState(); } catch (eL2) {}
try { var vs = document.getElementById("gemini-voice-select"); if (vs) vs.value = geminiGetVoice(); } catch (eV) {}
try { if (typeof geminiSampleLabel === "function") geminiSampleLabel(); } catch (eSL) {}
try { var ip2 = document.getElementById("gemini-key-input"); if (ip2) ip2.placeholder = "**** (Saved in browser)"; } catch (eP2) {}
try { if (typeof syncGeminiMenu === "function") syncGeminiMenu(); } catch (eM) {}
settle(true);
try { geminiStatus("Key verified & saved!"); } catch (eS8) {}
var back = false; try { back = !!geminiReturnChat; geminiReturnChat = false; } catch (eRC) { back = false; }
if (back) { try { if (typeof showPanel === "function") showPanel("chat"); } catch (eSP) {} }
} else fail("Could not save the key in this browser."); } catch (eK) { fail("Could not save the key in this browser."); } } else fail("Key rejected by Google — double-check that you copied the full key from Google AI Studio."); }, function () { try { clearTimeout(to); } catch (eC2) {} fail("Key rejected by Google — double-check that you copied the full key from Google AI Studio."); });
} catch (e) { try { geminiSaveBusy = false; } catch (eB3) {} } }
function geminiWireUI() { try { var inp = document.getElementById("gemini-key-input"); var save = document.getElementById("save-gemini-key"); var clearB = document.getElementById("clear-gemini-key"); var vsel = document.getElementById("gemini-voice-select"); var refresh = function () { try { var has = geminiHasKey(); var on = geminiLiveOn(); if (has && !on) { try { geminiSetLiveOn(true); on = true; } catch (eLO) {} } try { if (typeof geminiRenderLiveState === "function") geminiRenderLiveState(); } catch (eLT) {} if (vsel) vsel.value = geminiGetVoice(); try { if (typeof geminiSampleLabel === "function") geminiSampleLabel(); } catch (eSL) {} try { if (inp) inp.placeholder = has ? "**** (Saved in browser)" : "Paste your free-tier API key here..."; } catch (ePH) {} if (!has) geminiStatus("No Gemini key saved — built-in voices in use."); else if (on) geminiStatus("Gemini Live voice on — key saved in this browser."); else geminiStatus("Key saved. Toggle on to use Gemini Live."); try { if (typeof syncGeminiMenu === "function") syncGeminiMenu(); } catch (eM) {} } catch (e) {} }; if (vsel) vsel.addEventListener("change", function () { try { geminiSetVoice(vsel.value); refresh(); } catch (e) {} }); if (save) save.addEventListener("click", function () { try { var v = ""; try { v = (inp && inp.value ? inp.value : "").trim(); } catch (eI) { v = ""; } if (typeof geminiVerifySave === "function") geminiVerifySave(v); } catch (e) {} }); if (window.visualViewport && !window.__gemKeyVvWired) { window.__gemKeyVvWired = true; try { window.visualViewport.addEventListener("resize", function () { try { var qi = document.getElementById("gemini-key-input"); if (qi && document.activeElement === qi) { try { gemKeyNudgeN = 0; } catch (eRN) {} try { clearTimeout(gemKeyNudgeT); } catch (eRC) {} gemKeyNudgeT = setTimeout(geminiKeyAboveKeyboard, 120); } } catch (e) {} }); } catch (eV) {} } if (inp && !inp.dataset.kbWired) { inp.dataset.kbWired = "1"; inp.addEventListener("focus", function () { try { gemKeyNudgeN = 0; try { clearTimeout(gemKeyNudgeT); } catch (eFC) {} gemKeyNudgeT = setTimeout(geminiKeyAboveKeyboard, 350); } catch (e) {} }); inp.addEventListener("blur", function () { try { clearTimeout(gemKeyNudgeT); } catch (eBC) {} try { setTimeout(function () { try { var ba = document.activeElement; var ci = document.getElementById("chatInput"); var ki = document.getElementById("gemini-key-input"); if (ba !== ci && ba !== ki) document.documentElement.style.removeProperty("--kbH"); } catch (e) {} }, 60); } catch (eV2) {} }); } if (inp && !inp.dataset.enterWired) { inp.dataset.enterWired = "1"; inp.addEventListener("keydown", function (ev) { try { if (ev && (ev.key === "Enter" || ev.keyCode === 13)) { try { ev.preventDefault(); } catch (eP2) {} var sv = document.getElementById("save-gemini-key"); if (sv) sv.click(); } } catch (eE) {} }); } if (clearB) clearB.addEventListener("click", function () { try { geminiClearKey(); try { if (inp) inp.value = ""; } catch (eI2) {} refresh(); } catch (e) {} }); refresh(); } catch (e) {} }
try { geminiWireUI(); } catch (e) {}
var GEMINI_VOICE_SAMPLES = { aoede: "src/beta_assets/audio/gemini-aoede.mp3", leda: "src/beta_assets/audio/gemini-leda.mp3", zephyr: "src/beta_assets/audio/gemini-zephyr.mp3", kore: "src/beta_assets/audio/gemini-kore.mp3", puck: "src/beta_assets/audio/gemini-puck.mp3", charon: "src/beta_assets/audio/gemini-charon.mp3", fenrir: "src/beta_assets/audio/gemini-fenrir.mp3" };
var geminiSamplePlaying = "";
function geminiSampleLabel() { try { var v = "Aoede"; try { v = (typeof geminiGetVoice === "function") ? geminiGetVoice() : "Aoede"; } catch (eV) {} var sub = document.getElementById("gemini-try-sub"); if (sub) sub.textContent = ((typeof geminiSamplePlaying !== "undefined") && geminiSamplePlaying ? "\u23F9 " : "") + v; try { var grid = document.getElementById("geminiPadGrid"); if (grid) { var pads = grid.querySelectorAll(".daw-pad[data-gvoice]"); for (var i = 0; i < pads.length; i++) { try { var on = String(pads[i].getAttribute("data-gvoice") || "") === String(v); pads[i].classList.toggle("lit", on); pads[i].setAttribute("aria-pressed", on ? "true" : "false"); } catch (eP) {} } } } catch (eG) {} } catch (e) {} }
function geminiSampleStop(silent) { try { var a = null; try { a = geminiSampleEl || document.getElementById("geminiSampleAudio"); } catch (eA) {} if (a) { try { a.pause(); } catch (eP) {} try { a.removeAttribute("src"); a.load(); } catch (eL) {} } } catch (e) {} geminiSamplePlaying = ""; try { if (!silent && typeof geminiSampleLabel === "function") geminiSampleLabel(); } catch (eL2) {} }
function geminiSamplePlay(name) { try { var v = String(name || ""); try { if (!v && typeof geminiGetVoice === "function") v = geminiGetVoice(); } catch (eV) {} if (!v) v = "Aoede"; var key = String(v).toLowerCase(); var url = ""; try { url = (typeof GEMINI_VOICE_SAMPLES !== "undefined") ? GEMINI_VOICE_SAMPLES[key] : ""; } catch (eU) {} if (!url) return; if (geminiSamplePlaying && geminiSamplePlaying.toLowerCase() === key) { geminiSampleStop(); return; } try { if (typeof ensureGraph === "function") ensureGraph(); } catch (eG) {} try { if (typeof actx !== "undefined" && actx && actx.state === "suspended") actx.resume(); } catch (eR) {} try { if (typeof song !== "undefined" && song && !song.paused) song.pause(); } catch (eS) {} try { geminiSampleStop(true); } catch (eST) {} var a = null; try { a = geminiSampleEl || document.getElementById("geminiSampleAudio"); if (!a) a = document.getElementById("geminiSampleAudio"); } catch (eA2) {} if (!a) return; try { a.src = url; a.load(); var pr = a.play(); if (pr && pr.catch) pr.catch(function () { try { geminiSamplePlaying = ""; geminiSampleLabel(); } catch (ePC) {} }); } catch (eP2) { try { geminiSamplePlaying = ""; geminiSampleLabel(); } catch (eL3) {} return; } geminiSamplePlaying = v; geminiSampleLabel(); } catch (e) {} }
function geminiWireSamples() { try { var btn = document.getElementById("gemini-try-voice"); var vsel = document.getElementById("gemini-voice-select"); if (vsel && !vsel.dataset.sampleWired) { vsel.dataset.sampleWired = "1"; vsel.addEventListener("change", function () { try { try { if (typeof geminiSamplePlaying !== "undefined" && geminiSamplePlaying && typeof geminiGetVoice === "function" && String(geminiSamplePlaying).toLowerCase() !== String(geminiGetVoice()).toLowerCase()) geminiSampleStop(true); } catch (eSW) {} if (typeof geminiSampleLabel === "function") geminiSampleLabel(); } catch (e) {} }); } if (btn && !btn.dataset.sampleWired) { btn.dataset.sampleWired = "1"; btn.addEventListener("click", function () { try { var v = "Aoede"; try { var _vs = document.getElementById("gemini-voice-select"); if (_vs && _vs.value) v = _vs.value; } catch (eV) {} try { if (typeof geminiSamplePlaying !== "undefined" && geminiSamplePlaying && String(geminiSamplePlaying).toLowerCase() === String(v).toLowerCase()) { geminiSampleStop(); return; } } catch (eS) {} geminiSamplePlay(v); } catch (e) {} }); } try { var a2 = geminiSampleEl || document.getElementById("geminiSampleAudio"); if (a2 && !a2.dataset.sampleWired) { a2.dataset.sampleWired = "1"; a2.addEventListener("ended", function () { try { geminiSampleStop(); } catch (e) {} }); a2.addEventListener("pause", function () { try { if (geminiSamplePlaying && a2.ended) geminiSampleStop(); } catch (e) {} }); } } catch (eA3) {} geminiSampleLabel(); } catch (e) {} }
try { geminiWireSamples(); } catch (e) {}
var GEMINI_MENU_PREFIX = "gemini-";
function geminiMenuVoice(v) { try { var s2 = String(v || "").toLowerCase(); if (s2.indexOf(GEMINI_MENU_PREFIX) !== 0) return null; var raw = s2.slice(7); var name = raw.charAt(0).toUpperCase() + raw.slice(1); if (typeof GEMINI_VOICES !== "undefined" && GEMINI_VOICES.indexOf(name) >= 0) return name; } catch (e) {} return null; }
function voiceFileSlug(s) { try { var r = String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""); return r; } catch (e) { return ""; } }
function getActiveVoiceSlug(overrideVoice) { try { var v = overrideVoice || ""; if (!v) { try { v = (typeof chatVoice === "function") ? chatVoice() : ""; } catch (e) {} } if (!v) { try { var _av = document.getElementById("aiVoiceEl"); if (_av && _av.value) v = _av.value; } catch (e2) {} } if (!v) { try { var _cv = document.getElementById("chatVoiceEl"); if (_cv && _cv.value) v = _cv.value; } catch (e3) {} } var g = null; try { g = (typeof geminiMenuVoice === "function") ? geminiMenuVoice(v) : null; } catch (e4) {} if (g) { var gs = "gemini-" + String(g).toLowerCase().replace(/[^a-z0-9]+/g, "-"); gs = gs.replace(/^-+|-+$/g, ""); if (gs && gs !== "gemini-") return gs; return "gemini-aoede"; } try { var on = false; try { on = (typeof geminiShouldUse === "function") && geminiShouldUse(); } catch (eU) {} if (on) { var gv = "Aoede"; try { gv = (typeof geminiGetVoice === "function") ? geminiGetVoice() : "Aoede"; } catch (eV) {} var gs2 = "gemini-" + String(gv).toLowerCase().replace(/[^a-z0-9]+/g, "-"); gs2 = gs2.replace(/^-+|-+$/g, ""); if (gs2 && gs2 !== "gemini-") return gs2; } } catch (e5) {} var out = String(v || "heart").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""); if (!out) out = "heart"; return out; } catch (e) { return "heart"; } }
var GEMINI_MENU_DEFS = [["gemini-aoede", "Gemini · Aoede · girl (BYOK)"], ["gemini-leda", "Gemini · Leda · girl (BYOK)"], ["gemini-zephyr", "Gemini · Zephyr · girl (BYOK)"], ["gemini-kore", "Gemini · Kore · girl (BYOK)"], ["gemini-puck", "Gemini · Puck · guy (BYOK)"], ["gemini-charon", "Gemini · Charon · guy (BYOK)"], ["gemini-fenrir", "Gemini · Fenrir · guy (BYOK)"]];
function ensureGeminiOptions() { try { var ids = ["chatVoiceEl", "aiVoiceEl"]; var defs = []; try { defs = GEMINI_MENU_DEFS || []; } catch (eD) { defs = []; } if (!defs || !defs.length) return; for (var ii = 0; ii < ids.length; ii++) { var sel = null; try { sel = document.getElementById(ids[ii]); } catch (eS) { sel = null; } if (!sel) continue; var have = {}; var firstSysIdx = -1; var i, o; for (i = 0; i < sel.options.length; i++) { try { o = sel.options[i]; have[String(o.value)] = true; if (firstSysIdx < 0 && (typeof isSystemVoice === "function") && isSystemVoice(o.value)) firstSysIdx = i; } catch (eO) {} } var insertAt = (firstSysIdx >= 0 ? firstSysIdx : sel.options.length); for (var d = 0; d < defs.length; d++) { var val = defs[d][0], label = defs[d][1]; if (have[val]) { for (i = 0; i < sel.options.length; i++) { try { if (String(sel.options[i].value) === val) { sel.options[i].hidden = false; sel.options[i].disabled = false; break; } } catch (eF) {} } continue; } var opt = null; try { opt = document.createElement("option"); opt.value = val; opt.textContent = label; opt.hidden = false; opt.disabled = false; } catch (eC) { continue; } try { if (insertAt <= sel.options.length - 1) sel.insertBefore(opt, sel.options[insertAt]); else sel.appendChild(opt); insertAt++; } catch (eA) { try { sel.appendChild(opt); } catch (eA2) {} } have[val] = true; } for (i = 0; i < sel.options.length; i++) { try { o = sel.options[i]; if ((typeof geminiMenuVoice === "function") && geminiMenuVoice(o.value) !== null) { o.hidden = false; o.disabled = false; } } catch (eU) {} } try { var wantOrder = []; try { for (var od = 0; od < defs.length; od++) wantOrder.push(defs[od][0]); } catch (eWO) {} var curVals = []; for (i = 0; i < sel.options.length; i++) { try { curVals.push(String(sel.options[i].value)); } catch (eCV) {} } var needOrder = false; try { var lastIdx = -1; for (var w = 0; w < wantOrder.length; w++) { var ix = curVals.indexOf(wantOrder[w]); if (ix < 0) { needOrder = false; break; } if (ix < lastIdx) { needOrder = true; break; } lastIdx = ix; } } catch (eNO) { needOrder = false; } if (needOrder) { var refNode = null; try { for (i = 0; i < sel.options.length; i++) { try { if ((typeof isSystemVoice === "function") && isSystemVoice(sel.options[i].value)) { refNode = sel.options[i]; break; } } catch (eRN) {} } } catch (eRF) { refNode = null; } for (w = 0; w < wantOrder.length; w++) { try { for (i = 0; i < sel.options.length; i++) { try { if (String(sel.options[i].value) === wantOrder[w]) { var nd = sel.options[i]; if (refNode) sel.insertBefore(nd, refNode); else sel.appendChild(nd); break; } } catch (eMV) {} } } catch (eRW) {} } } } catch (eRO) {} } } catch (e) {} }
function populateVoices() { try { try { if (typeof ensureGeminiOptions === "function") ensureGeminiOptions(); } catch (e1) {} try { if (typeof syncMissingVoices === "function") syncMissingVoices(); } catch (e2) {} try { if (typeof syncGeminiMenu === "function") syncGeminiMenu(); } catch (e3) {} try { if (typeof geminiWireMenus === "function") geminiWireMenus(); } catch (e4) {} } catch (e) {} }
var gemKeyNudgeT = 0, gemKeyNudgeN = 0; function geminiKeyAboveKeyboard() { try { var inp = document.getElementById("gemini-key-input"); if (!inp || document.activeElement !== inp) return; var panel = document.getElementById("aiVoicePanel"); if (!panel || panel.hidden) return; var kb = 0; try { if (window.visualViewport) { var vv = window.visualViewport; kb = window.innerHeight - vv.height - (vv.offsetTop || 0); } } catch (eK) { kb = 0; } if (!(kb > 0)) kb = 0; try { document.documentElement.style.setProperty("--kbH", Math.round(kb) + "px"); } catch (eV) {} var bar = null; try { bar = inp.closest(".keybar") || inp; } catch (eR) { bar = inp; } var r = bar.getBoundingClientRect(); var visH = window.innerHeight, visTop = 0; try { if (window.visualViewport) { visH = window.visualViewport.height; visTop = window.visualViewport.offsetTop || 0; } } catch (eV2) {} var want = visTop + visH - 12; var delta = r.bottom - want; if (delta > 0) window.scrollBy({ top: delta, behavior: "auto" }); if (gemKeyNudgeN < 4 && document.activeElement === inp) { gemKeyNudgeN++; try { clearTimeout(gemKeyNudgeT); } catch (eC) {} gemKeyNudgeT = setTimeout(geminiKeyAboveKeyboard, 220); } } catch (e) {} } function geminiOpenKeyBox(opts) { try { var switchCard = true; try { if (opts && typeof opts === "object" && opts.switchCard === false) switchCard = false; } catch (eO0) {} if (switchCard) { try { var panel = document.getElementById("aiVoicePanel"); var isHidden = false; try { isHidden = !!(panel && panel.hidden); } catch (eH) { isHidden = false; } if (panel && isHidden && (typeof showPanel === "function")) { try { showPanel("aiVoice"); } catch (eS0) {} }  } catch (eC) {} } try { if (typeof setFlip === "function") setFlip("geminiFlip", true); } catch (eO) {} var box = document.getElementById("geminiFlip"); if (!box) return; var focusNow = function () { try { var inp = document.getElementById("gemini-key-input"); if (!inp) { try { box.scrollIntoView({ block: "center" }); } catch (eS) {} return; } var visOk = false; try { var vr0 = inp.getBoundingClientRect(); visOk = !!(vr0 && (vr0.width > 0 || vr0.height > 0)); } catch (eV0) { visOk = true; } if (!visOk) return; try { inp.scrollIntoView({ block: "center" }); } catch (eS2) { try { box.scrollIntoView({ block: "center" }); } catch (eS3) {} } var has = false; try { has = (typeof geminiHasKey === "function") && geminiHasKey(); } catch (eH2) {} if (!has) { try { inp.focus({ preventScroll: true }); } catch (eF) { try { inp.focus(); } catch (eF2) {} } } } catch (eI) {} }; try { focusNow(); } catch (eF0) {} } catch (e) {} }
function geminiPickFromMenu(v) { try { var name = null; try { name = geminiMenuVoice(v); } catch (eM) { name = null; } if (!name) return null; try { if (typeof geminiSetVoice === "function") geminiSetVoice(name); } catch (eSv) {} try { var vsel = document.getElementById("gemini-voice-select"); if (vsel) vsel.value = name; } catch (eV) {} try { if (typeof geminiSampleLabel === "function") geminiSampleLabel(); } catch (eSL2) {} try { var wantVal = "gemini-" + String(name).toLowerCase(); var ids2 = ["chatVoiceEl", "aiVoiceEl"]; for (var i2 = 0; i2 < ids2.length; i2++) { try { var s2 = document.getElementById(ids2[i2]); if (s2) { var has2 = false; for (var j2 = 0; j2 < s2.options.length; j2++) { try { if (String(s2.options[j2].value) === wantVal) { has2 = true; break; } } catch (eH) {} } if (has2) { try { s2.value = wantVal; } catch (eSv2) {} } } } catch (eS2) {} } } catch (eSync) {} try { if (typeof setSharedVoice === "function") { try { setSharedVoice("gemini-" + String(name).toLowerCase()); } catch (eSS2) {} } } catch (eSS) {} if ((typeof geminiHasKey === "function") && geminiHasKey()) { try { if (typeof geminiSetLiveOn === "function") geminiSetLiveOn(true); } catch (eL) {} try { if (typeof geminiRenderLiveState === "function") geminiRenderLiveState(); } catch (eT) {} try { if (typeof geminiStatus === "function") geminiStatus("Gemini voice " + name + " selected — key saved, ready."); } catch (eS3) {} } else { try { if (typeof geminiSetLiveOn === "function") geminiSetLiveOn(false); } catch (eL3) {} try { if (typeof geminiRenderLiveState === "function") geminiRenderLiveState(); } catch (eT3) {} try { if (typeof geminiStatus === "function") geminiStatus("Gemini voice " + name + " selected — paste your free key below, then Save key."); } catch (eS4) {} try { var _inChat = false; try { var _cp = document.getElementById("chatPanel"); var _ap = document.getElementById("aiVoicePanel"); _inChat = !!(_cp && !_cp.hidden && _ap && _ap.hidden); } catch (eIC) {} if (typeof geminiOpenKeyBox === "function") { if (_inChat) { try { if (typeof chatNote === "function") chatNote("Gemini " + name + " needs a free key — add it in the AI voice card Gemini box, then select the voice again."); } catch (eCN) {} try { geminiReturnChat = true; } catch (eRC5) {} geminiOpenKeyBox({ switchCard: false }); } else geminiOpenKeyBox(); } } catch (eO) {} } try { if (typeof syncGeminiMenu === "function") syncGeminiMenu(); } catch (eM2) {} return name; } catch (e) { return null; } }
function geminiWireMenus() { try { var ids = ["chatVoiceEl", "aiVoiceEl"]; for (var i = 0; i < ids.length; i++) { (function (id) { try { var sel = document.getElementById(id); if (!sel || sel.dataset.geminiWired) return; sel.dataset.geminiWired = "1"; sel.addEventListener("change", function () { try { var vv = sel.value; if ((typeof geminiMenuVoice === "function") && geminiMenuVoice(vv)) { try { if (typeof geminiPickFromMenu === "function") geminiPickFromMenu(vv); } catch (eP) {} } } catch (e) {} }); } catch (e2) {} })(ids[i]); } } catch (e) {} }
try { geminiWireMenus(); } catch (e) {}try { geminiWireMenus(); } catch (e) {}
function syncGeminiMenu() { try { try { if (typeof ensureGeminiOptions === "function") ensureGeminiOptions(); } catch (eE) {} var on = false; try { on = (typeof geminiShouldUse === "function") && geminiShouldUse(); } catch (eU) { on = false; } var ids = ["chatVoiceEl", "aiVoiceEl"]; for (var i = 0; i < ids.length; i++) { try { var sel = document.getElementById(ids[i]); if (!sel) continue; var j, o; for (j = 0; j < sel.options.length; j++) { try { o = sel.options[j]; var isG = false; try { isG = (typeof geminiMenuVoice === "function") && (geminiMenuVoice(o.value) !== null); } catch (eG) { isG = false; } if (isG) { o.hidden = false; try { o.disabled = false; } catch (eD) {} } else { o.hidden = on ? true : false; } } catch (eO) {} } if (on) { var want = "gemini-aoede"; try { want = "gemini-" + String((typeof geminiGetVoice === "function" ? geminiGetVoice() : "Aoede")).toLowerCase(); } catch (eW) {} var has = false; for (j = 0; j < sel.options.length; j++) { try { if (String(sel.options[j].value) === want) { has = true; break; } } catch (eH) {} } var cur = ""; try { cur = String(sel.value || ""); } catch (eC) { cur = ""; } var curIsG = false; try { curIsG = (typeof geminiMenuVoice === "function") && (geminiMenuVoice(cur) !== null); } catch (eCG) { curIsG = false; } if (!curIsG) { try { sel.value = has ? want : "gemini-aoede"; } catch (eSv) {} } } } catch (eS) {} } try { var helps = document.querySelectorAll("details.voiceHelp"); for (var q = 0; q < helps.length; q++) { try { helps[q].hidden = !!on; } catch (eH2) {} } } catch (eH3) {} try { if (typeof syncChatPads === "function") syncChatPads(); } catch (eCP2) {} } catch (e) {} }
try { try { if (typeof ensureGeminiOptions === "function") ensureGeminiOptions(); } catch (eE0) {} try { if (typeof syncGeminiMenu === "function") syncGeminiMenu(); } catch (eS0) {} try { if (window.speechSynthesis) { var __prevVC = window.speechSynthesis.onvoiceschanged; window.speechSynthesis.onvoiceschanged = function () { try { if (typeof __prevVC === "function") __prevVC(); } catch (eP) {} try { if (typeof populateVoices === "function") populateVoices(); } catch (eV) {} }; } } catch (eV2) {} try { if (window.speechSynthesis && window.speechSynthesis.addEventListener) { window.speechSynthesis.addEventListener("voiceschanged", function () { try { if (typeof populateVoices === "function") populateVoices(); } catch (e) {} }); } } catch (eA) {} } catch (e) {}
var geminiLameLoading = null;
function geminiEnsureLame() { return new Promise(function (resolve) { try { if (typeof window !== "undefined" && window.lamejs && window.lamejs.Mp3Encoder) { resolve(window.lamejs); return; } if (geminiLameLoading) { try { geminiLameLoading.then(function (l) { resolve(l); }, function () { resolve(null); }); } catch (eT) { resolve(null); } return; } var src = ""; try { src = (typeof PARADEE_LAME_URL === "string") ? PARADEE_LAME_URL : ""; } catch (eU) { src = ""; } if (!src) { resolve(null); return; } geminiLameLoading = new Promise(function (res2) { try { var s = document.createElement("script"); s.src = src; s.onload = function () { try { res2((window.lamejs && window.lamejs.Mp3Encoder) ? window.lamejs : null); } catch (eL) { res2(null); } }; s.onerror = function () { res2(null); }; document.head.appendChild(s); setTimeout(function () { try { res2((window.lamejs && window.lamejs.Mp3Encoder) ? window.lamejs : null); } catch (eT2) { res2(null); } }, 30000); } catch (e) { res2(null); } }); geminiLameLoading.then(function (l) { resolve(l); }, function () { resolve(null); }); } catch (e) { try { resolve(null); } catch (e2) {} } }); }
function geminiWavToMp3Blob(wavBlob) { return new Promise(function (resolve) { try { if (!wavBlob) { resolve(null); return; } geminiEnsureLame().then(function (lj) { try { if (!lj || !lj.Mp3Encoder) { resolve(null); return; } wavBlob.arrayBuffer().then(function (ab) { try { var dv = new DataView(ab); var sr = 24000; try { sr = dv.getUint32(24, true) || 24000; } catch (eS) { sr = 24000; } if (sr !== 8000 && sr !== 11025 && sr !== 12000 && sr !== 16000 && sr !== 22050 && sr !== 24000 && sr !== 32000 && sr !== 44100 && sr !== 48000) sr = 24000; var n = Math.floor((ab.byteLength - 44) / 2); if (n <= 0) { resolve(null); return; } var pcm = new Int16Array(n); for (var i = 0; i < n; i++) { try { pcm[i] = dv.getInt16(44 + i * 2, true); } catch (eG) { pcm[i] = 0; } } var enc = new lj.Mp3Encoder(1, sr, 128); var parts = []; var step = 16384; for (var p = 0; p < n; p += step) { var d = null; try { d = enc.encodeBuffer(pcm.subarray(p, Math.min(n, p + step))); } catch (eE) { d = null; } if (d && d.length) parts.push(new Uint8Array(d)); } var tail = null; try { tail = enc.flush(); } catch (eF) { tail = null; } if (tail && tail.length) parts.push(new Uint8Array(tail)); if (!parts.length) { resolve(null); return; } resolve(new Blob(parts, { type: "audio/mpeg" })); } catch (e) { resolve(null); } }, function () { resolve(null); }); } catch (e) { resolve(null); } }, function () { resolve(null); }); } catch (e) { try { resolve(null); } catch (e2) {} } }); }
var GEMINI_TTS_MODEL = "models/gemini-2.5-flash-preview-tts";
function geminiRestUrl() { try { return "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent"; } catch (e) { return ""; } }
function geminiRestSynth(promptText, voice) { return new Promise(function (resolve) { try { var key = ""; try { key = geminiGetKey(); } catch (eK) { key = ""; } if (!key) { resolve({ fallback: true, reason: "nokey" }); return; } var text = String(promptText || "").slice(0, 4000); if (!text) { resolve({ fallback: true, reason: "empty" }); return; } var speakText = ""; try { speakText = "Read the following transcript aloud exactly, adding no other words: " + text; } catch (eSp) { speakText = text; } var v = voice || "Aoede"; try { if (GEMINI_VOICES.indexOf(v) < 0) v = geminiGetVoice(); } catch (eV) { v = "Aoede"; } var settled = false; var to = setTimeout(function () { if (settled) return; settled = true; resolve({ fallback: true, reason: "timeout" }); }, 60000); var done = function (r) { if (settled) return; settled = true; try { clearTimeout(to); } catch (eC) {} resolve(r); }; var url = ""; try { url = geminiRestUrl(); } catch (eU) { url = ""; } if (!url) { done({ fallback: true, reason: "nourl" }); return; } fetch(url, { method: "POST", headers: { "x-goog-api-key": key, "Content-Type": "application/json" }, body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: (typeof speakText === "string" && speakText ? speakText : text) }] }], generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: v } } } } }) }).then(function (resp) { try { if (!resp || !resp.ok) { var code = 0; try { code = resp ? resp.status : 0; } catch (eS) { code = 0; } if (code === 429) { try { geminiStatus("Gemini busy (429) — trying Live voice, else built-in voice."); } catch (eS2) {} } else if (code === 400) { try { geminiStatus("Gemini TTS declined that phrasing — trying Live voice, else built-in voice."); } catch (eS3) {} } else if (code === 401 || code === 403) { try { geminiStatus("Gemini key rejected — trying Live voice, else built-in voice. Check the key."); } catch (eS3b) {} } done({ fallback: true, reason: (code === 429) ? "busy" : "auth" }); return null; } return resp.json(); } catch (e) { done({ fallback: true, reason: "net" }); return null; } }, function () { done({ fallback: true, reason: "net" }); }).then(function (data) { try { if (!data) return; var parts = null; try { parts = data.candidates[0].content.parts; } catch (eP) { parts = null; } if (!parts || !parts.length) { done({ fallback: true, reason: "empty" }); return; } var pieces = [], sr = 24000; for (var i = 0; i < parts.length; i++) { var id = null; try { id = parts[i].inlineData; } catch (eI) { id = null; } if (id && id.data) { try { var bytes = geminiB64ToBytes(id.data); if (!bytes || !bytes.length) continue; var isWav = (bytes.length > 44 && bytes[0] === 82 && bytes[1] === 73 && bytes[2] === 70 && bytes[3] === 70); if (isWav) { var dvw = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength); try { var wsr = dvw.getUint32(24, true); if (wsr > 0) sr = wsr; } catch (eW) {} var n = Math.floor((bytes.length - 44) / 2); var fl = new Float32Array(Math.max(0, n)); for (var sIdx = 0; sIdx < n; sIdx++) { try { fl[sIdx] = dvw.getInt16(44 + sIdx * 2, true) / 32768; } catch (eG) { fl[sIdx] = 0; } } if (fl.length) pieces.push(fl); } else { var fl2 = geminiPcmBytesToFloat(bytes); if (fl2 && fl2.length) pieces.push(fl2); } } catch (eD) {} } } if (!pieces.length) { done({ fallback: true, reason: "empty" }); return; } try { geminiStatus("Gemini Voice (" + v + ")"); } catch (eS4) {} done({ ok: true, pieces: pieces, sr: sr, voice: v }); } catch (e) { done({ fallback: true, reason: "err" }); } }, function () { done({ fallback: true, reason: "net" }); }); } catch (e) { try { resolve({ fallback: true, reason: "err" }); } catch (e2) {} } }); }
