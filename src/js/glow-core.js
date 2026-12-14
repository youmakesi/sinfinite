var photoStyle = "orbs";
function isGlowMode() {
try { return (typeof photoStyle !== "undefined" && photoStyle === "glow"); }
catch (e) { return false; }
}
var LMODE = "robot";

var MX = 0.4955, MY = 0.5083, MW = 0.1484, ELY = 0.458, ERY = 0.456, ELX = 0.436, ERX = 0.562, ES = 0.028;
var mouthSet = true, eyeSet = true;

var MSIZE = 0.46;
var MHEIGHT = 1;
var MOTIONSTR = 1;
var MROT = 0;

var MCOL = "#5a0f14", LIPF = 1.0, ESH = 1.0, EBOB = 0.8, EXX = 0, MHZ = 1.2;
var LIPTYPE = "natural";

var MCORN = -0.7, MCROSS = 0, MINNER = 0.655, MFEATHER = 2, MPRESS = 0;
var MPOSE = "open";
var MRAIN = "smile";
var MEDGE = "#78f0ff", MBAR = "#a0faff", MFILL = "#063c48";

var MSETS = [
{ n: "Cyan Signal",  e: "#78f0ff", b: "#a0faff", f: "#063c48", c: 0,    x: 0,    i: 0.7,  fe: 2,  p: 0 },
{ n: "Magenta Pop",  e: "#f0a6ff", b: "#ffd6ff", f: "#3c0a48", c: 0.6,  x: 0.2,  i: 0.8,  fe: 4,  p: 0 },
{ n: "Amber Bot",    e: "#fbbf24", b: "#fde68a", f: "#422006", c: -0.4, x: -0.2, i: 0.6,  fe: 3,  p: 0 },
{ n: "Lime Circuit", e: "#a3e635", b: "#d9f99d", f: "#1a2e05", c: 1.0,  x: 0,    i: 1.0,  fe: 2,  p: 0 },
{ n: "Ghost White",  e: "#e2e8f0", b: "#ffffff", f: "#0f172a", c: 0,    x: 0,    i: 0.5,  fe: 6,  p: 0 },
{ n: "Red Alert",    e: "#f87171", b: "#fecaca", f: "#450a0a", c: 0.4,  x: 0.5,  i: 0.9,  fe: 2,  p: 0.15 }
];
var _rwide = 1, _rmul = 1;
function robotMouthDrive(mwB, mhB) {
var corner = 0, cross = 0, inner = 0.7, feather = 2, press = 0;
try { corner = Math.max(-2, Math.min(2, parseFloat(MCORN) || 0)); } catch (e) {}
try { cross = Math.max(-1, Math.min(1, parseFloat(MCROSS) || 0)); } catch (e) {}
try { inner = Math.min(1, Math.max(0, (typeof MINNER === "undefined") ? 0.7 : +MINNER || 0)); } catch (e) {}
try { feather = Math.min(12, Math.max(0, (typeof MFEATHER === "undefined") ? 2 : +MFEATHER || 0)); } catch (e) {}
try { press = Math.min(1, Math.max(0, (typeof MPRESS === "undefined") ? 0 : +MPRESS || 0)); } catch (e) {}

var mul = 1, wide = 1, shut = false, rain = 0, autoM = true;
try { if (typeof MRAIN === "string" && MRAIN === "smile") rain = 1; else if (typeof MRAIN === "string" && MRAIN === "frown") rain = -1; } catch (eR) {}
try {
var forced = (typeof MPOSE === "string" && MPOSE && MPOSE !== "auto") ? MPOSE : null;
var V = null;
try { V = (typeof VISEMES !== "undefined" && forced) ? VISEMES[forced] : null; } catch (e2) {}
if (V) { mul = V.mul; wide = V.wide || 1; shut = (forced === "closed"); autoM = false; }
else if (typeof getVisemeTarget === "function") {
var vt = getVisemeTarget();
if (vt) { mul = vt.mul; wide = vt.wide || 1; shut = !!vt.shut; autoM = false; }
}
try {
if (autoM && typeof spectralMouthShape === "function") {
var sms = spectralMouthShape();
if (sms) {
_rwide += (sms.wide - _rwide) * (sms.wide > _rwide ? 0.5 : 0.18);
var tg = Math.min(1.2, Math.max(0.4, sms.gapMul));
_rmul += (tg - _rmul) * (tg > _rmul ? 0.5 : 0.18);
}
wide = _rwide; mul = _rmul;
}
} catch (eS) {}
} catch (e) {}
var mw = mwB * Math.min(1.5, Math.max(0.5, wide));
mw = Math.max(6, mw * (1 + corner * 0.25));
var mheight = 1;
try { mheight = Math.min(2.5, Math.max(0.3, (typeof MHEIGHT === "undefined") ? 1 : (+MHEIGHT || 1))); } catch (eH) {}
var mh = shut ? 0 : mhB * mheight * (0.30 + 0.70 * mul);
mh = Math.max(0, mh * (1 - press * 0.9));
return { mw: mw, mh: mh, corner: corner, cross: cross, inner: inner, feather: feather, press: press, mul: mul, wide: wide, shut: shut, rain: rain };
}

var EYEON = true, MOUTHON = true;

var PINKORB = true, HAZEON = true, ORBS = [];

var PINKX = 0.506, PINKY = 0.165, PINKSET = true;
var PINKPX = 0, PINKPY = 0, PINKOX = 0, PINKOY = 0, PINKDW = 1, PINKDH = 1;
function pinkFracX() { try { return (typeof PINKSET !== "undefined" && PINKSET) ? PINKX : 0.506; } catch (e) { return 0.506; } }
function pinkFracY(d) { try { return (typeof PINKSET !== "undefined" && PINKSET) ? PINKY : d; } catch (e) { return d; } }

function hexToRgb(hex) {
hex = String(hex || "#5a0f14").replace("#", "");
if (hex.length === 3) hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
var n = parseInt(hex, 16);
if (isNaN(n)) return [90, 15, 20];
return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function lipRgba(a) {
var c = hexToRgb(MCOL);
return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a.toFixed(2) + ")";
}
function orbRgba(hex, a) {
var c = hexToRgb(hex);
return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + Math.max(0, Math.min(1, a)).toFixed(2) + ")";
}
var MLIP = "none";
var LIPARTS = [
{id: "none", n: "None (pill only)", src: ""},
{id: "lip1", n: "1 · Line Pout", src: ((window.SINFINITE_BASE||"")+"src/assets/lips/lip-1-line-pout.png")},
{id: "lip2", n: "2 · Armor Plates", src: ((window.SINFINITE_BASE||"")+"src/assets/lips/lip-2-armor-top.png")},
{id: "lip3", n: "3 · Grill Teeth", src: ((window.SINFINITE_BASE||"")+"src/assets/lips/lip-3-grill-teeth.png")},
{id: "lip4", n: "4 · Waveform", src: ((window.SINFINITE_BASE||"")+"src/assets/lips/lip-4-waveform.png")},
{id: "lip5", n: "5 · Blade Smile", src: ((window.SINFINITE_BASE||"")+"src/assets/lips/lip-5-blade-smile.png")},
{id: "lip6", n: "6 · Visor Eye", src: ((window.SINFINITE_BASE||"")+"src/assets/lips/lip-6-visor-eye.png")},
{id: "lip7", n: "7 · LED Matrix", src: ((window.SINFINITE_BASE||"")+"src/assets/lips/lip-7-led-matrix.png")},
{id: "lip8", n: "8 · Razor Grin", src: ((window.SINFINITE_BASE||"")+"src/assets/lips/lip-8-razor-grin.png")},
{id: "lip9", n: "9 · Pixel Wave", src: ((window.SINFINITE_BASE||"")+"src/assets/lips/lip-9-pixel-wave.png")}
];
var _lipArtCache = {};
function lipArtImg(id) {
try {
if (_lipArtCache[id]) return _lipArtCache[id];
var src = "";
for (var i = 0; i < LIPARTS.length; i++) if (LIPARTS[i].id === id) src = LIPARTS[i].src;
if (!src) return null;
var im = new Image();
try { im.crossOrigin = "anonymous"; } catch (eCO) {}
try { im.decoding = "async"; } catch (eD) {}
im.src = src;
_lipArtCache[id] = im;
return im;
} catch (e) { return null; }
}
function lipArtOn() {
try { return (typeof MLIP === "string") && MLIP !== "none"; } catch (e) { return false; }
}
function drawLipArt(cx, cy, rmw, openK) {
try {
var id = ""; try { id = MLIP; } catch (eI) { return; }
if (!id || id === "none") return;
var im = lipArtImg(id);
if (!im || !im.naturalWidth) return;
var w = Math.max(40, Math.min(560, rmw * 1.7));
var ratio = im.naturalHeight / Math.max(1, im.naturalWidth);
var ok = 0.5;
try { ok = Math.max(0, Math.min(1.2, parseFloat(openK) || 0)); } catch (eO) {}
var h = Math.max(8, w * ratio * (0.45 + 0.75 * ok));
try { var mhh = (typeof MHEIGHT === "undefined") ? 1 : (+MHEIGHT || 1); h = Math.max(4, h * Math.min(2.5, Math.max(0.3, mhh))); } catch (eH) {}
var rot = 0;
try { rot = (parseFloat(MROT) || 0) * Math.PI / 180; } catch (eR) {}
var gb = 1;
try { gb = Math.min(2, Math.max(0, parseFloat(GLOWB) || 0)); } catch (eG) {}
ctx.save();
ctx.translate(cx, cy);
ctx.rotate(rot);
try { ctx.shadowBlur = 18 * gb; ctx.shadowColor = orbRgba(MEDGE, 0.9); } catch (eS) { try { ctx.shadowColor = "rgba(120,240,255,.9)"; } catch (eS2) {} }
ctx.drawImage(im, -w / 2, -h / 2, w, h);
ctx.restore();
} catch (e) {}
}
(function () {
try { for (var i = 0; i < LIPARTS.length; i++) if (LIPARTS[i].src) lipArtImg(LIPARTS[i].id); } catch (e) {}
})();

