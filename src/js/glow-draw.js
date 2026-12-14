function softBlendLegacyTake() {
if (!EXPORT_BLEND || !ready) return;
var pad = 26;
if (LMODE === "human") {
if (MOUTHON && mouthSet) {
var cx = MX * W + curDX * 0.4, cy = MY * H + curDY * 0.4 + 50;
var mw = MW * W, jh = Math.max(0.16 * H * MSIZE, 96);
softBlendLegacyRegion(cx - mw / 2 - pad, cy - jh / 2 - pad, mw + pad * 2, jh + pad * 2, false);
}
if (EYEON && eyeSet) {
var er = ES * W * 1.4 + pad;
var shx = (typeof EXX !== "undefined") ? EXX : 0;
softBlendLegacyRegion((ELX + shx) * W + curDX * 0.4 - er, ELY * H + curDY * 0.4 - er, er * 2, er * 2, true);
softBlendLegacyRegion((ERX + shx) * W + curDX * 0.4 - er, ERY * H + curDY * 0.4 - er, er * 2, er * 2, true);
}
}
var hideAllBl = false;
try { hideAllBl = (typeof orbsHidden !== "undefined") && !!orbsHidden; } catch (eHB) {}
if (typeof orbFramePoses !== "undefined" && ORBS && ORBS.length && !hideAllBl) {
for (var i = 0; i < ORBS.length; i++) {
var o = ORBS[i];
if (!o || !o.on) continue;
if (!(o.bounce || o.thrust || o.squish || o.swing || o.wag)) continue;
var ps = orbFramePoses[i];
if (!ps) continue;
var rd = Math.max(2, o.r * W * ps.k + pad);
softBlendLegacyRegion(ps.x * W + curDX * 0.4 - rd, ps.y * H + curDY * 0.4 - rd, rd * 2, rd * 2, true);
}
}
}

function softBlendLegacyRegion(x, y, w, h, round) {
x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h);
if (w < 8 || h < 8) return;
x = Math.max(0, x); y = Math.max(0, y);
w = Math.min(W - x, w); h = Math.min(H - y, h);
if (w < 8 || h < 8) return;
var A = softBlendLegacyRegion._a || (softBlendLegacyRegion._a = document.createElement("canvas"));
var B = softBlendLegacyRegion._b || (softBlendLegacyRegion._b = document.createElement("canvas"));
var M = softBlendLegacyRegion._m || (softBlendLegacyRegion._m = document.createElement("canvas"));
if (A.width !== w || A.height !== h) { A.width = w; A.height = h; }
if (B.width !== w || B.height !== h) { B.width = w; B.height = h; }
if (M.width !== w || M.height !== h) { M.width = w; M.height = h; }
if (_blendCanBlur === null) { try { _blendCanBlur = ("filter" in A.getContext("2d")); } catch (e) { _blendCanBlur = false; } }
if (!_blendCanBlur) return;
var ac = A.getContext("2d");
ac.globalCompositeOperation = "source-over"; ac.globalAlpha = 1;
ac.clearRect(0, 0, w, h);
try { ac.drawImage(stage, x, y, w, h, 0, 0, w, h); } catch (e) { return; }
var bc = B.getContext("2d");
bc.globalCompositeOperation = "source-over"; bc.globalAlpha = 1;
bc.clearRect(0, 0, w, h);
try { bc.filter = "blur(3px)"; bc.drawImage(A, 0, 0); bc.filter = "none"; }
catch (e) { try { bc.filter = "none"; } catch (e2) {} return; }
var mc = M.getContext("2d");
if (round) {
mc.globalCompositeOperation = "source-over"; mc.clearRect(0, 0, w, h);
var R = Math.min(w, h) / 2;
var rg = mc.createRadialGradient(w / 2, h / 2, R * 0.35, w / 2, h / 2, R);
rg.addColorStop(0, "rgba(0,0,0,1)");
rg.addColorStop(0.7, "rgba(0,0,0,1)");
rg.addColorStop(1, "rgba(0,0,0,0)");
mc.fillStyle = rg; mc.fillRect(0, 0, w, h);
} else {
fadeBands(mc, w, h, { top: h * 0.22, bottom: h * 0.22, left: w * 0.18, right: w * 0.18 });
}
bc.globalCompositeOperation = "destination-in";
try { bc.drawImage(M, 0, 0); } catch (e) { bc.globalCompositeOperation = "source-over"; return; }
bc.globalCompositeOperation = "source-over";
ctx.save();
ctx.globalAlpha = 0.55;
try { ctx.drawImage(B, x, y, w, h); } catch (e) {}
ctx.restore();
}

function drawJawHuman(cx, cy, mw, open) {
if (!ready) return;
var iw = robot.naturalWidth, ih = robot.naturalHeight;
if (!iw || !ih || !imgCover) return;

var ox = imgOX, oy = imgOY, cover = imgCover;
var jawH = 0.16 * H * MSIZE;
var openC = Math.min(1.2, Math.max(0, open));

var smallK = Math.max(0, Math.min(1, (MSIZE - 0.3) / 0.7));
var narK = Math.max(0, Math.min(1, (mw / W - 0.06) / 0.14));
var drama = 1 + (1 - smallK) * 2.0 + (1 - narK) * 1.2;
var hh = Math.min(openC, 1.0) * jawH * 0.36 * drama + openC * 10 * Math.min(drama, 2);
hh = Math.min(hh, jawH * (0.52 + (1 - Math.min(smallK, narK)) * 0.3));
try {
var mstr = (typeof MOTIONSTR !== "undefined") ? MOTIONSTR : 1;
mstr = Math.min(2.5, Math.max(0, mstr));
if (mstr !== 1) { hh *= mstr; hh = Math.min(hh, jawH * 1.1); }
} catch (e) {}
var ov = 8 + hh * 0.5;
var halfNat = jawH / 2 + ov;
var halfDraw = Math.max(4, jawH / 2 - hh + ov);
var TW = Math.max(2, Math.ceil(mw));
var THh = Math.max(2, Math.ceil(halfDraw));
var sx = (cx - mw / 2 - ox) / cover, sw = mw / cover;

var gap0 = 5;
var syU = (cy - jawH / 2 - oy) / cover, shU = (jawH / 2 - gap0) / cover;
var syL = (cy + gap0 - oy) / cover, shL = (jawH / 2 - gap0) / cover;
sx = Math.max(0, sx); syU = Math.max(0, syU); syL = Math.max(0, syL);
sw = Math.min(iw - sx, sw);
shU = Math.min(ih - syU, shU); shL = Math.min(ih - syL, shL);
if (sw <= 0 || shU <= 0 || shL <= 0) return;
var fb = Math.min(20, THh * 0.45), fl = Math.max(8, TW * 0.1);
var tmpU = drawJawHuman._tmpU || (drawJawHuman._tmpU = document.createElement("canvas"));
var tmpL = drawJawHuman._tmpL || (drawJawHuman._tmpL = document.createElement("canvas"));
var msk = drawJawHuman._mask || (drawJawHuman._mask = document.createElement("canvas"));
var paintHalf = function (tmp, sy, sh, bands) {
if (tmp.width !== TW || tmp.height !== THh) { tmp.width = TW; tmp.height = THh; }
var tc = tmp.getContext("2d");
tc.globalCompositeOperation = "source-over";
tc.clearRect(0, 0, TW, THh);
try { tc.drawImage(robot, sx, sy, sw, sh, 0, 0, TW, THh); } catch (e) { return null; }
if (msk.width !== TW || msk.height !== THh) { msk.width = TW; msk.height = THh; }
fadeBands(msk.getContext("2d"), TW, THh, bands);
tc.globalCompositeOperation = "destination-in";
tc.drawImage(msk, 0, 0);
tc.globalCompositeOperation = "source-over";
return tc;
};
if (!paintHalf(tmpU, syU, shU, { top: 0, bottom: fb, left: fl, right: fl })) return;
if (!paintHalf(tmpL, syL, shL, { top: fb, bottom: 0, left: fl, right: fl })) return;
ctx.save();
ctx.translate(cx, cy); ctx.rotate(MROT * Math.PI / 180);
ctx.drawImage(tmpU, -mw / 2, -jawH / 2, mw, halfDraw);
ctx.drawImage(tmpL, -mw / 2, hh - ov, mw, halfDraw);
if (hh > 1.5) {

var THo = Math.max(2, Math.ceil(2 * hh));
var tmpH = drawJawHuman._tmpH || (drawJawHuman._tmpH = document.createElement("canvas"));
if (tmpH.width !== TW || tmpH.height !== THo) { tmpH.width = TW; tmpH.height = THo; }
var hc = tmpH.getContext("2d");
hc.globalCompositeOperation = "source-over";
hc.clearRect(0, 0, TW, THo);
var hg = hc.createRadialGradient(TW / 2, THo / 2, 1, TW / 2, THo / 2, Math.max(TW, THo) / 2);
hg.addColorStop(0, "rgba(2,1,1,0.98)");
hg.addColorStop(0.62, "rgba(10,3,4,0.97)");
hg.addColorStop(0.85, "rgba(10,3,4,0.55)");
hg.addColorStop(1, "rgba(10,3,4,0)");
hc.fillStyle = hg;
hc.beginPath();
if (hc.ellipse) hc.ellipse(TW / 2, THo / 2, TW / 2, THo / 2, 0, 0, Math.PI * 2);
else hc.rect(0, 0, TW, THo);
hc.fill();
ctx.drawImage(tmpH, -mw / 2, -hh, mw, 2 * hh);
}
ctx.restore();
}

function drawGuides(cx, cy, mw, gh) {

var mouthOn = (typeof MOUTHON === "undefined") || MOUTHON;
var eyeOn = (typeof EYEON === "undefined") || EYEON;
if (mouthOn) {
ctx.save();
var rot = MROT * Math.PI / 180, rcos = Math.cos(rot), rsin = Math.sin(rot);
ctx.translate(cx, cy); ctx.rotate(rot);
ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.setLineDash([10, 8]); ctx.lineWidth = 5;
ctx.strokeRect(-mw / 2, -gh / 2, mw, gh);
ctx.setLineDash([]);
ctx.fillStyle = "#fff";
ctx.beginPath(); ctx.arc(mw / 2, gh / 2, 17, 0, Math.PI * 2); ctx.fill();
ctx.fillStyle = "#8b5cf6";
ctx.beginPath(); ctx.arc(mw / 2, gh / 2, 7, 0, Math.PI * 2); ctx.fill();
ctx.restore();
var hx = cx + (mw / 2) * rcos - (gh / 2) * rsin;
var hy = cy + (mw / 2) * rsin + (gh / 2) * rcos;

ctx.fillStyle = "#fff"; ctx.font = "bold 24px system-ui"; ctx.textAlign = "left";
ctx.fillText("MOUTH", cx - mw / 2, cy - gh / 2 - 12);
}
if (eyeOn) {

var eyL2 = ELY * H + curDY * 0.4, eyR2 = ERY * H + curDY * 0.4, er2 = ES * W * 1.4;
var exL2 = (ELX + EXX) * W + curDX * 0.4, exR2 = (ERX + EXX) * W + curDX * 0.4;
ctx.save();
ctx.fillStyle = "#fff"; ctx.font = "bold 24px system-ui"; ctx.textAlign = "left";
ctx.strokeStyle = "rgba(255,200,80,.95)"; ctx.lineWidth = 5;
ctx.beginPath(); ctx.arc(exL2, eyL2, er2, 0, Math.PI * 2); ctx.stroke();
ctx.beginPath(); ctx.arc(exR2, eyR2, er2, 0, Math.PI * 2); ctx.stroke();
ctx.fillStyle = "#ffcf6e";
ctx.beginPath(); ctx.arc(exL2, eyL2, 9, 0, Math.PI * 2); ctx.fill();
ctx.beginPath(); ctx.arc(exR2, eyR2, 9, 0, Math.PI * 2); ctx.fill();
ctx.fillStyle = "#ffcf6e"; ctx.fillText("EYES", exL2 - 30, Math.min(eyL2, eyR2) - er2 - 12);
ctx.restore();
}

var hideAllGd = false;
try { hideAllGd = (typeof orbsHidden !== "undefined") && !!orbsHidden; } catch (eHG) {}
if (fxActive() && ORBS && ORBS.length && !hideAllGd) {
ctx.save();
ctx.font = "bold 22px system-ui"; ctx.textAlign = "center";
for (var oi = 0; oi < ORBS.length; oi++) {
var oo = ORBS[oi];
if (!oo || !oo.on) continue;
var opose = (typeof orbFramePoses !== "undefined" && orbFramePoses[oi]) || (typeof smoothOrbPose !== "undefined" ? smoothOrbPose(oo, orbPose(oo, oi)) : orbPose(oo, oi));
var gx = opose.x * W + curDX * 0.4, gy = opose.y * H + curDY * 0.4;
var gr2 = Math.max(1.5, oo.r * W * opose.k);
ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 2;
ctx.setLineDash([6, 6]);
ctx.beginPath(); ctx.ellipse(gx, gy, gr2 * opose.sx, gr2 * opose.sy, opose.rot || 0, 0, Math.PI * 2); ctx.stroke();
ctx.setLineDash([]);
ctx.fillStyle = "rgba(255,255,255,.85)";
ctx.fillText(String(oi + 1), gx, gy - gr2 - 8);
}
ctx.restore();
}

if (((typeof PINKORB === "undefined") || PINKORB) && !hideAllGd) {
try {
var ppr = Math.max(30, 0.030 * W);
ctx.save();
ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 2;
ctx.setLineDash([6, 6]);
ctx.beginPath(); ctx.arc(PINKPX, PINKPY, ppr, 0, Math.PI * 2); ctx.stroke();
ctx.setLineDash([]);
ctx.fillStyle = "rgba(255,180,255,.9)";
ctx.beginPath(); ctx.arc(PINKPX, PINKPY, 8, 0, Math.PI * 2); ctx.fill();
ctx.font = "bold 22px system-ui"; ctx.textAlign = "center";
ctx.fillStyle = "rgba(255,255,255,.85)";
ctx.fillText("PINK", PINKPX, PINKPY - ppr - 8);
ctx.restore();
} catch (eP) {}
}
}

function drawEyeHuman(ex, eyeY, r, open) {
if (!ready || r <= 2) return;
var iw = robot.naturalWidth, ih = robot.naturalHeight;
if (!iw || !ih || !imgCover) return;
var sx = (ex - r - imgOX) / imgCover, sw = 2 * r / imgCover;
var sy = (eyeY - r - imgOY) / imgCover, sh = 2 * r / imgCover;
sx = Math.max(0, sx); sy = Math.max(0, sy);
sw = Math.min(iw - sx, sw); sh = Math.min(ih - sy, sh);
if (sw <= 0 || sh <= 0) return;
var openC = Math.min(1.2, Math.max(0, open));

var shape = (typeof ESH !== "undefined") ? ESH : 1;
var bobAmt = (typeof EBOB !== "undefined") ? EBOB : 0;
var beatBass = (typeof bass !== "undefined") ? bass : 0;
var poke = 1 + openC * bobAmt * 0.14;
var wF = 1 + (1 - shape) * 0.18;
var hF = 0.7 + shape * 0.3;
var pr = r * poke;
var dh2 = 2 * pr * (1 - openC * 0.15) * hF;
var dy2 = eyeY - beatBass * bobAmt * pr * 0.45 + openC * pr * 0.06;
var tmp = drawEyeHuman._tmp || (drawEyeHuman._tmp = document.createElement("canvas"));
var TW = Math.max(2, Math.ceil(2 * pr * wF)), TH = Math.max(2, Math.ceil(dh2));
if (tmp.width !== TW || tmp.height !== TH) { tmp.width = TW; tmp.height = TH; }
var tc = tmp.getContext("2d");
tc.clearRect(0, 0, TW, TH);
try { tc.drawImage(robot, sx, sy, sw, sh, 0, 0, TW, TH); } catch (e) { return; }
tc.globalCompositeOperation = "destination-in";
tc.save();
tc.translate(TW / 2, TH / 2);
tc.scale(1, TH / Math.max(1, TW));
var R = TW / 2;
var rg = tc.createRadialGradient(0, 0, R * 0.45, 0, 0, R);
rg.addColorStop(0, "rgba(0,0,0,1)");
rg.addColorStop(0.68, "rgba(0,0,0,1)");
rg.addColorStop(1, "rgba(0,0,0,0)");
tc.fillStyle = rg;
tc.beginPath(); tc.arc(0, 0, R, 0, Math.PI * 2); tc.fill();
tc.restore();
tc.globalCompositeOperation = "source-over";
ctx.drawImage(tmp, ex - TW / 2, dy2 - dh2 / 2, TW, dh2);
}

