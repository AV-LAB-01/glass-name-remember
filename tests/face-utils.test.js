// Glass Name Remember — pure-logic tests (node --test).
// Run from the app dir: node --test tests/face-utils.test.js
const assert = require('assert');
const test = require('node:test');
const FU = require('../face-utils.js');

test('module exports surface', () => {
  assert.ok(FU);
  ['euclideanDistance', 'matchConfidence', 'isMatch'].forEach(function (k) {
    assert.strictEqual(typeof FU[k], 'function', 'missing ' + k);
  });
  assert.strictEqual(FU.DEFAULT_THRESHOLD, 0.55);
});

test('euclideanDistance mirrors inline euclid (128-dim descriptors)', () => {
  assert.strictEqual(FU.euclideanDistance([0, 0, 0], [3, 4, 0]), 5);   // 3-4-5
  assert.strictEqual(FU.euclideanDistance([1, 2], [1, 2]), 0);
  assert.strictEqual(FU.euclideanDistance([0], [5]), 5);
  assert.strictEqual(FU.euclideanDistance([], []), Infinity);
  assert.strictEqual(FU.euclideanDistance(null, [1]), Infinity);
  assert.strictEqual(FU.euclideanDistance([1, 2], [1, 2, 3]), Infinity); // dim mismatch
});

test('matchConfidence mirrors (100 - dist*100).toFixed(0) -> 0..100', () => {
  assert.strictEqual(FU.matchConfidence(0), 100);      // perfect match
  assert.strictEqual(FU.matchConfidence(0.55), 45);    // MATCH_THRESHOLD boundary
  assert.strictEqual(FU.matchConfidence(1), 0);        // far
  assert.strictEqual(FU.matchConfidence(1.5), 0);    // clamped to 0
  assert.strictEqual(FU.matchConfidence(-0.1), 100);   // clamped to 100
});

test('isMatch mirrors bestDist < MATCH_THRESHOLD', () => {
  assert.strictEqual(FU.isMatch(0.4, 0.55), true);    // < threshold
  assert.strictEqual(FU.isMatch(0.55, 0.55), false);  // strict <
  assert.strictEqual(FU.isMatch(0.6, 0.55), false);
  // default threshold 0.55
  assert.strictEqual(FU.isMatch(0.4), true);
  assert.strictEqual(FU.isMatch(0.55), false);
});

 test('invalid descriptors and distances never match', () => {
  for (const descriptor of [[], [NaN], [Infinity], ['0'], {}]) assert.strictEqual(FU.euclideanDistance(descriptor, [0]), Infinity);
  for (const dist of [NaN, Infinity, -Infinity, null, undefined, '0', -0.1]) {
    assert.strictEqual(FU.isMatch(dist), false);
    if (dist !== -0.1) assert.strictEqual(FU.matchConfidence(dist), 0);
  }
  assert.strictEqual(FU.euclideanDistance(new Float32Array([0,0]), [3,4]), 5);
 });
 test('escapeHTML quotes untrusted profile text', () => {
  assert.strictEqual(FU.escapeHTML('<>&"\''), '&lt;&gt;&amp;&quot;&#39;');
  assert.strictEqual(FU.escapeHTML(null), '');
 });
