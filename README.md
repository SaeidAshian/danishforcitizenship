# Dansk4Pas

Independent Danish examination preparation at `dansk4pas.dk`. It is not an official government website. Practice results do not guarantee an official exam pass or citizenship.

## Architecture

- React 18 + TypeScript + Vite + Tailwind CSS
- One SPA under dansk4pas.dk; hash navigation and responsive exam selector
- `src/modules.ts` is the exam registry. FVU trin 4 is active; PD3 is coming soon.
- `src/content.ts` and `src/data/days2-7.ts` contain structured educational data.
- `src/types.ts` defines questions, writing, vocabulary, and day types.
- `src/contentValidation.ts` validates IDs, fields, answer options, day assignments, passage/model counts.
- `src/progress.ts` performs key-by-key safe merge; module keys remain independent.
- `src/firebase.ts` optional Firebase Auth/Firestore; guest localStorage works without Firebase.
- `src/services/writingCorrection.ts` is a future secure-backend AI interface.
- `workers/support-worker.js` is a Cloudflare Worker support endpoint.
- PWA manifest/service worker cache app shell/assets; localStorage persists drafts/progress offline.

## Run locally

Requirements: Node.js 18+ and npm.

```sh
npm install
cp .env.example .env.local
npm run dev
```

Firebase and support variables are optional. Guest mode works without them. Vite prints the local URL.

## Build and test

```sh
npm test
npm run validate
npm run build
npm run preview
```

`npm test` runs all Vitest tests. `npm run validate` validates the question bank. `npm run build` runs TypeScript and Vite production build. `dist/` is deployable.

## Cloudflare Pages

Create a Pages project from the repository:

- Build command: `npm run build`
- Output: `dist`
- Node: 18+
- Environment: Firebase `VITE_*` values and `VITE_SUPPORT_ENDPOINT=/api/support`

The current hash routing needs no SPA fallback. For future history routing, configure `/index.html` fallback.

Connect `dansk4pas.dk` in Pages → Custom domains. Configure DNS in Cloudflare. SSL is automatic.

## Firebase

Copy `.env.example` to `.env.local`; fill Firebase web app values. Never put service-account credentials or secrets in `VITE_*`.

Enable Google and Email/Password authentication. Create Firestore. Deploy `firestore.rules`; it allows a signed-in user to access only `users/{uid}`.

Guest progress/drafts stay in localStorage. Authenticated progress syncs by key and timestamp. Independent module keys avoid stale overwrite. Remote/local `updatedAt` is compared, and per-score `updatedAt` protects newer module progress.

## Add questions/days

Question fields are in `src/types.ts`. Add a real day to `src/data/days2-7.ts` or a new data module. A day requires original passage, five reading questions, ten technique, ten spelling, preparation, writing assignment/model/checklist, vocabulary. Keep IDs unique and module/day/category/difficulty/tags correct.

New questions do not require UI changes. Run `npm run validate` and `npm test`. Native Danish review remains required before release.

For 30/60/90-day expansion, append days to a module's `days` array. No app redesign.

## Add PD3 later

Add a registry entry in `src/modules.ts` with a new `id`, name, status, days, vocabulary. Add PD3 data modules and independent progress keys. The selector and one-app domain adapt from registry data. Do not create a separate website/path.

## Support email and Worker

Public address: `support@dansk4pas.dk`. Incoming mail can use Cloudflare Email Routing to your personal Gmail, but the personal Gmail address must never appear in frontend, HTML, public config, browser responses, or GitHub.

The form posts to `VITE_SUPPORT_ENDPOINT` or `/api/support`. `workers/support-worker.js` validates JSON, name/email/message, spam patterns, honeypot, and rate limits via KV. Production delivery requires `SUPPORT_WEBHOOK_URL` and `SUPPORT_WEBHOOK_TOKEN`; `SUPPORT_WEBHOOK_URL` must be a private server-side webhook. Bind KV as `RATE_LIMIT`. Without KV and with a webhook, Worker returns 503. Without webhook, development fallback accepts only for local development. Never expose a private destination or token.

Cloudflare Worker setup:

1. Create Worker from `workers/support-worker.js`.
2. Add route `dansk4pas.dk/api/support*`.
3. Bind KV namespace `RATE_LIMIT`.
4. Set `SUPPORT_WEBHOOK_URL` and `SUPPORT_WEBHOOK_TOKEN` secrets.
5. Configure the private webhook to send to `support@dansk4pas.dk`.
6. Configure Cloudflare Email Routing incoming support email to your Gmail.

No public automatic reply is implemented.

## AI correction later

`src/services/writingCorrection.ts` defines `WritingCorrectionService`. Future provider calls must run in a Cloudflare Worker/backend. Never put provider API keys in `VITE_*` or frontend code. The initial UI copies a structured external AI prompt. It does not claim JavaScript can evaluate open-ended Danish writing.

## Capacitor

The Vite build can later be packaged:

```sh
npm install @capacitor/core @capacitor/cli
npx cap init "Dansk4Pas" "dk.dansk4pas.app"
npm run build
npx cap add android
npx cap sync
npx cap open android
```

Set Capacitor `webDir` to `dist`; keep secrets server-side. Native offline storage/PWA behavior should be verified on devices.

## Privacy

Guest progress/drafts are local browser storage. Authenticated progress uses Firestore under `users/{uid}`. Support form sends name/email/message to a private secure backend; no personal Gmail appears publicly. Firebase web config is public app configuration, not secret.

## Native Danish reviewer

Native Danish reviewer validation remains a required blocker. No native review is claimed by this implementation.
