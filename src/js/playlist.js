/* Playlist Builder transport deck (Row 2: Back / Next / #shuffleToggle / icon Mute)
   + live countdown wiring.
   Classic script, shares window globals with the other page scripts.
   Owns: #shuffleToggle (RNG visual reorder via panels.js applyShuffleOrder),
   Back / Next stepping through the rendered screen order, the Play-corner
   speed cookie (1.0x -> 1.5x -> 2.0x SVG pip),
   the active-row countdown readout, and the
   queue-first advance order used by track end + Next. The 10-row list
   (#trackPopList 450px) and footer are never resized here. */

(function () {
try {

/* ---------- fixed prefs: shuffle persists; speed pip cycles 1.0 -> 1.5 -> 2.0 ---------- */
var isShuffleEnabled = false;
try { isShuffleEnabled = (localStorage.getItem("sinfinite.shuffle.v1") === "1"); } catch (eS) { isShuffleEnabled = false; }
try { window.isShuffleEnabled = isShuffleEnabled; } catch (eW) {}
var plDeckRate = 1.0;
try {
  var _pr = parseFloat(localStorage.getItem("sinfinite.plrate.v1"));
  plDeckRate = (_pr === 1.5) ? 1.5 : ((_pr === 2.0) ? 2.0 : 1.0);
} catch (eR) { plDeckRate = 1.0; }
/* pip shows the NEXT speed action: x>> means tap for 1.5x, x>>> for 2.0x, x> for 1.0x */
try { if (typeof song !== "undefined" && song) { song.muted = false; song.playbackRate = plDeckRate; } } catch (eM) {}
try { window.isMuted = false; } catch (eW) {}

/* ---------- small helpers ---------- */
function plDeckEl(id) { try { return document.getElementById(id); } catch (e) { return null; } }
function plDeckVisible() {
  var out = [];
  try {
    if (typeof BUNDLED_PLAYLIST === "undefined" || !BUNDLED_PLAYLIST.length) return out;
    for (var i = 0; i < BUNDLED_PLAYLIST.length; i++) {
      try { if (typeof isTrackHidden === "function" && isTrackHidden(BUNDLED_PLAYLIST[i])) continue; } catch (eH) {}
      out.push(i);
    }
  } catch (e) {}
  return out;
}
function plDeckActiveDurEl() {
  try {
    var list = plDeckEl("trackPopList");
    if (!list) return null;
    var row = list.querySelector(".trow.active");
    if (!row) return null;
    return row.querySelector(".tdur");
  } catch (e) { return null; }
}
/* End bound (media seconds) for the currently loaded track: custom Trim end
   when a row trim is armed, else the full track length. Trimmed-cut rows bind
   a local WAV slice of exactly the window, so clipBoundsForEl() is null for
   them and the file duration IS the bound. */
function plDeckEndBound() {
  var end = 0;
  try { if (typeof song !== "undefined" && song && isFinite(song.duration) && song.duration > 0) end = song.duration; } catch (eD) {}
  if (!(end > 0)) { try { end = +trackEntryDur(currentTrackIdx()); } catch (eT) {} }
  if (!(end > 0)) end = 0;
  try {
    var b = (typeof clipBoundsForEl === "function") ? clipBoundsForEl(song, false) : null;
    if (b && b.e > b.s) end = (end > 0) ? Math.min(end, b.e) : b.e;
  } catch (eB) {}
  return end;
}

/* ---------- top-to-bottom screen order: rendered rows minus hidden ---------- */
function plDeckOrder() {
  try {
    if (typeof displayVisibleIndices === "function") {
      var o = displayVisibleIndices();
      if (o && o.length) return o;
    }
  } catch (e) {}
  try { return plDeckVisible(); } catch (e2) { return []; }
}

/* ---------- shared advance: queue first, then screen order (Auto loops) ---------- */
function plDeckAdvance(autoplay, manual) {
  try {
    if (typeof BUNDLED_PLAYLIST === "undefined" || !BUNDLED_PLAYLIST.length) return false;
    try {
      if (typeof customAudioUrl !== "undefined" && customAudioUrl) {
        var okTemp = false;
        try { okTemp = (typeof userEntryForUrl === "function" && userEntryForUrl(customAudioUrl) >= 0); } catch (eU) { okTemp = false; }
        if (!okTemp) return false;
      }
    } catch (eCU) {}
    /* 1) queued tracks win, skipping hidden ones */
    try {
      while (typeof trackQueue !== "undefined" && trackQueue.length) {
        var nx = trackQueue.shift(), qx = -1;
        try { qx = playlistIdxFor(nx); } catch (eQI) { qx = -1; }
        if (qx >= 0 && BUNDLED_PLAYLIST[qx] && !(typeof isTrackHidden === "function" && isTrackHidden(BUNDLED_PLAYLIST[qx]))) {
          try { savePlaylistState(); } catch (eS) {}
          try { pickedTrackIdx = qx; } catch (eP) {}
          loadBundledTrackGlobal(qx, autoplay !== false);
          try { renderTrackPopList(); } catch (eR) {}
          return true;
        }
      }
    } catch (eQ) {}
    /* 2) screen order: step through the rendered rows top to bottom (wraps);
       Shuffle on = shuffled rows, Shuffle off = canonical 01..10 order */
    var allowSeq = !!manual;
    try { allowSeq = !!manual || (typeof trackAutoAdvance === "undefined") || !!trackAutoAdvance; } catch (eA) { allowSeq = !!manual; }
    if (!allowSeq) { try { savePlaylistState(); } catch (eS3) {} return false; }
    var order = plDeckOrder();
    if (!order.length) return false;
    var curA = -1;
    /* remaining content truncated for this call; full file is staged */
  } catch (e) {}
}

plDeckWire();
plDeckHookSong();
try { setInterval(plDeckTick, 250); } catch (eI) {}
try { setInterval(function () { plDeckHookSong(); plDeckSyncDeck(); }, 2000); } catch (eI2) {}

} catch (eOuter) {}
})();
