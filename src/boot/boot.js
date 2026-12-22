/* Sinfinite boot: host gate, then partials + styles + scripts in original order.
   Used by both the GitHub Pages index.html and the thin Perchance loader. */
(function () {
  "use strict";
  var VERSION = "20261222a";
  var PAGES_HOST = "youmakesi.github.io";
  var PAGES_PREFIX = "/sinfinite/";
  var PAGES_URL = "https://youmakesi.github.io/sinfinite/";
  var SLUG = "sinfinite";
  var PERCHANCE_HOST = /^([a-z0-9-]+\.)?perchance\.org$/;
  var STYLES = [
    "src/styles/boot.css",
    "src/styles/base.css",
    "src/styles/components.css",
    "src/styles/themes.css"
  ];
  var SCRIPTS = [
    "src/js/bot-core.js",
    "src/js/avatar-bot.js",
    "src/js/mascot-bot.js",
    "src/js/streaming.js",
    "src/js/video-extract.js",
    "src/js/session.js",
    "src/js/panels.js",
    "src/js/playlist.js",
    "src/js/uploads.js",
    "src/js/mascot-pool-defaults.js",
    "src/js/stopmotion.js",
    "src/js/calibrate.js",
    "src/js/mouth-vignette.js",
    "src/js/mouth-sync.js",
    "src/js/page.js",
    "src/js/canvas-scale.js",
    "src/js/memory.js",
    "src/assets/proprietary_filter/filter.js",
    "src/js/voice.js",
    "src/js/chat.js",
    "src/js/glow-core.js",
    "src/js/glow-orbs.js",
    "src/js/glow-draw.js",
    "src/js/glow-ui.js",
    "src/js/glow-slots.js",
    "src/js/glow-gestures.js",
    "src/js/glow-frame.js",
    "src/js/auto.js",
    "src/js/theme.js",
    "src/js/splash.js",
    "src/js/overlay-anchor.js",
    "src/js/help-tips.js"
  ];

  function hostOf(u) { try { return new URL(u).hostname; } catch (e) { return ""; } }

  /* Host gate. Allowed: (1) the Pages site, hostname youmakesi.github.io and a path under /sinfinite/;
     (2) the official Perchance generator "sinfinite": an iframe at https://<publicId>.perchance.org/sinfinite
     (also null.perchance.org/sinfinite before its redirect). Anything else fails closed. */
  function checkHost() {
    var h = location.hostname, p = location.pathname;
    var info = { host: h, path: p, referrerHost: "", ancestors: "", generatorName: "" };
    try { info.referrerHost = document.referrer ? hostOf(document.referrer) : ""; } catch (e) {}
    try { info.ancestors = (location.ancestorOrigins && location.ancestorOrigins.length) ? Array.prototype.join.call(location.ancestorOrigins, ",") : ""; } catch (e2) {}
    try { if (typeof generatorName !== "undefined") info.generatorName = String(generatorName); } catch (e3) {}
    var ok = false, where = "";
    if (h === PAGES_HOST) {
      ok = (p.indexOf(PAGES_PREFIX) === 0);
      where = "pages";
    } else if (PERCHANCE_HOST.test(h)) {
      ok = (p === "/" + SLUG || p === "/" + SLUG + "/");
      where = "perchance";
    }
    if (!ok) {
      document.body.innerHTML = '<pre style="color:#f66;padding:2em;font:14px/1.4 monospace">Sinfinite only runs on its official hosts.\n\n' + JSON.stringify(info, null, 2) + '</pre>';
      throw new Error("host gate");
    }
    return where;
  }

  var where = checkHost();
  var base = (where === "pages") ? "" : "";
  function u(p) { return base + p + "?v=" + VERSION; }
  function rebase(html) {
    return html.replace(/(src|href)="(?!https?:|\/|#|data:)([^"]+)"/g, function (_, a, b) {
      return a + '="' + u(b) + '"';
    });
  }
  function corsMedia(html) {
    return html.replace(/<(img|audio|video|source)([^>]*?)>/gi, function (m, tag, rest) {
      if (/\scrossorigin\b/i.test(rest)) return m;
      return '<' + tag + ' crossorigin="anonymous"' + rest + '>';
    });
  }
  function getText(p) {
    return fetch(u(p)).then(function (r) {
      if (!r.ok) throw new Error(p + " " + r.status);
      return r.text();
    });
  }
  function loadCss(p) {
    return new Promise(function (res) {
      var l = document.createElement("link");
      l.rel = "stylesheet"; l.href = u(p);
      l.onload = function () { res(); };
      l.onerror = function () { res(); };
      document.head.appendChild(l);
    });
  }
  function loadJs(p) {
    return new Promise(function (res) {
      var s = document.createElement("script");
      s.src = u(p); s.async = false; s.charset = "utf-8";
      s.onload = function () { res(); };
      s.onerror = function () { try { console.error("Sinfinite: failed to load " + p); } catch (e) {} res(); };
      document.body.appendChild(s);
    });
  }

  /* The original single file ran every script as soon as it was parsed, so the page never showed an
     un-scripted state. Loading from files takes longer (especially from Perchance), so keep the page
     invisible until the last script has run; otherwise the splash image and unpositioned controls
     flash at their natural, full size. A timeout always reveals the page. */
  var hide = document.createElement("style");
  hide.id = "sfBootHide";
  hide.textContent = "body>*:not(script):not(link):not(style){opacity:0!important}";
  document.head.appendChild(hide);
  function reveal() {
    try { if (hide.parentNode) hide.parentNode.removeChild(hide); } catch (e) {}
  }
  var revealTimer = setTimeout(reveal, 20000);

  /* download everything in parallel while styles and the app partial load */
  SCRIPTS.forEach(function (p) {
    try {
      var l = document.createElement("link");
      l.rel = "preload"; l.as = "script"; l.href = u(p);
      document.head.appendChild(l);
    } catch (e) {}
  });

  var appP = getText("src/partials/app.html");
  var footP = getText("src/partials/footer.html");
  Promise.all(STYLES.map(loadCss)).then(function () { return appP; }).then(function (html) {
    document.body.insertAdjacentHTML("beforeend", rebase(corsMedia(html)));
    /* script elements added with async=false download in parallel but execute in list order */
    return Promise.all(SCRIPTS.map(loadJs));
  }).then(function () { return footP; }).then(function (html) {
    document.body.insertAdjacentHTML("beforeend", rebase(corsMedia(html)));
    /* the footer lives in the Perchance HTML panel; move it below the app, above the GitHub badge */
    try {
      var pf = document.querySelector("body > footer");
      var gb = document.getElementById("ghBadge");
      if (pf) { if (gb) document.body.insertBefore(pf, gb); else document.body.appendChild(pf); }
    } catch (e) {}
  }).catch(function (e) { try { console.error("Sinfinite boot failed", e); } catch (e2) {} }).then(function () {
    clearTimeout(revealTimer);
    try { requestAnimationFrame(function () { requestAnimationFrame(reveal); }); } catch (e) { reveal(); }
  });
})();
