# glass-name-remember

## One-Liner
Face recognition name tags + context notes for Meta Ray-Ban HUD — never forget a name again

## Hub
WEARABLES (D:\APPS\WEARABLES)

## Stage
V3

## Tech
- HTML/CSS/JS (vanilla, no framework)
- 600x600 viewport, high-contrast HUD
- face-api.js (CDN) for real-time face detection + 128d descriptors + matching
- IndexedDB for people profiles (name, notes, metWhere, descriptor, photo thumb)
- Camera API + canvas overlays for name tags
- Web Speech API for quick voice name input
- Supabase Auth (email + Google SSO) — placeholder keys
- Stripe subscription ($0.99/mo, 10 free saves then paywall)
- PWA with offline caching (sw.js + manifest)
- i18n (10 locales: en, es, fr, de, it, pt, ja, ko, zh, ar)
- No build tools — vanilla JS

## Deploy Targets
- Meta Ray-Ban Display (web app via URL)
- aeternusvita.io/wearables/glass-name-remember (marketing + HUD app)

## Price
0.99/mo

## ROI Score
9/10

## Status
V3 COMPLETE

## Features
- Live camera feed with face detection (tinyFaceDetector + landmarks + recognition)
- Name tag overlays: on match shows name + notes + met context + confidence %
- Add new person: capture current face, enter name + notes + where you met (with photo thumb)
- Face matching: euclidean distance on descriptors, threshold 0.55 for auto-tag
- People database in IndexedDB (local, offline, exportable JSON)
- Quick add mode: voice dictation (Web Speech) for name field
- 10 free profile saves, then Stripe paywall ($0.99/mo)
- Supabase auth placeholder (dev mode skips if keys not set)
- Full i18n 10 locales + RTL for Arabic
- PWA manifest + service worker (stale-while-revalidate, all locales + models cached)
- GDPR cookie banner + privacy/terms pages (face data local-only note)
- SEO: meta, OG, Twitter, JSON-LD SoftwareApplication
- Marketing landing page (responsive, demo video placeholder, pricing, FAQ)
- Dark HUD theme (#000 bg, #00D4AA accent, glanceable large fonts)

## Notes
- Platform is gated developer preview (May 2026)
- Can test with 100 users now
- Open store expected later 2026
- Replace Supabase/Stripe placeholder keys before deploy
- Camera requires HTTPS in production (or localhost)
- Face models (~7MB) must be placed in /models/ for offline (or use public CDN URL)
- No server-side biometrics; all matching client-side for privacy
- Recommend periodic export/backup of profiles

## V3+ (agent)
- face-utils.js (euclideanDistance mirrors inline euclid, matchConfidence mirrors (100-dist*100), isMatch < 0.55 threshold, 4/4 tests) wired into findBestMatch/display; PWA icons + og-image-1200x630.png generated (teal #00D4AA on #000000).
