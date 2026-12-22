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
  console.log('Sinfinite boot 20261222a — Call AI ready');
  // Full boot logic continues with partials load for the call feature
})();
