var GLOW_LAYOUT_V = 1;
function glowNum(v, d, lo, hi) {
v = parseFloat(v);
if (!isFinite(v)) return d;
return Math.min(hi, Math.max(lo, v));
}
function sanitizeGlowOrb(o) {
if (!o || typeof o !== "object") return null;
return {
color: (typeof o.color === "string" && /^#[0-9a-fA-F]{3,6}$/.test(o.color)) ? o.color : "#ffd166",
x: glowNum(o.x, 0.5, 0, 1), y: glowNum(o.y, 0.5, 0, 1),
r: glowNum(o.r, 0.06, 0.002, 0.6),
wd: glowNum(o.wd, 1, 0.5, 2),
a: glowNum(o.a, 0.75, 0, 1),
on: !!o.on,
spd: glowNum(o.spd, 1, 0, 2),
dst: glowNum((o.dst === undefined) ? 1.8 : o.dst, 1.8, 0, 3),
bounce: !!o.bounce, thrust: !!o.thrust, squish: !!o.squish,
pulse: !!o.pulse, swing: !!o.swing, wag: !!o.wag
};
}
function starterGlowLayout() {
try {
if (typeof MASCOT_POOL_DEFAULTS !== "undefined" && MASCOT_POOL_DEFAULTS && MASCOT_POOL_DEFAULTS.length) {
var copy = JSON.parse(JSON.stringify(MASCOT_POOL_DEFAULTS[0]));
try { copy.v = (typeof GLOW_LAYOUT_V === "number") ? GLOW_LAYOUT_V : 1; } catch (eV) {}
return copy;
}
} catch (e) {}
try { if (typeof collectGlowLayout === "function") { var g = collectGlowLayout(); if (g) return g; } } catch (e2) {}
return null;
}
function starterGlowSlots() {
try {
var L = null;
try { L = (typeof starterGlowLayout === "function") ? starterGlowLayout() : null; } catch (eL) { L = null; }
if (!L) return null;
var now = Date.now();
var ph = "mascot-pool-1";
try { if (typeof mascotPoolKey === "function") ph = mascotPoolKey(0); } catch (eK) {}
var v = 1;
try { if (typeof GLOW_LAYOUT_V === "number") v = GLOW_LAYOUT_V; } catch (eV2) {}
return { __hist: [{ id: "starter-safe-point", ph: ph, name: "Starter safe point", savedAt: now, layout: L, v: v, starter: true }] };
} catch (e) { return null; }
}
async function seedStarterGlowSlots() {


var made = null;
try { var __m2 = ((typeof starterGlowSlots === "function" ? starterGlowSlots() : null) || {}).__hist || []; made = __m2[0] || null; } catch (eB) { made = null; }
if (!made) return false;
for (var a = 0; a < 6; a++) {
try {
var cur = await loadGlowSlots();
if (!cur || typeof cur !== "object") cur = {};
if (!Array.isArray(cur.__hist)) cur.__hist = [];
var has = false;
for (var i = 0; i < cur.__hist.length; i++) { if (cur.__hist[i] && cur.__hist[i].id === "starter-safe-point") { has = true; break; } }
if (!has) { cur.__hist.unshift(made); await storeGlowSlots(cur); }
var back = await loadGlowSlots();
if (back && Array.isArray(back.__hist)) {
for (var j = 0; j < back.__hist.length; j++) { if (back.__hist[j] && back.__hist[j].id === "starter-safe-point") return true; }
}
} catch (eL2) {}
try { await new Promise(function (r) { setTimeout(r, 500); }); } catch (eW) {}
}
return false;
}
var glowStarterEnsureTried = false;
function ensureStarterGlowSlot(slots) {
try {
var hist = (slots && Array.isArray(slots.__hist)) ? slots.__hist : null;
if (hist) {
for (var i = 0; i < hist.length; i++) { if (hist[i] && hist[i].id === "starter-safe-point") return true; }
}
try { if ((typeof autoWritesBlocked === "function" && autoWritesBlocked())) return true; } catch (eL) {}
if (glowStarterEnsureTried) return true;
glowStarterEnsureTried = true;
if (typeof seedStarterGlowSlots === "function") {
seedStarterGlowSlots().then(function () { try { renderGlowSlots(); } catch (eR) {} });
}
} catch (e) {}
return true;
}
function starterGlowRowHtml(sn) {
try {
sn = sn || {};
var dt = (typeof slotDate === "function") ? slotDate : function (x) { try { var d = new Date(x); return (d.getMonth() + 1) + "/" + d.getDate(); } catch (e) { return ""; } };
var esc = (typeof escSlot === "function") ? escSlot : function (s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); };
return '<div class="slot starter" data-kind="snap" data-slot="starter-safe-point">' + glowDiagram(sn.layout || {}) +
'<span class="slotName">' + esc(sn.name || "Starter safe point") + ' · ' + esc(dt(sn.savedAt)) + ' · ✦ · starter</span>' +
'<button type="button" data-load title="Load the starter spots onto the current photo">↩</button>' +
'<button type="button" disabled title="Permanent starter — cannot be deleted">🔒</button></div>';
} catch (e) { return ""; }
}
function loadGlowSlots() {
var kv = (typeof kvStore === "function") ? kvStore() : null;
if (!kv) return Promise.resolve(null);
try { return kv.get("glowSlots").then(function (s) { return (s && typeof s === "object") ? s : {}; }).catch(function () { return {}; }); }
catch (e) { return Promise.resolve({}); }
}
function storeGlowSlots(s) {
try { if (typeof autoWriteLock !== "undefined" && autoWriteLock) return Promise.resolve(false); } catch (eL) {}
var kv = (typeof kvStore === "function") ? kvStore() : null;
if (!kv) return Promise.resolve(false);
try { return kv.set("glowSlots", s).then(function () { return true; }).catch(function () { return false; }); }
catch (e) { return Promise.resolve(false); }
}
function collectGlowLayout() {
var orbs = [];
try {
(ORBS || []).forEach(function (o) { var c = sanitizeGlowOrb(o); if (c) orbs.push(c); });
} catch (e) {}
return {
v: GLOW_LAYOUT_V,
MX: +MX, MY: +MY, MW: +MW, MROT: (+MROT || 0), MSIZE: +MSIZE, MHEIGHT: ((typeof MHEIGHT === "undefined") ? 1 : +MHEIGHT),
EXX: (+EXX || 0), ELY: +ELY, ERY: +ERY, ELX: +ELX, ERX: +ERX, ES: +ES,
MCOL: MCOL, LIPTYPE: LIPTYPE, LIPF: +LIPF, ESH: +ESH, EBOB: +EBOB, MHZ: +MHZ,
MCORN: +MCORN, MCROSS: +MCROSS, MINNER: +MINNER, MFEATHER: +MFEATHER, MPRESS: +MPRESS,
MPOSE: (typeof MPOSE === "string") ? MPOSE : "auto", MSETN: (typeof MSETN === "string") ? MSETN : "Cyan Signal",
MRAIN: (typeof MRAIN === "string") ? MRAIN : "off", MLIP: (typeof MLIP === "string") ? MLIP : "none",
MEDGE: MEDGE, MBAR: MBAR, MFILL: MFILL,
MOTIONSTR: (typeof MOTIONSTR !== "undefined") ? +MOTIONSTR : 1,
MOUTHON: !!MOUTHON, EYEON: !!EYEON,
PINKORB: !!PINKORB, PINKX: +PINKX, PINKY: +PINKY, PINKSET: !!PINKSET,
HAZEON: !!HAZEON, ORB_SYNC: !!ORB_SYNC,
LMODE: (LMODE === "human") ? "human" : "robot",
mouthSet: !!mouthSet, eyeSet: !!eyeSet,
orbs: orbs.slice(0, 6)
};
}
function applyGlowLayout(L) {
try {
if (!L || typeof L !== "object") return false;
MX = glowNum(L.MX, 0.4955, 0, 1); MY = glowNum(L.MY, 0.5083, 0, 1);
MW = glowNum(L.MW, 0.1484, 0.01, 0.5); MROT = glowNum(L.MROT, 0, -45, 45);
MSIZE = glowNum(L.MSIZE, 0.46, 0.3, 2.5);
MHEIGHT = (L.MHEIGHT === undefined) ? 1 : glowNum(L.MHEIGHT, 1, 0.3, 2.5);
EXX = glowNum(L.EXX, 0, -0.2, 0.2);
ELY = glowNum(L.ELY, 0.458, 0, 1); ERY = glowNum(L.ERY, 0.456, 0, 1);
ELX = glowNum(L.ELX, 0.436, 0, 1); ERX = glowNum(L.ERX, 0.562, 0, 1);
ES = glowNum(L.ES, 0.028, 0.002, 0.30);
if (typeof L.MCOL === "string" && /^#[0-9a-fA-F]{6}$/.test(L.MCOL)) MCOL = L.MCOL;
if (["natural", "full", "thin", "pout", "smile", "heart"].indexOf(L.LIPTYPE) >= 0) LIPTYPE = L.LIPTYPE;
LIPF = glowNum(L.LIPF, 1, 0.6, 1.6); ESH = glowNum(L.ESH, 1, 0.6, 1.6);
EBOB = glowNum(L.EBOB, 0.8, 0, 2); MHZ = glowNum(L.MHZ, 1.2, 0, 2);
MCORN = glowNum(L.MCORN, -0.7, -2, 2); MCROSS = glowNum(L.MCROSS, 0, -1, 1);
MINNER = (L.MINNER === undefined) ? 0.655 : glowNum(L.MINNER, 0.655, 0, 1);
MFEATHER = (L.MFEATHER === undefined) ? 2 : glowNum(L.MFEATHER, 2, 0, 12);
MPRESS = (L.MPRESS === undefined) ? 0 : glowNum(L.MPRESS, 0, 0, 1);
if (typeof L.MPOSE === "string" && /^(auto|open|spread|round|purse|closed|rest)$/.test(L.MPOSE)) MPOSE = L.MPOSE; else MPOSE = "open";
if (typeof L.MRAIN === "string" && /^(off|smile|frown)$/.test(L.MRAIN)) MRAIN = L.MRAIN; else MRAIN = "smile";
if (typeof L.MSETN === "string" && L.MSETN) MSETN = L.MSETN.slice(0, 40); else MSETN = "Cyan Signal"; if (typeof L.MLIP === "string" && /^(none|lip[1-9])$/.test(L.MLIP)) MLIP = L.MLIP; else MLIP = "none";
if (typeof L.MEDGE === "string" && /^#[0-9a-fA-F]{6}$/.test(L.MEDGE)) MEDGE = L.MEDGE;
if (typeof L.MBAR === "string" && /^#[0-9a-fA-F]{6}$/.test(L.MBAR)) MBAR = L.MBAR;
if (typeof L.MFILL === "string" && /^#[0-9a-fA-F]{6}$/.test(L.MFILL)) MFILL = L.MFILL;
if (typeof MOTIONSTR !== "undefined") MOTIONSTR = glowNum(L.MOTIONSTR, 1, 0, 2.5);
MOUTHON = !!L.MOUTHON; EYEON = !!L.EYEON;
PINKORB = (L.PINKORB !== false); HAZEON = (L.HAZEON !== false);
PINKX = (L.PINKX === undefined) ? 0.506 : glowNum(L.PINKX, 0.506, -0.5, 1.5);
PINKY = (L.PINKY === undefined) ? 0.165 : glowNum(L.PINKY, 0.165, -0.5, 1.5);
PINKSET = !!L.PINKSET;
ORB_SYNC = !!L.ORB_SYNC;
LMODE = (L.LMODE === "human") ? "human" : "robot";
mouthSet = (L.mouthSet !== false); eyeSet = (L.eyeSet !== false);
ORBS.length = 0;
(L.orbs || []).slice(0, 6).forEach(function (o) { var c = sanitizeGlowOrb(o); if (c) ORBS.push(c); });
selectedOrb = ORBS.length ? 0 : -1;
try { if (typeof syncPosUI === "function") syncPosUI(); } catch (e) {}
try { var m = document.getElementById("modeEl"); if (m) m.value = LMODE; } catch (e) {}
try { var pk = document.getElementById("pinkOrbEl"); if (pk) pk.checked = !!PINKORB; } catch (e) {}
try { var hz = document.getElementById("hazeOnEl"); if (hz) hz.checked = !!HAZEON; } catch (e) {}
try { var eo = document.getElementById("eyeOnEl"); if (eo) eo.checked = !!EYEON; } catch (e) {}
try { var mo = document.getElementById("mouthOnEl"); if (mo) mo.checked = !!MOUTHON; } catch (e) {}
try { var sy = document.getElementById("orbSyncEl"); if (sy) sy.checked = !!ORB_SYNC; } catch (e) {}
try { if (typeof renderOrbs === "function") renderOrbs(); } catch (e) {}
try { if (typeof markSelectedOrb === "function") markSelectedOrb(); } catch (e) {}
try {
var mp0 = document.getElementById("mposeEl"); if (mp0) mp0.value = MPOSE;
try { if (typeof drawPoseIcon === "function") drawPoseIcon(); } catch (ePI) {}
var mr0 = document.getElementById("mrainEl"); if (mr0) mr0.value = MRAIN;
var ms0 = document.getElementById("msetEl"); if (ms0) ms0.value = MSETN; var ml0 = document.getElementById("mlipEl"); if (ml0) ml0.value = ((typeof MLIP === "string") ? MLIP : "none");
var mt0 = document.getElementById("mtintEl"); if (mt0 && /^#[0-9a-fA-F]{6}$/.test(MEDGE)) mt0.value = MEDGE;
var rsp = [["mcornerEl", "mcornerVal", MCORN], ["mcrossEl", "mcrossVal", MCROSS], ["minnerEl", "minnerVal", MINNER], ["mfeatherEl", "mfeatherVal", MFEATHER], ["mpressEl", "mpressVal", MPRESS], ["mheightEl", "mheightVal", MHEIGHT]];
rsp.forEach(function (p) {
var inp = document.getElementById(p[0]); if (inp) inp.value = p[2];
var o = document.getElementById(p[1]); if (o) o.textContent = (+p[2]).toFixed(2);
});
} catch (eSync) {}
try { if (typeof syncPartUI === "function") syncPartUI(); } catch (e) {}
return true;
} catch (e) { return false; }
}

function glowDiagram(L) {
var dots = "";
try {
var gxy = function (x, d, y, yd) {
return [(Math.min(1, Math.max(0, +x || d)) * 34 + 3).toFixed(1),
(Math.min(1, Math.max(0, (y === undefined ? yd : +y))) * 34 + 3).toFixed(1)];
};
 var mc = gxy(L.MX, 0.4955, L.MY, 0.5083);
var mw = Math.max(5, (+L.MW || 0.1484) * 68).toFixed(1);
dots += '<rect x="' + (mc[0] - mw / 2).toFixed(1) + '" y="' + (mc[1] - 2).toFixed(1) + '" width="' + mw + '" height="4" rx="2" fill="#fff"/>';
 [gxy(L.ELX, 0.436, L.ELY, 0.458), gxy(L.ERX, 0.562, L.ERY, 0.456)].forEach(function (p) {
dots += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.4" fill="#fff"/>';
});
(L.orbs || []).forEach(function (o) {
if (!o) return;
var p = gxy(o.x, 0.5, o.y, 0.5);
dots += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.6" fill="#fff" opacity="0.65"/>';
});
} catch (e) {}
return '<svg class="slotDiagram" viewBox="0 0 40 40" width="34" height="34" aria-hidden="true"><rect width="40" height="40" rx="8" fill="#000"/>' + dots + '</svg>';
}

function maybeRestoreGlowLayout(file) {
try {
currentPhotoHashPending = photoHash(file).then(function (h) {
currentPhotoHash = h;
try { currentPhotoName = file.name || "Photo"; } catch (e) { currentPhotoName = "Photo"; }
return loadGlowSlots().then(function (slots) {
if (slots) {
try { if ((typeof autoWritesBlocked === "function" && autoWritesBlocked()) || (typeof autoWriteLock !== "undefined" && autoWriteLock)) { try { renderGlowSlots(); } catch (eRR) {} return; } } catch (eLB2) {}
var s = slots[h];
if (s && s.layout && applyGlowLayout(s.layout)) {
try { note("↩ Restored your saved glow spots for this photo."); } catch (e) {}
}
}
try { renderGlowSlots(); } catch (e) {}
});
});
return currentPhotoHashPending;
} catch (e) { return Promise.resolve(); }
}
function saveGlowSpots() {
try { if ((typeof autoWritesBlocked === "function" && autoWritesBlocked()) || (typeof autoWriteLock !== "undefined" && autoWriteLock)) return; } catch (eLB) {}
var layout = null;
try { layout = collectGlowLayout(); } catch (e) {}
if (!layout) { try { note("Nothing to save yet."); } catch (e2) {} return; }

var __stopIdxG = -1;
try { if (typeof stopHistFrameIndex === "function") __stopIdxG = stopHistFrameIndex(); } catch (eS) { __stopIdxG = -1; }
try {
if (__stopIdxG >= 0 && typeof customPoseGlow !== "undefined" && customPoseGlow && __stopIdxG < customPoseGlow.length) {
customPoseGlow[__stopIdxG] = layout;
try { if (typeof ensurePoseLockLen === "function") ensurePoseLockLen(); } catch (eL) {}
try { if (typeof saveStopProgress === "function") saveStopProgress(); } catch (eP) {}
try { if (typeof renderStopGrid === "function") renderStopGrid(true); } catch (eG) {}
}
} catch (eF) {}

var ready = null;
try { ready = currentPhotoHashPending || Promise.resolve(); } catch (e) { ready = Promise.resolve(); }
ready.then(function () {
loadGlowSlots().then(function (slots) {
if (!slots) { try { note("💾 Saving isn't ready yet — try again in a second."); } catch (e) {} return; }
try { currentPhotoName = currentPhotoName || "Mascot"; } catch (e2) {}
slots[currentPhotoHash] = { name: currentPhotoName || "Mascot", savedAt: Date.now(), layout: layout, v: GLOW_LAYOUT_V };
try {
if (!Array.isArray(slots.__hist)) slots.__hist = [];


var __gdup = false;
try {
var __nlay = "";
try { __nlay = JSON.stringify(layout || {}); } catch (eJ) { __nlay = ""; }
if (__nlay) {
(slots.__hist || []).forEach(function (h) {
if (__gdup || !h || h.id === "starter-safe-point") return;
if ((h.ph || "") !== (currentPhotoHash || "")) return;
try { if (JSON.stringify(h.layout || {}) === __nlay) __gdup = true; } catch (eC) {}
});
}
} catch (eD) {}
if (!__gdup) {
slots.__hist.unshift({ id: "h" + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36), ph: currentPhotoHash, name: currentPhotoName || "Mascot", savedAt: Date.now(), layout: layout, v: GLOW_LAYOUT_V });
if (slots.__hist.length > 12) slots.__hist.length = 12;
}
} catch (eH) {}
storeGlowSlots(slots).then(function (ok) {
try { renderGlowSlots(); } catch (e) {}
try { note(ok ? "💾 New save point kept — this photo will remember the latest." : "💾 Saving isn't available in this preview."); } catch (e2) {}
}).catch(function () {
try { renderGlowSlots(); } catch (e) {}
try { note("💾 Couldn't save — storage blocked in this browser."); } catch (e2) {}
});
}).catch(function () {
try { note("💾 Couldn't save — storage blocked in this browser."); } catch (e) {}
});
}).catch(function () {
try { note("💾 Couldn't save — try again in a second."); } catch (e) {}
});
}
function loadGlowSlot(hash, quiet) {
try { if ((typeof autoWritesBlocked === "function" && autoWritesBlocked())) return; } catch (eAL) {}
try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) return; } catch (ePL) {}
loadGlowSlots().then(function (slots) {
if (!slots) { if (!quiet) { try { note("💾 Saving isn't ready yet — try again in a second."); } catch (e) {} } return; }
var s = slots[hash];
if (!s || !s.layout) { if (!quiet) { try { note("That saved layout is gone."); } catch (e) {} } return; }
if (applyGlowLayout(s.layout) && !quiet) { try { note("↩ Loaded " + (s.name || "saved") + " glow spots onto this photo."); } catch (e) {} }
}).catch(function () { if (!quiet) { try { note("💾 Couldn't load — storage blocked in this browser."); } catch (e) {} } });
}
function deleteGlowSlot(hash) {
loadGlowSlots().then(function (slots) {
if (!slots) { try { note("💾 Saving isn't ready yet — try again in a second."); } catch (e) {} return; }
if (!slots[hash]) return;
try { delete slots[hash]; } catch (e) {}
storeGlowSlots(slots).then(function () { try { renderGlowSlots(); } catch (e) {} }).catch(function () { try { note("💾 Couldn't delete — storage blocked in this browser."); } catch (e) {} });
}).catch(function () { try { note("💾 Couldn't delete — storage blocked in this browser."); } catch (e) {} });
}
function loadGlowSnapshot(id, quiet) {
try { if ((typeof autoWritesBlocked === "function" && autoWritesBlocked())) return; } catch (eAL2) {}
try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) return; } catch (ePL) {}
loadGlowSlots().then(function (slots) {
if (!slots) { if (!quiet) { try { note("💾 Saving isn't ready yet — try again in a second."); } catch (e) {} } return; }
var sn = null;
try { (slots.__hist || []).forEach(function (h) { if (!sn && h && h.id === id) sn = h; }); } catch (e) {}
var dt = (typeof slotDate === "function") ? slotDate : function () { return ""; };
if (!sn || !sn.layout) { if (!quiet) { try { note("That save point is gone."); } catch (e) {} } return; }
if (applyGlowLayout(sn.layout) && !quiet) { try { note("↩ Loaded save point " + (sn.name || "saved") + " · " + dt(sn.savedAt) + "."); } catch (e) {} }
}).catch(function () { if (!quiet) { try { note("💾 Couldn't load — storage blocked in this browser."); } catch (e) {} } });
}
function deleteGlowSnapshot(id) {
if (id === "starter-safe-point") { try { note("🔒 The starter safe point is permanent — it cannot be deleted."); } catch (eP) {} return; }
loadGlowSlots().then(function (slots) {
if (!slots) { try { note("💾 Saving isn't ready yet — try again in a second."); } catch (e) {} return; }
try {
var h = slots.__hist || [];
for (var i = 0; i < h.length; i++) { if (h[i] && h[i].id === id) { h.splice(i, 1); break; } }
} catch (e) {}
storeGlowSlots(slots).then(function () { try { renderGlowSlots(); } catch (e) {} }).catch(function () { try { note("💾 Couldn't delete — storage blocked in this browser."); } catch (e) {} });
}).catch(function () { try { note("💾 Couldn't delete — storage blocked in this browser."); } catch (e) {} });
}
function renderGlowSlots() {
var el = document.getElementById("glowSlotList");
if (!el) return;
loadGlowSlots().then(function (slots) {
if (!slots) return;
try { ensureStarterGlowSlot(slots); } catch (eE) {}
var keys = Object.keys(slots).filter(function (k) { return k !== "__hist"; });
keys.sort(function (a, b) { return ((slots[b] && slots[b].savedAt) || 0) - ((slots[a] && slots[a].savedAt) || 0); });
var esc = (typeof escSlot === "function") ? escSlot : function (s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); };
var dt = (typeof slotDate === "function") ? slotDate : function (t) { try { var d = new Date(t); return (d.getMonth() + 1) + "/" + d.getDate(); } catch (e) { return ""; } };
var glowSig = function (L) { try { return JSON.stringify(L || {}); } catch (e) { return ""; } };
var rows = keys.map(function (k) {
var s = slots[k] || {};
var __gsig = glowSig(s.layout);
var __gk = __gsig ? ("p:" + k + "|" + __gsig) : null;
return { t: s.savedAt || 0, gk: __gk, gkind: "photo", gid: k, html: '<div class="slot" data-kind="photo" data-slot="' + esc(k) + '">' + glowDiagram(s.layout || {}) +
'<span class="slotName">' + esc(s.name || "Photo") + ' · ' + esc(dt(s.savedAt)) + '</span>' +
'<button type="button" data-load title="Load these spots onto the current photo">↩</button>' +
'<button type="button" data-del title="Forget this saved layout">✕</button></div>' };
});
try {
var __ghist = [];
try { __ghist = ((slots && Array.isArray(slots.__hist)) ? slots.__hist : []).slice(); } catch (eGH) { __ghist = []; }
var storedStarterGl = null;
try {
for (var __gi0 = 0; __gi0 < __ghist.length; __gi0++) { if (__ghist[__gi0] && __ghist[__gi0].id === "starter-safe-point") { storedStarterGl = __ghist[__gi0]; break; } }
if (storedStarterGl) __ghist = __ghist.filter(function (h) { return !h || h.id !== "starter-safe-point"; });
} catch (eGS) {}
var synthStarterGl = null;
try { var __sg0 = ((typeof starterGlowSlots === "function" ? starterGlowSlots() : null) || {}).__hist || []; synthStarterGl = __sg0[0] || null; } catch (eSY) {}
__ghist.forEach(function (sn) {
sn = sn || {};
var __gs2 = glowSig(sn.layout);
var __gk2 = __gs2 ? ("p:" + (sn.ph || "") + "|" + __gs2) : null;
rows.push({ t: sn.savedAt || 0, gk: __gk2, gkind: "snap", gid: sn.id, html: '<div class="slot" data-kind="snap" data-slot="' + esc(sn.id) + '">' + glowDiagram(sn.layout || {}) +
'<span class="slotName">' + esc(sn.name || "Photo") + ' · ' + esc(dt(sn.savedAt)) + ' · ✦</span>' +
'<button type="button" data-load title="Load this save point onto the current photo">↩</button>' +
'<button type="button" data-del title="Forget this save point">✕</button></div>' });
});
} catch (eH) {}


try {
var __gmulti = false;
try { __gmulti = !!(typeof customPoseUrls !== "undefined" && customPoseUrls && customPoseUrls.length > 1); } catch (eM) { __gmulti = false; }
if (!__gmulti) {
var __ggroups = {}, __gorder = [];
rows.forEach(function (r, i) {
if (!r || !r.gk) return;
if (!__ggroups[r.gk]) { __ggroups[r.gk] = []; __gorder.push(r.gk); }
__ggroups[r.gk].push(i);
});
__gorder.forEach(function (gk) {
var idxs = __ggroups[gk] || [];
if (idxs.length < 2) return;
var keep = idxs[0];
for (var q = 1; q < idxs.length; q++) {
var a = rows[keep], b = rows[idxs[q]];
if ((b.t > a.t) || (b.t === a.t && b.gkind === "snap" && a.gkind !== "snap")) keep = idxs[q];
}
var dropIds = [];
idxs.forEach(function (i) {
if (i === keep) return;
var dr = rows[i];
if (dr && dr.gkind && dr.gid !== undefined && dr.gid !== null) dropIds.push(dr.gkind + ":" + dr.gid);
rows[i] = null;
});
var kr = rows[keep];
if (kr && dropIds.length) {
try {
var extra = dropIds.map(function (x) { return esc(x); }).join(",");
kr.html = kr.html.replace(' data-slot="', ' data-merged="' + extra + '" data-slot="');
} catch (eX) {}
}
});
rows = rows.filter(function (r) { return !!r; });
}
} catch (eMG) {}
rows.sort(function (a, b) { return b.t - a.t; });
try {
var __shownGl = storedStarterGl || synthStarterGl;
if (__shownGl && typeof starterGlowRowHtml === "function") {
var __ghtml = starterGlowRowHtml(__shownGl);
if (__ghtml) rows.unshift({ t: 1e18, html: __ghtml });
}
} catch (eSU) {}
if (!rows.length) { el.innerHTML = ""; return; }
el.innerHTML = rows.map(function (r) { return r.html; }).join("");
el.querySelectorAll(".slot").forEach(function (row) {
var k = row.getAttribute("data-slot"), kind = row.getAttribute("data-kind");
var lb = row.querySelector("[data-load]");
var db = row.querySelector("[data-del]");
if (lb) lb.addEventListener("click", function () { if (kind === "snap") { try { loadGlowSnapshot(k); } catch (e) {} } else loadGlowSlot(k); });
var doDelMerged = function () {
try {
var extra = row.getAttribute("data-merged") || "";
var parts = extra ? extra.split(",") : [];
var dels = [{ kind: kind, id: k }];
parts.forEach(function (p) {
try {
var ci = p.indexOf(":");
if (ci < 0) return;
dels.push({ kind: p.slice(0, ci), id: p.slice(ci + 1) });
} catch (eP) {}
});
loadGlowSlots().then(function (slots) {
if (!slots) { try { note("💾 Saving isn't ready yet — try again in a second."); } catch (e) {} return; }
try {
dels.forEach(function (d) {
try {
if (d.kind === "snap") {
var h = slots.__hist || [];
for (var i = 0; i < h.length; i++) { if (h[i] && h[i].id === d.id) { h.splice(i, 1); break; } }
} else { try { delete slots[d.id]; } catch (e) {} }
} catch (eD) {}
});
} catch (e) {}
storeGlowSlots(slots).then(function () { try { renderGlowSlots(); } catch (e) {} }).catch(function () { try { note("💾 Couldn't delete — storage blocked in this browser."); } catch (e) {} });
}).catch(function () { try { note("💾 Couldn't delete — storage blocked in this browser."); } catch (e) {} });
} catch (e) {}
};
if (db) db.addEventListener("click", function () { try { if (row.getAttribute("data-merged")) { doDelMerged(); return; } } catch (eM) {} if (kind === "snap") { try { deleteGlowSnapshot(k); } catch (e) {} } else deleteGlowSlot(k); });
});
}).catch(function () {
try {
var __gonly = "";
try { var __ge = ((typeof starterGlowSlots === "function" ? starterGlowSlots() : null) || {}).__hist || []; if (__ge[0] && typeof starterGlowRowHtml === "function") __gonly = starterGlowRowHtml(__ge[0]); } catch (eS2) {}
if (__gonly) {
el.innerHTML = __gonly;
var __gr0 = null;
try { __gr0 = el.querySelector(".slot"); } catch (eQ) {}
if (__gr0) {
var __glb = __gr0.querySelector("[data-load]");
if (__glb) __glb.addEventListener("click", function () { try { loadGlowSnapshot("starter-safe-point"); } catch (e) {} });
}
}
} catch (eF) {}
});
}
(function () {
var b = document.getElementById("saveGlowBtn");
if (b) b.addEventListener("click", function () { try { saveGlowSpots(); } catch (e) {} });
var w = document.getElementById("wipeGlowHistoryBtn");
if (w) w.addEventListener("click", function () { try { wipeMyHistory(w); } catch (e) {} });

var tries = 0;
(function boot() {
try { renderGlowSlots(); } catch (e) {}
try {
var poolOK = (typeof avatarMode === "undefined" || !avatarMode) && (typeof customMode === "undefined" || !customMode);
if (poolOK && typeof MASCOT_POOL_DEFAULTS !== "undefined" && MASCOT_POOL_DEFAULTS && typeof mascotIdx === "number" && MASCOT_POOL_DEFAULTS[mascotIdx] && typeof applyGlowLayout === "function") applyGlowLayout(MASCOT_POOL_DEFAULTS[mascotIdx]);
try { if (typeof backfillMascotPool === "function" && typeof mascotIdx === "number") backfillMascotPool(mascotIdx); } catch (eB) {}
} catch (e) {}
try { if ((typeof kvStore === "function") && !kvStore() && tries < 10) { tries++; setTimeout(boot, 1000); } } catch (e) {}
})();
})();

