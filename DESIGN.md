# glass-name-remember — Design

## HUD Layout (600x600)
- Fixed viewport: width:600px; height:600px; overflow:hidden
- Background: #000000CC (translucent dark for AR feel)
- Accent: #00D4AA (teal, high contrast for sunlight)
- Typography: system-ui, 14-28px, bold for names, 11px for notes
- Safe margins: 12-20px from edges

## Core Screens
1. **Main HUD** (default)
   - Full-bleed <video> (object-fit: cover)
   - Canvas or absolutely positioned .name-tag overlays (top/left/width from face box)
   - Top bar: "NAME REMEMBER" + profile count + lang dropdown + voice-quick btn
   - Bottom toolbar: 4 large buttons (Add, Voice, DB, Settings)

2. **Add Person Modal** (overlay, 90% screen)
   - Frozen face thumb (canvas snapshot)
   - Inputs: Name (text + mic icon for voice), Notes (textarea), Where met (select or text)
   - Save / Cancel

3. **People DB** (list view)
   - Scrollable cards: thumb + name + last met + notes snippet + delete
   - Export JSON button

4. **Paywall** (if >10 saves && !pro)
   - Big "$0.99/mo" , "Unlock unlimited name tags"
   - Subscribe (stripe) / Continue free (limited)

## Interactions
- Face boxes: green border if unknown, teal if matched
- Tap tag → edit / delete that profile
- Long-press video → quick add current best face
- Voice: one-tap mic, onresult fills name, auto-save optional

## i18n / RTL
- All user strings via data-i18n + locales/*.json
- body.dir = 'rtl' when ar

## PWA
- manifest: standalone, 600x600 friendly, teal theme
- sw: precache index + all locales + legal + models (when present)

## Accessibility
- High contrast, large tap targets (44px+)
- Voice input as primary for name (glasses no keyboard)
- No small text <11px

## Future Polish
- Subtle scanline or HUD grid overlay
- Confidence % color (green >0.8, yellow 0.6-0.8)
- Last-seen timestamp on tags
