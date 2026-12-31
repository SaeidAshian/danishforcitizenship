# Handoff: FVU trin 4 remaining implementation

## Current state

This handoff covers the continuation from merged Day 1 on branch
`feature/fvu4-remaining-full-spec`.

At the time this file was created, the branch had uncommitted changes.
The user intended to commit and push them. Before continuing, check the
current branch, worktree, and commit history; do not assume this state is
still current.

## What was completed

### Educational content

- Day 1 remains the merged baseline.
- Days 2-7 were added in `src/data/days2-7.ts`.
- Each of Days 2-7 has:
  - Original Danish passage
  - Five reading questions
  - At least ten technique sentence-fill questions
  - At least ten spelling questions
  - Planning/preparation data
  - Writing assignment
  - 120-150 word model answer
  - Checklist/evaluation guidance
  - Vocabulary data
- Day 1 planning notes are displayed.
- Læseteknik is sentence-fill/choose the right word.
- Options are shuffled in the quiz UI.
- Quiz state resets between quizzes.
- Dark-mode quiz text has readable classes.
- Short-answer checking uses normalization and accepted variations.
- Known wrong Danish phrases were corrected:
  - `bussene` -> `busserne`
  - `energydrik` -> `energidrik`

### Platform

- Dynamic exam registry in `src/modules.ts`
- FVU trin 4 active
- PD3 coming soon
- Module-specific progress/vocabulary keys
- Seven-day dashboard
- Completion status and percentage
- Estimated practice time
- Optional timer
- Start/pause/resume/review/repeat behavior
- Email/password Firebase auth
- Google Firebase auth
- Safe per-module Firestore merge/sync behavior
- Owner-only Firestore rules
- Support form in `src/support.ts`
- Secure Cloudflare Worker in `workers/support-worker.js`
- Worker input validation, spam checks, honeypot, optional KV rate limiting
- Development fallback for support delivery
- PWA offline status
- Service-worker cache/update behavior
- Local draft/progress persistence
- Connectivity-triggered sync
- Future AI writing-correction interface in `src/services/writingCorrection.ts`
- README, `.env.example`, `.gitignore`, and Firestore rules updated

### Tests

The latest verified test run before this handoff:

```text
npm test
2 test files passed
11 tests passed
```

The latest verified content validation run:

```text
npm run validate
1 test file passed
4 tests passed
```

The latest verified build:

```text
npm run build
52 modules transformed
dist built successfully in 2.67s
```

Build warning:

```text
Some chunks are larger than 500 kB after minification.
```

Worker syntax check:

```text
node --check workers/support-worker.js
```

This command passed.

## Remaining work

### Required before release

1. Native Danish reviewer:
   - Review all Danish exercise text, passages, explanations, model answers,
     vocabulary, interface text, and generated reference data.
   - Correct any Danish that is unnatural or grammatically wrong.
   - AI-generated spelling explanations and model answers can be convincing
     but incorrect. Review every answer index, rule explanation, accepted
     short-answer variation, and model answer against a qualified Danish
     reviewer.
   - Add a regression test/scan for unexpected Unicode accents. In particular,
     never reintroduce the tilde-on-e character in Danish `et` or common Danish words.
     The exact previous typo was `et` with a tilde on the e; do not repeat it.
   - Do not claim native review has happened until a qualified reviewer actually
     reviewed the content.

2. Generated Days 2-7:
   - Days 2-7 were generated from the specification and reference structure.
   - Before release, review every generated passage, reading question,
     technique sentence-fill, spelling question, explanation, planning note,
     model answer, checklist, and vocabulary card.
   - Re-run content validation after any correction.
   - Future generated days must use the same review gate.

3. Official examination/citizenship rules:
   - Read the official approved Danish-language examination list for citizenship,
     including the official L98 list/source.
   - The exact official L98 source URL/page does not exist yet or has not been
     located. The user said to do this later. Do not invent a source.
   - When the exact source is available, record its URL/title in this handoff,
     read it, and verify the FVU/retake implications.
   - Verify whether people with FVU trin 4 must retake a citizenship language
     examination, and which examinations/qualifications are accepted.
   - Do not state that FVU trin 4 is accepted or not accepted until the official
     source has been checked.
   - Check the official Danish education website and relevant Danish ministry/
     agency website at least every 3 months and before every new exam-material
     release.
   - Monitor changes to approved exams, FVU requirements, retake/revalidation,
     exam formats, word counts, dates, and new examination material.
   - Update app copy, content, explanations, and this handoff when official rules
     change.

4. Browser/mobile audit:
   - No browser tool was available in the implementation harness.
   - Test 320px mobile layout, desktop layout, keyboard navigation,
     focus states, route/hash navigation, dark mode, and WCAG 2.2 AA behavior.

5. Firebase deployment:
   - Configure real Firebase environment variables.
   - Enable Google provider and email/password provider.
   - Deploy Firestore rules.
   - Test authenticated progress merge/sync with real accounts.

6. Cloudflare support deployment:
   - Configure Worker route.
   - Configure KV namespace/rate limit binding.
   - Configure secure support webhook URL/token.
   - Configure Cloudflare Email Routing or a secure delivery service.
   - Test development fallback and real delivery.
   - Never expose personal Gmail or private destination addresses.

7. PWA deployment:
   - Test install behavior on real Android/iOS/browser devices.
   - Verify offline cache, update flow, writing drafts, vocabulary, and progress.
   - Test connectivity-triggered sync.

8. Build optimization:
   - Reduce the 500 kB+ JavaScript chunk warning.
   - Consider code splitting/manual chunks.

### Future modules/features

- PD3 content is intentionally coming soon.
- The current vocabulary architecture uses the same 60-card FVU trin 4
  vocabulary set for every day. This is a remaining learning-experience issue:
  Day 2-7 vocabulary is not day-specific.
- A proper fix is to create day-specific vocabulary subsets or 60 vocabulary
  cards per day, then connect each day to its own vocabulary set.
- Additional exam modules require content, vocabulary, progress, and module
  registry entries.
- Paid AI API integration remains future.
- Capacitor Android/iOS packaging remains future.
- Secure backend AI correction remains future.

## Solution summary

The solution uses a modular exam registry so FVU trin 4 and PD3 are selected
inside one application/domain. FVU trin 4 is active and has seven practice
days. PD3 is coming soon. Educational content is data-driven and separate
from UI logic. Guest progress/drafts use localStorage. Authenticated progress
uses Firestore with module-specific keys and safe timestamp merge behavior.
Support delivery uses a secure Worker. PWA behavior uses a service worker,
cache, online/offline status, and connectivity-triggered sync.

## Important cautions

- `reference-exercises.html` was generated after the original file was missing.
  It is a reference source, not a recovered original.
- Days 2-7 were generated from the specification and reference structure.
  They require native Danish review.
- The existing generated model answers and passages are not guaranteed native
  Danish quality.
- The support Worker is secure only when deployed with the required bindings
  and webhook credentials.
- Frontend-only support cannot safely hide a private destination.
- The initial AI correction is prompt-copy only; no paid API is integrated.

## Feedback follow-up: remaining blockers

The 30 December 2026 feedback requested a full replacement with a referenced
`app` folder and a one-day-first workflow. The `app` folder was not attached
and is not present in this workspace, so the full replacement cannot be
performed safely. The current repository remains the implementation target.

The following feedback items cannot be completed in the current repository
without the referenced replacement folder or a qualified Danish reviewer:

- Replace all seven days with hand-written, non-template exercises.
- Produce 189 unique questions and 66 word cards from the replacement
  material.
- Copy `src/exams/` exactly from the referenced folder.
- Show one complete replacement day for approval before generating the others.
- Native Danish review of every passage, question, explanation, model answer,
  vocabulary card, and interface string.
- Real-phone Day 1 completion/reload test.
- Real Android/iOS/browser PWA install and offline test.
- Browser/mobile WCAG 2.2 AA audit.

The current repository now has:

- Final answer locking and saved quiz answers/submitted state.
- Saved selected day.
- Timer continuity across exercises.
- Phone-width navigation fix.
- Natural short-answer phrase matching.
- Vocabulary review buttons using 1/3/7/14-day scheduling.
- Student-written planning fields with saved notes.
- Sign-out cleanup of local account progress/reviews/drafts/timers.
- Support honeypot field.
- Offline cache matching with `ignoreVary`.
- Writing completion requires at least 120 words.
- Firebase account-data sync for reviews, drafts, answers, timers, and selected
  day.

Before release, still add/verify:

- Full exercise replacement and content-quality tests.
- Real browser/mobile testing.
- Firebase real-account sync testing.
- Cloudflare Worker real delivery testing.
