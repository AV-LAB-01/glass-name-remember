const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const FU = require('../face-utils.js');
const root = path.join(__dirname, '..');
function page(name, stored = null, blocked = false) {
  const elements = new Map();
  function element() {
    return { textContent: '', value: '', innerHTML: '', style: {}, children: [],
      classList: { add() {}, remove() {} }, appendChild(child) { this.children.push(child); },
      querySelector() { return element(); }, click() {}, remove() {} };
  }
  const document = { getElementById(id) { if (!elements.has(id)) elements.set(id, element()); return elements.get(id); },
    createElement: element, body: element(), querySelectorAll() { return []; } };
  let saved = stored;
  const context = vm.createContext({ document, FaceUtils: FU, navigator: {}, location: { protocol: 'file:' },
    localStorage: { getItem() { return saved; }, setItem(key, value) { if (blocked) throw Error('blocked'); saved = value; } },
    Blob, URL: { createObjectURL() { return 'blob:test'; }, revokeObjectURL() {} },
    setTimeout() {}, console, alert() {}, confirm() { return true; } });
  context.window = context;
  context.addEventListener = () => {};
  const html = fs.readFileSync(path.join(root, name), 'utf8');
  const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m => m[1]).filter(Boolean);
  scripts.forEach(code => vm.runInContext(code, context));
  return { context, document, evaluate: code => vm.runInContext(code, context), saved: () => saved };
}
test('demo loads with corrupt or non-array storage and no camera or microphone', async () => {
  for (const stored of ['null', '{}', '[null,{}]', 'invalid']) {
    const app = page('demo.html', stored);
    assert.equal(app.document.getElementById('profile-count').textContent, '0 saved');
    app.context.simulateScan();
    app.context.simulateTempleTap();
    app.context.simulateVoice();
    app.context.showPanel('db');
    app.context.exportDB();
    await app.context.toggleCamera();
    assert.match(app.document.getElementById('status-line').textContent, /Camera not available/);
  }
});
test('demo voice control never starts microphone recognition', () => {
  const app = page('demo.html');
  app.context.SpeechRecognition = function () { throw Error('microphone requested'); };
  app.context.simulateVoice();
  assert.match(app.document.getElementById('status-line').textContent, /Simulated voice/);
});
test('demo saves, reloads and renders user content as text', () => {
  const app = page('demo.html');
  app.document.getElementById('p-name').value = '<img src=x onerror=alert(1)>';
  app.document.getElementById('p-notes').value = '<script>bad</script>';
  app.context.saveProfile();
  assert.equal(JSON.parse(app.saved()).length, 1);
  const reloaded = page('demo.html', app.saved());
  reloaded.context.renderDB();
  assert.match(reloaded.document.getElementById('db-list').children[0].innerHTML, /&lt;img/);
  assert.doesNotMatch(reloaded.document.getElementById('db-list').children[0].innerHTML, /<img/);
});
test('demo storage failure preserves form and does not claim a save', () => {
  const app = page('demo.html', null, true);
  app.document.getElementById('p-name').value = 'Alex';
  app.context.saveProfile();
  assert.equal(app.document.getElementById('p-name').value, 'Alex');
  assert.equal(app.evaluate('profiles.length'), 0);
  assert.match(app.document.getElementById('status-line').textContent, /Could not save/);
});
test('app ignores missing and malformed descriptors and selects the nearest profile', () => {
  const app = page('index.html');
  app.evaluate("profiles = [{name:'manual',descriptor:null},{name:'empty',descriptor:[]},{name:'bad',descriptor:[NaN,0]},{name:'far',descriptor:[0.4,0]},{name:'near',descriptor:[0.1,0]}]");
  assert.equal(app.evaluate('findBestMatch([0,0]).profile.name'), 'near');
  assert.equal(app.evaluate('findBestMatch([])'), null);
  assert.equal(app.evaluate('findBestMatch([2,2])'), null);
});
test('manual app save stores notes without fabricating face data', async () => {
  const app = page('index.html');
  app.document.getElementById('p-name').value = 'Notes only';
  app.evaluate('saveProfileToDB = async p => profiles.push(p)');
  await app.context.saveProfile();
  assert.equal(app.evaluate('profiles[0].descriptor'), null);
  assert.equal(app.evaluate('findBestMatch(new Array(128).fill(0))'), null);
});
test('all local page references and PWA assets exist under a nested dist path', () => {
  const base = new URL('https://example.invalid/nested/app/');
  for (const name of ['index.html','demo.html']) {
    const html = fs.readFileSync(path.join(root, 'dist', name), 'utf8');
    for (const match of html.matchAll(/(?:src|href)=["']([^"']+)["']/g)) {
      const ref = match[1];
      if (/^(?:https?:|data:|#|blob:)/.test(ref) || ref.includes('$')) continue;
      const url = new URL(ref, new URL(name, base));
      assert.ok(url.href.startsWith(base.href), ref);
      assert.ok(fs.existsSync(path.join(root, 'dist', decodeURIComponent(url.pathname.slice(base.pathname.length)))), ref);
    }
  }
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'dist/manifest.json'), 'utf8'));
  assert.equal(manifest.start_url, './');
  assert.equal(manifest.scope, './');
  let assets;
  vm.runInNewContext(fs.readFileSync(path.join(root, 'dist/sw.js'), 'utf8') + '\nresult(ASSETS)', {self:{addEventListener(){}}, result(value){ assets = value; }});
  for (const ref of assets) {
    assert.ok(ref.startsWith('./'), ref);
    assert.ok(fs.existsSync(path.join(root, 'dist', ref)), ref);
  }
});

test('free limit counts current profiles rather than a stale save counter', async () => {
  const app = page('index.html');
  app.document.getElementById('p-name').value = 'Alex';
  app.evaluate('saveCount = 99; saveProfileToDB = async p => profiles.push(p)');
  await app.context.saveProfile();
  assert.equal(app.evaluate('profiles.length'), 1);
  app.evaluate('profiles = Array(10).fill(profiles[0])');
  await app.context.saveProfile();
  assert.equal(app.evaluate('profiles.length'), 10);
});
test('failed database save reports failure and preserves the form', async () => {
  const app = page('index.html');
  app.document.getElementById('p-name').value = 'Alex';
  app.evaluate("saveProfileToDB = async () => { throw Error('quota'); }");
  await app.context.saveProfile();
  assert.equal(app.evaluate('profiles.length'), 0);
  assert.equal(app.document.getElementById('p-name').value, 'Alex');
  assert.match(app.document.getElementById('add-status').textContent, /Could not save/);
});
test('database transaction aborts reject instead of hanging', async () => {
  const app = page('index.html');
  let transaction;
  app.context.testDB = { transaction() { transaction = { objectStore() { return { put() {}, delete() {} }; } }; return transaction; } };
  app.evaluate('db = testDB');
  for (const operation of ['saveProfileToDB({id:"x"})', 'deleteProfile("x")']) {
    const pending = app.evaluate(operation);
    transaction.onabort();
    await assert.rejects(pending, /Database write failed/);
  }
});
test('service worker installs available assets, preserves unrelated caches and handles offline misses', async () => {
  const handlers = {};
  const deleted = [];
  let assets, putCount = 0;
  const cache = { addAll: async refs => { assets = refs; }, match: async () => undefined, put: async () => { putCount++; } };
  const context = { URL, Response, self: { registration: { scope: 'https://example.invalid/nested/app/' },
    addEventListener(name, handler) { handlers[name] = handler; }, skipWaiting() {}, clients: { claim() {} } },
    caches: { open: async () => cache, keys: async () => ['unrelated-app', 'glass-name-remember-v3', 'glass-name-remember-v4'], delete: async key => deleted.push(key) },
    fetch: async () => { throw Error('offline'); } };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'sw.js'), 'utf8'), context);
  let lifetime;
  handlers.install({ waitUntil(p) { lifetime = p; } }); await lifetime;
  for (const ref of assets) assert.ok(fs.existsSync(path.join(root, ref)), ref);
  handlers.activate({ waitUntil(p) { lifetime = p; } }); await lifetime;
  assert.deepEqual(deleted, ['glass-name-remember-v3']);
  let response;
  handlers.fetch({ request: {method:'GET',url:'https://example.invalid/nested/app/demo.html'},
    waitUntil(p) { lifetime = p; }, respondWith(p) { response = p; } });
  assert.ok(lifetime, 'fetch lifetime must be registered synchronously');
  assert.equal((await response).type, 'error'); await lifetime;
  assert.equal(putCount, 0);
  handlers.fetch({ request: {method:'GET',url:'https://example.invalid/another-app/'}, respondWith() { assert.fail('intercepted another app'); } });
});
