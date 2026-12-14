var splashDone = false, splashWhistled = false, splashCtx = null;
function positionSplash() {
try {
var s = document.getElementById("splashSilo"), st = document.getElementById("stage");
if (!s || !st) return;
var r = st.getBoundingClientRect();
if (!r || r.width < 10) return;
s.style.left = Math.round(r.left) + "px";
s.style.top = Math.round(r.top) + "px";
s.style.width = Math.round(r.width) + "px";
s.style.height = Math.round(r.height) + "px";
} catch (e) {}
}
function splashWhistle() {
try {
if (splashWhistled) return true;
var AC = null;
try { AC = window.AudioContext || window.webkitAudioContext; } catch (eC) { AC = null; }
if (!AC) return false;
if (!splashCtx) { try { splashCtx = new AC(); } catch (eN) { return false; } }
var ctx = splashCtx;
try { if (ctx.state === "suspended" && ctx.resume) ctx.resume(); } catch (eR) {}
if (ctx.state !== "running") return false;
var t0 = 0;
try { t0 = ctx.currentTime + 0.05; } catch (eT) { return false; }
var seq = [[880, 0, 0.22], [1174.66, 0.24, 0.32]];
for (var i = 0; i < seq.length; i++) {
try {
var o = ctx.createOscillator(), g = ctx.createGain();
o.type = "sine";
o.frequency.value = seq[i][0];
var s0 = t0 + seq[i][1], e0 = s0 + seq[i][2];
g.gain.setValueAtTime(0.0001, s0);
try { g.gain.exponentialRampToValueAtTime(0.18, s0 + 0.03); } catch (eA) { g.gain.value = 0.18; }
try { g.gain.exponentialRampToValueAtTime(0.0001, e0); } catch (eB) {}
o.connect(g);
try { g.connect(ctx.destination); } catch (eD) {}
try { o.start(s0); o.stop(e0 + 0.05); } catch (eP) {}
} catch (eN2) {}
}
splashWhistled = true;
return true;
} catch (e) { return false; }
}
function splashStart() {
try {
try { positionSplash(); } catch (eP2) {}
try { splashWhistle(); } catch (eW) {}
try {
setTimeout(function () {
try {
var s = document.getElementById("splashSilo");
if (!s || splashDone) return;
try { s.style.opacity = "0"; } catch (eO) {}
setTimeout(function () { try { s.hidden = true; splashDone = true; } catch (eH) {} }, 1100);
} catch (e) {}
}, 3000);
} catch (eT) {}
try {
var once = function () {
try {
if (splashWhistled) {
try { window.removeEventListener("pointerdown", once, { capture: true }); } catch (eR1) {}
try { window.removeEventListener("keydown", once, { capture: true }); } catch (eR2) {}
return;
}
if (splashWhistle()) {
try { window.removeEventListener("pointerdown", once, { capture: true }); } catch (eR3) {}
try { window.removeEventListener("keydown", once, { capture: true }); } catch (eR4) {}
}
} catch (e) {}
};
window.addEventListener("pointerdown", once, { capture: true });
window.addEventListener("keydown", once, { capture: true });
} catch (eL) {}
try {
window.addEventListener("scroll", function () { try { if (!splashDone) positionSplash(); } catch (e) {} }, { passive: true });
window.addEventListener("resize", function () { try { if (!splashDone) positionSplash(); } catch (e) {} });
} catch (eR) {}
} catch (e) {}
}
try { splashStart(); } catch (eS) {}

