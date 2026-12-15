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
    try { curA = currentTrackIdx(); } catch (eC) {}
    var atA = order.indexOf(curA), ni = -1;
    ni = (atA < 0) ? order[0] : order[(atA + 1) % order.length];
    if (!(ni >= 0)) return false;
    try { pickedTrackIdx = ni; } catch (eP3) {}
    loadBundledTrackGlobal(ni, autoplay !== false);
    try { renderTrackPopList(); } catch (eR3) {}
    return true;
  } catch (e) { return false; }
}

/* ---------- Back: restart after 3s, else previous row in screen order (wraps) ---------- */
function plDeckBack() {
  try {
    var t = 0, has = false;
    try { t = (typeof song !== "undefined" && song && song.currentTime) || 0; } catch (eT) { t = 0; }
    try { has = (typeof trackHasAir === "function") ? trackHasAir() : false; } catch (eH) { has = false; }
    if (has && t > 3) {
      var s0 = 0;
      try { var b = (typeof clipBoundsForEl === "function") ? clipBoundsForEl(song, false) : null; if (b && b.e > b.s) s0 = Math.max(0, +b.s || 0); } catch (eB) { s0 = 0; }
      try { song.currentTime = s0; } catch (eS) {}
      try { if (typeof playSong === "function") playSong(); } catch (eP) {}
      return true;
    }
    var orderB = plDeckOrder();
    if (!orderB.length) return false;
    var cur = -1;
    try { cur = currentTrackIdx(); } catch (eC) {}
    var at = orderB.indexOf(cur), prev;
    if (at < 0) prev = orderB[orderB.length - 1];
    else prev = orderB[(at - 1 + orderB.length) % orderB.length];
    try { pickedTrackIdx = prev; } catch (eP2) {}
    loadBundledTrackGlobal(prev, true);
    try { renderTrackPopList(); } catch (eR) {}
    return true;
  } catch (e) { return false; }
}

/* ---------- live countdown: active .tdur shows remaining M:SS ---------- */
var plDeckLastTxt = "";
function plDeckTick() {
  try {
    if (typeof song === "undefined" || !song) return;
    /* hold the chosen pip speed without touching anything else */
    try { if (song.playbackRate !== plDeckRate) song.playbackRate = plDeckRate; } catch (eR) {}
    if (song.paused) return; /* hold the readout while paused */
    var td = plDeckActiveDurEl();
    if (!td) return;
    var end = plDeckEndBound();
    if (!(end > 0)) {
      var full = "";
      try { full = fmtTrackDur(trackEntryDur(currentTrackIdx())); } catch (eF) { return; }
      if (td.textContent !== full) { td.textContent = full; plDeckLastTxt = full; }
      return;
    }
    var cur = 0;
    try { cur = song.currentTime || 0; } catch (eC) { cur = 0; }
    var rem = end - cur;
    if (!(rem > 0)) rem = 0;
    var txt = (rem <= 0) ? "0:00" : fmtTrackDur(rem); /* fmtTrackDur ceils up */
    if (txt !== plDeckLastTxt || td.textContent !== txt) { td.textContent = txt; plDeckLastTxt = txt; }
  } catch (e) {}
}

/* ---------- deck button UI ---------- */
function plDeckSyncDeck() {
  try {
    var sh = plDeckEl("shuffleToggle");
    if (sh) {
      try {
        if (sh.tagName === "INPUT") sh.checked = !!isShuffleEnabled;
        else { sh.classList.toggle("on", !!isShuffleEnabled); sh.setAttribute("aria-pressed", isShuffleEnabled ? "true" : "false"); }
      } catch (eA) {}
    }
    var mu = plDeckEl("trackMute");
    if (mu) {
      var m = false;
      try { m = (typeof song !== "undefined" && song && !!song.muted); } catch (eM) { m = false; }
      try {
        if (mu.tagName === "INPUT") mu.checked = m;
        else { mu.textContent = m ? "🔇" : "🔊"; mu.setAttribute("aria-pressed", m ? "true" : "false"); mu.setAttribute("aria-label", m ? "Unmute" : "Mute"); }
      } catch (eC) {}
    }
    plDeckSyncPip();
  } catch (e) {}
}
/* speed cookie: label names the NEXT action (x>> -> 1.5x, x>>> -> 2.0x, x> -> 1.0x) */
var PL_DECK_X = "M4.5 10 L8.5 14 M8.5 10 L4.5 14";
function plDeckPipPaths() {
  if (plDeckRate === 1.5) return PL_DECK_X + " M10.5 8.5 L13.5 12 L10.5 15.5 M14 8.5 L17 12 L14 15.5 M17.5 8.5 L20.5 12 L17.5 15.5";
  if (plDeckRate === 2.0) return PL_DECK_X + " M13 8 L18 12 L13 16";
  return PL_DECK_X + " M11 8.5 L14.5 12 L11 15.5 M15 8.5 L18.5 12 L15 15.5";
}
function plDeckPipNext() {
  if (plDeckRate === 1.5) return "2.0x";
  if (plDeckRate === 2.0) return "1.0x";
  return "1.5x";
}
function plDeckSyncPip() {
  try {
    var pip = plDeckEl("playlistSpeedPip");
    if (!pip) return;
    var key = String(plDeckRate);
    if (pip._plRate === key) return;
    pip._plRate = key;
    var next = plDeckPipNext();
    pip.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + plDeckPipPaths() + '"/></svg>';
    try { pip.setAttribute("aria-label", "Playback speed " + key + "x — activate " + next); } catch (eA) {}
  } catch (e) {}
}
function plDeckCycleRate() {
  plDeckRate = (plDeckRate === 1.0) ? 1.5 : ((plDeckRate === 1.5) ? 2.0 : 1.0);
  try { if (typeof song !== "undefined" && song) song.playbackRate = plDeckRate; } catch (e) {}
  try { localStorage.setItem("sinfinite.plrate.v1", String(plDeckRate)); } catch (eL) {}
  plDeckSyncPip();
}
/* speed-cookie auto-start: if paused with nothing to resume, load the
   selected (else first visible) track and play it; drawer stays open */
function plDeckPipPreview() {
  try {
    var playing = false, has = false;
    try { playing = (typeof song !== "undefined" && song && !song.paused); } catch (eP) {}
    if (playing) return;
    try { has = (typeof trackHasAir === "function") ? trackHasAir() : false; } catch (eH) {}
    if (has) { try { if (typeof playSong === "function") playSong(); else song.play(); } catch (eP2) {} return; }
    var order = plDeckOrder();
    if (!order.length) { try { note("No tracks to preview — tap + Add Audio first."); } catch (eN) {} return; }
    var pick = -1;
    try { if (typeof pickedTrackIdx === "number" && order.indexOf(pickedTrackIdx) >= 0) pick = pickedTrackIdx; } catch (eK) {}
    if (pick < 0) pick = order[0];
    try { pickedTrackIdx = pick; } catch (eP3) {}
    try { loadBundledTrackGlobal(pick, true); } catch (eL) {}
    try { renderTrackPopList(); } catch (eR) {}
  } catch (e) {}
}
function plDeckSetMuted(m) {
  try { if (typeof song !== "undefined" && song) song.muted = !!m; } catch (e) {}
  try { window.isMuted = !!m; } catch (eW2) {}
  plDeckSyncDeck();
}

/* ---------- wire buttons ---------- */
function plDeckWire() {
  try {
    var sh = plDeckEl("shuffleToggle");
    if (sh && !sh._plWired) {
      sh._plWired = true;
      sh.addEventListener("change", function () {
        var on = false;
        try { on = (sh.tagName === "INPUT") ? !!sh.checked : !isShuffleEnabled; } catch (eM) { on = !isShuffleEnabled; }
        isShuffleEnabled = on;
        try { window.isShuffleEnabled = isShuffleEnabled; } catch (eW2) {}
        try { localStorage.setItem("sinfinite.shuffle.v1", isShuffleEnabled ? "1" : "0"); } catch (eL) {}
        try { plDeckLastTxt = ""; } catch (eT) {}
        try { if (typeof applyShuffleOrder === "function") applyShuffleOrder(on); else if (typeof renderTrackPopList === "function") renderTrackPopList(); } catch (eR) {}
        plDeckSyncDeck();
        try { note(isShuffleEnabled ? "Shuffle on — rows rearranged, play follows the screen order." : "Shuffle off — original 01 to 10 order restored."); } catch (eN) {}
      });
      var shLab = plDeckEl("shuffleToggleLab");
      if (shLab && !shLab._plWired) {
        shLab._plWired = true;
        shLab.addEventListener("click", function (ev) { try { ev.stopPropagation(); } catch (e) {} });
      }
    }
    var bk = plDeckEl("trackBack");
    if (bk && !bk._plWired) {
      bk._plWired = true;
      bk.addEventListener("click", function (ev) { try { ev.stopPropagation(); } catch (e) {} plDeckBack(); });
    }
    var nx = plDeckEl("trackNext");
    if (nx && !nx._plWired) {
      nx._plWired = true;
      nx.addEventListener("click", function (ev) {
        try { ev.stopPropagation(); } catch (e) {}
        if (!plDeckAdvance(true, true)) { try { note("End of playlist — Auto is off."); } catch (eN) {} }
      });
    }
    var mu = plDeckEl("trackMute");
    if (mu && !mu._plWired) {
      mu._plWired = true;
      mu.addEventListener("click", function (ev) {
        try { ev.stopPropagation(); } catch (e) {}
        var m = false;
        try { m = !(typeof song !== "undefined" && song && !!song.muted); } catch (eM) { m = true; }
        plDeckSetMuted(m);
      });
    }
    var pip = plDeckEl("playlistSpeedPip") || plDeckEl("trackSpeedPip");
    if (pip && !pip._plWired) {
      pip._plWired = true;
      /* isolated from the Preview toggle: cycle speed, starting playback if paused */
      pip.addEventListener("click", function (ev) {
        try { ev.stopPropagation(); } catch (e) {}
        plDeckCycleRate();
        plDeckPipPreview();
      });
      pip.addEventListener("keydown", function (ev) {
        try {
          if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); ev.stopPropagation(); plDeckCycleRate(); plDeckPipPreview(); }
        } catch (e) {}
      });
    }
  } catch (e) {}
  plDeckSyncDeck();
}

/* ---------- song event hooks: rate guard, countdown hold/restore ---------- */
function plDeckHookSong() {
  try {
    if (typeof song === "undefined" || !song || song._plDeckHooked) return;
    song._plDeckHooked = true;
    song.addEventListener("play", function () {
      try { if (song.playbackRate !== plDeckRate) song.playbackRate = plDeckRate; } catch (e) {}
      plDeckLastTxt = "";
      plDeckTick();
    });
    song.addEventListener("pause", function () {
      /* hold: leave the countdown text exactly where it stopped */
      try { if (typeof syncTrackBtn === "function") syncTrackBtn(); } catch (e) {}
    });
    song.addEventListener("seeked", function () { plDeckLastTxt = ""; plDeckTick(); });
    song.addEventListener("loadedmetadata", function () {
      /* switched tracks: restore the full-duration readout, then count down */
      plDeckLastTxt = "";
      try { if (song.playbackRate !== plDeckRate) song.playbackRate = plDeckRate; } catch (e) {}
      try { renderTrackPopList(); } catch (eR) {}
      plDeckTick();
      plDeckSyncDeck();
    });
    song.addEventListener("ended", function () {
      /* stopped with nowhere to go (Auto off, queue empty): restore full time */
      setTimeout(function () {
        try { if (typeof song !== "undefined" && song && !song.paused) return; } catch (e) { return; }
        plDeckLastTxt = "";
        try { renderTrackPopList(); } catch (eR) {}
        plDeckSyncDeck();
      }, 120);
    });
  } catch (e) {}
}

/* ---------- route track-end advancement through the deck (queue/shuffle/loop) ---------- */
try {
  if (typeof playlistNext === "function" && !playlistNext._plDeckWrapped) {
    var __plWrapped = function (autoplay) { return plDeckAdvance(autoplay, false); };
    __plWrapped._plDeckWrapped = true;
    try { window.playlistNext = __plWrapped; } catch (eW) { playlistNext = __plWrapped; }
  }
} catch (eW2) {}

/* ---------- boot + steady tick ---------- */
plDeckWire();
plDeckHookSong();
try { setInterval(plDeckTick, 250); } catch (eI) {}
try { setInterval(function () { plDeckHookSong(); plDeckSyncDeck(); }, 2000); } catch (eI2) {}

/* ---------- Store buttons at the top of the Playlist Builder ----------
   PLACEHOLDER LINKS for the album "Sinfinite" by DroidShane (not live yet).
   Swap each value for the real album URL when the album is released.
   The hrefs in src/partials/app.html (#trackPopStores) are the fallback and should match. */
var SINFINITE_STORE_LINKS = {
  spotify: "https://open.spotify.com/artist/62P0PtjqQStlYZIOFr9r1v",            /* DroidShane artist page */
  youtubeMusic: "https://music.youtube.com/channel/UCTWX0uYqVnrQdDyZGr6idpQ",    /* DroidShane artist page */
  itunes: "https://music.apple.com/us/artist/droidshane/6836955732",            /* DroidShane artist page (iTunes / Apple Music) */
  amazonMusic: "https://music.amazon.com/search/DroidShane+Sinfinite"           /* search page, no artist page found */
};
try {
  var storeBtns = document.querySelectorAll("#trackPopStores a[data-store]");
  for (var sbi = 0; sbi < storeBtns.length; sbi++) {
    var sbKey = storeBtns[sbi].getAttribute("data-store");
    if (SINFINITE_STORE_LINKS[sbKey]) storeBtns[sbi].setAttribute("href", SINFINITE_STORE_LINKS[sbKey]);
  }
  window.SINFINITE_STORE_LINKS = SINFINITE_STORE_LINKS;
} catch (eSB) {}

} catch (eOuter) {}
})();

