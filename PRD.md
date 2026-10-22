# PRD — glass-name-remember

## Problem
People forget names and context within seconds of an introduction — at conferences, gyms,
networking events, and casual social settings. A discreet, glanceable prompt that recalls
"who is this, where did I meet them, what do they care about" removes the social friction
and awkwardness of re-asking a name.

## Users
- Primary: Meta Ray-Ban (or similar camera-glasses) wearers who meet many people (sales,
  founders, community organizers, event-goers).
- Secondary: anyone testing the flow on a phone browser before glasses hardware access
  (the audience for the demo in this round).

## Core features (MVP)
1. Live camera feed with face detection + 128-d descriptor matching (face-api.js).
2. Name-tag overlay on a recognized face: name, short notes, "met at" context, confidence %.
3. Add-person flow: capture current face thumbnail, enter name (typed or voice), notes,
   and where-we-met, save to a local people database.
4. Local-only people database (IndexedDB in the browser build), exportable as JSON.
5. Free tier limit (10 saved people) then a soft paywall prompt to unlock unlimited saves —
   the camera/detection/add-person flow itself is never gated.
6. PWA shell (installable, offline-capable) with i18n across 10 locales.
7. A phone-browser demo (no glasses hardware required) that recreates the 600x600 HUD at
   phone scale with simulated inputs, so the flow can be shown and tested today.

## MVP scope boundaries
- Matching is on-device/client-side only — no server-side biometric storage (privacy +
  lets the MVP ship without a backend).
- Auth (Supabase) and payment (Stripe) are placeholder-gated: with no real keys configured
  the app runs in dev mode and skips straight to the camera/HUD. Real keys are a V3→deploy
  step, not an MVP blocker.
- No cross-device sync in MVP (local export/import is the escape hatch).

## Non-goals
- No medical, health, or biometric-identity claims. This app recalls notes a user wrote
  about someone they chose to add — not a medical device, not law-enforcement facial
  recognition, not an identity verification product.
- No cloud-hosted face descriptor storage in this round.
- No native glasses SDK integration — the product is a web app loaded by URL on
  camera-glasses that support a web view, plus a browser demo for phones/desktops in the
  meantime.
- No app-store submission, account creation, incorporation, or payment collection by an
  agent — human-only, per hub policy.

## Success criteria for this round
- `npm test` passes (pure-logic modules covered by node:test).
- `npm run build` produces a static `dist/` that runs over plain HTTP on a LAN.
- `demo.html` reproduces the HUD on a phone-sized viewport with simulated inputs and works
  without camera/mic permissions (those are optional, feature-detected, with a graceful
  fallback to sample data).
