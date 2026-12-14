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
open:   { mul: 1.0,  wide: 1.12 },
spread: { mul: 0.35, wide: 1.38 },
round:  { mul: 0.6,  wide: 0.78 },
purse:  { mul: 0.3,  wide: 0.66 },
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
var mh = 0;
try { var mn = 0; for (var mi = 3; mi < 9; mi++) { mh += (typeof bars !== "undefined" && bars[mi]) ? bars[mi] : 0; mn++; } if (mn > 0) mh /= mn; } catch (eMH) {}
return { wide: 0.55 + c * 1.1 + mh * 0.9, gapMul: 0.65 + 0.45 * Math.min(1, c * 1.8) };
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
var dtM = 0.016;
try {
var nowM = performance.now();
dtM = (nowM - ((typeof mp._mt === "number") ? mp._mt : nowM - 16)) / 1000;
if (!(dtM > 0.004)) dtM = 0.004; else if (dtM > 0.1) dtM = 0.1;
mp._mt = nowM;
} catch (eDTM) {}
try { mp._dtM = dtM; } catch (eDM) {}
try {
var gP = openG; try { if (typeof mp._openGs === "number") gP = mp._openGs; } catch (eGP) {}
var kM = 1 - Math.exp(-dtM / ((openG > gP) ? 0.030 : 0.045));
var dG = (openG - gP) * kM;
var muG = dtM * 14, mdG = dtM * 7;
if (dG > muG) dG = muG; else if (dG < -mdG) dG = -mdG;
mp._openGs = gP + dG; openG = mp._openGs;
} catch (eOGs) {}
var drive = Math.min(driveCap, Math.pow(openG, 0.75));
try { if (mp.boostUntil && performance.now() < mp.boostUntil) drive = 0.95; } catch (e) {}
openness = openG;
try { if (openness > 0.62) openness = 0.62 + (openness - 0.62) * 0.22; if (openness > 0.75) openness = 0.75; } catch (eSK) {}
var tMul = 1;
var tShut = false;
try {
var vt = (typeof getVisemeTarget === "function") ? getVisemeTarget() : null;
if (vt) { vtUsed = true;
if (vt.shut) { tShut = true; }
else tMul = vt.mul;
wide = vt.wide || 1;
}
var sealP = 0;
try {
var sealT = tShut ? 1 : 0;
try { if (typeof mp._seal === "number") sealP = mp._seal; } catch (eSP) {}
var dtS = 0.016; try { if (typeof mp._dtM === "number" && mp._dtM > 0.004) dtS = mp._dtM; } catch (eDS) {}
var kS = 1 - Math.exp(-dtS / ((sealT > sealP) ? 0.018 : 0.06));
sealP += (sealT - sealP) * kS;
try { mp._seal = sealP; } catch (eSS) {}
if (tShut && sealP > 0.001) openness = openness * (1 - 0.985 * sealP);
} catch (eSeal) {}
} catch (e) {}
var Rg0 = Math.max(3, (mp.r || 0) * W);
var maxGap0 = Rg0 * 0.62 * (str / 2.5);
var hard0 = Rg0 * 0.62;
if (!(maxGap0 > 0)) maxGap0 = 0;
if (maxGap0 > hard0) maxGap0 = hard0;
var targetOpen0 = 0;
try { targetOpen0 = drive * (tMul === undefined ? 1 : tMul) * (tShut ? (1 - 0.985 * sealP) : 1); if (!(targetOpen0 > 0)) targetOpen0 = 0; } catch (eTO) { targetOpen0 = 0; }
gap = targetOpen0 * maxGap0;
try {
if (typeof syllablePulse === "number" && syllablePulse < 0.18) { gap = 0; openness = 0; }
} catch (eZF) {}
try {
if (typeof consPinch === "number" && consPinch > 0.01) {
var pc = Math.min(1, consPinch);
var pcap = maxGap0 * 0.16;
if (gap > pcap) gap = pcap + (gap - pcap) * (1 - pc);
if (openness > 0.10) openness = 0.10 + (openness - 0.10) * (1 - pc);
wide += pc * 0.25;
}
} catch (ePC) {}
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
try {
if (mp.mode === "split" || mp.mode === "flap") {
var wCoup = 1 + (Math.min(1.2, Math.max(0, drive)) - 0.5) * 0.10;
wide *= wCoup;
if (!(wide > 0.5)) wide = 0.5; else if (wide > 1.6) wide = 1.6;
}
} catch (eWC) {}
} catch (eShape) {}
}
try {
if (typeof midWide === "number" && midWide > 0.01) wide += Math.min(1, midWide) * 0.25;
} catch (eMW) {}
try {
if (typeof lowRound === "number" && lowRound > 0.01) wide -= Math.min(1, lowRound) * 0.12;
} catch (eLR) {}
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
if (mp.mode === "split") { try { var Rg1 = Math.max(3, (mp.r || 0) * W); var hard1 = Rg1 * 0.62; if (gap > hard1) gap = hard1; if (!(gap > 0)) gap = 0; } catch (eSpl) {} }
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
var peakE = openA;
try {
var dtP = 0.016;
try {
var nowPk = performance.now();
dtP = (nowPk - ((typeof mp._pkti === "number") ? mp._pkti : nowPk - 16)) / 1000;
if (!(dtP > 0.004)) dtP = 0.004; else if (dtP > 0.1) dtP = 0.1;
mp._pkti = nowPk;
} catch (eDP) {}
var pkP = openA; try { if (typeof mp._peakE === "number") pkP = mp._peakE; } catch (ePP) {}
var kPk = 1 - Math.exp(-dtP / ((openA > pkP) ? 0.05 : 0.14));
pkP += (openA - pkP) * kPk;
try { mp._peakE = pkP; } catch (ePS) {}
peakE = pkP;
if (!(peakE >= 0)) peakE = 0; else if (peakE > 1) peakE = 1;
} catch (ePE) {}
var crA = 0.82 + 0.13 * Math.pow(peakE, 0.8);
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
var tapP = 3 - peakE; if (!(tapP >= 2)) tapP = 2; else if (tapP > 3) tapP = 3;
var taperA = Math.pow(Math.cos(Math.min(1, Math.abs(axC) / Math.max(1, 0.72 * effMouthHalf)) * Math.PI / 2), tapP);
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
var bowU = 0;
try {
var auX = uX < 0 ? -uX : uX;
var cdB = Math.exp(-(uX * uX) / 0.03);
var hB = Math.exp(-((auX - 0.38) * (auX - 0.38)) / 0.02);
bowU = (cdB * 0.9 - hB * 0.45) * R * 0.05 * peakE;
} catch (eBW) {}
var shUp = (-openPx * 0.60 + closePx) * wX + dYX * wX + bowU * wX;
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
var exportTicked = false;
try { if (typeof EXPORT_SONG_TAKE !== "undefined" && EXPORT_SONG_TAKE) { morphTick(); exportTicked = true; } } catch (eET) {}
if (typeof avatarMode !== "undefined" && !avatarMode) return;
try { if (typeof isGlowMode === "function" && isGlowMode()) return; } catch (e) {}
if (!MORPHS || !MORPHS.length) return;
if (exportTicked) { } else morphTick();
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

