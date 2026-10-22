/**
 * Glass Name Remember — pure helpers (V3+).
 *
 * Mirrors the V3 inline face-descriptor euclidean distance + match confidence,
 * with the MATCH_THRESHOLD (tune 0.5-0.6) kept inline/human-tunable.
 * UMD: window.FaceUtils in browser, module.exports in Node. No DOM/face-api/network.
 * 600x600 HUD — not a medical device.
 */
(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.FaceUtils = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Mirrors inline euclid(a,b): 128-dim descriptor euclidean distance.
  function euclideanDistance(a, b) {
    if (!a || !b || !Number.isInteger(a.length) || a.length === 0 || a.length !== b.length) return Infinity;
    var sum = 0;
    for (var i = 0; i < a.length; i++) {
      if (!Number.isFinite(a[i]) || !Number.isFinite(b[i])) return Infinity;
      var d = a[i] - b[i];
      sum += d * d;
    }
    return Math.sqrt(sum);
  }

  // Mirrors inline `(100 - match.dist*100).toFixed(0)` -> integer 0..100.
  function matchConfidence(dist) {
    if (!Number.isFinite(dist)) return 0;
    var n = 100 - dist * 100;
    var r = Math.round(n);
    return r < 0 ? 0 : (r > 100 ? 100 : r);
  }

  // Mirrors inline `bestDist < MATCH_THRESHOLD` (default 0.55, human-tuned).
  function isMatch(dist, threshold) {
    var th = threshold == null ? 0.55 : Number(threshold);
    return Number.isFinite(dist) && dist >= 0 && Number.isFinite(th) && th > 0 && dist < th;
  }

  function escapeHTML(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char];
    });
  }

  return {
    escapeHTML: escapeHTML,
    euclideanDistance: euclideanDistance,
    matchConfidence: matchConfidence,
    isMatch: isMatch,
    DEFAULT_THRESHOLD: 0.55
  };
});
