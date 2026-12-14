function bindCal(id, key, fmt) {
var el = document.getElementById(id);
if (!el) return;
var out = document.getElementById(id.replace("El", "Val"));
var f = function () {
if (GLOBAL_FX_KEYS.indexOf(key) < 0) {
try {
if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) {
try {
if (el.type === "checkbox") el.checked = !!window[key];
else if (key === "MSETN" && typeof MSETN === "string") el.value = MSETN;
else if (key === "MPOSE" && typeof MPOSE === "string") el.value = MPOSE;
else if (key === "MRAIN" && typeof MRAIN === "string") el.value = MRAIN;
else if (typeof window[key] !== "undefined" && (typeof window[key] === "string" || typeof window[key] === "number")) el.value = window[key];
if (typeof syncPosUI === "function") syncPosUI();
} catch (eR) {}
return;
}
} catch (eP) {}
}
if (key === "LMODE") LMODE = el.value;
else if (key === "GUIDES") {
GUIDES = el.checked; stage.style.touchAction = (customMode && GUIDES) ? "none" : "";
guidesHiddenForTake = false;
}
else if (key === "PINKORB") PINKORB = el.checked;
else if (key === "HAZEON") HAZEON = el.checked;
else if (key === "EYEON") { EYEON = el.checked; if (typeof syncPartUI === "function") syncPartUI(); }
else if (key === "MOUTHON") { MOUTHON = el.checked; if (typeof syncPartUI === "function") syncPartUI(); }
else if (key === "MPOSE") MPOSE = el.value;
else if (key === "MRAIN") MRAIN = el.value;
else { window[key] = parseFloat(el.value); if (out && fmt) out.textContent = fmt(window[key]); }

if (MOUTH_KEYS.indexOf(key) >= 0 && (typeof MOUTHON === "undefined" || MOUTHON)) mouthSet = true;
if (EYE_KEYS.indexOf(key) >= 0 && (typeof EYEON === "undefined" || EYEON)) eyeSet = true;
};
el.addEventListener("input", f);
el.addEventListener("change", f);
}
var GLOBAL_FX_KEYS = ["SENS", "SMOOTH", "GROOVE", "GLOWB", "GUIDES"];
var f2 = function (v) { return (+v).toFixed(2); };
var MOUTH_KEYS = ["MX", "MY", "MW", "MROT", "MSIZE", "MHEIGHT", "MCOL", "LIPTYPE", "LIPF", "MHZ", "MCORN", "MCROSS", "MINNER", "MFEATHER", "MPRESS", "MPOSE", "MSETN", "MLIP", "MTINT", "MRAIN"];
var EYE_KEYS = ["EXX", "ELY", "ERY", "ELX", "ERX", "ES", "ESH", "EBOB"];

var MOUTH_IDS = ["mxEl", "myEl", "mwEl", "mrotEl", "msizeEl", "mheightEl", "mcolEl", "lipTypeEl", "lipfEl", "mhzEl", "mcornerEl", "mcrossEl", "minnerEl", "mfeatherEl", "mpressEl", "mposeEl", "msetEl", "mlipEl", "mtintEl", "mrainEl"];
var EYE_IDS = ["exxEl", "elyEl", "eryEl", "elxEl", "erxEl", "esEl", "eshEl", "ebobEl"];
function syncPartUI() {
var lock = document.getElementById("lockEl");
var locked = !!(lock && lock.checked);
var mOff = (typeof MOUTHON !== "undefined" && !MOUTHON);
var eOff = (typeof EYEON !== "undefined" && !EYEON);
MOUTH_IDS.forEach(function (id) { var el = document.getElementById(id); if (el) el.disabled = locked || mOff; });
EYE_IDS.forEach(function (id) { var el = document.getElementById(id); if (el) el.disabled = locked || eOff; });
document.querySelectorAll("#calPanel [data-n]").forEach(function (b) {
var t = b.getAttribute("data-n") || "";
var id = t.split(":")[0];
if (MOUTH_IDS.indexOf(id) >= 0) b.disabled = locked || mOff;
else if (EYE_IDS.indexOf(id) >= 0) b.disabled = locked || eOff;
});
}
bindCal("sensEl", "SENS", f2); bindCal("smoothEl", "SMOOTH", f2);
bindCal("grooveEl", "GROOVE", f2); bindCal("glowEl", "GLOWB", f2); bindCal("msizeEl", "MSIZE", f2); bindCal("mheightEl", "MHEIGHT", f2);
bindCal("mxEl", "MX", f2); bindCal("myEl", "MY", f2); bindCal("mwEl", "MW", f2);
bindCal("exxEl", "EXX", f2);
bindCal("elyEl", "ELY", f2); bindCal("eryEl", "ERY", f2); bindCal("elxEl", "ELX", f2); bindCal("erxEl", "ERX", f2); bindCal("esEl", "ES", f2);
bindCal("lipfEl", "LIPF", f2); bindCal("eshEl", "ESH", f2);
bindCal("mcornerEl", "MCORN", f2); bindCal("mcrossEl", "MCROSS", f2);
bindCal("minnerEl", "MINNER", f2); bindCal("mfeatherEl", "MFEATHER", f2); bindCal("mpressEl", "MPRESS", f2);
bindCal("mposeEl", "MPOSE");
bindCal("mrainEl", "MRAIN");
function drawPoseIcon() {
try {
var c = document.getElementById("mposeIcon");
if (!c) return;
var x = c.getContext("2d");
if (!x) return;
var W2 = c.width, H2 = c.height;
x.clearRect(0, 0, W2, H2);
var V = null, forced = null;
try { forced = (typeof MPOSE === "string" && MPOSE && MPOSE !== "auto") ? MPOSE : null; } catch (eF) {}
try { if (forced && typeof VISEMES !== "undefined" && VISEMES[forced]) V = VISEMES[forced]; } catch (eV) {}
if (!V) { try { if (typeof getVisemeTarget === "function") V = getVisemeTarget(); } catch (eG) {} }
if (!V) V = { mul: 1, wide: 1.05 };
var mul = Math.max(0, Math.min(1.2, (+V.mul) || 0));
var wide = Math.max(0.5, Math.min(1.5, (+V.wide) || 1));
var rain = 0;
try { if (typeof MRAIN === "string" && MRAIN === "smile") rain = 1; else if (typeof MRAIN === "string" && MRAIN === "frown") rain = -1; } catch (eR) {}
var edge = "#78f0ff", bar = "#a0faff", fill = "#063c48";
try { if (typeof MEDGE === "string" && MEDGE) edge = MEDGE; } catch (e1) {}
try { if (typeof MBAR === "string" && MBAR) bar = MBAR; } catch (e2) {}
try { if (typeof MFILL === "string" && MFILL) fill = MFILL; } catch (e3) {}
var cx = W2 / 2, cy = H2 / 2;
var pw = W2 * 0.42, ph = Math.max(7, H2 * 0.30);
x.beginPath();
if (x.roundRect) x.roundRect(cx - pw, cy - ph, pw * 2, ph * 2, ph);
else x.rect(cx - pw, cy - ph, pw * 2, ph * 2);
x.fillStyle = fill; x.fill();
x.lineWidth = 3; x.strokeStyle = edge; x.stroke();
var hw = Math.max(4, Math.min(pw * 0.85, pw * (0.45 + 0.55 * (wide - 0.5))));
var hh = (forced === "closed" || mul <= 0) ? 1.2 : Math.max(2, Math.min(ph * 0.8, ph * 0.25 + ph * 0.75 * mul));
x.beginPath();
x.ellipse(cx, cy - rain * 2, hw, hh, 0, 0, Math.PI * 2);
x.fillStyle = "rgba(1,10,14,0.85)"; x.fill();
x.beginPath();
if (rain === 0) x.ellipse(cx, cy, hw * 0.8, Math.max(1.2, hh * 0.45), 0, 0, Math.PI * 2);
else if (rain > 0) x.ellipse(cx, cy - hh * 0.55, hw * 0.8, Math.max(1.4, hh * 0.5), 0, Math.PI * 0.08, Math.PI * 0.92);
else x.ellipse(cx, cy + hh * 0.55, hw * 0.8, Math.max(1.4, hh * 0.5), 0, Math.PI * 1.08, Math.PI * 1.92);
x.lineWidth = 2.5; x.strokeStyle = bar; x.stroke();
} catch (e) {}
}
(function () {
var el = document.getElementById("mposeEl");
if (el) {
el.addEventListener("input", function () { try { drawPoseIcon(); } catch (e) {} });
el.addEventListener("change", function () { try { drawPoseIcon(); } catch (e) {} });
}
try { drawPoseIcon(); } catch (e2) {}
setInterval(function () {
try {
var cal = document.getElementById("calPanel");
if (!cal || cal.hidden) return;
if (typeof isGlowMode === "function" ? !isGlowMode() : true) return;
if (typeof MPOSE === "string" && MPOSE !== "auto") return;
drawPoseIcon();
} catch (e3) {}
}, 700);
})();
bindCal("ebobEl", "EBOB", f2); bindCal("mhzEl", "MHZ", f2);
bindCal("energyEl", "MOTIONSTR", f2);
bindCal("modeEl", "LMODE"); bindCal("guidesEl", "GUIDES");
bindCal("pinkOrbEl", "PINKORB"); bindCal("hazeOnEl", "HAZEON");
bindCal("eyeOnEl", "EYEON"); bindCal("mouthOnEl", "MOUTHON");
bindCal("mrotEl", "MROT", function (v) { return (+v).toFixed(1) + "°"; });

(function () {
var el = document.getElementById("mcolEl");
if (!el) return;
var f = function () { MCOL = el.value; if (typeof MOUTHON === "undefined" || MOUTHON) mouthSet = true; };
el.addEventListener("input", function (e) { try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) { el.value = MCOL; return; } } catch (ePL) {} f(); });
el.addEventListener("change", function (e) { try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) { el.value = MCOL; return; } } catch (ePL) {} f(); });
})();
(function () {
var el = document.getElementById("lipTypeEl");
if (!el) return;
var f = function () { LIPTYPE = el.value; if (typeof MOUTHON === "undefined" || MOUTHON) mouthSet = true; };
el.addEventListener("input", function (e) { try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) { el.value = LIPTYPE; return; } } catch (ePL) {} f(); });
el.addEventListener("change", function (e) { try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) { el.value = LIPTYPE; return; } } catch (ePL) {} f(); });
})();

var MSETN = "Cyan Signal";
(function () {
var el = document.getElementById("msetEl");
if (!el) return;
el.addEventListener("change", function () {
try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) { try { el.value = MSETN; } catch (eR) {} return; } } catch (ePL) {}
var s = null;
try { (MSETS || []).forEach(function (m) { if (m.n === el.value) s = m; }); } catch (e) {}
if (!s) return;
MSETN = s.n;
MCORN = s.c; MCROSS = s.x; MINNER = s.i; MFEATHER = s.fe; MPRESS = s.p;
MEDGE = s.e; MBAR = s.b; MFILL = s.f;
try { var t = document.getElementById("mtintEl"); if (t) t.value = s.e; } catch (e) {}
var pairs = [["mcornerEl", "mcornerVal", s.c], ["mcrossEl", "mcrossVal", s.x], ["minnerEl", "minnerVal", s.i], ["mfeatherEl", "mfeatherVal", s.fe], ["mpressEl", "mpressVal", s.p]];
pairs.forEach(function (p) {
var inp = document.getElementById(p[0]); if (inp) inp.value = p[2];
var o = document.getElementById(p[1]); if (o) o.textContent = (+p[2]).toFixed(2);
});
if (typeof MOUTHON === "undefined" || MOUTHON) mouthSet = true;
});
})();
(function () {
var el = document.getElementById("mtintEl");
if (!el) return;
var f = function () { MEDGE = el.value; MBAR = el.value; if (typeof MOUTHON === "undefined" || MOUTHON) mouthSet = true; };
el.addEventListener("input", function (e) { try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) { el.value = MEDGE; return; } } catch (ePL) {} f(); });
el.addEventListener("change", function (e) { try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) { el.value = MEDGE; return; } } catch (ePL) {} f(); });
})();

var MAX_ORBS = 6;
var ORB_COLORS = ["#ffd166", "#ff6ad5", "#6ad5ff", "#9dff6a", "#c9a7ff", "#ff9d6a"];
var ORB_NUM_KEYS = ["x", "y", "r", "wd", "a", "spd", "dst"];

var ORB_MOVE_INFO = {
off:    { label: "Still",  emoji: "⏸️", desc: "Stays put — just a glow, no tugging." },
bounce: { label: "Bob",    emoji: "🎈", desc: "Gently floats up + down with the music. Start here." },
thrust: { label: "Punch",  emoji: "🥁", desc: "Short punch on each beat — the photo jabs with the drums." },
squish: { label: "Jelly",  emoji: "🍮", desc: "Wobbles like jelly — stretches wide, then tall." },
pulse:  { label: "Throb",  emoji: "💡", desc: "Light only — the glow breathes, the photo stays still." },
swing:  { label: "Sway",   emoji: "↔️", desc: "Sways side to side, slow and smooth." },
wag:    { label: "Waggle", emoji: "🐕", desc: "Fast cheeky side-shake, like a tail wag." }
};
function orbActiveKey(o) {
if (!o) return "off";
var keys = ["bounce", "thrust", "squish", "pulse", "swing", "wag"];
for (var i = 0; i < keys.length; i++) if (o[keys[i]]) return keys[i];
return "off";
}
function orbSetMove(o, key) {
var keys = ["bounce", "thrust", "squish", "pulse", "swing", "wag"];
keys.forEach(function (k) { o[k] = (k === key); });
}
var selectedOrb = -1;
function markSelectedOrb() {
var ctn = document.getElementById("orbList");
if (!ctn) return;
for (var i = 0; i < ctn.children.length; i++) ctn.children[i].classList.toggle("selected", i === selectedOrb);
if (selectedOrb >= 0 && ctn.children[selectedOrb] &&
!document.querySelector('#calPanel .mod[data-mod="orbs"]').classList.contains("collapsed")) {
try { ctn.children[selectedOrb].scrollIntoView({ block: "nearest" }); } catch (e) {}
}
}
function defaultOrb(i) {
var x = 0.32 + 0.07 * i, y = 0.34 + 0.05 * i;

return { color: ORB_COLORS[i % ORB_COLORS.length], x: x, y: y, r: 0.06, wd: 1, a: 0.75, on: true,
spd: 1, dst: 1.8,
bounce: false, thrust: false, squish: false, pulse: false, swing: false, wag: false };
}
var ORB_MOVES = [["bounce", "Bob"], ["thrust", "Punch"], ["squish", "Jelly"], ["pulse", "Throb"], ["swing", "Sway"], ["wag", "Waggle"]];

function syncMoveRow(i) {
var ctn = document.getElementById("orbList");
if (!ctn || !ctn.children[i] || !ORBS[i]) return;
var row = ctn.children[i], o = ORBS[i];
var active = orbActiveKey(o);
var sel = row.querySelector("[data-orb-move]");
if (sel) sel.value = active;
var hint = row.querySelector("[data-orb-hint]");
if (hint) hint.textContent = ORB_MOVE_INFO[active].emoji + " " + ORB_MOVE_INFO[active].desc;
}
function syncOrbRow(i) {
var ctn = document.getElementById("orbList");
if (!ctn || !ctn.children[i] || !ORBS[i]) return;
var row = ctn.children[i], o = ORBS[i];
ORB_NUM_KEYS.forEach(function (k) {
var inp = row.querySelector('[data-orb="' + k + '"]');
if (!inp) return;
inp.value = o[k];
var out = inp.parentElement.querySelector("output");
if (out) out.textContent = (+o[k]).toFixed(2);
});
}
function renderOrbs() {
var ctn = document.getElementById("orbList");
if (!ctn) return;
ctn.innerHTML = "";
var locked = (function () { var L = document.getElementById("lockEl"); return !!(L && L.checked); })();
for (var i = 0; i < ORBS.length; i++) {
(function (o, i) {
var d = document.createElement("div");
d.className = "orb";
var active0 = orbActiveKey(o);
var danceOpts = ["off"].concat(ORB_MOVES.map(function (m) { return m[0]; })).map(function (k) {
var info = ORB_MOVE_INFO[k];
return '<option value="' + k + '"' + (active0 === k ? " selected" : "") + '>' + info.emoji + ' ' + info.label + '</option>';
}).join("");
d.innerHTML =
'<div class="orb-head"><label><input type="checkbox" data-orb="on"' + (o.on ? " checked" : "") + '> Glow ' + (i + 1) + '</label>' +
'<span class="orb-btns"><button type="button" data-orb-prev title="Preview this dance for ~2 seconds">▶</button><button type="button" data-orb-del title="Remove glow">✕</button></span></div>' +
'<div class="srow"><span>Dance</span><select data-orb-move title="One dance at a time — pick one, it previews live">' + danceOpts + '</select><output></output></div>' +
'<div class="orb-hint" data-orb-hint>' + ORB_MOVE_INFO[active0].emoji + ' ' + ORB_MOVE_INFO[active0].desc + '</div>' +
'<div class="srow"><span>How big</span><input type="range" data-orb="r" min="0.002" max="0.6" step="0.0005" value="' + o.r + '" title="How big the glow is"><output>' + (+o.r).toFixed(2) + '</output></div>' +
'<div class="srow"><span>Pull</span><input type="range" data-orb="dst" min="0" max="3" step="0.01" value="' + (o.dst === undefined ? 1.8 : o.dst) + '" title="Pull: how far the dance tugs the photo"><output>' + (+(o.dst === undefined ? 1.8 : o.dst)).toFixed(2) + '</output></div>' +
'<div class="srow"><span>Color</span><input type="color" data-orb="color" value="' + o.color + '" title="Glow color"><output></output></div>' +
'<details class="orb-more"><summary>More (brightness, position, shape, tempo)</summary>' +
'<div class="srow"><span>Brightness</span><input type="range" data-orb="a" min="0" max="1" step="0.01" value="' + o.a + '" title="How bright the glow is (0 = invisible)"><output>' + (+o.a).toFixed(2) + '</output></div>' +
'<div class="srow"><span>Left↔right</span><input type="range" data-orb="x" min="0" max="1" step="0.001" value="' + o.x + '"' + (locked ? " disabled" : "") + ' title="Or tip: just drag the glow on the photo"><output>' + (+o.x).toFixed(2) + '</output></div>' +
'<div class="srow"><span>Up↔down</span><input type="range" data-orb="y" min="0" max="1" step="0.001" value="' + o.y + '"' + (locked ? " disabled" : "") + ' title="Or tip: just drag the glow on the photo"><output>' + (+o.y).toFixed(2) + '</output></div>' +
'<div class="srow"><span>Oval shape</span><input type="range" data-orb="wd" min="0.5" max="2" step="0.01" value="' + (o.wd || 1) + '" title="1 = round, higher = wide oval"><output>' + (+(o.wd || 1)).toFixed(2) + '</output></div>' +
'<div class="srow"><span>Tempo</span><input type="range" data-orb="spd" min="0" max="2" step="0.01" value="' + (o.spd === undefined ? 1 : o.spd) + '" title="How fast this glow dances"><output>' + (+(o.spd === undefined ? 1 : o.spd)).toFixed(2) + '</output></div>' +
'</details>';
ctn.appendChild(d);
d.querySelector('[data-orb="on"]').addEventListener("change", function (e) { try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) { e.target.checked = o.on; return; } } catch (ePL) {} o.on = e.target.checked; });
d.querySelector('[data-orb="color"]').addEventListener("input", function (e) { try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) { e.target.value = o.color; return; } } catch (ePL) {} o.color = e.target.value; });
ORB_NUM_KEYS.forEach(function (k) {
var inp = d.querySelector('[data-orb="' + k + '"]');
if (!inp) return;
var out = inp.parentElement.querySelector("output");
inp.addEventListener("input", function () { try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) { try { syncOrbRow(i); } catch (eS) {} return; } } catch (ePL) {} o[k] = parseFloat(inp.value); if (out) out.textContent = (+o[k]).toFixed(2); });
inp.addEventListener("change", function () { try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) { try { syncOrbRow(i); } catch (eS) {} return; } } catch (ePL) {} o[k] = parseFloat(inp.value); if (out) out.textContent = (+o[k]).toFixed(2); });
});
d.querySelector("[data-orb-del]").addEventListener("click", function () {
try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) return; } catch (ePL) {}
ORBS.splice(i, 1);
if (selectedOrb >= ORBS.length) selectedOrb = ORBS.length - 1;
renderOrbs();
markSelectedOrb();
});
var prevBtn = d.querySelector("[data-orb-prev]");
if (prevBtn) prevBtn.addEventListener("click", function () {
if (orbActiveKey(o) === "off") { try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) return; } catch (ePL) {} orbSetMove(o, "bounce"); syncMoveRow(i); }
try { o.previewUntil = performance.now() + 2000; } catch (e2) {}
note("👀 Previewing Glow " + (i + 1) + " (" + ORB_MOVE_INFO[orbActiveKey(o)].label + ") — watch it dance for ~2 seconds.");
});
d.querySelectorAll("[data-orb-move]").forEach(function (sel) {
sel.addEventListener("change", function (e) {
try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) { try { syncMoveRow(i); } catch (eS) {} return; } } catch (ePL) {}
var k = sel.value;
if (k === "off") orbSetMove(o, "__none__");
else orbSetMove(o, k);
syncMoveRow(i);

try { o.previewUntil = performance.now() + 1500; } catch (e2) {}
});
});
})(ORBS[i], i);
}
var add = document.getElementById("orbAddBtn");
if (add) { add.disabled = ORBS.length >= MAX_ORBS; add.textContent = ORBS.length >= MAX_ORBS ? "Max 6 orbs" : "＋ Add glow orb"; }
var empty = document.getElementById("orbEmpty");
if (empty) empty.hidden = ORBS.length > 0;
}
(function () {
var add = document.getElementById("orbAddBtn");
if (!add) return;
add.addEventListener("click", function () {
try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) return; } catch (ePL) {}
if (ORBS.length >= MAX_ORBS) return;
ORBS.push(defaultOrb(ORBS.length));
selectedOrb = ORBS.length - 1;
renderOrbs();
markSelectedOrb();
});
})();
(function () {
var s = document.getElementById("orbSyncEl");
if (!s) return;
s.addEventListener("change", function (e) {
try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) { e.target.checked = ORB_SYNC; return; } } catch (ePL) {}
ORB_SYNC = e.target.checked;
note(ORB_SYNC ? "🔗 Orb moves synced — every orb dances as one, on the beat." : "🔗 Sync off — each orb dances on its own phase.");
});
})();

function resetLegacyCal() {
try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) return; } catch (ePL) {}
try { if (typeof clearMascotPoolSlot === "function" && typeof customMode !== "undefined" && !customMode && typeof avatarMode !== "undefined" && !avatarMode && typeof mascotIdx === "number") clearMascotPoolSlot(mascotIdx); } catch (ePool) {}
SENS = 1.6; SMOOTH = 0.55; GROOVE = 1; GLOWB = 1; MSIZE = 0.46; MOTIONSTR = 1;
MX = 0.4955; MY = 0.5083; MW = 0.1484; MROT = 0; EXX = 0; ELY = 0.458; ERY = 0.456; ELX = 0.436; ERX = 0.562; ES = 0.028;
MCOL = "#5a0f14"; LIPTYPE = "natural"; LIPF = 1.0; ESH = 1.0; EBOB = 0.8; EXX = 0; MHZ = 1.2;
MCORN = -0.7; MCROSS = 0; MINNER = 0.655; MFEATHER = 2; MPRESS = 0; MHEIGHT = 1; MPOSE = "open"; MRAIN = "smile"; MSETN = "Cyan Signal"; MLIP = "none";
MEDGE = "#78f0ff"; MBAR = "#a0faff"; MFILL = "#063c48";
PINKORB = true; HAZEON = true; EYEON = true; MOUTHON = true; ORBS.length = 0;
selectedOrb = -1;
ORB_SYNC = false;
var sy = document.getElementById("orbSyncEl"); if (sy) sy.checked = false;
LMODE = "robot"; GUIDES = false; fxOn = true;
try { if (typeof syncGuidesBtn === "function") syncGuidesBtn(); } catch (eG2) {}
stage.style.touchAction = "";
 var ids = { sensEl: "1.6", smoothEl: "0.55", grooveEl: "1", glowEl: "1", energyEl: "1", msizeEl: "0.46", mheightEl: "1", mxEl: "0.4955", myEl: "0.5083", mwEl: "0.1484", mrotEl: "0", exxEl: "0", elyEl: "0.458", eryEl: "0.456", elxEl: "0.436", erxEl: "0.562", esEl: "0.028", lipfEl: "1", eshEl: "1", ebobEl: "0.8", mhzEl: "1.2", mcornerEl: "-0.7", mcrossEl: "0", minnerEl: "0.655", mfeatherEl: "2", mpressEl: "0" };
for (var id in ids) { var el = document.getElementById(id); if (el) { el.value = ids[id]; el.dispatchEvent(new Event("input")); } }
var pk = document.getElementById("pinkOrbEl"); if (pk) pk.checked = true;
var hz = document.getElementById("hazeOnEl"); if (hz) hz.checked = true;
var eo = document.getElementById("eyeOnEl"); if (eo) eo.checked = true;
var mo = document.getElementById("mouthOnEl"); if (mo) mo.checked = true;
renderOrbs();
markSelectedOrb();
var mc = document.getElementById("mcolEl"); if (mc) mc.value = "#5a0f14";
var lt0 = document.getElementById("lipTypeEl"); if (lt0) lt0.value = "natural";
var mp1 = document.getElementById("mposeEl"); if (mp1) mp1.value = "open";
try { if (typeof drawPoseIcon === "function") drawPoseIcon(); } catch (ePI) {}
var mr1 = document.getElementById("mrainEl"); if (mr1) mr1.value = "smile";
try { PINKX = 0.506; PINKY = 0.165; PINKSET = true; } catch (ePk) {}
var ms1 = document.getElementById("msetEl"); if (ms1) ms1.value = "Cyan Signal"; var mlip1 = document.getElementById("mlipEl"); if (mlip1) mlip1.value = "none";
var mt1 = document.getElementById("mtintEl"); if (mt1) mt1.value = "#78f0ff";
var m = document.getElementById("modeEl"); if (m) m.value = "robot";
var g = document.getElementById("guidesEl"); if (g) g.checked = false;
var L = document.getElementById("lockEl"); if (L) L.checked = false;
["mxEl", "myEl", "mwEl", "mrotEl", "exxEl", "elyEl", "eryEl", "elxEl", "erxEl", "esEl"].forEach(function (id) { var e2 = document.getElementById(id); if (e2) e2.disabled = false; });
if (typeof syncPartUI === "function") syncPartUI();
}

document.querySelectorAll("#calPanel [data-n]").forEach(function (b) {
b.addEventListener("click", function () {
try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) return; } catch (ePL) {}
var lock = document.getElementById("lockEl");
if (lock && lock.checked) return;
var parts = b.getAttribute("data-n").split(":");
var el = document.getElementById(parts[0]);
if (!el) return;
for (var k = 0; k < 5; k++) { if (parts[1] === "+1") el.stepUp(); else el.stepDown(); }
el.dispatchEvent(new Event("input"));
});
});
document.getElementById("lockEl").addEventListener("change", function (e) {
var locked = e.target.checked;
["mxEl", "myEl", "mwEl", "mrotEl", "exxEl", "elyEl", "eryEl", "elxEl", "erxEl", "esEl"].forEach(function (id) {
var el = document.getElementById(id); if (el) el.disabled = locked;
});
if (typeof syncPartUI === "function") syncPartUI();
document.querySelectorAll('#orbList [data-orb="x"], #orbList [data-orb="y"]').forEach(function (el) { el.disabled = locked; });
note(locked ? "🔒 Positions locked — no more accidental slips." : "Positions unlocked.");
});
document.getElementById("posResetBtn").addEventListener("click", function () {
try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) return; } catch (ePL) {}
resetPositions();
note("Positions back to the bot fit.");
});

function resetPositions() {
try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) return; } catch (ePL) {}
MX = 0.4955; MY = 0.5083; MW = 0.1484; MROT = 0; EXX = 0; ELY = 0.458; ERY = 0.456; ELX = 0.436; ERX = 0.562; ES = 0.028;
try { if (typeof MASCOT_POOL_DEFAULTS !== "undefined" && MASCOT_POOL_DEFAULTS && typeof mascotIdx === "number" && MASCOT_POOL_DEFAULTS[mascotIdx] && typeof customMode !== "undefined" && !customMode && typeof avatarMode !== "undefined" && !avatarMode) { MX = +MASCOT_POOL_DEFAULTS[mascotIdx].MX || MX; MY = +MASCOT_POOL_DEFAULTS[mascotIdx].MY || MY; } } catch (eBaked) {}
try { PINKX = 0.506; PINKY = 0.165; PINKSET = true; } catch (e) {}
mouthSet = true; eyeSet = true;

try { MOUTHON = true; EYEON = true; } catch (e) {}
var mo2 = document.getElementById("mouthOnEl"); if (mo2) mo2.checked = true;
var eo2 = document.getElementById("eyeOnEl"); if (eo2) eo2.checked = true;
if (typeof syncPartUI === "function") syncPartUI();
syncPosUI();
}
(function () {
var el = document.getElementById("mlipEl");
if (!el) return;
el.addEventListener("change", function () {
try { if (typeof poseFrameEditBlocked === "function" && poseFrameEditBlocked(true)) { try { el.value = (typeof MLIP === "string") ? MLIP : "none"; } catch (eR) {} return; } } catch (ePL) {}
try { MLIP = el.value; } catch (e) {}
if (typeof MOUTHON === "undefined" || MOUTHON) { try { mouthSet = true; } catch (eM) {} }
});
})();

