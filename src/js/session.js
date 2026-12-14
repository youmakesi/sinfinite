var SESSION_KEY_PREFIXES = ["droidshane", "sinfinite", "orbcal", "aivoice", "aipic"];

var SESSION_SPARED_KEYS = ["sinfinite.session.stash.v1", "sinfinite.session.stop.v1", "sinfinite.session.work.v1", "sinfinite.sess.wiped", "sinfinite_gemini_api_key", "sinfinite_gemini_key", "sinfinite_gemini_live_on", "sinfinite_gemini_voice", "sinfinite.orbsHidden.v1", "sinfinite.retroTheme.v2"];
var orbsHidden = false;
var ORBS_HIDE_KEY = "sinfinite.orbsHidden.v1";
function saveOrbsHiddenState() { try { if (window.sessionStorage) sessionStorage.setItem(ORBS_HIDE_KEY, orbsHidden ? "1" : "0"); } catch (e) {} }
function loadOrbsHiddenState() { try { if (window.sessionStorage) { var v = sessionStorage.getItem(ORBS_HIDE_KEY); if (v === "1") { orbsHidden = true; return true; } if (v === "0") { orbsHidden = false; return true; } } } catch (e) {} return false; }
try { loadOrbsHiddenState(); } catch (e) {}
function sweepSessionKeys(spare) {
var keep = spare || SESSION_SPARED_KEYS;
["localStorage", "sessionStorage"].forEach(function (store) {
try {
var s = window[store];
if (!s) return;
var kill = [];
for (var i = 0; i < s.length; i++) {
var k = s.key(i);
if (k && keep.indexOf(k) < 0 && SESSION_KEY_PREFIXES.some(function (p) { return k.toLowerCase().indexOf(p) === 0; })) kill.push(k);
}
kill.forEach(function (k) { try { s.removeItem(k); } catch (e) {} });
} catch (e) {}
});
}
var sessionBlobUrls = [];
function holdUrl(u) { if (u) sessionBlobUrls.push(u); return u; }
function releaseUrl(u) {
if (!u) return null;
try { URL.revokeObjectURL(u); } catch (e) {}
var i = sessionBlobUrls.indexOf(u);
if (i >= 0) sessionBlobUrls.splice(i, 1);
return null;
}

var STOP_STASH_KEY = "sinfinite.session.stop.v1";
function saveStopProgress() {
try { if ((typeof autoWritesBlocked === "function" && autoWritesBlocked()) || (typeof autoWriteLock !== "undefined" && autoWriteLock)) return; } catch (eLB) {}
try {
if (!window.sessionStorage) return;
var suite = "avatar";
try { suite = (typeof isAvatar === "function" && isAvatar()) ? "avatar" : "mascot"; } catch (e) {}
var al = null;
try {
if (typeof sanitizePoseAlign === "function" && typeof customPoseAlign !== "undefined" && customPoseAlign && customPoseAlign.length) {
al = customPoseAlign.map(sanitizePoseAlign).slice(0, MAX_POSES);
}
} catch (eA) { al = null; }
var pm = null;
try {
if (typeof customPoseMorphs !== "undefined" && customPoseMorphs && customPoseMorphs.length) {
pm = customPoseMorphs.map(function (m) { return (m && m.length) ? m : null; }).slice(0, MAX_POSES);
}
} catch (eM) { pm = null; }
var pl = null;
try {
if (typeof customPoseLocked !== "undefined" && customPoseLocked && customPoseLocked.length) {
pl = customPoseLocked.map(function (b) { return !!b; }).slice(0, MAX_POSES);
}
} catch (eL) { pl = null; }
var pg = null;
try {
if (typeof customPoseGlow !== "undefined" && customPoseGlow && customPoseGlow.length) {
pg = customPoseGlow.map(function (g) { return (g && typeof g === "object") ? g : null; }).slice(0, MAX_POSES);
}
} catch (eG) { pg = null; }
var pa = null;
try {
if (typeof customPoseAudioNames !== "undefined" && customPoseAudioNames && customPoseAudioNames.length) {
pa = customPoseAudioNames.map(function (s) { return (typeof s === "string" && s) ? s.slice(0, 80) : ""; }).slice(0, MAX_POSES);
}
} catch (eA) { pa = null; }
var ps = null;
try {
if (typeof customPoseSuite !== "undefined" && customPoseSuite && customPoseSuite.length) {
ps = customPoseSuite.map(function (s) { return (s === "avatar" || s === "mascot") ? s : null; }).slice(0, MAX_POSES);
}
} catch (ePS) { ps = null; }
sessionStorage.setItem(STOP_STASH_KEY, JSON.stringify({
v: 1, idx: (typeof customPoseIdx === "number") ? customPoseIdx : 0,
step: (typeof customPoseStep === "number") ? customPoseStep : 15,
beat: (typeof stopBeatSnap !== "undefined") && !!stopBeatSnap, suite: suite,
align: al, morphs: pm, locked: pl, glow: pg, audioNames: pa, frameSuites: ps, orbsHidden: !!orbsHidden
}));
} catch (e) {}
}
function readStopProgress() {
try {
var raw = window.sessionStorage ? sessionStorage.getItem(STOP_STASH_KEY) : null;
if (!raw) return null;
var s = JSON.parse(raw);
if (!s || typeof s !== "object") return null;
return s;
} catch (e) { return null; }
}
function clearStopProgress() { try { if (window.sessionStorage) sessionStorage.removeItem(STOP_STASH_KEY); } catch (e) {} }
function applyStopProgress() {
try { if ((typeof autoWritesBlocked === "function" && autoWritesBlocked()) || (typeof autoWriteLock !== "undefined" && autoWriteLock)) return false; } catch (eAL) {}
try {
if (typeof customPoseUrls === "undefined" || customPoseUrls.length < 2) return false;
var s = readStopProgress();
if (s) {
if (typeof s.step === "number" && isFinite(s.step)) {
try { customPoseStep = Math.min(120, Math.max(0.2, s.step)); } catch (e) {}
var si = document.getElementById("stopStepInput");
if (si) si.value = customPoseStep.toFixed(2);
}
try { stopBeatSnap = !!s.beat; lastBeatStepT = 0; } catch (e) {}
try { if (typeof s.orbsHidden === "boolean") orbsHidden = s.orbsHidden; else loadOrbsHiddenState(); } catch (eOH) {}
if (s.suite === "avatar" || s.suite === "mascot") {
try { setAvatarMode(s.suite === "avatar", { keepPanel: true }); } catch (e) {}
}

try {
if (s.align && s.align.length === customPoseUrls.length && typeof sanitizePoseAlign === "function") {
customPoseAlign = s.align.map(sanitizePoseAlign);
} else if (typeof ensurePoseAlign === "function") ensurePoseAlign(customPoseUrls.length);
} catch (eA) {}

try {
if (s.morphs && s.morphs.length === customPoseUrls.length && typeof sanitizeMorphs === "function") {
customPoseMorphs = s.morphs.map(function (m) {
if (!m || !m.length) return null;
try {
var c = sanitizeMorphs(m);
if (!c || !c.length) return null;
try { if (typeof isPristineDefaultLayout === "function" && isPristineDefaultLayout(c)) return null; } catch (eP) {}
return c;
} catch (eS) { return null; }
});
} else {
customPoseMorphs = new Array(customPoseUrls.length).fill(null);
}
} catch (eM2) { try { customPoseMorphs = new Array(customPoseUrls.length).fill(null); } catch (eM3) {} }
try {
if (s.locked && s.locked.length === customPoseUrls.length) customPoseLocked = s.locked.map(function (b) { return !!b; });
else customPoseLocked = new Array(customPoseUrls.length).fill(false);
} catch (eL2) { try { customPoseLocked = new Array(customPoseUrls.length).fill(false); } catch (eL3) {} }
try {
if (s.glow && s.glow.length === customPoseUrls.length) customPoseGlow = s.glow.map(function (g) { return (g && typeof g === "object") ? g : null; });
else customPoseGlow = new Array(customPoseUrls.length).fill(null);
} catch (eG2) { try { customPoseGlow = new Array(customPoseUrls.length).fill(null); } catch (eG3) {} }
try {
if (typeof stopFrameAudio === "function") stopFrameAudio();
} catch (eFA) {}
try {
if (s.audioNames && s.audioNames.length === customPoseUrls.length) {
customPoseAudio = new Array(customPoseUrls.length).fill(null);
customPoseAudioNames = s.audioNames.map(function (x) { return (typeof x === "string") ? x.slice(0, 80) : ""; });
} else {
customPoseAudio = new Array(customPoseUrls.length).fill(null);
customPoseAudioNames = new Array(customPoseUrls.length).fill("");
}
} catch (eA2) { try { customPoseAudio = new Array(customPoseUrls.length).fill(null); customPoseAudioNames = new Array(customPoseUrls.length).fill(""); } catch (eA3) {} }
try {
if (s.frameSuites && s.frameSuites.length === customPoseUrls.length && typeof ensurePoseSuiteLen === "function") {
ensurePoseSuiteLen();
for (var fsi = 0; fsi < customPoseUrls.length; fsi++) {
var fs0 = s.frameSuites[fsi];
customPoseSuite[fsi] = (fs0 === "avatar" || fs0 === "mascot") ? fs0 : null;
}
} else if (typeof ensurePoseSuiteLen === "function") ensurePoseSuiteLen();
} catch (eFS) { try { if (typeof ensurePoseSuiteLen === "function") ensurePoseSuiteLen(); } catch (eFS2) {} }
if (typeof s.idx === "number" && isFinite(s.idx)) {
customPoseIdx = ((Math.floor(s.idx) % customPoseUrls.length) + customPoseUrls.length) % customPoseUrls.length;
customPoseT = 0;
try { ready = false; } catch (e) {}
robot.src = customPoseUrls[customPoseIdx];
}

try {
var hfm = (typeof customPoseMorphs !== "undefined" && customPoseMorphs) ? customPoseMorphs[customPoseIdx] : null;
if (hfm && hfm.length && typeof applyMorphs === "function") applyMorphs(hfm);
} catch (eHA) {}
try {
var hfg = (typeof customPoseGlow !== "undefined" && customPoseGlow) ? customPoseGlow[customPoseIdx] : null;
if (hfg && typeof applyGlowLayout === "function") applyGlowLayout(hfg);
} catch (eHG) {}
try {
var hfh = (typeof customPoseHashes !== "undefined" && customPoseHashes) ? customPoseHashes[customPoseIdx] : null;
if (hfh) {
currentPhotoHash = hfh;
try { currentPhotoHashPending = Promise.resolve(hfh); } catch (eHP) {}
}
} catch (eHH) {}
} else {
try { if (typeof ensurePoseAlign === "function") ensurePoseAlign(customPoseUrls.length); } catch (eA2) {}
}
try { if (typeof syncAlignOut === "function") syncAlignOut(); } catch (eA3) {}
try { syncPoseUI(); } catch (e) {}
try { if (typeof syncStopBeat === "function") syncStopBeat(); } catch (e2) {}
try { if (typeof syncStopMode === "function") syncStopMode(); } catch (e3) {}
try { if (typeof renderStopGrid === "function") renderStopGrid(true); } catch (e4) {}
try { if (typeof syncOrbHideBtns === "function") syncOrbHideBtns(); } catch (eOH2) {}
return true;
} catch (e) { return false; }
}

var WORK_STASH_KEY = "sinfinite.session.work.v1";
function saveWorkProgress() {
try { if ((typeof autoWritesBlocked === "function" && autoWritesBlocked()) || (typeof autoWriteLock !== "undefined" && autoWriteLock)) return false; } catch (eLB2) {}
try {
if (!window.sessionStorage) return false;
var hash = null;
try { hash = (typeof currentPhotoHash !== "undefined") ? currentPhotoHash : null; } catch (e) { hash = null; }
if (!hash) return false;
var morphs = null, glow = null;
try { if (typeof collectMorphs === "function") morphs = collectMorphs(); } catch (e) {}
try { if (typeof collectGlowLayout === "function") glow = collectGlowLayout(); } catch (e2) {}
if ((!morphs || !morphs.length) && !glow) return false;
var s = JSON.stringify({ v: 1, hash: hash, morphs: morphs || [], glow: glow || null, orbsHidden: !!orbsHidden });
if (!s || s.length > 200000) return false;
sessionStorage.setItem(WORK_STASH_KEY, s);
return true;
} catch (e) { return false; }
}
function readWorkProgress() {
try {
var raw = window.sessionStorage ? sessionStorage.getItem(WORK_STASH_KEY) : null;
if (!raw) return null;
var w = JSON.parse(raw);
if (!w || typeof w !== "object") return null;
return w;
} catch (e) { return null; }
}
function clearWorkProgress() { try { if (window.sessionStorage) sessionStorage.removeItem(WORK_STASH_KEY); } catch (e) {} }
function applyWorkProgress() {
try { if ((typeof autoWritesBlocked === "function" && autoWritesBlocked()) || (typeof autoWriteLock !== "undefined" && autoWriteLock)) return false; } catch (eAL2) {}
try {
var w = readWorkProgress();
if (!w || !w.hash) return false;
var cur = null;
try { cur = (typeof currentPhotoHash !== "undefined") ? currentPhotoHash : null; } catch (e) { return false; }
if (!cur || w.hash !== cur) return false;
var did = false;
try { if (w.morphs && w.morphs.length && typeof applyMorphs === "function") did = applyMorphs(w.morphs) || did; } catch (e) {}
try { if (w.glow && typeof applyGlowLayout === "function") { if (applyGlowLayout(w.glow)) did = true; } } catch (e2) {}
try { if (typeof w.orbsHidden === "boolean") orbsHidden = w.orbsHidden; } catch (eOH3) {}
try { if (typeof syncOrbHideBtns === "function") syncOrbHideBtns(); } catch (eOH4) {}
return did;
} catch (e) { return false; }
}
try {
setInterval(function () {
try {
if (document.hidden) return;
if (typeof customMode !== "undefined" && !customMode) return;
if (!currentPanelName) return;
saveWorkProgress();
} catch (e) {}
}, 5000);
} catch (e) {}

function finishProject(opts) {
try { if (typeof saveWorkProgress === "function") saveWorkProgress(); } catch (e) {}
try { if (typeof saveStopProgress === "function") saveStopProgress(); } catch (e2) {}
try {
var av = true;
try { av = (typeof isAvatar === "function") ? isAvatar() : true; } catch (e3) {}
if (av) { if (typeof saveCurrentPoints === "function") saveCurrentPoints(); }
else { if (typeof saveGlowSpots === "function") saveGlowSpots(); }
} catch (e4) {}
try { if (typeof clearStopDirty === "function") clearStopDirty(); } catch (eSD) {}
var stay = !!(opts && opts.stay);
if (!stay) { try { if (typeof panelsHome === "function") panelsHome(); } catch (e5) {} }
try { note("🗄️ Project archived — photo, points, track and Creator progress are held in Avatar/Mascot history. Continue anytime via 🖼️ Upload Pic/s → ↩ Restore."); } catch (e6) {}
}

var SESSION_STASH_KEY = "sinfinite.session.stash.v1";
function readSessionStash() {
try {
var raw = (window.sessionStorage) ? sessionStorage.getItem(SESSION_STASH_KEY) : null;
if (!raw) return null;
var st = JSON.parse(raw);
if (!st || !st.photos || !st.photos.length) return null;
return st;
} catch (e) { return null; }
}
function writeSessionStashBestEffort(st) {

var slim = function (photos, hashes, names, track, trackName) {
return JSON.stringify({ v: 1, photos: photos, hashes: hashes || [], names: names || [], track: track || null, trackName: trackName || "", mode: st.mode || "avatar", savedAt: st.savedAt || Date.now() });
};
var attempts = [];
try {
attempts.push(slim(st.photos, st.hashes, st.names, st.track, st.trackName));
attempts.push(slim(st.photos, st.hashes, st.names, null, ""));
for (var n = 4; n >= 1; n--) {
if (st.photos.length > n) attempts.push(slim(st.photos.slice(0, n), (st.hashes || []).slice(0, n), (st.names || []).slice(0, n), null, ""));
}
} catch (e) { return false; }
try {
if (!window.sessionStorage) return false;
for (var i = 0; i < attempts.length; i++) {
try { sessionStorage.setItem(SESSION_STASH_KEY, attempts[i]); return true; }
catch (e2) {  }
}
} catch (e) {}
return false;
}
function clearSessionStash() { try { if (window.sessionStorage) sessionStorage.removeItem(SESSION_STASH_KEY); } catch (e) {} try { if (window.sessionStorage) sessionStorage.removeItem("sinfinite.playlist.v1"); } catch (e2) {} try { playlistPos = 0; trackQueue = []; trackAutoAdvance = true; } catch (e3) {} }
function compressPhotoUrl(url, maxDim, quality, cb) {

try {
var img = new Image();
img.onload = function () {
try {
var w = img.naturalWidth || img.width || 1, h = img.naturalHeight || img.height || 1;
var s = Math.min(1, maxDim / Math.max(w, h));
var cw = Math.max(1, Math.round(w * s)), ch = Math.max(1, Math.round(h * s));
var c = document.createElement("canvas"); c.width = cw; c.height = ch;
var g = c.getContext("2d");
try { g.fillStyle = "#000"; g.fillRect(0, 0, cw, ch); } catch (e2) {}
g.drawImage(img, 0, 0, cw, ch);
try { cb(c.toDataURL("image/jpeg", quality)); } catch (e3) { cb(null); }
} catch (e) { cb(null); }
};
img.onerror = function () { cb(null); };
img.src = url;
} catch (e) { try { cb(null); } catch (e2) {} }
}
function stashPhotoEntries(entries) {

try {
var list = (entries || []).filter(function (en) { return en && en.url; });
if (!list.length) return;
var maxDim = list.length > 1 ? 768 : 1024;
var out = new Array(list.length), pending = list.length;
list.forEach(function (en, i) {
var fin = function (curl, hash) {
out[i] = curl ? { url: curl, hash: hash || null, name: en.name || "Photo" } : null;
if (--pending === 0) {
try {
var prev = readSessionStash() || {};
var kept = out.filter(Boolean);
if (!kept.length) return;
writeSessionStashBestEffort({
v: 1,
photos: kept.map(function (p) { return p.url; }),
hashes: kept.map(function (p) { return p.hash; }),
names: kept.map(function (p) { return p.name; }),
track: prev.track || null, trackName: prev.trackName || "",
mode: prev.mode || ((typeof isAvatar === "function" && isAvatar()) ? "avatar" : "mascot"), savedAt: Date.now()
});
try { syncRestoreRow(); } catch (e) {}
} catch (e) {}
}
};
compressPhotoUrl(en.url, maxDim, 0.82, function (curl) {
if (!curl) { fin(null); return; }

try {
var blobP = null;
try { blobP = fetch(en.url).then(function (r) { return r.blob(); }); }
catch (e2) { blobP = null; }
if (blobP && blobP.then && typeof photoHash === "function") {
blobP.then(function (b) { return photoHash(b); }).then(function (h) { fin(curl, h); }).catch(function () { fin(curl, null); });
} else fin(curl, null);
} catch (e) { fin(curl, null); }
});
});
} catch (e) {}
}
function stashPhotoFiles(files) {
try {
var list = (files || []).filter(function (f) { try { return f && (!f.type || f.type.indexOf("image/") === 0); } catch (e) { return false; } });
if (!list.length) return;
var pending = list.length, entries = new Array(list.length);
list.forEach(function (f, i) {
try {
var rd = new FileReader();
rd.onload = function () { entries[i] = { url: rd.result, name: (f && f.name) || "Photo" }; if (--pending === 0) stashPhotoEntries(entries); };
rd.onerror = function () { entries[i] = null; if (--pending === 0) stashPhotoEntries(entries); };
rd.readAsDataURL(f);
} catch (e) { entries[i] = null; if (--pending === 0) stashPhotoEntries(entries); }
});
} catch (e) {}
}
function stashPhotoDataUrl(dataUrl, name) {
try { if (dataUrl) stashPhotoEntries([{ url: dataUrl, name: name || "Photo" }]); } catch (e) {}
}
function stashTrackFile(file) {
try {
if (!file) return;
var rd = new FileReader();
rd.onload = function () {
try {
var prev = readSessionStash() || {};
if ((!prev.photos || !prev.photos.length) && !rd.result) return;
prev.v = 1; prev.track = rd.result; prev.trackName = file.name || "your file"; prev.savedAt = Date.now();
if (!prev.mode) prev.mode = (typeof isAvatar === "function" && isAvatar()) ? "avatar" : "mascot";
writeSessionStashBestEffort(prev);
try { syncRestoreRow(); } catch (e) {}
} catch (e) {}
};
rd.onerror = function () {};
rd.readAsDataURL(file);
} catch (e) {}
}
var userTrackDB = null;
function userTrackDBOpen() {
return new Promise(function (res, rej) {
try {
var rq = indexedDB.open("sinfinite", 1);
rq.onupgradeneeded = function () { try { var db = rq.result; if (db && !db.objectStoreNames.contains("user_tracks")) db.createObjectStore("user_tracks", { keyPath: "key" }); } catch (e) {} };
rq.onsuccess = function () { try { userTrackDB = rq.result; } catch (e) {} res(userTrackDB); };
rq.onerror = function () { try { rej(rq.error || new Error("idb")); } catch (e) { rej(new Error("idb")); } };
rq.onblocked = function () { try { rej(new Error("blocked")); } catch (e) {} };
} catch (e) { rej(e); }
});
}
function idbUserTrackAll() {
return userTrackDBOpen().then(function (db) {
return new Promise(function (res, rej) {
try {
var tx = db.transaction("user_tracks", "readonly"), st = tx.objectStore("user_tracks"), out = [];
if (typeof st.getAll === "function") {
var g = st.getAll();
g.onsuccess = function () { try { res(g.result || []); } catch (e) { res([]); } };
g.onerror = function () { try { rej(g.error || new Error("getAll")); } catch (e) { rej(new Error("getAll")); } };
return;
}
var c = st.openCursor();
c.onsuccess = function () { try { var cur = c.result; if (!cur) { res(out); return; } out.push(cur.value); cur.continue(); } catch (e) { res(out); } };
c.onerror = function () { try { rej(c.error || new Error("cursor")); } catch (e) { rej(new Error("cursor")); } };
} catch (e) { rej(e); }
});
});
}
function idbUserTrackPut(rec) {
return userTrackDBOpen().then(function (db) {
return new Promise(function (res, rej) {
try {
var tx = db.transaction("user_tracks", "readwrite");
tx.objectStore("user_tracks").put(rec);
tx.oncomplete = function () { res(true); };
tx.onerror = function () { try { rej(tx.error || new Error("put")); } catch (e) { rej(new Error("put")); } };
} catch (e) { rej(e); }
});
});
}
function idbUserTrackGet(key) {
return userTrackDBOpen().then(function (db) {
return new Promise(function (res, rej) {
try {
var tx = db.transaction("user_tracks", "readonly");
var rq = tx.objectStore("user_tracks").get(key);
rq.onsuccess = function () { try { res(rq.result || null); } catch (e) { res(null); } };
rq.onerror = function () { try { rej(rq.error || new Error("get")); } catch (e) { rej(new Error("get")); } };
} catch (e) { rej(e); }
});
});
}
function playlistEntryUsesUrl(u) {
try {
if (!u || typeof BUNDLED_PLAYLIST === "undefined") return false;
var s = String(u);
for (var i = 0; i < BUNDLED_PLAYLIST.length; i++) { try { var e = BUNDLED_PLAYLIST[i]; if (e && e.src && String(e.src) === s) return true; } catch (e2) {} }
} catch (e) {}
return false;
}
function releaseOrphanUrl(u) {
try {
if (!u) return null;
try { if (typeof playlistEntryUsesUrl === "function" && playlistEntryUsesUrl(u)) return u; } catch (eK) {}
try { if (typeof song !== "undefined" && song && (song.getAttribute("src") === u || song.src === u || song.currentSrc === u)) return u; } catch (eS) {}
if (typeof releaseUrl === "function") return releaseUrl(u);
} catch (e) {}
return null;
}
function idbUserTrackDel(key) {
return userTrackDBOpen().then(function (db) {
return new Promise(function (res, rej) {
try {
var tx = db.transaction("user_tracks", "readwrite");
tx.objectStore("user_tracks").delete(key);
tx.oncomplete = function () { res(true); };
tx.onerror = function () { try { rej(tx.error || new Error("del")); } catch (e) { rej(new Error("del")); } };
} catch (e) { rej(e); }
});
});
}
var userTracksHydrated = false;
function userEntryForUrl(u) {
try {
if (!u || typeof BUNDLED_PLAYLIST === "undefined") return -1;
var s = String(u);
for (var i = 0; i < BUNDLED_PLAYLIST.length; i++) { try { var e = BUNDLED_PLAYLIST[i]; if (e && e.user && e.src && s === e.src) return i; } catch (e2) {} }
} catch (e) {}
return -1;
}
function userEntryForKey(key) {
try {
if (!key || typeof BUNDLED_PLAYLIST === "undefined") return -1;
for (var i = 0; i < BUNDLED_PLAYLIST.length; i++) { try { var e = BUNDLED_PLAYLIST[i]; if (e && e.user && e.key === key) return i; } catch (e2) {} }
} catch (e) {}
return -1;
}
function appendUserTrackRecord(r) {
try {
if (!r || !r.key || !r.blob || typeof BUNDLED_PLAYLIST === "undefined") return -1;
var at = userEntryForKey(r.key);
if (at >= 0) return at;
var url = null;
try { url = holdUrl(URL.createObjectURL(r.blob)); } catch (eU) { return -1; }
if (!url) return -1;
BUNDLED_PLAYLIST.push({ id: "user-" + r.key, key: r.key, title: r.title || "My track", src: url, dur: (isFinite(+r.dur) && +r.dur > 0) ? +r.dur : 0, user: true, take: "UserAudio" });
return BUNDLED_PLAYLIST.length - 1;
} catch (e) { return -1; }
}
function hydrateUserTracks() {
try {
if (userTracksHydrated) return Promise.resolve(true);
return idbUserTrackAll().then(function (recs) {
try {
(recs || []).sort(function (a, b) { try { return (+a.created || 0) - (+b.created || 0); } catch (e) { return 0; } });
(recs || []).forEach(function (r) { try { appendUserTrackRecord(r); } catch (e) {} });
} catch (e) {}
userTracksHydrated = true;
return true;
}).catch(function () { userTracksHydrated = true; return false; });
} catch (e) { try { return Promise.resolve(false); } catch (e2) { return Promise.reject(e); } }
}
function stashUserTrackKey(key) {
try {
var prev = readSessionStash() || {};
prev.v = 1; prev.track = null; prev.trackName = ""; prev.trackKey = key || null; prev.savedAt = Date.now();
if (!prev.mode) prev.mode = (typeof isAvatar === "function" && isAvatar()) ? "avatar" : "mascot";
writeSessionStashBestEffort(prev);
try { syncRestoreRow(); } catch (e) {}
} catch (e) {}
}
function syncRestoreRow() {

try {
var st = readSessionStash();
var row = document.getElementById("restoreSessionRow");
var btn = document.getElementById("restoreSessionBtn");
var show = !!(st && st.photos && st.photos.length && (typeof customMode === "undefined" || !customMode));
if (row) row.hidden = !show;

try { var drow = document.getElementById("deleteSessionRow"); if (drow) drow.hidden = !show; } catch (eD) {}
if (btn && show) {
var n = st.photos.length;
btn.textContent = "↩ Restore last session photo" + (n > 1 ? " (" + n + " photos)" : "") + (st.track ? " + track" : "");
}
} catch (e) {}
}
function restoreSessionStash() {
var st = null;
try { st = readSessionStash(); } catch (e) {}
if (!st || !st.photos || !st.photos.length) { try { note("Nothing saved from this session yet."); } catch (e2) {} return false; }
try {
closeUploadChoice();
var photos = st.photos.slice(0, MAX_POSES), hashes = st.hashes || [], names = st.names || [];
if (photos.length > 1) {
try { if (customImgUrl) customImgUrl = releaseUrl(customImgUrl); } catch (e) {}
try { releasePoseSet(); } catch (e2) {}
customPoseUrls = photos.slice();
customPoseIdx = 0; customPoseT = 0;
customPoseMorphs = new Array(customPoseUrls.length).fill(null);
try { customPoseAudio = new Array(customPoseUrls.length).fill(null); } catch (eFA) {}
try { customPoseAudioNames = new Array(customPoseUrls.length).fill(""); } catch (eFAN) {}
try { frameAudioIdx = -1; } catch (eFAI) {}
try { if (typeof stopFrameAudio === "function") stopFrameAudio(); } catch (eFAS) {}
try { customPoseGlow = new Array(customPoseUrls.length).fill(null); } catch (eG) {}
try { customPoseLocked = new Array(customPoseUrls.length).fill(false); } catch (eL) {}
try {
customPoseHashes = (hashes || []).slice(0, customPoseUrls.length);
while (customPoseHashes.length < customPoseUrls.length) customPoseHashes.push("pose-" + customPoseHashes.length + "-restored");
} catch (eH2) { customPoseHashes = []; }
try {
customPoseNames = (names || []).slice(0, customPoseUrls.length);
while (customPoseNames.length < customPoseUrls.length) customPoseNames.push("Frame " + (customPoseNames.length + 1));
} catch (eN2) { customPoseNames = []; }
try { if (typeof ensurePoseAlign === "function") ensurePoseAlign(customPoseUrls.length); } catch (eA) {}
robot.src = customPoseUrls[0];
} else {
try { releasePoseSet(); } catch (e) {}
try { if (customImgUrl) customImgUrl = releaseUrl(customImgUrl); } catch (e2) {}
customImgUrl = photos[0];
robot.src = customImgUrl;
}
customMode = true;
try { if (typeof setPhotoSource === "function") setPhotoSource("user"); } catch (e) {}
try { photoNeedsPlay = true; } catch (e) {}
if (st.track) {
try {
if (customAudioUrl) customAudioUrl = releaseUrl(customAudioUrl);
customAudioUrl = st.track;
customAudioName = st.trackName || "your file";
song.src = customAudioUrl; song.load();
} catch (e) {}
} else if (st.trackKey) {
try { if (typeof loadUserTrackByKey === "function") loadUserTrackByKey(st.trackKey, false); } catch (e) {}
}
syncTrackUI();
var wantAv = true;
try { wantAv = st.mode ? st.mode !== "mascot" : (typeof isAvatar === "function" ? isAvatar() : true); } catch (e) { wantAv = true; }

var backToStop = false;
try { backToStop = photos.length > 1 && !!readStopProgress(); } catch (e) {}
if (backToStop) {
try {
var held = readStopProgress();
if (held && (held.suite === "avatar" || held.suite === "mascot")) wantAv = (held.suite === "avatar");
} catch (e2) {}
}
try { setAvatarMode(wantAv, { keepPanel: true }); } catch (e) { try { avatarMode = wantAv; } catch (e2) {} }
if (backToStop) {
try { if (typeof applyStopProgress === "function") applyStopProgress(); } catch (e) {}
try { showPanel("stop"); } catch (e2) {}
} else {
showPanel("cal");
}
try { syncCalDock(); } catch (e) {}
try { stage.style.touchAction = "none"; } catch (e) {}
if (wantAv) {
try { if (typeof setPhotoStyle === "function") setPhotoStyle("orbs", true); } catch (e) {}
try { if (typeof setGuidesPref === "function") setGuidesPref("keep"); else GUIDES = true; } catch (e2) { try { GUIDES = true; } catch (e3) {} }
try { resetMorphs(); } catch (e) {}
try { selectedMorph = -1; } catch (e) {}
try { markSelectedMorph(); setOpenMorph(-1); } catch (e) {}
} else {
try { if (typeof setPhotoStyle === "function") setPhotoStyle("glow", true); } catch (e) {}
try { if (typeof legacyFreshPhoto === "function") legacyFreshPhoto(); } catch (e) { try { GUIDES = true; } catch (e2) {} }
}

var heldTweaks = false;
if (photos.length > 1) {
try {
var fhh = (typeof customPoseHashes !== "undefined" && customPoseHashes[customPoseIdx]) || null;
if (fhh) {
currentPhotoHash = fhh;
try { currentPhotoName = (typeof customPoseNames !== "undefined" && customPoseNames[customPoseIdx]) || ("Frame " + (customPoseIdx + 1)); } catch (eN3) {}
try { currentPhotoHashPending = Promise.resolve(fhh); } catch (eP3) {}
}
} catch (eF) {}
try { heldTweaks = !!(typeof applyWorkProgress === "function" && applyWorkProgress()); } catch (eW2) {}

try {
if (typeof loadSlots === "function") loadSlots().then(function (slots) {
if (!slots) return;
var changed = false;
for (var ix = 0; ix < customPoseUrls.length; ix++) {
if (customPoseMorphs[ix]) continue;
var hh = customPoseHashes[ix] || null;
if (!hh) continue;
var ss = slots[hh];
if (ss && ss.morphs && ss.morphs.length) {
var lv = ss.morphs; 
var cl = null;
try { cl = (typeof sanitizeMorphs === "function") ? sanitizeMorphs(lv) : null; } catch (eSZ) {}
if (cl && cl.length) { customPoseMorphs[ix] = cl; changed = true; }
}
}
if (changed) {
try {
var cfm = customPoseMorphs[customPoseIdx];
if (cfm && cfm.length && typeof applyMorphs === "function") applyMorphs(cfm);
} catch (eAC2) {}
}
try { if (typeof renderSlots === "function") renderSlots(); } catch (eRS2) {}
}).catch(function () {});
} catch (eL2) {}
} else
try {
var h0 = hashes[0] || null;
if (h0) {
try { currentPhotoHash = h0; } catch (e) {}
try { currentPhotoName = names[0] || "Photo"; } catch (e2) {}
try { currentPhotoHashPending = Promise.resolve(h0); } catch (e3) {}
try { if (typeof loadSlot === "function") loadSlot(h0, true); } catch (e4) {}
try { if (typeof loadGlowSlot === "function") loadGlowSlot(h0, true); } catch (e5) {}
try { if (typeof renderSlots === "function") renderSlots(); } catch (e6) {}
try { if (typeof renderGlowSlots === "function") renderGlowSlots(); } catch (e7) {}
try { heldTweaks = !!(typeof applyWorkProgress === "function" && applyWorkProgress()); } catch (e8) {}
}
} catch (e) {}
try { if (typeof syncPoseUI === "function") syncPoseUI(); } catch (e) {}
try { if (typeof syncTransportUI === "function") syncTransportUI(); } catch (e) {}
try { syncRestoreRow(); } catch (e) {}
if (backToStop) {
try { parkOnPanel(document.getElementById("stopPanel")); } catch (e) {}
try { note("↩ Stop Motion Creator back where you left it (" + photos.length + " photos" + (st.track ? " with its track" : "") + ") — frame, step pace and beat-snap held." + (heldTweaks ? " Unsaved tweaks held too." : "")); } catch (e2) {}
} else {
try { parkOnPanel(document.getElementById("calPanel")); } catch (e) {}
try { note("↩ Last session photo back" + (photos.length > 1 ? " (" + photos.length + " photos)" : "") + (st.track ? " with its track" : "") + " — park the orbs and Sing." + (heldTweaks ? " Your last tweaks came back too." : "")); } catch (e2) {}
}
return true;
} catch (e) { try { note("Couldn't restore that photo."); } catch (e2) {} return false; }
}

