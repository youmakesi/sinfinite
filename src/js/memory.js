var currentPhotoHash = "mascot-default";
var currentPhotoName = "Mascot";
var currentPhotoHashPending = null;
var autoWriteLock = false;
function autoWritesBlocked() {
  try {
    if (typeof autoWriteLock !== "undefined" && autoWriteLock) return true;
    if (typeof autoRunning !== "undefined" && autoRunning) return true;
  } catch (e) {}
  return false;
}
function parseSaveTime(v) {
  try {
    if (v === null || v === undefined) return 0;
    if (typeof v === "number" && isFinite(v)) return v > 0 ? v : 0;
    if (typeof v === "string") {
      var s = v.trim();
      if (!s) return 0;
      if (/^-?\d+(\.\d+)?$/.test(s)) { var n = +s; return (isFinite(n) && n > 0) ? n : 0; }
      var p = Date.parse(s);
      return (isFinite(p) && p > 0) ? p : 0;
    }
    return 0;
  } catch (e) { return 0; }
}
function kvStore() {
try {
var r = (typeof root !== "undefined") ? root : ((typeof window !== "undefined" && window.root) ? window.root : null);
if (r && r.kv && r.kv.pointMemory) return r.kv.pointMemory;
} catch (e) {}
return null;
}
function fnv1a(str) {
var h = 0x811c9dc5;
for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193); }
return ("0000000" + (h >>> 0).toString(16)).slice(-8);
}

var DEMO_MOTIONS_V = 25;
function migrateDemoLayout(arr) {



return arr;
}
function photoHash(file) {
return new Promise(function (resolve) {
var seed = "";
try { seed = String(file.size || 0); } catch (e) {}
var done = function (extra) { resolve("p" + fnv1a(seed + "|" + extra)); };
try {
var sz = file.size || 0;
var head = file.slice(0, 65536), tail = file.slice(Math.max(0, sz - 65536), sz);
var rd = function (blob, cb) {
try {
var fr = new FileReader();
fr.onload = function () { cb(new Uint8Array(fr.result || [])); };
fr.onerror = function () { cb(new Uint8Array(0)); };
fr.readAsArrayBuffer(blob);
} catch (e) { cb(new Uint8Array(0)); }
};
rd(head, function (h) {
rd(tail, function (t) {
var s = h.length + ":" + t.length + ":";
for (var i = 0; i < h.length; i += 97) s += h[i].toString(16);
s += "|";
for (var j = 0; j < t.length; j += 97) s += t[j].toString(16);
done(s);
});
});
} catch (e) { done("nobytes"); }
});
}
function loadSlots() {
var kv = kvStore();
if (!kv) return Promise.resolve(null);
try { return kv.get("slots").then(function (s) { return (s && typeof s === "object") ? s : {}; }).catch(function () { return {}; }); }
catch (e) { return Promise.resolve({}); }
}
function storeSlots(s) {
try { if (typeof autoWriteLock !== "undefined" && autoWriteLock) return Promise.resolve(false); } catch (eL) {}
var kv = kvStore();
if (!kv) return Promise.resolve(false);
try { return kv.set("slots", s).then(function () { return true; }).catch(function () { return false; }); }
catch (e) { return Promise.resolve(false); }
}
function collectMorphs() {
try {
return (MORPHS || []).map(function (mp) {
if (!mp) return null;
var isLip = false;
try { isLip = !!(mp && typeof mp.label === "string" && /lip sync/i.test(mp.label)); } catch (eL) {}
try { if (!isLip && mp && mp.mirrorOf !== undefined && mp.mirrorOf !== null && MORPHS[mp.mirrorOf] && typeof MORPHS[mp.mirrorOf].label === "string" && /lip sync/i.test(MORPHS[mp.mirrorOf].label)) isLip = true; } catch (eLM) {}
var out = {
x: +mp.x, y: +mp.y, r: +mp.r, on: !!mp.on, mode: mp.mode, dir: mp.dir,
ang: (+mp.ang || 0), str: (mp.str === undefined) ? 1 : +mp.str,
shape: mp.shape, ph: (mp.ph === undefined) ? 0 : +mp.ph,
mirrorOf: (mp.mirrorOf === undefined || mp.mirrorOf === null) ? null : mp.mirrorOf,
layFlat: !!mp.layFlat,
corner: (mp.corner === undefined) ? 0 : Math.min(4, Math.max(-2, +mp.corner || 0)),
cross: (mp.cross === undefined) ? 0 : Math.min(1, Math.max(-1, +mp.cross || 0)),
inner: (mp.inner === undefined) ? 0.7 : Math.min(2, Math.max(0, +mp.inner || 0)),
feather: (mp.feather === undefined) ? 2 : Math.min(18, Math.max(0, +mp.feather || 0)),
press: (mp.press === undefined) ? 0 : Math.min(1, Math.max(-1, +mp.press || 0)),
saturn: (mp.saturn === undefined) ? 0 : Math.min(1, Math.max(-1, +mp.saturn || 0)),
master: (mp.master === undefined) ? 1 : Math.min(2, Math.max(0, +mp.master || 0)),
purse: (mp.purse === undefined) ? 0 : Math.min(1, Math.max(-1, +mp.purse || 0)),
crescent: (mp.crescent === undefined || mp.crescent === null) ? 5 : Math.min(10, Math.max(1, +mp.crescent || 5)),
widen: (mp.widen === undefined) ? 1 : Math.min(2, Math.max(0.03, +mp.widen || 0)),
heighten: (mp.heighten === undefined) ? 1 : Math.min(2, Math.max(0.03, +mp.heighten || 0)),
label: (typeof mp.label === "string" && mp.label) ? mp.label.slice(0, 40) : undefined
};
try { if (!isLip) { delete out.crescent; if (out.mode === "split" || out.mode === "flap") out.mode = "pull"; } } catch (eSL2) {}
return out;
}).filter(Boolean);
} catch (e) { return []; }
}

function sanitizeMorphs(arr) {
var clean = [];
try {
var modes = (typeof MORPH_MODES !== "undefined") ? MORPH_MODES : ["pull"];
var shapes = (typeof MORPH_SHAPES !== "undefined") ? MORPH_SHAPES : ["circle"];
var norm = function (m) {
if (!m || typeof m.x !== "number" || typeof m.y !== "number") return null;
var isLip = false;
try { isLip = !!(m && typeof m.label === "string" && /lip sync/i.test(m.label)); } catch (eL) {}
var n = {
x: Math.min(1, Math.max(0, (+m.x || 0))),
y: Math.min(1, Math.max(0, (+m.y || 0))),
r: Math.min(0.15, Math.max(0.04, (+m.r || 0.05))),
on: !!m.on,
mode: (m.mode === "flap") ? "split" : ((modes.indexOf(m.mode) >= 0) ? m.mode : "pull"),
dir: (m.dir === "h") ? "h" : "v",
ang: (+m.ang || 0),
str: Math.min(5, Math.max(0, (m.str === undefined) ? 1 : (+m.str || 0))),
shape: (shapes.indexOf(m.shape) >= 0) ? m.shape : "circle",
ph: (m.ph === undefined) ? 0 : (+m.ph || 0),
layFlat: !!(m.layFlat || m.tickCross || ((m.mode === "flap" || m.mode === "split") && m.shape === "oval")),
corner: (m.corner === undefined) ? 0 : Math.min(4, Math.max(-2, +m.corner || 0)),
cross: (m.cross === undefined) ? 0 : Math.min(1, Math.max(-1, +m.cross || 0)),
inner: (m.inner === undefined) ? 0.7 : Math.min(2, Math.max(0, +m.inner || 0)),
feather: (m.feather === undefined) ? 2 : Math.min(18, Math.max(0, +m.feather || 0)),
press: (m.press === undefined) ? 0 : Math.min(1, Math.max(-1, +m.press || 0)),
saturn: (m.saturn === undefined) ? 0 : Math.min(1, Math.max(-1, +m.saturn || 0)),
purse: (m.purse === undefined) ? 0 : Math.min(1, Math.max(-1, +m.purse || 0)),
master: (m.master === undefined) ? 1 : Math.min(2, Math.max(0, (+m.master || 0))),
crescent: (m.crescent === undefined || m.crescent === null) ? 5 : Math.min(10, Math.max(1, +m.crescent || 5)),
widen: (m.widen === undefined) ? 1 : Math.min(2, Math.max(0.03, (+m.widen || 0))),
heighten: (m.heighten === undefined) ? 1 : Math.min(2, Math.max(0.03, (+m.heighten || 0))),
label: (typeof m.label === "string" && m.label) ? m.label.slice(0, 40) : undefined,
mirrorOf: null
};
try { if (!isLip) { delete n.crescent; if (n.mode === "split") n.mode = "pull"; } } catch (eSL) {}
return n;
};
var masters = [], newIdxOfOld = {};
(arr || []).forEach(function (m, i) {
if (m && (m.mirrorOf === undefined || m.mirrorOf === null)) {
var n = norm(m);
if (n) { newIdxOfOld[i] = masters.length; masters.push(n); }
}
});
if (!masters.length) return [];
var repCount = {}, reps = [];
(arr || []).forEach(function (m) {
if (!m || m.mirrorOf === undefined || m.mirrorOf === null) return;
var ni = newIdxOfOld[m.mirrorOf];
if (ni === undefined || !masters[ni]) return;
repCount[ni] = (repCount[ni] || 0) + 1;
if (repCount[ni] > 2) return;
var n = norm(m);
if (!n) return;
try {
var mast = masters[ni];
if (mast && typeof mast.label === "string" && /lip sync/i.test(mast.label)) {
n.mode = mast.mode;
if (mast.crescent !== undefined) n.crescent = mast.crescent;
}
} catch (eML) {}
n.mirrorOf = ni;
if (m.ph !== undefined) n.ph = masters[ni].ph;
reps.push(n);
});
clean = masters.concat(reps).slice(0, 20);
} catch (e) { clean = []; }
return clean;
}
function canonicalLayout(arr) {
try {
var c = (typeof sanitizeMorphs === "function") ? sanitizeMorphs(arr) : arr;
return (c || []).map(function (m) {
return [+m.x.toFixed(4), +m.y.toFixed(4), +m.r.toFixed(4), (m.mode || ""), (m.shape || ""), (m.mirrorOf === undefined || m.mirrorOf === null) ? -1 : +m.mirrorOf].join("|");
}).join(";");
} catch (e) { return ""; }
}
var _pristineSig = null;
function pristineDefaultSig() {
try {
if (!_pristineSig) {
var __pd = null;
try { if (typeof herDemoMorphs === "function") __pd = herDemoMorphs(); } catch (eD) { __pd = null; }
if ((!__pd || !__pd.length) && typeof defaultMorphs === "function") { try { __pd = defaultMorphs(); } catch (eD2) { __pd = null; } }
_pristineSig = canonicalLayout(__pd || []);
}
} catch (e) { _pristineSig = ""; }
return _pristineSig || "";
}
function isPristineDefaultLayout(arr) {
try {
if (!arr || !arr.length) return false;
var s = canonicalLayout(arr);
return !!s && s === pristineDefaultSig();
} catch (e) { return false; }
}
function freshAvatarMorphs() {
try {
if (typeof herDemoMorphs === "function") {
var d = herDemoMorphs();
if (d && d.length) {
if (typeof sanitizeMorphs === "function") {
var c = sanitizeMorphs(d);
if (c && c.length) return c;
} else return d.slice();
}
}
} catch (e) {}
try { if (typeof defaultMorphs === "function") return defaultMorphs(); } catch (e2) {}
return null;
}
function applyFreshAvatarMorphs() {
try {
var f = (typeof freshAvatarMorphs === "function") ? freshAvatarMorphs() : null;
if (f && f.length && typeof applyMorphs === "function") return applyMorphs(f);
} catch (e) {}
try { if (typeof resetMorphs === "function") { resetMorphs(); return true; } } catch (e2) {}
return false;
}
function applyMorphs(arr) {try {
var clean = sanitizeMorphs(arr);
if (!clean.length) return false;

var keepSel = -1;
try { keepSel = (typeof selectedMorph !== "undefined") ? selectedMorph : -1; } catch (e0) {}
MORPHS = clean;
for (var i = 0; i < MORPHS.length; i++) {
try { delete MORPHS[i]._mx; delete MORPHS[i]._my; delete MORPHS[i]._mk; delete MORPHS[i]._mkx; delete MORPHS[i]._mky; delete MORPHS[i]._mg; delete MORPHS[i]._px; } catch (e) {}
}
try { if (typeof renderMorphs === "function") renderMorphs(); } catch (e) {}
try {
if (keepSel >= 0 && MORPHS[keepSel]) selectedMorph = keepSel;
else selectedMorph = -1;
if (typeof markSelectedMorph === "function") markSelectedMorph();
if (typeof setOpenMorph === "function") setOpenMorph(typeof cardIndexForMorph === "function" ? cardIndexForMorph(selectedMorph) : selectedMorph);
} catch (e) {}
return true;
} catch (e) { return false; }
}

function orbDiagram(morphs) {
var dots = "";
try {
(morphs || []).forEach(function (m) {
if (!m || typeof m.x !== "number" || typeof m.y !== "number") return;
var cx = (Math.min(1, Math.max(0, m.x)) * 34 + 3).toFixed(1);
var cy = (Math.min(1, Math.max(0, m.y)) * 34 + 3).toFixed(1);
var master = (m.mirrorOf === undefined || m.mirrorOf === null);
dots += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (master ? "3" : "2") + '" fill="#fff"' + (master ? "" : ' opacity="0.65"') + '/>';
});
} catch (e) {}
return '<svg class="slotDiagram" viewBox="0 0 40 40" width="34" height="34" aria-hidden="true"><rect width="40" height="40" rx="8" fill="#000"/>' + dots + '</svg>';
}
function escSlot(s) {
return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function maybeRestorePhotoLayout(file) {
try {
currentPhotoHashPending = photoHash(file).then(function (h) {
currentPhotoHash = h;
try { currentPhotoName = file.name || "Photo"; } catch (e) { currentPhotoName = "Photo"; }
return loadSlots().then(function (slots) {
if (slots) {
try { if ((typeof autoWritesBlocked === "function" && autoWritesBlocked()) || (typeof autoWriteLock !== "undefined" && autoWriteLock)) { try { renderSlots(); } catch (eRR) {} return; } } catch (eLB2) {}
var s = slots[h];
if (s && s.morphs && s.morphs.length) {

var liveMorphs = s.morphs; 
if (applyMorphs(liveMorphs)) {
try { note("↩ Restored your saved points for this photo."); } catch (e) {}
}

}
}
try { renderSlots(); } catch (e) {}
});
});
return currentPhotoHashPending;
} catch (e) { return Promise.resolve(); }
}

function photoTrackReset() {
currentPhotoHash = "mascot-default";
currentPhotoName = "Mascot";
try { renderSlots(); } catch (e) {}
try { if (typeof renderGlowSlots === "function") renderGlowSlots(); } catch (e2) {}
}
function saveCurrentPoints() {
try { if ((typeof autoWritesBlocked === "function" && autoWritesBlocked()) || (typeof autoWriteLock !== "undefined" && autoWriteLock)) return; } catch (eLB) {}
var morphs = collectMorphs();
if (!morphs.length) { try { note("Nothing to save yet."); } catch (e) {} return; }



var __stopIdx = -1;
try { if (typeof stopHistFrameIndex === "function") __stopIdx = stopHistFrameIndex(); } catch (eS) { __stopIdx = -1; }
try {
if (__stopIdx >= 0 && typeof customPoseMorphs !== "undefined" && customPoseMorphs && __stopIdx < customPoseMorphs.length) {
customPoseMorphs[__stopIdx] = morphs;
try { if (typeof ensurePoseLockLen === "function") ensurePoseLockLen(); } catch (eL) {}
try { if (typeof saveStopProgress === "function") saveStopProgress(); } catch (eP) {}
try { if (typeof renderStopGrid === "function") renderStopGrid(true); } catch (eG) {}
}
} catch (eF) {}

var ready = null;
try { ready = currentPhotoHashPending || Promise.resolve(); } catch (e) { ready = Promise.resolve(); }
ready.then(function () {
loadSlots().then(function (slots) {
if (!slots) { try { note("💾 Saving isn't ready yet — try again in a second."); } catch (e) {} return; }
slots[currentPhotoHash] = { name: currentPhotoName || "Mascot", savedAt: Date.now(), morphs: morphs, v: DEMO_MOTIONS_V };
try {
if (!Array.isArray(slots.__hist)) slots.__hist = [];


var __dup = false;
try {
var __nsig = (typeof canonicalLayout === "function") ? canonicalLayout(morphs) : "";
if (__nsig) {
(slots.__hist || []).forEach(function (h) {
if (__dup || !h || h.id === "starter-safe-point") return;
if ((h.ph || "") !== (currentPhotoHash || "")) return;
try { if (canonicalLayout(h.morphs || []) === __nsig) __dup = true; } catch (eC) {}
});
}
} catch (eD) {}
if (!__dup) {
slots.__hist.unshift({ id: "h" + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36), ph: currentPhotoHash, name: currentPhotoName || "Mascot", savedAt: Date.now(), morphs: morphs, v: DEMO_MOTIONS_V });
if (slots.__hist.length > 12) slots.__hist.length = 12;
}
} catch (eH) {}
storeSlots(slots).then(function (ok) {
try { renderSlots(); } catch (e) {}
try { if (typeof flashSavePointsUI === "function") flashSavePointsUI(true); } catch (eF) {}
try {
var __msg = ok ? "💾 New save point kept — tap its row to see its orbs, \u2190 to load them back." : "💾 Saving isn't available in this preview.";
try { if (ok && typeof __stopIdx !== "undefined" && __stopIdx >= 0) __msg += " Frame " + (__stopIdx + 1) + " updated too."; } catch (eM) {}
note(__msg);
} catch (e) {}
}).catch(function () {
try { renderSlots(); } catch (e) {}
try { note("💾 Couldn't save — storage blocked in this browser."); } catch (e2) {}
});
}).catch(function () {
try { note("💾 Couldn't save — storage blocked in this browser."); } catch (e) {}
});
}).catch(function () {
try { note("💾 Couldn't save — try again in a second."); } catch (e) {}
});
}
function loadSlot(hash, quiet) {
try { if ((typeof autoWritesBlocked === "function" && autoWritesBlocked())) return; } catch (eAL) {}
try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) return; } catch (ePL) {}
loadSlots().then(function (slots) {
if (!slots) { if (!quiet) { try { note("💾 Saving isn't ready yet — try again in a second."); } catch (e) {} } return; }
var s = slots[hash];
if (!s || !s.morphs) { if (!quiet) { try { note("That saved layout is gone."); } catch (e) {} } return; }
var liveMorphs = s.morphs; 
if (applyMorphs(liveMorphs) && !quiet) { try { note("↩ Loaded " + (s.name || "saved") + " points onto this photo."); } catch (e) {} }

}).catch(function () { if (!quiet) { try { note("💾 Couldn't load — storage blocked in this browser."); } catch (e) {} } });
}

var avatarDefaultHash = null, avatarDefaultHashPending = null;
(function () {
try {
avatarDefaultHashPending = fetch(((window.SINFINITE_BASE||"")+"src/assets/branding/avatar.jpg")).then(function (r) { return r.arrayBuffer(); }).then(function (buf) {
var u8 = new Uint8Array(buf), sz = u8.length;
var head = u8.subarray(0, 65536), tail = u8.subarray(Math.max(0, sz - 65536));
var s = head.length + ":" + tail.length + ":";
for (var i = 0; i < head.length; i += 97) s += head[i].toString(16);
s += "|";
for (var j = 0; j < tail.length; j += 97) s += tail[j].toString(16);
avatarDefaultHash = "p" + fnv1a(sz + "|" + s);
return avatarDefaultHash;
}).catch(function () { avatarDefaultHash = "avatar-default"; return avatarDefaultHash; });
} catch (e) { avatarDefaultHash = "avatar-default"; avatarDefaultHashPending = null; }
})();

function enterAvatarDefault() {
try { if (typeof robot !== "undefined") robot.src = ((window.SINFINITE_BASE||"")+"src/assets/branding/avatar.jpg"); } catch (e) {}
var applyIt = function () {
try {
currentPhotoHash = avatarDefaultHash || "avatar-default";
currentPhotoName = "Avatar";
try { if (typeof setPhotoSource === "function") setPhotoSource("creator-avatar"); } catch (e2) {}
try {
if (typeof applyMorphs === "function" && typeof herDemoMorphs === "function") applyMorphs(herDemoMorphs());
else if (typeof resetMorphs === "function") resetMorphs();
} catch (e2) {}
try { renderSlots(); } catch (e) {}

try { if (typeof maybeShowLipArrow === "function") maybeShowLipArrow(); } catch (e2) {}
} catch (e) {}
};
try {
applyIt();
} catch (e) {}
try {



if (avatarDefaultHashPending) avatarDefaultHashPending.then(function () {
try {
if (!avatarDefaultHash) return;
var still = false;
try { still = (typeof robot !== "undefined" && robot && String(robot.src || "").indexOf("avatar.jpg") >= 0) && currentPhotoHash === "avatar-default"; } catch (eS) { still = false; }
if (still) {
try { currentPhotoHash = avatarDefaultHash; } catch (eH) {}
try { currentPhotoHashPending = Promise.resolve(avatarDefaultHash); } catch (eP) {}
}
} catch (eG) {}
});
} catch (eR) {}
}
function deleteSlot(hash) {
loadSlots().then(function (slots) {
if (!slots) { try { note("💾 Saving isn't ready yet — try again in a second."); } catch (e) {} return; }
if (!slots[hash]) return;
try { delete slots[hash]; } catch (e) {}
storeSlots(slots).then(function () { try { renderSlots(); } catch (e) {} }).catch(function () { try { note("💾 Couldn't delete — storage blocked in this browser."); } catch (e) {} });
}).catch(function () { try { note("💾 Couldn't delete — storage blocked in this browser."); } catch (e) {} });
}
function loadSnapshot(id, quiet) {
try { if ((typeof autoWritesBlocked === "function" && autoWritesBlocked())) return; } catch (eAL2) {}
loadSlots().then(function (slots) {
if (!slots) { if (!quiet) { try { note("💾 Saving isn't ready yet — try again in a second."); } catch (e) {} } return; }
var sn = null;
try { (slots.__hist || []).forEach(function (h) { if (!sn && h && h.id === id) sn = h; }); } catch (e) {}
if (!sn || !sn.morphs) { if (!quiet) { try { note("That save point is gone."); } catch (e) {} } return; }
var liveMorphs = sn.morphs; 
if (applyMorphs(liveMorphs) && !quiet) { try { note("↩ Loaded save point " + (sn.name || "saved") + " · " + slotDate(sn.savedAt) + "."); } catch (e) {} }
}).catch(function () { if (!quiet) { try { note("💾 Couldn't load — storage blocked in this browser."); } catch (e) {} } });
}
function deleteSnapshot(id) {
if (id === "starter-safe-point") { try { note("🔒 The starter safe point is permanent — it cannot be deleted."); } catch (eP) {} return; }
loadSlots().then(function (slots) {
if (!slots) { try { note("💾 Saving isn't ready yet — try again in a second."); } catch (e) {} return; }
try {
var h = slots.__hist || [];
for (var i = 0; i < h.length; i++) { if (h[i] && h[i].id === id) { h.splice(i, 1); break; } }
} catch (e) {}
storeSlots(slots).then(function () { try { renderSlots(); } catch (e) {} }).catch(function () { try { note("💾 Couldn't delete — storage blocked in this browser."); } catch (e) {} });
}).catch(function () { try { note("💾 Couldn't delete — storage blocked in this browser."); } catch (e) {} });
}
function slotDate(t) {
try {
var d = new Date(t);
var hh = d.getHours(), mm = d.getMinutes();
if (mm < 10) mm = "0" + mm;
return (d.getMonth() + 1) + "/" + d.getDate() + " " + hh + ":" + mm;
} catch (e) { return ""; }
}

var wipeArmed = false, wipeArmTimer = 0;
function wipeHistoryBtns() {
var out = [];
try {
var a = document.getElementById("wipeHistoryBtn");
if (a) out.push(a);
var b = document.getElementById("wipeGlowHistoryBtn");
if (b && b !== a) out.push(b);
} catch (e) {}
return out;
}
function wipeDisarm(btn) {
wipeArmed = false;
try { clearTimeout(wipeArmTimer); } catch (e) {}
try {
var targets = wipeHistoryBtns();
if (btn && targets.indexOf(btn) < 0) targets.push(btn);
if (!targets.length && btn) targets = [btn];
targets.forEach(function (b) { try { b.classList.remove("armed"); b.textContent = "🧹 Delete My History"; b.disabled = false; } catch (e2) {} });
} catch (e) {}
}
function wipeNote(t) { try { note(t); } catch (e) {} }

function starterAvatarSlots() {
try {
var fresh = null;
try { fresh = (typeof freshAvatarMorphs === "function") ? freshAvatarMorphs() : null; } catch (eF) { fresh = null; }
if (!fresh || !fresh.length) return null;
var now = Date.now();
var ph = "avatar-default";
try { if (typeof avatarDefaultHash === "string" && avatarDefaultHash) ph = avatarDefaultHash; } catch (eH) {}
var v = 25;
try { if (typeof DEMO_MOTIONS_V === "number") v = DEMO_MOTIONS_V; } catch (eV) {}
return { __hist: [{ id: "starter-safe-point", ph: ph, name: "Starter safe point", savedAt: now, morphs: fresh, v: v, starter: true }] };
} catch (e) { return null; }
}
async function seedStarterAvatarSlots() {




var made = null;
try { var __m = ((typeof starterAvatarSlots === "function" ? starterAvatarSlots() : null) || {}).__hist || []; made = __m[0] || null; } catch (eB) { made = null; }
if (!made) return false;
for (var a = 0; a < 6; a++) {
try {
var cur = await loadSlots();
if (!cur || typeof cur !== "object") cur = {};
if (!Array.isArray(cur.__hist)) cur.__hist = [];
var idx = -1;
for (var i = 0; i < cur.__hist.length; i++) { if (cur.__hist[i] && cur.__hist[i].id === "starter-safe-point") { idx = i; break; } }
if (idx < 0) { cur.__hist.unshift(made); await storeSlots(cur); }
else {
var stale = false;
try {
var sf = (typeof canonicalLayout === "function") ? canonicalLayout(cur.__hist[idx].morphs || []) : "";
var ff = (typeof canonicalLayout === "function") ? canonicalLayout(made.morphs || []) : "";
stale = !!sf && !!ff && sf !== ff;
} catch (eS) { stale = false; }
if (stale) { try { cur.__hist[idx].morphs = made.morphs; cur.__hist[idx].v = made.v; } catch (eU) {}
try { if (!cur.__hist[idx].starter) cur.__hist[idx].starter = true; } catch (eT) {}
await storeSlots(cur); }
}
var back = await loadSlots();
if (back && Array.isArray(back.__hist)) {
for (var j = 0; j < back.__hist.length; j++) { if (back.__hist[j] && back.__hist[j].id === "starter-safe-point") return true; }
}
} catch (eL) {}
try { await new Promise(function (r) { setTimeout(r, 500); }); } catch (eW) {}
}
return false;
}
var starterEnsureTried = false;
function ensureStarterAvatarSlot(slots) {
try {
var hist = (slots && Array.isArray(slots.__hist)) ? slots.__hist : null;
if (hist) {
for (var i = 0; i < hist.length; i++) { if (hist[i] && hist[i].id === "starter-safe-point") return true; }
}
try { if ((typeof autoWritesBlocked === "function" && autoWritesBlocked())) return true; } catch (eL) {}
if (starterEnsureTried) return true;
starterEnsureTried = true;
if (typeof seedStarterAvatarSlots === "function") {
seedStarterAvatarSlots().then(function () { try { renderSlots(); } catch (eR) {} });
}
} catch (e) {}
return true;
}
async function wipeSweep() {

try { if (typeof song !== "undefined" && song && !song.paused) song.pause(); } catch (e) {}
try { if (typeof chatEl !== "undefined" && chatEl && !chatEl.paused) chatEl.pause(); } catch (e) {}








try { if (typeof sweepSessionKeys === "function") sweepSessionKeys([]); } catch (e) {}
try { if (window.sessionStorage) window.sessionStorage.removeItem("sinfinite.session.stash.v1"); } catch (eS) {}
try { if (window.sessionStorage) window.sessionStorage.removeItem("sinfinite.session.stop.v1"); } catch (eS2) {}
try { if (window.sessionStorage) window.sessionStorage.removeItem("sinfinite.session.work.v1"); } catch (eS3) {}
try { if (window.localStorage) window.localStorage.removeItem("sinfinite.session.stash.v1"); } catch (eL) {}
try { if (window.localStorage) window.localStorage.removeItem("mascotPoseIdx"); } catch (e) {}
try { if (window.localStorage) window.localStorage.removeItem("menuTileOrderV1"); } catch (eM) {}
try { if (window.sessionStorage) window.sessionStorage.removeItem("menuTileOrderV1"); } catch (eM2) {}



try { if (window.localStorage) window.localStorage.clear(); } catch (eLC) {}



try {
var _kvW = (typeof kvStore === "function") ? kvStore() : null;
if (_kvW && typeof _kvW.keys === "function") {
var _keysW = await _kvW.keys();
for (var _kiW = 0; _kiW < (_keysW || []).length; _kiW++) { try { await _kvW.delete(_keysW[_kiW]); } catch (eKD) {} }
}
} catch (eK) {}



try {
var _csW = document.cookie ? document.cookie.split(";") : [];
for (var _ciW = 0; _ciW < _csW.length; _ciW++) {
var _cnW = _csW[_ciW].split("=")[0].replace(/^\s+|\s+$/g, "");
if (!_cnW) continue;
try { document.cookie = _cnW + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/"; } catch (eC1) {}
try { document.cookie = _cnW + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=" + location.pathname; } catch (eC2) {}
}
} catch (eC) {}

try {
if (window.indexedDB && typeof indexedDB.databases === "function") {
var dbs = await indexedDB.databases();
await Promise.race([
Promise.all((dbs || []).map(function (d) {
return new Promise(function (res) {
try {
if (!d || !d.name) return res();
var rq = indexedDB.deleteDatabase(d.name);
rq.onsuccess = rq.onerror = rq.onblocked = function () { res(); };
} catch (e2) { res(); }
});
})),
new Promise(function (res) { setTimeout(res, 2500); })
]);
}
} catch (e) {}

try {
if (window.caches && typeof caches.keys === "function") {
var ckeys = await caches.keys();
await Promise.all((ckeys || []).map(function (k) {
return caches.delete(k).catch(function () {});
}));
}
} catch (e) {}

try {
if (navigator.storage && typeof navigator.storage.getDirectory === "function") {
var dir = await navigator.storage.getDirectory();
var names = [];
try {
var it = dir.keys();
while (true) {
var nx = await it.next();
if (!nx || nx.done) break;
if (typeof nx.value === "string") names.push(nx.value);
}
} catch (e2) {}
for (var ni = 0; ni < names.length; ni++) {
try { await dir.removeEntry(names[ni], { recursive: true }); } catch (e3) {}
}
}
} catch (e) {}

try {
if (typeof sessionBlobUrls !== "undefined" && sessionBlobUrls && sessionBlobUrls.slice) {
sessionBlobUrls.slice().forEach(function (u) {
try { if (typeof releaseUrl === "function") releaseUrl(u); else URL.revokeObjectURL(u); } catch (e2) {}
});
}
} catch (e) {}
try { if (typeof lastTakeUrl !== "undefined" && lastTakeUrl) URL.revokeObjectURL(lastTakeUrl); } catch (e) {}
try { if (typeof aiVoiceUrl !== "undefined" && aiVoiceUrl) URL.revokeObjectURL(aiVoiceUrl); } catch (e) {}
try { if (typeof greetingUrl !== "undefined" && greetingUrl) URL.revokeObjectURL(greetingUrl); } catch (e) {}
try {
document.querySelectorAll("audio, video").forEach(function (m) {
try { if (m.src && m.src.indexOf("blob:") === 0) URL.revokeObjectURL(m.src); } catch (e2) {}
});
} catch (e) {}



try { if (typeof seedStarterAvatarSlots === "function") await seedStarterAvatarSlots(); } catch (eSeed) {}
try { if (typeof seedStarterGlowSlots === "function") await seedStarterGlowSlots(); } catch (eSeed2) {}
try { renderSlots(); } catch (e) {}
try { if (typeof renderGlowSlots === "function") renderGlowSlots(); } catch (eG) {}
}
function wipeMyHistory(btn) {
if (!wipeArmed) {

wipeArmed = true;
try {
var targets = wipeHistoryBtns();
if (btn && targets.indexOf(btn) < 0) targets.push(btn);
if (!targets.length && btn) targets = [btn];
targets.forEach(function (b) { try { b.classList.add("armed"); b.textContent = "⚠ Tap again to wipe everything"; } catch (e2) {} });
} catch (e) {}
try { clearTimeout(wipeArmTimer); } catch (e2) {}
try { wipeArmTimer = setTimeout(function () { wipeDisarm(btn); }, 6000); } catch (e3) {}
return;
}

wipeDisarm(btn);
try {
var targets2 = wipeHistoryBtns();
if (btn && targets2.indexOf(btn) < 0) targets2 = targets2.concat([btn]);
targets2.forEach(function (b) { try { b.disabled = true; b.textContent = "🧹 Wiping…"; } catch (e2) {} });
} catch (e) {}
wipeNote("🧹 Wiping this page's history on this device…");
try { setTimeout(function () { try { location.reload(); } catch (e2) {} }, 8000); } catch (e3) {}
wipeSweep().then(function () {
try { sessionStorage.setItem("sinfinite.sess.wiped", "1"); } catch (e) {}
try { location.reload(); } catch (e2) {}
});
}
var saveSpotFlashT = null;
function isEveningSaveEntry(e) {
try {
if (!e) return false;
var ms = 0;
try { ms = (typeof parseSaveTime === "function") ? parseSaveTime(e.savedAt) : (+e.savedAt || 0); } catch (eT) { return false; }
if (!ms) return false;
if (!(e.morphs && e.morphs.length)) return false;
var d = new Date(ms);
var dayMatch = false, hourOk = false;
try {
dayMatch = (d.getFullYear() === 2026 && d.getMonth() === 10 && d.getDate() === 27) ||
(d.getUTCFullYear() === 2026 && d.getUTCMonth() === 10 && d.getUTCDate() === 27);
} catch (eD) {}
if (!dayMatch) return false;
try {
var h = d.getHours(), uh = d.getUTCHours();
hourOk = (h >= 20 && h < 23) || (uh >= 20 && uh < 23);
} catch (eH2) { hourOk = false; }
return !!hourOk;
} catch (e2) { return false; }
}
function saveEntryTier(e) {
try {
if (!e || !(e.morphs && e.morphs.length)) return 9;
if ((typeof isEveningSaveEntry === "function") && isEveningSaveEntry(e)) return 0;
var ms = 0;
try { ms = (typeof parseSaveTime === "function") ? parseSaveTime(e.savedAt) : (+e.savedAt || 0); } catch (eT2) { ms = 0; }
if (ms) {
try {
var dd = new Date(ms);
if ((dd.getFullYear() === 2026 && dd.getMonth() === 10 && dd.getDate() === 27) ||
(dd.getUTCFullYear() === 2026 && dd.getUTCMonth() === 10 && dd.getUTCDate() === 27)) return 1;
} catch (eD2) {}
}
return 2;
} catch (e3) { return 9; }
}
function findEveningSave(slots) {
try {
if (!slots) return null;
var cands = [];
try {
(slots.__hist || []).forEach(function (sn) {
if (!sn || !(sn.morphs && sn.morphs.length)) return;
var tt = 0;
try { tt = (typeof parseSaveTime === "function") ? parseSaveTime(sn.savedAt) : (+sn.savedAt || 0); } catch (eT3) { tt = 0; }
cands.push({ kind: "snap", id: sn.id, entry: sn, tier: saveEntryTier(sn), t: tt });
});
} catch (eH) {}
try {
Object.keys(slots).forEach(function (k) {
if (k === "__hist") return;
var ee = slots[k];
if (!ee || !(ee.morphs && ee.morphs.length)) return;
var t2 = 0;
try { t2 = (typeof parseSaveTime === "function") ? parseSaveTime(ee.savedAt) : (+ee.savedAt || 0); } catch (eT4) { t2 = 0; }
cands.push({ kind: "photo", id: k, entry: ee, tier: saveEntryTier(ee), t: t2 });
});
} catch (eR) {}
if (!cands.length) return null;
cands.sort(function (a, b) {
if (a.tier !== b.tier) return a.tier - b.tier;
return (b.t || 0) - (a.t || 0);
});
var best = cands[0] || null;
try {
if (best && typeof console !== "undefined" && console.log) {
console.log("[findEveningSave] cands=" + cands.length + " best=" + best.kind + ":" + best.id + " tier=" + best.tier + " when=" + (best.entry && best.entry.savedAt) + " morphs=" + ((best.entry && best.entry.morphs && best.entry.morphs.length) || 0));
}
} catch (eL) {}
return best;
} catch (e) { return null; }
}
function flashSavePointsUI(hasRows) {
try {
try {
var mod = document.querySelector('#calPanel .mod[data-mod="morphs"]');
if (mod) mod.classList.remove("collapsed");
} catch (eM) {}
} catch (e) {}
try {
var el = document.getElementById(hasRows ? "slotList" : "savePointsBtn");
if (!el) return;
try { el.classList.remove("autoSpot"); void el.offsetWidth; } catch (eR) {}
try { el.classList.add("autoSpot"); } catch (eA) {}
try { if (saveSpotFlashT) clearTimeout(saveSpotFlashT); } catch (eC) {}
saveSpotFlashT = setTimeout(function () { try { el.classList.remove("autoSpot"); } catch (eX) {} }, 3600);
} catch (e2) {}
}
function orbJobName(mode) {
try {
var m = String(mode == null ? "" : mode).toLowerCase();
if (m === "split") return "lip";
if (m === "flap") return "flap mouth";
if (m === "shrink") return "shrink";
if (m === "stretch") return "stretch";
if (m === "bounce") return "bounce";
return "pull";
} catch (e) { return "pull"; }
}
function orbPlaceName(x, y) {
try {
x = +x; y = +y;
if (!isFinite(x) || !isFinite(y)) return "face";
if (x < 0.15 || x > 0.85 || y < 0.05 || y > 0.96) return "corner";
var dx = x - 0.51;
if (Math.abs(dx) < 0.09 && y > 0.55 && y < 0.70) return "mouth";
if (x > 0.45 && x < 0.57 && y >= 0.40 && y <= 0.55) return "nose";
if (x >= 0.32 && x <= 0.47 && y >= 0.26 && y <= 0.40) return "eye L";
if (x >= 0.55 && x <= 0.69 && y >= 0.26 && y <= 0.40) return "eye R";
if (y < 0.24) return "forehead";
if (y >= 0.78) return "neck";
if (y >= 0.69 && Math.abs(dx) < 0.12) return "chin";
if ((x < 0.46 || x > 0.56) && y >= 0.33 && y <= 0.70) return "cheek";
if (y > 0.70) return "neck";
return "face";
} catch (e) { return "face"; }
}
function slotOrbsHtml(morphs) {
try {
if (!morphs || !morphs.length) return '<span class="slotOrbLine">no points.</span>';
var out = [];
for (var i = 0; i < morphs.length; i++) {
var m = morphs[i] || {};
var shape = (typeof m.shape === "string" && m.shape) ? m.shape : "circle";
var job = orbJobName(m.mode);
var place = orbPlaceName(m.x, m.y);
var xs = "?", ys = "?";
try {
var xv = +m.x, yv = +m.y;
if (isFinite(xv) && isFinite(yv)) { xs = xv.toFixed(2); ys = yv.toFixed(2); }
} catch (eN) {}
var esc = (typeof escSlot === "function") ? escSlot : function (s) { return String(s == null ? "" : s); };
out.push('<span class="slotOrbLine">' + esc(shape) + ' \u00B7 ' + esc(job) + ' \u00B7 ' + esc(place) + ' (' + esc(xs) + ', ' + esc(ys) + ')</span>');
}
return out.join("");
} catch (e) { return ""; }
}
var openSlotKey = null;
function starterSnapRowHtml(sn) {
try {
sn = sn || {};
var ms = sn.morphs || [];
var cnt = (ms.length) ? " · " + ms.length + (ms.length === 1 ? " point" : " points") : " · no points";
var okey = "snap:starter-safe-point";
var isopen = (typeof openSlotKey !== "undefined" && openSlotKey === okey) ? " open" : "";
return '<div class="slot starter' + isopen + '" data-kind="snap" data-slot="starter-safe-point">' + orbDiagram(sn.morphs) +
'<span class="slotMain" data-toggle title="Tap to show/hide the starter points (permanent — cannot be deleted)"><span class="slotName">' + escSlot(sn.name || "Starter safe point") + ' · ' + escSlot(slotDate(sn.savedAt)) + ' · ✦' + escSlot(cnt) + '</span><span class="slotOrbs">' + slotOrbsHtml(ms) + '</span></span>' +
'<button type="button" data-load title="Load the starter points onto the current photo">↩</button>' +
'<button type="button" disabled title="Permanent starter — cannot be deleted">🔒</button></div>';
} catch (e) { return ""; }
}
function renderSlots() {
var el = document.getElementById("slotList");
if (!el) return;
loadSlots().then(function (slots) {
if (!slots) return;
try { ensureStarterAvatarSlot(slots); } catch (eE) {}

var scrubbed = false;
Object.keys(slots).forEach(function (k) {
if (slots[k] && slots[k].thumb !== undefined) { try { delete slots[k].thumb; } catch (e) {} scrubbed = true; }
});
if (scrubbed && !(typeof autoWritesBlocked === "function" && autoWritesBlocked())) { try { storeSlots(slots); } catch (e) {} }
var keys = Object.keys(slots).filter(function (k) { return k !== "__hist"; });
keys.sort(function (a, b) { return ((slots[b] && slots[b].savedAt) || 0) - ((slots[a] && slots[a].savedAt) || 0); });
var snaps = [];
try { snaps = Array.isArray(slots.__hist) ? slots.__hist.slice() : []; } catch (eH) { snaps = []; }
var storedStarterAv = null;
try {
for (var __si0 = 0; __si0 < snaps.length; __si0++) { if (snaps[__si0] && snaps[__si0].id === "starter-safe-point") { storedStarterAv = snaps[__si0]; break; } }
if (storedStarterAv) snaps = snaps.filter(function (h) { return !h || h.id !== "starter-safe-point"; });
} catch (eSS) {}
var synthStarterAv = null;
try { var __sh0 = ((typeof starterAvatarSlots === "function" ? starterAvatarSlots() : null) || {}).__hist || []; synthStarterAv = __sh0[0] || null; } catch (eSY) {}
var rows = keys.map(function (k) {
var s = slots[k] || {};
var __ms = (s && s.morphs) || [];
var __cnt = (__ms && __ms.length) ? " · " + __ms.length + (__ms.length === 1 ? " point" : " points") : " · no points";
var __okey = "photo:" + k;
var __oisopen = (typeof openSlotKey !== "undefined" && openSlotKey === __okey) ? " open" : "";
var __gk = null;
try { var __gs = (typeof canonicalLayout === "function") ? canonicalLayout(__ms) : ""; if (__gs) __gk = "p:" + k + "|" + __gs; } catch (eG) { __gk = null; }
return { t: s.savedAt || 0, gk: __gk, gkind: "photo", gid: k,
html: '<div class="slot' + __oisopen + '" data-kind="photo" data-slot="' + escSlot(k) + '">' + orbDiagram(s.morphs) +
'<span class="slotMain" data-toggle title="Tap to show/hide this save\u2019s points"><span class="slotName">' + escSlot(s.name || "Photo") + ' · ' + escSlot(slotDate(s.savedAt)) + escSlot(__cnt) + '</span><span class="slotOrbs">' + slotOrbsHtml(__ms) + '</span></span>' +
'<button type="button" data-load title="Load these points onto the current photo">↩</button>' +
'<button type="button" data-del title="Forget this saved layout">✕</button></div>' };
}).concat(snaps.map(function (sn) {
sn = sn || {};
var __ms2 = (sn && sn.morphs) || [];
var __cnt2 = (__ms2 && __ms2.length) ? " · " + __ms2.length + (__ms2.length === 1 ? " point" : " points") : " · no points";
var __okey2 = "snap:" + sn.id;
var __oisopen2 = (typeof openSlotKey !== "undefined" && openSlotKey === __okey2) ? " open" : "";
var __gk2 = null;
try { var __gs2 = (typeof canonicalLayout === "function") ? canonicalLayout(__ms2) : ""; if (__gs2) __gk2 = "p:" + (sn.ph || "") + "|" + __gs2; } catch (eG2) { __gk2 = null; }
return { t: sn.savedAt || 0, gk: __gk2, gkind: "snap", gid: sn.id,
html: '<div class="slot' + __oisopen2 + '" data-kind="snap" data-slot="' + escSlot(sn.id) + '">' + orbDiagram(sn.morphs) +
'<span class="slotMain" data-toggle title="Tap to show/hide this save\u2019s points"><span class="slotName">' + escSlot(sn.name || "Photo") + ' · ' + escSlot(slotDate(sn.savedAt)) + ' · ✦' + escSlot(__cnt2) + '</span><span class="slotOrbs">' + slotOrbsHtml(__ms2) + '</span></span>' +
'<button type="button" data-load title="Load this save point onto the current photo">↩</button>' +
'<button type="button" data-del title="Forget this save point">✕</button></div>' };
}));




try {
var __multi = false;
try { __multi = !!(typeof customPoseUrls !== "undefined" && customPoseUrls && customPoseUrls.length > 1); } catch (eM) { __multi = false; }
if (!__multi) {
var __groups = {}, __gorder = [];
rows.forEach(function (r, i) {
if (!r || !r.gk) return;
if (!__groups[r.gk]) { __groups[r.gk] = []; __gorder.push(r.gk); }
__groups[r.gk].push(i);
});
__gorder.forEach(function (gk) {
var idxs = __groups[gk] || [];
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
var extra = dropIds.map(function (x) { return escSlot(x); }).join(",");
kr.html = kr.html.replace(' data-slot="', ' data-merged="' + extra + '" data-slot="');
} catch (eX) {}
}
});
rows = rows.filter(function (r) { return !!r; });
}
} catch (eMG) {}
rows.sort(function (a, b) { return b.t - a.t; });
try {
var __shownAv = storedStarterAv || synthStarterAv;
if (__shownAv && typeof starterSnapRowHtml === "function") {
var __shtml = starterSnapRowHtml(__shownAv);
if (__shtml) rows.unshift({ t: 1e18, html: __shtml });
}
} catch (eSU) {}
if (!rows.length) { el.innerHTML = ""; return; }
el.innerHTML = rows.map(function (r) { return r.html; }).join("");
el.querySelectorAll(".slot").forEach(function (row) {
var k = row.getAttribute("data-slot"), kind = row.getAttribute("data-kind");
var lb = row.querySelector("[data-load]");
var db = row.querySelector("[data-del]");
var doLoad = function () { if (kind === "snap") { try { loadSnapshot(k); } catch (e) {} } else loadSlot(k); };
if (lb) lb.addEventListener("click", function () { try { doLoad(); } catch (e) {} });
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
loadSlots().then(function (slots) {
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
storeSlots(slots).then(function () { try { renderSlots(); } catch (e) {} }).catch(function () { try { note("💾 Couldn't delete — storage blocked in this browser."); } catch (e2) {} });
}).catch(function () { try { note("💾 Couldn't delete — storage blocked in this browser."); } catch (e) {} });
} catch (e) {}
};
if (db) db.addEventListener("click", function (ev) { try { if (ev && ev.stopPropagation) ev.stopPropagation(); } catch (eS) {} try { if (row.getAttribute("data-merged")) { doDelMerged(); return; } } catch (eM) {} if (kind === "snap") { try { deleteSnapshot(k); } catch (e) {} } else deleteSlot(k); });
try { row.setAttribute("title", "Tap to show/hide this save\u2019s points (\u2190 loads it)"); } catch (eT) {}
try {
var __tog = row.querySelector("[data-toggle]");
if (__tog) __tog.addEventListener("click", function (ev) {
try { if (ev && ev.stopPropagation) ev.stopPropagation(); } catch (eS2) {}
try {
var __isOpen = row.classList.contains("open");
try {
var __all = el.querySelectorAll(".slot.open");
for (var __oi = 0; __oi < __all.length; __oi++) { try { __all[__oi].classList.remove("open"); } catch (eR2) {} }
} catch (eA2) {}
if (__isOpen) { try { row.classList.remove("open"); } catch (eR3) {} try { openSlotKey = null; } catch (eK2) {} }
else {
try { row.classList.add("open"); } catch (eA3) {}
try { openSlotKey = kind + ":" + k; } catch (eK3) {}
}
} catch (eT2) {}
});
} catch (eTW) {}
});
}).catch(function () {
try {
var __only = "";
try { var __se = ((typeof starterAvatarSlots === "function" ? starterAvatarSlots() : null) || {}).__hist || []; if (__se[0] && typeof starterSnapRowHtml === "function") __only = starterSnapRowHtml(__se[0]); } catch (eS2) {}
if (__only) {
el.innerHTML = __only;
var __r0 = null;
try { __r0 = el.querySelector(".slot"); } catch (eQ) {}
if (__r0) {
var __lb0 = __r0.querySelector("[data-load]");
if (__lb0) __lb0.addEventListener("click", function () { try { loadSnapshot("starter-safe-point"); } catch (e) {} });
var __tg0 = __r0.querySelector("[data-toggle]");
if (__tg0) __tg0.addEventListener("click", function (ev) { try { if (ev && ev.stopPropagation) ev.stopPropagation(); } catch (eS3) {} try { __r0.classList.toggle("open"); } catch (eT) {} });
}
}
} catch (eF) {}
});
}
(function () {
var b = document.getElementById("savePointsBtn");
if (b) b.addEventListener("click", function () { try { saveCurrentPoints(); } catch (e) {} });
var w = document.getElementById("wipeHistoryBtn");
if (w) w.addEventListener("click", function () { try { wipeMyHistory(w); } catch (e) {} });

try {
if (window.sessionStorage && sessionStorage.getItem("sinfinite.sess.wiped") === "1") {
try { sessionStorage.removeItem("sinfinite.sess.wiped"); } catch (e2) {}
setTimeout(function () { wipeNote("🧹 History deleted on this device — your layouts, prompts, cookies and temp files are gone; the starter safe points (bundled Avatar + mascot defaults) were kept. (Browser history and server data are untouched.)"); }, 600);
}
} catch (e) {}

var tries = 0;
(function boot() {
try { renderSlots(); } catch (e) {}
try { if (!kvStore() && tries < 10) { tries++; setTimeout(boot, 1000); } } catch (e) {}
})();
})();

