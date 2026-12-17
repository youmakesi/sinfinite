/* Canvas overlay anchoring. Overlay controls are positioned from the stage rect. When the stage scrolls with
   the page they are placed in document coordinates (position:absolute) so they scroll with the canvas; when the stage
   is sticky or fixed (desktop grid, calibrating/chatting/mini-pin) they stay position:fixed in viewport coordinates
   so they stay glued to the pinned stage. */
function sfOverlayMode() {
try {
var st = document.getElementById("stage");
var p = st ? (window.getComputedStyle(st).position || "") : "";
if (p === "sticky" || p === "fixed" || p === "-webkit-sticky") return { fixed: true, dx: 0, dy: 0 };
} catch (e) {}
var sx = 0, sy = 0;
try { sx = window.pageXOffset || document.documentElement.scrollLeft || 0; sy = window.pageYOffset || document.documentElement.scrollTop || 0; } catch (e2) {}
return { fixed: false, dx: sx, dy: sy };
}
function sfPlace(el, x, y, frac) {
try {
var m = sfOverlayMode();
if (el.style.position !== (m.fixed ? "" : "absolute")) el.style.position = m.fixed ? "" : "absolute";
var nx = x + m.dx, ny = y + m.dy;
el.style.left = (frac ? Math.round(nx * 10) / 10 : Math.round(nx)) + "px";
el.style.top = Math.round(ny) + "px";
return m;
} catch (e) {}
}
var stage = document.getElementById("stage");
var ctx = stage.getContext("2d");
var song = document.getElementById("songEl");
var singBtn = document.getElementById("singBtn");
var W = 1080, H = 1080;

var BUNDLED_PLAYLIST = [{id:"whats-up",title:"Whats Up",src:((window.SINFINITE_BASE||"")+"src/assets/audio/whats-up.mp3"),take:"Whats_Up"},{id:"body-in-the-fog",title:"Body in the Fog",src:((window.SINFINITE_BASE||"")+"src/assets/audio/body-in-the-fog.mp3"),take:"Body_In_The_Fog"},{id:"fill",title:"Fill In The Blank",src:((window.SINFINITE_BASE||"")+"src/assets/audio/fill_in_the_blank_Mastered.mp3"),take:"Fill_In_The_Blank"},{id:"crazy",title:"Crazy (Remix)",src:((window.SINFINITE_BASE||"")+"src/assets/audio/crazy-remix_mastered.mp3"),take:"Crazy_Remix"},{id:"dont-look-back",title:"Don't Look Back",src:((window.SINFINITE_BASE||"")+"src/assets/audio/dont-look-back.mp3"),take:"Dont_Look_Back"},{id:"50-blunts-of-smoke",title:"50 Blunts of Smoke",src:((window.SINFINITE_BASE||"")+"src/assets/audio/50-blunts-of-smoke.mp3"),take:"50_Blunts_Of_Smoke"},{id:"black-ice",title:"Black Ice",src:((window.SINFINITE_BASE||"")+"src/assets/audio/black-ice.mp3"),take:"Black_Ice"},{id:"blicky",title:"BLICKY",src:((window.SINFINITE_BASE||"")+"src/assets/audio/blicky.mp3"),take:"BLICKY"},{id:"here-i-go-with-gin",title:"Here I Go With Gin",src:((window.SINFINITE_BASE||"")+"src/assets/audio/here-i-go-with-gin.mp3"),take:"Here_I_Go_With_Gin"},{id:"pessimistic-flipping-scripts",title:"Pessimistic Flipping Scripts",src:((window.SINFINITE_BASE||"")+"src/assets/audio/pessimistic-flipping-scripts.mp3"),take:"Pessimistic_Flipping_Scripts"},{id:"ass-backwards",title:"A$$ Backwards",src:((window.SINFINITE_BASE||"")+"src/assets/audio/ass-backwards.mp3"),take:"Ass_Backwards"},{id:"wait-wait-what-what",title:"Wait Wait What What",src:((window.SINFINITE_BASE||"")+"src/assets/audio/wait-wait-what-what.mp3"),take:"Wait_Wait_What_What"}];
var BUNDLED_PRIMARY_SRC = BUNDLED_PLAYLIST[0].src;
var BUNDLED_ALT_SRC = BUNDLED_PLAYLIST[playlistIdxFor("crazy")].src;
var BUNDLED_PRIMARY_LABEL = BUNDLED_PLAYLIST[0].title;
var BUNDLED_ALT_LABEL = BUNDLED_PLAYLIST[playlistIdxFor("crazy")].title;
function playlistIdxFor(q) {
try {
if (typeof q === "number" && isFinite(q)) { q = Math.floor(q); return (q >= 0 && q < BUNDLED_PLAYLIST.length) ? q : -1; }
var s = String(q || "");
if (!s) return -1;
for (var i = 0; i < BUNDLED_PLAYLIST.length; i++) { if (s === BUNDLED_PLAYLIST[i].id || s === BUNDLED_PLAYLIST[i].src || s.indexOf(BUNDLED_PLAYLIST[i].src) >= 0) return i; }
for (var j = 0; j < BUNDLED_PLAYLIST.length; j++) { var b = BUNDLED_PLAYLIST[j].src.split("/").pop(); if (b && s.indexOf(b) >= 0) return j; }
} catch (e) {}
return -1;
}
function bundledKindFor(src) {
try { var i = playlistIdxFor(src); if (i >= 0) return BUNDLED_PLAYLIST[i].id; } catch (e) {}
return "other";
}
function currentBundledKind() {
try {
var cur = "";
try { cur = song.getAttribute("src") || song.src || ""; } catch (e) { cur = ""; }
if (typeof customAudioUrl !== "undefined" && customAudioUrl && cur === customAudioUrl) return "custom";
try {
if (typeof bundledFallbackUrl !== "undefined" && bundledFallbackUrl && cur === bundledFallbackUrl) {
if (typeof bundledFallbackKind === "string" && bundledFallbackKind) return bundledFallbackKind;
return "bundled";
}
} catch (eF) {}
return bundledKindFor(cur);
} catch (e) { return "other"; }
}
function currentBundledLabel() {
try {
var k = currentBundledKind();
try { var pi = playlistIdxFor(k); if (pi >= 0) return BUNDLED_PLAYLIST[pi].title; } catch (eP) {}
if (k === "bundled") return BUNDLED_PRIMARY_LABEL;
return "bundled track";
} catch (e) { return "bundled track"; }
}
function playlistTakeToken(kind) {
try { var pi = playlistIdxFor(kind); if (pi >= 0) return BUNDLED_PLAYLIST[pi].take; } catch (e) {}
return "Fill_In_The_Blank";
}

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
var morphClock = 0, morphLastT = 0;

var MORPH_SPEED = 1;
var swayClock = 0, swayLastT = 0;
var motionPaused = false;
var swayIdx = 8;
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
var lipFast = 0, lipSlow = 0;
var speechBase = 0, syllablePulse = 0, prevOnset = 0, consPinch = 0, midWide = 0, lowRound = 0;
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
try { syllablePulse *= 0.85; if (!(syllablePulse > 0)) syllablePulse = 0; } catch (eSPd) {}
try { speechBase *= 0.9; consPinch *= 0.8; midWide *= 0.8; lowRound *= 0.8; prevOnset = 0; } catch (eSBd) {}
return;
}
var muteDrive = false;
try { muteDrive = !!song && !!analyser && !song.paused && !!song.muted; } catch (eMD) { muteDrive = false; }
if (muteDrive) {
var mdt = 0;
try { mdt = performance.now() / 1000; } catch (eMDT) {}
lipEnv = 0.5 + 0.22 * Math.sin(mdt * 9.3) + 0.1 * Math.sin(mdt * 23.7);
if (!(lipEnv > 0.15)) lipEnv = 0.15;
try { syllablePulse = 0.45 + 0.2 * Math.sin(mdt * 9.3 + 1); if (!(syllablePulse > 0)) syllablePulse = 0; } catch (eMYP) {}
lipCeil += (0.8 - lipCeil) * 0.1;
var mdsw = 0.12 + 0.05 * Math.sin(mdt * 2.3);
bass += (0.12 - bass) * 0.2;
mids += (mdsw - mids) * 0.2;
for (var mdi = 0; mdi < bars.length; mdi++)
bars[mdi] += (mdsw * (0.6 + 0.4 * Math.sin(mdt * 3 + mdi)) - bars[mdi]) * 0.2;
return;
}
if (sysT && songIdle && chatIdle) {
var st = performance.now() / 1000;
lipEnv = 0.5 + 0.22 * Math.sin(st * 9.3) + 0.1 * Math.sin(st * 23.7);
if (!(lipEnv > 0.15)) lipEnv = 0.15;
try { syllablePulse = 0.45 + 0.2 * Math.sin(st * 9.3 + 1); if (!(syllablePulse > 0)) syllablePulse = 0; } catch (eSYP) {}
lipCeil += (0.8 - lipCeil) * 0.1;
var sw = 0.12 + 0.05 * Math.sin(st * 2.3);
bass += (0.12 - bass) * 0.2;
mids += (sw - mids) * 0.2;
for (var bi = 0; bi < bars.length; bi++)
bars[bi] += (sw * (0.6 + 0.4 * Math.sin(st * 3 + bi)) - bars[bi]) * 0.2;
return;
}
var dtA = 0.016;
try {
var nowA0 = performance.now() / 1000;
dtA = nowA0 - ((typeof analyze._lt === "number") ? analyze._lt : nowA0 - 0.016);
if (!(dtA > 0.004)) dtA = 0.004; else if (dtA > 0.1) dtA = 0.1;
analyze._lt = nowA0;
} catch (eDtA) {}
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
var percHit = ((lowKick > vocalEnergy * 1.2 + 0.08 && vocalEnergy < 0.2) || (airFlux > 0.12 && vocalEnergy < 0.25));
var pdP = 0; try { if (typeof analyze._pd === "number") pdP = analyze._pd; } catch (ePDP) {}
var kPd = 1 - Math.exp(-dtA / (percHit ? 0.012 : 0.09));
pdP += ((percHit ? 1 : 0) - pdP) * kPd;
try { analyze._pd = pdP; } catch (ePDS) {}
vocalEnergy *= (1 - 0.85 * pdP);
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
var nowA1 = 0; try { nowA1 = performance.now() / 1000; } catch (eNA1) {}
var gateOpen = !(normEnergy < 0.18 || vocalRatio < 0.4);
if (gateOpen) { gatePassN = (typeof gatePassN === "number" ? gatePassN : 0) + 1; try { analyze._hold = nowA1 + 0.07; analyze._holdV = targetOpen; } catch (eHS) {} if (gatePassN < 2) targetOpen = 0; }
else {
var held = false;
try { if (nowA1 < analyze._hold) { targetOpen = analyze._holdV * 0.85; analyze._holdV = targetOpen; held = true; } } catch (eHO) {}
if (!held) { targetOpen = 0; gatePassN = 0; }
}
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
var kAt = 0.45, kRl = 0.28;
try {
if (typeof lipFast !== "number") lipFast = 0;
if (typeof lipSlow !== "number") lipSlow = 0;
var kF = 1 - Math.exp(-dtA / 0.025);
var kS = 1 - Math.exp(-dtA / 0.18);
lipFast += (targetOpen - lipFast) * kF;
lipSlow += (targetOpen - lipSlow) * kS;
try {
if (typeof speechBase !== "number") speechBase = 0;
if (typeof syllablePulse !== "number") syllablePulse = 0;
if (typeof prevOnset !== "number") prevOnset = 0;
var speechE = 0;
try { speechE = band(300, 3400); } catch (eSE) {}
speechBase += (speechE - speechBase) * (1 - Math.exp(-dtA / 0.07));
var onset = speechE - speechBase;
if (!(onset > 0)) onset = 0;
if (onset > 0.025 && prevOnset <= 0.025) syllablePulse = Math.min(1, syllablePulse + 0.6 + onset * 2.5);
prevOnset = onset;
syllablePulse *= Math.exp(-dtA / 0.087);
if (!(syllablePulse > 0)) syllablePulse = 0;
} catch (eON) {}
try {
if (typeof consPinch !== "number") consPinch = 0;
var hfE = 0, midE = 0;
try { hfE = band(4000, 8000); midE = band(300, 1200); } catch (eHF) {}
var pinchT = (hfE > midE * 1.05 + 0.015) ? 1 : 0;
consPinch += (pinchT - consPinch) * (1 - Math.exp(-dtA / ((pinchT > consPinch) ? 0.012 : 0.09)));
try {
if (typeof midWide !== "number") midWide = 0;
if (typeof lowRound !== "number") lowRound = 0;
var midE2 = 0, lowE2 = 0;
try { midE2 = band(500, 1800); lowE2 = band(180, 450); } catch (eWB) {}
var wideT2 = 0, roundT2 = 0;
try {
if (midE2 > lowE2 * 0.9 + 0.008) wideT2 = 1;
else if (lowE2 > midE2 * 1.15 + 0.008) roundT2 = 1;
} catch (eWT2) {}
midWide += (wideT2 - midWide) * (1 - Math.exp(-dtA / ((wideT2 > midWide) ? 0.03 : 0.12)));
lowRound += (roundT2 - lowRound) * (1 - Math.exp(-dtA / ((roundT2 > lowRound) ? 0.03 : 0.12)));
} catch (eWB2) {}
} catch (eCP) {}
var syll = Math.pow(syllablePulse, 1.4) * 1.15 + targetOpen * 0.10;
if (!(syll > 0)) syll = 0; else if (syll > 1) syll = 1;
if (syllablePulse < 0.18) syll = 0;
else if (gateOpen && syll < 0.08 && targetOpen > 0.02) syll = 0.08;
kAt = 1 - Math.exp(-dtA / 0.025); kRl = 1 - Math.exp(-dtA / 0.045);
if (syll > lipEnv) lipEnv += (syll - lipEnv) * kAt; else lipEnv += (syll - lipEnv) * kRl;
} catch (eSYL) { kAt = 0.45; kRl = 0.28; if (targetOpen > lipEnv) lipEnv += (targetOpen - lipEnv) * kAt; else lipEnv += (targetOpen - lipEnv) * kRl; }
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

try { if (typeof legacyDrawFrame === "function" && legacyDrawFrame()) { requestAnimationFrame(frame); return; } } catch (e) {} /* takes render through the same glow renderer as the preview, so parked eye/mouth/orb spots never jump to the hardcoded mascot spots mid-take */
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
  try { if ((typeof avatarMode === "undefined" || !avatarMode) && typeof drawMascotFx === "function") drawMascotFx(dx, dy, dw, dh, paX, paY, bb, winking); } catch (eMF) {}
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
var TAKE_SLICE_MS = 3000;
var takeRecStartMs = 0;
var takeRecEndMs = 0;
function takeSliceMs() { return undefined; }
function takeMarkStart() { try { takeRecStartMs = Date.now(); takeRecEndMs = 0; } catch (e) {} }
function takeMarkStop() { try { takeRecEndMs = Date.now(); } catch (e) {} }
function takeDurationMs() { try { if (takeRecStartMs > 0 && takeRecEndMs >= takeRecStartMs) return takeRecEndMs - takeRecStartMs; if (takeRecStartMs > 0) return Date.now() - takeRecStartMs; } catch (e) {} return 0; }
function takeFloatBytes(v, n) { try { var b = new Uint8Array(n); var dv = new DataView(b.buffer); if (n === 4) dv.setFloat32(0, v, false); else dv.setFloat64(0, v, false); return b; } catch (e) { return null; } }
function takeWebmPatch(blob, durationMs) { try { if (!blob || !(durationMs > 0)) return Promise.resolve(blob); var headLen = 262144; try { if (blob.size < headLen) headLen = blob.size; } catch (eH) {} return blob.slice(0, headLen).arrayBuffer().then(function (ab) { try { var head = new Uint8Array(ab); var patched = false; var i = 0; for (i = 0; i + 6 < head.length; i++) { if (head[i] === 68 && head[i + 1] === 137) { var sz = head[i + 2]; if (sz === 132) { var fb = takeFloatBytes(durationMs, 4); if (fb) { head.set(fb, i + 3); patched = true; } break; } if (sz === 136) { var fb2 = takeFloatBytes(durationMs, 8); if (fb2) { head.set(fb2, i + 3); patched = true; } break; } } } for (i = 0; i + 6 < head.length; i++) { if (head[i] === 42 && head[i + 1] === 215 && head[i + 2] === 177 && head[i + 3] === 131) { head[i + 4] = 15; head[i + 5] = 66; head[i + 6] = 64; patched = true; break; } } if (patched) return new Blob([head, blob.slice(head.length)], { type: blob.type || "video/webm" }); return blob; } catch (eP) { return blob; } }, function () { return blob; }); } catch (e) { try { return Promise.resolve(blob); } catch (e2) { return blob; } } }
var watermarkDecal = new Image();
try { watermarkDecal.crossOrigin = "anonymous"; } catch (eCO) {}
function usesBundledTrack() {
try {
if (typeof customAudioUrl !== "undefined" && customAudioUrl) return false;
if (typeof bundledFallbackUrl !== "undefined" && bundledFallbackUrl) { try { var bs = ""; try { bs = song.getAttribute("src") || song.src || ""; } catch (eB) {} if (bs && bs === bundledFallbackUrl) return true; } catch (e) {} }
var s = "";
try { s = song.getAttribute("src") || ""; } catch (e) { s = ""; }
if (!s) { try { s = song.src || ""; } catch (e2) {} }
return playlistIdxFor(s) >= 0;
} catch (e) { return false; }
}
function drawExportWatermark() {

try {
if (!EXPORT_SONG_TAKE) return;
if (typeof usesBundledTrack === "function" && !usesBundledTrack()) return;
} catch (e) { return; }
try {
var label = "Artist: DroidShane   Song: Fill In The Blank";
try { var _li = playlistIdxFor(currentBundledKind()); if (_li >= 0) label = "Artist: DroidShane   Song: " + BUNDLED_PLAYLIST[_li].title; } catch (eL) {}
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

var GEMINI_KEY_LS = "sinfinite_gemini_api_key";
var GEMINI_KEY_LS_OLD = "sinfinite_gemini_key";
var GEMINI_ON_LS = "sinfinite_gemini_live_on";
var GEMINI_VOICE_LS = "sinfinite_gemini_voice";
var GEMINI_VOICES = ["Aoede", "Leda", "Zephyr", "Kore", "Puck", "Charon", "Fenrir"];
var GEMINI_DEMO_VIDS = { Aoede: ((window.SINFINITE_BASE||"")+"src/assets/video/sinfinite-intro-female.mp4"), Puck: ((window.SINFINITE_BASE||"")+"src/assets/video/sinfinite-intro-male.mp4") };
var GEMINI_DEMO_VOICE = "Aoede";
function geminiDemoVid(v) { try { var k = (v === "Puck") ? "Puck" : "Aoede"; return GEMINI_DEMO_VIDS[k]; } catch (e) { return ((window.SINFINITE_BASE||"")+"src/assets/video/sinfinite-intro-female.mp4"); } }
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

function geminiChatSpeak(clean, entry, fileBase) { return new Promise(function (resolve) { try { var use = false; try { use = geminiShouldUse(); } catch (eU) {} if (!use) { resolve({ fallback: true }); return; } var text = String(clean || "").slice(0, 4000); if (!text) { resolve({ fallback: true }); return; } try { if (typeof ensureGraph === "function") ensureGraph(); } catch (eG) {} try { if (typeof actx !== "undefined" && actx && actx.state === "suspended") actx.resume(); } catch (eR) {} var actxOk = false; try { actxOk = (typeof actx !== "undefined" && !!actx); } catch (eA) {} if (!actxOk) { resolve({ fallback: true }); return; } try { if (typeof song !== "undefined" && song && !song.paused) song.pause(); } catch (eP) {} try { lipEnv = 0; lipCeil = 0.25; lipFast = 0; lipSlow = 0; syllablePulse = 0; speechBase = 0; prevOnset = 0; consPinch = 0; midWide = 0; lowRound = 0; } catch (eL) {} try { visemeSchedule = null; } catch (eV) {} try { pendingVisemeSchedule = null; } catch (eV2) {} try { pendingVisemeText = null; } catch (eV3) {} var voice = "Aoede"; try { voice = geminiGetVoice(); } catch (eV0) {} var base = String(fileBase || "youmake_si_voice").replace(/\.(webm|mp4)$/i, ""); var silURI = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA"; var startSilence = function () { try { if (typeof chatEl !== "undefined" && chatEl) { chatEl.loop = true; chatEl.src = silURI; chatEl.load(); var pp = chatEl.play(); if (pp && pp.catch) pp.catch(function () {}); } } catch (eS) {} }; var cleanupSilence = function () { try { if (typeof chatEl !== "undefined" && chatEl) { try { chatEl.pause(); } catch (e1) {} try { chatEl.loop = false; } catch (e2) {} try { chatEl.removeAttribute("src"); chatEl.load(); } catch (e3) {} } } catch (e) {} }; var take = null; var takeError = null; var finished = false; var stopTake = function (cb) { try { if (!take || !take.rec) { cb(null); return; } var rec = take.rec; if (rec.state !== "recording") { cb(take); return; } var to = setTimeout(function () { cb(take); }, 2500); try { rec.onstop = function () { try { clearTimeout(to); } catch (eC) {} cb(take); }; } catch (eO) {} try { rec.requestData(); } catch (eR3) {} try { rec.stop(); } catch (eS2) { try { clearTimeout(to); } catch (eC2) {} cb(take); } } catch (e) { try { cb(take); } catch (e2) {} } }; var finishTake = function () { if (finished) return; finished = true; try { cleanupSilence(); } catch (eC7) {} try { visemeSchedule = null; } catch (eV4) {} stopTake(function (tk) { try { var blob = null, ext = "webm"; if (tk && tk.chunks && tk.chunks.length) { try { var mt = (tk.rec && tk.rec.mimeType) || ""; ext = (/mp4/i.test(mt)) ? "mp4" : "webm"; blob = new Blob(tk.chunks, { type: (ext === "mp4") ? "video/mp4" : "video/webm" }); } catch (eB) { blob = null; } } try { if (tk && tk.vtracks) { for (var svi = 0; svi < tk.vtracks.length; svi++) { try { tk.vtracks[svi].stop(); } catch (eVs) {} } } } catch (eSv) {} var takes = null; try { var _gv = "gemini-" + String(voice || "Aoede").toLowerCase(); try { if (typeof getActiveVoiceSlug === "function") _gv = getActiveVoiceSlug(_gv); } catch (eGV2) {} takes = addReplyTakes(entry, base, _gv); } catch (eA3) {} var err0 = takeError; if (!blob && !err0) err0 = "the recorder captured nothing"; try { if (takes) takes.ready(blob, ext, err0); } catch (eR5) {} try { if (typeof EXPORT_BLEND !== "undefined") EXPORT_BLEND = false; } catch (eE) {} resolve({ ok: true, blob: blob, ext: ext, takeError: err0 }); } catch (e) { try { resolve({ fallback: true }); } catch (e2) {} } }); }; var liveTake = function () { try { take = null; takeError = null; try { if (typeof startChatTake === "function") { take = startChatTake(); if (take && take.error) { takeError = take.error; take = null; } } } catch (eT2) { take = null; } try { if (take && take.rec) take.rec.start(1000); } catch (eR22) { take = null; takeError = takeError || "the recorder would not start"; } startSilence(); var t0 = 0; try { t0 = performance.now(); } catch (eT0) {} var overallTo = setTimeout(function () { try { geminiLiveStop(); } catch (eS3) {} }, 120000); speakWithGeminiLive(text, actx, analyser, mediaDest).then(function (lr) { try { try { clearTimeout(overallTo); } catch (eC3) {} if (!lr || lr.fallback) { try { cleanupSilence(); } catch (eC4) {} stopTake(function () { try { resolve({ fallback: true }); } catch (eR4) {} }); return; } try { t0 = performance.now(); } catch (eT3) {} var tailIv = setInterval(function () { try { try { if (typeof analyser !== "undefined" && analyser && typeof td !== "undefined" && td) { analyser.getByteTimeDomainData(td); var pk = 0; for (var q = 0; q < td.length; q += 7) { var vv = Math.abs(td[q] - 128) / 128; if (vv > pk) pk = vv; } if (pk > 0.03) { try { t0 = performance.now(); } catch (eT2b) {} } } } catch (ePk) {} var el = 0; try { el = performance.now() - t0; } catch (eEl) { el = 9999; } if (el > 3000) { try { clearInterval(tailIv); } catch (eC5) {} finishTake(); } } catch (e) {} }, 150); setTimeout(function () { try { clearInterval(tailIv); } catch (eC6) {} if (!finished) finishTake(); }, 60000); } catch (e) { try { cleanupSilence(); } catch (eC8) {} try { resolve({ fallback: true }); } catch (e2) {} } }, function (eJ) { try { clearTimeout(overallTo); } catch (eC9) {} try { cleanupSilence(); } catch (eC0) {} stopTake(function () { try { resolve({ fallback: true }); } catch (e2) {} }); }); } catch (e) { try { resolve({ fallback: true }); } catch (e2) {} } }; var restTake = function (pieces, sr) { try { var rate = sr || GEMINI_SR; var total = 0, i; for (i = 0; i < pieces.length; i++) total += pieces[i].length; if (!total) { liveTake(); return; } var buf = null; try { buf = actx.createBuffer(1, total, rate); } catch (eB0) { liveTake(); return; } try { var chd = buf.getChannelData(0); var pos = 0; for (i = 0; i < pieces.length; i++) { chd.set(pieces[i], pos); pos += pieces[i].length; } } catch (eCpy) { liveTake(); return; } var gain = null; try { gain = actx.createGain(); gain.gain.value = 0.5; try { gain.channelCount = 2; gain.channelCountMode = "explicit"; gain.channelInterpretation = "speakers"; } catch (eUp) {} gain.connect(actx.destination); try { gain.connect(analyser); } catch (eG1) {} try { gain.connect(mediaDest); } catch (eG2) {} try { if (typeof splitNode !== "undefined" && splitNode) gain.connect(splitNode); } catch (eSp2) {} } catch (eG0) { liveTake(); return; } var src = null; try { src = actx.createBufferSource(); src.buffer = buf; src.connect(gain); } catch (eO0) { liveTake(); return; } startSilence(); take = null; takeError = null; try { if (typeof startChatTake === "function") { take = startChatTake(); if (take && take.error) { takeError = take.error; take = null; } } } catch (eT) { take = null; } try { if (take && take.rec) take.rec.start(100); } catch (eR2) { take = null; takeError = takeError || "the recorder would not start"; } var safetyMs = 30000; try { safetyMs = Math.min(180000, Math.max(8000, (buf.duration + 2) * 1000)); } catch (eSf) {} var safety = setTimeout(function () { finishTake(); }, safetyMs); try { geminiLiveSources.push(src); } catch (ePu) {} try { src.onended = function () { try { var k = geminiLiveSources.indexOf(src); if (k >= 0) geminiLiveSources.splice(k, 1); } catch (eK2) {} setTimeout(function () { try { clearTimeout(safety); } catch (eCs) {} finishTake(); }, 3000); }; } catch (eOe) {} setTimeout(function () { try { src.start(0); } catch (eSt) { try { clearTimeout(safety); } catch (eCt) {} finishTake(); } }, 150); try { geminiStatus("Gemini Voice (" + voice + ")"); } catch (eS6) {} } catch (e) { liveTake(); } }; try { if (typeof geminiRestSynth === "function") { geminiRestSynth(text, voice).then(function (rr) { try { if (rr && rr.ok && rr.pieces && rr.pieces.length) { restTake(rr.pieces, rr.sr || GEMINI_SR); return; } liveTake(); } catch (eR9) { liveTake(); } }, function () { liveTake(); }); } else { liveTake(); } } catch (eK) { liveTake(); } } catch (e) { try { resolve({ fallback: true }); } catch (e2) {} } }); }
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
var GEMINI_VOICE_SAMPLES = { aoede: ((window.SINFINITE_BASE||"")+"src/assets/audio/gemini-aoede.mp3"), leda: ((window.SINFINITE_BASE||"")+"src/assets/audio/gemini-leda.mp3"), zephyr: ((window.SINFINITE_BASE||"")+"src/assets/audio/gemini-zephyr.mp3"), kore: ((window.SINFINITE_BASE||"")+"src/assets/audio/gemini-kore.mp3"), puck: ((window.SINFINITE_BASE||"")+"src/assets/audio/gemini-puck.mp3"), charon: ((window.SINFINITE_BASE||"")+"src/assets/audio/gemini-charon.mp3"), fenrir: ((window.SINFINITE_BASE||"")+"src/assets/audio/gemini-fenrir.mp3") };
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


