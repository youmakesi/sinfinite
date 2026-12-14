function mouthFeatherPhysToPct(v) {
  try {
    var g = (+v || 0);
    try { if (typeof lipPhysToGauge === "function") g = lipPhysToGauge("feather", +v || 0); } catch (eG) {}
    return Math.max(0, Math.min(100, ((g - 1) / 9) * 100));
  } catch (e) { return 0; }
}
function buildOpaqueDoubleVignette(mouthSource, featherPct, skinRgb, geom) {
  var w = mouthSource.width | 0;
  var h = mouthSource.height | 0;
  if (!w || !h) return mouthSource;
  var out = document.createElement("canvas");
  out.width = w;
  out.height = h;
  var ctx = out.getContext("2d");
  ctx.drawImage(mouthSource, 0, 0, w, h);
  try {
    var ec = Math.round(h * 0.5);
    var ehb = Math.floor(h * 0.18);
    var topY = ec - ehb - 1;
    var botY2 = ec + Math.floor(ehb * 1.3);
    if (topY < 0) topY = 0;
    if (botY2 >= h) botY2 = h - 1;
    var img = ctx.getImageData(0, 0, w, h);
    var d = img.data;
    var blRad = Math.max(3, Math.floor(w * 0.05));
    var topR = new Float32Array(w);
    var topG = new Float32Array(w);
    var topB = new Float32Array(w);
    var botR = new Float32Array(w);
    var botG = new Float32Array(w);
    var botB = new Float32Array(w);
    var x = 0;
    var k = 0;
    var xi = 0;
    var sumR = 0;
    var sumG = 0;
    var sumB = 0;
    var cnt = 0;
    var idx = 0;
    for (x = 0; x < w; x++) {
      sumR = 0; sumG = 0; sumB = 0; cnt = 0;
      for (k = -blRad; k <= blRad; k++) {
        xi = x + k;
        if (xi < 0) xi = 0; else if (xi >= w) xi = w - 1;
        idx = (topY * w + xi) * 4;
        sumR += d[idx]; sumG += d[idx + 1]; sumB += d[idx + 2]; cnt++;
      }
      topR[x] = sumR / cnt; topG[x] = sumG / cnt; topB[x] = sumB / cnt;
      sumR = 0; sumG = 0; sumB = 0; cnt = 0;
      for (k = -blRad; k <= blRad; k++) {
        xi = x + k;
        if (xi < 0) xi = 0; else if (xi >= w) xi = w - 1;
        idx = (botY2 * w + xi) * 4;
        sumR += d[idx]; sumG += d[idx + 1]; sumB += d[idx + 2]; cnt++;
      }
      botR[x] = sumR / cnt; botG[x] = sumG / cnt; botB[x] = sumB / cnt;
    }
    try {
      if (skinRgb) {
        var srr = +skinRgb.r;
        var sgg = +skinRgb.g;
        var sbb = +skinRgb.b;
        if (isFinite(srr) && isFinite(sgg) && isFinite(sbb)) {
          for (x = 0; x < w; x++) {
            topR[x] = topR[x] * 0.5 + srr * 0.5;
            topG[x] = topG[x] * 0.5 + sgg * 0.5;
            topB[x] = topB[x] * 0.5 + sbb * 0.5;
            botR[x] = botR[x] * 0.5 + srr * 0.5;
            botG[x] = botG[x] * 0.5 + sgg * 0.5;
            botB[x] = botB[x] * 0.5 + sbb * 0.5;
          }
        }
      }
    } catch (eRgb2) {}
    var y0 = ec - ehb;
    var y1 = ec + ehb - 1;
    var bandW = w;
    var bandCX = w * 0.5;
    try {
      if (geom && isFinite(+geom.openPx) && (+geom.openPx) > 0) {
        var gH = +geom.openPx;
        if (gH < (y1 - y0)) { y0 = Math.round(ec - gH / 2); y1 = Math.round(ec + gH / 2) - 1; }
      }
      if (geom && isFinite(+geom.ySplitY)) {
        var gY = +geom.ySplitY;
        if (gY >= 0 && gY < h) { var hh2 = y1 - y0; y0 = Math.round(gY - hh2 / 2); y1 = y0 + hh2; }
      }
      if (geom && isFinite(+geom.mouthW) && (+geom.mouthW) > 0) {
        var gW = (+geom.mouthW) * 0.70;
        if (gW < bandW) bandW = Math.max(4, gW);
      }
      if (geom && isFinite(+geom.cx)) bandCX = +geom.cx;
    } catch (eGeom) {}
    var xA = Math.round(bandCX - bandW / 2);
    var xB = Math.round(bandCX + bandW / 2) - 1;
    if (xA < 0) xA = 0;
    if (xB >= w) xB = w - 1;
    var hh = y1 - y0;
    if (hh < 1) hh = 1;
    var y = 0;
    var x2 = 0;
    var tt = 0;
    var vR = 0;
    var vG = 0;
    var vB = 0;
    var di = 0;
    for (y = y0; y <= y1; y++) {
      if (y < 0 || y >= h) continue;
      tt = (y - y0) / hh;
      if (tt < 0) tt = 0; else if (tt > 1) tt = 1;
      for (x2 = xA; x2 <= xB; x2++) {
        di = (y * w + x2) * 4;
        vR = topR[x2] + (botR[x2] - topR[x2]) * tt;
        vG = topG[x2] + (botG[x2] - topG[x2]) * tt;
        vB = topB[x2] + (botB[x2] - topB[x2]) * tt;
        d[di] = vR; d[di + 1] = vG; d[di + 2] = vB; d[di + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  } catch (eFill) {}
  try { paintOpaqueSkinRim(ctx, w, featherPct, skinRgb, 0, false, false); } catch (eRim) {}
  ctx.globalCompositeOperation = "source-over";
  return out;
}
function paintOpaqueSkinRim(tctx, S, featherPct, skinRgb, rot, layFlat, isOval) {
  try {
    var cv = tctx.canvas;
    var W2 = cv.width | 0;
    var H2 = cv.height | 0;
    if (!W2 || !H2) return;
    var f = Math.max(0, Math.min(100, +featherPct || 0)) / 100;
    var fw = 0.18 + f * 0.07;
    var cx2 = W2 * 0.5;
    var cy2 = H2 * 0.5;
    var rO = Math.min(cx2, cy2);
    var rI = rO * (1 - fw);
    if (rI < 0) rI = 0;
    var th = 0;
    try { th = -(+rot || 0) + (layFlat ? Math.PI / 2 : 0); } catch (eTh) {}
    tctx.save();
    tctx.globalCompositeOperation = "destination-in";
    if (isOval) {
      tctx.translate(cx2, cy2);
      tctx.rotate(th);
      tctx.scale(0.85, 1);
      tctx.translate(-cx2, -cy2);
    } else if (W2 !== H2) {
      tctx.translate(cx2, cy2);
      tctx.scale(cx2 / rO, cy2 / rO);
      tctx.translate(-cx2, -cy2);
    }
    var g = tctx.createRadialGradient(cx2, cy2, 0, cx2, cy2, rO);
    var stopI = rI / rO;
    if (!(stopI >= 0)) stopI = 0; else if (stopI > 1) stopI = 1;
    g.addColorStop(0, "rgba(0,0,0,1)");
    g.addColorStop(stopI, "rgba(0,0,0,1)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    tctx.fillStyle = g;
    tctx.fillRect(0, 0, W2, H2);
    tctx.restore();
    tctx.globalCompositeOperation = "source-over";
  } catch (e) {
    try { tctx.globalCompositeOperation = "source-over"; } catch (e2) {}
  }
}
var _mouthVignCache = { key: null, canvas: null };
function _mouthVignKey(w, h, featherPct, skinRgb) {
  try {
    var r = Math.round(+skinRgb.r) || 0, g = Math.round(+skinRgb.g) || 0, b = Math.round(+skinRgb.b) || 0;
    return w + "x" + h + "|" + (Math.round(+featherPct || 0)) + "|" + r + "," + g + "," + b;
  } catch (e) { return w + "x" + h + "|" + featherPct; }
}
function getCachedOpaqueVignette(mouthSource, featherPct, skinRgb) {
  try {
    var w = mouthSource.width | 0, h = mouthSource.height | 0;
    var key = _mouthVignKey(w, h, featherPct, skinRgb);
    if (_mouthVignCache.key === key && _mouthVignCache.canvas &&
        _mouthVignCache.canvas.width === w && _mouthVignCache.canvas.height === h) {
      return _mouthVignCache.canvas;
    }
    var out = buildOpaqueDoubleVignette(mouthSource, featherPct, skinRgb);
    _mouthVignCache.key = key;
    _mouthVignCache.canvas = out;
    return out;
  } catch (e) {
    try { return buildOpaqueDoubleVignette(mouthSource, featherPct, skinRgb); } catch (e2) { return mouthSource; }
  }
}
function invalidateMouthVignetteCache() {
  try { _mouthVignCache.key = null; _mouthVignCache.canvas = null; } catch (e) {}
}

