function mouthFeatherPhysToPct(v) {
  try {
    var g = (+v || 0);
    try { if (typeof FEATHER !== "undefined" && FEATHER > 0) g = g / FEATHER; } catch (e) {}
    return Math.max(0, Math.min(1, g));
  } catch (e) { return 0; }
}
/* full content of mouth-vignette.js from archive */
