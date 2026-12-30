# Agent Guide

## Project

Dansk4Pas is an independent FVU trin 4 preparation SPA for adult Danish learners.
The project is not an official government website.

The specification attachment is the only project specification:

`/home/codespace/.vscode-remote/data/agentSessionData/28df4d55-ef3a-4342-8181-974f553fe3ab/attachments/da3a5169-c7ac-42c6-a727-c62d7d75cbc5/Pasted text #1.txt`

If the attachment is unavailable, ask the user for the exact specification rather than inventing requirements.

## Current architecture

- React + TypeScript + Vite
- Tailwind CSS
- Hash-based SPA navigation
- Firebase Authentication and Firestore
- Browser localStorage for guest progress/drafts
- PWA manifest and service worker
- Cloudflare Worker support endpoint
- Modular exam registry in `src/modules.ts`
- FVU trin 4 active
- PD3 coming soon

## Content architecture

- `src/content.ts` contains Day 1.
- `src/data/days2-7.ts` contains Days 2-7.
- `src/data/vocabulary.ts` contains the shared FVU trin 4 vocabulary cards.
- `src/types.ts` contains shared types.
- `src/contentValidation.ts` validates required fields, IDs, questions, passage counts, and model-answer counts.
- `reference-exercises.html` is a generated reference source created after the original reference file was missing. It is not a native-reviewed source.

Do not treat `src/content.ts` or generated reference data as native-reviewed Danish.
Native Danish review is still required before release.

## Development rules

- Preserve existing React/Vite/Tailwind/Firebase setup.
- Keep educational content separate from UI logic.
- Use `src/modules.ts` for exam-module registry behavior.
- Keep module progress keys independent.
- Never expose Firebase service-account keys or private support destination addresses.
- Never put secrets in `VITE_*` variables.
- Keep support delivery behind a secure backend/Worker.
- Do not claim JavaScript can reliably judge open-ended Danish writing.
- Do not claim browser/mobile testing unless a browser tool was actually used.
- Do not claim native Danish review unless a qualified native reviewer actually reviewed it.
- Do not amend commits unless the user explicitly requests it.
- Preserve unrelated dirty worktree changes.

## Validation commands

```sh
npm test
npm run validate
npm run build
node --check workers/support-worker.js
```

`npm run validate` runs the content validation test file.
`npm test` runs all Vitest tests.

## Current branch

At the time of this handoff:

- Branch: `feature/fvu4-remaining-full-spec`
- Main currently contains merged Day 1.
- The remaining implementation changes were uncommitted when this handoff was created.
- The user intended to commit and push these changes.

Before continuing, run:

```sh
git branch --show-current
git status --short
git log -5 --oneline --decorate
```

Do not assume the branch or commit state is unchanged after the user commits/pushes.

## Next-agent workflow

1. Read `HANDOFF.md`.
2. Read the exact specification attachment.
3. Check current branch/worktree.
4. Inspect changed files before editing.
5. Preserve existing user changes.
6. Implement only the remaining items listed in `HANDOFF.md`.
7. Add focused tests for changed behavior.
8. Run tests, validation, build, and Worker syntax check.
9. Report real command output.
10. Clearly list remaining blockers.
