var selectedMorph = -1;
var morphCardMasters = [];

function masterOf(mi) {
try {
var guard = 0;
while (mi !== undefined && mi !== null && MORPHS[mi] && MORPHS[mi].mirrorOf !== undefined && MORPHS[mi].mirrorOf !== null && guard < 50) {
mi = MORPHS[mi].mirrorOf; guard++;
}
} catch (e) {}
return mi;
}
function mirrorCount(masterIdx) {
var n = 0;
try { for (var k = 0; k < MORPHS.length; k++) { if (k !== masterIdx && masterOf(k) === masterIdx) n++; } } catch (e) {}
return n;
}

function pushMirrorParams(masterIdx) {
try {
var src = MORPHS[masterIdx];
if (!src) return;
for (var k = 0; k < MORPHS.length; k++) {
if (k === masterIdx) continue;
var m = MORPHS[k];
if (!m || m.mirrorOf === undefined || m.mirrorOf === null) continue;
if (masterOf(k) !== masterIdx) continue;
m.on = src.on; m.mode = src.mode; m.dir = src.dir; m.ang = src.ang || 0;
m.str = src.str; m.shape = src.shape; m.r = src.r;
m.corner = (src.corner === undefined) ? 0 : src.corner;
m.inner = (src.inner === undefined) ? 0.7 : src.inner;
m.feather = (src.feather === undefined) ? 2 : src.feather;
m.press = (src.press === undefined) ? 0 : src.press;
m.cross = (src.cross === undefined) ? 0 : src.cross;
m.saturn = (src.saturn === undefined) ? 0 : src.saturn;
m.purse = (src.purse === undefined) ? 0 : src.purse;
m.crescent = (src.crescent === undefined || src.crescent === null) ? 5 : src.crescent;
m.master = (src.master === undefined) ? 1 : src.master;
m.widen = (src.widen === undefined) ? 1 : src.widen;
m.heighten = (src.heighten === undefined) ? 1 : src.heighten;
if (src.ph !== undefined) m.ph = src.ph;
if (src.boostUntil) m.boostUntil = src.boostUntil;
}
} catch (e) {}
}
var LIP_GAUGE = {r:{min:0.04,def:0.082,max:0.152},str:{min:0,def:2.5,max:5},corner:{min:-2,def:-1,max:4},cross:{min:-1,def:0.8,max:1},feather:{min:0,def:12,max:18},saturn:{min:-1,def:-0.4,max:0.2},purse:{min:-1,def:0,max:1},master:{min:0,def:1,max:2},widen:{min:0.03,def:1,max:2},heighten:{min:0.03,def:1,max:2}};
var LIP_GAUGE_INV = {saturn:1,purse:1};





var LIP_GAUGE_EASE = {corner:{up:1.4},cross:{down:1.5}};
function lipGaugeToPhys(k,n){try{var d=LIP_GAUGE[k];if(!d)return +n||0;n=Math.min(10,Math.max(1,Math.round(+n||5)));var v;if(n>=5){var t=(n-5)/5;try{var eU=(LIP_GAUGE_EASE[k]||{}).up||1;if(eU!==1)t=Math.pow(t,eU);}catch(eEU){}v=d.def+t*(d.max-d.def);}else{var t2=(5-n)/4;try{var eD=(LIP_GAUGE_EASE[k]||{}).down||1;if(eD!==1)t2=Math.pow(t2,eD);}catch(eED){}v=d.def-t2*(d.def-d.min);}if(LIP_GAUGE_INV[k])v=d.def-(v-d.def);return Math.min(d.max,Math.max(d.min,v));}catch(e){return +n||0;}}
function lipPhysToGauge(k,v){try{var d=LIP_GAUGE[k];if(!d)return Math.round(+v||0);v=Math.min(d.max,Math.max(d.min,+v||0));if(LIP_GAUGE_INV[k])v=d.def-(v-d.def);var vv=Math.min(d.max,Math.max(d.min,v));var n=(vv>=d.def)?5+5*(vv-d.def)/Math.max(1e-9,(d.max-d.def)):5+4*(vv-d.def)/Math.max(1e-9,(d.def-d.min));return Math.min(10,Math.max(1,Math.round(n)));}catch(e){return 5;}}
function lipGaugeRow(label,key,mp,tip){var def=LIP_GAUGE[key].def;var n=lipPhysToGauge(key,(mp[key]===undefined)?def:mp[key]);return '<div class="srow"><span>'+label+'</span><input type="range" data-m="'+key+'" data-g="1" min="1" max="10" step="1" value="'+n+'" title="'+tip+'"><output>'+n+'</output></div>';}
function crescentGlyph(v){try{v=+v||5;if(v<=3.5)return"∩";if(v>=6.5)return"∪";return"—";}catch(e){return"—";}}
function crescentText(v){try{v=Math.min(10,Math.max(1,+v||5));return v.toFixed(1)+" "+crescentGlyph(v);}catch(e){return"5.0 —";}}
function crescentRow(mp){try{var v=(mp.crescent===undefined||mp.crescent===null)?5:+mp.crescent;v=Math.min(10,Math.max(1,v));return'<div class="srow"><span>Crescent</span><input type="range" data-m="crescent" min="1" max="10" step="0.5" value="'+v+'" title="Curves the lip-parting seam: 1 = ∩ frown arch, 5 = — flat line, 10 = ∪ smile/smirk cup"><output>'+crescentText(v)+'</output></div>';}catch(e){return"";}}
function cardIndexForMorph(mi) {try {
var master = masterOf(mi);
for (var c = 0; c < morphCardMasters.length; c++) if (morphCardMasters[c] === master) return c;
} catch (e) {}
return -1;
}

function syncMasterCard(mi) {
try {
var ci = cardIndexForMorph(mi);
if (ci >= 0 && typeof syncMorphRow === "function") syncMorphRow(ci);
} catch (e) {}
}
function morphModeOptions(sel, mp) {



return MORPH_MODES.filter(function (k) { try { if (k === "split" && !isLipSyncCard(mp)) return false; } catch (eF) {} return true; }).map(function (k) {
var info = MORPH_INFO[k];
var dis = "";
try { if (k === "split" && !splitAllowedFor(mp)) dis = " disabled"; } catch (eD) {}
return '<option value="' + k + '"' + (sel === k ? " selected" : "") + dis + '>' + info.emoji + " " + info.label + "</option>";
}).join("");
}
function splitAllowedFor(mp) {
try {
var sh = (mp && mp.shape) || "circle";
return sh === "saucer" || sh === "oval";
} catch (e) { return false; }
}
function isLipSyncCard(mp){try{return !!(mp && typeof mp.label === "string" && /lip sync/i.test(mp.label));}catch(e){return false;}}
function morphDirValue(mp) {
if (mp.ang) {
var n = ((mp.ang % 180) + 180) % 180;
if (n > 4 && n < 176 && Math.abs(n - 90) > 4) return "free";
}
return (mp.dir === "h") ? "h" : "v";
}
function morphShapeOptions(sel) {
try {
return MORPH_SHAPES.map(function (k) {
var info = (typeof MORPH_SHAPE_INFO !== "undefined" && MORPH_SHAPE_INFO[k]) || { label: k, emoji: "" };
return '<option value="' + k + '"' + (sel === k ? " selected" : "") + '>' + (info.emoji ? info.emoji + " " : "") + info.label + "</option>";
}).join("");
} catch (e) { return '<option value="circle">Circle</option>'; }
}
function syncMorphRow(ci) {

var ctn = document.getElementById("morphList");
if (!ctn || !ctn.children[ci]) return;
var mi = (typeof morphCardMasters !== "undefined" && morphCardMasters[ci] !== undefined) ? morphCardMasters[ci] : ci;
if (!MORPHS[mi]) return;
var card = ctn.children[ci], mp = MORPHS[mi];
var set = function (key, val) {
var inp = card.querySelector('[data-m="' + key + '"]');
if (!inp) return;
if (inp.getAttribute("data-g") === "1" && typeof lipPhysToGauge === "function" && LIP_GAUGE[key]) {
var n = lipPhysToGauge(key, val);
inp.value = n;
var out = inp.parentElement.querySelector("output");
if (out) out.textContent = n;
return;
}
inp.value = val;
var out = inp.parentElement.querySelector("output");
if (out) out.textContent = (key === "mode" || key === "dir" || key === "shape") ? "" : (+val).toFixed(2);
};
set("mode", mp.mode); set("dir", morphDirValue(mp));
try {
var curShape = (mp.shape && typeof MORPH_SHAPE_INFO !== "undefined" && MORPH_SHAPE_INFO[mp.shape]) ? mp.shape : "circle";
card.querySelectorAll('[data-shape]').forEach(function (b) {
var on2 = b.getAttribute("data-shape") === curShape;
b.classList.toggle("picked", on2);
try { b.setAttribute("aria-pressed", on2 ? "true" : "false"); } catch (e) {}
});
} catch (e) {}
set("r", mp.r); set("str", (mp.str === undefined) ? 1 : mp.str);
set("corner", (mp.corner === undefined) ? 0 : mp.corner);
set("cross", (mp.cross === undefined) ? 0 : mp.cross);
set("feather", (mp.feather === undefined) ? 2 : mp.feather);
set("saturn", (mp.saturn === undefined) ? 0 : mp.saturn);
set("purse", (mp.purse === undefined) ? 0 : mp.purse);
try{var cv=(mp.crescent===undefined||mp.crescent===null)?5:+mp.crescent;cv=Math.min(10,Math.max(1,cv));var ci2=card.querySelector('[data-m="crescent"]');if(ci2){ci2.value=cv;var co=ci2.parentElement.querySelector("output");if(co)co.textContent=crescentText(cv);}}catch(e){}
set("master", (mp.master === undefined) ? 1 : mp.master);
set("widen", (mp.widen === undefined) ? 1 : mp.widen);
set("heighten", (mp.heighten === undefined) ? 1 : mp.heighten);
var on = card.querySelector('[data-m="on"]');
if (on) on.checked = !!mp.on;
var hint = card.querySelector("[data-m-hint]");
if (hint) {
var t = MORPH_INFO[mp.mode].emoji + " " + MORPH_INFO[mp.mode].desc;
try { if (mirrorCount(mi) > 0) t += " · ×" + (mirrorCount(mi) + 1) + " orbs share this card — all mimic these settings."; } catch (e) {}
hint.textContent = t;
}
}

function shapePickButtons(sel) {
var shapes = ["circle", "oval", "tubulous", "saucer", "pyramid"];
var tips = { circle: "Circle — a plain ring", oval: "Oval — Saturn-ring lip (tall ring)", tubulous: "Tubulous — a tube", saucer: "Saucer — bulb pins the philtrum down, rim flaps the lips", pyramid: "Pyramid — a triangle pointing down the arrow" };
var icons = {
circle: '<svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="9" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>',
oval: '<svg viewBox="0 0 28 28" aria-hidden="true"><ellipse cx="14" cy="14" rx="8" ry="10" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>',
tubulous: '<svg viewBox="0 0 28 28" aria-hidden="true"><rect x="9" y="4" width="10" height="20" rx="5" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="14" y1="8" x2="14" y2="20" stroke="currentColor" stroke-width="1.6"/></svg>',
saucer: '<svg viewBox="0 0 28 28" aria-hidden="true"><ellipse cx="14" cy="17" rx="10" ry="4" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M8 15 A6 5 0 0 1 20 15" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>',
pyramid: '<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M14 24 L5 8 L23 8 Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></svg>'
};
return shapes.map(function (k) {
var on = (k === sel);
return '<button type="button" data-shape="' + k + '" class="shapeBtn' + (on ? " picked" : "") + '" aria-pressed="' + (on ? "true" : "false") + '" aria-label="' + tips[k] + '" title="' + tips[k] + '">' + icons[k] + '</button>';
}).join("");
}
function renderMorphs() {
var ctn = document.getElementById("morphList");
if (!ctn) return;
ctn.innerHTML = "";

var masters = [];
for (var m0 = 0; m0 < MORPHS.length; m0++) {
if (MORPHS[m0] && (MORPHS[m0].mirrorOf === undefined || MORPHS[m0].mirrorOf === null)) masters.push(m0);
}
morphCardMasters = masters.slice();
var openMaster = -1;
try { openMaster = masterOf(selectedMorph); } catch (e) {}
for (var ci0 = 0; ci0 < masters.length; ci0++) {
(function (mp, mi, ci) {
var d = document.createElement("div");

d.className = "morph" + ((mi === openMaster) ? "" : " closed");

var baseName = "Point " + (ci + 1);
var reps = 1;
try { reps = mirrorCount(mi) + 1; } catch (e) {}
var dispName = (mp.label && typeof mp.label === "string" && mp.label)
? mp.label.slice(0, 40) : baseName;
if (reps > 1) dispName += " ×" + reps;

var isLipCard = isLipSyncCard(mp);
var lipRows = "";
var sizeRow = '<div class="srow"><span>Size</span><input type="range" data-m="r" min="0.04" max="0.15" step="0.005" value="' + mp.r + '" title="How big the point is"><output>' + (+mp.r).toFixed(2) + '</output></div>';
var strRow = '<div class="srow"><span>Strength</span><input type="range" data-m="str" min="0" max="5" step="0.01" value="' + ((mp.str === undefined) ? 1 : mp.str) + '" title="0 = mouth off … 5 = max pull (your Goldilocks 2.50 is mid-range)"><output>' + (+((mp.str === undefined) ? 1 : mp.str)).toFixed(2) + '</output></div>';
if (isLipCard) {
sizeRow = lipGaugeRow("Size", "r", mp, "Size 1…10, 5 is the default middle — 10 is the biggest opening, 1 the smallest");
strRow = lipGaugeRow("Strength", "str", mp, "Strength 1…10, 5 is resting default — 6 7 8 9 10 open exposing, 4 3 2 1 closed implosion (skin meets + crease, never doubled)");
lipRows =
lipGaugeRow("Master", "master", mp, "Master 1…10 — a master size for every other slider: 5 leaves them exactly as set, 1 calms them flat, 10 doubles them") +
lipGaugeRow("Corners", "corner", mp, "Corners 1…10, 5 is the default middle — 10 sweeps the mouth wide open, 1 tucks it flat") +
lipGaugeRow("Cross", "cross", mp, "Cross 1…10, 5 is the default middle — 10 throws the opening to the TOP lip, 1 to the BOTTOM lip") +
lipGaugeRow("Feather", "feather", mp, "Feather 1…10, 5 is the default middle — 10 melts the edge wide open, 1 leaves a sharp flat edge") +
lipGaugeRow("Saturn", "saturn", mp, "Saturn 1…10, 5 is the default middle — 10 implodes the mouth inward horizontally (black-hole collapse), 4-2 suck it down, 1 smacks it flat into a pancake") +
lipGaugeRow("Purse", "purse", mp, "Purse 1…10, 5 is the default middle — 10 spreads the mouth wide open, 1 gathers it flat shut") +
((isLipCard && mp.mode === "split") ? crescentRow(mp) : "") +
lipGaugeRow("Widen", "widen", mp, "Widen 1…10, 5 keeps the tuned width — 10 opens twice as wide, 1 gathers to half, height never moves. Resamples the photo wider, never smears it") +
lipGaugeRow("Heighten", "heighten", mp, "Heighten 1…10, 5 keeps the tuned height — 10 opens twice as tall, 1 sits half as tall, the lip line stays flat. Resamples the photo taller, never smears it");
}
d.innerHTML =
'<div class="morph-head"><label><input type="checkbox" data-m="on"' + (mp.on ? " checked" : "") + "> " + (ci + 1) + " · " + dispName + '</label>' +
'<span class="morph-btns"><button type="button" data-m-prev title="Preview this point for ~2 seconds">▶</button></span></div>' +
'<div class="srow"><span>Motion</span><select data-m="mode" title="Split is a lip motion — saucer + Saturn-ring (oval) outlines only">' + morphModeOptions(mp.mode, mp) + '</select><output></output></div>' +
'<div class="srow"><span>Arrow</span><select data-m="dir">' +
'<option value="v"' + (morphDirValue(mp) === "v" ? " selected" : "") + '>↑↓ up-down</option>' +
'<option value="h"' + (morphDirValue(mp) === "h" ? " selected" : "") + '>←→ side-side</option>' +
'<option value="free"' + (morphDirValue(mp) === "free" ? " selected" : "") + '>✳ twisted</option>' +
'</select><output></output></div>' +
'<div class="srow shapesrow"><span>Shape</span><div class="shapePick" role="group" aria-label="Guide shape">' + shapePickButtons((mp.shape && MORPH_SHAPE_INFO[mp.shape]) ? mp.shape : "circle") + '</div><output></output></div>' +
sizeRow +
strRow +
lipRows +
'<div class="morph-hint" data-m-hint>' + MORPH_INFO[mp.mode].emoji + " " + MORPH_INFO[mp.mode].desc + (reps > 1 ? " · ×" + reps + " orbs share this card — all mimic these settings." : "") + "</div>" +
'<div class="morph-foot">' + (isLipCard ? '<button type="button" data-m-center title="Reset this card to the middle — every gauge back to 5 (Strength 2.5, Master 1, Corners -1, Cross 0.8, Inside 0.7, Feather 12, Saturn -0.4, Purse 0, Press 0 — the Fine-Tune card also re-seats onto the lips)">◎ Center</button>' : '') + '<button type="button" data-m-dup title="Add an exact replica orb driven by this same card">⧉ Replicate</button></div>';
ctn.appendChild(d);

var head = d.querySelector(".morph-head");
if (head) head.addEventListener("click", function (e) {
try {
if (e.target && e.target.closest && e.target.closest("button,input,label,select")) return;
} catch (e2) {}
d.classList.toggle("closed");
});
d.querySelector('[data-m="on"]').addEventListener("change", function (e) {
try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) { e.target.checked = mp.on; return; } } catch (ePL) {}
mp.on = e.target.checked;
try { pushMirrorParams(mi); } catch (e2) {}
});
d.querySelector('[data-m="mode"]').addEventListener("change", function (e) {
try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) { e.target.value = mp.mode; try { syncMorphRow(ci); } catch (eS) {} return; } } catch (ePL) {}
var wasLip = (mp.mode === "split" || mp.mode === "flap");
var prevMode = mp.mode;
mp.mode = e.target.value;
if (mp.mode === "split") {
var okShape = true, okLip = true;
try { okShape = splitAllowedFor(mp); } catch (eSA) { okShape = true; }
try { okLip = isLipSyncCard(mp); } catch (eSL) { okLip = true; }
if (!okShape || !okLip) {
mp.mode = prevMode;
try { e.target.value = prevMode; } catch (eRV) {}
try { if (typeof note === "function") note(!okLip ? "Split lives on the Lip Sync Fine-Tune card." : "Split lives on saucer + Saturn-ring ovals — tap the 🛸 (or oval) shape first, then Split."); } catch (eN) {}
try { syncMorphRow(ci); } catch (eS2) {}
return;
}
}
try { mp.boostUntil = performance.now() + 1500; } catch (e2) {}
try { pushMirrorParams(mi); } catch (e2) {}
var isLip = (mp.mode === "split" || mp.mode === "flap");
if (wasLip !== isLip && typeof renderMorphs === "function") {

try { renderMorphs(); } catch (e3) {}
try { if (typeof openMorphCard === "function") openMorphCard(mi); } catch (e3) {}
} else syncMorphRow(ci);
});
d.querySelector('[data-m="dir"]').addEventListener("change", function (e) {
try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) { e.target.value = morphDirValue(mp); try { syncMorphRow(ci); } catch (eS) {} return; } } catch (ePL) {}
if (e.target.value === "free") { if (!mp.ang) mp.ang = 25; }
else { mp.dir = e.target.value; mp.ang = 0; }
try { pushMirrorParams(mi); } catch (e2) {}
syncMorphRow(ci);
});

var shpBtns = d.querySelectorAll('[data-shape]');
shpBtns.forEach(function (b) {
b.addEventListener("click", function () {
try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) return; } catch (ePL) {}
var k = b.getAttribute("data-shape");
mp.shape = (MORPH_SHAPES.indexOf(k) >= 0) ? k : "circle";
try { pushMirrorParams(mi); } catch (e2) {}
try {
var modeSel = d.querySelector('[data-m="mode"]');
if (modeSel) { var spOpt = modeSel.querySelector('option[value="split"]'); if (spOpt) spOpt.disabled = !splitAllowedFor(mp); }
} catch (eSO) {}
syncMorphRow(ci);
});
});
["r", "str", "corner", "cross", "feather", "saturn", "purse", "master", "crescent"].forEach(function (key) {
var inp = d.querySelector('[data-m="' + key + '"]');
if (!inp) return;
var out = inp.parentElement.querySelector("output");
var isG = (inp.getAttribute("data-g") === "1");
var upd = function () {
try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) { try { syncMorphRow(ci); } catch (eS) {} return; } } catch (ePL) {}
if (key === "crescent") {
var cv = Math.min(10, Math.max(1, parseFloat(inp.value) || 5));
cv = Math.round(cv * 2) / 2;
mp.crescent = cv;
try { pushMirrorParams(mi); } catch (e2) {}
if (out) out.textContent = crescentText(cv);
try { inp.value = cv; } catch (eCV) {}
return;
}
if (isG) {
var n = Math.min(10, Math.max(1, Math.round(parseFloat(inp.value) || 5)));
mp[key] = lipGaugeToPhys(key, n);
try { pushMirrorParams(mi); } catch (e2) {}
if (out) out.textContent = n;
} else {
var v = parseFloat(inp.value);
mp[key] = v;
try { pushMirrorParams(mi); } catch (e2) {}
if (out) out.textContent = v.toFixed(2);
}


try { if (key === "feather" && typeof invalidateMouthVignetteCache === "function") invalidateMouthVignetteCache(); } catch (eVC) {}
};
inp.addEventListener("input", upd);
inp.addEventListener("change", upd);
});
var pv = d.querySelector("[data-m-prev]");
if (pv) pv.addEventListener("click", function () {
try { mp.boostUntil = performance.now() + 2000; pushMirrorParams(mi); } catch (e2) {}

try { if (typeof hideGuidesForTake === "function") hideGuidesForTake(); } catch (e3) {}
try { previewUntil = performance.now() + 2100; } catch (e3) {}
(function (tok) {
setTimeout(function () {
try {
if (tok !== previewUntil) return;
var songPlaying = false, chatPlaying = false;
try { songPlaying = (typeof song !== "undefined" && song && !song.paused); } catch (e4) {}
try { chatPlaying = (typeof chatEl !== "undefined" && chatEl && !chatEl.paused); } catch (e4) {}
if (songPlaying || chatPlaying) return;
if (typeof restoreGuidesAfterTake === "function") restoreGuidesAfterTake();
} catch (e4) {}
}, 2150);
})(previewUntil);
note("👀 Previewing Point " + (ci + 1) + " (" + MORPH_INFO[mp.mode].label + ") — watch it for ~2 seconds.");
});
var dup = d.querySelector("[data-m-dup]");
if (dup) dup.addEventListener("click", function () { try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) return; } catch (ePL) {} replicateMorph(mi); });
var ctr = d.querySelector("[data-m-center]");
if (ctr) ctr.addEventListener("click", function () { try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) return; } catch (ePL) {} centerLipCard(mi); });
d.addEventListener("pointerdown", function () {

selectedMorph = mi;
markSelectedMorph();
});
})(MORPHS[masters[ci0]], masters[ci0], ci0);
}
}
function replicateMorph(mi) {
try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) return; } catch (ePL) {}
try {

var master = masterOf(mi);
if (!MORPHS || !MORPHS[master]) return;
if (MORPHS.length >= 20) { note("⚠ Point limit reached (20) — reset to start fresh."); return; }
if (mirrorCount(master) >= 2) { note("✋ Only 2 copies per point — 3 orbs share this card, and the canvas can't hold more."); return; }
var src = MORPHS[master];
var copy = {
x: Math.min(0.97, Math.max(0.03, src.x + 0.04)),
y: Math.min(0.97, Math.max(0.03, src.y + 0.04)),
r: src.r, on: !!src.on, mode: src.mode, dir: src.dir, ang: src.ang || 0,
str: (src.str === undefined) ? 1 : src.str,
corner: (src.corner === undefined) ? 0 : src.corner,
cross: (src.cross === undefined) ? 0 : Math.min(1, Math.max(-1, +src.cross || 0)),
inner: (src.inner === undefined) ? 0.7 : src.inner,
feather: (src.feather === undefined) ? 2 : src.feather,
press: (src.press === undefined) ? 0 : src.press,
saturn: (src.saturn === undefined) ? 0 : src.saturn,
purse: (src.purse === undefined) ? 0 : src.purse,
crescent: (src.crescent === undefined || src.crescent === null) ? 5 : src.crescent,
master: (src.master === undefined) ? 1 : src.master,
widen: (src.widen === undefined) ? 1 : src.widen,
heighten: (src.heighten === undefined) ? 1 : src.heighten,
shape: (src.shape && MORPH_SHAPE_INFO[src.shape]) ? src.shape : "circle",
ph: (src.ph !== undefined ? src.ph : 0),
layFlat: !!src.layFlat,
mirrorOf: master
};
MORPHS.push(copy);
var ni = MORPHS.length - 1;
renderMorphs();
try { popToMorph(ni); } catch (e) { try { selectedMorph = ni; markSelectedMorph(); } catch (e2) {} }
var addedCard = -1;
try { if (typeof cardIndexForMorph === "function") addedCard = cardIndexForMorph(master); } catch (e2) {}
note("⧉ Second orb on Point " + (addedCard + 1) + " — same card drives both, so they mimic each other. Drag the copy somewhere new.");
} catch (e) {}
}

function centerLipCard(mi) {
try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) return; } catch (ePL) {}
try {
var master = masterOf(mi);
if (!MORPHS || !MORPHS[master]) return;
var mp = MORPHS[master];
mp.str = 2.5; mp.corner = -1; mp.cross = 0.8; mp.inner = 0.7; mp.feather = 12; mp.saturn = -0.4; mp.purse = 0; mp.press = 0; mp.master = 1; mp.widen = 1; mp.heighten = 1; mp.crescent = 5;
if (typeof mp.label === "string" && mp.label === "Lip Sync Fine-Tune") {



mp.dir = "v"; mp.ang = 0;
mp.on = true;


try {
var hd = (typeof herDemoMorphs === "function") ? herDemoMorphs() : null;
var ft = null;
if (hd) for (var hi = 0; hi < hd.length; hi++) { if (hd[hi] && hd[hi].label === "Lip Sync Fine-Tune") { ft = hd[hi]; break; } }
if (ft) { mp.x = ft.x; mp.y = ft.y; mp.r = ft.r; }
else { mp.x = 0.5136743523537547; mp.y = 0.6322167670371898; mp.r = 0.082; }
} catch (eFT) { mp.x = 0.5136743523537547; mp.y = 0.6322167670371898; mp.r = 0.082; }
}
try { pushMirrorParams(master); } catch (e) {}
try { if (typeof invalidateMouthVignetteCache === "function") invalidateMouthVignetteCache(); } catch (eVC) {}
try { renderMorphs(); } catch (e2) {}
try { if (typeof openMorphCard === "function") openMorphCard(master); } catch (e3) {}
try { if (typeof syncMorphRow === "function") syncMorphRow(typeof cardIndexForMorph === "function" ? cardIndexForMorph(master) : master); } catch (e4) {}
note("◎ Centered to the Goldilocks middle — tap 💾 Save points to keep it.");
} catch (e) {}
}
function resetCal() {

try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) return; } catch (ePL) {}
GUIDES = false;
stage.style.touchAction = "none";
try { if (typeof syncGuidesBtn === "function") syncGuidesBtn(); } catch (e) {}
resetMorphs();
selectedMorph = -1;
try { markSelectedMorph(); setOpenMorph(-1); } catch (e) {}
collapseAllMods();
}

function syncApplyBtn() {
try {
var b = document.getElementById("applyBtn");
if (!b) return;
if (typeof song !== "undefined" && song && !song.paused) {
b.textContent = "⏸ Pause";
b.title = "Pause the song (stay in the editor)";
} else {
b.textContent = "⏏️ Save & Play";
b.title = "Hide the boxes, fold the modules, and play the song from here";
}
} catch (e) {}
}
(function () {
var __ab0 = null;
try { __ab0 = document.getElementById("applyBtn"); } catch (e0) {}
if (!__ab0) return;
__ab0.addEventListener("click", function () {
try { if (typeof song !== "undefined" && song && !song.paused) { song.pause(); return; } } catch (e) {}
try { if (typeof collapseAllMods === "function") collapseAllMods(); } catch (e) {}
try {
if (typeof ensureGraph === "function") ensureGraph();
if (typeof actx !== "undefined" && actx && actx.state === "suspended") actx.resume();
} catch (e) {}
try { if (typeof hideGuidesForTake === "function") hideGuidesForTake(); } catch (e) {}
try { var __ab = document.getElementById("applyBtn"); if (typeof toggleTrackPlay === "function") toggleTrackPlay({ anchor: __ab }); else if (typeof playSong === "function") playSong(); } catch (eP) {}
});
})();
function collapseAllMods() {
document.querySelectorAll("#calPanel .mod").forEach(function (m) { m.classList.add("collapsed"); });
}
function markSelectedMorph() {
var ctn = document.getElementById("morphList");
if (!ctn) return;

var openMaster = -2;
try { openMaster = masterOf(selectedMorph); } catch (e) {}
for (var i = 0; i < ctn.children.length; i++) {
var mi2 = (typeof morphCardMasters !== "undefined" && morphCardMasters[i] !== undefined) ? morphCardMasters[i] : i;
ctn.children[i].classList.toggle("selected", mi2 === openMaster);
}
}

var openCardCi = -1;
function setOpenMorph(i) {
openCardCi = i;
var ctn = document.getElementById("morphList");
if (!ctn) return;
for (var k = 0; k < ctn.children.length; k++) {
if (k === i) ctn.children[k].classList.remove("closed");
else ctn.children[k].classList.add("closed");
}
}

function openMorphCard(mi) {

if (typeof isAvatar === "function" && !isAvatar()) return -1;
try { if (document.getElementById("calPanel").hidden && typeof showPanel === "function") showPanel("cal"); } catch (e0) {}
try { if (typeof syncCalDock === "function") syncCalDock(); } catch (e0) {}
try { if (typeof flashCollapseBar === "function") flashCollapseBar(); } catch (eF) {} try { if (typeof flashFlowBar === "function") flashFlowBar(); } catch (eF2) {}
var mod = document.querySelector('#calPanel .mod[data-mod="morphs"]');
if (mod) {
document.querySelectorAll("#calPanel .mod").forEach(function (m) { if (m !== mod) m.classList.add("collapsed"); });
mod.classList.remove("collapsed");
}

var ci = -1;
try { ci = cardIndexForMorph(mi); } catch (e0) {}
if (ci < 0) { selectedMorph = mi; try { markSelectedMorph(); } catch (e0) {} return -1; }
try { setOpenMorph(ci); } catch (e0) {}
selectedMorph = mi;
markSelectedMorph();
try {
var ctn = document.getElementById("morphList");
if (ctn && ctn.children[ci]) {
ctn.children[ci].classList.remove("flash");
void ctn.children[ci].offsetWidth;
ctn.children[ci].classList.add("flash");
}
} catch (e) {}
try { if (typeof parkMorphCard === "function") parkMorphCard(mi, true); } catch (eP) {}
return ci;
}

function parkMorphCard(mi, force) {
try {
if (!force) {
if (typeof pointers !== "undefined" && pointers && Object.keys(pointers).length) return;
}
} catch (e0) {}
var ci = -1;
try { ci = cardIndexForMorph(mi); } catch (e0) {}
if (ci < 0) return;
var park = function () {
try {
if (!force && typeof pointers !== "undefined" && pointers && Object.keys(pointers).length) return;
var ctn = document.getElementById("morphList");
if (!ctn || !ctn.children[ci]) return;
var card = ctn.children[ci];
var modeInput = card.querySelector('[data-m="mode"]');
var anchorEl = (modeInput && modeInput.closest) ? (modeInput.closest(".srow") || modeInput) : (modeInput || card);
var off = 12;
try { off = parkOffset(); } catch (eO) {}
var top = anchorEl.getBoundingClientRect().top + window.scrollY;
window.scrollTo({ top: Math.max(0, top - off), behavior: "auto" });
} catch (e) {}
};
try { requestAnimationFrame(park); } catch (e) { park(); }
setTimeout(park, 200);
}
function popToMorph(mi) {
try { openMorphCard(mi); } catch (e) {}
try { parkMorphCard(mi); } catch (e) {}
}
var pointers = {};
var gesture = null;

var tipShown = {};
var TIP_TEXT = {
0: "💡 Tip: Point 1 drives TWO orbs — park the pair where they belong (eyes, hands, feet).",
1: "💡 Tip: drag to move, pinch to resize, twist with two fingers to turn the arrow.",
2: "💡 Tip: Point 3 rides the very crown of the head — park it top-center.",
3: "💡 Tip: pick a Motion on its card, tap a shape block for the outline you like.",
4: "💡 Tip: ⧉ Replicate adds a second orb on the same card — both mimic the card.",
5: "💡 Tip: this orb shares its card — one card moves all its orbs."
};
function maybeTouchTip(i) {
if (tipShown[i]) return;
tipShown[i] = true;

var t = null;
try {
var mp = (typeof MORPHS !== "undefined" && MORPHS) ? MORPHS[i] : null;
if (mp && typeof mp.label === "string" && /lip sync/i.test(mp.label)) t = "💡 Tip: Lip Sync Fine-Tune works the lips — drag to slide, twist to turn, pinch to resize.";
else if (mp && mp.mirrorOf !== undefined && mp.mirrorOf !== null) t = TIP_TEXT[5];
} catch (e) {}
note(t || TIP_TEXT[i] || TIP_TEXT[4]);
}
var DEG = Math.PI / 180;
function clampNum(v, a2, b2) { return Math.min(b2, Math.max(a2, v)); }
function stagePoint(e) {
var r = stage.getBoundingClientRect();
return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H };
}

