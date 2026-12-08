/* GitHub Pages host only.
   On perchance.org the editor's iframe bridge supplies kv, generateText, and
   generateImage from main.pjs. This file does not call those servers.
   Off Perchance, save spots stay in localStorage so the studio still remembers. */
(function () {
  var host = "";
  try { host = String(location.hostname || ""); } catch (e) {}
  if (/(^|\.)perchance\.org$/i.test(host)) return;
  if (typeof window.kv !== "undefined") return;
  window.kv = {
    get: function (k) {
      try {
        var raw = localStorage.getItem("sinfinite.kv." + k);
        return Promise.resolve(raw ? JSON.parse(raw) : null);
      } catch (e2) { return Promise.resolve(null); }
    },
    set: function (k, v) {
      try {
        localStorage.setItem("sinfinite.kv." + k, JSON.stringify(v));
        return Promise.resolve(true);
      } catch (e3) { return Promise.resolve(false); }
    }
  };
})();
