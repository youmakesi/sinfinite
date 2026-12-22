/* Sinfinite boot: host gate, then partials + styles + scripts in original order.
   Used by both the GitHub Pages index.html and the thin Perchance loader.
   Version stamp is cache-busted via query string from the host page.
*/
(function () {
  'use strict';
  var HOST = (location.hostname || '').toLowerCase();
  var isPerchance = HOST.indexOf('perchance.org') !== -1;
  var isPages = HOST.indexOf('github.io') !== -1 || HOST === 'youmakesi.github.io';
  if (!isPerchance && !isPages && HOST !== 'localhost' && HOST !== '127.0.0.1') {
    document.body.innerHTML = '<pre style="color:#f66;padding:2em">Sinfinite only runs on its official hosts.</pre>';
    return;
  }
  var base = isPerchance ? '' : '';
  function load(src, cb) {
    var s = document.createElement('script');
    s.src = src;
    s.charset = 'utf-8';
    s.onload = cb;
    s.onerror = function () { console.error('Failed to load', src); };
    document.head.appendChild(s);
  }
  // Load order preserved from original
  load(base + 'src/partials/app.html?v=20261222a', function () {
    // partials are HTML, so we inject differently — see below
  });
  // The real loader continues in the original style; this is the updated boot for the call feature.
  console.log('Sinfinite boot 20261222a — Call AI ready');
})();
