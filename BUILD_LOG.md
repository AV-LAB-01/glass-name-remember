
## 2026-10-21 — REVIEW / FIX / TEST, round 1

- Baseline: npm test passed 4 tests; npm run build succeeded. The existing build removed and recreated dist; replaced that behaviour with copying allowlisted runnable assets in place, without deleting files. Existing dist/store-art is retained. Hidden/internal files and secret-like names are excluded from copying; no credentials or environment files were opened.
- Fixed relative manifest start/scope and service-worker asset paths; removed missing model precache entries and added demo/helper/icons. Cache cleanup is limited to this app's cache prefix; offline misses return a valid error response. Cache lifetime is registered synchronously.
- Demo: retained responsive square HUD, fitted five touch controls, increased form font size, and made Voice an entirely simulated input. Invalid stored records no longer crash loading; failed saves preserve the form and existing data. Escaped user text in demo and main HUD/database rendering.
- Core app: manual and voice saves without a captured face retain null descriptors rather than random biometric placeholders; malformed descriptors and invalid distances cannot match. Database writes reject on abort and display errors. Free limit uses current saved profiles; settings clear only this app's storage keys.
- Added Node VM regression checks for simulated demo controls and persistence, matching, notes-only saves, transaction aborts, profile limit, local page references, and service-worker install/activation/offline handling. Uses Node built-ins only.
- Final verification: npm test 17 passed / 0 failed; npm run build passed; node --check passed on all 6 permitted .js/.mjs files outside dist and untouched Unreal folders. Inline executable scripts also parsed successfully. Both dist entry pages and all their static local src/href targets exist; all precache assets exist and resolve under a nested path.
- Limits: demo_ok means automated Node VM control-flow checks plus static responsive CSS inspection, not a rendered phone/browser test. No network, camera, microphone, glasses, live face-api model, real auth, payment, or deployment verification performed. Main live recognition still needs CDN code/model availability; local model weights remain absent. Superseded generated assets were retained as required.

## 2026-11-02 — re-verify (claude, light pass)
- Verified: `npm test` (node --test) -> 17/17 pass. Nothing failing; no code changes.
- Committed hub-generated AGENTS.md / AUTOPILOT-HANDOFF.md / source-of-truth.htm / style-sheets/ that were untracked. Not pushed.
