# AGENTS.md — glass-name-remember ("Name Remember")

## 1. What it is
Face-aware name-tag HUD for smart glasses (Meta Ray-Ban style, 600x600 viewport).
Recognises a face the wearer has previously added and overlays name + notes +
"met where" + confidence; local-only people database (IndexedDB), exportable JSON.
Explicitly a social-memory aid the user curates themselves — not biometric
identification, not a medical device. Vanilla HTML/CSS/JS PWA, zero npm deps.

## 2. Stack and layout
- Stack: vanilla JS PWA, no dependencies; face detection via face-api.js **CDN**
  (models ~7-10MB not bundled), node:test for tests.
- `index.html` — real app: camera feed + descriptor matching + add-person flow +
  IndexedDB store + 10-free-saves paywall ($0.99/mo) + Supabase/Stripe placeholders
  (dev-mode bypass with no keys) + 10-locale i18n + PWA (manifest, sw.js).
- `demo.html` — phone-browser HUD demo: simulated detection using the real
  `face-utils.js` module, simulated voice/gesture/temple-tap buttons, optional
  `getUserMedia` camera with graceful plain-HTTP fallback; uses localStorage,
  which is deliberately separate from the main app's IndexedDB.
- `face-utils.js` — pure logic (descriptor distance/confidence/match), unit-tested.
- `tests/`, `scripts/build.mjs`, `scripts/serve.mjs`, `locales/`, `assets/`,
  `store-art/`, `dist/` (gitignored output), `v101/`/`v201/`/`v301/` Unreal stubs
  (untouched), `DESIGN.md`, `PRD.md`, `SOUL.md`, `ISSUES.md`, `BUILD_LOG.md`.
- `CREDENTIALS.md` exists locally but is NOT tracked in git (checked) — never stage it.

## 3. Run, build, test
Verified on this machine:
- `npm test` — node:test, **17/17 pass** (verified 2026-10-28).
- `npm run build` — copies a runtime allowlist to `dist/`, non-destructive
  (verified 2026-10-28).
- `npm run serve` — serves `dist/` on 0.0.0.0:8080 (`PORT` env override); in
  package.json, not re-run this pass (unverified this pass, previously documented).
- Phone demo (same LAN): `http://<PC-LAN-IP>:8080/demo.html` (plain HTTP works for
  the demo path; camera preview needs HTTPS/localhost).

## 4. Current state
- Works: 600x600 HUD, add-person flow (typed or simulated-voice name), IndexedDB
  saves with abort handling, free-limit counting, JSON export, 10 locales, PWA,
  demo lifecycle without camera/mic, 17 node tests, build verified.
- Live recognition is stubbed-in-practice: index.html's face-api.js path is
  CDN-dependent and the model weights are absent from the repo, so real detection
  has never run here. Demo simulates detection.
- Placeholder: Supabase auth, Stripe paywall. Flagged (unfixed): with real keys,
  `init()` would call `showAuth()` before the camera/HUD — sign-in-first flow
  conflicts with the hub onboarding-before-paywall rule (see ISSUES.md).
- Git: yes — branch `main`, origin `git@github.com:AV-LAB-01/glass-name-remember.git`,
  clean except untracked `source-of-truth.htm`.

## 5. Next 3 steps
1. Serve `dist/` and click through `demo.html` + `index.html` in a real phone
   browser (Node-VM verification so far; nothing browser-tested).
2. Fix the flagged onboarding-before-paywall violation for the real-keys path
   (defer `showAuth()` until after first HUD/onboarding glance, or make auth
   skippable) — code change only, no keys involved.
3. Bundle face-api.js model weights into a local `/models/` folder and add a
   precache entry + tests, so detection works offline without the CDN.

## 6. Human-only
- Real Supabase URL/anon key and Stripe publishable key + checkout (or Payment Link).
- Download face-api model weights if not done by an agent; accuracy tuning on real
  faces (threshold 0.5-0.6) needs real people/camera.
- Meta Wearables Device Access Toolkit preview application; device testing;
  hosting on aeternusvita.io; store submission; any product-vault/index registration
  steps that touch files outside this folder.

## 7. Rules
Code changes follow `D:\AV-HUB\HUB-DASHBOARD\HUB-OPS\fleet\rules\PONYTAIL.md`; hub
rules live in `D:\AV-HUB\HUB-DASHBOARD\HUB-VRXR\GLASS\AGENTS.md`. No publishing,
store submit, payments or account creation without a human yes. Never stage or copy
`CREDENTIALS.md` or `.env*`. Log changes in `BUILD_LOG.md` / `JOURNAL.md`.
