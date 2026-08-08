# Toddler Learn — Cloudflare Pages

## Build settings (Cloudflare Pages dashboard or CLI)

- **Framework preset:** Vite
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Root directory:** `/` (repo root)
- **Node version:** 20 or 22

## Deploy with Wrangler (optional)

```bash
npm run build
npx wrangler pages deploy dist --project-name=toddler-learn
```

## Connect GitHub

1. Push this repo to GitHub.
2. In Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Select the repo; use the build settings above.
4. After deploy, open the `*.pages.dev` URL on your phones.

## Install on phones (PWA)

### Android (Chrome)
1. Open the live URL.
2. Menu → **Add To Home Screen** (or Install App).
3. Launch from the home screen; it works offline after first load.

### iPhone (Safari)
1. Open the live URL in Safari.
2. Share → **Add To Home Screen**.
3. Open the icon like an app.

## Later: Android APK

When you want a sideloadable APK:

```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap init "Toddler Learn" com.toddlerlearn.app --web-dir dist
npm run build
npx cap add android
npx cap sync
npx cap open android
```

Then build an APK/AAB from Android Studio.
