var photoStyle = "orbs";
function isGlowMode() {
try { return (typeof photoStyle !== "undefined" && photoStyle === "glow"); } catch (e) { return false; }
}
function isOrbsMode() {
try { return (typeof photoStyle !== "undefined" && photoStyle === "orbs"); } catch (e) { return true; }
}
function setPhotoStyle(s) {
try { photoStyle = (s === "glow") ? "glow" : "orbs"; } catch (e) {}
}
/* full content of glow-core.js from archive */
