# Toddler Learn  -  Cloudflare deploy

This project is set up for Cloudflare’s **Workers + Git** flow (build, then `npx wrangler deploy`).

## Dashboard settings

| Setting | Value |
|---------|--------|
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` (leave as-is if Cloudflare set this) |
| Root directory | `/` (repo root) |

You do **not** need to remove the deploy command. `wrangler.toml` tells Wrangler to publish the `dist` folder as a static SPA.

## After connect

1. Push to `master` (or retry the latest deployment).
2. Open the `*.workers.dev` (or custom) URL on your phones.
3. Use **Add To Home Screen** for the PWA.

## Install on phones (PWA)

### Android (Chrome)
1. Open the live URL.
2. Menu → **Add To Home Screen** (or Install App).

### iPhone (Safari)
1. Open the live URL in Safari.
2. Share → **Add To Home Screen**.

## Later: Android APK

```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap init "Toddler Learn" com.toddlerlearn.app --web-dir dist
npm run build
npx cap add android
npx cap sync
npx cap open android
```
