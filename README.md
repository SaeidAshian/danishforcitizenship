# Dansk på vej

“Dansk på vej” is a responsive Danish education app for adult learners preparing for Danish citizenship/practical Danish assessments. Explanations are in simple English.

## 1. Architecture

- React + TypeScript + Vite frontend
- Tailwind CSS
- Hash-based in-app navigation, with no unnecessary routing dependency
- Educational content in `src/content.ts`, separate from UI and logic
- Reusable quiz and writing components in `src/App.tsx`
- Local progress and writing drafts in `localStorage`
- Optional Firebase Authentication and Cloud Firestore
- PWA manifest and service worker
- Future AI and Capacitor integrations remain frontend-independent

## 2. Run locally

Requirements: Node.js 18+ and npm.

```sh
npm install
npm run dev
```

Open the URL printed by Vite. Guest mode works without credentials and no paid service is required.

## 3. Production build

```sh
npm run build
npm run preview
```

The deployable output is `dist/`.

## 4. Cloudflare Pages

In Cloudflare Pages, create a project from this repository:

- Build command: `npm run build`
- Build output directory: `dist`
- Node.js version: 18 or newer

You can also upload `dist/` after a local build. Configure Firebase environment variables in Pages → Settings → Environment variables. Cloudflare Pages supports SPA fallback: configure a fallback to `/index.html` if a future route history system is used; the current hash routes need no fallback.

## 5. Firebase

Copy `.env.example` to `.env.local` and fill the Firebase web app values. Never put service-account keys or other secrets in `VITE_*` variables or in source control.

Enable Google Authentication or another provider in Firebase Console. Create a Firestore database. Restrict access with rules such as:

```text
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

The app is designed for guest use before Firebase is configured. `src/firebase.ts` defines the optional sign-in and safe sync interfaces. Sync merges by `updatedAt` and does not overwrite a newer remote record with stale local data.

## 6. Add exercises

Content types are in `src/types.ts`. Add or edit days in `src/content.ts`. Keep a day separate from UI code.

- Use three options for `ChoiceQuestion`.
- Set `answer` to the zero-based correct option.
- Write short answers as simple, transparent rule-based checks.
- Keep reading text around 200-300 words.
- Reading exercises should have five questions and combine multiple-choice and short answers.
- Technique and spelling should have at least ten questions.

## 7. Generate more practice days

Add one real passage, five real reading questions, ten technique questions, ten spelling questions, one preparation exercise, and one writing assignment to `src/content.ts`. Do not duplicate day shells or add placeholder text. Update `titles`, `prepTexts`, `prompts`, `models`, and `passages` consistently.

If generating content automatically, have a Danish-language reviewer validate every answer and explanation.

## 8. Validate educational content

Before release:

1. Verify the answer index points to the correct option.
2. Confirm explanations match the passage or rule.
3. Check each question has exactly three options.
4. Count reading passages.
5. Count technique and spelling questions (10 minimum).
6. Verify short-answer accepted variations.
7. Check model answers are original and 120-150 words where applicable.
8. Run spelling and grammar review with a qualified Danish reviewer.
9. Test keyboard navigation and mobile layout.
10. Run `npm run build`.

JavaScript cannot reliably judge open-ended Danish essay quality. The app does not make that claim.

## 9. Add AI correction later

Create a frontend service interface, for example `src/services/writingCorrection.ts`, with methods such as `correct(text, task)`. Keep provider calls in Cloudflare Workers or another server-side service. Do not place provider secrets in VITE variables or frontend code. The initial button copies a structured external-prompt template; no paid API is integrated.

## 10. Capacitor

The Vite build can be packaged later:

```sh
npm install @capacitor/core @capacitor/cli
npx cap init "Dansk på vej" "dk.danskpaavej.app"
npm run build
npx cap add android
npx cap sync
npx cap open android
```

Set Capacitor `webDir` to `dist` and keep provider secrets outside frontend code.

## Privacy

Guest progress and drafts stay in local browser storage. Firebase must be configured to sync; Firestore rules must ensure students can access only their own `users/{uid}` data.
