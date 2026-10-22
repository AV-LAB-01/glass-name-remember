# GLASS-LOOP-NOTES.md

## Round 1 — 2026-10-21 (Claude, BUILD/IMPROVE pass)

Context from previous pass: none (this is round 1).

### What changed
- Wrote `PRD.md` — no PRD existed; derived problem/users/MVP scope/non-goals from
  `SOUL.md`, `DESIGN.md`, `ISSUES.md`.
- Added `package.json` (no dependencies) with `test`, `build`, `serve` scripts.
- Added `scripts/build.mjs` and `scripts/serve.mjs` (Node built-ins only).
- Added `demo.html`: a phone-browser recreation of the 600x600 HUD with simulated
  detection driven through the real, tested `face-utils.js` module, plus buttons that
  stand in for voice / temple-tap / gesture inputs, and an optional `getUserMedia` camera
  preview with a graceful plain-HTTP fallback.
- Linked `demo.html` from `index.html`.
- Added `README.md`, `STORE-LISTING.md` (full draft), `PROMO-ASSETS.md` (shot lists,
  3 social post drafts, hashtags, reuse list for existing images).
- Updated `ISSUES.md`: ticked what was finished this round, flagged two open items (see
  below), left everything else as found.

### Verified working
- `npm test` → 4/4 pass (existing `face-utils.test.js`, unchanged).
- `npm run build` → `dist/` created with the correct runnable file set, `CREDENTIALS.md`
  and internal docs correctly excluded.
- `npm run serve` → starts, binds `0.0.0.0`, serves `dist/`; stopped cleanly after the
  smoke check (no curl/network check was run against it — this pass has a no-network
  constraint, so verification was via build-output inspection and a start/stop check
  only).

### Deviation worth knowing about
`npm test` runs `node --test` (no explicit path) instead of the originally-specified
`node --test tests/`. On this Windows + Git Bash + Node v24.15.0 combination, passing an
explicit directory path to `node --test` fails with `MODULE_NOT_FOUND` — reproduced in an
isolated throwaway folder outside this project, so it's an environment quirk, not a bug
in this app's tests. `node --test` with no path auto-discovers everything under `tests/`
and passes. Logged in `ISSUES.md` in case a different environment handles the explicit
path fine.

### Flagged, not fixed (out of scope this round)
- Onboarding-before-paywall policy: if real Supabase keys are ever configured,
  `index.html`'s `init()` shows the auth screen before the HUD/camera on first run. In the
  current dev-mode state (placeholder keys) this doesn't trigger. See `ISSUES.md` for the
  specific line reference.

### Suggested next round
- Capture the actual demo.html screenshots listed in `PROMO-ASSETS.md` (needs a human
  with a phone on the LAN — the file list/shot plan is ready, the captures aren't).
- Decide whether to fix the auth-before-onboarding ordering now or leave it for when
  Supabase keys actually go in.
- If face-api.js model weights get added locally (`/models/`), consider a second demo
  mode that does real on-device detection when served over HTTPS/localhost.

## 2026-10-21 — REVIEW / FIX / TEST, round 1

- Baseline: npm test passed 4 tests; npm run build succeeded. The existing build removed and recreated dist; replaced that behaviour with copying allowlisted runnable assets in place, without deleting files. Existing dist/store-art is retained. Hidden/internal files and secret-like names are excluded from copying; no credentials or environment files were opened.
- Fixed relative manifest start/scope and service-worker asset paths; removed missing model precache entries and added demo/helper/icons. Cache cleanup is limited to this app's cache prefix; offline misses return a valid error response. Cache lifetime is registered synchronously.
- Demo: retained responsive square HUD, fitted five touch controls, increased form font size, and made Voice an entirely simulated input. Invalid stored records no longer crash loading; failed saves preserve the form and existing data. Escaped user text in demo and main HUD/database rendering.
- Core app: manual and voice saves without a captured face retain null descriptors rather than random biometric placeholders; malformed descriptors and invalid distances cannot match. Database writes reject on abort and display errors. Free limit uses current saved profiles; settings clear only this app's storage keys.
- Added Node VM regression checks for simulated demo controls and persistence, matching, notes-only saves, transaction aborts, profile limit, local page references, and service-worker install/activation/offline handling. Uses Node built-ins only.
- Final verification: npm test 17 passed / 0 failed; npm run build passed; node --check passed on all 6 permitted .js/.mjs files outside dist and untouched Unreal folders. Inline executable scripts also parsed successfully. Both dist entry pages and all their static local src/href targets exist; all precache assets exist and resolve under a nested path.
- Limits: demo_ok means automated Node VM control-flow checks plus static responsive CSS inspection, not a rendered phone/browser test. No network, camera, microphone, glasses, live face-api model, real auth, payment, or deployment verification performed. Main live recognition still needs CDN code/model availability; local model weights remain absent. Superseded generated assets were retained as required.
