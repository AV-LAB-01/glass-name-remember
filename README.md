# glass-name-remember

Face-aware name-tag HUD for smart glasses (Meta Ray-Ban style, 600x600 viewport). Shows a
name + notes + "met where" overlay when it recognizes a face you've already added, with a
local-only people database. See `PRD.md` for scope and `SOUL.md` / `DESIGN.md` for the
full feature/design history.

Not a medical device. Face data and notes are estimates you entered yourself and stay on
your device — this is a social-memory aid, not biometric identification or health advice.

## Run it

```bash
npm test          # runs the node:test suite (pure-logic modules, no DOM/network)
npm run build      # copies the runnable app into dist/
npm run serve      # serves dist/ on 0.0.0.0:8080 (or PORT env var)
```

Then, with your phone on the same Wi-Fi/LAN as this PC:

1. Find this PC's LAN IP (e.g. `ipconfig` → IPv4 Address).
2. On the phone's browser, open `http://<PC-LAN-IP>:8080/demo.html`.

`demo.html` is the **phone-browser demo** — it exists because glasses hardware isn't
available to test against directly. It reproduces the 600x600 HUD at phone scale, with
on-screen buttons standing in for voice / gesture / temple-tap inputs you'd use on real
glasses, plus an optional live camera preview (via `getUserMedia`, which needs HTTPS or
`localhost` — on a plain-HTTP LAN URL the demo falls back to a simulated scene
automatically, no crash).

`index.html` is the full HUD app (face-api.js face detection via CDN, IndexedDB people
store, Supabase/Stripe placeholders, i18n, PWA). It links to `demo.html` for anyone
without glasses or a camera-capable test rig.

## Build output

`npm run build` writes a static, directly-servable copy of the app to `dist/`:
`index.html`, `demo.html`, `face-utils.js`, `manifest.json`, `sw.js`, `locales/`,
`assets/`, `store-art/`, icons, and the legal/marketing pages. It excludes internal docs
(`PRD.md`, `SOUL.md`, `ISSUES.md`, etc.), `CREDENTIALS.md`, the Unreal stub folders
(`v101*`/`v201*`/`v301*`), `tests/`, `scripts/`, and `dist/` itself.

## Known limitations (this round)

- `index.html`'s real face detection depends on the `face-api.js` CDN script and ~7-10MB
  of model weights not bundled in this repo — offline/airplane-mode use needs those models
  copied into a local `/models/` folder (tracked in `ISSUES.md`).
- Supabase auth and Stripe billing are placeholder-gated: with no real keys set the app
  runs in dev mode and skips straight to the camera. Replacing the placeholder keys and
  wiring a real Stripe checkout is a pre-deploy step, not done in this repo.
- `demo.html` simulates face detection with sample data; it does not run face-api.js, so it
  has no network dependency and works over plain HTTP. Its "Save" and "DB" use
  `localStorage`, separate from the main app's IndexedDB store — it's for showing/testing
  the HUD flow, not a second source of truth for real profiles.
- Voice input (`Web Speech API`) is Chromium-based browsers only (Chrome/Edge); both
  `index.html` and `demo.html` fall back to typed input everywhere else.
- No cross-device sync; `Export JSON` is the current backup path.
