# Astra — Stage 1 (chat + code core)

AI chat app built with React + Vite + TypeScript + Capacitor 9.

## Approved design (locked)
- **Name:** Astra
- **Logo:** letter A made of starlight with a shooting star trail
  (`public/astra-logo.webp`, also the Android launcher icon)
- **UI:** purple gradient, dark · **Theme:** violet primary + cyan glow on dark navy
- **Home:** capability cards (Code, Video, Apps, Games) + message input at the bottom

## What Stage 1 does
1. Home screen with capability cards — tapping a card opens the chat with that mode pre-selected.
2. Chat screen with user/AI bubbles in the violet+cyan theme, input box, send button.
3. Messages stored locally on the device (Capacitor Preferences, localStorage fallback on web).
4. AI replies via Google Gemini API, model `gemini-3.8-flash` (current free-tier Flash model, verified Dec 2026).
   The API key is entered by the user in Settings and stored only on the device — never hardcoded.
   Without a key, the app shows a friendly message pointing to Settings / Google AI Studio.

## Not in Stage 1 (later stages, each needs approval first)
Video rendering, APK-in-app building, voice, memory system, YouTube/Facebook/Instagram
connections, income brain, and any other feature.

## Commands
```bash
npm install        # install dependencies
npm run dev        # web preview (http://localhost:5173)
npm run build      # type-check + production build -> dist/
npx cap sync android   # copy the web build into the Android project
```

## APK (free cloud build)
Push to `main` (or run the workflow manually) — GitHub Actions builds a debug APK:
Actions → Build APK run → Artifacts → `app-debug.apk`.
Download it on the phone and tap to install (sideload, not Play Store).
