var autoRunning = false;
var AUTO_LINE = "You may have to adjust my face! hehe Try tapping my lips to fine-tune my mouth silly.";
var AUTO_DEFAULT_PROMPT = "friendly android portrait, front facing, centered face";
var AUTO_MAKE_PROMPT = "Shoulders-up head-and-shoulders portrait of a lady with brown hair, green eyes, and freckles, lips gently closed together, mouth closed, no teeth visible, no open mouth, face centered in frame, looking directly into the camera, soft indoor background lighting, 35mm film footage, HDR quality, cinematic, high detail, sharp focus, 8K";
var AUTO_STEPS = ["Dream the picture", "Put the face on", "Make the voice", "Speak + track + video"];
var autoStepIdx = 0;
var autoSpotIds = [];

function autoClearSpot() {
try {
for (var i = 0; i < autoSpotIds.length; i++) {
try { var el = document.getElementById(autoSpotIds[i]); if (el && el.classList) el.classList.remove("autoSpot"); } catch (eE) {}
}
} catch (e) {}
autoSpotIds = [];
}

function autoSpot(ids) {
try { autoClearSpot(); } catch (e) {}
try {
if (!ids) return;
var list = (typeof ids === "string") ? [ids] : ids;
for (var i = 0; i < list.length; i++) {
try {
var el = document.getElementById(list[i]);
if (el && el.classList) { el.classList.add("autoSpot"); autoSpotIds.push(list[i]); }
} catch (eE) {}
}
} catch (e2) {}
}

function autoHandsOff() { try { return (typeof autoRunning !== "undefined" && autoRunning); } catch (eH) { return false; } }
function autoLockShow() {
try { var s = document.getElementById("autoShield"); if (s) s.hidden = false; } catch (e) {}
try { var b = document.getElementById("autoStopBtn"); if (b) b.hidden = false; } catch (e) {}
}
function autoLockHide() {
try { var s = document.getElementById("autoShield"); if (s) s.hidden = true; } catch (e) {}
try { var b = document.getElementById("autoStopBtn"); if (b) b.hidden = true; } catch (e) {}
}
function autoShieldBlock(e) {
try {
if (!autoHandsOff()) return;
if (e && e.isTrusted === false) return;
try {
var t = e && e.target;
if (t && t.closest && (t.closest("#trackPop") || t.closest("#autoStopBtn"))) return;
} catch (eT) {}
try { if (e && e.stopPropagation) e.stopPropagation(); } catch (eS) {}
try { var ty = e && e.type; if ((ty === "click" || ty === "dblclick" || ty === "contextmenu") && e.preventDefault) e.preventDefault(); } catch (eP) {}
} catch (e) {}
}
function autoScrollBlock(e) {
try {
if (!autoHandsOff()) return;
if (e && e.isTrusted === false) return;
try { if (e && e.stopPropagation) e.stopPropagation(); } catch (eS) {}
try { if (e && e.cancelable && e.preventDefault) e.preventDefault(); } catch (eP) {}
} catch (e) {}
}
try {
var __autoBlockEvts = ["pointerdown", "pointermove", "pointerup", "touchstart", "touchend", "mousedown", "mouseup", "click", "dblclick", "contextmenu"];
for (var __ai = 0; __ai < __autoBlockEvts.length; __ai++) {
try { window.addEventListener(__autoBlockEvts[__ai], autoShieldBlock, { capture: true }); } catch (eW) {}
try { document.addEventListener(__autoBlockEvts[__ai], autoShieldBlock, { capture: true }); } catch (eD) {}
}
try { window.addEventListener("touchmove", autoScrollBlock, { capture: true, passive: false }); } catch (eW2) {}
try { document.addEventListener("touchmove", autoScrollBlock, { capture: true, passive: false }); } catch (eD2) {}
try { window.addEventListener("wheel", autoScrollBlock, { capture: true, passive: false }); } catch (eW3) {}
try { document.addEventListener("wheel", autoScrollBlock, { capture: true, passive: false }); } catch (eD3) {}
try { window.addEventListener("gesturestart", autoScrollBlock, { capture: true, passive: false }); } catch (eW4) {}
try { window.addEventListener("gesturechange", autoScrollBlock, { capture: true, passive: false }); } catch (eW5) {}
} catch (eL) {}

function positionAutoBtn() {
try {
var b = document.getElementById("autoMakeBtn"), st = document.getElementById("stage");
if (!b || b.hidden || !st) return;
var r = st.getBoundingClientRect();
if (!r || r.width < 10) return;
var bw = 150, bh = 34;
try { bw = Math.max(110, b.offsetWidth || 150); } catch (eM) {}
try { bh = Math.max(30, b.offsetHeight || 34); } catch (eH) {}
var x = r.left + (r.width - bw) / 2, y = r.top + 8;
x = Math.min(window.innerWidth - bw - 4, Math.max(4, x));
y = Math.min(window.innerHeight - bh - 4, Math.max(4, y));
b.style.left = Math.round(x) + "px";
b.style.top = Math.round(y) + "px";
try { positionAutoProg(); } catch (eP2) {}
} catch (e) {}
}
function positionAutoProg() {
try {
var p = document.getElementById("autoProg"), b = document.getElementById("autoMakeBtn");
if (!p || p.hidden || !b || b.hidden) return;
var r = b.getBoundingClientRect();
if (!r || r.width < 10) return;
var w = 300;
try { w = Math.min(window.innerWidth - 16, Math.max(180, p.offsetWidth || 300)); } catch (eW) {}
var x = r.left + (r.width - w) / 2;
x = Math.min(window.innerWidth - w - 8, Math.max(8, x));
p.style.left = Math.round(x) + "px";
p.style.top = Math.round(r.bottom + 6) + "px";
p.style.maxWidth = Math.min(window.innerWidth - 16, 340) + "px";
} catch (e) {}
}
function autoProgRender() {
try {
var p = document.getElementById("autoProg"), tx = document.getElementById("autoProgText");
if (!p || !tx) return;
var parts = [];
for (var i = 0; i < AUTO_STEPS.length; i++) {
if (i < autoStepIdx) parts.push("✓ " + AUTO_STEPS[i]);
else if (i === autoStepIdx) parts.push("→ " + AUTO_STEPS[i]);
else parts.push("○ " + AUTO_STEPS[i]);
}
tx.textContent = "✨ Auto " + (autoStepIdx + 1) + "/4 · " + parts.join(" · ");
} catch (e) {}
}
function autoProgShow(idx) {
try {
if (typeof idx === "number") autoStepIdx = Math.min(3, Math.max(0, idx));
var p = document.getElementById("autoProg");
if (p) p.hidden = false;
autoProgRender();
positionAutoProg();
} catch (e) {}
}
function autoProgHide() {
try { var p = document.getElementById("autoProg"); if (p) p.hidden = true; } catch (e) {}
}
function syncAutoBtn() {
try {
var b = document.getElementById("autoMakeBtn");
if (!b) return;
var onMain = true;
try { onMain = (typeof currentPanelName === "undefined" || !currentPanelName); } catch (eM) { onMain = true; }
var running = false;
try { running = (typeof autoRunning !== "undefined" && !!autoRunning); } catch (eR) {}
b.hidden = !(onMain || running);
if (b.hidden) return;
try { positionAutoBtn(); } catch (eP) {}
} catch (e) {}
}
try {
window.addEventListener("scroll", function () { try { positionAutoBtn(); } catch (e) {} }, { passive: true });
window.addEventListener("resize", function () { try { positionAutoBtn(); } catch (e) {} });
if (window.visualViewport) window.visualViewport.addEventListener("resize", function () { try { positionAutoBtn(); } catch (e) {} });
} catch (e) {}
setInterval(function () { try { positionAutoBtn(); } catch (e) {} }, 1500);

function autoSetStep(t, idx, spotIds) {
try {
var b = document.getElementById("autoMakeBtn");
if (b) b.textContent = t;
} catch (e) {}
try { if (typeof idx === "number") autoProgShow(idx); else autoProgRender(); } catch (e2) {}
try { if (spotIds) autoSpot(spotIds); } catch (eS) {}
try { positionAutoProg(); } catch (e3) {}
}

async function autoMakePicture() {
var input = document.getElementById("aiPicInput");
var isAutoPrompt = (typeof autoRunning !== "undefined" && autoRunning);
var raw = "";
try { raw = ((input && input.value) || "").trim().slice(0, 8000); } catch (e) {}
if (isAutoPrompt) {
raw = AUTO_MAKE_PROMPT;
try { if (input) { input.value = raw; try { if (typeof sessSet === "function") sessSet("aiPicInput", raw); } catch (eS) {} } } catch (eI) {}
} else if (!raw) {
raw = AUTO_DEFAULT_PROMPT;
try { if (input) { input.value = raw; try { if (typeof sessSet === "function") sessSet("aiPicInput", raw); } catch (eS) {} } } catch (eI) {}
}
var main = "", rehash = "";
if (isAutoPrompt) {
main = raw;
rehash = "";
} else {
try { main = fluxSplitMain(raw); } catch (e) { main = raw; }
if (!main) main = AUTO_DEFAULT_PROMPT;
if (typeof root !== "undefined" && root && root.generateText) {
autoSetStep("✨ Auto 1/4 · polishing prompt…", 0, ["aiPicInput", "aiPolishBtn"]);
try {
var mainRes = await root.generateText({
instruction: "Rewrite the user's idea as ONE clear front-facing portrait/scene description for a text-to-image model. Comma-separated visual details only, no quotation marks, no prefix, no parentheses, no trailing period. Keep faces front-facing and centered when a person/character is present. USER IDEA: " + main.slice(0, 500)
});
try { main = fluxSplitMain(String(mainRes).trim()); } catch (eM) { main = String(mainRes).trim(); }
if (!main) main = AUTO_DEFAULT_PROMPT;
autoSetStep("✨ Auto 1/4 · polishing pass 2…", 0, ["aiPicInput", "aiPolishBtn"]);
var rehashRes = await root.generateText({
instruction: "Rephrase this image description using DIFFERENT synonyms with the SAME meaning, same comma-separated style, same subjects and details, no new objects, no quotation marks, no parentheses, no trailing period. DESCRIPTION: " + main.slice(0, 800)
});
try { rehash = fluxStrip(String(rehashRes).trim()) || fluxLocalRehash(main); } catch (eR) { rehash = main; }
} catch (eP) {
try { rehash = fluxLocalRehash(main); } catch (eL) { rehash = main; }
}
} else {
try { rehash = fluxLocalRehash(main); } catch (eL2) { rehash = main; }
}
} 
var prompt = "";
if (isAutoPrompt) { prompt = main; }
else {
try { prompt = fluxBuild(main, rehash); } catch (eB) { prompt = main; }
}
try { if (typeof sanitizePrompt === "function") { var __sap = sanitizePrompt(prompt); prompt = __sap.text; if (__sap.changed && typeof note === "function") note("⚠️ Auto-corrected unsafe terms to meet safety guidelines."); } } catch (eSAp) {}
if (!prompt) throw new Error("empty prompt");
try { if (input) { input.value = prompt.slice(0, 2000); try { if (typeof syncAiPicTok === "function") syncAiPicTok(); } catch (eT) {} } } catch (eI2) {}
try {
if ((typeof PIC_TOKEN_UNLOCKED === "undefined" || !PIC_TOKEN_UNLOCKED) && typeof trimToTokens === "function" && typeof PIC_TOKEN_TOTAL !== "undefined") prompt = trimToTokens(prompt, PIC_TOKEN_TOTAL).text;
} catch (eT2) {}
autoSetStep("✨ Auto 1/4 · dreaming the picture…", 0, ["aiPicInput", "aiPicBtn"]);
try { if (typeof aiPicCountStart === "function") aiPicCountStart(); } catch (eC) {}
try { if (typeof aiPicNote === "function") aiPicNote("Auto Make is dreaming up your picture…"); } catch (eN) {}
var res = await root.generateImage({
prompt: prompt,
resolution: "512x512",
guidanceScale: 30,
seed: -1,
negativePrompt: isAutoPrompt ? "teeth, teeth visible, open mouth, open lips, parted lips, tongue, fangs, half body, full body, cropped face, blurry, text, watermark, scary, horror, deformed" : "blurry, text, watermark, scary, horror, deformed"
});
try { if (typeof aiPicCountStop === "function") aiPicCountStop(); } catch (eC2) {}
if (!res || !res.dataUrl) throw new Error("empty result");
try { aiPicDataUrl = res.dataUrl; } catch (eD) {}
try { aiPicFresh = true; } catch (eF) {}
try { if (typeof sessSet === "function") { sessSet("img", res.dataUrl); sessSet("imgUsed", "0"); } } catch (eS2) {}
try {
var img = document.getElementById("aiPicEl");
if (img) { img.src = res.dataUrl; img.hidden = false; }
var use = document.getElementById("aiUsePicBtn");
if (use) use.hidden = false;
} catch (eU) {}
try { if (typeof syncPicFrameRow === "function") syncPicFrameRow(false); } catch (eF2) {}
try { if (typeof syncPicChatRow === "function") syncPicChatRow(); } catch (eC3) {}
try { if (typeof aiPicNote === "function") aiPicNote(""); } catch (eN2) {}
autoSetStep("✨ Auto 2/4 · putting the face on…", 1, ["aiUsePicBtn", "picAvatarBtn"]);
try { aiPicPending = true; } catch (eP2) {}
var useBtn = document.getElementById("aiUsePicBtn");
if (!useBtn) throw new Error("photo loader missing");
useBtn.click();
for (var i = 0; i < 100; i++) {
try { if (typeof customMode !== "undefined" && customMode && typeof robot !== "undefined" && robot && robot.src) break; } catch (eW) { break; }
await new Promise(function (r) { setTimeout(r, 200); });
}
for (var j = 0; j < 75; j++) {
var ok = false;
try { ok = (typeof ready !== "undefined" && ready && typeof robot !== "undefined" && robot && robot.complete && robot.naturalWidth > 0); } catch (eR2) {}
if (ok) break;
await new Promise(function (r) { setTimeout(r, 200); });
}
try { if (typeof setAvatarMode === "function") setAvatarMode(true, { keepPanel: true }); else if (typeof avatarMode !== "undefined") avatarMode = true; } catch (eA) {}
try { if (typeof syncModeToggle === "function") syncModeToggle(); } catch (eM) {}
}

async function autoMakeVoice() {
var line = AUTO_LINE;
var voice = "heart";
try {
var sel = document.getElementById("aiVoiceEl");
var cur = (sel && sel.value) || "heart";
if (typeof isSystemVoice === "function" && isSystemVoice(cur)) voice = "heart";
else voice = cur;
if (sel) sel.value = voice;
var csel = document.getElementById("chatVoiceEl");
if (csel) csel.value = voice;
} catch (eS) {}
try {
var box = document.getElementById("aiScriptEl");
if (box) { box.value = line; try { if (typeof sessSet === "function") sessSet("aiScriptEl", line); } catch (eSS) {} }
} catch (eB) {}
autoSetStep("✨ Auto 3/4 · making the voice…", 2, ["aiScriptEl", "aiVoiceBtn"]);
try { if (typeof aiVoiceNote === "function") aiVoiceNote("Auto Make is speaking it… (local, no upload)"); } catch (eN) {}
var clean = line;
try { clean = (typeof cleanSpeech === "function") ? cleanSpeech(line) : line; } catch (eC) {}
try { if (typeof sanitizePrompt === "function") { var __sav = sanitizePrompt(clean, { attire: false }); if (__sav.changed) { clean = __sav.text; if (typeof note === "function") note("⚠️ Auto-corrected unsafe terms to meet safety guidelines."); } } } catch (eSAv) {}
if (!clean) throw new Error("empty script");
var blob = await sayWithVoice(clean, voice);
try {
if (typeof aiVoiceUrl !== "undefined" && aiVoiceUrl) URL.revokeObjectURL(aiVoiceUrl);
} catch (eR) {}
try { aiVoiceBlob = blob; } catch (eB2) {}
try { aiVoiceUrl = URL.createObjectURL(blob); } catch (eU) {}
try {
var ext = ((typeof aiVoiceExt === "string" && aiVoiceExt) ? aiVoiceExt : "mp3");
var dlb = document.getElementById("aiDlBtn");
if (dlb) { dlb.textContent = (ext === "wav") ? "⬇ Download WAV" : "⬇ Download MP3"; dlb.hidden = false; }
var tb = document.getElementById("aiTrackBtn");
if (tb) tb.hidden = false;
try { if (typeof syncAiVoiceTrimBtn === "function") syncAiVoiceTrimBtn(); } catch (eST) {}
var au = document.getElementById("aiVoiceAudio");
if (au) { au.src = aiVoiceUrl; au.hidden = false; }
} catch (eU2) {}
try { if (typeof aiVoiceNote === "function") aiVoiceNote("Voice ready — downloading it, then it speaks…"); } catch (eN2) {}
var dl = document.getElementById("aiDlBtn");
if (dl) dl.click();
try { if (typeof aiVoiceUnsaved !== "undefined") aiVoiceUnsaved = false; } catch (eF) {}
return { blob: blob, clean: clean, voice: voice };
}

async function autoSpeakLine(made) {
autoSetStep("✨ Auto 4/4 · it speaks…", 3, ["stage"]);
try { if (typeof ensureGraph === "function") ensureGraph(); } catch (eG) {}
var voice = (made && made.voice) || "heart";
try {
var cv = (typeof chatVoice === "function") ? chatVoice() : voice;
if (typeof isSystemVoice === "function" && isSystemVoice(cv)) voice = (made && made.voice) || "heart";
else voice = cv || voice;
} catch (eV) {}
var clean = (made && made.clean) || AUTO_LINE;
var blob = (made && made.blob) || null;
if (!blob) {
try { clean = (typeof cleanSpeech === "function") ? cleanSpeech(AUTO_LINE) : AUTO_LINE; } catch (eC) {}
blob = await sayWithVoice(clean, voice);
}
try {
var dur = await ttsDuration(blob, clean);
pendingVisemeSchedule = buildVisemeSchedule(clean, dur);
try { pendingVisemeText = clean; } catch (eT) {}
} catch (e) { try { pendingVisemeSchedule = null; } catch (e2) {} }
var url = null;
try { url = URL.createObjectURL(blob); } catch (eU) { url = null; }
if (!url) throw new Error("no audio");
var res = null;
try { res = await playChatUrl(url); } catch (eP) { res = null; }
try { URL.revokeObjectURL(url); } catch (eR) {}
if (res && res.ok === false && !res.blob) throw new Error("the voice would not play");
try { if (typeof doWink === "function") doWink(800); } catch (eW) {}
try { if (typeof aiVoiceNote === "function") aiVoiceNote(""); } catch (eN) {}
return res;
}

function autoLoadVoiceAsTrack(made) {
var blob = (made && made.blob) || null;
if (!blob) throw new Error("no voice to load");
var ext = "mp3";
try { ext = ((typeof aiVoiceExt === "string" && aiVoiceExt) ? aiVoiceExt : "mp3"); } catch (eX) {}
var file = null;
try { file = new File([blob], "youmake_si_voice." + ext, { type: (ext === "wav") ? "audio/wav" : "audio/mpeg" }); } catch (eF) { throw new Error("could not wrap voice"); }
autoSetStep("✨ Auto 4/4 · loading the voice as your track…", 3, ["aiTrackBtn", "aiDlBtn"]);
try { if (typeof ensureGraph === "function") ensureGraph(); } catch (eG) {}
try { aiPicMode = false; } catch (eM) {}
try { aiPicPending = false; } catch (eM2) {}
try { if (typeof customAudioName !== "undefined") customAudioName = file.name; } catch (eN) {}
try { if (typeof customAudioUrl !== "undefined" && customAudioUrl && typeof releaseUrl === "function") customAudioUrl = releaseUrl(customAudioUrl); } catch (eR) {}
try { if (typeof holdUrl === "function") customAudioUrl = holdUrl(URL.createObjectURL(file)); else customAudioUrl = URL.createObjectURL(file); } catch (eU) {}
try { song.src = customAudioUrl; song.load(); } catch (eS) {}
try { if (typeof stashTrackFile === "function") stashTrackFile(file); } catch (eSt) {}
try { if (typeof syncTrackUI === "function") syncTrackUI(); } catch (eT) {}
try { if (typeof syncTransportUI === "function") syncTransportUI(); } catch (eT2) {}
}

function autoDownloadIntroVideo(speakRes) {
if (!speakRes || !speakRes.blob) return false;
var ext = (speakRes.ext === "mp4") ? "mp4" : "webm";
var base = "youmake_si_voice_intro";
try { if (typeof chatFileBase === "function") base = chatFileBase("intro"); } catch (eB) {}
if (!base) base = "youmake_si_voice_intro";
var url = null;
try { url = URL.createObjectURL(speakRes.blob); } catch (eU) { return false; }
try {
var a = document.createElement("a");
a.href = url;
a.download = base + "." + ext;
document.body.appendChild(a);
a.click();
a.remove();
} catch (eA) {}
setTimeout(function () { try { URL.revokeObjectURL(url); } catch (eR) {} }, 60000);
return base + "." + ext;
}

async function autoMake() {
if (typeof autoRunning !== "undefined" && autoRunning) { try { note("✨ Auto Make is already running — one moment…"); } catch (e) {} return; }
var busyTake = false;
try { busyTake = (typeof creating !== "undefined" && creating); } catch (e) {}
if (busyTake) { try { note("⏹ Stop the take first — then tap ✨ Auto Make."); } catch (e2) {} return; }
if (typeof root === "undefined" || !root || !root.generateImage) { try { note("⚠ Auto Make needs the picture maker (text-to-image-plugin import missing)."); } catch (e3) {} return; }
try { autoRunning = true; } catch (e) {}
try { autoWriteLock = true; } catch (eL) {}
var btn = document.getElementById("autoMakeBtn");
try { if (btn) { btn.disabled = true; if (btn.classList) btn.classList.add("working"); } } catch (eB) {}
try { autoStepIdx = 0; autoProgShow(0); autoSetStep("✨ Auto 1/4 · starting…", 0, ["aiPicInput", "aiPolishBtn"]); } catch (eS0) {}
try { autoLockShow(); } catch (eL0) {}
try {
if (typeof showPanel === "function") showPanel("aiPic");
try { if (typeof parkOnPanel === "function") parkOnPanel(document.getElementById("aiPicPanel")); } catch (eP) {}
var made = null;
await autoMakePicture();
if (typeof showPanel === "function") showPanel("aiVoice");
try { if (typeof parkOnPanel === "function") parkOnPanel(document.getElementById("aiVoicePanel"), true); } catch (eP2) {}
made = await autoMakeVoice();




try {
var __sl4 = null;
try { __sl4 = (typeof loadSlots === "function") ? await loadSlots() : null; } catch (eS4) {}
var __found4 = null;
try { __found4 = (typeof findEveningSave === "function") ? findEveningSave(__sl4) : null; } catch (eF4) {}
if (__found4 && __found4.entry && __found4.entry.morphs && __found4.entry.morphs.length && typeof applyMorphs === "function") {
var __wantSig4 = "";
try { __wantSig4 = (typeof canonicalLayout === "function") ? canonicalLayout(__found4.entry.morphs) : ""; } catch (eW4) {}
var __ok4 = false;
try { __ok4 = !!applyMorphs(__found4.entry.morphs); } catch (eA4) { __ok4 = false; }
var __liveSig4 = "";
try { __liveSig4 = (typeof canonicalLayout === "function" && typeof collectMorphs === "function") ? canonicalLayout(collectMorphs()) : ""; } catch (eL4) {}
var __when4 = "";
try { __when4 = (typeof slotDate === "function" && __found4.entry) ? slotDate(__found4.entry.savedAt) : String((__found4.entry && __found4.entry.savedAt) || ""); } catch (eD4) {}
try { if (typeof console !== "undefined" && console.log) console.log("[autoMake step4] " + __found4.kind + ":" + __found4.id + " tier=" + (__found4.tier === undefined ? "?" : __found4.tier) + " when=" + __when4 + " want=" + __wantSig4.slice(0, 64) + " live=" + __liveSig4.slice(0, 64)); } catch (eC4) {}
if (__ok4 && __wantSig4 && __liveSig4 === __wantSig4) {
try { note("🌙 Loaded your 11/27 save (" + __when4 + (typeof __found4.tier === "number" && __found4.tier > 0 ? ", closest match" : "") + ") — those exact points are on this face. (" + __found4.kind + ":" + String(__found4.id).slice(0, 12) + ")"); } catch (eN4) {}
} else {
try { note("⚠ Tried your 11/27 save (" + __when4 + ") but the points did not stick — code bug, not cache. (" + __found4.kind + ":" + String(__found4.id).slice(0, 12) + ")"); } catch (eN4x) {}
}
} else {
var __n4 = 0;
try {
if (__sl4) {
Object.keys(__sl4).forEach(function (k) { if (k !== "__hist" && __sl4[k] && __sl4[k].morphs && __sl4[k].morphs.length) __n4++; });
if (Array.isArray(__sl4.__hist)) __n4 += __sl4.__hist.filter(function (h) { return h && h.morphs && h.morphs.length; }).length;
}
} catch (eC4b) {}
try { note("⚠ No 11/27 save with points is on this device (" + __n4 + " saves with points seen) — leaving the installed points; nothing was written."); } catch (eN4b) {}
}
} catch (eP4) {}
var speakRes = null;
try { speakRes = await autoSpeakLine(made); } catch (eSp) {
try { note("⚠ Spoke failed (" + ((eSp && eSp.message) || eSp) + ") — voice file + track still coming."); } catch (eN2) {}
}
var vidName = null;
try { autoLoadVoiceAsTrack(made); } catch (eLd) {
try { note("⚠ Track load failed (" + ((eLd && eLd.message) || eLd) + ") — use 🎵 Use as my track on the voice card."); } catch (eN3) {}
}
try { autoSetStep("✨ Auto 4/4 · saving the intro video…", 3, ["stage"]); } catch (eSv) {}
try { vidName = autoDownloadIntroVideo(speakRes); } catch (eVd) { vidName = null; }
try { if (typeof panelsHome === "function") panelsHome(); } catch (eH) {}
await new Promise(function (r) { setTimeout(r, 600); });
try {
var ab = document.getElementById("autoMakeBtn");
if (typeof toggleTrackPlay === "function") toggleTrackPlay({ anchor: ab || document.getElementById("trackToggleBtn") });
} catch (eT) {}
try { note("✨ All set — face on, voice downloaded" + (vidName ? ", intro video " + vidName + " downloading" : "") + ", voice loaded as your track. Hit ▶ Play current. 💾 Save points (Morph points panel) keeps this face's setup — tap a saved row to see its orbs, \u2190 to load them onto this face."); } catch (eN) {}
} catch (e) {
try { note("⚠ Auto Make stopped: " + ((e && e.message) || e)); } catch (e2) {}
} finally {
try { autoRunning = false; } catch (e) {}
try { autoWriteLock = false; } catch (eL) {}
try { autoProgHide(); } catch (eH2) {}
try { autoClearSpot(); } catch (eC2) {}
try { autoLockHide(); } catch (eL2) {}
try { var b2 = document.getElementById("autoMakeBtn"); if (b2) { b2.disabled = false; if (b2.classList) b2.classList.remove("working"); b2.textContent = "✨ Auto Make"; } } catch (e3) {}
try { if (typeof syncAutoBtn === "function") syncAutoBtn(); } catch (eS) {}
}
}
(function () {
var b = document.getElementById("autoMakeBtn");
if (b && !b._wired) { b._wired = true; b.addEventListener("click", function () { try { autoMake(); } catch (e) {} }); }
try {
var sb = document.getElementById("autoStopBtn");
if (sb && !sb._wired) { sb._wired = true; sb.addEventListener("click", function () {
try {
var ok = false;
try { ok = window.confirm("⏹ Stop the Auto Make demo and reload the page fresh?"); } catch (eC) { ok = false; }
if (!ok) return;
try { autoRunning = false; } catch (eR) {}
try { window.__expectUnload = true; } catch (eX) {}
try { location.reload(); } catch (eL) {}
} catch (e) {}
}); }
} catch (eSB) {}
try { syncAutoBtn(); } catch (e) {}
try { autoProgHide(); } catch (eH3) {}
try { autoClearSpot(); } catch (eC3) {}
try { autoLockHide(); } catch (eL3) {}
})();

