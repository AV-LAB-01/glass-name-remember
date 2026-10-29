# PUBLISH-READINESS - Name Remember (glass-name-remember)

Checked 2026-10-29 by file inspection, plus `npm test` and `node --check` (no install, no download, nothing published or submitted). Stage on disk: V3-ish demo.

**Target marketplace:** GlassApps catalogue (human account and submission, needs a public listing URL) plus adding the HUD URL in Ray-Ban Display Developer Mode (human, on the headset). Meta's own store does not exist yet (GLASS/SHIP.md). Apple App Store and Google Play are not targets for these folders.

## Test evidence (run 2026-10-29)
- `npm test`: 17 tests, 17 pass.
- `node --check` on face-utils.js, sw.js and scripts: pass.

## Present
- Own git repo (origin AV-LAB-01/glass-name-remember, private); AGENTS.md and source-of-truth.htm are untracked
- Store art: `feature-graphic.jpg`, `hud-still.jpg`, `icon-kit-512.png`, `listing-mock.htm`, plus `store-art/generated/` (icon-1024, ui-hero)
- `privacy-policy.html`, `terms.html`, `marketing.html`, `listing.html`, `STORE-LISTING` draft, ten locale files, PWA manifest and service worker
- Camera feed with face-api.js (CDN) detection and descriptor matching, add-person flow with voice name, notes and 'met where', IndexedDB people list, JSON export, ten-person free tier, clear-all-data option, phone demo

## Missing
- Live Supabase and Stripe keys (placeholders only; payments and sign-in are not live, human-only)
- Bundled face models: `models/` does not exist; weights load from jsDelivr at run time (ISSUES.md lists this as open)
- Match-accuracy test on real faces and threshold tuning (0.55 now)
- A privacy and legal review for face recognition of other people (see flags)
- Meta Wearables Device Access Toolkit preview application (human)
- Public listing URL: the AV-LAB-01 repos are private and GitHub Pages is off (SHIP.md); the live copy is on av-linux, tailnet and LAN only
- Live support contact (STORE-LISTING says a human must set it)
- GlassApps account and submission (human only)
- Device test on Ray-Ban Display and screenshots captured from the real device

## Flags (listing or draft claims against the code)
- Listing says 'Everything runs on-device'. Matching and storage are local, but the detector and recogniser weights are fetched from jsDelivr, and Google Analytics 4 loads without consent. First use needs a network.
- GLASS-MARKET-2026-10.md sets a rule: 'never store faces' and 'all stores [blocked] for stranger-ID use'. The code stores a JPEG thumbnail (`toDataURL`) and the 128-number descriptor of each saved person in IndexedDB. The listing admits this ('descriptors and photos are stored locally'), which conflicts with the research rule. A human has to decide which wins.
- Face descriptors are biometric data. Under UK GDPR that is special category data, and the people being recognised have not used the app. The listing's 'only recognises people you've chosen to add' is accurate but does not address their consent. Needs a human privacy review before any listing.
- ISSUES.md flags that real Supabase keys would call `showAuth()` before the HUD loads (index.html line 622-634), which breaks the onboarding-before-paywall rule. Fine in dev mode, not once keys are live.
- Google Analytics 4 (id G-0985K3ZXDR) loads unconditionally in `index.html` line 6-7, before any consent choice. The hub board already says to strip GA4 from store binaries (hub-glass.htm, 'Machine next').

## Single next human step
Decide whether this product is listed at all, then get a privacy review of face recognition under UK GDPR before any further work.
