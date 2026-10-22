# ISSUES — glass-name-remember

## RESOLVED
- [x] V1 placeholder scaffold — upgraded to V3
- [x] AGENT-LOCK.md created (Grok)
- [x] SOUL.md updated to V3
- [x] 600x600 HUD + camera feed + face-api.js CDN integration
- [x] Real-time face detection + descriptor matching + name tag overlays
- [x] Add person flow (capture + form + voice name + IndexedDB save)
- [x] 10 free saves + Stripe $0.99/mo paywall
- [x] i18n 10 locales (en/es/fr/de/it/pt/ja/ko/zh/ar)
- [x] PWA manifest + sw.js (stale-while-revalidate)
- [x] GDPR cookie + legal pages + SEO/OG + marketing.html
- [x] Supabase/Stripe placeholder keys + dev-mode bypass

## Must Fix Before Deploy
- [ ] Replace `YOUR_SUPABASE_URL` / `YOUR_SUPABASE_ANON_KEY` in index.html
- [ ] Replace `YOUR_STRIPE_PUBLISHABLE_KEY` in index.html
- [ ] Create Stripe checkout session backend (or use Stripe Payment Link)
- [ ] Download face-api models (tinyFaceDetector, faceLandmark68, faceRecognition) to /models/ — see https://github.com/justadudewhohacks/face-api.js/tree/master/weights
- [x] Generate PWA icons (icon-192.png, icon-512.png) + og-image-1200x630.png
- [ ] Test face matching accuracy on real faces (tune threshold 0.5-0.6)
- [ ] Apply for Meta Wearables Device Access Toolkit developer preview
- [ ] Add real demo video to marketing.html (or HyperFrames render)
- [ ] Host on aeternusvita.io/wearables/glass-name-remember (Vercel or Hostinger)
- [ ] Add to D:\PRODUCT-VAULT/ + D:\INDEX.md + ROI-RANKING.md
- [ ] FLAG (onboarding-before-paywall policy, AGENTS.md 2026-10-17): if real Supabase
      keys are ever set, `init()` in index.html calls `showAuth()` before the camera/HUD
      is shown at all (index.html:622-629) — that's a sign-in-first flow, which conflicts
      with "paywall/sign-up is the LAST step of first-run UX." In dev mode (placeholder
      keys, the current state) this doesn't trigger — camera/HUD loads directly. Wiring
      real auth should defer `showAuth()` until after a first HUD/onboarding glance, or
      make auth skip-able. Left as a flag, not fixed, since wiring real Supabase auth is
      out of scope for this BUILD/IMPROVE pass.

## Technical Limitations
- face-api.js models ~7-10MB total — first load slow on mobile; cache in sw + IDB
- Client-side only matching (no cloud biometrics for GDPR)
- IndexedDB quota ~50-200 profiles max before eviction risk (use export)
- Web Speech API for voice name: Chrome/Edge only, requires user gesture
- Camera + face detection: 10-15 FPS on mid phones; HUD devices optimized
- No cross-device sync until Supabase row sync added (V4)
- Descriptor matching is 1:1 euclidean; for >100 profiles consider approximate NN (future)

## Round-1 BUILD/IMPROVE pass (2026-10-21, Claude)
- [x] Added `PRD.md` (no PRD existed before this round).
- [x] Added `package.json` with no dependencies (`test`, `build`, `serve` scripts).
- [x] Added `scripts/build.mjs` (copies runnable app to `dist/`, excludes docs/tests/
      scripts/Unreal stubs) and `scripts/serve.mjs` (static server, 0.0.0.0, PORT env).
- [x] Added `demo.html` — phone-browser HUD demo with simulated detection (uses the real
      tested `face-utils.js` module for distance/confidence/match logic), simulated
      voice/temple-tap/gesture buttons, optional `getUserMedia` camera preview with
      graceful fallback, works over plain HTTP/LAN.
- [x] Linked `demo.html` from `index.html` ("No glasses? Try the phone demo").
- [x] Verified `npm test` (4/4 pass), `npm run build` (dist/ contents correct), and
      `npm run serve` starts and binds 0.0.0.0 without error.
- [x] Added `README.md`, `STORE-LISTING.md` (fuller draft; `store-listing.md` kept as-is),
      `PROMO-ASSETS.md`.
- [ ] DEVIATION: `npm test` runs `node --test` (auto-discovery) rather than the literally
      specified `node --test tests/`. On this machine (Node v24.15.0 via Git Bash/MSYS on
      Windows), `node --test tests/` and `node --test tests` both fail with
      `MODULE_NOT_FOUND` (Node tries to `require()` the directory path itself instead of
      globbing it) — reproduced in an isolated throwaway folder, not specific to this
      project. `node --test` with no path argument auto-discovers `tests/*.test.js` and
      passes. Flagging in case a future Node version or non-Windows environment handles
      the explicit path fine and this can be reverted.
- [ ] Face detection in `index.html` is still CDN-dependent (face-api.js) and untested
      against real faces this round — out of scope per the "no network access" build
      constraint for this pass.

## Future Enhancements
- [ ] Cloud sync + multi-device via Supabase (encrypted descriptors)
- [ ] Speaker? No, person re-id across sessions + last met date
- [ ] Neural Band / EMG gesture triggers (add person, quick voice)
- [ ] Group photos + multi-face tagging
- [ ] Export to contacts / CRM (vCard, Notion, CSV)
- [ ] On-device Whisper or smaller model for name pronunciation
- [ ] AR overlay depth / glasses native plugin (when Meta opens)
- [ ] Store listing assets + screenshots for Ray-Ban app store
