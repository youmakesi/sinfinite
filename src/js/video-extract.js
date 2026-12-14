var VideoExtractor = (function () {
var decoder = null;
var extracting = false;
var onProgress = null;
var onFrame = null;
var onDone = null;
var frameCount = 0;
var decodedCount = 0;
var targetIntervalUs = 1000000 / 12;
var lastEmitTs = -1;
var MAX_QUEUE = 10;
var LOCKED_CODEC = "avc1.640028";
var LOCKED_WIDTH = 1080;
var LOCKED_HEIGHT = 1920;
function isSupported() {
try {
return (typeof VideoDecoder !== "undefined") && (typeof EncodedVideoChunk !== "undefined") && (typeof createImageBitmap !== "undefined");
} catch (e) { return false; }
}
function lockedConfig(description) {
var cfg = { codec: LOCKED_CODEC, codedWidth: LOCKED_WIDTH, codedHeight: LOCKED_HEIGHT };
if (description) cfg.description = description;
return cfg;
}
function fail(err) {
try { extracting = false; } catch (e) {}
var cb = onDone;
try { if (cb) cb({ ok: false, error: err, frames: frameCount, decoded: decodedCount }); } catch (e2) {}
}
function initDecoder(config) {
closeDecoder();
var dec = null;
try {
dec = new VideoDecoder({
output: function (frame) { try { handleFrame(frame); } catch (eH) { try { frame.close(); } catch (eC) {} } },
error: function (e) { try { fail(e); } catch (eF) {} }
});
} catch (eNew) { try { fail(eNew); } catch (eF2) {} return false; }
try {
dec.configure(config);
} catch (eCfg) {
try { dec.close(); } catch (eC2) {}
try { fail(eCfg); } catch (eF3) {}
return false;
}
decoder = dec;
return true;
}
function handleFrame(frame) {
var ts = 0;
try { ts = frame.timestamp; } catch (eT) { ts = 0; }
decodedCount++;
var keep = (lastEmitTs < 0) || ((ts - lastEmitTs) >= targetIntervalUs);
if (!keep) { try { frame.close(); } catch (e) {} return; }
lastEmitTs = ts;
var idx = frameCount;
frameCount++;
try {
createImageBitmap(frame).then(function (bitmap) {
try { frame.close(); } catch (e) {}
try { if (onFrame) onFrame({ bitmap: bitmap, timestamp: ts, index: idx }); } catch (eF) {}
try { if (onProgress) onProgress({ extracted: frameCount, timestamp: ts }); } catch (eP) {}
}).catch(function (err) {
try { frame.close(); } catch (e) {}
try { if (typeof console !== "undefined" && console.warn) console.warn("VideoExtractor bitmap failed", err); } catch (eW) {}
});
} catch (eSync) {
try { frame.close(); } catch (e) {}
}
}
function queueChunkNow(chunk) {
if (!decoder || !extracting) return false;
if (!chunk) return false;
try {
decoder.decode(chunk);
return true;
} catch (e) { return false; }
}
function queueSize() {
try { if (decoder) return decoder.decodeQueueSize || 0; } catch (e) {}
return 0;
}
function waitMs(ms) {
return new Promise(function (res) { try { setTimeout(res, ms); } catch (e) { res(); } });
}
function queueChunk(chunk) {
if (!decoder || !extracting || !chunk) return Promise.resolve(false);
var p = (async function () {
try {
var guard = 0;
while (extracting && decoder && queueSize() > MAX_QUEUE && guard < 600) {
await waitMs(10);
guard++;
}
if (!extracting || !decoder) return false;
return queueChunkNow(chunk);
} catch (e) { return false; }
})();
return p;
}
function queueChunks(chunks) {
var list = chunks || [];
var p = (async function () {
var ok = 0;
for (var i = 0; i < list.length; i++) {
try {
if (!extracting || !decoder) break;
var r = await queueChunk(list[i]);
if (r) ok++;
} catch (e) {}
}
return ok;
})();
return p;
}
function start(config, opts) {
opts = opts || {};
onProgress = opts.onProgress || null;
onFrame = opts.onFrame || null;
onDone = opts.onDone || null;
frameCount = 0;
decodedCount = 0;
lastEmitTs = -1;
if (opts.sampleRate && opts.sampleRate > 0) {
try { targetIntervalUs = Math.floor(1000000 / opts.sampleRate); } catch (e) { targetIntervalUs = 1000000 / 12; }
} else {
targetIntervalUs = 1000000 / 12;
}
extracting = true;
if (!isSupported()) {
try { fail("VideoDecoder unavailable"); } catch (e) {}
return false;
}
if (!config || !config.codec) {
try { fail("missing codec config"); } catch (e) {}
return false;
}
return initDecoder(config);
}
function finish() {
if (!decoder) {
try { extracting = false; } catch (e) {}
var cb0 = onDone;
try { if (cb0) cb0({ ok: true, frames: frameCount, decoded: decodedCount }); } catch (e2) {}
return Promise.resolve({ ok: true, frames: frameCount, decoded: decodedCount });
}
var dec = decoder;
var p = dec.flush().then(function () {
try { extracting = false; } catch (e) {}
var res = { ok: true, frames: frameCount, decoded: decodedCount };
var cb = onDone;
try { if (cb) cb(res); } catch (e2) {}
return res;
}).catch(function (e) {
try { extracting = false; } catch (e2) {}
var res = { ok: false, error: e, frames: frameCount, decoded: decodedCount };
var cb = onDone;
try { if (cb) cb(res); } catch (e3) {}
return res;
});
return p;
}
function closeDecoder() {
if (decoder) {
try { decoder.close(); } catch (e) {}
decoder = null;
}
}
function close() {
try { extracting = false; } catch (e) {}
closeDecoder();
onProgress = null;
onFrame = null;
onDone = null;
}
function stats() {
return { extracting: extracting, frames: frameCount, decoded: decodedCount, queue: queueSize() };
}
return {
start: start,
queueChunk: queueChunk,
queueChunks: queueChunks,
finish: finish,
close: close,
isSupported: isSupported,
lockedConfig: lockedConfig,
stats: stats
};
})();

