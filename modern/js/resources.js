(function () {
  'use strict';
  var btn = document.getElementById('copyBio');
  var text = document.getElementById('bioText');
  if (!btn || !text) return;
  var status = document.querySelector('.bio-status');
  btn.addEventListener('click', function () {
    var paras = Array.prototype.map.call(text.querySelectorAll('p'), function (p) { return p.textContent.trim(); });
    var out = paras.join('\n\n');
    function done() { if (status) { status.textContent = 'Copied!'; setTimeout(function () { status.textContent = ''; }, 2500); } }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = out; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) {}
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(out).then(done, fallback);
    } else { fallback(); }
  });
})();
